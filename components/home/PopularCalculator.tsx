import type { ComponentProps, ReactNode } from "react";

import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Calculator } from "@/types";

export interface PopularCalculatorProps extends ComponentProps<"section"> {
  heading?: ReactNode;
  calculators?: Calculator[];
  renderCalculator?: (calculator: Calculator) => ReactNode;
}

export function PopularCalculator({
  heading,
  calculators = [],
  renderCalculator,
  className,
  children,
  ...props
}: PopularCalculatorProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      {children ?? (
        <Container className="flex flex-col gap-4 py-12">
          {heading ? <div>{heading}</div> : null}
          <ul className="flex flex-col gap-4">
            {calculators.map((calculator) => (
              <li key={calculator.id}>
                {renderCalculator ? (
                  renderCalculator(calculator)
                ) : (
                  <span>{calculator.name}</span>
                )}
              </li>
            ))}
          </ul>
        </Container>
      )}
    </section>
  );
}
