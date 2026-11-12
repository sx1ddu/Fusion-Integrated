import { lazy, type ReactNode } from "react";
import type { RouteObject } from "react-router-dom";

import { RequirePermission } from "../../auth/RequirePermission";

const QuizListPage = lazy(() => import("./pages/QuizListPage"));
const QuizDetailPage = lazy(() => import("./pages/QuizDetailPage"));
const QuizTakePage = lazy(() => import("./pages/QuizTakePage"));
const QuestionBankPage = lazy(() => import("./pages/QuestionBankPage"));
const QuizGradingPage = lazy(() => import("./pages/QuizGradingPage"));

function guarded(permission: string, page: ReactNode) {
  return <RequirePermission permission={permission}>{page}</RequirePermission>;
}

export const routes: RouteObject[] = [
  { index: true, element: <QuizListPage /> },
  { path: "my", element: guarded("quiz.attempt", <QuizListPage />) },
  { path: "question-bank", element: guarded("quiz.question_bank.manage", <QuestionBankPage />) },
  { path: ":id", element: <QuizDetailPage /> },
  { path: ":id/take", element: guarded("quiz.attempt", <QuizTakePage />) },
  { path: ":id/submissions", element: guarded("quiz.evaluate", <QuizGradingPage />) },
];

