import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign up | Voice of Jesus Ministry",
  description: "Signing up currently opens guest practice progress for Voice of Jesus Ministry.",
  alternates: { canonical: "/sign-up" },
};

export default function SignUpPage() {
  redirect("/account");
}
