import { ViewTransition, type ReactNode } from "react";

/**
 * Wrap each page's content so route changes cross-fade with a soft lift.
 * It must live in the page, not the layout: layouts persist across
 * navigations, so their enter/exit would never fire.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
