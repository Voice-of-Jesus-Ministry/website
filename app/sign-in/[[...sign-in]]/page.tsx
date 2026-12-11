import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign in | Voice of Jesus Ministry",
  description: "Sign-in for Voice of Jesus Ministry currently opens your guest practice progress.",
  alternates: { canonical: "/sign-in" },
};

export default function SignInPage() {
  redirect("/account");
}
