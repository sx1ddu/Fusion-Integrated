import { http } from "../../lib/http";
import type { Quiz, QuizAttempt } from "./types";

export async function fetchQuizzes(courseId?: number): Promise<Quiz[]> {
  const res = await http.get<Quiz[]>("/quiz/quizzes/", {
    params: courseId ? { course_id: courseId } : undefined,
  });
  return res.data;
}

export async function fetchQuiz(id: number): Promise<Quiz> {
  return (await http.get<Quiz>(`/quiz/quizzes/${id}/`)).data;
}

export async function createQuiz(data: Partial<Quiz>): Promise<Quiz> {
  return (await http.post<Quiz>("/quiz/quizzes/", data)).data;
}

export async function publishQuiz(id: number): Promise<Quiz> {
  return (await http.post<Quiz>(`/quiz/quizzes/${id}/publish/`)).data;
}

export async function startAttempt(quizId: number): Promise<QuizAttempt> {
  return (await http.post<QuizAttempt>(`/quiz/quizzes/${quizId}/start/`)).data;
}

export async function saveAttemptAnswer(
  attemptId: number,
  questionId: number,
  answer: unknown,
): Promise<unknown> {
  return (
    await http.post(`/quiz/attempts/${attemptId}/save/`, {
      question_id: questionId,
      answer,
    })
  ).data;
}

export async function recordViolation(
  attemptId: number,
): Promise<{ status: string; tab_violations: number }> {
  return (
    await http.post<{ status: string; tab_violations: number }>(
      `/quiz/attempts/${attemptId}/violation/`,
    )
  ).data;
}

export async function submitAttempt(attemptId: number): Promise<QuizAttempt> {
  return (await http.post<QuizAttempt>(`/quiz/attempts/${attemptId}/submit/`)).data;
}
