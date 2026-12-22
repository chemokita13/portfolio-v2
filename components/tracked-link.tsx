"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  analyticsEvent: string;
  analyticsData?: Record<string, string>;
};

export function TrackedLink({
  analyticsEvent,
  analyticsData,
  onClick,
  ...props
}: Props) {
  return (
    <a
      {...props}
      onClick={(event) => {
        trackEvent(analyticsEvent, analyticsData);
        onClick?.(event);
      }}
    />
  );
}
