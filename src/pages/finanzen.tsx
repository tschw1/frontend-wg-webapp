import Navbar from "@/components/navbar";
import Sidebar from "@/components/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type MemberId = "toni" | "lena" | "max";
type Member = { id: MemberId; name: string };

type Expense = {
    id: string;
    date: string;
    title: string;
    category: "Lebensmittel" | "Miete" | "Haushalt" | "Internet" | "Sonstiges";
    amount: number;
    paidBy: MemberId;
    sharedWith: MemberId[];
};

const pageClass =
    "min-h-screen w-full bg-gradient-to-br from-background via-background to-muted/30 text-foreground font-sans flex flex-col theme-fresh";
const containerClass =
    "mx-auto w-full max-w-6xl px-4 pb-10 pt-6 md:pr-8";
const widgetCard =
    "rounded-2xl bg-secondary/40 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-sm";

const eur = (n: number) =>
    new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(n);

export default function Finanzen() {
    const members: Member[] = [
        { id: "toni", name: "Toni" },
        { id: "lena", name: "Lena" },
        { id: "max", name: "Max" },
    ];

    const expenses: Expense[] = [
        { id: "e1", date: "2026-01-06", title: "Edeka Einkauf", category: "Lebensmittel", amount: 42.8, paidBy: "toni", sharedWith: ["toni", "lena", "max"] },
        { id: "e2", date: "2026-01-08", title: "Putzmittel", category: "Haushalt", amount: 18.4, paidBy: "lena", sharedWith: ["toni", "lena", "max"] },
        { id: "e3", date: "2026-01-12", title: "Internet", category: "Internet", amount: 39.99, paidBy: "max", sharedWith: ["toni", "lena", "max"] },
        { id: "e4", date: "2026-01-15", title: "Ikea Kleinkram", category: "Sonstiges", amount: 24.9, paidBy: "toni", sharedWith: ["toni", "lena"] },
    ];

    const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);

    const paid: Record<MemberId, number> = { toni: 0, lena: 0, max: 0 };
    const owed: Record<MemberId, number> = { toni: 0, lena: 0, max: 0 };

    for (const e of expenses) {
        paid[e.paidBy] += e.amount;
        const split = e.amount / e.sharedWith.length;
        for (const m of e.sharedWith) owed[m] += split;
    }

    const memberRows = members.map((m) => ({
        ...m,
        paid: paid[m.id],
        owed: owed[m.id],
        balance: paid[m.id] - owed[m.id],
    }));

    const cat: Record<string, number> = {};
    for (const e of expenses) cat[e.category] = (cat[e.category] ?? 0) + e.amount;
    const catRows = Object.entries(cat).map(([k, v]) => ({ k, v })).sort((a, b) => b.v - a.v);
    const maxCat = Math.max(...catRows.map((c) => c.v), 1);

    const latest = [...expenses].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);

    return (
        <div className={pageClass}>
            <div className="md:hidden"><Navbar /></div>
            <div className="hidden md:block"><Sidebar /></div>

            <main className="flex-1 w-full">
                <div className={containerClass}>
                    <header className="mb-6 text-center md:text-left">
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Finanzen</h1>
                        <p className="mt-2 text-sm md:text-base text-muted-foreground">WG-Kasse, Ausgaben und Verteilung.</p>
                    </header>

                    <div className="grid gap-6 lg:grid-cols-3">
                        <section className="lg:col-span-2 space-y-6">
                            <Card className={widgetCard}>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-left">Letzte Ausgaben</CardTitle>
                                    <CardDescription className="text-left">Schnellüberblick</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-2">
                                    <ul className="space-y-2">
                                        {latest.map((e) => (
                                            <li
                                                key={e.id}
                                                className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 bg-background/50 border border-black/5 dark:border-white/10 hover:bg-background/70 transition-colors"
                                            >
                                                <div className="min-w-0">
                                                    <div className="text-sm md:text-base truncate">{e.title}</div>
                                                    <div className="text-xs text-muted-foreground">{e.date} · {e.category}</div>
                                                </div>
                                                <div className="text-sm font-semibold whitespace-nowrap">{eur(e.amount)}</div>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className={widgetCard}>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-left">Ausgaben gesamt</CardTitle>
                                    <CardDescription className="text-left">Aktueller Monat (Demo)</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-2">
                                    <div className="text-3xl font-extrabold tracking-tight">{eur(totalExpenses)}</div>
                                </CardContent>
                            </Card>
                        </section>

                        <aside className="space-y-6">
                            <Card className={widgetCard}>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-left">Kategorien</CardTitle>
                                    <CardDescription className="text-left">Wo geht’s hin?</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-2 space-y-3">
                                    {catRows.map((c) => {
                                        const pct = Math.round((c.v / maxCat) * 100);
                                        return (
                                            <div key={c.k} className="space-y-1">
                                                <div className="flex items-center justify-between text-sm">
                                                    <span>{c.k}</span>
                                                    <span className="font-medium">{eur(c.v)}</span>
                                                </div>
                                                <div className="h-2 w-full rounded-full bg-black/10">
                                                    <div className="h-2 rounded-full bg-primary/60" style={{ width: `${pct}%` }} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </CardContent>
                            </Card>

                            <Card className={widgetCard}>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-left">Verteilung</CardTitle>
                                    <CardDescription className="text-left">Bezahlt vs. Anteil</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-2 space-y-2">
                                    {memberRows.map((m) => (
                                        <div
                                            key={m.id}
                                            className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 bg-background/50 border border-black/5 dark:border-white/10"
                                        >
                                            <div>
                                                <div className="text-sm md:text-base">{m.name}</div>
                                                <div className="text-xs text-muted-foreground">
                                                    bezahlt: {eur(m.paid)} · Anteil: {eur(m.owed)}
                                                </div>
                                            </div>
                                            <div className={`text-sm font-semibold ${m.balance >= 0 ? "text-emerald-700" : "text-rose-700"}`}>
                                                {eur(m.balance)}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="pt-2 text-xs text-muted-foreground">
                                        Positiv = bekommt Geld, Negativ = muss ausgleichen.
                                    </div>
                                </CardContent>
                            </Card>
                        </aside>
                    </div>
                </div>
            </main>
        </div>
    );
}