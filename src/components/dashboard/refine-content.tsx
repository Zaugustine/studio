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
import type { ProposalChapter } from '@/lib/types';
import { Textarea } from '../ui/textarea';
import { ScrollArea } from '../ui/scroll-area';
import { Bot, Loader2, Sparkles, User } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';

interface RefineContentProps {
  initialOutline: ProposalChapter[];
  onFinalize: (finalContent: ProposalChapter[]) => void;
}

const mockChaptersContent = {
  '1': 'Our proposed solution for the Innovate Inc. website revamp focuses on creating a modern, high-performance, and scalable digital presence. We will leverage a Next.js frontend for optimal speed and SEO, coupled with a headless CMS for flexible content management...',
  '2': 'We have thoroughly analyzed the requirements outlined in the tender document. Our approach directly addresses the need for a mobile-first design, improved user engagement, and seamless integration with existing marketing tools...',
  '3': 'The project will be built using a modern technology stack. The frontend will be developed using Next.js and React. State management will be handled by Zustand for simplicity and performance. For the backend, we propose a headless architecture using Strapi CMS...',
  '4': 'Our project plan is divided into four main phases: Discovery & Design, Development, Testing & QA, and Deployment & Launch. Each phase has clear deliverables and milestones, ensuring transparency and timely progress...',
  '5': 'Our team consists of seasoned professionals with extensive experience in web development, UI/UX design, and project management. Our lead developer has over 10 years of experience with enterprise-level applications...',
};

export function RefineContent({ initialOutline, onFinalize }: RefineContentProps) {
  const [chapters, setChapters] = useState<ProposalChapter[]>(
    initialOutline.map(c => ({...c, content: mockChaptersContent[c.id as keyof typeof mockChaptersContent] || c.content}))
  );
  const [selectedChapterId, setSelectedChapterId] = useState<string>(initialOutline[0].id);
  const [userInstruction, setUserInstruction] = useState('');
  const [isRefining, setIsRefining] = useState(false);

  const selectedChapter = chapters.find(c => c.id === selectedChapterId);

  const handleRefine = async () => {
    if (!userInstruction.trim() || !selectedChapter) return;
    setIsRefining(true);

    // Simulate AI refinement
    await new Promise(resolve => setTimeout(resolve, 1500));

    const refinedContent = `${selectedChapter.content}\n\n**AI Refinement based on: "${userInstruction}"**\nThis section has been updated to be more persuasive and to better highlight the cost-saving benefits of our approach, as requested.`;
    
    setChapters(chapters.map(c => c.id === selectedChapterId ? { ...c, content: refinedContent } : c));
    setUserInstruction('');
    setIsRefining(false);
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto">
      <Card className="lg:col-span-1 h-fit lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle>Proposal Chapters</CardTitle>
          <CardDescription>Select a chapter to refine.</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] pr-4">
            <RadioGroup value={selectedChapterId} onValueChange={setSelectedChapterId} className="gap-4">
              {chapters.map(chapter => (
                <div key={chapter.id} className="flex items-center space-x-2">
                   <RadioGroupItem value={chapter.id} id={`r-${chapter.id}`} />
                   <Label htmlFor={`r-${chapter.id}`} className="font-medium text-base cursor-pointer">{chapter.title}</Label>
                </div>
              ))}
            </RadioGroup>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>AI Content Refinement</CardTitle>
          <CardDescription>
            Use the chat below to give instructions to the AI for refining the selected chapter.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-lg font-semibold">{selectedChapter?.title}</Label>
            <ScrollArea className="h-80 w-full rounded-md border p-4 bg-secondary">
              <p className="whitespace-pre-wrap text-sm">{selectedChapter?.content}</p>
            </ScrollArea>
          </div>
          <div className="space-y-2">
            <Label htmlFor="instruction-input">Your Instructions</Label>
            <div className="relative">
              <Textarea
                id="instruction-input"
                placeholder={`e.g., "Make this section more persuasive" or "Add a paragraph about our security measures"`}
                value={userInstruction}
                onChange={(e) => setUserInstruction(e.target.value)}
                rows={3}
                className="pr-24"
              />
              <Button 
                onClick={handleRefine}
                disabled={isRefining || !userInstruction.trim()}
                className="absolute bottom-2 right-2 bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                {isRefining ? <Loader2 className="animate-spin" /> : <Sparkles />}
                <span className="ml-2 hidden sm:inline">Refine</span>
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={() => onFinalize(chapters)} className="ml-auto bg-primary hover:bg-primary/90">
            Finalize Proposal
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
