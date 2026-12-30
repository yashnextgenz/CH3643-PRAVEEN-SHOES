import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Stagger } from "@/components/ui/stagger";
import { materials } from "@/lib/content";

// Stepped columns, echoing the stepped headlines.
const drop = ["lg:mt-0", "lg:mt-20", "lg:mt-8", "lg:mt-28"];

export function Materials() {
  return (
    <section id="materials" className="shell section">
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <Stagger lines={[["The upper", 1.2], ["starts with"], ["what it is", 2], ["cut from", 0.8]]} className="text-heading lg:col-span-7" />
        <Reveal className="lg:col-span-4 lg:col-start-9">
          <p className="text-lead text-fog">
            Tell us the material you have in mind, or send a swatch. Availability is confirmed for each enquiry.
          </p>
        </Reveal>
      </div>
      <ul className="mt-12 grid gap-x-3 gap-y-10 min-[430px]:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
        {materials.map(({ title, text, photo }, index) => (
          <li key={title} className={`group ${drop[index % drop.length]}`}>
            <Reveal effect="unmask" delay={index * 0.08}>
              <div className="overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(min-width: 1024px) 23vw, (min-width: 430px) 48vw, 100vw"
                  placeholder="blur"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-106 min-[430px]:aspect-[3/4]"
                />
              </div>
            </Reveal>
            <h3 className="mt-5 text-sub">{title}</h3>
            <p className="mt-1.5 text-fog">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
