import { Outlet } from "react-router-dom";

export function AppShell() {
  return (
    <div className="mx-auto w-full max-w-110 min-h-screen flex flex-col">
      <Outlet />
    </div>
  );
}
