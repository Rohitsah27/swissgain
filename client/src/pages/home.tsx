import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Star, Shield, Truck, ShoppingBag, Handshake } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Premium Swiss
                  <span className="text-accent block">Neckchain</span>
                </h1>
                <p className="text-xl text-blue-100 max-w-lg">
                  Crafted with precision and elegance. Experience luxury that defines your style.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/product">
                  <Button className="gradient-gold text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:shadow-lg" data-testid="button-buy-now-hero">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Buy Now - ₹2,999
                  </Button>
                </Link>
                <Link href="/affiliate">
                  <Button variant="outline" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary" data-testid="button-join-affiliate-hero">
                    <Handshake className="mr-2 h-5 w-5" />
                    Join Affiliate Program
                  </Button>
                </Link>
              </div>

              <div className="flex items-center space-x-8 text-sm text-blue-100">
                <div className="flex items-center">
                  <Star className="text-accent mr-1 h-4 w-4" />
                  <span>Premium Quality</span>
                </div>
                <div className="flex items-center">
                  <Shield className="text-accent mr-1 h-4 w-4" />
                  <span>Swiss Craftsmanship</span>
                </div>
                <div className="flex items-center">
                  <Truck className="text-accent mr-1 h-4 w-4" />
                  <span>Free Shipping</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800" 
                alt="Premium Swiss Neckchain" 
                className="rounded-2xl shadow-2xl jewelry-glow w-full max-w-md mx-auto"
                data-testid="img-hero-product"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose SwissGain?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the finest in Swiss jewelry craftsmanship with our premium neckchain collection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-card rounded-2xl shadow-lg">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-6">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Premium Quality</h3>
              <p className="text-muted-foreground">Handcrafted with the finest materials and precision that SwissGain is renowned for worldwide.</p>
            </div>

            <div className="text-center p-8 bg-card rounded-2xl shadow-lg">
              <div className="bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-6">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Swiss Craftsmanship</h3>
              <p className="text-muted-foreground">Each piece is meticulously crafted in Switzerland, ensuring unparalleled quality and durability.</p>
            </div>

            <div className="text-center p-8 bg-card rounded-2xl shadow-lg">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-6">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Free Worldwide Shipping</h3>
              <p className="text-muted-foreground">Enjoy complimentary shipping on all orders with secure packaging and tracking included.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-4">Swiss Premium Neckchain</h2>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-3xl font-bold text-primary">₹2,999</span>
                  <span className="text-lg text-muted-foreground line-through">₹3,999</span>
                  <span className="bg-destructive text-destructive-foreground px-2 py-1 rounded text-sm font-semibold">25% OFF</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">Product Features</h4>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Premium Swiss-made craftsmanship</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>24K Gold plated finish</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Hypoallergenic materials</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Adjustable length (18-22 inches)</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Lifetime warranty included</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/product">
                  <Button className="flex-1 gradient-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold" data-testid="button-view-product">
                    View Product Details
                  </Button>
                </Link>
                <Link href="/affiliate">
                  <Button variant="outline" className="flex-1 px-8 py-3 rounded-lg font-semibold" data-testid="button-learn-affiliate">
                    Learn About Affiliate Program
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Swiss Premium Neckchain showcase" 
                className="rounded-xl shadow-lg w-full"
                data-testid="img-product-showcase"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of satisfied customers and affiliate partners worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/product">
              <Button className="gradient-gold text-accent-foreground px-8 py-3 rounded-lg font-semibold" data-testid="button-shop-now-cta">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Shop Now
              </Button>
            </Link>
            <Link href="/affiliate">
              <Button variant="outline" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary" data-testid="button-become-affiliate-cta">
                <Handshake className="mr-2 h-5 w-5" />
                Become an Affiliate
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
