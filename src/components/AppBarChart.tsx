'use client'

import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"
import {
    Bar,
    BarChart,
    CartesianGrid,
    XAxis,
    YAxis,
    LabelList, // 👈 Import LabelList
} from "recharts"

const chartConfig = {
    desktop: {
        label: "Desktop",
        color: "#2563eb",
    },
    mobile: {
        label: "Mobile",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig

const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
]

const AppBarChart = () => {
    return (
        <div>
            <h1 className="text-lg font-medium mb-6">Combined Bar Chart</h1>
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
                    <YAxis
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />

                    {/* Desktop Bar with Label */}
                    <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4}>
                        <LabelList
                            dataKey="desktop"
                            position="top"
                            offset={2}
                            className="fill-foreground text-xs font-bold"
                            formatter={(value: number) => `${value}`} // Optional: format as needed
                        />
                    </Bar>

                    {/* Mobile Bar with Label */}
                    <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4}>
                        <LabelList
                            dataKey="mobile"
                            position="top"
                            offset={2}
                            className="fill-foreground text-xs font-bold"
                            formatter={(value: number) => `${value}`}
                        />
                    </Bar>
                </BarChart>
            </ChartContainer>
        </div>
    )
}

export default AppBarChart