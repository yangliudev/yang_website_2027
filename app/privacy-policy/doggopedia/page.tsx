import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { PrivacyPolicy } from "@/components/privacy-policy";

export const metadata: Metadata = {
  title: "Doggopedia Privacy Policy",
  description: "How the Doggopedia app collects, uses and discloses information.",
};

export default function DoggopediaPrivacyPolicy() {
  return (
    <PageTransition>
      <PrivacyPolicy slug="doggopedia" />
    </PageTransition>
  );
}
