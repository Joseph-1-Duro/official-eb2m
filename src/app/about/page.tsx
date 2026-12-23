import type { Metadata } from "next";
import Header from "./_section/Header";
import Intro from "./_section/Intro";
import History from "./_section/History";

export const metadata: Metadata = {
  title: "About",
  description:
    "Turning shared history into scholarships, mentorship and opportunity for students of Lagos Island. Learn how EkoBoys2Men uses alumni networks to transform outcomes through lasting support.",
  openGraph: {
    title: "About — Eko Boys To Men",
    description:
      "Turning shared history into scholarships, mentorship and opportunity for students of Lagos Island. Learn about our mission and how our alumni network gives back.",
    url: "/about",
    type: "website",
  },
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <Header />
      <Intro />
      <History />
    </>
  );
}
