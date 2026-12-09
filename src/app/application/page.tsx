import type { Metadata } from "next";
import JoinCriteria from "./_section/JoinCriteria";

export const metadata: Metadata = {
  title: "Application",
  description:
    "Membership of Eko Boys To Men is open to men with a verifiable Lagos Island connection. Read the criteria for membership, from the N20,000 registration form to the interview and admission process.",
  openGraph: {
    title: "Application — Eko Boys To Men",
    description:
      "Read the criteria for membership of Eko Boys To Men Association, from registration to admission and presentation at the General Meeting.",
    url: "/application",
    type: "website",
  },
  alternates: { canonical: "/application" },
};

export default function Application() {
  return (
    <>
      <JoinCriteria />
      {/* Form + Checkout — future single implementations, see TODO.md */}
    </>
  );
}
