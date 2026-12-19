"use client";

import React, { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

export function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000); // ₹50 Lakhs
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    if (monthlyRate === 0) {
      const simpleEmi = loanAmount / months;
      return {
        emi: Math.round(simpleEmi),
        totalInterest: 0,
        totalPayment: loanAmount,
      };
    }
    const factor = Math.pow(1 + monthlyRate, months);
    const calcEmi = (loanAmount * monthlyRate * factor) / (factor - 1);
    const totalPay = calcEmi * months;
    return {
      emi: Math.round(calcEmi),
      totalInterest: Math.round(totalPay - loanAmount),
      totalPayment: Math.round(totalPay),
    };
  }, [loanAmount, interestRate, tenureYears]);

  const formatINR = (val: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-serif text-2xl font-bold text-navy-900">
            Home Loan EMI Calculator
          </h3>
          <p className="text-sm text-slate-500">
            Estimate your monthly instalment before booking your home
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Loan Amount */}
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <label className="font-semibold text-slate-700">Loan Amount</label>
              <span className="font-bold text-navy-900">
                {formatINR(loanAmount)}
              </span>
            </div>
            <input
              type="range"
              min={500000}
              max={50000000}
              step={100000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-navy-900"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>₹5 Lakhs</span>
              <span>₹5 Cr</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <label className="font-semibold text-slate-700">
                Interest Rate (% p.a.)
              </label>
              <span className="font-bold text-navy-900">{interestRate}%</span>
            </div>
            <input
              type="range"
              min={6.5}
              max={14}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-navy-900"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>6.5%</span>
              <span>14%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <label className="font-semibold text-slate-700">
                Loan Tenure (Years)
              </label>
              <span className="font-bold text-navy-900">
                {tenureYears} Years
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-navy-900"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>5 Years</span>
              <span>30 Years</span>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="flex flex-col justify-between rounded-2xl bg-navy-900 p-6 text-white lg:col-span-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Estimated Monthly EMI
            </span>
            <p className="mt-2 font-serif text-4xl font-bold text-white">
              {formatINR(emi)}
            </p>
          </div>

          <div className="mt-6 space-y-3 border-t border-navy-700 pt-5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">Principal Amount</span>
              <span className="font-semibold">{formatINR(loanAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Total Interest Payable</span>
              <span className="font-semibold text-gold-400">
                {formatINR(totalInterest)}
              </span>
            </div>
            <div className="flex justify-between border-t border-navy-700 pt-3">
              <span className="font-semibold text-white">Total Payment</span>
              <span className="font-bold text-white">
                {formatINR(totalPayment)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
