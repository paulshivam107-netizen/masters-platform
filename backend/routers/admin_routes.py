from datetime import datetime, timedelta
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import and_, func, or_
from sqlalchemy.orm import Session

from auth import require_admin_user
from database import get_db
from routers.admin_operations import router as operations_router
from routers.catalog_routes import admin_router as catalog_admin_router
from models import AdminEvent, ApplicationTracker, Essay, InterviewSession, PilotFeedback, User
from schemas import (
    AdminAiRuntimeConfigResponse,
    AdminAiRuntimeConfigUpdateRequest,
    AdminEventCoverageResponse,
    AdminEventBreakdownRow,
    AdminEventRow,
    AdminFeedbackRow,
    AdminOverviewResponse,
    AdminRoleUpdateRequest,
    AdminRoleUpdateResponse,
    AdminUserRow,
)
from services.user_progress import user_progress
from services.ai_runtime import (
    ALLOWED_AI_PROVIDERS,
    get_or_create_ai_runtime_config,
    provider_readiness,
    update_ai_runtime_config,
)

router = APIRouter(prefix="/admin", tags=["admin"])

REQUIRED_EVENT_COVERAGE = [
    "auth_login_success",
    "auth_signup_success",
    "ui_create_application_clicked",
    "ui_create_essay_clicked",
    "ui_right_sidebar_essay_selected",
    "ui_error_boundary_triggered",
]


def interview_return_metrics(db, now):
    """Pilot success metric: completed interviews per user, 3+ interviews, and return within 7 days.

    Return = a second completed interview started within 7 days of the user's first. Only users whose
    first interview is at least 7 days old are counted, so recent signups don't drag the rate down.
    """
    # shortcut: loads (user_id, created_at) for every completed interview; move to SQL window functions past ~100k rows.
    rows = (db.query(InterviewSession.user_id, InterviewSession.created_at)
            .filter(InterviewSession.status == "completed").order_by(InterviewSession.created_at).all())
    starts = {}
    for user_id, created_at in rows:
        starts.setdefault(user_id, []).append(created_at)
    eligible = [times for times in starts.values() if times[0] <= now - timedelta(days=7)]
    returned = sum(1 for times in eligible if len(times) > 1 and times[1] - times[0] <= timedelta(days=7))
    return {
        "interviews_completed": len(rows),
        "interview_users": len(starts),
        "interviews_per_user": round(len(rows) / len(starts), 2) if starts else 0.0,
        "users_3plus_interviews": sum(1 for times in starts.values() if len(times) >= 3),
        "return_7d_eligible_users": len(eligible),
        "return_7d_rate": round(returned / len(eligible) * 100, 2) if eligible else 0.0,
    }


def signup_funnel(db, now):
    """Sign-up to interview funnel over non-admin accounts, so the owner's own test runs don't inflate it."""
    users = db.query(User).filter(User.role != "admin")
    interviews = db.query(InterviewSession.user_id).join(User, User.id == InterviewSession.user_id).filter(User.role != "admin")
    tries = db.query(AdminEvent).filter(AdminEvent.event_name == "anon_try_answered")  # signed-out try, no user attached

    def users_with(event_name):
        return (db.query(AdminEvent.user_id).join(User, User.id == AdminEvent.user_id)
                .filter(AdminEvent.event_name == event_name, User.role != "admin").distinct().count())

    return {
        "funnel_tried": tries.count(),
        "funnel_tried_7d": tries.filter(AdminEvent.created_at >= now - timedelta(days=7)).count(),
        "funnel_signups": users.count(),
        "funnel_signups_7d": users.filter(User.created_at >= now - timedelta(days=7)).count(),
        "funnel_verified": users.filter(User.email_verified == True).count(),  # noqa: E712
        "funnel_saw_question": users_with("first_question_shown"),
        "funnel_started_typing": users_with("first_answer_started"),
        "funnel_started": interviews.distinct().count(),
        "funnel_completed": interviews.filter(InterviewSession.status == "completed").distinct().count(),
        "funnel_would_pay": users_with("paid_interest_clicked"),
    }


