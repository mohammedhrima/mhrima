"use client";

import DocPage from "@/components/DocPage";
import { uraJsTutorial } from "@/data/tutorials-urajs";

export default function UraJsPage() {
  return (
    <div className="page">
      <DocPage tutorial={uraJsTutorial} />
    </div>
  );
}
