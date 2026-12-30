import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="shafts flex min-h-svh items-center">
      <div className="shell py-32">
        <h1 className="text-title">
          <span className="block">This page </span>
          <span className="block pl-[1.4em]">came </span>
          <span className="block pl-[0.4em]">unstitched</span>
        </h1>
        <p className="mt-5 max-w-[40ch] text-lead text-fog">The address may have changed or been mistyped.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
