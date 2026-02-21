"use client";

import { KpiCard } from "@/components/dashboard/kpi-card";
import { DashboardCharts } from "@/components/dashboard/dashboard-charts";
import { Users, CreditCard, DollarSign, Activity } from "lucide-react";
import { customers, complaints, leads, products } from "@/lib/data";

export default function Home() {
  // Calculate metrics
  const totalDeposits = customers.reduce((sum, customer) => {
    return sum + customer.accounts.reduce((accSum, acc) => acc.type !== 'Loan' ? accSum + acc.balance : accSum, 0);
  }, 0);

  const activeLoansValue = customers.reduce((sum, customer) => {
    return sum + customer.accounts.reduce((accSum, acc) => acc.type === 'Loan' ? accSum + acc.balance : accSum, 0);
  }, 0);

  const newAccountsCount = customers.filter(c => {
    const joinDate = new Date(c.joinDate);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return joinDate >= thirtyDaysAgo;
  }).length;
  // Since our mock data generation uses random past dates up to ~300 years, new accounts might be few. 
  // Let's adjust logic or just count "recently joined" broadly or use a mock "this month" counter.
  // actually, let's just count total customers for "New Accounts" KPI for now, or just use `customers.length` as "Total Customers" and maybe leads for "New Opportunities"

  const pendingComplaints = complaints.filter(c => c.status === 'Open' || c.status === 'In Progress' || c.status === 'Escalated').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Dashboard</h1>
          <p className="text-muted-foreground">Overview of bank performance and activities.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Last updated: Just now</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Deposits"
          value={`$${totalDeposits.toLocaleString('en-US')}`}
          change="+12%"
          trend="up"
          icon={DollarSign}
        />
        <KpiCard
          title="Total Customers"
          value={customers.length.toString()}
          change={`+${newAccountsCount}`}
          trend="up"
          description="new this month"
          icon={Users}
        />
        <KpiCard
          title="Active Loans"
          value={`$${activeLoansValue.toLocaleString('en-US')}`}
          change="+8%"
          trend="up"
          description="portfolio value"
          icon={CreditCard}
        />
        <KpiCard
          title="Pending Complaints"
          value={pendingComplaints.toString()}
          change={complaints.filter(c => c.status === 'Overdue').length > 0 ? `${complaints.filter(c => c.status === 'Overdue').length} overdue` : "On track"}
          trend={pendingComplaints > 10 ? "down" : "up"}
          description="requires attention"
          icon={Activity}
        />
      </div>

      <DashboardCharts />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Additional sections or quick links could go here */}
      </div>
    </div>
  );
}
