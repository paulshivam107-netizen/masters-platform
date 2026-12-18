import React from "react";
import { Link, useParams } from "react-router-dom";
import { schools, schoolBySlug, TRACK_LABELS } from "../../content/schools";
import {
  ResourceShell,
  ResourceCta,
  SchoolList,
  ArticleLayout,
  RelatedLinks,
  NotFoundPage,
} from "./ResourcePages";
import { useAuth } from "../../contexts/AuthContext";
import TryOneQuestion from "./TryOneQuestion";
import { monthYear } from "../../content/dates";
import { indiaHub, indiaProgrammeRows } from "../../content/indiaHub";
import { guidesForSchool, seasonGuideLinks } from "../../content/schoolGuides";
import "./SchoolPages.css";
export const practiceNext = (school, programme = school.programmes[0]) =>
  `/app/interviews?programme=${encodeURIComponent(
    `${school.shortName} ${programme.name}`,
  )}`;

function SourceLink({ url, label = "Source" }) {
  return (
    <a className="sp-src" href={url} target="_blank" rel="noopener noreferrer">
      {label}
      <span className="sp-visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export function SchoolsPage() {
  return (
    <ResourceShell current="guides">
      <section className="rp-hero">
        <div className="rp-frame sp-index-head">
          <p className="rp-eyebrow">
            <span aria-hidden="true" />
            School interview pages
          </p>
          <h1>Interview preparation, school by school</h1>
          <p className="rp-lead">
            What each school says about its programmes, its interview and where
            graduates go, with a link to the official source for every fact.
            Independent preparation guides, not affiliated with any school.
          </p>
        </div>
      </section>
      <section className="rp-library" aria-label="All schools">
        <div className="rp-frame">
          <SchoolList />
          <p className="sp-note">
            Preparing for an IIM or ISB interview? See{" "}
            <Link to={indiaHub.path}>the Indian MBA mock interview page</Link>{" "}
            for each programme&rsquo;s interview format in one place.
          </p>
          <RelatedLinks
            heading="PI and WAT season guides"
            links={seasonGuideLinks()}
          />
          <p className="sp-note">
            More schools are on the way. Facts are only added when a school
            states them on its own website or in its official employment report.
          </p>
        </div>
      </section>
    </ResourceShell>
  );
}

export function IndiaMockInterviewPage() {
  const groups = indiaProgrammeRows();
  return (
    <ResourceShell current="guides">
      <ArticleLayout
        header={
          <nav className="rp-breadcrumb" aria-label="Breadcrumb">
            <Link to="/schools">Schools</Link>
            <span aria-hidden="true"> / </span>
            <span>Indian MBA mock interview</span>
          </nav>
        }
        eyebrow={
          <>
            India · Facts checked{" "}
            <time dateTime={indiaHub.updated}>
              {monthYear(indiaHub.updated)}
            </time>
          </>
        }
        title="Mock interview for IIM, ISB and other Indian MBA programmes"
        summary="MockMBA is a free-to-use mock interviewer for MBA and executive MBA applicants. It asks questions drawn from your résumé and follows up on what you say. Below is what each Indian school says about its own interview, by programme, with the month we checked and a link to the source. Independent, not affiliated with any school."
        toc={[
          ...groups.map((group) => [group.track, group.label]),
          ["practice", "How the practice works"],
          ["faq", "Questions"],
        ]}
        tocLabel="On this page"
      >
        {groups.map((group) => (
          <section
            key={group.track}
            id={group.track}
            aria-labelledby={`${group.track}-h`}
          >
            <h2 id={`${group.track}-h`}>
              {group.label}: interview format by programme
            </h2>
            <div className="sp-cards">
              {group.rows.map(({ school, programme, facts }) => (
                <article
                  className="sp-card"
                  key={`${school.slug}-${programme.name}`}
                >
                  <p className="sp-tag">
                    Facts checked {monthYear(school.checked)}
                  </p>
                  <h3>
                    {school.shortName} {programme.name}
                  </h3>
                  <ul>
                    {facts.points.slice(0, 2).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="sp-sources-inline">
                    Sources: <FactSources school={school} facts={facts} />
                    {" · "}
                    <Link to={`/schools/${school.slug}`}>
                      Full {school.shortName} page
                    </Link>
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}
        <section id="practice" aria-labelledby="practice-h">
          <h2 id="practice-h">How the practice works</h2>
          <p>
            You upload your résumé or paste the text, review it, and get three
            opening questions. Each has a follow-up and a deeper follow-up, and
            each shows the résumé line it is based on, so you can see why it was
            asked.
          </p>
          <p>
            <Link to="/mba-interview-practice">
              See how résumé-based follow-ups work
            </Link>
            , or read{" "}
            <Link to="/guides/mba-interview-from-resume">
              how to prepare for follow-up questions on your résumé
            </Link>
            .
          </p>
        </section>
        <section id="faq" aria-labelledby="faq-h">
          <h2 id="faq-h">Questions</h2>
          <h3>Is the mock interview free?</h3>
          <p>
            Free to use right now. You sign up, add your résumé and start a mock
            interview.
          </p>
          <h3>Does MockMBA use the real IIM or ISB interview questions?</h3>
          <p>
            No. MockMBA does not claim to reproduce any school&rsquo;s
            interview. It asks questions drawn from your own résumé and follows
            up on what you say. For each school&rsquo;s format, use the facts
            above and the school&rsquo;s own pages.
          </p>
          <h3>Is MockMBA affiliated with any IIM, ISB or other school?</h3>
          <p>
            No. MockMBA is independent. Every school fact on this page comes
            from the school&rsquo;s own website, with the source link and the
            month we checked.
          </p>
          <h3>How current are the facts?</h3>
          <p>
            Each card shows the month we last checked the school&rsquo;s pages.
            Schools can change their process between admission cycles, so
            confirm with the school&rsquo;s own instructions for the current
            cycle.
          </p>
        </section>
        <RelatedLinks
          heading="PI and WAT season guides"
          links={seasonGuideLinks()}
        />
        <p className="sp-disclaimer">
          Independent preparation guide, not affiliated with any school. Check
          each school&rsquo;s own pages for current requirements.
        </p>
      </ArticleLayout>
      <section className="rp-closing">
        <div className="rp-frame rp-closing-inner">
          <h2>Practise for your IIM or ISB interview</h2>
          <p>
            Free to use right now. Sign up, add your résumé and start a mock
            interview.
          </p>
          <ResourceCta next="/app/interviews">
            Start a mock interview
          </ResourceCta>
        </div>
      </section>
    </ResourceShell>
  );
}

function Programmes({ school }) {
  const { user } = useAuth();
  // Same rule as ResourceCta: signed-out visitors sign up first, then land in the interview.
  const practiseTo = (p) => {
    const next = practiceNext(school, p);
    return user ? next : `/auth?mode=signup&next=${encodeURIComponent(next)}`;
  };
  return (
    <section id="programmes" aria-labelledby="programmes-h">
      <h2 id="programmes-h">Programmes</h2>
      <div className="sp-cards">
        {school.programmes.map((p) => (
          <article className="sp-card" key={p.name}>
            {p.track && <p className="sp-tag">{TRACK_LABELS[p.track]}</p>}
            <h3>{p.name}</h3>
            <p>{p.format}</p>
            <dl>
              <div>
                <dt>Duration</dt>
                <dd>{p.duration}</dd>
              </div>
              {p.intake && (
                <div>
                  <dt>Intake</dt>
                  <dd>{p.intake}</dd>
                </div>
              )}
              {p.experience && (
                <div>
                  <dt>Experience</dt>
                  <dd>{p.experience}</dd>
                </div>
              )}
            </dl>
            <SourceLink url={p.source} />
            {school.programmes.length > 1 && (
              <Link className="sp-practise" to={practiseTo(p)}>
                Practise for {p.name}
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function FactSources({ school, facts }) {
  return (
    <>
      {facts.sources.map((url, i) => (
        <React.Fragment key={url}>
          {i > 0 && ", "}
          <SourceLink
            url={url}
            label={school.sources.find((x) => x.url === url)?.label}
          />
        </React.Fragment>
      ))}
    </>
  );
}

function InterviewFacts({ school, facts, heading }) {
  return (
    <>
      <h3>{heading}</h3>
      <ul>
        {facts.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {facts.note && <p>{facts.note}</p>}
      <p className="sp-sources-inline">
        Sources: <FactSources school={school} facts={facts} />
      </p>
    </>
  );
}

function Interview({ school }) {
  const { interview } = school;
  const programmeInterviews = school.programmes.filter((p) => p.interview);
  return (
    <section id="interview" aria-labelledby="interview-h">
      <h2 id="interview-h">The interview</h2>
      {interview && (
        <InterviewFacts
          school={school}
          facts={interview}
          heading={
            programmeInterviews.length
              ? `${school.programmes[0].name}: what ${school.shortName} says`
              : `What ${school.shortName} says`
          }
        />
      )}
      {programmeInterviews.map((p) => (
        <InterviewFacts
          key={p.name}
          school={school}
          facts={p.interview}
          heading={`${p.name}: what ${school.shortName} says`}
        />
      ))}
      {school.faq?.length > 0 && (
        <>
          <h3>Quick answers</h3>
          <dl>
            {school.faq.map(({ q, a }) => (
              <React.Fragment key={q}>
                <dt>{q}</dt>
                <dd>{a}</dd>
              </React.Fragment>
            ))}
          </dl>
        </>
      )}
      {!interview && !programmeInterviews.length && (
        <p>
          We haven&rsquo;t found an official description of {school.shortName}
          &rsquo;s interview format to cite yet. Most panels for this kind of
          programme probe the topics below.
        </p>
      )}
      <aside className="sp-guidance" aria-label="Our general guidance">
        <p className="sp-tag">
          Our general guidance, not from {school.shortName}
        </p>
        <p>
          Interviews for programmes like these tend to probe the same few
          things, whatever the exact format:
        </p>
        <ul>
          <li>
            <strong>Motivation:</strong> why this programme, why now, and what
            you will do with it.
          </li>
          <li>
            <strong>Experience:</strong> the choices and results on your résumé,
            in your own words and with specifics.
          </li>
          <li>
            <strong>Fit:</strong> what you will add to a class, and how you work
            with other people.
          </li>
          <li>
            <strong>Direction:</strong> whether your goals follow from your
            story so far.
          </li>
        </ul>
        <p>
          Prepare a few examples you can adapt to different questions rather
          than a script, and check the school&rsquo;s own instructions for the
          current cycle.
        </p>
      </aside>
    </section>
  );
}

function Careers({ school }) {
  const { careers } = school;
  if (!careers)
    return (
      <section id="careers" aria-labelledby="careers-h">
        <h2 id="careers-h">Where graduates go</h2>
        <p>
          We couldn&rsquo;t find an official {school.shortName} placement or
          employment report to cite yet, so we don&rsquo;t summarise outcomes
          here. Check the school&rsquo;s own careers pages.
        </p>
      </section>
    );
  return (
    <section id="careers" aria-labelledby="careers-h">
      <h2 id="careers-h">Where graduates go</h2>
      <p>
        From {careers.report} ({careers.year}).
      </p>
      <h3>Sectors</h3>
      <ul>
        {careers.sectors.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {careers.functions && (
        <>
          <h3>Functions</h3>
          <ul>
            {careers.functions.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </>
      )}
      {careers.note && <p>{careers.note}</p>}
      <p className="sp-sources-inline">
        <SourceLink url={careers.source} label="Official report" />
      </p>
    </section>
  );
}

function Prepare({ school }) {
  return (
    <section id="prepare" aria-labelledby="prepare-h">
      <h2 id="prepare-h">How to prepare</h2>
      <p>
        Start with your own story. Most questions at this stage come back to
        what is on your résumé and the examples behind it.
      </p>
      <ul>
        <li>
          <Link to="/guides/mba-interview-from-resume">
            Prepare for follow-up questions on your résumé
          </Link>
        </li>
        <li>
          <Link to="/guides/mba-interview-story-bank">
            Build a story bank you can adapt in the room
          </Link>
        </li>
        {school.slug === "isb" && (
          <li>
            <Link to="/guides/isb-pgp-interview">
              ISB PGP interview: what to expect and how to prepare
            </Link>
          </li>
        )}
        {school.region === "India" && (
          <li>
            <Link to={indiaHub.path}>
              Interview format for every Indian programme, in one place
            </Link>
          </li>
        )}
      </ul>
      <p>
        Then practise out loud. You get questions drawn from your own résumé and
        follow-ups that quote your answers.
      </p>
    </section>
  );
}

function Sources({ school }) {
  return (
    <section id="sources" aria-labelledby="sources-h">
      <h2 id="sources-h">Sources</h2>
      <p>
        Every fact above comes from {school.shortName}&rsquo;s own website or
        its official employment report. Facts checked{" "}
        {monthYear(school.checked)}.
      </p>
      <ul>
        {school.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label}
              <span className="sp-visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Answer first: lead with what the school says about its flagship programme's interview.
const schoolSummary = ({ shortName, programmes, interview, checked }) => {
  const points = interview?.points || [];
  const facts =
    points[1] && points[0].length + points[1].length <= 260
      ? `${points[0]} ${points[1]}`
      : points[0];
  return facts
    ? `${shortName} ${programmes[0].name} interview, as ${shortName} describes it: ${facts} Facts checked ${monthYear(checked)}. Independent guide, not affiliated with ${shortName}.`
    : `Programmes, what ${shortName} says about its interview, and where graduates go. Independent preparation guide, not affiliated with ${shortName}.`;
};

export function SchoolPage() {
  const { slug } = useParams();
  const school = schoolBySlug(slug);
  if (!school) return <NotFoundPage />;
  return (
    <ResourceShell current="guides">
      <ArticleLayout
        header={
          <nav className="rp-breadcrumb" aria-label="Breadcrumb">
            <Link to="/schools">Schools</Link>
            <span aria-hidden="true"> / </span>
            <span>{school.shortName}</span>
          </nav>
        }
        eyebrow={
          <>
            {school.name} · {school.country} · Facts checked{" "}
            <time dateTime={school.checked}>{monthYear(school.checked)}</time>
          </>
        }
        title={`${school.shortName} interview preparation`}
        summary={schoolSummary(school)}
        toc={[
          ["programmes", "Programmes"],
          ["interview", "The interview"],
          ["careers", "Where graduates go"],
          ["prepare", "How to prepare"],
          ["sources", "Sources"],
        ]}
      >
        <Programmes school={school} />
        <Interview school={school} />
        <Careers school={school} />
        <Prepare school={school} />
        <Sources school={school} />
        <RelatedLinks
          heading="Guides for this school"
          links={guidesForSchool(school)}
        />
        <RelatedLinks
          heading="More schools"
          links={schools
            .filter((s) => s.slug !== school.slug && s.region === school.region)
            .slice(0, 8)
            .map((s) => [`/schools/${s.slug}`, s.shortName])}
        />
        <p className="sp-disclaimer">
          Independent preparation guide, not affiliated with {school.shortName}.
          Check the school&rsquo;s own pages for current requirements.
        </p>
      </ArticleLayout>
      <section className="rp-closing">
        <div className="rp-frame rp-closing-inner">
          <h2>Practise for {school.shortName}</h2>
          <p>
            Free to use right now. Sign up, add your résumé and start a mock
            interview.
          </p>
          <ResourceCta next={practiceNext(school)}>
            Practise for {school.shortName}
          </ResourceCta>
          <TryOneQuestion
            source={`school:${school.slug}`}
            next={`${practiceNext(school)}&from=try`}
          />
        </div>
      </section>
    </ResourceShell>
  );
}
