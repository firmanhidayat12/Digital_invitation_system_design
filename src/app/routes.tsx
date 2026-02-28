import { createBrowserRouter } from "react-router";
import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./components/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import TemplateManagementPage from "./pages/TemplateManagementPage";
import CategoryManagementPage from "./pages/CategoryManagementPage";
import CreateOrderPage from "./pages/CreateOrderPage";
import PreviewPage from "./pages/PreviewPage";
import PublishManagerPage from "./pages/PublishManagerPage";
import PublicInvitationPage from "./pages/PublicInvitationPage";
import SettingsPage from "./pages/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "templates",
        element: <TemplateManagementPage />,
      },
      {
        path: "categories",
        element: <CategoryManagementPage />,
      },
      {
        path: "orders/new",
        element: <CreateOrderPage />,
      },
      {
        path: "orders/:id/preview",
        element: <PreviewPage />,
      },
      {
        path: "publish",
        element: <PublishManagerPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
    ],
  },
  {
    path: "/i/:subdomain",
    element: <PublicInvitationPage />,
  },
]);
