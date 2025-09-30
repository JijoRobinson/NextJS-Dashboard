"use client"

import { TrendingUp } from "lucide-react"
import { Pie, PieChart } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent, // 👈 Import legend components
} from "@/components/ui/chart"

export const description = "A donut chart with labels and legend"

const chartData = [
    { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
    { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
    { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
    { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
    { browser: "other", visitors: 90, fill: "var(--color-other)" },
]

const chartConfig = {
    visitors: {
        label: "Visitors",
    },
    chrome: {
        label: "Chrome",
        color: "var(--chart-1)",
    },
    safari: {
        label: "Safari",
        color: "var(--chart-2)",
    },
    firefox: {
        label: "Firefox",
        color: "var(--chart-3)",
    },
    edge: {
        label: "Edge",
        color: "var(--chart-4)",
    },
    other: {
        label: "Other",
        color: "var(--chart-5)",
    },
} satisfies ChartConfig

// Calculate total for percentage
const totalVisitors = chartData.reduce((acc, curr) => acc + curr.visitors, 0)

export function ChartPieDonut() {
    return (
        <div>
            <h1 className="text-lg font-medium mb-6">Donut Chart</h1>
            <ChartContainer
                config={chartConfig}
                className=""
            >
                <PieChart>
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent hideLabel nameKey="browser" />}
                    />

                    {/* 👇 Donut with Labels */}
                    <Pie
                        data={chartData}
                        dataKey="visitors"
                        nameKey="browser"
                        innerRadius={60}
                        outerRadius={80} // Optional: control thickness
                        paddingAngle={2} // Optional: small gap between slices
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`} // 👈 Label showing Name + %
                        labelLine={true} // Hide/Show leader lines for cleaner look
                    />

                    {/* 👇 Legend Below */}
                    <ChartLegend
                        content={<ChartLegendContent nameKey="browser" />}
                        className="mt-4"
                    />
                </PieChart>
            </ChartContainer>
        </div>

    )
}