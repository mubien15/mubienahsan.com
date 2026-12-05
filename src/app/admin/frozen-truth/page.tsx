import type { Metadata } from "next";
import { Container } from "@/components/container";
import Dashboard from "./dashboard";

export const metadata: Metadata = { title: "Frozen Truth | Private publisher dashboard", robots: { index: false, follow: false, nocache: true } };
export const dynamic = "force-dynamic";
export default function Page() {
  return <Container className="py-10 sm:py-16"><Dashboard /></Container>;
}
