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
  '1': '我们为创新科技有限公司网站改版提出的解决方案，专注于创建一个现代化、高性能且可扩展的数字平台。我们将利用Next.js前端以实现最佳速度和SEO，并配合无头CMS进行灵活的内容管理...',
  '2': '我们已透彻分析招标文件中的各项要求。我们的方法直接解决了移动优先设计、提升用户参与度以及与现有营销工具无缝集成的需求...',
  '3': '该项目将采用现代技术栈构建。前端将使用Next.js和React开发。状态管理将由Zustand处理，以求简洁和性能。对于后端，我们建议采用使用Strapi CMS的无头架构...',
  '4': '我们的项目计划分为四个主要阶段：探索与设计、开发、测试与质量保证、以及部署与上线。每个阶段都有明确的可交付成果和里程碑，确保透明度和及时的进展...',
  '5': '我们的团队由经验丰富的专业人士组成，他们在Web开发、UI/UX设计和项目管理方面拥有广泛的经验。我们的首席开发人员在企业级应用方面拥有超过10年的经验...',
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

    const refinedContent = `${selectedChapter.content}\n\n**AI优化依据: "${userInstruction}"**\n根据您的要求，本节已更新，使其更具说服力，并更好地突出了我们方法的成本效益。`;
    
    setChapters(chapters.map(c => c.id === selectedChapterId ? { ...c, content: refinedContent } : c));
    setUserInstruction('');
    setIsRefining(false);
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto">
      <Card className="lg:col-span-1 h-fit lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle>方案章节</CardTitle>
          <CardDescription>选择一个章节进行优化。</CardDescription>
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
          <CardTitle>AI 内容优化</CardTitle>
          <CardDescription>
            使用下面的聊天框向AI发出指令，以优化所选章节。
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
            <Label htmlFor="instruction-input">您的指令</Label>
            <div className="relative">
              <Textarea
                id="instruction-input"
                placeholder={`例如：“让这段内容更有说服力” 或 “增加一段关于我们安全措施的内容”`}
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
                <span className="ml-2 hidden sm:inline">优化</span>
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={() => onFinalize(chapters)} className="ml-auto bg-primary hover:bg-primary/90">
            定稿方案
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
