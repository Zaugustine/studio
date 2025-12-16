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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { ProposalOutline as ProposalOutlineType } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft } from 'lucide-react';

interface ConfirmProposalProps {
  initialOutline: ProposalOutlineType;
  onOutlineConfirmed: (outline: ProposalOutlineType) => void;
  onGoBack: () => void;
}

// Function to generate variations of the outline
const generateOutlineVariations = (baseOutline: ProposalOutlineType): ProposalOutlineType[] => {
  // Variation 1: More focus on technical details
  const techFocused = baseOutline.map(chapter => {
    if (chapter.title.includes('技术')) {
      return { ...chapter, wordCount: Math.round(chapter.wordCount * 1.2), content: `[技术强化] ${chapter.content}` };
    }
    if (chapter.title.includes('摘要') || chapter.title.includes('公司简介')) {
      return { ...chapter, wordCount: Math.round(chapter.wordCount * 0.9) };
    }
    return chapter;
  });

  // Variation 2: More focus on business value and timeline
  const businessFocused = baseOutline.map(chapter => {
    if (chapter.title.includes('时间表') || chapter.title.includes('摘要')) {
      return { ...chapter, wordCount: Math.round(chapter.wordCount * 1.3), content: `[商务强化] ${chapter.content}` };
    }
    if (chapter.title.includes('技术')) {
      return { ...chapter, wordCount: Math.round(chapter.wordCount * 0.8) };
    }
    return chapter;
  });

  return [baseOutline, techFocused, businessFocused];
};


export function ConfirmProposal({ initialOutline, onOutlineConfirmed, onGoBack }: ConfirmProposalProps) {
  const [outlineVariations] = useState(() => generateOutlineVariations(initialOutline));
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);

  const handleConfirm = () => {
    onOutlineConfirmed(outlineVariations[selectedTabIndex]);
  };
  
  const WORDS_PER_PAGE = 500;

  // Helper to apply indentation based on directory depth
  const getIndentation = (depth: number) => {
    if (depth <= 1) return {};
    return { paddingLeft: `${(depth - 1) * 2}rem` };
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>确认方案大纲</CardTitle>
        <CardDescription>
          我们为您生成了几个不同侧重点的大纲草案。请选择最符合您需求的一个。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="draft-0" onValueChange={(value) => setSelectedTabIndex(parseInt(value.split('-')[1], 10))}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="draft-0">标准方案</TabsTrigger>
            <TabsTrigger value="draft-1">技术强化方案</TabsTrigger>
            <TabsTrigger value="draft-2">商务强化方案</TabsTrigger>
          </TabsList>
          {outlineVariations.map((outline, index) => (
            <TabsContent key={index} value={`draft-${index}`}>
              <Card className="mt-4">
                <CardContent className="p-4">
                  <ScrollArea className="h-[500px] pr-4">
                    <Accordion type="multiple" defaultValue={outline.map(c => c.id)} className="w-full">
                      {outline.map((chapter) => (
                        <AccordionItem value={chapter.id} key={`${index}-${chapter.id}`}>
                          <AccordionTrigger 
                            className='text-lg hover:no-underline'
                            style={getIndentation(chapter.directoryDepth)}
                          >
                            <span className="flex items-center">
                              {chapter.directoryDepth > 1 && <span className="mr-2 text-muted-foreground">└─</span>}
                              {chapter.title}
                            </span>
                            <span className="text-sm font-normal text-muted-foreground ml-auto pr-4">
                                约 {Math.round(chapter.wordCount / WORDS_PER_PAGE)} 页
                            </span>
                          </AccordionTrigger>
                          <AccordionContent 
                            className="space-y-4 pt-2 px-4 pb-4 border-t mt-2"
                            style={getIndentation(chapter.directoryDepth)}
                          >
                            <p className="text-muted-foreground">{chapter.content}</p>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
      <CardFooter className='justify-between'>
        <Button onClick={onGoBack} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回修改
        </Button>
        <Button
          onClick={handleConfirm}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          确认方案并进入下一步
        </Button>
      </CardFooter>
    </Card>
  );
}
