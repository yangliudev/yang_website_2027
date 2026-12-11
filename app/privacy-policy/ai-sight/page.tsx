import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { PrivacyPolicy } from "@/components/privacy-policy";

export const metadata: Metadata = {
  title: "AI Sight Privacy Policy",
  description: "How the AI Sight app collects, uses and discloses information.",
};

export default function AISightPrivacyPolicy() {
  return (
    <PageTransition>
      <PrivacyPolicy slug="ai-sight" />
    </PageTransition>
  );
}
