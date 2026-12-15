"use client";

import { Button, ButtonLink } from "@/components/ui/button";
import { Eyebrow, TwoTone } from "@/components/ui/typography";

export default function StoreError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-x flex flex-1 flex-col items-start justify-center gap-8 py-32">
      <Eyebrow>Something went wrong</Eyebrow>
      <TwoTone as="h1" lead="We hit a snag." rest="Please try again — your cart is safe." />
      <div className="flex gap-2">
        <Button glyph onClick={reset}>
          Try again
        </Button>
        <ButtonLink href="/" variant="outline">
          Home
        </ButtonLink>
      </div>
    </div>
  );
}
