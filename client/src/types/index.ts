export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Membership {
  isAffiliate: boolean;
  memberSince: string | null;
  totalInvestment: number;
}

export interface Earnings {
  affiliateEarnings: number;
  referralEarnings: number;
  totalSales: number;
  totalReferrals: number;
  monthlyEarnings: number;
  pendingReferrals: number;
}

export interface SwissGainData {
  cart: CartItem[];
  membership: Membership;
  earnings: Earnings;
  referralLink?: string;
}

export interface CheckoutForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}
