'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Stepper } from '@/components/dashboard/stepper';
import { UploadTender } from '@/components/dashboard/upload-tender';
import { ProposalOutline } from '@/components/dashboard/proposal-outline';
import { ConfirmProposal } from '@/components/dashboard/confirm-proposal';
import { ProposalGeneration } from '@/components/dashboard/proposal-generation';
import { RefineContent } from '@/components/dashboard/refine-content';
import { FinalDelivery } from '@/components/dashboard/final-delivery';
import type { ProjectDetails, ProposalOutline as ProposalOutlineType, ProposalChapter } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2 } from 'lucide-react';

export default function BiddingGeniusDashboard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [projectDetails, setProjectDetails] = useState<ProjectDetails | null>(null);
  const [proposalOutline, setProposalOutline] = useState<ProposalOutlineType | null>(null);
  const { toast } = useToast();

  const handleAnalysisComplete = (details: ProjectDetails) => {
    setProjectDetails(details);
    setCurrentStep(2);
    toast({
      title: "分析完成",
      description: "已成功提取项目详情，进入下一步。",
      action: <CheckCircle2 className="text-green-500" />,
    });
  };

  const handleOutlineGenerated = (outline: ProposalOutlineType) => {
    setProposalOutline(outline);
    setCurrentStep(3);
    toast({
      title: "大纲已生成",
      description: "请确认方案大纲，以进行下一步。",
      action: <CheckCircle2 className="text-green-500" />,
    });
  };

  const handleOutlineConfirmed = (outline: ProposalOutlineType) => {
    setProposalOutline(outline);
    setCurrentStep(4);
    toast({
      title: "大纲已确认",
      description: "准备生成方案草案。",
      action: <CheckCircle2 className="text-green-500" />,
    });
  }

  const handlePaymentComplete = () => {
    setCurrentStep(5);
     toast({
      title: "保证金已支付",
      description: "您现在可以优化您的方案内容。",
      action: <CheckCircle2 className="text-green-500" />,
    });
  };

  const handleFinalize = (finalContent: ProposalChapter[]) => {
    // Here you would save the final content
    setCurrentStep(6);
    toast({
      title: "方案已定稿",
      description: "您的文件已可供下载。",
      action: <CheckCircle2 className="text-green-500" />,
    });
  };

  const handleReset = () => {
    setCurrentStep(1);
    setProjectDetails(null);
    setProposalOutline(null);
  };
  
  const handleGoBackToOutline = () => {
    setCurrentStep(2);
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <UploadTender onAnalysisComplete={handleAnalysisComplete} />;
      case 2:
        return <ProposalOutline onOutlineGenerated={handleOutlineGenerated} />;
      case 3:
        if (!proposalOutline) {
          // Fallback if outline is not set for some reason
          setCurrentStep(2);
          return null;
        }
        return <ConfirmProposal 
                  initialOutline={proposalOutline} 
                  onOutlineConfirmed={handleOutlineConfirmed}
                  onGoBack={handleGoBackToOutline} 
                />;
      case 4:
        return <ProposalGeneration onPaymentComplete={handlePaymentComplete} />;
      case 5:
        if (!proposalOutline) {
          // Fallback if outline is not set for some reason
          setCurrentStep(2);
          return null;
        }
        return <RefineContent initialOutline={proposalOutline} onFinalize={handleFinalize} />;
      case 6:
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
