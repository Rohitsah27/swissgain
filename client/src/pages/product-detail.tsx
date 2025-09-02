import { useState } from 'react';
import { useRoute } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { addProductToCart } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import { getProductById } from '@/data/products';
import ProductCard from '@/components/product-card';
import { products } from '@/data/products';
import CheckoutModal from '@/components/modals/checkout-modal';
import { Star, Check, ShoppingCart, Zap, Truck, RotateCcw, Shield, Plus, Minus, Heart, Share2, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function ProductDetail() {
  const [, params] = useRoute('/product/:id');
  const productId = params?.id;
  const product = productId ? getProductById(productId) : null;
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { updateData } = useLocalStorage();
  const { toast } = useToast();

  if (!product) {
    return (
      <div className="py-20 bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
          <Link href="/products">
            <Button className="gradient-primary text-primary-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    updateData(addProductToCart.bind(null, product, quantity));
    toast({
      title: "Added to Cart",
      description: `${quantity} ${product.name}(s) added to your cart.`,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setIsCheckoutOpen(true);
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary">Products</Link>
            <span>/</span>
            <span className="capitalize">{product.category}</span>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative">
              <img 
                src={product.images[selectedImageIndex]} 
                alt={`${product.name} main view`} 
                className="rounded-xl shadow-lg w-full h-96 object-cover"
                data-testid="img-product-detail-main"
              />
              
              {product.discount && (
                <Badge 
                  variant="destructive" 
                  className="absolute top-4 left-4 font-semibold text-lg px-3 py-1"
                >
                  {product.discount}% OFF
                </Badge>
              )}
            </div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`${product.name} view ${index + 1}`} 
                    className={`rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow h-20 object-cover ${
                      selectedImageIndex === index ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedImageIndex(index)}
                    data-testid={`img-product-thumbnail-${index}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <Badge variant="outline" className="mb-4 capitalize">{product.category}</Badge>
              <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-product-detail-name">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-4xl font-bold text-primary" data-testid="text-product-detail-price">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                    <Badge variant="destructive" className="font-semibold">
                      Save ₹{(product.originalPrice - product.price).toLocaleString()}
                    </Badge>
                  </>
                )}
              </div>
              
              <div className="flex items-center space-x-2 mb-6">
                <div className="flex text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <span className="text-muted-foreground">({product.rating}/5 from {product.reviews} reviews)</span>
              </div>

              <p className="text-muted-foreground text-lg mb-6">{product.description}</p>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-6">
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
                  className="flex-1 gradient-primary text-primary-foreground py-3"
                  size="lg"
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button 
                  onClick={handleBuyNow} 
                  className="flex-1 gradient-gold text-accent-foreground py-3"
                  size="lg"
                  data-testid="button-buy-now"
                >
                  <Zap className="mr-2 h-5 w-5" />
                  Buy Now
                </Button>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" size="sm" className="flex-1" data-testid="button-add-wishlist">
                  <Heart className="mr-2 h-4 w-4" />
                  Add to Wishlist
                </Button>
                <Button variant="outline" size="sm" className="flex-1" data-testid="button-share">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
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
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="features" className="mb-16">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="features" data-testid="tab-features">Features</TabsTrigger>
            <TabsTrigger value="specifications" data-testid="tab-specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews" data-testid="tab-reviews">Reviews</TabsTrigger>
          </TabsList>
          
          <TabsContent value="features" className="mt-8">
            <div className="bg-muted rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Product Features</h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
          
          <TabsContent value="specifications" className="mt-8">
            <div className="bg-muted rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p><span className="font-medium">Category:</span> {product.category}</p>
                  <p><span className="font-medium">Material:</span> Swiss Premium Alloy</p>
                  <p><span className="font-medium">Finish:</span> 24K Gold Plated</p>
                </div>
                <div className="space-y-2">
                  <p><span className="font-medium">Weight:</span> Lightweight Design</p>
                  <p><span className="font-medium">Care:</span> Clean with soft cloth</p>
                  <p><span className="font-medium">Warranty:</span> Lifetime Warranty</p>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-8">
            <div className="bg-muted rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Customer Reviews</h3>
              <div className="text-center py-8">
                <div className="text-4xl mb-2">{product.rating}</div>
                <div className="flex justify-center text-accent mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <p className="text-muted-foreground">Based on {product.reviews} reviews</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}

        {/* Affiliate CTA */}
        <div className="bg-gradient-to-r from-primary to-yellow-700 rounded-2xl p-8 text-white text-center mt-16">
          <h3 className="text-2xl font-bold mb-4">Interested in Earning?</h3>
          <p className="text-white-200 mb-6 max-w-2xl mx-auto">
            Join our affiliate program and earn ₹100 commission for every piece sold!
          </p>
          <Link href="/affiliate">
            <Button 
              variant="outline" 
              className="border-white text-primary hover:bg-white hover:text-primary"
              data-testid="button-learn-affiliate"
            >
              Learn More About Affiliate Program
            </Button>
          </Link>
        </div>
      </div>

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </div>
  );
}