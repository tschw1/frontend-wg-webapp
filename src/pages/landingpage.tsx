import { Button } from "@/components/ui/button";
import LandingNavbar from "@/components/landing-navbar.tsx";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import { Euro, ListChecks, CircleEllipsis } from 'lucide-react';

export default function Landingpage() {
    return (
        <div className="min-h-screen w-full bg-background text-foreground font-sans flex flex-col theme-fresh">
            <LandingNavbar/>
            <main className="flex-1 items-center w-full">
                {/* Hero Section */}
                <section className="pt-20 pb-32">
                    <div>
                        <div className="px-4 text-center">
                            <h2 className="text-3xl font-bold text-gray-500 italic">Willkommen zum</h2>
                            <h1 className="text-7xl font-extrabold text-gray-800 mt-4 mb-4">WG Manager</h1>
                            <p className="text-3xl font-bold italic text-gray-500">Der umfassende WG-Planer im Web.</p>
                        </div>
                        <div className="flex items-center justify-center mt-10">
                            <Button variant="default" className="h-12 text-lg" asChild>
                                <a href="/dash">WG Login</a>
                            </Button>
                        </div>
                    </div>
                </section>
                <section id="features" className="bg-accent overflow-hidden px-20 pb-12 mb-50">
                    <div className="text-center my-10">
                        <h2 className="text-3xl font-bold tracking-tight">Unsere Features:</h2>
                        <p className="text-slate-600">Wir machen WG-Management einfach. Auf diese Funktionen willst du nicht verzichten!</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card>
                            <CardHeader className="flex items-center gap-4">
                                <ListChecks  className="h-10 w-10"/>
                                <div className="flex flex-col">
                                    <CardTitle>Aufgabenverwaltung</CardTitle>
                                    <CardDescription>Description</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p>Aufgabenverteilung mit Spaßfaktor!</p>
                                <p>Erledige Aufgaben und verdiene Punkte. Wer fleißig ist, kann im WG-Ranking glänzen ✨</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex items-center gap-4">
                                <Euro  className="h-10 w-10"/>
                                <div className="flex flex-col">
                                    <CardTitle>Finanzverwaltung</CardTitle>
                                    <CardDescription>Description</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p>Wurde die Miete schon gezahlt? 😳</p>
                                <p>Lass diese Fragen der Vergangenheit angehören! Tracke Ausgaben, hake deine digitale Einkaufsliste ab und verteile die Kosten. Alles an einem Ort!</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex items-center gap-4">
                                <CircleEllipsis  className="h-10 w-10"/>
                                <div className="flex flex-col">
                                    <CardTitle>Vieles mehr!</CardTitle>
                                    <CardDescription>Description</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p>Ob Putzplan, anstehende Events oder eine Pinnwand für wichtige Notizen. Hier wird jede WG fündig!</p>
                            </CardContent>
                        </Card>
                    </div>
                </section>
            </main>
            <footer>

            </footer>
        </div>
    )
}