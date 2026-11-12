import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../auth/AuthProvider";
import { errorMessage } from "../../../lib/http";
import { createQuiz, fetchQuizzes } from "../api";
import type { Quiz } from "../types";

export default function QuizListPage() {
  const { can } = useAuth();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [courseId, setCourseId] = useState(1);
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [createError, setCreateError] = useState<string | null>(null);

  const reload = () => {
    setLoading(true);
    fetchQuizzes()
      .then((data) => setQuizzes(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reload();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);
    try {
      await createQuiz({
        title: title.trim(),
        course_id: courseId,
        duration_minutes: durationMinutes,
      });
      setTitle("");
      setShowCreate(false);
      reload();
    } catch (err) {
      setCreateError(errorMessage(err));
    }
  };

  if (loading) return <div className="p-4">Loading quizzes...</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Quiz Management</h1>
        {can("quiz.manage") && (
          <button
            type="button"
            onClick={() => setShowCreate((open) => !open)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {showCreate ? "Cancel" : "Create Quiz"}
          </button>
        )}
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="bg-white p-4 rounded-lg border space-y-3">
          {createError && <div className="text-red-600 text-sm">{createError}</div>}
          <div className="flex gap-3 flex-wrap">
            <input
              required
              placeholder="Quiz title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border rounded px-3 py-1.5"
            />
            <input
              type="number"
              min={1}
              value={courseId}
              onChange={(e) => setCourseId(Number(e.target.value))}
              placeholder="Course ID"
              className="border rounded px-3 py-1.5 w-28"
            />
            <input
              type="number"
              min={1}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              placeholder="Minutes"
              className="border rounded px-3 py-1.5 w-28"
            />
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-1.5 rounded hover:bg-green-700"
            >
              Save
            </button>
          </div>
        </form>
      )}

      <div className="bg-white shadow rounded-lg overflow-hidden border">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {quizzes.map((quiz) => (
              <tr key={quiz.id}>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{quiz.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">Course #{quiz.course_id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{quiz.duration_minutes} mins</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-semibold rounded ${
                    quiz.status === "AVAILABLE" ? "bg-green-100 text-green-800" :
                    quiz.status === "DRAFT" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"
                  }`}>
                    {quiz.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm space-x-2">
                  <Link to={`/quiz/${quiz.id}`} className="text-blue-600 hover:underline">
                    View
                  </Link>
                  {quiz.status === "AVAILABLE" && (
                    <Link to={`/quiz/${quiz.id}/take`} className="text-green-600 hover:underline font-semibold">
                      Attempt
                    </Link>
                  )}
                </td>
              </tr>
            ))}
            {quizzes.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  No quizzes available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
