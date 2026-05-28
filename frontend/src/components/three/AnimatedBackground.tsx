"use client";

import dynamic from "next/dynamic";

const EmberScene = dynamic(() => import("./EmberScene"), {
  ssr: false,
  loading: () => null,
});

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* CSS gradient fallback that always renders */}
      <div className="absolute inset-0 bg-dark-900">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-ember-500/5 blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-ember-700/5 blur-[100px]" />
        <div className="absolute top-2/3 left-1/2 w-64 h-64 rounded-full bg-red-900/5 blur-[80px]" />
      </div>

      {/* Three.js overlay */}
      <div className="absolute inset-0 opacity-60">
        <EmberScene />
      </div>
    </div>
  );
}
