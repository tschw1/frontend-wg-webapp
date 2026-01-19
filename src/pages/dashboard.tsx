import Navbar from "@/components/navbar";
import Sidebar from "@/components/sidebar";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {OffeneAufgabenGlowingChart} from "@/components/charts/offene-aufgaben-glowing-chart.tsx";

export default function Dashboard() {
    return (
        <div>
            <div className={"md:hidden"}>
                <Navbar />
            </div>
            <div className={"hidden md:block"}>
                <Sidebar />
            </div>
            <div className="text-center">
                <h2 className={"text-3xl font-extrabold mt-4"}>Dashboard</h2>
            </div>
            <div className={"mx-4 mt-2 md:ml-32 mr-4"}>
                <div className={"grid grid-cols-2 md:grid-cols-4 gap-4"}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Aufgaben</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <OffeneAufgabenGlowingChart/>
                        </CardContent>
                    </Card>
                    <Card>

                    </Card>
                    <Card></Card>
                    <Card></Card>
                </div>
            </div>
        </div>
    )
}