import { createFileRoute } from "@tanstack/react-router";
import { CitizenShell } from "@/components/citizen-shell";
import { useAuth } from "@/lib/auth-context";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/_citizenAuth")({
  component: CitizenAuthLayout,
});

function CitizenAuthLayout() {
  const { citizen, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!citizen) {
    if (typeof window !== "undefined") {
      window.location.replace("/citizen/login");
    }
    return null;
  }

  return <CitizenShell />;
}
