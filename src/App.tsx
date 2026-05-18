import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./auth/protected-route";
import { Home } from "./features/home/home";
import { SignIn } from "./features/auth/sign-in";
import { LogPushups } from "./features/log/log-pushups";
import { Done } from "./features/done/done";
import { Charts } from "./features/charts/charts";
import { Profile } from "./features/profile/profile";
import { AppBackground } from "./shared/app-background";
import { AppShell } from "./shared/app-shell";

function App() {
  return (
    <BrowserRouter>
      <AppBackground />
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<SignIn />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/log"
            element={
              <ProtectedRoute>
                <LogPushups />
              </ProtectedRoute>
            }
          />
          <Route
            path="/done"
            element={
              <ProtectedRoute>
                <Done />
              </ProtectedRoute>
            }
          />
          <Route
            path="/charts"
            element={
              <ProtectedRoute>
                <Charts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
