'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Stepper } from '@/components/dashboard/stepper';
import { UploadTender } from '@/components/dashboard/upload-tender';
import { ProposalOutline } from '@/components/dashboard/proposal-outline';
import { ProposalGeneration } from '@/components/dashboard/proposal-generation';
import { RefineContent } from '@/components/dashboard/refine-content';
import { FinalDelivery } from '@/components/dashboard/final-delivery';
import type { ProjectDetails, ProposalOutline as ProposalOutlineType, ProposalChapter } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle } from 'lucide-react';

export default function BiddingGeniusDashboard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [projectDetails, setProjectDetails] = useState<ProjectDetails | null>(null);
  const [proposalOutline, setProposalOutline] = useState<ProposalOutlineType | null>(null);
  const { toast } = useToast();

  const handleAnalysisComplete = (details: ProjectDetails) => {
    setProjectDetails(details);
    setCurrentStep(2);
    toast({
      title: "Analysis Complete",
      description: "Project details have been extracted.",
      action: <CheckCircle className="text-green-500" />,
    });
  };

  const handleOutlineConfirmed = (outline: ProposalOutlineType) => {
    setProposalOutline(outline);
    setCurrentStep(3);
    toast({
      title: "Outline Confirmed",
      description: "Ready to generate proposal drafts.",
      action: <CheckCircle className="text-green-500" />,
    });
  };

  const handlePaymentComplete = () => {
    setCurrentStep(4);
     toast({
      title: "Deposit Paid",
      description: "You can now refine your proposal content.",
      action: <CheckCircle className="text-green-500" />,
    });
  };

  const handleFinalize = (finalContent: ProposalChapter[]) => {
    // Here you would save the final content
    setCurrentStep(5);
    toast({
      title: "Proposal Finalized",
      description: "Your documents are ready for download.",
      action: <CheckCircle className="text-green-500" />,
    });
  };

  const handleReset = () => {
    setCurrentStep(1);
    setProjectDetails(null);
    setProposalOutline(null);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <UploadTender onAnalysisComplete={handleAnalysisComplete} />;
      case 2:
        return <ProposalOutline onOutlineConfirmed={handleOutlineConfirmed} />;
      case 3:
        return <ProposalGeneration onPaymentComplete={handlePaymentComplete} />;
      case 4:
        if (!proposalOutline) {
          // Fallback if outline is not set for some reason
          setCurrentStep(2);
          return null;
        }
        return <RefineContent initialOutline={proposalOutline} onFinalize={handleFinalize} />;
      case 5:
        return <FinalDelivery onReset={handleReset} />;
      default:
        return <UploadTender onAnalysisComplete={handleAnalysisComplete} />;
    }
  };

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 space-y-8">
        <Stepper currentStep={currentStep} />
        <div className="mt-8">{renderStep()}</div>
      </div>
    </AppLayout>
  );
}
