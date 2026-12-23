import { FilmHeader } from "@/components/Film";
import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout and order request",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <SiteShell>
      <FilmHeader src="/videos/about-steel.mp4" label="Dispatch">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em]">Checkout</h1>
          <p className="text-sm text-on-dark-2 mt-2">
            Confirm quantities and site delivery details to place your request.
          </p>
      </FilmHeader>
      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-12">
        <CheckoutClient />
      </section>
    </SiteShell>
  );
}
