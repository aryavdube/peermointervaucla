"use client";

import { useState } from "react";
import { formatDate } from "@/lib/dates";
import type { WeekTotal } from "@/lib/reports";
import styles from "./Report.module.css";

const width = 560;
const height = 190;
const baseline = 160;
const top = 14;
const left = 22;
const widestBar = 24;

/** Sessions per week, split into completed and everything else. */
export function WeekChart({ weeks }: { weeks: WeekTotal[] }) {
  const [active, setActive] = useState<number | null>(null);
  const highest = Math.max(...weeks.map((week) => week.completed + week.other));
  const slot = (width - left) / weeks.length;
  const bar = Math.min(widestBar, slot * 0.68);
  const unit = (baseline - top) / highest;
  const labelEvery = Math.ceil(weeks.length / 6);
  const gridStep = Math.max(1, Math.ceil(highest / 3));
  const gridLines = Array.from(
    { length: Math.floor(highest / gridStep) },
    (_, index) => (index + 1) * gridStep,
  );
  const activeWeek = active === null ? null : weeks[active];

  function describe(week: WeekTotal) {
    return `Week of ${formatDate(week.week, false)}: ${week.completed} completed, ${week.other} draft or not completed`;
  }

  return (
    <div>
      <div className={styles.weeks} onPointerLeave={() => setActive(null)}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={weeks.map(describe).join(". ")}
        >
          {gridLines.map((value) => (
            <g key={value}>
              <line
                x1={left}
                x2={width}
                y1={baseline - value * unit}
                y2={baseline - value * unit}
                stroke="var(--line-soft)"
              />
              <text
                x={left - 8}
                y={baseline - value * unit + 4}
                textAnchor="end"
              >
                {value}
              </text>
            </g>
          ))}
          <line
            x1={left}
            x2={width}
            y1={baseline}
            y2={baseline}
            stroke="var(--control)"
          />
          {weeks.map((week, index) => {
            const x = left + index * slot + (slot - bar) / 2;
            const completedHeight = week.completed * unit;
            const otherHeight = week.other * unit;
            const gap = week.completed && week.other ? 2 : 0;
            return (
              <g
                key={week.week}
                opacity={active === null || active === index ? 1 : 0.45}
              >
                <rect
                  x={x}
                  y={baseline - completedHeight}
                  width={bar}
                  height={completedHeight}
                  fill="var(--teal)"
                />
                {week.other > 0 && (
                  <rect
                    x={x + 0.75}
                    y={baseline - completedHeight - otherHeight + 0.75}
                    width={bar - 1.5}
                    height={otherHeight - gap - 1.5}
                    fill="#fff"
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                  />
                )}
                {index % labelEvery === 0 && (
                  <text x={x + bar / 2} y={baseline + 20} textAnchor="middle">
                    {formatDate(week.week, false)}
                  </text>
                )}
                <rect
                  x={left + index * slot}
                  y={0}
                  width={slot}
                  height={height}
                  fill="transparent"
                  onPointerEnter={() => setActive(index)}
                  onPointerDown={() => setActive(index)}
                />
              </g>
            );
          })}
        </svg>
        {activeWeek && (
          <div
            className={styles.tooltip}
            style={{
              left: `${Math.min(68, Math.max(32, ((left + (active! + 0.5) * slot) / width) * 100))}%`,
            }}
          >
            {describe(activeWeek)}
          </div>
        )}
      </div>
      <div className={styles.key}>
        <span>
          <i style={{ background: "var(--teal)" }} />
          Completed
        </span>
        <span>
          <i
            style={{
              background: "#fff",
              boxShadow: "inset 0 0 0 1.5px var(--ink)",
            }}
          />
          Draft or not completed
        </span>
      </div>
    </div>
  );
}
