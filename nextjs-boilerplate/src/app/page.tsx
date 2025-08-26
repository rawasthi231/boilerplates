import dynamic from "next/dynamic";

import React, { Suspense } from "react";

import { I18nProvider } from "@/context/I18nContext";

const HomeContent = dynamic(() => import("@/components/HomeContent"), {
  ssr: true,
});

export default function Home() {
  return (
    <I18nProvider>
      <Suspense fallback={<div>Loading...</div>}>
        <HomeContent />
      </Suspense>
    </I18nProvider>
  );
}
