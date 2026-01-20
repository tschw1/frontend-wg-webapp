import Navbar from "@/components/navbar";
import Sidebar from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // CardDescription entfernt
import { Checkbox } from "@/components/ui/checkbox";
import MonatlicheAusgabenChart from "@/components/charts/monatliche-ausgaben-chart";

const pageClass =
  "min-h-screen w-full bg-gradient-to-br from-background via-background to-muted/30 text-foreground font-sans flex flex-col theme-fresh";
const containerClass = "mx-auto w-full max-w-6xl px-4 pb-10 pt-6 md:pr-8";
const widgetCard =
  "rounded-2xl bg-secondary/40 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-sm";
const rowClass =
  "flex items-center gap-3 rounded-xl px-3 py-2 bg-background/50 border border-black/5 dark:border-white/10 hover:bg-background/70 transition-colors";

export default function Dashboard() {
  const tasks = [{ id: "task-kueche", title: "Küche putzen", due: "Heute" }];
  const shopping = [
    { id: "shop-zwiebel", title: "Zwiebel", qty: "×1" },
    { id: "shop-eistee", title: "Eistee", qty: "×1" },
  ];

  return (
    <div className={pageClass}>
      <div className="md:hidden">
        <Navbar />
      </div>

      <div className="hidden md:block">
        <Sidebar />
      </div>

      <main className="flex-1 w-full">
        <div className={containerClass}>
          <header className="mb-6 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Dashboard</h1>
            <p className="mt-2 text-sm md:text-base text-muted-foreground">
              Überblick über Finanzen, Aufgaben und Einkauf
            </p>
          </header>

          <div className="grid gap-6 lg:grid-cols-3">
            <section className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl overflow-hidden">
                <MonatlicheAusgabenChart title={"Finanzen"} />
              </div>

              <Card className={widgetCard}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-left">Offene Aufgaben</CardTitle>
                      <CardDescription className="text-left">Heute in der WG</CardDescription>
                    </div>
                    <div className="text-xs text-muted-foreground bg-background/60 border border-black/5 dark:border-white/10 px-2 py-1 rounded-full">
                      {tasks.length} offen
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-2">
                  <ul className="space-y-2">
                    {tasks.map((t) => (
                      <li key={t.id} className={rowClass}>
                        <Checkbox id={t.id} />
                        <label htmlFor={t.id} className="flex-1 text-sm md:text-base cursor-pointer">
                          {t.title}
                        </label>
                        <span className="text-xs text-muted-foreground">{t.due}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </section>

            <aside className="space-y-6">
              <Card className={widgetCard}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-left">Einkaufsliste</CardTitle>
                  <CardDescription className="text-left">Schnell griffbereit</CardDescription>
                </CardHeader>

                <CardContent className="pt-2">
                  <ul className="space-y-2">
                    {shopping.map((s) => (
                      <li
                        key={s.id}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 bg-background/50 border border-black/5 dark:border-white/10 hover:bg-background/70 transition-colors"
                      >
                        <span className="text-sm md:text-base">{s.title}</span>
                        <span className="text-xs text-muted-foreground">{s.qty}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="rounded-2xl bg-secondary/25 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-left">Tipp</CardTitle>
                  <CardDescription className="text-left">Kleiner UX-Boost</CardDescription>
                </CardHeader>
                <CardContent className="pt-2 text-sm text-muted-foreground text-left">
                  Halte Aufgaben- und Einkauf-Items klickbar (Label/Row) — fühlt sich direkt wie ein Widget an.
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}