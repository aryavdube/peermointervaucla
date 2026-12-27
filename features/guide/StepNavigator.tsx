import { stageCount, stageTitles } from "@/lib/labels";
import styles from "./Guide.module.css";

type Props = { step: number; onSelect: (step: number) => void };

const stepLabels = ["Before the call", ...stageTitles];

export function StepNavigator({ step, onSelect }: Props) {
  return (
    <nav className={`${styles.steps} no-print`} aria-label="Session steps">
      <ol>
        {stepLabels.map((label, index) => (
          <li key={label}>
            <button
              type="button"
              className={index < step ? styles.done : undefined}
              aria-current={index === step ? "step" : undefined}
              onClick={() => onSelect(index)}
            >
              {index > 0 && <span>{index}</span>}
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ol>
      <label className={styles.stepSelect}>
        <span className="visually-hidden">Session step</span>
        <select
          className="input"
          value={step}
          onChange={(event) => onSelect(Number(event.target.value))}
        >
          {stepLabels.map((label, index) => (
            <option key={label} value={index}>
              {index > 0 ? `Step ${index} of ${stageCount}: ` : ""}
              {label}
            </option>
          ))}
        </select>
        <progress max={stageCount} value={step} aria-hidden="true" />
      </label>
    </nav>
  );
}
