import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { addAffiliateSale, addReferral } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import { TrendingUp, Users, DollarSign, Calendar, Trophy, Target } from 'lucide-react';
import { Link } from 'wouter';

export default function Dashboard() {
  const { data, updateData } = useLocalStorage();
  const { toast } = useToast();

  const calculateROI = () => {
    const totalEarnings = data.earnings.affiliateEarnings + data.earnings.referralEarnings;
    const investment = data.membership.totalInvestment;
    if (investment === 0) return 0;
    return Math.round(((totalEarnings - investment) / investment) * 100);
  };

  const calculateNetProfit = () => {
    const totalEarnings = data.earnings.affiliateEarnings + data.earnings.referralEarnings;
    return totalEarnings - data.membership.totalInvestment;
  };

  const handleSimulateSale = () => {
    if (!data.membership.isAffiliate) {
      toast({
        title: "Not an Affiliate",
        description: "You need to join the affiliate program first.",
        variant: "destructive",
      });
      return;
    }

    updateData(addAffiliateSale);
    toast({
      title: "Congratulations!",
      description: "You earned ₹100 from an affiliate sale!",
    });
  };

  const handleSimulateReferral = () => {
    updateData(addReferral);
    toast({
      title: "Referral Success!",
      description: "You earned ₹299.9 from a successful referral!",
    });
  };

  return (
    <div className="py-20 bg-muted min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Dashboard</h1>
          <p className="text-muted-foreground">
            Track your membership, sales, commissions, and referral earnings in real-time.
          </p>
        </div>

        {/* Membership Status */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">Membership Status</CardTitle>
              <Badge 
                variant={data.membership.isAffiliate ? "default" : "secondary"}
                className={data.membership.isAffiliate ? "bg-primary text-primary-foreground" : ""}
                data-testid="badge-membership-status"
              >
                {data.membership.isAffiliate ? 'Active Member' : 'Not a Member'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-muted rounded-xl">
                <div className="text-3xl font-bold text-foreground mb-2" data-testid="text-membership-status">
                  {data.membership.isAffiliate ? 'Active' : 'Inactive'}
                </div>
                <p className="text-muted-foreground">Current Status</p>
              </div>
              <div className="text-center p-6 bg-muted rounded-xl">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-member-since">
                  {data.membership.memberSince || '-'}
                </div>
                <p className="text-muted-foreground">Member Since</p>
              </div>
              <div className="text-center p-6 bg-muted rounded-xl">
                <div className="text-3xl font-bold text-accent mb-2" data-testid="text-total-investment">
                  ₹{data.membership.totalInvestment.toLocaleString()}
                </div>
                <p className="text-muted-foreground">Total Investment</p>
              </div>
            </div>

            {!data.membership.isAffiliate && (
              <div className="mt-6 text-center">
                <Link href="/affiliate">
                  <Button className="gradient-primary text-primary-foreground" data-testid="button-join-now">
                    Join Affiliate Program Now
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Earnings Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Affiliate Earnings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="mr-2 h-5 w-5" />
                Affiliate Earnings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-border">
                <div>
                  <p className="text-foreground font-medium">Total Sales</p>
                  <p className="text-sm text-muted-foreground">Neckchains sold</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary" data-testid="text-total-sales">
                    {data.earnings.totalSales}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-border">
                <div>
                  <p className="text-foreground font-medium">Commission Earned</p>
                  <p className="text-sm text-muted-foreground">₹100 per sale</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary" data-testid="text-affiliate-earnings">
                    ₹{data.earnings.affiliateEarnings.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-foreground font-medium">This Month</p>
                  <p className="text-sm text-muted-foreground">Current month earnings</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-accent" data-testid="text-monthly-earnings">
                    ₹{data.earnings.monthlyEarnings.toLocaleString()}
                  </p>
                </div>
              </div>

              {data.membership.isAffiliate && (
                <Button 
                  onClick={handleSimulateSale}
                  variant="outline" 
                  className="w-full"
                  data-testid="button-simulate-sale"
                >
                  Simulate Affiliate Sale (+₹100)
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Referral Earnings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="mr-2 h-5 w-5" />
                Referral Earnings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-border">
                <div>
                  <p className="text-foreground font-medium">Total Referrals</p>
                  <p className="text-sm text-muted-foreground">Successful referrals</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary" data-testid="text-dashboard-total-referrals">
                    {data.earnings.totalReferrals}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-border">
                <div>
                  <p className="text-foreground font-medium">Referral Earnings</p>
                  <p className="text-sm text-muted-foreground">₹299.9 per referral</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary" data-testid="text-dashboard-referral-earnings">
                    ₹{data.earnings.referralEarnings.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-foreground font-medium">Pending Referrals</p>
                  <p className="text-sm text-muted-foreground">Awaiting payment</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-accent" data-testid="text-dashboard-pending-referrals">
                    {data.earnings.pendingReferrals}
                  </p>
                </div>
              </div>

              <Button 
                onClick={handleSimulateReferral}
                variant="outline" 
                className="w-full"
                data-testid="button-simulate-referral"
              >
                Simulate Referral (+₹299.9)
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Total Earnings Summary */}
        <Card className="bg-gradient-to-r from-primary to-yellow-600 text-white mb-8">
          <CardContent className="p-8 text-center">
            <h3 className="text-3xl font-bold mb-4">Total Earnings</h3>
            <div className="text-5xl font-bold mb-2" data-testid="text-total-earnings">
              ₹{(data.earnings.affiliateEarnings + data.earnings.referralEarnings).toLocaleString()}
            </div>
            <p className="text-blue-100 mb-6">Lifetime earnings from affiliate commissions and referrals</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
              <div className="bg-white/20 rounded-lg p-4">
                <div className="text-2xl font-bold" data-testid="text-net-profit">
                  ₹{calculateNetProfit().toLocaleString()}
                </div>
                <p className="text-sm text-blue-100">Net Profit</p>
                <p className="text-xs text-blue-200">(After ₹999 investment)</p>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <div className="text-2xl font-bold" data-testid="text-roi">
                  {calculateROI()}%
                </div>
                <p className="text-sm text-blue-100">Return on Investment</p>
                <p className="text-xs text-blue-200">Since joining</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-lg mb-2">Set Goals</CardTitle>
              <CardDescription className="mb-4">
                Track your progress and set earning targets
              </CardDescription>
              <Button variant="outline" size="sm" disabled data-testid="button-set-goals">
                Coming Soon
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Trophy className="h-12 w-12 text-accent mx-auto mb-4" />
              <CardTitle className="text-lg mb-2">Achievements</CardTitle>
              <CardDescription className="mb-4">
                View your milestones and rewards
              </CardDescription>
              <Button variant="outline" size="sm" disabled data-testid="button-achievements">
                Coming Soon
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-lg mb-2">Analytics</CardTitle>
              <CardDescription className="mb-4">
                Detailed reports and insights
              </CardDescription>
              <Button variant="outline" size="sm" disabled data-testid="button-analytics">
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
