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
import { TrendingUp } from "lucide-react";

const chartData = [
    { datum: 1, offeneAufgaben: 13 },
    { datum: 2, offeneAufgaben: 12 },
    { datum: 3, offeneAufgaben: 11 },
    { datum: 4, offeneAufgaben: 9 },
    { datum: 5, offeneAufgaben: 9 },
    { datum: 6, offeneAufgaben: 10 },
    { datum: 7, offeneAufgaben: 8 },
    { datum: 8, offeneAufgaben: 7 },
    { datum: 9, offeneAufgaben: 9 },
];

const chartConfig = {
    offeneAufgaben: {
        label: "Offene Aufgaben:",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig;

export function OffeneAufgabenGlowingChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    Offene Aufgaben
                    <Badge
                        variant="outline"
                        className="text-green-500 bg-green-500/10 border-none ml-2"
                    >
                        <TrendingUp className="h-4 w-4" />
                        <span>5.2%</span>
                    </Badge>
                </CardTitle>
                <CardDescription>January - June 2024</CardDescription>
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
                            dataKey="day"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Line
                            dataKey="Offene Aufgaben"
                            type="bump"
                            stroke="var(--chart-2)"
                            dot={false}
                            strokeWidth={2}
                            filter="url(#rainbow-line-glow)"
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
