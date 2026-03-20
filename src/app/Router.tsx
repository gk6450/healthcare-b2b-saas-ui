import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "@/shared/stores/authStore";
import { AppLayout } from "@/shared/components/layout/AppLayout";
import { PageLoader } from "@/shared/components/common/LoadingSpinner";
import { ErrorBoundary } from "@/shared/components/common/ErrorBoundary";

const LoginPage = lazy(() => import("@/modules/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/modules/auth/pages/RegisterPage"));
const DashboardPage = lazy(() => import("@/modules/dashboard/pages/DashboardPage"));
const AnalyticsPage = lazy(() => import("@/modules/analytics/pages/AnalyticsPage"));
const PatientsPage = lazy(() => import("@/modules/patients/pages/PatientsPage"));

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isInitialized } = useAuthStore();

  if (!isInitialized) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, isInitialized } = useAuthStore();

  if (!isInitialized) return <PageLoader />;
  if (user) return <Navigate to="/" replace />;

  return <>{children}</>;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                  <LoginPage />
                </Suspense>
              </ErrorBoundary>
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                  <RegisterPage />
                </Suspense>
              </ErrorBoundary>
            </PublicRoute>
          }
        />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                  <DashboardPage />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="analytics"
            element={
              <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                  <AnalyticsPage />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="patients"
            element={
              <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                  <PatientsPage />
                </Suspense>
              </ErrorBoundary>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
