"use client";

import { getAiTool } from "@/lib/tools/ai-tools";
import { AiToolForm } from "./AiToolForm";
import {
  AdsBudgetCalculator,
  RoasCalculator,
  MarketingBudgetAllocator,
  WebsiteCostEstimator,
  AutomationRoiCalculator,
} from "./Calculators";
import { SpeedSnapshot } from "./SpeedSnapshot";
import { SeoAuditor } from "./SeoAuditor";

const CLIENT: Record<string, React.ComponentType> = {
  "ads-budget-calculator": AdsBudgetCalculator,
  "roas-calculator": RoasCalculator,
  "marketing-budget-allocator": MarketingBudgetAllocator,
  "website-cost-estimator": WebsiteCostEstimator,
  "ai-automation-roi-calculator": AutomationRoiCalculator,
  "website-speed-snapshot": SpeedSnapshot,
  "seo-website-auditor": SeoAuditor,
};

export function ToolRenderer({ slug }: { slug: string }) {
  const ClientComp = CLIENT[slug];
  if (ClientComp) return <ClientComp />;

  const aiDef = getAiTool(slug);
  if (aiDef) return <AiToolForm def={aiDef} />;

  return (
    <p className="text-center text-nomatic-navy/50">
      This tool is coming soon.
    </p>
  );
}
