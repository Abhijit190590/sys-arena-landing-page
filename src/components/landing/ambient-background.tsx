"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useAfterLoad } from "@/lib/use-after-load";

const AmbientScene = dynamic(
  () => import("@/components/landing/ambient-scene").then((module) => module.AmbientScene),
  { ssr: false, loading: () => <AmbientFallback /> },
);

function AmbientFallback() {
  return (
    <div className="ambient-scene" aria-hidden="true" data-ready="false">
      <div className="ambient-fallback" />
    </div>
  );
}

/** Shows the gradient background at once, then adds the 3D layer on larger screens after load. */
export function AmbientBackground() {
  const afterLoad = useAfterLoad();
  const [largeScreen, setLargeScreen] = useState(false);

  useEffect(() => {
    setLargeScreen(window.matchMedia("(min-width: 768px)").matches);
  }, []);

  return afterLoad && largeScreen ? <AmbientScene /> : <AmbientFallback />;
}
