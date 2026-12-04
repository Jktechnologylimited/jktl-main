import { engagementSteps } from "@/data/ict-services";
export function EngagementSteps() {
  return (
    <section className="border-y border-cream-300 bg-white px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
          How we work
        </p>
        <h2 className="mt-4 text-3xl tracking-tight text-navy-900 sm:text-4xl">
          From a clear requirement to a working solution.
        </h2>
        <ol className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {engagementSteps.map((step, i) => (
            <li key={step.title} className="border-t border-cream-300 pt-5">
              <span className="text-sm font-semibold text-[#80621c]">
                0{i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-black/60">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
