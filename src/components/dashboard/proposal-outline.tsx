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
import { Slider } from '@/components/ui/slider';

interface ProposalOutlineProps {
  onOutlineConfirmed: (outline: ProposalOutline) => void;
}

const mockOutline: ProposalOutline = [
  {
    id: '1',
    title: '执行摘要',
    directoryDepth: 2,
    wordCount: 500,
    content: '对拟议解决方案进行高层概述，强调为创新科技有限公司带来的价值主张和关键优势。',
  },
  {
    id: '2',
    title: '需求理解',
    directoryDepth: 3,
    wordCount: 800,
    content: '展示对公司网站改版项目的目标、挑战和成功标准的透彻理解。',
  },
  {
    id: '3',
    title: '拟议技术方案',
    directoryDepth: 4,
    wordCount: 2500,
    content: '详细说明技术方法，包括平台选择（例如，Vercel上的Next.js）、架构、关键功能和集成点。',
  },
  {
    id: '4',
    title: '项目时间表和里程碑',
    directoryDepth: 2,
    wordCount: 600,
    content: '一份详细的项目计划，包括阶段、关键可交付成果以及从启动到上线的实际时间表。',
  },
  {
    id: '5',
    title: '团队与公司简介',
    directoryDepth: 2,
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
  const [outline, setOutline] = useState<ProposalOutline>(mockOutline);
  const [targetPageCount, setTargetPageCount] = useState(Math.round(initialTotalWords / WORDS_PER_PAGE));
  const [styleSettings, setStyleSettings] = useState<StyleSettingsType>(defaultStyles);

  useEffect(() => {
    const totalWords = outline.reduce((sum, ch) => sum + ch.wordCount, 0);
    setTargetPageCount(Math.round(totalWords / WORDS_PER_PAGE));
  }, [outline]);


  const handleTitleChange = (id: string, newTitle: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, title: newTitle } : ch));
  }

  const handleContentChange = (id: string, newContent: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, content: newContent } : ch));
  }

  const handlePageCountChange = (id: string, newPageCount: number) => {
    setOutline(prevOutline => 
      prevOutline.map(ch => 
        ch.id === id ? { ...ch, wordCount: newPageCount * WORDS_PER_PAGE } : ch
      )
    );
  };
  
  const handleDirectoryDepthChange = (id: string, newDepth: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, directoryDepth: parseInt(newDepth, 10) } : ch));
  }
  
  const totalWords = outline.reduce((sum, ch) => sum + ch.wordCount, 0);

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>定制方案大纲</CardTitle>
        <CardDescription>
        审查并调整AI建议的方案大纲。您可以直接拖动滑块调整篇幅，或展开以编辑更多细节。
        </CardDescription>
        <div className="flex items-center gap-4 pt-4">
          <div className='space-y-2 w-40'>
            <Label htmlFor="target-pages">目标总页数 (约)</Label>
            <Input
              id="target-pages"
              type="number"
              value={targetPageCount}
              readOnly
              className="w-full font-bold text-lg"
            />
          </div>
          <div className="text-sm text-muted-foreground pt-7">
            <p>总字数: {totalWords} 字</p>
            <p>基于每页 {WORDS_PER_PAGE} 字估算</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" >
          {outline.map((chapter) => (
            <AccordionItem value={chapter.id} key={chapter.id}>
              <div className='flex items-center gap-4 px-2 py-2 group'>
                <AccordionTrigger className='text-lg hover:no-underline flex-1 py-0 px-2 rounded-sm data-[state=open]:bg-muted/50'>
                  <Input 
                      value={chapter.title} 
                      onChange={(e) => handleTitleChange(chapter.id, e.target.value)}
                      className="text-lg font-medium border-none focus-visible:ring-1 focus-visible:ring-ring bg-transparent"
                      onClick={(e) => e.stopPropagation()}
                    />
                </AccordionTrigger>
                <div className='flex items-center gap-3 w-48' onClick={(e) => e.stopPropagation()}>
                    <Slider
                      value={[Math.round(chapter.wordCount / WORDS_PER_PAGE)]}
                      onValueChange={(value) => handlePageCountChange(chapter.id, value[0])}
                      max={50}
                      step={1}
                      className="w-full"
                    />
                    <span className="text-sm font-medium text-muted-foreground whitespace-nowrap w-20 text-right">
                      {Math.round(chapter.wordCount / WORDS_PER_PAGE)} 页
                    </span>
                </div>
              </div>
              <AccordionContent className="space-y-4 pt-2 px-4 pb-4 border-t mt-2">
                <div className='space-y-2'>
                  <Label htmlFor={`content-${chapter.id}`}>章节描述</Label>
                  <Textarea
                    id={`content-${chapter.id}`}
                    value={chapter.content}
                    onChange={(e) => handleContentChange(chapter.id, e.target.value)}
                    rows={3}
                    className="text-base"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className='space-y-2'>
                    <Label htmlFor={`depth-${chapter.id}`}>预设目录层数</Label>
                    <Select 
                      value={String(chapter.directoryDepth)} 
                      onValueChange={(value) => handleDirectoryDepthChange(chapter.id, value)}
                    >
                      <SelectTrigger id={`depth-${chapter.id}`}>
                        <SelectValue placeholder="选择深度" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 层</SelectItem>
                        <SelectItem value="2">2 层</SelectItem>
                        <SelectItem value="3">3 层</SelectItem>
                        <SelectItem value="4">4 层</SelectItem>
                        <SelectItem value="5">5 层</SelectItem>
                      </SelectContent>
                    </Select>
                     <p className='text-xs text-muted-foreground'>这一章预计要有几层目录深度。</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline">
                    <Settings className="h-4 w-4" />
                    <span className="ml-2">样式设置</span>
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full max-w-md sm:max-w-lg">
               <StyleSettings settings={styleSettings} onSettingsChange={setStyleSettings} />
            </SheetContent>
        </Sheet>
        <Button
          onClick={() => onOutlineConfirmed(outline)}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          确认并生成
        </Button>
      </CardFooter>
    </Card>
  );
}
