import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  LayoutDashboard, User, Users, HeartPulse, Activity, Syringe,
  FlaskConical, Pill, FileText, History,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { PageHeader, Loading, ErrorBox, EmptyState } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatDateTime } from "@/lib/format";

export const Route = createFileRoute("/_citizenAuth/citizen/dashboard")({
  component: DashboardPage,
});

interface DashboardData {
  citizen: {
    full_name: string; cin: string; health_identifier?: string;
    birth_date?: string; birth_place?: string; blood_type?: string;
    phone?: string; address?: string; status?: string; email?: string;
  };
  parents?: {
    father_full_name?: string; father_cin?: string;
    mother_full_name?: string; mother_cin?: string; phone?: string;
  } | null;
  basic?: {
    genetic_diseases?: string; allergies?: string;
    congenital_disabilities?: string; chronic_diseases?: string;
    notes?: string;
  } | null;
  counts?: {
    consultations: number; analyses: number; prescriptions: number;
    radiographies: number; vaccinations: number; documents: number;
  };
  accessLogs?: Array<{
    id: number; ip_address?: string; user_agent?: string;
    action?: string; created_at?: string;
  }>;
}

function DashboardPage() {
  const { citizen } = useAuth();
  const { data, isLoading, error } = useQuery<DashboardData>({
    queryKey: ["dashboard"],
    queryFn: () => apiFetch<DashboardData>("/api/citizen/dashboard"),
  });

  return (
    <div>
      <PageHeader
        icon={LayoutDashboard}
        title={`Bonjour, ${citizen?.full_name?.split(" ")[0] ?? "citoyen"} 👋`}
        description="Voici un aperçu de votre dossier médical."
      />

      <div className="space-y-6 p-6">
        {isLoading && <Loading />}
        {error && <ErrorBox message={(error as Error).message} />}

        {data && (
          <>
            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {[
                { label: "Consultations", value: data.counts?.consultations ?? 0, icon: HeartPulse },
                { label: "Analyses", value: data.counts?.analyses ?? 0, icon: FlaskConical },
                { label: "Ordonnances", value: data.counts?.prescriptions ?? 0, icon: Pill },
                { label: "Radiographies", value: data.counts?.radiographies ?? 0, icon: Activity },
                { label: "Vaccinations", value: data.counts?.vaccinations ?? 0, icon: Syringe },
                { label: "Documents", value: data.counts?.documents ?? 0, icon: FileText },
              ].map((s) => (
                <Card key={s.label} className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{s.label}</span>
                      <s.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="mt-2 text-2xl font-bold">{s.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Identité */}
            <Card className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <User className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Identité du citoyen</h2>
                  {data.citizen.status && (
                    <Badge variant={data.citizen.status === "active" ? "default" : "secondary"} className="ml-auto">
                      {data.citizen.status}
                    </Badge>
                  )}
                </div>
                <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <Field label="Nom complet" value={data.citizen.full_name} />
                  <Field label="CIN" value={data.citizen.cin} />
                  <Field label="Identifiant santé" value={data.citizen.health_identifier} />
                  <Field label="Date de naissance" value={formatDate(data.citizen.birth_date)} />
                  <Field label="Lieu de naissance" value={data.citizen.birth_place} />
                  <Field label="Groupe sanguin" value={data.citizen.blood_type} />
                  <Field label="Téléphone" value={data.citizen.phone} />
                  <Field label="Adresse" value={data.citizen.address} />
                  <Field label="Email" value={data.citizen.email} />
                </dl>
              </CardContent>
            </Card>

            {/* Parents */}
            <Card className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Informations parents</h2>
                </div>
                {data.parents ? (
                  <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                    <Field label="Père" value={data.parents.father_full_name} />
                    <Field label="CIN du père" value={data.parents.father_cin} />
                    <Field label="Mère" value={data.parents.mother_full_name} />
                    <Field label="CIN de la mère" value={data.parents.mother_cin} />
                    <Field label="Téléphone" value={data.parents.phone} />
                  </dl>
                ) : (
                  <EmptyState message="Aucune information parent renseignée." />
                )}
              </CardContent>
            </Card>

            {/* Santé de base */}
            <Card className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <HeartPulse className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Santé de base</h2>
                </div>
                {data.basic ? (
                  <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                    <Field label="Maladies génétiques" value={data.basic.genetic_diseases} />
                    <Field label="Allergies" value={data.basic.allergies} />
                    <Field label="Handicaps congénitaux" value={data.basic.congenital_disabilities} />
                    <Field label="Maladies chroniques" value={data.basic.chronic_diseases} />
                    <Field label="Notes" value={data.basic.notes} />
                  </dl>
                ) : (
                  <EmptyState message="Aucune donnée de santé de base." />
                )}
              </CardContent>
            </Card>

            {/* Access logs */}
            <Card className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <History className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Derniers accès à votre dossier</h2>
                </div>
                {data.accessLogs && data.accessLogs.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="text-left text-xs uppercase text-muted-foreground">
                        <tr><th className="py-2">Date</th><th>Action</th><th>IP</th><th>Agent</th></tr>
                      </thead>
                      <tbody>
                        {data.accessLogs.map((log) => (
                          <tr key={log.id} className="border-t border-border">
                            <td className="py-2">{formatDateTime(log.created_at)}</td>
                            <td>{log.action ?? "—"}</td>
                            <td className="font-mono text-xs">{log.ip_address ?? "—"}</td>
                            <td className="max-w-xs truncate text-xs text-muted-foreground">{log.user_agent ?? "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState message="Aucun accès récent." />
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{value || "—"}</dd>
    </div>
  );
}