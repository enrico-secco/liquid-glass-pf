"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const noSubscribe = () => () => {};
const fromQuery = () =>
  new URLSearchParams(window.location.search).get("from") === "memphis"
    ? "/memphis#client-work"
    : "/#client-work";

/**
 * "Back to work": returns to the client-work block of the variant the
 * visitor came from. Memphis links add `?from=memphis`; it is read on the
 * client only (the server snapshot is the default), so the case study
 * pages stay fully static.
 */
export default function BackLink({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const href = useSyncExternalStore(noSubscribe, fromQuery, () => "/#client-work");
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
