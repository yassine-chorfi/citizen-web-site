import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Heart, LayoutDashboard, FileText, FlaskConical, Pill, FolderOpen,
  User, LogOut, Menu, X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/citizen/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/citizen/dossier", label: "Dossier médical", icon: FileText },
  { to: "/citizen/analyses", label: "Analyses", icon: FlaskConical },
  { to: "/citizen/ordonnances", label: "Ordonnances", icon: Pill },
  { to: "/citizen/documents", label: "Documents", icon: FolderOpen },
  { to: "/citizen/profile", label: "Profil", icon: User },
] as const;

export function CitizenShell() {
  const { citizen, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Vous êtes déconnecté");
    navigate({ to: "/" });
  };

  const initials = citizen?.full_name
    ?.split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() ?? "?";

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar desktop */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-card md:flex md:flex-col">
        <Link to="/" className="flex h-16 items-center gap-2 border-b border-border px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[image:var(--gradient-hero)] shadow-[var(--shadow-medical)]">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold">Cahier de Santé</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Maroc</div>
          </div>
        </Link>

        <nav className="flex-1 space-y-1 p-4">
          {nav.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)]"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-4">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[image:var(--gradient-hero)] text-sm font-semibold text-primary-foreground">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{citizen?.full_name}</div>
              <div className="truncate text-xs text-muted-foreground">{citizen?.cin}</div>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Déconnexion
          </Button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile header */}
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-4 md:hidden">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[image:var(--gradient-hero)]">
              <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-bold">Cahier de Santé</span>
          </Link>
          <button onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </header>

        {open && (
          <div className="border-b border-border bg-card md:hidden">
            <nav className="space-y-1 p-4">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              ))}
              <Button variant="outline" size="sm" className="mt-2 w-full" onClick={handleLogout}>
                <LogOut className="h-4 w-4" /> Déconnexion
              </Button>
            </nav>
          </div>
        )}

        <main className="flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}