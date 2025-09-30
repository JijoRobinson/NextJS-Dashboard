"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis, LabelList } from "recharts"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent,
} from "@/components/ui/chart"

const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
]

const chartConfig = {
    desktop: { label: "Desktop", color: "var(--chart-1)" },
    mobile: { label: "Mobile", color: "var(--chart-2)" },
}

export function ChartLineMultiple() {
    return (
        <div>
            <h1 className="text-lg font-medium mb-6">Multi Line Chart</h1>
            <ChartContainer config={chartConfig}>
                <LineChart
                    data={chartData}
                    margin={{ left: 12, right: 12, top: 20, bottom: 20 }}
                >
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        tickFormatter={(v) => v.slice(0, 3)}
                    />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} />

                    {/* ✅ Tooltip & Legend using shadcn components */}
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="line" />}
                    />
                    <ChartLegend content={<ChartLegendContent />} />

                    {/* Lines with dots and value labels */}
                    <Line
                        dataKey="desktop"
                        type="monotone"
                        stroke="var(--color-desktop)"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                    >
                        <LabelList dataKey="desktop" position="top" />
                    </Line>

                    <Line
                        dataKey="mobile"
                        type="monotone"
                        stroke="var(--color-mobile)"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                    >
                        <LabelList dataKey="mobile" position="top" />
                    </Line>
                </LineChart>
            </ChartContainer>
        </div>

    )
}
