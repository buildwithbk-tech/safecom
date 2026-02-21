"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Calendar, CreditCard, Clock, MessageSquare, AlertCircle } from "lucide-react";
import { customers, complaints, leads } from "@/lib/data";

export default function Customer360Page() {
    // Simulate viewing the first customer for demo purposes
    // In a real app, this would be a dynamic route [id]
    const customer = customers[0];
    const customerComplaints = complaints.filter(c => c.customerId === customer.id);
    const customerLeads = leads.filter(l => l.customerId === customer.id);

    const totalBalance = customer.accounts.reduce((sum, acc) => acc.type === 'Savings' || acc.type === 'Checking' ? sum + acc.balance : sum, 0);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Customer 360</h1>
                    <p className="text-muted-foreground">Comprehensive view of customer relationship.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Edit Profile</Button>
                    <Button>Create New Service Request</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Customer Profile Card */}
                <Card className="md:col-span-4 h-fit">
                    <CardHeader className="flex flex-col items-center text-center">
                        <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary border-4 border-background shadow-sm mb-4">
                            {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <CardTitle className="text-xl">{customer.name}</CardTitle>
                        <CardDescription>{customer.type} Account Holder</CardDescription>
                        <Badge variant="success" className="mt-2">Active</Badge>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{customer.address}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Phone className="h-4 w-4" />
                                <span>{customer.phone}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Mail className="h-4 w-4" />
                                <span>{customer.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>Customer since {customer.joinDate}</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-muted-foreground">Risk Score</span>
                                <span className={`font-medium ${customer.riskScore === 'High' ? 'text-rose-600' : 'text-foreground'}`}>{customer.riskScore}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">NPS Score</span>
                                <span className={`font-medium ${customer.npsScore >= 9 ? 'text-emerald-600' : customer.npsScore <= 6 ? 'text-rose-600' : 'text-amber-600'}`}>{customer.npsScore}/10</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Tabs Section */}
                <div className="md:col-span-8">
                    <Tabs defaultValue="accounts">
                        <TabsList className="mb-4">
                            <TabsTrigger value="accounts">Accounts</TabsTrigger>
                            <TabsTrigger value="activity">Activity</TabsTrigger>
                            <TabsTrigger value="complaints">Complaints</TabsTrigger>
                            <TabsTrigger value="leads">Leads</TabsTrigger>
                        </TabsList>

                        <TabsContent value="accounts">
                            <div className="grid gap-4">
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between py-4">
                                        <div>
                                            <CardTitle className="text-base text-muted-foreground">Total Balance</CardTitle>
                                            <div className="text-2xl font-bold mt-1">${totalBalance.toLocaleString('en-US')}</div>
                                        </div>
                                        <CreditCard className="h-8 w-8 text-primary/20" />
                                    </CardHeader>
                                </Card>
                                <div className="space-y-3">
                                    {customer.accounts.map((account) => (
                                        <div key={account.id} className="flex items-center justify-between p-4 bg-card border rounded-lg hover:bg-muted/50 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-2 rounded-lg ${account.type === 'Loan' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                                                    <CreditCard className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="font-medium">{account.productName}</p>
                                                    <p className="text-xs text-muted-foreground">{account.accountNumber}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold">${account.balance.toLocaleString('en-US')}</p>
                                                <p className={`text-xs ${account.type === 'Loan' ? 'text-muted-foreground' : 'text-emerald-600'}`}>{account.type === 'Loan' ? 'Outstanding' : 'Available'}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="activity">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Recent Activity</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
                                                <div className="mt-1">
                                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium">Transaction #{1000 + i}</p>
                                                    <p className="text-xs text-muted-foreground">Payment to Vendor</p>
                                                </div>
                                                <div className="text-sm font-medium">-$120.00</div>
                                            </div>
                                        ))}
                                        <p className="text-sm text-muted-foreground italic">Mock activity log.</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="complaints">
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between">
                                    <CardTitle>Active Complaints</CardTitle>
                                    <Button size="sm" variant="outline">New Ticket</Button>
                                </CardHeader>
                                <CardContent>
                                    {customerComplaints.length > 0 ? customerComplaints.map(complaint => (
                                        <div key={complaint.id} className="flex items-start gap-4 p-4 rounded-lg bg-muted/20 border mb-2 last:mb-0">
                                            <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                                            <div>
                                                <p className="font-medium">{complaint.type}</p>
                                                <p className="text-sm text-muted-foreground mt-1">
                                                    {complaint.description}
                                                </p>
                                                <div className="flex gap-2 mt-2">
                                                    <Badge variant="outline">{complaint.status}</Badge>
                                                    <span className="text-xs text-muted-foreground flex items-center">Logged: {complaint.dateLogged}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="text-center py-8 text-muted-foreground">No active complaints found.</div>
                                    )}
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="leads">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Opportunities</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    {customerLeads.length > 0 ? customerLeads.map(lead => (
                                        <div key={lead.id} className="flex items-center justify-between p-4 border rounded-lg mb-2 last:mb-0">
                                            <div>
                                                <p className="font-medium">{lead.productName}</p>
                                                <p className="text-sm text-muted-foreground">Stage: {lead.stage}</p>
                                            </div>
                                            <Badge variant="secondary">{lead.probability} Probability</Badge>
                                        </div>
                                    )) : (
                                        <div className="text-center py-8 text-muted-foreground">No active leads found.</div>
                                    )}
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
