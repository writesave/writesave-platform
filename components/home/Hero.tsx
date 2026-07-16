import type { ComponentProps, ReactNode } from "react";

import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface HeroProps extends ComponentProps<"section"> {
  heading?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export function Hero({
  heading,
  description,
  actions,
  className,
  children,
  ...props
}: HeroProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      {children ?? (
        <Container className="flex flex-col gap-4 py-12">
          {heading ? <div>{heading}</div> : null}
          {description ? <div>{description}</div> : null}
          {actions ? <div>{actions}</div> : null}
        </Container>
      )}
    </section>
  );
}
