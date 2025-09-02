import { Gem, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Logo from "@/images/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#300708] text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img
                src={Logo}
                alt="LuxeChains Logo"
                width={80}
                height={80}
                className="object-contain"
              />
              <h1 className="text-2xl font-serif font-bold text-white">Swissgain</h1>
            </div>
            {/* <div className="text-2xl font-bold flex items-center">
              <Gem className="mr-2 h-6 w-6" />
              SwissGain
            </div> */}
            <p className="text-muted text-sm leading-relaxed">
              Premium Swiss jewelry crafted with precision and elegance. Experience luxury that defines your style.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-background hover:text-accent p-2">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-background hover:text-accent p-2">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-background hover:text-accent p-2">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-background hover:text-accent p-2">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-background">Quick Links</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/product" className="hover:text-accent transition-colors">
                  Product
                </Link>
              </li>
              <li>
                <Link href="/affiliate" className="hover:text-accent transition-colors">
                  Affiliate Program
                </Link>
              </li>
              <li>
                <Link href="/refer-earn" className="hover:text-accent transition-colors">
                  Refer & Earn
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-background">Support</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-background">Newsletter</h4>
            <p className="text-muted mb-4 text-sm">Subscribe for exclusive offers and updates.</p>
            <div className="flex">
              <Input
                type="email"
                placeholder="Enter your email"
                className="rounded-r-none border-r-0 bg-background text-foreground"
                data-testid="input-newsletter-email"
              />
              <Button
                className="rounded-l-none gradient-gold text-accent-foreground"
                data-testid="button-newsletter-subscribe"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-500 mt-12 pt-8 text-center text-muted text-sm">
          <p>&copy; 2024 SwissGain. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
