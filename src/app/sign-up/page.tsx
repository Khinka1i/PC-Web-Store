import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Create an account — VoltForge" };

export default function SignUpPage() {
  return <AuthForm mode="sign-up" />;
}
