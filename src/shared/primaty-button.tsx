import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode };

export function PrimaryButton({ children, className = "", ...rest }: Props) {
  return (
    <button
      {...rest}
      className={
        "w-full px-4.5 py-5 text-center bg-accent text-bg rounded-[14px] " +
        "font-bold text-lg tracking-[0.2px] select-none cursor-pointer " +
        "shadow-[0_8px_24px_rgba(56,200,232,0.25)] " +
        "transition active:scale-[0.98] " +
        className
      }
    >
      {children}
    </button>
  );
}
