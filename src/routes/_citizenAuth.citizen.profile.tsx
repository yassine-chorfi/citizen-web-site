import { createFileRoute } from "@tanstack/react-router";
import { User } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/_citizenAuth/citizen/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { citizen } = useAuth();
  if (!citizen) return null;

  return (
    <div>
      <PageHeader icon={User} title="Mon profil" description="Vos informations personnelles." />
      <div className="p-6">
        <Card className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[image:var(--gradient-hero)] text-xl font-bold text-primary-foreground shadow-[var(--shadow-medical)]">
                {citizen.full_name.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase()}
              </div>
              <div>
                <div className="text-xl font-bold">{citizen.full_name}</div>
                <div className="text-sm text-muted-foreground">CIN : {citizen.cin}</div>
              </div>
            </div>

            <dl className="mt-6 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              <Item label="Email" value={citizen.email} />
              <Item label="Identifiant santé" value={citizen.health_identifier} />
              <Item label="Date de naissance" value={formatDate(citizen.birth_date)} />
              <Item label="Lieu de naissance" value={citizen.birth_place} />
              <Item label="Groupe sanguin" value={citizen.blood_type} />
              <Item label="Téléphone" value={citizen.phone} />
              <Item label="Adresse" value={citizen.address} />
              <Item label="Statut" value={citizen.status} />
            </dl>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Item({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{value || "—"}</dd>
    </div>
  );
}