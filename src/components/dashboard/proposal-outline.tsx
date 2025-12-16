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
    title: '执行摘要',
    wordCount: 500,
    content: '对拟议解决方案进行高层概述，强调为创新科技有限公司带来的价值主张和关键优势。',
  },
  {
    id: '2',
    title: '需求理解',
    wordCount: 800,
    content: '展示对公司网站改版项目的目标、挑战和成功标准的透彻理解。',
  },
  {
    id: '3',
    title: '拟议技术方案',
    wordCount: 2500,
    content: '详细说明技术方法，包括平台选择（例如，Vercel上的Next.js）、架构、关键功能和集成点。',
  },
  {
    id: '4',
    title: '项目时间表和里程碑',
    wordCount: 600,
    content: '一份详细的项目计划，包括阶段、关键可交付成果以及从启动到上线的实际时间表。',
  },
  {
    id: '5',
    title: '团队与公司简介',
    wordCount: 700,
    content: '介绍项目团队、他们的专业知识以及公司在交付类似项目方面的相关经验。',
  },
];

export function ProposalOutline({ onOutlineConfirmed }: ProposalOutlineProps) {
  const [outline, setOutline] = useState<ProposalOutline>(mockOutline);

  const handleTitleChange = (id: string, newTitle: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, title: newTitle } : ch));
  }

  const handleContentChange = (id: string, newContent: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, content: newContent } : ch));
  }
  
  const handleWordCountChange = (id: string, newWordCount: number) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, wordCount: newWordCount } : ch));
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>定制方案大纲</CardTitle>
        <CardDescription>
          审查并调整AI建议的方案大纲。您可以编辑每个部分的标题、描述并设置目标字数。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" defaultValue="1">
          {outline.map((chapter) => (
            <AccordionItem value={chapter.id} key={chapter.id}>
              <AccordionTrigger className='text-lg hover:no-underline [&[data-state=open]]:bg-muted/50 rounded-sm px-2'>
                 <Input 
                    value={chapter.title} 
                    onChange={(e) => handleTitleChange(chapter.id, e.target.value)}
                    className="text-lg font-medium border-none focus-visible:ring-1 focus-visible:ring-ring bg-transparent"
                    onClick={(e) => e.stopPropagation()} // 防止点击输入框时折叠/展开
                  />
                <span className="text-sm font-normal text-muted-foreground ml-auto pr-2 whitespace-nowrap">
                  {chapter.wordCount} 字
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <div className='space-y-2'>
                  <Label htmlFor={`content-${chapter.id}`}>章节描述</Label>
                  <Textarea
                    id={`content-${chapter.id}`}
                    value={chapter.content}
                    onChange={(e) => handleContentChange(chapter.id, e.target.value)}
                    rows={4}
                    className="text-base"
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor={`wordcount-${chapter.id}`}>目标字数</Label>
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
          确认并生成
        </Button>
      </CardFooter>
    </Card>
  );
}
