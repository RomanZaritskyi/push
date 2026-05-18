import { useTheme } from "../../theme/theme-provider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const opts: Array<{ value: "dark" | "light"; label: string }> = [
    { value: "dark", label: "Dark" },
    { value: "light", label: "Light" },
  ];

  return (
    <div className="flex p-0.75 bg-surface2/75 backdrop-blur-sm border border-border-soft rounded-full">
      {opts.map((o) => {
        const active = o.value === theme;
        return (
          <button
            key={o.value}
            onClick={() => setTheme(o.value)}
            className={
              "px-3 py-1.25 rounded-full text-[11px] font-bold cursor-pointer select-none transition " +
              (active ? "bg-accent text-bg" : "bg-transparent text-muted")
            }
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
