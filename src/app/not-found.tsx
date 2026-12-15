import { ButtonLink } from "@/components/ui/button";
import { Eyebrow, TwoTone } from "@/components/ui/typography";

export default function NotFound() {
  return (
    <div className="theme-light flex flex-1 flex-col bg-canvas text-ink">
      <div className="container-x flex flex-1 flex-col items-start justify-center gap-8 py-32">
        <Eyebrow>404</Eyebrow>
        <TwoTone as="h1" size="display" lead="This page has moved" rest="or never existed." />
        <div className="flex gap-2">
          <ButtonLink href="/shop" glyph>
            Explore equipment
          </ButtonLink>
          <ButtonLink href="/" variant="outline">
            Home
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
