import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  ClipboardList,
  FileText,
  FlaskConical,
  HeartPulse,
  Pill,
  Stethoscope,
  Syringe,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { PageHeader, Loading, ErrorBox, EmptyState } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatDateTime, fileUrl } from "@/lib/format";

export const Route = createFileRoute("/_citizenAuth/citizen/dossier")({
  component: DossierPage,
});

type RecordValue = string | number | boolean | null | undefined;
type RecordRow = Record<string, RecordValue>;

interface CitizenRecord {
  citizen: RecordRow;
  parents?: RecordRow | null;
  basicHealth?: RecordRow | null;
  medicalHistory?: RecordRow[];
  consultations?: RecordRow[];
  analyses?: RecordRow[];
  prescriptions?: RecordRow[];
  vaccinations?: RecordRow[];
  surgicalOperations?: RecordRow[];
  radiology?: RecordRow[];
  certificates?: RecordRow[];
  documents?: RecordRow[];
  deathInformation?: RecordRow | null;
  relatedTables?: Record<string, RecordRow[]>;
}

const sections = [
  { key: "medicalHistory", title: "Antecedents medicaux", icon: ClipboardList },
  { key: "consultations", title: "Consultations", icon: Stethoscope },
  { key: "analyses", title: "Analyses et resultats", icon: FlaskConical },
  { key: "prescriptions", title: "Ordonnances", icon: Pill },
  { key: "vaccinations", title: "Vaccinations", icon: Syringe },
  { key: "surgicalOperations", title: "Operations chirurgicales", icon: Activity },
  { key: "radiology", title: "Radiologie et imagerie", icon: Activity },
  { key: "certificates", title: "Certificats medicaux", icon: FileText },
  { key: "documents", title: "Documents medicaux", icon: FileText },
] as const;

const knownTableNames = new Set([
  "parents",
  "medical_basic_infos",
  "medical_histories",
  "consultations",
  "analyses",
  "prescriptions",
  "vaccinations",
  "surgical_operations",
  "radiographies",
  "medical_certificates",
  "medical_documents",
  "death_information",
]);

function DossierPage() {
  const { data, isLoading, error } = useQuery<CitizenRecord>({
    queryKey: ["citizen-record"],
    queryFn: () => apiFetch<CitizenRecord>("/api/citizen/record"),
  });

  const additionalTables = Object.entries(data?.relatedTables || {}).filter(
    ([table, rows]) => !knownTableNames.has(table) && rows.length > 0,
  );

  return (
    <div>
      <PageHeader
        icon={FileText}
        title="Dossier medical personnel"
        description="Toutes les donnees affichees proviennent directement de la base cahier_sante_maroc."
      />

      <div className="space-y-6 p-6">
        {isLoading && <Loading />}
        {error && <ErrorBox message={(error as Error).message} />}

        {data && (
          <>
            <SingleRecordCard title="Informations personnelles" icon={User} row={data.citizen} />
            <SingleRecordCard title="Informations des parents" icon={Users} row={data.parents} />
            <SingleRecordCard title="Informations de sante de base" icon={HeartPulse} row={data.basicHealth} />

            {sections.map((section) => (
              <RecordListCard
                key={section.key}
                title={section.title}
                icon={section.icon}
                rows={(data[section.key] as RecordRow[] | undefined) || []}
              />
            ))}

            <SingleRecordCard title="Informations de deces" icon={FileText} row={data.deathInformation} />

            {additionalTables.map(([table, rows]) => (
              <RecordListCard
                key={table}
                title={humanize(table)}
                icon={ClipboardList}
                rows={rows}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function SingleRecordCard({
  title,
  icon: Icon,
  row,
}: {
  title: string;
  icon: LucideIcon;
  row?: RecordRow | null;
}) {
  return (
    <Card className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
      <CardContent className="p-6">
        <div className="mb-4 flex items-center gap-3">
          <Icon className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        {row ? <RecordFields row={row} /> : <EmptyState message="Aucune donnee enregistree." />}
      </CardContent>
    </Card>
  );
}

function RecordListCard({
  title,
  icon: Icon,
  rows,
}: {
  title: string;
  icon: LucideIcon;
  rows: RecordRow[];
}) {
  return (
    <Card className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
      <CardContent className="p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Icon className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">{title}</h2>
          </div>
          <Badge variant="secondary">{rows.length}</Badge>
        </div>

        {rows.length === 0 ? (
          <EmptyState message="Aucun enregistrement trouve." />
        ) : (
          <div className="space-y-4">
            {rows.map((row, index) => (
              <div key={String(row.id ?? index)} className="rounded-md border border-border/70 p-4">
                <RecordFields row={row} />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function RecordFields({ row }: { row: RecordRow }) {
  const entries = Object.entries(row).filter(([key]) => key !== "citizen_id");

  return (
    <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
      {entries.map(([key, value]) => (
        <div key={key}>
          <dt className="text-xs uppercase text-muted-foreground">{humanize(key)}</dt>
          <dd className="mt-0.5 break-words font-medium">{renderValue(key, value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function renderValue(key: string, value: RecordValue) {
  if (value == null || value === "") return "-";
  if (key.includes("date") || key.endsWith("_at")) {
    const dateText = key.endsWith("_at") ? formatDateTime(String(value)) : formatDate(String(value));
    return dateText;
  }
  if (key.includes("file") || key.includes("path") || key.includes("document")) {
    const url = fileUrl(String(value));
    if (url) {
      return (
        <a href={url} target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">
          Ouvrir le fichier
        </a>
      );
    }
  }
  if (typeof value === "boolean") return value ? "Oui" : "Non";
  return String(value);
}

function humanize(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
