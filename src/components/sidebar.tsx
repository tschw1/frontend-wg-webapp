import { HouseHeart, LayoutDashboard, RectangleEllipsis, Wallet } from "lucide-react";

const linkBase =
    "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-3 hover:text-primary transition-colors";
const iconSize = "h-7 w-7";

export default function Sidebar() {
    return (
        <div className="fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 md:block theme-fresh">
            <div className="rounded-2xl border shadow-lg bg-white/70 backdrop-blur supports-backdrop-filter:bg-white/60">
                <nav className="w-24 flex flex-col gap-8 p-4">
                    <a href="/home" className={linkBase}>
                        <HouseHeart className={iconSize} />
                        <span className="text-xs">Home</span>
                    </a>

                    <a href="/dash" className={linkBase}>
                        <LayoutDashboard className={iconSize} />
                        <span className="text-xs">Dashboard</span>
                    </a>

                    <a href="/finanzen" className={linkBase}>
                        <Wallet className={iconSize} />
                        <span className="text-xs">Finanzen</span>
                    </a>

                    <a href="#" className={linkBase}>
                        <RectangleEllipsis className={iconSize} />
                        <span className="text-xs">Mehr</span>
                    </a>
                </nav>
            </div>
        </div>
    );
}