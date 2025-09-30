"use client"

import { TrendingUp } from "lucide-react"
import {
    Bar,
    BarChart,
    CartesianGrid,
    XAxis,
    LabelList, // 👈 Import LabelList
} from "recharts"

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
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "A stacked bar chart with a legend"

const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
]

const chartConfig = {
    desktop: {
        label: "Desktop",
        color: "var(--chart-1)",
    },
    mobile: {
        label: "Mobile",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig

export function ChartBarStacked() {
    return (
        <div>
            <h1 className="text-lg font-medium mb-6">Stacked Bar Chart</h1>
            <ChartContainer config={chartConfig}>
                <BarChart accessibilityLayer data={chartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    <ChartLegend content={<ChartLegendContent />} />

                    {/* Desktop Bar with Label */}
                    <Bar
                        dataKey="desktop"
                        stackId="a"
                        fill="var(--color-desktop)"
                        radius={[0, 0, 4, 4]}
                    >
                        <LabelList
                            dataKey="desktop"
                            position="inside"
                            fill="#fff"
                            fontSize={12}
                            fontWeight="bold"
                        />
                    </Bar>

                    {/* Mobile Bar with Label */}
                    <Bar
                        dataKey="mobile"
                        stackId="a"
                        fill="var(--color-mobile)"
                        radius={[4, 4, 0, 0]}
                    >
                        <LabelList
                            dataKey="mobile"
                            position="inside"
                            fill="#fff"
                            fontSize={12}
                            fontWeight="bold"
                        />
                    </Bar>
                </BarChart>
            </ChartContainer>
        </div>
    )
}