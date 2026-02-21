"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, AlertCircle } from "lucide-react";

import { complaints } from "@/lib/data";
// Sort complaints by priority and status
const sortedComplaints = [...complaints].sort((a, b) => {
    if (a.priority === 'High' && b.priority !== 'High') return -1;
    if (a.priority !== 'High' && b.priority === 'High') return 1;
    return new Date(b.dateLogged).getTime() - new Date(a.dateLogged).getTime();
});

export default function ComplaintsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Complaint Management</h1>
                    <p className="text-muted-foreground">Manage and track customer grievances.</p>
                </div>
                <Button>Log New Complaint</Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search complaints..."
                        className="pl-9"
                    />
                </div>
                <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Filter
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Complaints</CardTitle>
                    <CardDescription>List of all customer complaints requiring attention.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {sortedComplaints.map((complaint) => (
                            <div key={complaint.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                <div className="flex items-start gap-4">
                                    <div className={`mt-1 p-2 rounded-full ${complaint.priority === 'High' ? 'bg-red-100 text-red-600' :
                                            complaint.priority === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                                        }`}>
                                        <AlertCircle className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-medium">{complaint.type}</p>
                                            <Badge variant="outline">{complaint.id}</Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground">Customer: <span className="font-medium text-foreground">{complaint.customerName}</span></p>
                                        <p className="text-xs text-muted-foreground mt-1">Logged on {complaint.dateLogged}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Badge variant={
                                        complaint.status === 'Open' ? 'destructive' :
                                            complaint.status === 'Escalated' ? 'destructive' :
                                                complaint.status === 'Overdue' ? 'destructive' :
                                                    complaint.status === 'In Progress' ? 'warning' : 'success'
                                    }>
                                        {complaint.status.toUpperCase()}
                                    </Badge>
                                    <Button variant="ghost" size="sm">View Details</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
