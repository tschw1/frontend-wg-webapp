import { HouseHeart, ChartLine, SquareCheckBig, RectangleEllipsis } from 'lucide-react';

export default function Navbar() {
    return(
        <div className={"flex fixed bottom-2 w-full justify-center z-50"}>
            <div className={"border rounded-2xl shadow-lg bg-white/95 backdrop-blur-xs supports-backdrop-filter:bg-white/10"}>
                <div className={"container flex h-16 px-4"}>
                    <nav className={"flex mx-4 gap-20 items-center font-bold text-xl"}>
                        <div className={"flex gap-2 items-center justify-center"}>
                            <a href={"#"} className={"hover:text-primary transition-colors"}>
                                <HouseHeart className={"h-8 w-8"}/>
                            </a>
                            <a href={"#"} className={"hidden md:flex hover:text-primary transition-colors"}>Home</a>
                        </div>
                        <div className={"flex gap-2 items-center justify-center"}>
                            <a href={"#"} className={"hover:text-primary transition-colors"}>
                                <ChartLine className={"h-8 w-8"} />
                            </a>
                            <a href={"#"} className={"hidden md:flex hover:text-primary transition-colors"}>Finanzen</a>
                        </div>
                        <div className={"flex gap-2 items-center justify-center"}>
                            <a href={"#"} className={"hover:text-primary transition-colors"}>
                                <SquareCheckBig className={"h-8 w-8"} />
                            </a>
                            <a href={"#"} className={"hidden md:flex hover:text-primary transition-colors"}>Aufgaben</a>
                        </div>
                        <div className={"flex gap-2 items-center justify-center"}>
                            <a href={"#"} className={"hover:text-primary transition-colors"}>
                                <RectangleEllipsis className={"h-8 w-8"} />
                            </a>
                            <a href={"#"} className={"hidden md:flex hover:text-primary transition-colors"}>Mehr</a>
                        </div>
                    </nav>
                </div>
            </div>
        </div>
    )
}