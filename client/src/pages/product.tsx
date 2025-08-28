import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { addToCart } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import CheckoutModal from '@/components/modals/checkout-modal';
import { Star, Check, ShoppingCart, Zap, Truck, RotateCcw, Shield, Plus, Minus } from 'lucide-react';
import { Link } from 'wouter';

export default function Product() {
  const [quantity, setQuantity] = useState(1);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { updateData } = useLocalStorage();
  const { toast } = useToast();

  const handleAddToCart = () => {
    updateData(addToCart.bind(null, 'neckchain', quantity));
    toast({
      title: "Added to Cart",
      description: `${quantity} Swiss Premium Neckchain(s) added to your cart.`,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setIsCheckoutOpen(true);
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  const productImages = [
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    "https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200",
    "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200",
    "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200"
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4">Swiss Premium Neckchain</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handcrafted with the finest materials and attention to detail that SwissGain is known for.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Product Images */}
          <div className="space-y-4">
            <img 
              src={productImages[0]} 
              alt="Swiss Premium Neckchain main view" 
              className="rounded-xl shadow-lg w-full"
              data-testid="img-product-main"
            />
            
            <div className="grid grid-cols-3 gap-4">
              {productImages.slice(1).map((image, index) => (
                <img 
                  key={index}
                  src={image} 
                  alt={`Neckchain view ${index + 2}`} 
                  className="rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                  data-testid={`img-product-thumbnail-${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Swiss Premium Neckchain</h2>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-primary" data-testid="text-product-price">₹2,999</span>
                <span className="text-lg text-muted-foreground line-through">₹3,999</span>
                <Badge variant="destructive" className="font-semibold">25% OFF</Badge>
              </div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="flex text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <span className="text-muted-foreground">(4.9/5 from 127 reviews)</span>
              </div>
            </div>

            {/* Product Features */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-foreground">Product Features</h4>
              <ul className="space-y-3">
                {[
                  "Premium Swiss-made craftsmanship",
                  "24K Gold plated finish",
                  "Hypoallergenic materials",
                  "Adjustable length (18-22 inches)",
                  "Lifetime warranty included",
                  "Premium gift box packaging"
                ].map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-foreground">Quantity:</label>
                <div className="flex items-center border border-border rounded-lg">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={decrementQuantity}
                    data-testid="button-quantity-decrease"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input 
                    type="number" 
                    value={quantity} 
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center border-0 focus:ring-0"
                    min="1"
                    data-testid="input-quantity"
                  />
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={incrementQuantity}
                    data-testid="button-quantity-increase"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleAddToCart} 
                  className="flex-1 gradient-primary text-primary-foreground"
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button 
                  onClick={handleBuyNow} 
                  className="flex-1 gradient-gold text-accent-foreground"
                  data-testid="button-buy-now"
                >
                  <Zap className="mr-2 h-5 w-5" />
                  Buy Now
                </Button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <Truck className="h-8 w-8 text-primary mb-2 mx-auto" />
                <p className="text-sm text-muted-foreground">Free Shipping</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-8 w-8 text-primary mb-2 mx-auto" />
                <p className="text-sm text-muted-foreground">30-Day Returns</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 text-primary mb-2 mx-auto" />
                <p className="text-sm text-muted-foreground">Secure Payment</p>
              </div>
            </div>

            {/* Affiliate CTA */}
            <div className="bg-muted rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-2">Interested in Earning?</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Join our affiliate program and earn ₹100 commission for every neckchain sold!
              </p>
              <Link href="/affiliate">
                <Button variant="outline" className="w-full" data-testid="button-learn-affiliate">
                  Learn More About Affiliate Program
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </div>
  );
}
