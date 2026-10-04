import { lazy, type ReactNode } from "react";
import { Navigate, type RouteObject } from "react-router-dom";

import { RequirePermission } from "../../auth/RequirePermission";

const MyLeavePage = lazy(() => import("./pages/MyLeavePage"));
const BalancePage = lazy(() => import("./pages/BalancePage"));
const TasksPage = lazy(() => import("./pages/TasksPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));

function guarded(permission: string, page: ReactNode) {
  return <RequirePermission permission={permission}>{page}</RequirePermission>;
}

export const routes: RouteObject[] = [
  { index: true, element: <Navigate to="mine" replace /> },
  { path: "mine", element: guarded("employee_leave.request.create", <MyLeavePage />) },
  { path: "balances", element: guarded("employee_leave.balance.view_self", <BalancePage />) },
  { path: "tasks", element: guarded("employee_leave.request.work_queue", <TasksPage />) },
  { path: "admin", element: guarded("employee_leave.configuration.manage", <AdminPage />) },
];