import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { FolderOpen, Download, FileText } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { PageHeader, Loading, ErrorBox, EmptyState } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate, fileUrl } from "@/lib/format";

interface Doc {
  id: number; document_type?: string; file_path?: string;
  description?: string; created_at?: string;
}

export const Route = createFileRoute("/_citizenAuth/citizen/documents")({
  component: DocumentsPage,
});

function DocumentsPage() {
  const { data, isLoading, error } = useQuery<{ data: Doc[] }>({
    queryKey: ["documents"],
    queryFn: () => apiFetch("/api/citizen/documents"),
  });

  return (
    <div>
      <PageHeader icon={FolderOpen} title="Documents médicaux" description="Certificats, rapports et pièces justificatives." />
      <div className="grid gap-3 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading && <div className="col-span-full"><Loading /></div>}
        {error && <div className="col-span-full"><ErrorBox message={(error as Error).message} /></div>}
        {data && (data.data.length === 0
          ? <div className="col-span-full"><EmptyState message="Aucun document disponible." /></div>
          : data.data.map((d) => {
            const url = fileUrl(d.file_path);
            return (
              <Card key={d.id} className="bg-[image:var(--gradient-card)] shadow-[var(--shadow-soft)]">
                <CardContent className="p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-semibold">{d.document_type || "Document"}</h3>
                  {d.description && <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>}
                  <p className="mt-2 text-xs text-muted-foreground">{formatDate(d.created_at)}</p>
                  {url && (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 block">
                      <Button variant="outline" size="sm" className="w-full"><Download className="h-4 w-4" /> Télécharger</Button>
                    </a>
                  )}
                </CardContent>
              </Card>
            );
          }))}
      </div>
    </div>
  );
}