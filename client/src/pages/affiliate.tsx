import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { joinAffiliate } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import { DollarSign, TrendingUp, Users, Check, Handshake } from 'lucide-react';
import { Link } from 'wouter';

export default function Affiliate() {
  const { data, updateData } = useLocalStorage();
  const { toast } = useToast();

  const handleJoinAffiliate = () => {
    if (data.membership.isAffiliate) {
      toast({
        title: "Already a Member",
        description: "You are already an affiliate member!",
        variant: "destructive",
      });
      return;
    }

    const confirmed = confirm(
      'Join affiliate program for ₹999? (This is a simulation - no actual payment required)'
    );

    if (confirmed) {
      updateData(joinAffiliate);
      toast({
        title: "Welcome to SwissGain!",
        description: "You are now an affiliate member. Start earning commissions today!",
      });
    }
  };

  return (
    <div className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4">Join Our Affiliate Program</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Earn ₹100 commission for every neckchain sold. Start your jewelry business journey with SwissGain.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary text-primary-foreground rounded-full p-3">
                  <DollarSign className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">High Commission Rate</h3>
                  <p className="text-muted-foreground">
                    Earn ₹100 for every neckchain sold through your affiliate link. You keep ₹100, SwissGain keeps ₹2,899.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-accent text-accent-foreground rounded-full p-3">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Real-time Tracking</h3>
                  <p className="text-muted-foreground">
                    Monitor your sales, commissions, and performance through our comprehensive dashboard.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-primary text-primary-foreground rounded-full p-3">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Marketing Support</h3>
                  <p className="text-muted-foreground">
                    Get access to high-quality product images, marketing materials, and sales training.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary to-[#d97706] rounded-lg p-6 text-white">
              <h4 className="text-lg font-semibold mb-2">Break Even Analysis</h4>
              <p className="text-blue-100 text-sm">
                With a ₹999 investment, you'll break even after just 10 sales. Every sale after that is pure profit!
              </p>
            </div>
          </div>

          <Card className="bg-white shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-foreground mb-2">Affiliate Membership</CardTitle>
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-membership-price">₹999</div>
              <CardDescription>One-time membership fee</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-foreground">Commission per sale</span>
                  <span className="font-semibold text-primary">₹100</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-foreground">Marketing materials</span>
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-foreground">Real-time dashboard</span>
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-foreground">Training & support</span>
                  <Check className="h-5 w-5 text-primary" />
                </div>
              </div>

              <Button 
                onClick={handleJoinAffiliate} 
                className="w-full gradient-primary text-primary-foreground"
                disabled={data.membership.isAffiliate}
                data-testid="button-join-affiliate"
              >
                <Handshake className="mr-2 h-5 w-5" />
                {data.membership.isAffiliate ? 'Already a Member' : 'Join Affiliate Program'}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Break even with just 10 sales. Start earning profit immediately after.
              </p>

              {data.membership.isAffiliate && (
                <div className="bg-primary/10 rounded-lg p-4 text-center">
                  <p className="text-primary font-semibold mb-2">You're already a member!</p>
                  <Link href="/dashboard">
                    <Button variant="outline" size="sm" data-testid="button-view-dashboard">
                      View Dashboard
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Success Stories */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Why Affiliates Choose SwissGain</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">₹50,000+</div>
                <p className="text-muted-foreground">Average monthly earnings of top affiliates</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-accent mb-2">95%</div>
                <p className="text-muted-foreground">Customer satisfaction rate with our products</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-muted-foreground">Support available for all affiliate members</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
