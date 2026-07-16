import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

export interface NavigationProps extends ComponentProps<"nav"> {
  items?: NavItem[];
  ariaLabel?: string;
}

export function Navigation({
  items = [],
  ariaLabel = "Main navigation",
  className,
  children,
  ...props
}: NavigationProps) {
  return (
    <nav aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      {children ?? (
        <ul className="flex flex-wrap items-center gap-4">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
