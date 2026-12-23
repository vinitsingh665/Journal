"use client";

import * as React from "react";
import * as TopLoaderPkg from "nextjs-toploader";

type TopLoaderProps = React.ComponentProps<typeof import("nextjs-toploader").default>;

function resolveComponent(mod: unknown): React.ComponentType<TopLoaderProps> | null {
  let current: unknown = mod;
  for (let i = 0; i < 4; i++) {
    if (typeof current === "function") {
      return current as React.ComponentType<TopLoaderProps>;
    }
    if (current && typeof current === "object" && "default" in current) {
      current = (current as { default: unknown }).default;
    } else {
      break;
    }
  }
  return null;
}

const ResolvedTopLoader = resolveComponent(TopLoaderPkg);

export function TopLoader(props: TopLoaderProps) {
  if (!ResolvedTopLoader) return null;
  return <ResolvedTopLoader {...props} />;
}
