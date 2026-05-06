import type { HTMLAttributes } from "react";

export interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  id: string;
}

export function SectionWrapper({
  id,
  className = "",
  children,
  ...rest
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-14 md:scroll-mt-24 md:py-20 ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}
