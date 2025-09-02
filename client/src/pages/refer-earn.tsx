import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { generateReferralLink } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Handshake, DollarSign, Link as LinkIcon, Copy, Share2 } from 'lucide-react';

export default function ReferEarn() {
  const { data, updateData } = useLocalStorage();
  const { toast } = useToast();
  const [referralLink, setReferralLink] = useState(data.referralLink || '');

  const handleGenerateLink = () => {
    const newLink = generateReferralLink();
    setReferralLink(newLink);
    updateData(data => ({ ...data, referralLink: newLink }));
    toast({
      title: "Referral Link Generated!",
      description: "Your unique referral link has been created.",
    });
  };

  const handleCopyLink = async () => {
    if (!referralLink) {
      toast({
        title: "No Link Available",
        description: "Please generate a referral link first.",
        variant: "destructive",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(referralLink);
      toast({
        title: "Link Copied!",
        description: "Referral link copied to clipboard.",
      });
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Please copy the link manually.",
        variant: "destructive",
      });
    }
  };

  const handleShareLink = async () => {
    if (!referralLink) {
      toast({
        title: "No Link Available",
        description: "Please generate a referral link first.",
        variant: "destructive",
      });
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join SwissGain Affiliate Program',
          text: 'Join SwissGain and start earning with premium jewelry sales!',
          url: referralLink
        });
      } catch (err) {
        handleCopyLink();
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4">Refer & Earn Program</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Refer new affiliates and earn ₹299.9 (10% of product price) for each successful referral who joins our affiliate program.
          </p>
        </div>

        {/* How it Works */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardContent className="p-8 text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-6">
                <UserPlus className="h-8 w-8" />
              </div>
              <CardTitle className="text-xl mb-4">1. Share Your Link</CardTitle>
              <CardDescription>
                Share your unique referral link with friends, family, and social networks.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8 text-center">
              <div className="bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-6">
                <Handshake className="h-8 w-8" />
              </div>
              <CardTitle className="text-xl mb-4">2. They Join & Pay</CardTitle>
              <CardDescription>
                Your referral joins the affiliate program by paying the ₹999 membership fee.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8 text-center">
              <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-6">
                <DollarSign className="h-8 w-8" />
              </div>
              <CardTitle className="text-xl mb-4">3. You Earn ₹299.9</CardTitle>
              <CardDescription>
                Receive ₹299.9 commission instantly when your referral's payment is confirmed.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Referral Link Generator */}
        <Card className="max-w-2xl mx-auto mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-foreground mb-2">Generate Your Referral Link</CardTitle>
            <CardDescription>
              Create your unique referral link and start earning today!
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {referralLink ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Input 
                    value={referralLink} 
                    readOnly 
                    className="flex-1"
                    data-testid="input-referral-link"
                  />
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleCopyLink}
                    data-testid="button-copy-link"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    onClick={handleCopyLink} 
                    variant="outline" 
                    className="flex-1"
                    data-testid="button-copy-referral"
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Link
                  </Button>
                  <Button 
                    onClick={handleShareLink} 
                    className="flex-1 gradient-primary text-primary-foreground"
                    data-testid="button-share-referral"
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    Share Link
                  </Button>
                </div>
              </div>
            ) : (
              <Button 
                onClick={handleGenerateLink} 
                className="w-full gradient-gold text-accent-foreground"
                data-testid="button-generate-link"
              >
                <LinkIcon className="mr-2 h-5 w-5" />
                Generate My Referral Link
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Earnings Potential */}
        <div className="bg-gradient-to-br from-primary to-[#d97706] rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Unlimited Earning Potential!</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            There's no limit to how much you can earn. The more you refer, the more you make!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold mb-1" data-testid="text-earnings-5-referrals">₹1,499.5</div>
              <p className="text-sm text-blue-100">5 Referrals</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold mb-1" data-testid="text-earnings-10-referrals">₹2,999</div>
              <p className="text-sm text-blue-100">10 Referrals</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold mb-1" data-testid="text-earnings-20-referrals">₹5,998</div>
              <p className="text-sm text-blue-100">20 Referrals</p>
            </div>
          </div>

          <p className="text-blue-200 text-sm mt-6">
            * Earnings are paid instantly when your referral completes their membership payment
          </p>
        </div>

        {/* Current Stats */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Your Referral Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-total-referrals">
                  {data.earnings.totalReferrals}
                </div>
                <p className="text-muted-foreground">Total Referrals</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-accent mb-2" data-testid="text-referral-earnings">
                  ₹{data.earnings.referralEarnings.toLocaleString()}
                </div>
                <p className="text-muted-foreground">Referral Earnings</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-pending-referrals">
                  {data.earnings.pendingReferrals}
                </div>
                <p className="text-muted-foreground">Pending Referrals</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-accent mb-2" data-testid="text-avg-monthly">
                  ₹{Math.round(data.earnings.referralEarnings / Math.max(1, new Date().getMonth() + 1)).toLocaleString()}
                </div>
                <p className="text-muted-foreground">Avg. Monthly</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
