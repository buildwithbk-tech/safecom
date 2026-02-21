import { Branch, Officer, Product, Customer, Complaint, Lead } from './types';

export const branches: Branch[] = [
    { id: 'B001', name: 'Downtown Main', location: 'New York, NY' },
    { id: 'B002', name: 'Westside Branch', location: 'Los Angeles, CA' },
    { id: 'B003', name: 'Suburban Center', location: 'Chicago, IL' },
];

export const officers: Officer[] = [
    { id: 'OFF001', name: 'Sarah Jenkins', branchId: 'B001', role: 'Manager' },
    { id: 'OFF002', name: 'Mike Ross', branchId: 'B001', role: 'Relationship Officer' },
    { id: 'OFF003', name: 'Harvey Specter', branchId: 'B002', role: 'Manager' },
    { id: 'OFF004', name: 'Donna Paulsen', branchId: 'B002', role: 'Relationship Officer' },
    { id: 'OFF005', name: 'Louis Litt', branchId: 'B003', role: 'Manager' },
    { id: 'OFF006', name: 'Rachel Zane', branchId: 'B003', role: 'Relationship Officer' },
];

export const products: Product[] = [
    { id: 'P001', name: 'Home Loan', type: 'Loan', interestRate: 3.5 },
    { id: 'P002', name: 'Auto Loan', type: 'Loan', interestRate: 5.0 },
    { id: 'P003', name: 'Personal Loan', type: 'Loan', interestRate: 8.5 },
    { id: 'P004', name: 'Premium Savings', type: 'Deposit', interestRate: 1.5 },
    { id: 'P005', name: 'Fixed Deposit', type: 'Deposit', interestRate: 2.5 },
];

// Deterministic Random Generator
let seed = 12345;
const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
};

// Fixed base date for consistent date generation
const BASE_DATE = new Date('2025-01-01').getTime();

// Helper to generate customers
const generateCustomers = (): Customer[] => {
    const customers: Customer[] = [];
    const types: Customer['type'][] = ['Regular', 'High Value', 'NPA'];
    const risks: Customer['riskScore'][] = ['Low', 'Medium', 'High'];

    for (let i = 1; i <= 30; i++) {
        const isHighValue = i % 5 === 0;
        const isNPA = i % 15 === 0;
        const type = isNPA ? 'NPA' : isHighValue ? 'High Value' : 'Regular';
        const officer = officers[i % officers.length];

        customers.push({
            id: `CUST${1000 + i}`,
            name: `Customer ${i} ${['Smith', 'Johnson', 'Williams', 'Jones', 'Brown'][i % 5]}`,
            email: `customer${i}@example.com`,
            phone: `555-01${i.toString().padStart(2, '0')}`,
            address: `${i * 10} Main St, ${officer.branchId === 'B001' ? 'NY' : officer.branchId === 'B002' ? 'LA' : 'IL'}`,
            branchId: officer.branchId,
            officerId: officer.id,
            type,
            joinDate: new Date(BASE_DATE - Math.floor(random() * 10000000000)).toISOString().split('T')[0], // Random past date
            riskScore: isNPA ? 'High' : (isHighValue ? 'Low' : risks[i % 3]),
            npsScore: Math.floor(random() * 10) + 1,
            accounts: [
                {
                    id: `ACC${2000 + i}`,
                    type: 'Savings',
                    productName: 'Premium Savings',
                    balance: Math.floor(random() * 50000) + 1000,
                    status: 'Active',
                    accountNumber: `SA-${10000 + i}`
                },
                ...(i % 2 === 0 ? [{
                    id: `ACC${3000 + i}`,
                    type: 'Loan' as const,
                    productName: 'Home Loan',
                    balance: Math.floor(random() * 200000) + 50000,
                    status: 'Active' as const,
                    accountNumber: `LN-${20000 + i}`
                }] : [])
            ]
        });
    }
    return customers;
};

export const customers = generateCustomers();

// Helper to generate complaints
const generateComplaints = (): Complaint[] => {
    const complaints: Complaint[] = [];
    const statuses: Complaint['status'][] = ['Open', 'In Progress', 'Escalated', 'Closed', 'Overdue'];
    const priorities: Complaint['priority'][] = ['High', 'Medium', 'Low'];
    const types = ['Transaction Dispute', 'Account Access', 'Fee Reversal', 'Card Replacement', 'Service Quality'];

    for (let i = 1; i <= 80; i++) {
        const customer = customers[i % customers.length];
        // status distribution: mostly closed, some open/progress, few overdue/escalated
        let status: Complaint['status'] = 'Closed';
        if (i % 20 === 0) status = 'Overdue'; // At least 4-5 overdue
        else if (i % 15 === 0) status = 'Escalated';
        else if (i % 5 === 0) status = 'Open';
        else if (i % 7 === 0) status = 'In Progress';

        // Ensure at least 5 overdue
        if (i > 75) status = 'Overdue';

        complaints.push({
            id: `CMP${5000 + i}`,
            customerId: customer.id,
            customerName: customer.name,
            type: types[i % types.length],
            description: `Issue regarding ${types[i % types.length]} for transaction #${i * 123}`,
            status,
            priority: priorities[i % 3],
            dateLogged: new Date(BASE_DATE - Math.floor(random() * 5000000000)).toISOString().split('T')[0],
            dueDate: new Date(BASE_DATE + Math.floor(random() * 1000000000)).toISOString().split('T')[0],
        });
    }
    return complaints;
};

export const complaints = generateComplaints();

// Helper to generate leads
const generateLeads = (): Lead[] => {
    const leads: Lead[] = [];
    const stages: Lead['stage'][] = ['New', 'Contacted', 'Document Pending', 'Sanctioned', 'Disbursed'];
    const probabilities: Lead['probability'][] = ['High', 'Medium', 'Low'];
    const productsList = products.filter(p => p.type === 'Loan');

    for (let i = 1; i <= 25; i++) {
        const customer = i % 3 === 0 ? customers[i % customers.length] : undefined; // Some existing, some new
        const product = productsList[i % productsList.length];

        leads.push({
            id: `LEAD${8000 + i}`,
            customerId: customer?.id,
            name: customer ? customer.name : `Prospect ${i} User`,
            productName: product.name,
            amount: Math.floor(random() * 100000) + 5000,
            stage: stages[i % stages.length],
            probability: probabilities[i % 3],
            createdAt: new Date(BASE_DATE - Math.floor(random() * 2000000000)).toISOString().split('T')[0],
        });
    }
    return leads;
}

export const leads = generateLeads();
