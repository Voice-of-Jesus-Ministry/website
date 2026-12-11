import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Matrix of Conscience | Voice of Jesus Ministry",
  description: "Open the seven-chapter Matrix of Conscience campaign.",
  alternates: { canonical: "/arcade/matrix-of-conscience" },
};

export default function MatrixCampaign() { redirect("/matrix/index.html"); }
