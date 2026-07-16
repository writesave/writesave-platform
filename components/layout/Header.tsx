import type { ComponentProps, ReactNode } from "react";

import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

import { Navigation } from "./Navigation";

export interface HeaderProps extends ComponentProps<"header"> {
  logo?: ReactNode;
  navItems?: NavItem[];
  actions?: ReactNode;
}

export function Header({
  logo,
  navItems,
  actions,
  className,
  children,
  ...props
}: HeaderProps) {
  return (
    <header className={cn("w-full", className)} {...props}>
      {children ?? (
        <Container className="flex items-center justify-between gap-4 py-4">
          <div>{logo}</div>
          <Navigation items={navItems} />
          {actions ? <div>{actions}</div> : null}
        </Container>
      )}
    </header>
  );
}
