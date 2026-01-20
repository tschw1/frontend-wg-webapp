"use client";

import { CartesianGrid, Line, LineChart, XAxis } from "recharts";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import type { ChartConfig } from "@/components/ui/chart";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

const chartData = [
    { datum: "01.01.2026", offeneAufgaben: 13 },
    { datum: "02.01.2026", offeneAufgaben: 12 },
    { datum: "03.01.2026", offeneAufgaben: 11 },
    { datum: "04.01.2026", offeneAufgaben: 9 },
    { datum: "05.01.2026", offeneAufgaben: 9 },
    { datum: "06.01.2026", offeneAufgaben: 10 },
    { datum: "07.01.2026", offeneAufgaben: 8 },
    { datum: "08.01.2026", offeneAufgaben: 7 },
    { datum: "09.01.2026", offeneAufgaben: 9 },
];

const chartConfig = {
    offeneAufgaben: {
        label: "Offene Aufgaben: ",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig;

export default function OffeneAufgabenChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    Offene Aufgaben
                    <Badge
                        variant="outline"
                        className="text-red-600 bg-red-400/10 border-none ml-2"
                    >
                        <span>{chartData[chartData.length - 1].offeneAufgaben}</span>
                    </Badge>
                </CardTitle>
                <CardDescription>Januar 2026</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <LineChart
                        accessibilityLayer
                        data={chartData}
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
                            content={(props) => <ChartTooltipContent hideLabel {...props} />}
                        />
                        <Line
                            dataKey="offeneAufgaben"
                            type="bump"
                            stroke="var(--chart-1)"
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
