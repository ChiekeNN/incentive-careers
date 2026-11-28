import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <Eyebrow>404 — Page not found</Eyebrow>
      <h1 className="mt-6 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-tight">
        That page is not on our map
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
        The page may have moved or the role may now be filled. Browse live life sciences
        roles, or talk to our team about what you are looking for.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/candidates" size="lg">
          Browse live jobs
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline" size="lg">
          Contact us
        </ButtonLink>
      </div>
    </Container>
  );
}
