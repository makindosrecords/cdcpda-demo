import type { Metadata } from "next";
import { Portal } from "./client";

export const metadata: Metadata = { title: "Board Portal" };

export default function BoardPortal() {
  return <Portal />;
}
