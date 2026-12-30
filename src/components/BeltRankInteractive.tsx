"use client";

import { useState } from "react";
import type { BeltRankInfo } from "@/data/club-config";

interface BeltRankInteractiveProps {
  belts: BeltRankInfo[];
}

export default function BeltRankInteractive({ belts }: BeltRankInteractiveProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = belts[selectedIdx];

  return (
    <div className="rounded-2xl border border-[#dedbd2] bg-white p-6 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold text-[#123b5d]">
          Hệ thống đẳng cấp đai Vovinam
        </h3>
        <span className="text-sm text-[#58636c]">Chọn màu đai để xem ý nghĩa</span>
      </div>

      {/* 4 nút chọn màu đai */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {belts.map((belt, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={belt.name}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={active}
              className={`flex min-h-[48px] flex-col items-start justify-center rounded-xl border p-3 text-left transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123b5d] ${
                active
                  ? "border-[#123b5d] bg-[#fffefa] shadow-sm ring-1 ring-[#123b5d]"
                  : "border-[#dedbd2] bg-white hover:border-[#123b5d]/50"
              }`}
            >
              <span
                className="block h-2.5 w-full rounded-full"
                style={{
                  backgroundColor: belt.colorHex,
                  border: belt.borderHex ? `1px solid ${belt.borderHex}` : undefined,
                }}
              />
              <span className="mt-2 text-sm font-bold text-[#123b5d]">
                {belt.name.split(" (")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Nội dung chi tiết cấp đai đang chọn */}
      <div className="mt-5 rounded-xl border border-[#dedbd2] bg-[#fffefa] p-5 transition-all duration-200">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-lg font-bold text-[#123b5d]">{current.name}</h4>
          <span
            className="inline-block h-3.5 w-16 rounded-full"
            style={{
              backgroundColor: current.colorHex,
              border: current.borderHex ? `1px solid ${current.borderHex}` : undefined,
            }}
            aria-hidden="true"
          />
        </div>
        <p className="mt-1.5 text-sm font-semibold text-[#123b5d]">
          Cấp bậc: {current.levels}
        </p>
        <p className="mt-2.5 text-base leading-relaxed text-[#34434e]">
          {current.meaning}
        </p>
      </div>
    </div>
  );
}
