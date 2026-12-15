import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { TenantBrowser } from "./client";

export const metadata: Metadata = { title: "Tenant Directory" };

export default function Tenants() {
  return (
    <>
      <PageHeader
        eyebrow="The McKinney Center · Tenant Directory"
        title="Who works at The McKinney Center"
        crumbs={[{ label: "The McKinney Center", href: "/mckinney-center/" }]}
        image="/img/outreach-table"
        imageAlt="Resident organizations and community partners at a McKinney Center outreach table"
        intro={
          <p>
            Organizations in residence at The McKinney Center for Community & Economic Development, the building owned and stewarded by
            the Central District Community Preservation & Development Authority (CDCPDA).
          </p>
        }
      >
        <Link href="/rent-space/#inquiry" className="btn btn-primary">
          Ask about office space <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </PageHeader>
      <section className="wrap py-16" aria-label="Directory">
        <TenantBrowser />
      </section>
    </>
  );
}
