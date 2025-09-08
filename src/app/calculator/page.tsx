// app/calculator/page.tsx
"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Container from "../components/Container";
import { monthlyEMI, totalSavings } from "../lib/emi";

// 1) Pure number schema (we'll coerce in RHF via valueAsNumber)
const Schema = z.object({
  perDay: z.number().min(10, "Min ₹10").max(2000, "Max ₹2000"),
  years: z.number().min(1).max(7),
  plotPrice: z.number().min(50000),
  loanRate: z.number().min(0).max(30),
  tenure: z.number().min(12).max(120),
});

type FormT = z.infer<typeof Schema>;

export default function CalculatorPage() {
  // 2) Provide defaultValues and hook up the zod resolver
  const { register, handleSubmit, formState: { errors } } = useForm<FormT>({
    resolver: zodResolver(Schema),
    defaultValues: {
      perDay: 100,
      years: 5,
      plotPrice: 250000,
      loanRate: 6,
      tenure: 60,
    },
    mode: "onSubmit",
  });

  const [result, setResult] = useState<{ save: number; gap: number; emi: number } | null>(null);

  // 3) Properly typed submit handler
  const onSubmit: SubmitHandler<FormT> = (v) => {
    const save = totalSavings(v.perDay, v.years);
    const gap = Math.max(0, v.plotPrice - save);
    const emi = monthlyEMI(gap, v.loanRate, v.tenure);
    setResult({ save, gap, emi });
  };

  return (
    <Container>
      <div className="py-8">
        <h1 className="text-2xl font-bold">Investment Calculator</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block">
            <span className="text-sm">Per day saving (₹)</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              {...register("perDay", { valueAsNumber: true })}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2 focus:ring-2 focus:ring-primary"
              placeholder="100"
            />
            {errors.perDay && <em className="text-red-600 text-xs">{errors.perDay.message}</em>}
          </label>

          <label className="block">
            <span className="text-sm">Years</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              {...register("years", { valueAsNumber: true })}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2 focus:ring-2 focus:ring-primary"
              placeholder="5"
            />
            {errors.years && <em className="text-red-600 text-xs">{errors.years.message}</em>}
          </label>

          <label className="block">
            <span className="text-sm">Target plot price (₹)</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              {...register("plotPrice", { valueAsNumber: true })}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2 focus:ring-2 focus:ring-primary"
              placeholder="250000"
            />
            {errors.plotPrice && <em className="text-red-600 text-xs">{errors.plotPrice.message}</em>}
          </label>

          <label className="block">
            <span className="text-sm">Loan rate (% p.a.)</span>
            <input
              inputMode="decimal"
              {...register("loanRate", { valueAsNumber: true })}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2 focus:ring-2 focus:ring-primary"
            />
            {errors.loanRate && <em className="text-red-600 text-xs">{errors.loanRate.message}</em>}
          </label>

          <label className="block">
            <span className="text-sm">Tenure (months)</span>
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              {...register("tenure", { valueAsNumber: true })}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2 focus:ring-2 focus:ring-primary"
            />
            {errors.tenure && <em className="text-red-600 text-xs">{errors.tenure.message}</em>}
          </label>

          <button className="btn btn-primary h-[44px] sm:self-end">Calculate</button>
        </form>

        {result && (
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-border p-4">
              <p className="text-sm text-muted">Total Savings</p>
              <p className="text-2xl font-semibold">₹{result.save.toLocaleString()}</p>
            </div>
            <div className="rounded-2xl border border-border p-4">
              <p className="text-sm text-muted">Gap to Cover</p>
              <p className="text-2xl font-semibold">₹{result.gap.toLocaleString()}</p>
            </div>
            <div className="rounded-2xl border border-border p-4">
              <p className="text-sm text-muted">Indicative EMI</p>
              <p className="text-2xl font-semibold">₹{result.emi.toLocaleString()}/mo</p>
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}
