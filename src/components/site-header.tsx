import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

export function SiteHeader() {
  const { citizen, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Deconnexion reussie");
    navigate({ to: "/" });
  };

  return (
    <header className="absolute top-0 z-40 w-full bg-transparent">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 shadow-[var(--shadow-medical)]">
            <Heart className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-white">Cahier de Sante</span>
            <span className="text-xs uppercase tracking-wider text-white/75">Maroc</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <a href="/#features" className="text-lg font-medium text-white/85 transition-colors hover:text-white">Fonctionnalites</a>
          <a href="/#security" className="text-lg font-medium text-white/85 transition-colors hover:text-white">Securite</a>
          <a href="/#faq" className="text-lg font-medium text-white/85 transition-colors hover:text-white">FAQ</a>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {citizen ? (
            <>
              <Link to="/citizen/dashboard">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white">
                  Mon espace
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                className="border-white/30 bg-white text-black hover:bg-white/90"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                Deconnexion
              </Button>
            </>
          ) : (
            <Link to="/citizen/login">
              <Button size="sm" className="bg-white text-black shadow-[var(--shadow-medical)] hover:bg-white/90">
                Se connecter
              </Button>
            </Link>
          )}
        </div>

        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="bg-black/85 md:hidden">
          <div className="container mx-auto flex flex-col gap-2 px-4 py-4">
            <a href="/#features" className="py-2 text-base text-white" onClick={() => setOpen(false)}>Fonctionnalites</a>
            <a href="/#security" className="py-2 text-base text-white" onClick={() => setOpen(false)}>Securite</a>
            <a href="/#faq" className="py-2 text-base text-white" onClick={() => setOpen(false)}>FAQ</a>
            {citizen ? (
              <>
                <Link to="/citizen/dashboard" onClick={() => setOpen(false)}>
                  <Button variant="outline" className="w-full bg-white text-black">Mon espace</Button>
                </Link>
                <Button variant="outline" className="w-full bg-white text-black" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" /> Deconnexion
                </Button>
              </>
            ) : (
              <Link to="/citizen/login" onClick={() => setOpen(false)}>
                <Button className="w-full bg-white text-black">Se connecter</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
