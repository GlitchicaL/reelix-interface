"use client";

import { useCookie, useFetch } from "@/hooks";

import SubHeader from "@/components/SubHeader";
import Card from "@/components/Card";

import { Vault } from "@/lib/types";
import { CDN_PORT, REELIX_COOKIE_BASE_SERVER_URL } from "@/lib/constants";
import { buildVaultUrl } from "@/lib/utils";

export default function Home() {
  const { value: BASE_SERVER_URL } = useCookie(REELIX_COOKIE_BASE_SERVER_URL);
  const { data: vaults } = useFetch<Vault[]>("/api/vaults");

  return (
    <main>
      <div className="max-w-7xl mx-auto">
        <SubHeader title="Hey Justin!" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-4">

          {vaults && BASE_SERVER_URL && vaults.map((vault: Vault) => (
            <Card
              key={vault.id}
              href={`/collections/${vault.id}`}
              src={buildVaultUrl(BASE_SERVER_URL, CDN_PORT, vault.slug)}
              alt={vault.name}
              title={vault.name}
              style={"h-102"}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
