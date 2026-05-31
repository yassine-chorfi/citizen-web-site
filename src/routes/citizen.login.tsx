import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Heart, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import { ApiError } from "@/lib/api";
import { toast } from "sonner";

export const Route = createFileRoute("/citizen/login")({
  head: () => ({
    meta: [
      { title: "Connexion — Cahier de Santé Maroc" },
      { name: "description", content: "Connectez-vous à votre espace citoyen sécurisé." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { citizen, login, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [cin, setCin] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && citizen) {
      navigate({ to: "/citizen/dossier" });
    }
  }, [citizen, loading, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !cin.trim()) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    setSubmitting(true);
    try {
      await login(email.trim().toLowerCase(), cin.trim().toUpperCase());
      toast.success("Connexion réussie");
      navigate({ to: "/citizen/dossier" });
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Identifiants invalides";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4">
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-[0.06]" />
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />

      <div className="relative w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[image:var(--gradient-hero)] shadow-[var(--shadow-medical)]">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <div className="text-sm font-bold">Cahier de Santé</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Maroc</div>
          </div>
        </Link>

        <Card className="border-border/60 bg-[image:var(--gradient-card)] shadow-[var(--shadow-medical)]">
          <CardContent className="p-8">
            <h1 className="text-2xl font-bold">Espace citoyen</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Connectez-vous avec vos identifiants officiels pour accéder à votre dossier.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Adresse email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="nom@exemple.ma"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cin">Numéro CIN</Label>
                <Input
                  id="cin"
                  type="text"
                  placeholder="AB123456"
                  value={cin}
                  onChange={(e) => setCin(e.target.value.toUpperCase())}
                  required
                  maxLength={20}
                  autoComplete="off"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-medical)] hover:opacity-90"
              >
                {submitting ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Connexion…</>
                ) : (
                  "Se connecter"
                )}
              </Button>
            </form>

            <div className="mt-6 flex items-center gap-2 rounded-lg border border-border bg-secondary/40 p-3 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
              Vos données sont protégées par chiffrement AES-256 et conformes à la loi 09-08.
            </div>
          </CardContent>
        </Card>

        <Link to="/" className="mt-6 block text-center text-sm text-muted-foreground hover:text-foreground">
          ← Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
