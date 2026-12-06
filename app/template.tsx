import { ViewTransition } from "react";

// A template remounts on every navigation (a layout does not), so each page
// fades up on enter and fades out on exit. Styles are in globals.css.
export default function Template({ children }: LayoutProps<"/">) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
