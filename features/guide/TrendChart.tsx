"use client";

import { useState } from "react";
import { formatDate } from "@/lib/dates";
import type { Trend, TrendPoint } from "@/lib/trends";
import styles from "./TrendChart.module.css";

const width = 680;
const height = 220;
const plot = { left: 8, right: 672, top: 34, bottom: 178 };

type Measured = TrendPoint & { value: number };

function formatValue(value: number, decimals: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** A plain-language version of the chart, shown to everyone. */
function describeTrend(trend: Trend) {
  const measured = trend.points.filter(
    (point): point is Measured => point.value !== null,
  );
  const sorted = [...measured].sort((a, b) => a.value - b.value);
  const lowest = sorted[0];
  const highest = sorted[sorted.length - 1];
  const missing = trend.points.filter((point) => point.value === null);
  const range = `${trend.metric} ranged from ${formatValue(lowest.value, trend.decimals)} on ${formatDate(lowest.date, false)} to ${formatValue(highest.value, trend.decimals)} on ${formatDate(highest.date, false)}.`;
  const gap = missing.length
    ? ` There is no data for ${missing.map((point) => formatDate(point.date, false)).join(" or ")}, which may only mean the device was off.`
    : "";
  return range + gap;
}

export function TrendChart({
  trend,
  studyId,
}: {
  trend: Trend;
  studyId?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const { points, decimals } = trend;
  const values = points.flatMap((point) => point.value ?? []);
  const low = Math.min(...values);
  const high = Math.max(...values);
  const stepWidth = (plot.right - plot.left - 24) / (points.length - 1);

  const x = (index: number) => plot.left + 12 + index * stepWidth;
  const y = (value: number) =>
    plot.bottom -
    30 -
    ((value - low) / (high - low || 1)) * (plot.bottom - plot.top - 40);

  // A missing day breaks the line. It is never filled in.
  const path = points
    .map((point, index) => {
      if (point.value === null) return "";
      const isStart = index === 0 || points[index - 1].value === null;
      return `${isStart ? "M" : "L"}${x(index)} ${y(point.value)}`;
    })
    .join(" ");
  const activePoint = active === null ? null : points[active];
  const first = points[0].date;
  const last = points[points.length - 1].date;

  return (
    <figure className={styles.chart}>
      <figcaption className={styles.head}>
        <span>
          <strong>
            {trend.metric}, {trend.unit}
          </strong>
          <span className="small muted" style={{ display: "block" }}>
            {studyId ? `${studyId}, ` : "Example, "}
            {formatDate(first)} to {formatDate(last)}
          </span>
        </span>
        <span className={styles.fictional}>Fictional data</span>
      </figcaption>
      <div className={styles.plot} onPointerLeave={() => setActive(null)}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={describeTrend(trend)}
        >
          <line
            x1={plot.left}
            x2={plot.right}
            y1={plot.bottom}
            y2={plot.bottom}
            stroke="var(--line)"
          />
          {active !== null && (
            <line
              x1={x(active)}
              x2={x(active)}
              y1={plot.top - 6}
              y2={plot.bottom}
              stroke="var(--control)"
            />
          )}
          <path
            d={path}
            fill="none"
            stroke="var(--teal)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {points.map((point, index) => {
            const isEnd = point.value === low || point.value === high;
            return (
              <g key={point.date}>
                {point.value === null ? (
                  <text x={x(index)} y={plot.bottom - 8} textAnchor="middle">
                    no data
                  </text>
                ) : (
                  <circle
                    cx={x(index)}
                    cy={y(point.value)}
                    r={index === active ? 6 : 4.5}
                    fill="var(--teal)"
                    stroke="#fff"
                    strokeWidth="2"
                  />
                )}
                {isEnd && active === null && (
                  <text
                    className={styles.valueLabel}
                    x={x(index)}
                    y={y(point.value!) + (point.value === high ? -12 : 21)}
                    textAnchor="middle"
                  >
                    {formatValue(point.value!, decimals)}
                  </text>
                )}
                {index % 3 === 0 && (
                  <text x={x(index)} y={plot.bottom + 22} textAnchor="middle">
                    {formatDate(point.date, false)}
                  </text>
                )}
                <rect
                  x={x(index) - stepWidth / 2}
                  y={0}
                  width={stepWidth}
                  height={height}
                  fill="transparent"
                  onPointerEnter={() => setActive(index)}
                  onPointerDown={() => setActive(index)}
                />
              </g>
            );
          })}
        </svg>
        {activePoint && (
          <div
            className={styles.tooltip}
            style={{
              left: `${Math.min(90, Math.max(10, (x(active!) / width) * 100))}%`,
            }}
          >
            {formatDate(activePoint.date, false)}:{" "}
            {activePoint.value === null
              ? "no data"
              : formatValue(activePoint.value, decimals)}
          </div>
        )}
      </div>
      <p className={styles.summary}>{describeTrend(trend)}</p>
      <p className={styles.summary}>
        <strong>
          Illustrative only. This is not a diagnosis and does not replace the
          Veteran’s own experience.
        </strong>
      </p>
      <details>
        <summary>Show the numbers</summary>
        <table>
          <thead>
            <tr>
              <th align="left">Date</th>
              <th align="right">{trend.metric}</th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.date}>
                <td>{formatDate(point.date)}</td>
                <td align="right">
                  {point.value === null
                    ? "No data"
                    : formatValue(point.value, decimals)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
