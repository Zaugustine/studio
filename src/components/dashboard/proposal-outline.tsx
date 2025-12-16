'use client';
import { useState, useEffect } from 'react';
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
import type { ProposalOutline, StyleSettings as StyleSettingsType } from '@/lib/types';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Settings } from 'lucide-react';
import { StyleSettings } from './style-settings';

interface ProposalOutlineProps {
  onOutlineConfirmed: (outline: ProposalOutline) => void;
}

const mockOutline: ProposalOutline = [
  {
    id: '1',
    title: '执行摘要',
    level: 1,
    wordCount: 500,
    content: '对拟议解决方案进行高层概述，强调为创新科技有限公司带来的价值主张和关键优势。',
  },
  {
    id: '2',
    title: '需求理解',
    level: 1,
    wordCount: 800,
    content: '展示对公司网站改版项目的目标、挑战和成功标准的透彻理解。',
  },
  {
    id: '3',
    title: '拟议技术方案',
    level: 1,
    wordCount: 2500,
    content: '详细说明技术方法，包括平台选择（例如，Vercel上的Next.js）、架构、关键功能和集成点。',
  },
  {
    id: '4',
    title: '项目时间表和里程碑',
    level: 1,
    wordCount: 600,
    content: '一份详细的项目计划，包括阶段、关键可交付成果以及从启动到上线的实际时间表。',
  },
  {
    id: '5',
    title: '团队与公司简介',
    level: 1,
    wordCount: 700,
    content: '介绍项目团队、他们的专业知识以及公司在交付类似项目方面的相关经验。',
  },
];

const WORDS_PER_PAGE = 500;
const initialTotalWords = mockOutline.reduce((sum, ch) => sum + ch.wordCount, 0);

const defaultStyles: StyleSettingsType = {
  levels: {
    '1': { font: '黑体', size: 16, numbering: '1, 2, 3...' },
    '2': { font: '黑体', size: 14, numbering: '1.1, 1.2, 1.3...' },
    '3': { font: '黑体', size: 12, numbering: '1.1.1, 1.1.2...' },
    '4': { font: '宋体', size: 12, numbering: '(1), (2), (3)...' },
    '5': { font: '宋体', size: 12, numbering: 'a, b, c...' },
  },
  body: { font: '宋体', size: 12 },
};

export function ProposalOutline({ onOutlineConfirmed }: ProposalOutlineProps) {
  const [outline, setOutline] = useState<ProposalOutline>(
    mockOutline.map(ch => ({ ...ch, weight: ch.wordCount / initialTotalWords }))
  );
  const [targetPageCount, setTargetPageCount] = useState(Math.round(initialTotalWords / WORDS_PER_PAGE));
  const [styleSettings, setStyleSettings] = useState<StyleSettingsType>(defaultStyles);


  useEffect(() => {
    const totalWords = targetPageCount * WORDS_PER_PAGE;
    setOutline(prevOutline => 
      prevOutline.map(ch => ({
        ...ch,
        wordCount: Math.round(totalWords * (ch.weight || 1 / prevOutline.length))
      }))
    );
  }, [targetPageCount]);

  const handleTitleChange = (id: string, newTitle: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, title: newTitle } : ch));
  }

  const handleContentChange = (id: string, newContent: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, content: newContent } : ch));
  }
  
  const handleWordCountChange = (id: string, newWordCount: number) => {
    const oldTotal = outline.reduce((sum, ch) => sum + ch.wordCount, 0);
    const changedChapter = outline.find(ch => ch.id === id);
    if (!changedChapter) return;

    const oldWordCount = changedChapter.wordCount;
    const diff = newWordCount - oldWordCount;

    setOutline(prevOutline => {
      const newTotal = oldTotal + diff;
      setTargetPageCount(Math.round(newTotal / WORDS_PER_PAGE));
      
      return prevOutline.map(ch => {
        if (ch.id === id) {
          return { ...ch, wordCount: newWordCount };
        }
        return ch;
      });
    });
  }
  
  const handleLevelChange = (id: string, newLevel: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, level: parseInt(newLevel, 10) } : ch));
  }
  
  const totalWords = outline.reduce((sum, ch) => sum + ch.wordCount, 0);

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>定制方案大纲</CardTitle>
                <CardDescription>
                审查并调整AI建议的方案大纲。您可以设定总页数以自动分配各章节字数，或单独调整。
                </CardDescription>
            </div>
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Settings className="h-4 w-4" />
                        <span className="sr-only">样式设置</span>
                    </Button>
                </SheetTrigger>
                <SheetContent className="w-full max-w-md sm:max-w-lg">
                   <StyleSettings settings={styleSettings} onSettingsChange={setStyleSettings} />
                </SheetContent>
            </Sheet>
        </div>
        <div className="flex items-center gap-4 pt-4">
          <div className='space-y-2 w-40'>
            <Label htmlFor="target-pages">目标总页数 (约)</Label>
            <Input
              id="target-pages"
              type="number"
              value={targetPageCount}
              onChange={(e) => setTargetPageCount(parseInt(e.target.value, 10) || 0)}
              className="w-full"
            />
          </div>
          <div className="text-sm text-muted-foreground pt-7">
            <p>总字数: {totalWords} 字</p>
            <p>基于每页 {WORDS_PER_PAGE} 字估算</p>
          </div>
        </div>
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
                    onClick={(e) => e.stopPropagation()}
                  />
                <span className="text-sm font-normal text-muted-foreground ml-auto pr-2 whitespace-nowrap">
                  {chapter.wordCount} 字
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2 px-2">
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
                <div className="grid grid-cols-2 gap-4">
                  <div className='space-y-2'>
                    <Label htmlFor={`level-${chapter.id}`}>标题级别</Label>
                    <Select 
                      value={String(chapter.level)} 
                      onValueChange={(value) => handleLevelChange(chapter.id, value)}
                    >
                      <SelectTrigger id={`level-${chapter.id}`}>
                        <SelectValue placeholder="选择级别" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">一级标题</SelectItem>
                        <SelectItem value="2">二级标题</SelectItem>
                        <SelectItem value="3">三级标题</SelectItem>
                        <SelectItem value="4">四级标题</SelectItem>
                        <SelectItem value="5">五级标题</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className='space-y-2'>
                    <Label htmlFor={`wordcount-${chapter.id}`}>目标字数</Label>
                    <Input
                      id={`wordcount-${chapter.id}`}
                      type="number"
                      value={chapter.wordCount}
                      onChange={(e) => handleWordCountChange(chapter.id, parseInt(e.target.value, 10))}
                      className="w-full"
                    />
                  </div>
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
