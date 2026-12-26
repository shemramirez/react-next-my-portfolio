import en from "@/locales/en.json";
import styles from "./projects.module.css";

const FILTERS = ["all", "professional", "inHouse"] as const;

export function ProjectNavigation() {
  return (
    <fieldset className={`${styles.filters} my-9 flex flex-wrap gap-3`}>
      <legend className="sr-only">{en.projects.filters.label}</legend>
      {FILTERS.map((filter) => (
        <label key={filter} className={styles.option}>
          <input
            className="sr-only"
            type="radio"
            name="project-filter"
            value={filter}
            defaultChecked={filter === "all"}
          />
          {en.projects.filters[filter]}
        </label>
      ))}
    </fieldset>
  );
}
