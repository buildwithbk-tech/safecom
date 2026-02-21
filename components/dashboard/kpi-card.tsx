import { ArrowDownRight, ArrowUpRight, LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
    title: string;
    value: string;
    change: string;
    trend: "up" | "down" | "neutral";
    icon: LucideIcon;
    description?: string;
}

export function KpiCard({ title, value, change, trend, icon: Icon, description }: KpiCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    {title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground flex items-center mt-1">
                    {trend === "up" ? (
                        <ArrowUpRight className="mr-1 h-4 w-4 text-emerald-500" />
                    ) : trend === "down" ? (
                        <ArrowDownRight className="mr-1 h-4 w-4 text-rose-500" />
                    ) : null}
                    <span
                        className={cn(
                            "font-medium",
                            trend === "up" ? "text-emerald-500" : trend === "down" ? "text-rose-500" : "text-muted-foreground"
                        )}
                    >
                        {change}
                    </span>
                    <span className="ml-1 text-muted-foreground">
                        {description || "from last month"}
                    </span>
                </p>
            </CardContent>
        </Card>
    );
}
