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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { ProposalOutline } from '@/lib/types';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface ProposalOutlineProps {
  onOutlineConfirmed: (outline: ProposalOutline) => void;
}

const mockOutline: ProposalOutline = [
  {
    id: '1',
    title: 'Executive Summary',
    wordCount: 500,
    content: 'A high-level overview of the proposed solution, emphasizing the value proposition and key benefits for Innovate Inc.',
  },
  {
    id: '2',
    title: 'Understanding of Requirements',
    wordCount: 800,
    content: 'Demonstrate a thorough understanding of the project goals, challenges, and success criteria for the Corporate Website Revamp.',
  },
  {
    id: '3',
    title: 'Proposed Technical Solution',
    wordCount: 2500,
    content: 'Detail the technical approach, including platform choice (e.g., Next.js on Vercel), architecture, key features, and integration points.',
  },
  {
    id: '4',
    title: 'Project Timeline & Milestones',
    wordCount: 600,
    content: 'A detailed project plan with phases, key deliverables, and a realistic timeline from kickoff to launch.',
  },
  {
    id: '5',
    title: 'Team & Company Profile',
    wordCount: 700,
    content: 'Introduce the project team, their expertise, and relevant company experience in delivering similar projects.',
  },
];

export function ProposalOutline({ onOutlineConfirmed }: ProposalOutlineProps) {
  const [outline, setOutline] = useState<ProposalOutline>(mockOutline);

  const handleContentChange = (id: string, newContent: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, content: newContent } : ch));
  }
  
  const handleWordCountChange = (id: string, newWordCount: number) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, wordCount: newWordCount } : ch));
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Customize Proposal Outline</CardTitle>
        <CardDescription>
          Review and adjust the AI-suggested proposal outline. You can edit the description and set a target word count for each section.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" defaultValue="1">
          {outline.map((chapter) => (
            <AccordionItem value={chapter.id} key={chapter.id}>
              <AccordionTrigger className='text-lg'>
                {chapter.title}
                <span className="text-sm font-normal text-muted-foreground ml-auto pr-4">
                  {chapter.wordCount} words
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <div className='space-y-2'>
                  <Label htmlFor={`content-${chapter.id}`}>Section Description</Label>
                  <Textarea
                    id={`content-${chapter.id}`}
                    value={chapter.content}
                    onChange={(e) => handleContentChange(chapter.id, e.target.value)}
                    rows={4}
                    className="text-base"
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor={`wordcount-${chapter.id}`}>Target Word Count</Label>
                  <Input
                    id={`wordcount-${chapter.id}`}
                    type="number"
                    value={chapter.wordCount}
                    onChange={(e) => handleWordCountChange(chapter.id, parseInt(e.target.value, 10))}
                    className="w-40"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
      <CardFooter>
        <Button
          onClick={() => onOutlineConfirmed(outline)}
          className="ml-auto bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          Confirm & Generate
        </Button>
      </CardFooter>
    </Card>
  );
}
