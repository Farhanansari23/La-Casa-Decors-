import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-32 sm:px-8">
      <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] text-moss">This page has moved or no longer exists</h1>
      <p className="mt-6 max-w-lg text-lg text-ink/75">The piece or project you were looking for is not here. Browse the full range or our projects instead.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/shop">Browse furniture</ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          See projects
        </ButtonLink>
      </div>
    </div>
  );
}
