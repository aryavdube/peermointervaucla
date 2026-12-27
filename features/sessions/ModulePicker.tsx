"use client";

import { useState } from "react";
import type { ModuleOption } from "./options";

type Props = {
  options: ModuleOption[];
  initialId?: number;
  onChange?: (option: ModuleOption) => void;
};

/** Two linked menus: choose the manual, then the module. */
export function ModulePicker({ options, initialId, onChange }: Props) {
  const initial =
    options.find((option) => option.id === initialId) ?? options[0];
  const [selected, setSelected] = useState(initial);
  const domains = [
    ...new Map(options.map((option) => [option.domainSlug, option.domainName])),
  ];

  function choose(option: ModuleOption) {
    setSelected(option);
    onChange?.(option);
  }

  return (
    <>
      <label className="field">
        <span>Manual</span>
        <select
          className="input"
          value={selected.domainSlug}
          onChange={(event) =>
            choose(
              options.find(
                (option) => option.domainSlug === event.target.value,
              )!,
            )
          }
        >
          {domains.map(([slug, name]) => (
            <option key={slug} value={slug}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Module</span>
        <select
          className="input"
          name="moduleId"
          value={selected.id}
          onChange={(event) =>
            choose(
              options.find(
                (option) => option.id === Number(event.target.value),
              )!,
            )
          }
        >
          {options
            .filter((option) => option.domainSlug === selected.domainSlug)
            .map((option) => (
              <option key={option.id} value={option.id}>
                {option.number}. {option.title}
              </option>
            ))}
        </select>
      </label>
    </>
  );
}
