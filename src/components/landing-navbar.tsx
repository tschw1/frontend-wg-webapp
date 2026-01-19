export default function LandingNavbar() {
    return(
        <header className="sticky top-2 z-50 my-4 mx-25 border rounded-md bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container flex h-16 mx-auto px-4 relative items-center">
                <div className="flex items-center justify-baseline gap-2 font-bold text-xl">
                    <div className="h-12 w-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                        WG
                    </div>
                    Manager
                </div>

                <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground items-center absolute left-1/2 -translate-x-1/2">
                    <a href="#features" className="hover:text-primary transition-colors">Features</a>
                    <a href="#testimonials" className="hover:text-primary transition-colors">Aufgaben</a>
                    <a href="#pricing" className="hover:text-primary transition-colors">Ausgaben</a>
                </nav>
            </div>
        </header>
    )
}