import { Reveal } from "@/components/ui/reveal";

const columns = [
  {
    title: "Focus",
    points: [
      { title: "Specialized shoe upper manufacturing", text: "Uppers are all we make. Every machine and every hour goes into that one component." },
      { title: "Attention to craftsmanship", text: "Edges, corners and curved seams are where an upper is judged, so that is where the care goes." },
    ],
  },
  {
    title: "Quality",
    points: [
      { title: "Material-focused production", text: "Cutting and stitching are planned around how the chosen material stretches and folds." },
      { title: "Consistent quality standards", text: "Pieces are checked against the agreed sample, inside and out, before they leave us." },
    ],
  },
  {
    title: "Partnership",
    points: [
      { title: "Customization based on requirements", text: "Work from your pattern, a physical sample or a drawing, with your choice of trims." },
      { title: "Business-oriented production support", text: "You talk directly to us about quantities, samples and timing, by phone, email or WhatsApp." },
    ],
  },
];

export function WhyChoose() {
  return (
    <section className="shafts-soft">
      <div className="shell section">
      <Reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-line pb-5">
          <h2 className="text-[clamp(1.5rem,1.2rem+1.3vw,2.5rem)] leading-tight normal-case">Why work with an upper specialist</h2>
          <p className="font-display text-[clamp(1.25rem,1.1rem+0.8vw,2rem)] font-extralight italic">Ambur</p>
        </div>
      </Reveal>
      <div className="mt-8 grid gap-x-8 gap-y-14 lg:grid-cols-3">
        {columns.map(({ title, points }, index) => (
          <Reveal key={title} delay={index * 0.08}>
            <h3 className="border-b-2 border-white pb-3 text-sub">{title}</h3>
            {points.map((point) => (
              <div key={point.title} className="mt-7 max-w-[44ch]">
                <h4 className="font-display font-medium">{point.title}</h4>
                <p className="mt-1.5 text-fog">{point.text}</p>
              </div>
            ))}
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}
