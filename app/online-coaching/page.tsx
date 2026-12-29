import { OnlineCoaching } from "@/components/online-coaching";
import { FinalCTA } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { JsonLd } from "@/components/json-ld";
import { getBreadcrumbSchema, getOnlineCoachingServiceSchema } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Online Coaching",
  description:
    "Individual, upfront, and couples online coaching with bespoke training plans, nutrition guidance, and weekly accountability — wherever you are.",
  path: "/online-coaching",
});

export default function OnlineCoachingPage() {
  return (
    <>
      <JsonLd
        data={[
          getOnlineCoachingServiceSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Online Coaching", path: "/online-coaching" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Online Coaching"
        title="Bespoke coaching, wherever you are"
        description="Training plans, nutrition guidance, and weekly accountability, delivered straight to your phone."
        muxPlaybackId="AUMzgM9VUIXc4249ZcO9i5jVIBgUtJRaH7gi6m8N8Xc"
      />
      <OnlineCoaching
        eyebrow="Packages"
        title="Choose your plan"
        description="Individual, upfront, and couples options — pick the level of support that fits your life."
      />
      <FinalCTA />
    </>
  );
}
