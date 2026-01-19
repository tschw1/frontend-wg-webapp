import { HouseHeart, ChartLine, SquareCheckBig, RectangleEllipsis } from 'lucide-react';

export default function Sidebar() {
    return(
        <div className={"fixed left-4 top-1/2 -translate-y-1/2 z-50"}>
            <div className={"h-11/12 border rounded-2xl shadow-lg bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/10"}>
                    <nav className={"w-24 flex flex-col gap-20 p-3 my-6"}>
                        <div className={"flex flex-col gap-1 items-center justify-center"}>
                            <a href={"#"} className={"hover:text-primary transition-colors"}>
                                <HouseHeart className={"h-8 w-8"}/>
                            </a>
                            <a href={"#"} className={"flex hover:text-primary transition-colors"}>Home</a>
                        </div>
                        <div className={"flex flex-col gap-1 items-center justify-center"}>
                            <a href={"#"} className={"hover:text-primary transition-colors"}>
                                <ChartLine className={"h-8 w-8"} />
                            </a>
                            <a href={"#"} className={"flex hover:text-primary transition-colors"}>Finanzen</a>
                        </div>
                        <div className={"flex flex-col gap-1 items-center justify-center"}>
                            <a href={"#"} className={"hover:text-primary transition-colors"}>
                                <SquareCheckBig className={"h-8 w-8"} />
                            </a>
                            <a href={"#"} className={"flex hover:text-primary transition-colors"}>Aufgaben</a>
                        </div>
                        <div className={"flex flex-col gap-1 items-center justify-center"}>
                            <a href={"#"} className={"hover:text-primary transition-colors"}>
                                <RectangleEllipsis className={"h-8 w-8"} />
                            </a>
                            <a href={"#"} className={"flex hover:text-primary transition-colors"}>Mehr</a>
                        </div>
                    </nav>
            </div>
        </div>
    )
}