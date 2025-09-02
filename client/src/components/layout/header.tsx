// import { useState } from 'react';
// import { Link, useLocation } from 'wouter';
// import { Button } from '@/components/ui/button';
// import { ShoppingCart, Menu, X, Gem } from 'lucide-react';
// import { useLocalStorage } from '@/hooks/use-local-storage';

// export default function Header() {
//   const [location] = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const { data } = useLocalStorage();

//   const getTotalItems = () => {
//     return data.cart.reduce((total, item) => total + item.quantity, 0);
//   };

//   const navigation = [
//     { name: 'Home', href: '/' },
//     { name: 'Products', href: '/products' },
//     { name: 'Affiliate Program', href: '/affiliate' },
//     { name: 'Refer & Earn', href: '/refer-earn' },
//     { name: 'Dashboard', href: '/dashboard' },
//   ];

//   return (
//     <header className="bg-white shadow-sm border-b border-border sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <Link href="/" className="flex items-center">
//             <div className="text-2xl font-bold text-primary flex items-center">
//               <Gem className="mr-2 h-6 w-6" />
//               SwissGain
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex space-x-8">
//             {navigation.map((item) => (
//               <Link
//                 key={item.name}
//                 href={item.href}
//                 className={`transition-colors ${
//                   location === item.href
//                     ? 'text-primary font-medium'
//                     : 'text-foreground hover:text-primary'
//                 }`}
//                 data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </nav>

//           {/* Cart & Mobile Menu */}
//           <div className="flex items-center space-x-4">
//             <Link href="/cart">
//               <Button variant="ghost" size="sm" className="relative" data-testid="button-cart">
//                 <ShoppingCart className="h-5 w-5" />
//                 {getTotalItems() > 0 && (
//                   <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center" data-testid="text-cart-count">
//                     {getTotalItems()}
//                   </span>
//                 )}
//               </Button>
//             </Link>

//             {/* Mobile menu button */}
//             <Button
//               variant="ghost"
//               size="sm"
//               className="md:hidden"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               data-testid="button-mobile-menu"
//             >
//               {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//             </Button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t border-border">
//             <nav className="flex flex-col space-y-2">
//               {navigation.map((item) => (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   className={`py-2 px-4 rounded-lg transition-colors ${
//                     location === item.href
//                       ? 'bg-primary text-primary-foreground'
//                       : 'text-foreground hover:bg-muted'
//                   }`}
//                   onClick={() => setIsMenuOpen(false)}
//                   data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </nav>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }


import { useEffect, useState } from 'react';

import Logo from "@/images/logo.png";


  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Affiliate Program', href: '/affiliate' },
    { name: 'Refer & Earn', href: '/refer-earn' },
    { name: 'Dashboard', href: '/dashboard' },
  ];

