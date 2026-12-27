"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { modulePath } from "@/lib/labels";
import { ModulePicker } from "./ModulePicker";
import type { ModuleOption } from "./options";

type Props = {
  projectSlug: string;
  studyIds: string[];
  options: ModuleOption[];
};

/** Opens the preparation page with the study ID filled in. Nothing is saved yet. */
export function StartSessionPanel({ projectSlug, studyIds, options }: Props) {
  const router = useRouter();
  const [studyId, setStudyId] = useState("");
  const [option, setOption] = useState(options[0]);

  function open(event: React.FormEvent) {
    event.preventDefault();
    const path = modulePath(projectSlug, option.domainSlug, option.number);
    router.push(`${path}?study=${studyId}`);
  }

  return (
    <form className="stack" onSubmit={open}>
      <label className="field">
        <span>Study ID</span>
        <select
          className="input"
          required
          value={studyId}
          onChange={(event) => setStudyId(event.target.value)}
        >
          <option value="" disabled>
            Choose a study ID
          </option>
          {studyIds.map((id) => (
            <option key={id}>{id}</option>
          ))}
        </select>
      </label>
      <ModulePicker options={options} onChange={setOption} />
      <button className="button">Prepare session</button>
    </form>
  );
}
