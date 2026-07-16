import type { ComponentProps, ReactNode } from "react";

import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface FooterProps extends ComponentProps<"footer"> {
  logo?: ReactNode;
  copyright?: ReactNode;
  links?: ReactNode;
}

export function Footer({
  logo,
  copyright,
  links,
  className,
  children,
  ...props
}: FooterProps) {
  return (
    <footer className={cn("w-full", className)} {...props}>
      {children ?? (
        <Container className="flex flex-col gap-4 py-8">
          {logo ? <div>{logo}</div> : null}
          {links ? <div>{links}</div> : null}
          {copyright ? <div>{copyright}</div> : null}
        </Container>
      )}
    </footer>
  );
}
