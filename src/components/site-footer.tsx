import { Facebook, Heart, Instagram, Linkedin, Youtube } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#020817] text-white">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-[2.2fr_1fr_1fr_1fr]">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-[#0b1a33] shadow-[0_0_30px_rgba(74,118,255,0.18)]">
                <Heart className="h-5 w-5 text-[#7da5ff]" />
              </div>
              <div>
                <div className="text-lg font-bold">Cahier de Sante Maroc</div>
                <div className="text-sm text-slate-400">Ministere de la Sante et de la Protection Sociale</div>
              </div>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-300">
              Plateforme nationale officielle dediee au suivi medical numerique des citoyens marocains. Securee, conforme et centree sur le patient.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Liens utiles</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><a href="/" className="transition hover:text-white">Accueil</a></li>
              <li><a href="/#features" className="transition hover:text-white">Fonctionnalites</a></li>
              <li><a href="/#security" className="transition hover:text-white">Securite</a></li>
              <li><a href="/#faq" className="transition hover:text-white">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Ressources</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><a href="#" className="transition hover:text-white">Assistance</a></li>
              <li><a href="#" className="transition hover:text-white">CGU</a></li>
              <li><a href="#" className="transition hover:text-white">Politique RGPD</a></li>
              <li><a href="#" className="transition hover:text-white">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><a href="tel:0800000600" className="transition hover:text-white">0800 000 600</a></li>
              <li><a href="mailto:support@sante.gov.ma" className="transition hover:text-white">support@sante.gov.ma</a></li>
              <li>Rabat, Maroc</li>
            </ul>
            <div className="mt-6 flex items-center gap-4 text-slate-300">
              <a href="#" className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-white/10 hover:text-white"><Facebook className="h-4 w-4" /></a>
              <a href="#" className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-white/10 hover:text-white"><Linkedin className="h-4 w-4" /></a>
              <a href="#" className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-white/10 hover:text-white"><Youtube className="h-4 w-4" /></a>
              <a href="#" className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-white/10 hover:text-white"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 bg-[#020817] py-6 text-center text-sm text-slate-500">
        <p>© 2025 Cahier de Sante Maroc. Tous droits reserves.</p>
        <p>Ministere de la Sante et de la Protection Sociale</p>
      </div>
    </footer>
  );
}
