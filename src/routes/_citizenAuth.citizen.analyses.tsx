import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { FlaskConical, Download } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { PageHeader, Loading, ErrorBox, EmptyState } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, fileUrl } from "@/lib/format";

interface Analysis {
  id: number; analysis_type?: string; result?: string;
  file_path?: string; analysis_date?: string;
}

export const Route = createFileRoute("/_citizenAuth/citizen/analyses")({
  component: AnalysesPage,
});

function AnalysesPage() {
  const { data, isLoading, error } = useQuery<{ data: Analysis[] }>({
    queryKey: ["analyses"],
    queryFn: () => apiFetch("/api/citizen/analyses"),
  });

  return (
    <div>
      <PageHeader icon={FlaskConical} title="Analyses médicales" description="Résultats biologiques et examens." />
      <div className="space-y-3 p-6">
        {isLoading && <Loading />}
        {error && <ErrorBox message={(error as Error).message} />}
        {data && (data.data.length === 0
          ? <EmptyState message="Aucune analyse disponible." />
          : data.data.map((a) => {
            const url = fileUrl(a.file_path);
            return (
              <Card key={a.id} className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{a.analysis_type || "Analyse"}</h3>
                      <p className="text-xs text-muted-foreground">{formatDate(a.analysis_date)}</p>
                    </div>
                    {url && (
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Télécharger</Button>
                      </a>
                    )}
                  </div>
                  {a.result && (
                    <div className="mt-4 rounded-lg border border-border bg-secondary/40 p-3 text-sm">
                      <Badge variant="secondary" className="mb-2">Résultat</Badge>
                      <p className="whitespace-pre-wrap">{a.result}</p>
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