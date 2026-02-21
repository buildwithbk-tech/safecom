
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
    Bar,
    BarChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    PieChart,
    Pie,
    Cell
} from "recharts";
import { customers, products } from "@/lib/data";

// Aggregate data for charts
const accountTypesData = products.map(product => {
    const count = customers.reduce((sum, cust) => {
        return sum + cust.accounts.filter(acc => acc.productName === product.name).length;
    }, 0);
    return { name: product.name, value: count };
}).filter(d => d.value > 0);

// Mock monthly data (since we don't have historical data in the mock generator, we simulate a distribution based on the static data)
// In a real app, this would query backend history.
const acquisitionData = [
    { name: "Jan", accounts: 12, loans: 5 },
    { name: "Feb", accounts: 19, loans: 8 },
    { name: "Mar", accounts: 15, loans: 12 },
    { name: "Apr", accounts: 22, loans: 9 },
    { name: "May", accounts: 28, loans: 15 },
    { name: "Jun", accounts: customers.filter(c => new Date(c.joinDate) > new Date('2025-01-01')).length, loans: 18 }, // Use some "real" count for last month
];

const COLORS = ['#0f172a', '#0d9488', '#f59e0b', '#64748b', '#ef4444'];

export function DashboardCharts() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
                <CardHeader>
                    <CardTitle>Customer Acquisition</CardTitle>
                    <CardDescription>New accounts vs loans over time</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={acquisitionData}>
                            <XAxis
                                dataKey="name"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value}`}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Bar dataKey="accounts" name="New Accounts" fill="#0f172a" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="loans" name="Loan Applications" fill="#0d9488" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card className="col-span-3">
                <CardHeader>
                    <CardTitle>Account Distribution</CardTitle>
                    <CardDescription>Accounts by tier</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                        <PieChart>
                            <Pie
                                data={accountTypesData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {accountTypesData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}
