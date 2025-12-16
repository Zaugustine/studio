import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface StepperProps {
  currentStep: number;
}

const steps = [
  '上传标书',
  '定制大纲',
  '生成并支付',
  '优化内容',
  '定稿并下载',
];

export function Stepper({ currentStep }: StepperProps) {
  return (
    <nav aria-label="进度">
      <ol
        role="list"
        className="space-y-4 md:flex md:space-x-8 md:space-y-0"
      >
        {steps.map((stepName, index) => {
          const stepIndex = index + 1;
          const isCompleted = currentStep > stepIndex;
          const isCurrent = currentStep === stepIndex;

          return (
            <li key={stepName} className="md:flex-1">
              <div
                className={cn(
                  'group flex flex-col border-l-4 py-2 pl-4 transition-colors md:border-l-0 md:border-t-4 md:pl-0 md:pt-4',
                  isCompleted
                    ? 'border-primary'
                    : isCurrent
                    ? 'border-accent'
                    : 'border-border'
                )}
              >
                <span
                  className={cn(
                    'text-sm font-medium transition-colors',
                     isCompleted
                      ? 'text-primary'
                      : isCurrent
                      ? 'text-accent'
                      : 'text-muted-foreground'
                  )}
                >
                  第 {stepIndex} 步
                </span>
                <span className="text-sm font-medium">{stepName}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
