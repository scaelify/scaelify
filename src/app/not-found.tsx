import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <PageHero
      className="min-h-[100svh]"
      lines={["Nothing", "to see here."]}
      intro="This page has moved or never existed. The background still works, though, so have a play before you go."
      actions={<><ButtonLink href="/">Back to home</ButtonLink><ButtonLink href="/work" variant="outline">See the work</ButtonLink></>}
    />
  );
}
