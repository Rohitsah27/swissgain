import { SwissGainData } from '@/types';

const STORAGE_KEY = 'swissgain_data';

const defaultData: SwissGainData = {
  cart: [],
  membership: {
    isAffiliate: false,
    memberSince: null,
    totalInvestment: 0
  },
  earnings: {
    affiliateEarnings: 0,
    referralEarnings: 0,
    totalSales: 0,
    totalReferrals: 0,
    monthlyEarnings: 0,
    pendingReferrals: 0
  }
};

export const getStorageData = (): SwissGainData => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      setStorageData(defaultData);
      return defaultData;
    }
    return { ...defaultData, ...JSON.parse(data) };
  } catch {
    setStorageData(defaultData);
    return defaultData;
  }
};

export const setStorageData = (data: SwissGainData): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const updateStorageData = (updater: (data: SwissGainData) => SwissGainData): SwissGainData => {
  const currentData = getStorageData();
  const newData = updater(currentData);
  setStorageData(newData);
  return newData;
};

// Cart operations
export const addToCart = (productId: string, quantity: number = 1) => {
  return updateStorageData(data => {
    const existingItem = data.cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      // Default product for backward compatibility
      data.cart.push({
        id: productId,
        name: 'Swiss Premium Necklace',
        price: 2999,
        quantity,
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800',
        category: 'necklaces'
      });
    }
    return data;
  });
};

export const addProductToCart = (product: any, quantity: number = 1) => {
  return updateStorageData(data => {
    const existingItem = data.cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      data.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image,
        category: product.category
      });
    }
    return data;
  });
};

export const removeFromCart = (productId: string) => {
  return updateStorageData(data => {
    data.cart = data.cart.filter(item => item.id !== productId);
    return data;
  });
};

export const updateCartQuantity = (productId: string, quantity: number) => {
  return updateStorageData(data => {
    const item = data.cart.find(item => item.id === productId);
    if (item) {
      item.quantity = quantity;
    }
    return data;
  });
};

export const clearCart = () => {
  return updateStorageData(data => {
    data.cart = [];
    return data;
  });
};

// Membership operations
export const joinAffiliate = () => {
  return updateStorageData(data => {
    data.membership.isAffiliate = true;
    data.membership.memberSince = new Date().toLocaleDateString();
    data.membership.totalInvestment = 999;
    return data;
  });
};

// Earnings operations
export const addAffiliateSale = () => {
  return updateStorageData(data => {
    data.earnings.totalSales += 1;
    data.earnings.affiliateEarnings += 100;
    data.earnings.monthlyEarnings += 100;
    return data;
  });
};

export const addReferral = () => {
  return updateStorageData(data => {
    data.earnings.totalReferrals += 1;
    data.earnings.referralEarnings += 299.9;
    return data;
  });
};

export const generateReferralLink = () => {
  const userId = 'USER' + Math.random().toString(36).substr(2, 6).toUpperCase();
  const referralLink = `https://swissgain.com/ref/${userId}`;
  
  updateStorageData(data => {
    data.referralLink = referralLink;
    return data;
  });
  
  return referralLink;
};
