import { CustomerDigitalTwin } from '@/types';

export const PRIMARY_DEMO_CUSTOMER: CustomerDigitalTwin = {
  id: 'USR-1048',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
  segment: 'Health-Focused',
  purchaseHistoryCount: 24,
  totalSpend: 42800,
  averageOrderValue: 1780,
  budgetMonthly: 5000,
  currentMonthSpend: 1825,
  purchaseFrequencyDays: 8,
  categoryAffinity: {
    'Groceries': 94,
    'Wellness & Fitness': 88,
    'Gourmet Pantry': 78,
    'Electronics': 62,
    'Smart Home': 45,
    'Fashion': 30,
  },
  priceSensitivity: 'Medium',
  churnProbability: 4.2,
  nextPurchasePredictionDays: 3,
  loyaltyTier: 'Platinum',
  loyaltyPoints: 1450,
  recentSearches: ['healthy breakfast under ₹500', 'organic groceries family of 4', 'A2 cow ghee', 'chia seeds', 'Arabica coffee'],
  cartActivityScore: 92,
  viewedProductIds: ['p-groc-1', 'p-groc-2', 'p-groc-5', 'p-groc-8', 'p-well-1', 'p-gour-1']
};

export function generateMockCustomers(): CustomerDigitalTwin[] {
  const names = [
    'Aarav Sharma', 'Priya Patel', 'Rohan Gupta', 'Ananya Iyer', 'Vikram Mehta',
    'Sneha Reddy', 'Aditya Verma', 'Neha Joshi', 'Kabir Sen', 'Diya Mukherjee',
    'Rishi Kapoor', 'Tanvi Deshmukh', 'Arjun Nair', 'Kavya Rao', 'Siddharth Bose',
    'Ishita Malhotra', 'Karan Singhania', 'Pooja Agarwal', 'Rahul Choudhury', 'Meera Bhatt'
  ];

  const segments: CustomerDigitalTwin['segment'][] = [
    'Budget Shopper', 'Premium Buyer', 'Deal Hunter', 'Health-Focused', 'Loyal Customer', 'Churn-Risk'
  ];

  const tiers: CustomerDigitalTwin['loyaltyTier'][] = ['Silver', 'Gold', 'Platinum', 'Diamond'];

  const customers: CustomerDigitalTwin[] = [PRIMARY_DEMO_CUSTOMER];

  for (let i = 1; i <= 100; i++) {
    const name = `${names[i % names.length]} ${i > 20 ? `(#${i})` : ''}`;
    const segment = segments[i % segments.length];
    const tier = tiers[i % tiers.length];
    const budget = segment === 'Premium Buyer' ? 12000 : segment === 'Budget Shopper' ? 3000 : 6000;
    const aov = segment === 'Premium Buyer' ? 3200 : segment === 'Budget Shopper' ? 750 : 1600;

    customers.push({
      id: `USR-${1000 + i}`,
      name,
      email: `${name.toLowerCase().replace(/[^a-z]/g, '')}@example.com`,
      avatar: `https://images.unsplash.com/photo-${1530000000000 + (i * 1234567) % 90000000}?w=200&auto=format&fit=crop&q=80`,
      segment,
      purchaseHistoryCount: 5 + (i * 3) % 40,
      totalSpend: Math.round(budget * (2 + (i % 6))),
      averageOrderValue: aov,
      budgetMonthly: budget,
      currentMonthSpend: Math.round(budget * (0.2 + (i % 5) * 0.15)),
      purchaseFrequencyDays: 4 + (i % 20),
      categoryAffinity: {
        'Groceries': 40 + (i * 7) % 55,
        'Electronics': 20 + (i * 11) % 75,
        'Smart Home': 15 + (i * 13) % 70,
        'Wellness & Fitness': 30 + (i * 9) % 65,
        'Gourmet Pantry': 25 + (i * 8) % 70,
        'Fashion': 20 + (i * 14) % 70,
      },
      priceSensitivity: segment === 'Budget Shopper' || segment === 'Deal Hunter' ? 'High' : segment === 'Premium Buyer' ? 'Low' : 'Medium',
      churnProbability: segment === 'Churn-Risk' ? 68 + (i % 25) : 3 + (i % 15),
      nextPurchasePredictionDays: 1 + (i % 14),
      loyaltyTier: tier,
      loyaltyPoints: 100 + (i * 45),
      recentSearches: ['monthly groceries', 'discount coffee', 'almond butter', 'fitness band'],
      cartActivityScore: 50 + (i % 48),
      viewedProductIds: ['p-groc-1', 'p-groc-4', 'p-elec-2', 'p-well-1']
    });
  }

  return customers;
}

export const ALL_CUSTOMERS: CustomerDigitalTwin[] = generateMockCustomers();
