"use client";

import dynamic from "next/dynamic";

const EmberScene = dynamic(() => import("./EmberScene"), {
  ssr: false,
  loading: () => null,
});

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* CSS gradient fallback with dramatic red glow spots */}
      <div className="absolute inset-0 bg-dark-900">
        <div className="absolute top-[15%] left-[20%] w-[500px] h-[500px] rounded-full bg-red-600/[0.07] blur-[150px]" />
        <div className="absolute bottom-[20%] right-[15%] w-[450px] h-[450px] rounded-full bg-ember-500/[0.08] blur-[130px]" />
        <div className="absolute top-[60%] left-[50%] w-[350px] h-[350px] rounded-full bg-red-900/[0.06] blur-[100px] -translate-x-1/2" />
        <div className="absolute top-[5%] right-[30%] w-[300px] h-[300px] rounded-full bg-ember-700/[0.05] blur-[120px]" />
        <div className="absolute bottom-[10%] left-[40%] w-[400px] h-[400px] rounded-full bg-red-800/[0.04] blur-[140px]" />
      </div>

      {/* Three.js overlay */}
      <div className="absolute inset-0 opacity-70">
        <EmberScene />
      </div>
    </div>
  );
}
