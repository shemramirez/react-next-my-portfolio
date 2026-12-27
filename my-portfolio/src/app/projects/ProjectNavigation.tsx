import type en from "@/locales/en.json";
import styles from "./projects.module.css";

const FILTERS = ["all", "professional", "inHouse"] as const;

export function ProjectNavigation({ labels }: { labels: typeof en.projects.filters }) {
  return (
    <fieldset className={`${styles.filters} my-9 flex flex-wrap gap-1 sm:gap-2`}>
      <legend className="sr-only">{labels.label}</legend>
      {FILTERS.map((filter) => (
        <label key={filter} className="choice">
          <input
            className="sr-only"
            type="radio"
            name="project-filter"
            value={filter}
            defaultChecked={filter === "all"}
          />
          {labels[filter]}
        </label>
      ))}
    </fieldset>
  );
}
