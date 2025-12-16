'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  CheckCircle2,
  CreditCard,
  Loader2,
  FileText,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '../ui/label';

interface ProposalGenerationProps {
  onPaymentComplete: () => void;
}

const PRICE_PER_DRAFT = 150;

export function ProposalGeneration({
  onPaymentComplete,
}: ProposalGenerationProps) {
  const [progress, setProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(true);
  const [isPaying, setIsPaying] = useState(false);
  const [draftCount, setDraftCount] = useState(3);
  const [totalPrice, setTotalPrice] = useState(PRICE_PER_DRAFT * 3);

  useEffect(() => {
    if (isGenerating) {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsGenerating(false);
            return 100;
          }
          return prev + 5;
        });
      }, 200);
      return () => clearInterval(timer);
    }
  }, [isGenerating]);

  const handlePay = async () => {
    setIsPaying(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsPaying(false);
    onPaymentComplete();
  };
  
  const handleDraftCountChange = (value: string) => {
    const count = parseInt(value, 10);
    setDraftCount(count);
    setTotalPrice(PRICE_PER_DRAFT * count);
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Generate & Pay Deposit</CardTitle>
        <CardDescription>
          Your proposals are being generated. A 50% deposit is required to proceed.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {isGenerating ? (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Generating first drafts...
            </p>
            <Progress value={progress} className="w-full" />
            <p className="text-xs text-center text-muted-foreground">{progress}%</p>
          </div>
        ) : (
          <div className="space-y-6 rounded-lg border p-6 bg-secondary">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="h-10 w-10 text-primary" />
              <div>
                <h3 className="text-lg font-semibold">
                  Drafts Generated & Ready for Refinement
                </h3>
                <p className="text-muted-foreground">
                  Proceed with payment to start customizing your proposals.
                </p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="draft-count">Number of unique drafts</Label>
              <Select defaultValue="3" onValueChange={handleDraftCountChange}>
                <SelectTrigger id="draft-count" className="w-[180px]">
                  <SelectValue placeholder="Select number of drafts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Draft</SelectItem>
                  <SelectItem value="2">2 Drafts</SelectItem>
                  <SelectItem value="3">3 Drafts</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="text-right">
              <p className="text-muted-foreground">Total Price</p>
              <p className="text-3xl font-bold">${totalPrice.toFixed(2)}</p>
              <p className="text-lg font-semibold text-primary">
                Deposit Due: ${(totalPrice * 0.5).toFixed(2)}
              </p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button
          onClick={handlePay}
          disabled={isGenerating || isPaying}
          className="ml-auto w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          {isPaying ? (
            <Loader2 className="animate-spin" />
          ) : (
            <CreditCard />
          )}
          <span className="ml-2">
            {isPaying ? 'Processing Payment...' : 'Pay Deposit'}
          </span>
        </Button>
      </CardFooter>
    </Card>
  );
}
