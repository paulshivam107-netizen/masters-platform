import unittest
from unittest import mock

from services import interview_provider as provider


class _Stop(Exception):
    pass


class FeedbackRubricTest(unittest.TestCase):
    def task(self):
        with mock.patch.object(provider, "_structured", side_effect=_Stop) as structured:
            with self.assertRaises(_Stop):
                provider.feedback({"route": "auto"}, [])
        return structured.call_args.args[0]

    def test_debrief_speaks_to_the_applicant(self):
        self.assertIn("second person (you, your)", self.task())

    def test_student_activities_are_not_work_experience(self):
        task = self.task()
        self.assertIn("college events, clubs and coursework go under projects", task)
        self.assertIn("cannot be strong", task)


if __name__ == "__main__":
    unittest.main()
