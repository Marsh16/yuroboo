import type { Metadata } from "next";
import { Catalog } from "@/components/Catalog";

export const metadata: Metadata = {
  title: "My projects",
  description: "Design and dev projects by Yuroboo",
};

export default function Work() {
  return <Catalog />;
}
