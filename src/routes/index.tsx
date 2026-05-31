import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity, Calendar, FileText, FlaskConical, FolderOpen, Heart, Pill,
  Wind, ShieldCheck, Lock, Database, ArrowRight, CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import heroPhoto from "../../photo/3b5d6604-852d-4833-972b-9456747c064c.png";
import centeredSectionImage from "../../photo/image.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cahier de Santé Maroc — Votre dossier médical numérique" },
      { property: "og:title", content: "Cahier de Santé Maroc" },
      { property: "og:description", content: "Votre santé, notre priorité." },
    ],
  }),
  component: LandingPage,
});

const features = [
  { icon: FlaskConical, title: "Analyses médicales", desc: "Résultats biologiques accessibles 24/7." },
  { icon: Calendar, title: "Rendez-vous", desc: "Historique de toutes vos consultations." },
  { icon: FileText, title: "Dossier médical", desc: "Antécédents, allergies, maladies chroniques." },
  { icon: Pill, title: "Ordonnances", desc: "Médicaments prescrits et instructions." },
  { icon: FolderOpen, title: "Documents", desc: "Téléchargez vos certificats et rapports." },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="hero-section-premium relative overflow-hidden">
        <img src={heroPhoto} alt="" aria-hidden="true" className="hero-dna-bg" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/35" />
        <div className="hero-particles" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="container relative mx-auto grid gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
          <div className="ml-[35px] flex flex-col justify-center text-white">
            <div className="hero-reveal hero-reveal-badge inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-xs font-medium text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
              Plateforme officielle — Ministère de la Santé
            </div>
            <h1 className="hero-reveal hero-reveal-title mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Votre santé,<br />
              <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">notre priorité.</span>
            </h1>
            <p className="hero-reveal hero-reveal-description mt-6 max-w-lg text-lg text-white/80">
            </p>
            <div className="hero-reveal hero-reveal-buttons mt-8 flex flex-wrap gap-3">
              <Link to="/citizen/login">
                <Button size="lg" className="hero-button bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-medical)] hover:opacity-90">
                  Se connecter <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" className="hero-button bg-white text-black hover:bg-white/90">Decouvrir</Button>
              </a>
            </div>
            <div className="hero-reveal hero-reveal-checks mt-10 flex flex-wrap items-center gap-6 text-sm text-white/75">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[color:var(--success)]" /> Conforme Loi 09-08</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[color:var(--success)]" /> Chiffrement bout-en-bout</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center md:justify-end">
            <div className="relative h-[420px] w-[420px] max-w-full">
              <div className="hero-stat-stack">
                <div className="hero-stat-card hero-stat-card-1">
                  <div className="hero-stat-top">
                    <div className="hero-stat-icon"><Heart className="h-6 w-6" /></div>
                    <div>
                      <div className="hero-stat-value">72 BPM</div>
                      <div className="hero-stat-label">Rythme cardiaque</div>
                    </div>
                  </div>
                  <svg className="hero-ecg" viewBox="0 0 260 54" aria-hidden="true">
                    <path className="hero-ecg-glow" d="M0 32 H34 L45 18 L58 40 L74 9 L93 32 H121 L133 24 L145 32 H260" />
                    <path className="hero-ecg-line" d="M0 32 H34 L45 18 L58 40 L74 9 L93 32 H121 L133 24 L145 32 H260" />
                  </svg>
                </div>

                <div className="hero-stat-card hero-stat-card-2">
                  <div className="hero-stat-top">
                    <div className="hero-stat-icon"><Wind className="h-6 w-6" /></div>
                    <div>
                      <div className="hero-stat-value">97%</div>
                      <div className="hero-stat-label">Niveau d'oxygene</div>
                    </div>
                  </div>
                  <div className="hero-progress hero-progress-97"><span /></div>
                </div>

                <div className="hero-stat-card hero-stat-card-3">
                  <div className="hero-stat-top">
                    <div className="hero-stat-icon"><ShieldCheck className="h-6 w-6" /></div>
                    <div>
                      <div className="hero-stat-value">100%</div>
                      <div className="hero-stat-label">Donnees securisees</div>
                    </div>
                  </div>
                  <div className="hero-progress hero-progress-100"><span /></div>
                </div>
              </div>
              <div className="hidden">
                <div className="flex h-full flex-col items-center justify-center gap-6 p-8">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[image:var(--gradient-hero)] shadow-[var(--shadow-medical)]">
                    <Heart className="h-12 w-12 text-primary-foreground" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">Dossier 100% sécurisé</div>
                    <div className="mt-1 text-sm text-white/70">Authentification CIN + Email</div>
                  </div>
                  <div className="grid w-full grid-cols-1 gap-3">
                    {[Activity, Pill, FlaskConical].map((Icon, i) => (
                      <div key={i} className="flex h-14 w-full items-center justify-center rounded-xl bg-white shadow-[var(--shadow-soft)]">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features-dark-section border-t border-white/10 py-20">
        <div className="features-glow features-glow-left" />
        <div className="features-glow features-glow-right" />
        <div className="container relative mx-auto px-4">
          <div className="features-heading max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight text-white md:text-5xl">
              Tout votre parcours de sante<br />
              dans un <span className="features-title-accent">seul espace</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base text-slate-300 md:text-lg">
              Une suite medicale connectee pour consulter, suivre et proteger vos donnees de sante en toute simplicite.
            </p>
          </div>

          <div className="features-card-grid mt-12">
            {features.map((f) => (
              <Card key={f.title} className="feature-dark-card">
                <CardContent className="p-5">
                  <div className="feature-icon-wrap">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="connected-health mt-16 grid gap-10 border-t border-white/10 pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="connected-heart-visual" aria-hidden="true">
              <div className="connected-heart-orbit" />
              <div className="connected-heart-core">
                <div className="anatomical-heart-3d" aria-hidden="true">
                  <svg viewBox="0 0 180 210" className="anatomical-heart-svg">
                    <defs>
                      <radialGradient id="heartBodyGradient" cx="45%" cy="35%" r="70%">
                        <stop offset="0%" stopColor="#ff8aa5" />
                        <stop offset="42%" stopColor="#ef2f5f" />
                        <stop offset="100%" stopColor="#8f1238" />
                      </radialGradient>
                      <linearGradient id="heartVeinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6ee7ff" />
                        <stop offset="100%" stopColor="#6d5bff" />
                      </linearGradient>
                    </defs>
                    <path className="heart-aorta" d="M82 39 C77 15 94 4 112 11 C130 18 128 40 118 55" />
                    <path className="heart-aorta heart-aorta-alt" d="M98 38 C103 14 124 9 136 23 C149 38 138 58 122 63" />
                    <path className="heart-body" d="M90 190 C45 158 22 128 25 91 C27 62 48 42 73 51 C82 54 88 61 92 70 C98 57 110 47 126 47 C154 47 171 73 163 105 C155 139 124 166 90 190 Z" />
                    <path className="heart-lobe" d="M86 72 C70 44 34 54 31 92 C29 119 47 143 75 167" />
                    <path className="heart-lobe heart-lobe-right" d="M96 72 C112 41 157 50 161 94 C163 124 139 153 102 181" />
                    <path className="heart-septum" d="M92 73 C85 102 88 133 94 183" />
                    <path className="heart-vein" d="M58 88 C76 94 82 111 80 145" />
                    <path className="heart-vein" d="M122 83 C105 99 103 126 109 160" />
                    <path className="heart-vein heart-vein-small" d="M72 122 C58 130 52 144 50 158" />
                    <path className="heart-vein heart-vein-small" d="M118 124 C134 132 140 145 143 158" />
                    <ellipse className="heart-highlight" cx="69" cy="82" rx="18" ry="28" />
                  </svg>
                </div>
                <div className="heart-hud heart-hud-one" />
                <div className="heart-hud heart-hud-two" />
                <div className="heart-particles">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="connected-heart-pulse" />
            </div>

            <div className="connected-copy">
              <h3 className="text-2xl font-bold text-white md:text-4xl">
                Une technologie au service de votre bien-etre
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Cahier de Sante Maroc centralise vos informations essentielles dans une experience fluide, securisee et accessible partout.
              </p>
              <div className="connected-stats mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Heart, value: "2.5M+", label: "Utilisateurs" },
                  { icon: FlaskConical, value: "15M+", label: "Analyses realisees" },
                  { icon: Database, value: "1200+", label: "Etablissements" },
                  { icon: ShieldCheck, value: "98%", label: "Satisfaction" },
                ].map((stat) => (
                  <div key={stat.label} className="connected-stat">
                    <stat.icon className="h-5 w-5 text-[#4F7CFF]" />
                    <div>
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-sm text-slate-400">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="features-bridge-section body-explorer-section">
        <div className="body-image-particles" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <img
          src={centeredSectionImage}
          alt=""
          className="centered-medical-image"
          loading="lazy"
        />
      </section>
      {/* Security */}
      <section id="security" className="relative overflow-hidden py-20 fade-up">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020817] to-[#030712]" />
        <div className="container relative mx-auto grid gap-12 px-4 md:grid-cols-2 md:items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/75 shadow-[0_0_32px_rgba(48,107,255,0.12)] backdrop-blur-xl">
              <Lock className="h-3.5 w-3.5" /> Sécurité maximale
            </div>
            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight text-white md:text-5xl">
              Vos données sont
              <br />
              entre de bonnes mains
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-300 md:text-base">
              Nous mettons en place les normes de sécurité les plus strictes pour protéger vos informations personnelles et médicales.
            </p>
            <div className="mt-8 grid gap-4">
              {[
                "Chiffrement avancé",
                "Accès sécurisé",
                "Conformité RGPD",
                "Hébergé au Maroc",
              ].map((item) => (
                <div
                  key={item}
                  className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 px-6 py-5 shadow-[0_20px_50px_-30px_rgba(60,110,255,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-20px_rgba(79,124,255,0.32)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#5b84ff]/25 to-[#8a5dff]/15 text-[#8bb1ff] shadow-[0_0_24px_rgba(79,124,255,0.18)]">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-white">{item}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative z-10 grid gap-4 sm:grid-cols-2">
            {[
              { title: "Chiffrement avancé", description: "AES-256 & TLS 1.3" },
              { title: "Accès sécurisé", description: "Authentification forte" },
              { title: "Conformité RGPD", description: "Conforme aux normes marocaines" },
              { title: "Hébergé au Maroc", description: "Infrastructure souveraine" },
            ].map((item) => (
              <div
                key={item.title}
                className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_-30px_rgba(27,59,121,0.35)] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_80px_-18px_rgba(79,124,255,0.28)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#0e203f] text-[#7fa8ff] shadow-[0_0_26px_rgba(79,124,255,0.18)]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative overflow-hidden border-t border-white/10 bg-[#030712] py-20 fade-up">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#020817] to-transparent" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Vous avez des questions ?</h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-1 shadow-[0_25px_90px_-45px_rgba(72,107,255,0.25)] backdrop-blur-xl">
              <Accordion type="single" collapsible className="grid gap-3 sm:grid-cols-2 p-5">
                {[
                  { q: "Comment accéder à mon dossier médical ?", a: "Connectez-vous avec votre email et votre numéro de CIN pour accéder à votre espace sécurisé." },
                  { q: "Puis-je accéder à mes résultats d’analyses ?", a: "Oui, tous les résultats sont disponibles directement dans votre dossier personnel." },
                  { q: "Mes données sont-elles sécurisées ?", a: "Oui, vos données sont chiffrées et protégées selon les plus hauts standards de sécurité." },
                  { q: "Comment prendre un rendez-vous ?", a: "Programmez un rendez-vous en ligne avec votre médecin depuis l’application." },
                ].map((item) => (
                  <AccordionItem key={item.q} value={item.q}>
                    <AccordionTrigger className="rounded-[22px] bg-[#061122] px-5 py-4 text-left text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] transition hover:bg-[#081b2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5bff]/60">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="rounded-b-[22px] bg-[#020817]/80 px-5 pb-4 pt-3 text-sm leading-7 text-slate-300">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="flex items-center justify-end lg:justify-center">
              <Button size="lg" className="rounded-full bg-[#4567ff] px-6 py-4 text-white shadow-[0_18px_80px_-40px_rgba(79,124,255,0.45)] transition hover:bg-[#5f7dff]">
                Voir toutes les questions
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#02101f] py-20 fade-up">
        <div className="absolute inset-0 bg-gradient-to-r from-[#020817] via-[#071727] to-[#020817]" />
        <div className="container relative mx-auto grid gap-10 px-4 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="relative z-10 max-w-2xl rounded-[36px] border border-white/10 bg-white/5 p-10 shadow-[0_30px_90px_-60px_rgba(79,124,255,0.24)] backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8bb1ff]">Prêt à prendre le contrôle de votre santé ?</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-white md:text-5xl">
              Prêt à prendre le contrôle
              <br />
              de votre santé ?
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
              Rejoignez des millions de marocains qui utilisent déjà Cahier de Santé pour mieux gérer leur santé.
            </p>
            <div className="mt-8">
              <Link to="/citizen/login">
                <Button size="lg" className="rounded-full bg-[#4a75ff] px-6 py-4 text-white shadow-[0_20px_80px_-30px_rgba(82,127,255,0.35)] transition hover:bg-[#638bff]">
                  Se connecter maintenant
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-center">
            <div className="relative flex h-[320px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-[42px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(74,118,255,0.24),_transparent_25%),_radial-gradient(circle_at_85%_20%,rgba(131,77,255,0.18),transparent_22%)] shadow-[0_0_80px_-18px_rgba(79,124,255,0.25)] p-10">
              <div className="absolute inset-0 rounded-[42px] bg-gradient-to-br from-[#4b6fff]/10 via-transparent to-[#1b2b4b]/0" />
              <div className="relative flex h-52 w-52 items-center justify-center rounded-full bg-[#081c3a] shadow-[0_0_50px_rgba(79,124,255,0.22)]">
                <ShieldCheck className="h-24 w-24 text-[#a3c0ff]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}


