export interface Branch {
    id: string;
    name: string;
    location: string;
}

export interface Officer {
    id: string;
    name: string;
    branchId: string;
    role: 'Manager' | 'Relationship Officer';
}

export interface Product {
    id: string;
    name: string;
    type: 'Loan' | 'Deposit';
    interestRate: number;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    branchId: string;
    officerId: string;
    type: 'Regular' | 'High Value' | 'NPA';
    joinDate: string;
    accounts: Account[];
    riskScore: 'Low' | 'Medium' | 'High';
    npsScore: number;
}

export interface Account {
    id: string;
    type: 'Savings' | 'Checking' | 'Loan';
    productName: string;
    balance: number;
    status: 'Active' | 'Dormant' | 'Closed';
    accountNumber: string;
}

export interface Complaint {
    id: string;
    customerId: string;
    customerName: string; // Denormalized for ease
    type: string;
    description: string;
    status: 'Open' | 'In Progress' | 'Escalated' | 'Closed' | 'Overdue';
    priority: 'High' | 'Medium' | 'Low';
    dateLogged: string;
    dueDate: string;
}

export interface Lead {
    id: string;
    customerId?: string; // Existing customer
    name: string; // Prospect name
    productName: string;
    amount: number;
    stage: 'New' | 'Contacted' | 'Document Pending' | 'Sanctioned' | 'Disbursed';
    probability: 'High' | 'Medium' | 'Low';
    createdAt: string;
}
