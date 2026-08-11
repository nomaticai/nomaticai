"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { useSessionId } from "./useSessionId";

/* ── Shared primitives ───────────────────────────────────── */

function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = "any",
  min = 0,
}: {
  label: string;
  value: number | "";
  onChange: (v: number | "") => void;
  prefix?: string;
  suffix?: string;
  step?: string;
  min?: number;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-geist font-semibold text-nomatic-navy">
        {label}
      </span>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-4 text-nomatic-navy/50">{prefix}</span>
        )}
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(e) =>
            onChange(e.target.value === "" ? "" : Number(e.target.value))
          }
          className={`w-full py-3 rounded-lg bg-white border border-nomatic-navy/10 text-nomatic-navy focus:outline-none focus:border-nomatic-mint focus:ring-2 focus:ring-nomatic-mint/30 transition ${
            prefix ? "pl-8" : "pl-4"
          } ${suffix ? "pr-12" : "pr-4"}`}
        />
        {suffix && (
          <span className="absolute right-4 text-nomatic-navy/50">{suffix}</span>
        )}
      </div>
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-geist font-semibold text-nomatic-navy">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function ResultStat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-lg p-5 flex flex-col ${
        highlight
          ? "bg-nomatic-navy text-white"
          : "bg-nomatic-mint-light text-nomatic-navy"
      }`}
    >
      <span
        className={`text-xs uppercase tracking-wider font-geist font-semibold ${
          highlight ? "text-nomatic-mint" : "text-nomatic-navy/60"
        }`}
      >
        {label}
      </span>
      <span className="text-2xl sm:text-3xl font-display-lg font-bold mt-1">
        {value}
      </span>
    </div>
  );
}

function Shell({
  inputs,
  results,
}: {
  inputs: React.ReactNode;
  results: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white rounded-xl diffused-shadow p-6 sm:p-8 flex flex-col gap-5 h-fit">
        {inputs}
      </div>
      <div className="flex flex-col gap-4">{results}</div>
    </div>
  );
}

function useLog(slug: string) {
  const sessionId = useSessionId();
  // Fire-and-forget usage log for client calculators (no PII).
  return () => {
    if (!sessionId) return;
    fetch("/api/tools/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toolSlug: slug, sessionId }),
    }).catch(() => {});
  };
}

/* ── 1. Ads Budget Calculator ────────────────────────────── */

export function AdsBudgetCalculator() {
  const [conversions, setConversions] = useState<number | "">(50);
  const [cvr, setCvr] = useState<number | "">(3);
  const [cpc, setCpc] = useState<number | "">(1.5);
  const log = useLog("ads-budget-calculator");

  const conv = Number(conversions) || 0;
  const rate = (Number(cvr) || 0) / 100;
  const cost = Number(cpc) || 0;
  const clicks = rate > 0 ? conv / rate : 0;
  const spend = clicks * cost;
  const cpa = conv > 0 ? spend / conv : 0;

  return (
    <Shell
      inputs={
        <>
          <NumberField label="Target conversions / month" value={conversions} onChange={setConversions} />
          <NumberField label="Conversion rate" value={cvr} onChange={setCvr} suffix="%" />
          <NumberField label="Avg. cost per click (CPC)" value={cpc} onChange={setCpc} prefix="$" />
          <button
            onClick={log}
            className="mt-2 text-sm text-nomatic-navy/50 self-start"
            type="button"
          >
            Results update live
          </button>
        </>
      }
      results={
        <>
          <ResultStat label="Required monthly budget" value={formatCurrency(spend)} highlight />
          <div className="grid grid-cols-2 gap-4">
            <ResultStat label="Clicks needed" value={formatNumber(Math.round(clicks))} />
            <ResultStat label="Cost per acquisition" value={formatCurrency(cpa)} />
          </div>
        </>
      }
    />
  );
}

/* ── 2. ROAS / Break-even Calculator ─────────────────────── */

export function RoasCalculator() {
  const [revenue, setRevenue] = useState<number | "">(10000);
  const [spend, setSpend] = useState<number | "">(2500);
  const [margin, setMargin] = useState<number | "">(60);

  const rev = Number(revenue) || 0;
  const sp = Number(spend) || 0;
  const m = (Number(margin) || 0) / 100;
  const roas = sp > 0 ? rev / sp : 0;
  const breakEven = m > 0 ? 1 / m : 0;
  const grossProfit = rev * m - sp;
  const profitable = roas >= breakEven;

  return (
    <Shell
      inputs={
        <>
          <NumberField label="Revenue from campaign" value={revenue} onChange={setRevenue} prefix="$" />
          <NumberField label="Ad spend" value={spend} onChange={setSpend} prefix="$" />
          <NumberField label="Gross profit margin" value={margin} onChange={setMargin} suffix="%" />
        </>
      }
      results={
        <>
          <ResultStat label="ROAS" value={`${roas.toFixed(2)}x`} highlight />
          <div className="grid grid-cols-2 gap-4">
            <ResultStat label="Break-even ROAS" value={`${breakEven.toFixed(2)}x`} />
            <ResultStat label="Net profit" value={formatCurrency(grossProfit)} />
          </div>
          <div
            className={`rounded-lg p-4 text-sm font-medium flex items-center gap-2 ${
              profitable
                ? "bg-secondary-container text-on-secondary-container"
                : "bg-error-container text-on-error-container"
            }`}
          >
            <Icon name={profitable ? "check_circle" : "warning"} />
            {profitable
              ? "Profitable — you're above break-even ROAS."
              : "Below break-even — raise ROAS or margin to profit."}
          </div>
        </>
      }
    />
  );
}

/* ── 3. Marketing Budget Allocator ───────────────────────── */

const STAGES: Record<string, Record<string, number>> = {
  "Early / Awareness": { "Paid Media": 40, SEO: 20, Content: 25, Automation: 15 },
  "Growth": { "Paid Media": 35, SEO: 30, Content: 20, Automation: 15 },
  "Scale / Efficiency": { "Paid Media": 25, SEO: 30, Content: 20, Automation: 25 },
};

export function MarketingBudgetAllocator() {
  const [budget, setBudget] = useState<number | "">(20000);
  const [stage, setStage] = useState("Growth");
  const split = STAGES[stage];
  const total = Number(budget) || 0;

  return (
    <Shell
      inputs={
        <>
          <NumberField label="Total monthly budget" value={budget} onChange={setBudget} prefix="$" />
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-geist font-semibold text-nomatic-navy">
              Growth stage
            </span>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint"
            >
              {Object.keys(STAGES).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </>
      }
      results={Object.entries(split).map(([channel, pct]) => (
        <div key={channel} className="bg-white rounded-lg diffused-shadow p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-geist font-semibold text-nomatic-navy">
              {channel}
            </span>
            <span className="font-bold text-nomatic-navy">
              {formatCurrency((total * pct) / 100)}{" "}
              <span className="text-nomatic-navy/50 text-sm">({pct}%)</span>
            </span>
          </div>
          <div className="h-2 rounded-full bg-nomatic-mint-light overflow-hidden">
            <div className="h-full bg-nomatic-mint" style={{ width: `${pct}%` }} />
          </div>
        </div>
      ))}
    />
  );
}

/* ── 4. Website Cost Estimator ───────────────────────────── */

export function WebsiteCostEstimator() {
  const [type, setType] = useState("Marketing website");
  const [pages, setPages] = useState<number | "">(8);
  const [cms, setCms] = useState("Yes");
  const [ecommerce, setEcommerce] = useState("No");
  const [custom, setCustom] = useState("Standard");

  const typeBase: Record<string, number> = {
    "Landing page": 1500,
    "Marketing website": 6000,
    "Web application": 18000,
  };
  const base = typeBase[type];
  const pageCost = (Number(pages) || 0) * 350;
  const cmsCost = cms === "Yes" ? 2500 : 0;
  const ecomCost = ecommerce === "Yes" ? 6000 : 0;
  const designMult = custom === "Premium custom" ? 1.6 : custom === "Standard" ? 1.15 : 1;
  const low = Math.round(((base + pageCost + cmsCost + ecomCost) * designMult) / 500) * 500;
  const high = Math.round((low * 1.5) / 500) * 500;

  return (
    <Shell
      inputs={
        <>
          <SelectField label="Project type" value={type} onChange={setType} options={Object.keys(typeBase)} />
          <NumberField label="Number of pages / screens" value={pages} onChange={setPages} min={1} />
          <SelectField label="Need a CMS?" value={cms} onChange={setCms} options={["Yes", "No"]} />
          <SelectField label="E-commerce?" value={ecommerce} onChange={setEcommerce} options={["No", "Yes"]} />
          <SelectField label="Design level" value={custom} onChange={setCustom} options={["Template", "Standard", "Premium custom"]} />
        </>
      }
      results={
        <>
          <ResultStat label="Estimated project range" value={`${formatCurrency(low)} – ${formatCurrency(high)}`} highlight />
          <p className="text-sm text-nomatic-navy/60 bg-nomatic-mint-light rounded-lg p-4">
            <Icon name="info" className="text-base align-middle mr-1" />
            A ballpark based on typical scope. Book a call for a precise, fixed quote.
          </p>
        </>
      }
    />
  );
}

/* ── 5. AI Automation ROI Calculator ─────────────────────── */

export function AutomationRoiCalculator() {
  const [minutes, setMinutes] = useState<number | "">(20);
  const [timesPerWeek, setTimesPerWeek] = useState<number | "">(50);
  const [hourly, setHourly] = useState<number | "">(35);
  const [automation, setAutomation] = useState<number | "">(80);

  const perTask = Number(minutes) || 0;
  const freq = Number(timesPerWeek) || 0;
  const rate = Number(hourly) || 0;
  const autoPct = (Number(automation) || 0) / 100;

  const weeklyHours = (perTask * freq) / 60;
  const savedHours = weeklyHours * autoPct;
  const weeklySavings = savedHours * rate;
  const annualSavings = weeklySavings * 52;

  return (
    <Shell
      inputs={
        <>
          <NumberField label="Minutes per task" value={minutes} onChange={setMinutes} suffix="min" />
          <NumberField label="Times performed / week" value={timesPerWeek} onChange={setTimesPerWeek} />
          <NumberField label="Loaded hourly cost" value={hourly} onChange={setHourly} prefix="$" />
          <NumberField label="% you can automate" value={automation} onChange={setAutomation} suffix="%" />
        </>
      }
      results={
        <>
          <ResultStat label="Estimated annual savings" value={formatCurrency(annualSavings)} highlight />
          <div className="grid grid-cols-2 gap-4">
            <ResultStat label="Hours saved / week" value={`${savedHours.toFixed(1)}h`} />
            <ResultStat label="Savings / week" value={formatCurrency(weeklySavings)} />
          </div>
        </>
      }
    />
  );
}
