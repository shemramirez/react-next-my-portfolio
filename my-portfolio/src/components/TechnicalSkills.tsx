import en from "@/locales/en.json";
import { skills } from "@/data/skills";

export default function TechnicalSkills() {
  return (
    <section className="mt-12 border-t border-black/15 pt-8">
      <h2 className="section-title">{en.skills.title}</h2>
      <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ category, details }) => (
          <div key={category}>
            <dt className="font-semibold">{category}</dt>
            <dd className="mt-1 leading-relaxed text-slate-600">{details}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
