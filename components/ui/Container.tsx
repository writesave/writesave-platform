import type { ComponentProps, ElementType } from "react";

import { cn } from "@/lib/utils";

export interface ContainerProps extends ComponentProps<"div"> {
  as?: ElementType;
}

export function Container({
  as: Component = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component className={cn("mx-auto w-full max-w-7xl px-4", className)} {...props}>
      {children}
    </Component>
  );
}
