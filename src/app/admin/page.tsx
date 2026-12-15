import type { Metadata } from "next";
import { Admin } from "./client";

export const metadata: Metadata = { title: "Staff CMS (concept)" };

export default function AdminPage() {
  return <Admin />;
}