@router.get("/overview", response_model=AdminOverviewResponse)
async def get_admin_overview(
    _: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    one_day_ago = datetime.utcnow() - timedelta(days=1)
    seven_days_ago = datetime.utcnow() - timedelta(days=7)

    total_users = db.query(func.count(User.id)).scalar() or 0
    active_users = db.query(func.count(User.id)).filter(User.is_active == True).scalar() or 0  # noqa: E712
    verified_users = db.query(func.count(User.id)).filter(User.email_verified == True).scalar() or 0  # noqa: E712
    admin_users = db.query(func.count(User.id)).filter(User.role == "admin").scalar() or 0

    total_applications = db.query(func.count(ApplicationTracker.id)).scalar() or 0
    total_essays = db.query(func.count(Essay.id)).scalar() or 0
    total_feedback = db.query(func.count(PilotFeedback.id)).scalar() or 0
    total_events = db.query(func.count(AdminEvent.id)).scalar() or 0

    recent_feedback_7d = (
        db.query(func.count(PilotFeedback.id))
        .filter(PilotFeedback.created_at >= seven_days_ago)
        .scalar()
        or 0
    )
    recent_events_7d = (
        db.query(func.count(AdminEvent.id))
        .filter(AdminEvent.created_at >= seven_days_ago)
        .scalar()
        or 0
    )
    dau_users_1d = (
        db.query(func.count(func.distinct(AdminEvent.user_id)))
        .filter(and_(AdminEvent.created_at >= one_day_ago, AdminEvent.user_id.isnot(None)))
        .scalar()
        or 0
    )
    wau_users_7d = (
        db.query(func.count(func.distinct(AdminEvent.user_id)))
        .filter(and_(AdminEvent.created_at >= seven_days_ago, AdminEvent.user_id.isnot(None)))
        .scalar()
        or 0
    )
    new_users_7d = (
        db.query(func.count(User.id))
        .filter(User.created_at >= seven_days_ago)
        .scalar()
        or 0
    )
    activated_users_7d = (
        db.query(func.count(func.distinct(User.id)))
        .join(ApplicationTracker, ApplicationTracker.user_id == User.id)
        .join(Essay, Essay.user_id == User.id)
        .filter(User.created_at >= seven_days_ago)
        .scalar()
        or 0
    )
    activation_rate_7d = round((activated_users_7d / new_users_7d) * 100, 2) if new_users_7d else 0.0
    applications_created_7d = (
        db.query(func.count(ApplicationTracker.id))
        .filter(ApplicationTracker.created_at >= seven_days_ago)
        .scalar()
        or 0
    )
    essays_created_7d = (
        db.query(func.count(Essay.id))
        .filter(Essay.created_at >= seven_days_ago)
        .scalar()
        or 0
    )
    api_error_events_7d = (
        db.query(func.count(AdminEvent.id))
        .filter(
            and_(
                AdminEvent.created_at >= seven_days_ago,
                or_(
                    AdminEvent.event_name.like("%failure%"),
                    AdminEvent.event_name.like("%error%"),
                )
            )
        )
        .scalar()
        or 0
    )

    return {
        "total_users": total_users,
        "active_users": active_users,
        "verified_users": verified_users,
        "admin_users": admin_users,
        "total_applications": total_applications,
        "total_essays": total_essays,
        "total_feedback": total_feedback,
        "total_events": total_events,
        "recent_feedback_7d": recent_feedback_7d,
        "recent_events_7d": recent_events_7d,
        "dau_users_1d": dau_users_1d,
        "wau_users_7d": wau_users_7d,
        "new_users_7d": new_users_7d,
        "activated_users_7d": activated_users_7d,
        "activation_rate_7d": activation_rate_7d,
        "applications_created_7d": applications_created_7d,
        "essays_created_7d": essays_created_7d,
        "api_error_events_7d": api_error_events_7d,
        **interview_return_metrics(db, datetime.utcnow()),
        **signup_funnel(db, datetime.utcnow()),
    }


@router.get("/users", response_model=list[AdminUserRow])
async def get_admin_users(
    limit: int = Query(default=30, ge=1, le=200),
    _: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    rows = (
        db.query(
            User.id,
            User.email,
            User.name,
            User.role,
            User.email_verified,
            User.created_at,
            func.count(func.distinct(Essay.id)).label("essays_count"),
            func.count(func.distinct(ApplicationTracker.id)).label("applications_count"),
        )
        .outerjoin(Essay, Essay.user_id == User.id)
        .outerjoin(ApplicationTracker, ApplicationTracker.user_id == User.id)
        .group_by(User.id)
        .order_by(User.created_at.desc())
        .limit(limit)
        .all()
    )

    progress = user_progress(db, rows)
    return [
        {
            "id": row.id,
            "email": row.email,
            "name": row.name,
            "role": row.role or "user",
            "email_verified": bool(row.email_verified),
            "created_at": row.created_at,
            "essays_count": int(row.essays_count or 0),
            "applications_count": int(row.applications_count or 0),
            **progress[row.id],
        }
        for row in rows
    ]


@router.get("/events", response_model=list[AdminEventRow])
async def get_admin_events(
    limit: int = Query(default=60, ge=1, le=300),
    name: Optional[str] = Query(default=None, min_length=2, max_length=120),
    _: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    query = db.query(AdminEvent)
    if name:
        query = query.filter(AdminEvent.event_name == name.strip().lower())

    rows = query.order_by(AdminEvent.created_at.desc()).limit(limit).all()
    return rows


@router.get("/feedback", response_model=list[AdminFeedbackRow])
async def get_admin_feedback(
    limit: int = Query(default=30, ge=1, le=200),
    _: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    rows = (
        db.query(PilotFeedback, User.email)
        .join(User, User.id == PilotFeedback.user_id)
        .order_by(PilotFeedback.created_at.desc())
        .limit(limit)
        .all()
    )
    return [
        {
            "id": feedback.id,
            "user_id": feedback.user_id,
            "user_email": email,
            "category": feedback.category,
            "message": feedback.message,
            "page_context": feedback.page_context,
            "created_at": feedback.created_at,
        }
        for feedback, email in rows
    ]


@router.get("/events/breakdown", response_model=list[AdminEventBreakdownRow])
async def get_admin_events_breakdown(
    limit: int = Query(default=10, ge=1, le=50),
    _: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    rows = (
        db.query(AdminEvent.event_name, func.count(AdminEvent.id).label("count"))
        .group_by(AdminEvent.event_name)
        .order_by(func.count(AdminEvent.id).desc())
        .limit(limit)
        .all()
    )
    return [{"event_name": row.event_name, "count": int(row.count)} for row in rows]


@router.get("/events/coverage", response_model=AdminEventCoverageResponse)
async def get_admin_events_coverage(
    _: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    rows = (
        db.query(AdminEvent.event_name, func.count(AdminEvent.id).label("count"))
        .filter(
            and_(
                AdminEvent.created_at >= seven_days_ago,
                AdminEvent.event_name.in_(REQUIRED_EVENT_COVERAGE),
            )
        )
        .group_by(AdminEvent.event_name)
        .all()
    )
    counts = {row.event_name: int(row.count) for row in rows}
    items = [
        {"event_name": event_name, "count_7d": counts.get(event_name, 0), "covered": counts.get(event_name, 0) > 0}
        for event_name in REQUIRED_EVENT_COVERAGE
    ]
    missing_events = [item["event_name"] for item in items if not item["covered"]]
    return {
        "required_events": len(REQUIRED_EVENT_COVERAGE),
        "tracked_events_7d": len(REQUIRED_EVENT_COVERAGE) - len(missing_events),
        "missing_events": missing_events,
        "items": items,
    }


@router.patch("/users/{user_id}/role", response_model=AdminRoleUpdateResponse)
async def update_user_role(
    user_id: int,
    payload: AdminRoleUpdateRequest,
    current_admin: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    normalized_role = (payload.role or "").strip().lower()
    allowed_roles = {"user", "admin"}
    if normalized_role not in allowed_roles:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Role must be one of: {', '.join(sorted(allowed_roles))}"
        )

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    if user.id == current_admin.id and normalized_role != "admin":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You cannot remove your own admin access."
        )

    if user.role == "admin" and normalized_role != "admin":
        current_admin_count = db.query(func.count(User.id)).filter(User.role == "admin").scalar() or 0
        if current_admin_count <= 1:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="At least one admin user is required."
            )

    user.role = normalized_role
    db.commit()
    db.refresh(user)
    return {"id": user.id, "email": user.email, "role": user.role}


@router.get("/ai/runtime", response_model=AdminAiRuntimeConfigResponse)
async def get_ai_runtime_config(
    _: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    config = get_or_create_ai_runtime_config(db)
    readiness = provider_readiness()
    provider = (config.provider or "mock").strip().lower()
    if provider not in ALLOWED_AI_PROVIDERS:
        provider = "mock"
    return {
        "provider": provider,
        "ai_enabled": bool(config.ai_enabled),
        "openai_model": config.openai_model,
        "gemini_model": config.gemini_model,
        "provider_ready": readiness.get(provider, False),
        "provider_readiness": readiness,
        "updated_at": config.updated_at,
        "updated_by_user_id": config.updated_by_user_id,
    }


@router.put("/ai/runtime", response_model=AdminAiRuntimeConfigResponse)
async def put_ai_runtime_config(
    payload: AdminAiRuntimeConfigUpdateRequest,
    current_admin: User = Depends(require_admin_user),
    db: Session = Depends(get_db)
):
    provider = (payload.provider or "mock").strip().lower()
    if provider not in ALLOWED_AI_PROVIDERS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Provider must be one of: {', '.join(sorted(ALLOWED_AI_PROVIDERS))}"
        )

    config = update_ai_runtime_config(
        db,
        provider=provider,
        ai_enabled=bool(payload.ai_enabled),
        openai_model=payload.openai_model,
        gemini_model=payload.gemini_model,
        updated_by_user_id=current_admin.id,
    )
    readiness = provider_readiness()
    return {
        "provider": config.provider,
        "ai_enabled": bool(config.ai_enabled),
        "openai_model": config.openai_model,
        "gemini_model": config.gemini_model,
        "provider_ready": readiness.get(config.provider, False),
        "provider_readiness": readiness,
        "updated_at": config.updated_at,
        "updated_by_user_id": config.updated_by_user_id,
    }


router.include_router(operations_router)
router.include_router(catalog_admin_router)
