import AppBarChart from "@/components/AppBarChart";
import { ChartBarLabel } from "@/components/AppBarChartLabel";
import { ChartPieDonut } from "@/components/AppDonutChart";
import { ChartLineLabel } from "@/components/AppLineChart";
import { ChartLineMultiple } from "@/components/AppLineChartMultiple";
import { ChartPieLabel } from "@/components/AppPieChart";
import { ChartBarStacked } from "@/components/AppStackedBarChart";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    // <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-2 gap-4">
    //   <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2"><AppBarChart/></div>
    //   <div className="bg-primary-foreground p-4 rounded-lg "><AppBarChart/></div>
    //   <div className="bg-primary-foreground p-4 rounded-lg "><ChartLineLabel/></div>
    //   <div className="bg-primary-foreground p-4 rounded-lg "><ChartLineMultiple/></div>
    //   <div className="bg-primary-foreground p-4 rounded-lg "><ChartBarLabel/></div>
    //   <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2"><ChartBarStacked/></div>
    //   <div className="bg-primary-foreground p-4 rounded-lg ">Test</div>
    // </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg"><AppBarChart /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><ChartLineLabel /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><ChartLineMultiple /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><ChartBarLabel /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><ChartBarStacked /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><ChartPieLabel /></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><ChartPieDonut /></div>


    </div>
  );
}
