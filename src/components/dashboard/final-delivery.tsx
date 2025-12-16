'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  CheckCircle2,
  CreditCard,
  Download,
  FileArchive,
  Info,
  Loader2,
} from 'lucide-react';

interface FinalDeliveryProps {
  onReset: () => void;
}

const TOTAL_PRICE = 450.00;
const DEPOSIT_PAID = 225.00;
const FINAL_BALANCE = TOTAL_PRICE - DEPOSIT_PAID;

export function FinalDelivery({ onReset }: FinalDeliveryProps) {
  const [isPaid, setIsPaid] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const handlePay = async () => {
    setIsPaying(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsPaying(false);
    setIsPaid(true);
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Finalize & Download</CardTitle>
        <CardDescription>
          Your proposal documents are ready. Settle the final balance to download your files.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-lg border bg-secondary p-6">
          <h3 className="text-lg font-semibold">Order Summary</h3>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Total Project Price:</span>
              <span>${TOTAL_PRICE.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Deposit Paid:</span>
              <span>-${DEPOSIT_PAID.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 font-semibold text-base">
              <span>Final Balance Due:</span>
              <span className="text-primary">${FINAL_BALANCE.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {!isPaid ? (
          <div className="text-center">
            <Button
              onClick={handlePay}
              disabled={isPaying}
              className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground"
              size="lg"
            >
              {isPaying ? (
                <Loader2 className="animate-spin" />
              ) : (
                <CreditCard />
              )}
              <span className="ml-2">
                {isPaying ? 'Processing Final Payment...' : `Pay Final Balance $${FINAL_BALANCE.toFixed(2)}`}
              </span>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Alert variant="default" className="bg-green-100 dark:bg-green-900/50 border-green-300 dark:border-green-700">
              <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
              <AlertTitle className="text-green-800 dark:text-green-300">Payment Complete!</AlertTitle>
              <AlertDescription className="text-green-700 dark:text-green-400">
                Thank you! You can now download your proposal documents.
              </AlertDescription>
            </Alert>
            <Card>
              <CardHeader>
                <CardTitle>Your Documents</CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 3 }).map((_, index) => (
                  <Button key={index} variant="outline" className="justify-start gap-3 h-12">
                    <Download className="text-primary" />
                    <div>
                      <p className="font-semibold">Proposal_Draft_{index + 1}.docx</p>
                      <p className="text-xs text-muted-foreground">1.2 MB</p>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Document Lifecycle Policy</AlertTitle>
          <AlertDescription>
            For your security and confidentiality, download access will be automatically revoked 1 month after the tender's closing date. All tender-related documents will be permanently deleted from our systems after 1 year.
          </AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter>
        <Button onClick={onReset} className="ml-auto" variant="secondary">
          <FileArchive className="mr-2 h-4 w-4" />
          Start a New Project
        </Button>
      </CardFooter>
    </Card>
  );
}
