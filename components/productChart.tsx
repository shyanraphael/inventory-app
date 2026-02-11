"use client";

import { AreaChart } from "recharts";
import { CartesianGrid, ResponsiveContainer } from "recharts";

interface ChartData {
    week: string;
    products:number;
}

export default function ProductChart({data}:{data:ChartData[]}) {
    return(
        console.log("Chart data:", data), // Log the chart data to verify it's being passed correctly
        <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{top:5, right:30, left:20, bottom:5}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}