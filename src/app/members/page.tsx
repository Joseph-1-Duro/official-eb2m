import type { Metadata } from "next";
import MemberSection from "./_section/MemberSection";

export const metadata: Metadata = {
  title: "Members",
  description:
    "Meet the EkoBoys2Men brotherhood — the men of Eko Boys To Men Association turning shared history into scholarships, mentorship and opportunity for students of Lagos Island.",
  openGraph: {
    title: "Members — Eko Boys To Men",
    description:
      "Meet the EkoBoys2Men brotherhood — the men of Eko Boys To Men Association working for students of Lagos Island.",
    url: "/members",
    type: "website",
  },
  alternates: { canonical: "/members" },
};

export default function Members() {
  return <MemberSection />;
}