import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode };

export function OutlineButton({ children, className = "", ...rest }: Props) {
  return (
    <button
      {...rest}
      className={
        "w-full px-4.5 py-5 text-center bg-transparent text-ink " +
        "border-[1.4px] border-border rounded-[14px] " +
        "font-bold text-lg tracking-[0.2px] select-none cursor-pointer " +
        "transition active:scale-[0.98] " +
        className
      }
    >
      {children}
    </button>
  );
}