const NecklaceEcommerceHeader = () => {
    const [currentPromoIndex, setCurrentPromoIndex] = useState(0);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);

    const promoTexts = [
        "✨ Free Shipping on Orders Over $50 ✨",
        "🔒 30-Day Money-Back Guarantee 🔒",
        "💍 New Collection Just Arrived - Shop Now! 💍",
        "🎁 Refer a Friend & Get 20% Off Your Next Order 🎁"
    ];

    const searchSuggestions = [
        "Gold Necklaces",
        "Diamond Pendants",
        "Pearl Necklaces",
        "Personalized Name Necklaces",
        "Choker Necklaces",
        "Statement Necklaces"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentPromoIndex((prev) => (prev + 1) % promoTexts.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const handleSearchFocus = () => {
        setIsSearchFocused(true);
        setShowSearchSuggestions(true);
    };

    const handleSearchBlur = () => {
        setIsSearchFocused(false);
        // Delay hiding suggestions to allow clicking on them
        setTimeout(() => setShowSearchSuggestions(false), 200);
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            alert(`Searching for: ${searchQuery}`);
            // Here you would typically handle the search
        }
    };

    const handleSuggestionClick = (suggestion: string) => {
        setSearchQuery(suggestion);
        setShowSearchSuggestions(false);
    };

    return (
        <header className="bg-white shadow-md">
            {/* Top header with centered text that changes every 2 seconds */}
            <div className="bg-amber-800 text-white py-2 overflow-hidden relative h-10 flex items-center justify-center">
                <div
                    className="text-center transition-opacity duration-500 absolute"
                    style={{
                        opacity: 1,
                        animation: 'fadeInOut 4s infinite',
                    }}
                    key={currentPromoIndex}
                >
                    {promoTexts[currentPromoIndex]}
                </div>
                <style jsx>{`
          @keyframes fadeInOut {
            0%, 100% { opacity: 0; }
            10%, 90% { opacity: 1; }
          }
        `}</style>
            </div>

            {/* Main header */}
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center space-x-3">
                        <img
                            src={Logo}
                            alt="LuxeChains Logo"
                            width={80}
                            height={80}
                            className="object-contain"
                        />
                        <h1 className="text-2xl font-serif font-bold text-amber-900">Swissgain</h1>
                    </div>

                    {/* Enhanced Search Bar */}
                    <div className="flex-1 max-w-2xl mx-6 relative">
                        <form onSubmit={handleSearchSubmit} className="relative">
                            <div className={`flex items-center border rounded-full overflow-hidden ${isSearchFocused ? 'border-amber-500 shadow-md' : 'border-amber-200'}`}>
                                <input
                                    type="text"
                                    placeholder="Search necklaces, pendants, chains..."
                                    className="py-2 px-4 w-full focus:outline-none"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={handleSearchFocus}
                                    onBlur={handleSearchBlur}
                                />
                                <button
                                    type="submit"
                                    className="bg-amber-600 hover:bg-amber-700 text-white py-2 px-4 flex items-center"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <span className="ml-1 hidden sm:inline">Search</span>
                                </button>
                            </div>
                        </form>

                        {/* Search Suggestions */}
                        {showSearchSuggestions && searchQuery.length === 0 && (
                            <div className="absolute z-10 w-full bg-white shadow-lg rounded-md mt-1 border border-amber-100">
                                <div className="p-2 border-b border-amber-100">
                                    <h3 className="font-medium text-amber-900">Popular Searches</h3>
                                </div>
                                <ul>
                                    {searchSuggestions.map((suggestion, index) => (
                                        <li
                                            key={index}
                                            className="px-4 py-2 hover:bg-amber-50 cursor-pointer"
                                            onMouseDown={() => handleSuggestionClick(suggestion)}
                                        >
                                            {suggestion}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Right side icons */}
                    <div className="flex items-center space-x-6">
                        {/* Account */}
                        <button className="text-amber-800 hover:text-amber-600 flex flex-col items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span className="text-xs mt-1 hidden sm:block">Account</span>
                        </button>

                        {/* Wishlist */}
                        <button className="text-amber-800 hover:text-amber-600 flex flex-col items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <span className="text-xs mt-1 hidden sm:block">Wishlist</span>
                        </button>

                        {/* Cart */}
                        <button className="text-amber-800 hover:text-amber-600 flex flex-col items-center relative">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            <span className="absolute -top-1 -right-2 bg-amber-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
                            <span className="text-xs mt-1 hidden sm:block">Cart</span>
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex flex-wrap justify-center mt-4 space-x-4 md:space-x-8">
                    <a href="/" className="text-amber-800 hover:text-amber-600 font-medium py-1">Home</a>
                    <a href="/products" className="text-amber-800 hover:text-amber-600 font-medium py-1">Product</a>
                    <a href="/affiliate" className="text-amber-800 hover:text-amber-600 font-medium py-1">Affiliate Program</a>
                    <a href="/refer-earn" className="text-amber-800 hover:text-amber-600 font-medium py-1">Refer & Earn</a>
                    <a href="/dashboard" className="text-amber-800 hover:text-amber-600 font-medium py-1">Dashboard</a>
                   
                </nav>
            </div>
        </header>
    );
};

export default NecklaceEcommerceHeader;
