import type { Metadata } from "next";
import { GuestAccount } from "../../components/GuestAccount";

export const metadata: Metadata = {
  title: "Practice progress | Voice of Jesus Ministry",
  description: "Review guest practice progress saved in this browser and reset it when you want a fresh start.",
  alternates: { canonical: "/account" },
  robots: { index: false, follow: true },
};

export default function Account() {
  return (
    <div className="container page">
      <h1>Practice progress</h1>
      <GuestAccount />
    </div>
  );
}
