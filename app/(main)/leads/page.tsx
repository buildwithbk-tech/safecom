"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Phone, Mail, DollarSign } from "lucide-react";

import { leads } from "@/lib/data";

export default function LeadsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Lead Management</h1>
                    <p className="text-muted-foreground">Track and convert sales opportunities.</p>
                </div>
                <Button>Add New Lead</Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {leads.map((lead) => (
                    <Card key={lead.id} className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <Badge variant="outline">{lead.productName}</Badge>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4">
                                <h3 className="font-bold text-lg">{lead.name}</h3>
                                <div className="flex items-center text-emerald-600 font-medium mt-1">
                                    <DollarSign className="h-4 w-4 mr-1" />
                                    {lead.amount.toLocaleString('en-US')}
                                </div>
                            </div>

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Stage</span>
                                    <Badge variant={lead.stage === 'New' ? 'secondary' : 'default'}>{lead.stage}</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Probability</span>
                                    <span className={`font-medium ${lead.probability === 'High' ? 'text-emerald-600' :
                                        lead.probability === 'Medium' ? 'text-amber-600' : 'text-rose-600'
                                        }`}>{lead.probability}</span>
                                </div>
                            </div>

                            <div className="flex gap-2 mt-6">
                                <Button variant="outline" size="sm" className="flex-1">
                                    <Phone className="h-4 w-4 mr-2" />
                                    Call
                                </Button>
                                <Button variant="outline" size="sm" className="flex-1">
                                    <Mail className="h-4 w-4 mr-2" />
                                    Email
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
