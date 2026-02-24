"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    TrendingUp,
    Users,
    Scissors,
    DollarSign,
    Calendar as CalendarIcon,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from "recharts";

const stats = [
    {
        title: "Today's Revenue",
        value: "$1,280.00",
        change: "+12.5%",
        trend: "up",
        icon: DollarSign,
        color: "text-emerald-500",
    },
    {
        title: "Active Bookings",
        value: "24",
        change: "+4",
        trend: "up",
        icon: CalendarIcon,
        color: "text-blue-500",
    },
    {
        title: "New Customers",
        value: "12",
        change: "-2",
        trend: "down",
        icon: Users,
        color: "text-indigo-500",
    },
    {
        title: "Completed Services",
        value: "48",
        change: "+8",
        trend: "up",
        icon: Scissors,
        color: "text-amber-500",
    },
];

const revenueData = [
    { name: "Mon", revenue: 4000 },
    { name: "Tue", revenue: 3000 },
    { name: "Wed", revenue: 2000 },
    { name: "Thu", revenue: 2780 },
    { name: "Fri", revenue: 1890 },
    { name: "Sat", revenue: 2390 },
    { name: "Sun", revenue: 3490 },
];

const popularServices = [
    { name: "Haircut", count: 120 },
    { name: "Creambath", count: 80 },
    { name: "Facial", count: 65 },
    { name: "Shaving", count: 45 },
    { name: "Coloring", count: 30 },
];

const COLORS = ["#6366f1", "#8b5cf6", "#a855f7", "#d946ef", "#ec4899"];

export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
                <p className="text-gray-400">Track your business performance and manage bookings.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.title} className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-gray-400">{stat.title}</CardTitle>
                            <stat.icon className={stat.color + " w-4 h-4"} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs mt-1 flex items-center gap-1">
                                {stat.trend === "up" ? (
                                    <>
                                        <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                                        <span className="text-emerald-500 font-medium">{stat.change}</span>
                                    </>
                                ) : (
                                    <>
                                        <ArrowDownRight className="w-3 h-3 text-rose-500" />
                                        <span className="text-rose-500 font-medium">{stat.change}</span>
                                    </>
                                )}
                                <span className="text-gray-500">from last month</span>
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <Card className="lg:col-span-2 bg-white/5 border-white/10 text-white backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Revenue Analytics</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `$${value}`}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #ffffff10", borderRadius: "8px" }}
                                    itemStyle={{ color: "#fff" }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#6366f1"
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Popular Services */}
                <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Top Services</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={popularServices} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} vertical={false} />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    width={80}
                                />
                                <Tooltip
                                    cursor={{ fill: '#ffffff05' }}
                                    contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #ffffff10", borderRadius: "8px" }}
                                />
                                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                                    {popularServices.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Transactions placeholder */}
            <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Recent Activity</CardTitle>
                    <Button variant="outline" className="text-xs bg-white/5 border-white/10 hover:bg-white/10">View All</Button>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold">
                                        JS
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">John Smith</div>
                                        <div className="text-xs text-gray-500">Premium Haircut & Styling</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-sm text-emerald-500">+$45.00</div>
                                    <div className="text-xs text-gray-500">2 hours ago</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
