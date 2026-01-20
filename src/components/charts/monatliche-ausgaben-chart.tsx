// @ts-nocheck
"use client";

import { CartesianGrid, Line, LineChart, XAxis } from "recharts";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    type ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import {JSX} from "react";

const taeglicheAusgaben = [
    { datum: "01.01.2026", ausgaben: 23 },
    { datum: "02.01.2026", ausgaben: 12 },
    { datum: "03.01.2026", ausgaben: 5 },
    { datum: "04.01.2026", ausgaben: 7 },
    { datum: "05.01.2026", ausgaben: 9 },
    { datum: "06.01.2026", ausgaben: 3 },
    { datum: "07.01.2026", ausgaben: 15 },
    { datum: "08.01.2026", ausgaben: 18 },
    { datum: "09.01.2026", ausgaben: 10 },
];

const monatlicheAusgaben = (daten) => {
    let summe = 0;

    return daten.map((eintrag) => {
        summe += eintrag.ausgaben;

        return {
            ...eintrag,
            monatlicheAusgaben: summe
        }
    })
};

const gesamtAusgaben = (daten) => {
    return daten.reduce((summe: number, eintrag) => summe + eintrag.ausgaben, 0);
}

const chartConfig = {
    monatlicheAusgaben: {
        label: "Monatliche Ausgaben: ",
        color: "var(--chart-spending)",
    },
} satisfies ChartConfig;

type Props = { title: string }

export default function MonatlicheAusgabenChart( { title }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className={"text-left"}>
                    <h3 className={"text-gray-400"}>{title}</h3>
                    Monatliche Gesamtausgaben
                    <Badge
                        variant="outline"
                        className="text-chart-spending bg-chart-spending/20 border-none ml-2"
                    >
                        <span>-{gesamtAusgaben(taeglicheAusgaben)}€</span>
                    </Badge>
                </CardTitle>
                <CardDescription className={"text-left"}>Januar 2026</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <LineChart
                        accessibilityLayer
                        data={monatlicheAusgaben(taeglicheAusgaben)}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="datum"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={1}
                            //tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Line
                            dataKey="monatlicheAusgaben"
                            type="bump"
                            stroke="var(--color-monatlicheAusgaben)"
                            dot={false}
                            strokeWidth={2}
                            filter="url(#rainbow-line-glow)"
                            className={"z-30"}
                        />
                        <defs>
                            <filter
                                id="rainbow-line-glow"
                                x="-20%"
                                y="-20%"
                                width="140%"
                                height="140%"
                            >
                                <feGaussianBlur stdDeviation="10" result="blur" />
                                <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                        </defs>
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
