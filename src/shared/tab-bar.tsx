import { NavLink } from "react-router-dom";
import { HomeIcon, ChartIcon, UserIcon } from "./icons";
import type { ReactNode } from "react";

const tabs = [
  { to: "/home", label: "Home", icon: HomeIcon },
  { to: "/charts", label: "Progress", icon: ChartIcon },
  { to: "/profile", label: "Profile", icon: UserIcon },
];

export function TabBar() {
  return (
    <nav className="flex justify-around items-end pt-3.5 px-4.5 pb-7 border-t border-border-soft">
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} className="no-underline">
          {({ isActive }) => (
            <Item active={isActive}>
              <Icon color="currentColor" />
              <span className="text-[10px] font-bold tracking-wider uppercase mt-1">
                {label}
              </span>
            </Item>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

function Item({ active, children }: { active: boolean; children: ReactNode }) {
  return (
    <div
      className={
        "flex flex-col items-center gap-0.5 " +
        (active ? "text-accent" : "text-muted2")
      }
    >
      {children}
    </div>
  );
}
