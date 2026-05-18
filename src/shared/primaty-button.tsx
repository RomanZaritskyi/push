import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Button } from "@/components/ui/button";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode };

export function PrimaryButton({ children, className, ...rest }: Props) {
  return (
    <Button variant="default" size="lg" className={className} {...rest}>
      {children}
    </Button>
  );
}
