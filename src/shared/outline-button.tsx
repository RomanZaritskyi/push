import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Button } from "@/components/ui/button";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode };

export function OutlineButton({ children, className, ...rest }: Props) {
  return (
    <Button variant="outline" size="lg" className={className} {...rest}>
      {children}
    </Button>
  );
}
