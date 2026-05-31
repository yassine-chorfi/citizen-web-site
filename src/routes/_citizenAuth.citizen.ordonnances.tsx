import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Pill, Download } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { PageHeader, Loading, ErrorBox, EmptyState } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate, fileUrl } from "@/lib/format";

interface Prescription {
  id: number; medicines?: string; instructions?: string;
  prescription_file?: string; created_at?: string;
}

export const Route = createFileRoute("/_citizenAuth/citizen/ordonnances")({
  component: PrescriptionsPage,
});

function PrescriptionsPage() {
  const { data, isLoading, error } = useQuery<{ data: Prescription[] }>({
    queryKey: ["prescriptions"],
    queryFn: () => apiFetch("/api/citizen/prescriptions"),
  });

  return (
    <div>
      <PageHeader icon={Pill} title="Ordonnances" description="Médicaments prescrits et posologies." />
      <div className="space-y-3 p-6">
        {isLoading && <Loading />}
        {error && <ErrorBox message={(error as Error).message} />}
        {data && (data.data.length === 0
          ? <EmptyState message="Aucune ordonnance disponible." />
          : data.data.map((p) => {
            const url = fileUrl(p.prescription_file);
            return (
              <Card key={p.id} className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-semibold">Ordonnance du {formatDate(p.created_at)}</h3>
                    {url && (
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Télécharger</Button>
                      </a>
                    )}
                  </div>
                  {p.medicines && (
                    <div className="mt-3">
                      <div className="text-xs uppercase text-muted-foreground">Médicaments</div>
                      <p className="mt-1 whitespace-pre-wrap text-sm">{p.medicines}</p>
                    </div>
                  )}
                  {p.instructions && (
                    <div className="mt-3">
                      <div className="text-xs uppercase text-muted-foreground">Instructions</div>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{p.instructions}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          }))}
      </div>
    </div>
  );
}