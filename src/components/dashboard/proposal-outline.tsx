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
import type { ProposalOutline as ProposalOutlineType, StyleSettings as StyleSettingsType, PrincipleTemplate } from '@/lib/types';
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
import { Settings, Trash2, PlusCircle, Sparkles, Loader2, Copy } from 'lucide-react';
import { StyleSettings } from './style-settings';
import { Slider } from '@/components/ui/slider';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { PrincipleTemplateManager } from './principle-template-manager';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { refineProposalContent } from '@/ai/flows/refine-proposal-content';
import { useToast } from '@/hooks/use-toast';


interface ProposalOutlineProps {
  onOutlineGenerated: (outline: ProposalOutlineType) => void;
}

const mockOutline: ProposalOutlineType = [
  {
    id: '1',
    title: '执行摘要',
    directoryDepth: 2,
    wordCount: 500,
    content: '对拟议解决方案进行高层概述，强调为创新科技有限公司带来的价值主张和关键优势。',
    multiplier: 1,
  },
  {
    id: '2',
    title: '需求理解',
    directoryDepth: 3,
    wordCount: 800,
    content: '展示对公司网站改版项目的目标、挑战和成功标准的透彻理解。',
    multiplier: 1,
  },
  {
    id: '3',
    title: '拟议技术方案',
    directoryDepth: 4,
    wordCount: 2500,
    content: '详细说明技术方法，包括平台选择（例如，Vercel上的Next.js）、架构、关键功能和集成点。',
    multiplier: 1,
  },
  {
    id: '4',
    title: '项目时间表和里程碑',
    directoryDepth: 2,
    wordCount: 600,
    content: '一份详细的项目计划，包括阶段、关键可交付成果以及从启动到上线的实际时间表。',
    multiplier: 1,
  },
  {
    id: '5',
    title: '团队与公司简介',
    directoryDepth: 2,
    wordCount: 700,
    content: '介绍项目团队、他们的专业知识以及公司在交付类似项目方面的相关经验。',
    multiplier: 1,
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
  body: { font: '宋体', size: 12, linesPerPage: 30 },
};

const defaultPrincipleTemplates: PrincipleTemplate[] = [
    { id: 'tech', title: '技术领先型', content: '整体原则：在本次方案中，我们将重点突出我方的技术优势和创新能力。强调我们如何利用前沿技术（如AI、云计算、大数据等）来为客户解决问题，并带来超越预期的价值。确保方案的专业性、前瞻性和可行性。' },
    { id: 'economic', title: '经济实用型', content: '本次方案的核心是为客户提供最具性价比的解决方案。我们将重点阐述方案的成本效益、投资回报率（ROI）以及长期运营成本的节省。逻辑清晰地展示我们的定价优势，同时保证服务质量和项目交付。' },
    { id: 'security', title: '安全可靠型', content: '安全与可靠是本次方案的基石。我们将详细说明方案的系统稳定性、数据安全保障措施、风险控制体系和应急预案。向客户证明，选择我们就是选择了安心和稳定，确保其业务的连续性和数据的绝对安全。' },
];

export function ProposalOutline({ onOutlineGenerated }: ProposalOutlineProps) {
  const [outline, setOutline] = useState<ProposalOutlineType>(mockOutline);
  const [totalWords, setTotalWords] = useState(initialTotalWords);
  const [styleSettings, setStyleSettings] = useState<StyleSettingsType>(defaultStyles);
  const [principleTemplates, setPrincipleTemplates] = useState<PrincipleTemplate[]>([]);
  const [overallPrinciple, setOverallPrinciple] = useState('');
  
  // State for AI refinement dialog
  const [isRefineDialogOpen, setIsRefineDialogOpen] = useState(false);
  const [refiningChapter, setRefiningChapter] = useState<ProposalOutlineType[number] | null>(null);
  const [refineInstruction, setRefineInstruction] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  const [refinedContent, setRefinedContent] = useState('');
  const { toast } = useToast();


  useEffect(() => {
    try {
      const storedTemplates = localStorage.getItem('principleTemplates');
      if (storedTemplates) {
        setPrincipleTemplates(JSON.parse(storedTemplates));
      } else {
        setPrincipleTemplates(defaultPrincipleTemplates);
      }
    } catch (error) {
      console.error("Failed to load templates from localStorage", error);
      setPrincipleTemplates(defaultPrincipleTemplates);
    }
  }, []);

  useEffect(() => {
    try {
        if (principleTemplates.length > 0) {
            localStorage.setItem('principleTemplates', JSON.stringify(principleTemplates));
        }
    } catch (error) {
        console.error("Failed to save templates to localStorage", error);
    }
    if (!overallPrinciple && principleTemplates.length > 0) {
        setOverallPrinciple(principleTemplates[0].content);
    }
  }, [principleTemplates, overallPrinciple]);


  useEffect(() => {
    const newTotalWords = outline.reduce((sum, ch) => sum + ch.wordCount, 0);
    setTotalWords(newTotalWords);
  }, [outline]);


  const handleTitleChange = (id: string, newTitle: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, title: newTitle } : ch));
  }

  const handleContentChange = (id: string, newContent: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, content: newContent } : ch));
  }

  const handleSliderChange = (id: string, sliderValue: number) => {
    setOutline(prevOutline => 
      prevOutline.map(ch => {
        if (ch.id === id) {
          const newWordCount = sliderValue * ch.multiplier * WORDS_PER_PAGE;
          return { ...ch, wordCount: newWordCount };
        }
        return ch;
      })
    );
  };

  const handlePageCountChange = (id: string, newPageCount: string) => {
    const pages = parseInt(newPageCount, 10);
    if (isNaN(pages) || pages < 0) return;

    setOutline(prevOutline => 
      prevOutline.map(ch => 
        ch.id === id ? { ...ch, wordCount: pages * WORDS_PER_PAGE } : ch
      )
    );
  };
  
  const handleMultiplierChange = (id: string, newMultiplier: string) => {
     setOutline(prevOutline => {
      const currentChapter = prevOutline.find(ch => ch.id === id);
      if (!currentChapter) return prevOutline;

      const newMult = parseInt(newMultiplier, 10);
      const newWordCount = currentChapter.wordCount;
      
      return prevOutline.map(ch => 
        ch.id === id ? { ...ch, multiplier: newMult, wordCount: newWordCount } : ch
      );
    });
  }

  const handleDirectoryDepthChange = (id: string, newDepth: string) => {
    setOutline(outline.map(ch => ch.id === id ? { ...ch, directoryDepth: parseInt(newDepth, 10) } : ch));
  }
  
  const handleAddChapter = () => {
    const newChapter = {
      id: Date.now().toString(),
      title: '新章节',
      directoryDepth: 2,
      wordCount: 500,
      content: '请填写本章的描述...',
      multiplier: 1,
    };
    setOutline([...outline, newChapter]);
  };

  const handleDeleteChapter = (id: string) => {
    setOutline(outline.filter(ch => ch.id !== id));
  };
  
  const handleOpenRefineDialog = (chapter: ProposalOutlineType[number]) => {
    setRefiningChapter(chapter);
    setRefinedContent('');
    setRefineInstruction('');
    setIsRefineDialogOpen(true);
  };

  const handleRefineContent = async () => {
    if (!refiningChapter || !refineInstruction) return;
    setIsRefining(true);
    setRefinedContent('');
    try {
      const result = await refineProposalContent({
        chapterContent: refiningChapter.content,
        userInstructions: refineInstruction,
        proposalOutline: JSON.stringify(outline.map(o => ({title: o.title, content: o.content}))),
      });
      setRefinedContent(result.refinedContent);
    } catch (error) {
      console.error("Content refinement failed:", error);
      toast({
        variant: "destructive",
        title: "内容优化失败",
        description: "调用AI服务时出错，请稍后再试。",
      });
    } finally {
      setIsRefining(false);
    }
  };
  
  const handleCopyRefinedContent = () => {
    if (!refinedContent) return;
    navigator.clipboard.writeText(refinedContent).then(() => {
       toast({
        title: "复制成功",
        description: "已将优化后的内容复制到剪贴板。",
      });
    }, (err) => {
      toast({
        variant: "destructive",
        title: "复制失败",
        description: "无法将内容复制到剪贴板。",
      });
    });
  };
  
  const targetPageCount = Math.round(totalWords / WORDS_PER_PAGE);

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>定制方案大纲</CardTitle>
        <CardDescription>
        审查并调整AI建议的方案大纲。您可以直接拖动滑块调整篇幅，或展开以编辑更多细节。
        </CardDescription>

        <div className='space-y-4 pt-4'>
           <div className="space-y-2">
            <div className='flex justify-between items-center'>
              <Label htmlFor="overall-principle">内容生成总纲</Label>
               <PrincipleTemplateManager
                templates={principleTemplates}
                onTemplatesChange={setPrincipleTemplates}
                onSelectTemplate={(template) => setOverallPrinciple(template.content)}
              />
            </div>
            
            <Textarea
              id="overall-principle"
              value={overallPrinciple}
              onChange={(e) => setOverallPrinciple(e.target.value)}
              placeholder="例如：本次方案重点突出我方的技术优势和创新能力..."
              rows={4}
            />
          </div>
          <div className="flex items-center gap-4">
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
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" >
          {outline.map((chapter) => {
            const finalPageCount = Math.round(chapter.wordCount / WORDS_PER_PAGE);
            const sliderValue = chapter.multiplier > 0 ? Math.round(finalPageCount / chapter.multiplier) : 0;

            return (
              <AccordionItem value={chapter.id} key={chapter.id}>
                <div className='flex items-center gap-2 px-2 py-2 group'>
                  <AccordionTrigger className='text-lg hover:no-underline flex-1 py-0 px-2 rounded-sm data-[state=open]:bg-muted/50'>
                    <Input 
                        value={chapter.title} 
                        onChange={(e) => handleTitleChange(chapter.id, e.target.value)}
                        className="text-lg font-medium border-none focus-visible:ring-1 focus-visible:ring-ring bg-transparent"
                        onClick={(e) => e.stopPropagation()}
                      />
                  </AccordionTrigger>
                  <div className='flex items-center gap-2 w-[22rem]' onClick={(e) => e.stopPropagation()}>
                      <Slider
                        value={[sliderValue]}
                        onValueChange={(value) => handleSliderChange(chapter.id, value[0])}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                      <Select value={String(chapter.multiplier)} onValueChange={(val) => handleMultiplierChange(chapter.id, val)}>
                          <SelectTrigger className="w-[70px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="1">x1</SelectItem>
                              <SelectItem value="5">x5</SelectItem>
                              <SelectItem value="10">x10</SelectItem>
                          </SelectContent>
                      </Select>
                      <div className="relative w-24">
                        <Input
                          type="number"
                          value={finalPageCount}
                          onChange={(e) => handlePageCountChange(chapter.id, e.target.value)}
                          className="w-full pr-7 text-right [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">
                          页
                        </span>
                      </div>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                           <Button variant="ghost" size="icon" className='h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10'>
                            <Trash2 className='h-4 w-4'/>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>确定要删除此章节吗？</AlertDialogTitle>
                            <AlertDialogDescription>
                              此操作无法撤销。这将永久删除章节“{chapter.title}”及其所有内容。
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>取消</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteChapter(chapter.id)} className="bg-destructive hover:bg-destructive/90">删除</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                  </div>
                </div>
                <AccordionContent className="space-y-4 pt-2 px-4 pb-4 border-t mt-2">
                  <div className='space-y-2'>
                    <div className="flex justify-between items-center">
                      <Label htmlFor={`content-${chapter.id}`}>章节描述</Label>
                      <Button variant="ghost" size="sm" onClick={() => handleOpenRefineDialog(chapter)}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        AI润色
                      </Button>
                    </div>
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
            )
          })}
        </Accordion>
      </CardContent>
      <CardFooter className="flex justify-between gap-2">
        <Button variant="outline" onClick={handleAddChapter}>
          <PlusCircle className="mr-2 h-4 w-4" />
          添加新章节
        </Button>
        <div className="flex justify-end gap-2">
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
              onClick={() => onOutlineGenerated(outline)}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              生成方案
            </Button>
        </div>
      </CardFooter>
      
       <Dialog open={isRefineDialogOpen} onOpenChange={setIsRefineDialogOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>AI 章节描述润色</DialogTitle>
            <DialogDescription>
              优化【{refiningChapter?.title}】的章节描述。输入您的指令，AI将生成优化建议。
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>当前描述</Label>
              <Textarea readOnly value={refiningChapter?.content} rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="refine-instruction">您的指令</Label>
              <Textarea
                id="refine-instruction"
                placeholder="例如：让这段话听起来更专业、更有说服力。"
                value={refineInstruction}
                onChange={(e) => setRefineInstruction(e.target.value)}
                rows={2}
              />
            </div>
             {isRefining && (
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>正在生成中...</span>
              </div>
            )}
            {refinedContent && (
              <div className="space-y-2">
                <div className='flex items-center justify-between'>
                    <Label>优化后描述</Label>
                    <Button variant="ghost" size="sm" onClick={handleCopyRefinedContent}>
                        <Copy className="mr-2 h-4 w-4" />
                        复制
                    </Button>
                </div>
                <Textarea readOnly value={refinedContent} rows={5} className="bg-secondary" />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRefineDialogOpen(false)}>取消</Button>
            <Button onClick={handleRefineContent} disabled={isRefining || !refineInstruction}>
              {isRefining ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              生成
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
