import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DoughnutChart } from "@/components/DoughnutChart";
import { LineChart } from "@/components/LineChart";
import { BarChart } from "@/components/BarChart";

export default function ChartsPage() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Charts</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <Card className="bg-white dark:bg-[#151517] border border-zinc-200 dark:border-zinc-800">
          <CardHeader>
            <CardTitle>Doughnut</CardTitle>
          </CardHeader>
          <CardContent>
            <DoughnutChart />
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-[#151517] border border-zinc-200 dark:border-zinc-800">
          <CardHeader>
            <CardTitle>Line</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart />
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-[#151517] border border-zinc-200 dark:border-zinc-800">
          <CardHeader>
            <CardTitle>Bar</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart />
          </CardContent>
        </Card>

      </div>
    </div>
  );
}