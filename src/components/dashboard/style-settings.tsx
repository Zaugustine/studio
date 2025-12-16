'use client';

import {
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { StyleSettings } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';

interface StyleSettingsProps {
  settings: StyleSettings;
  onSettingsChange: (settings: StyleSettings) => void;
}

const fonts = ['宋体', '黑体', '楷体', '仿宋', '微软雅黑', 'Arial', 'Times New Roman'];
const numberingStyles = ['1, 2, 3...', '1.1, 1.2, 1.3...', '1.1.1, 1.1.2...', 'a, b, c...', '(1), (2), (3)...', '一, 二, 三...', '(一), (二), (三)...', '无编号'];

export function StyleSettings({ settings, onSettingsChange }: StyleSettingsProps) {
  const handleLevelChange = (level: string, key: 'font' | 'size' | 'numbering', value: string | number) => {
    const newSettings = { ...settings };
    (newSettings.levels[level] as any)[key] = value;
    onSettingsChange(newSettings);
  };

  const handleBodyChange = (key: 'font' | 'size' | 'linesPerPage', value: string | number) => {
    const newSettings = { ...settings, body: { ...settings.body, [key]: value } };
    onSettingsChange(newSettings);
  };

  return (
    <div className="flex flex-col h-full">
      <SheetHeader>
        <SheetTitle>格式与样式设置</SheetTitle>
        <SheetDescription>
          在这里为您的方案文档定义全局的字体、字号和编号样式。
        </SheetDescription>
      </SheetHeader>
      <ScrollArea className="flex-1 my-4 pr-6">
        <div className="space-y-6">
          <Accordion type="multiple" defaultValue={['body', 'level-1']} className="w-full">
             <AccordionItem value="body">
              <AccordionTrigger>正文</AccordionTrigger>
              <AccordionContent className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="font-body">字体</Label>
                      <Select
                        value={settings.body.font}
                        onValueChange={(value) => handleBodyChange('font', value)}
                      >
                        <SelectTrigger id="font-body">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {fonts.map(font => <SelectItem key={font} value={font}>{font}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="size-body">字号 (pt)</Label>
                      <Input
                        id="size-body"
                        type="number"
                        value={settings.body.size}
                        onChange={(e) => handleBodyChange('size', parseInt(e.target.value, 10))}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="lines-per-page">每页行数</Label>
                      <Input
                        id="lines-per-page"
                        type="number"
                        value={settings.body.linesPerPage}
                        onChange={(e) => handleBodyChange('linesPerPage', parseInt(e.target.value, 10))}
                      />
                    </div>
              </AccordionContent>
            </AccordionItem>
            {Object.entries(settings.levels).map(([level, config]) => (
              <AccordionItem value={`level-${level}`} key={level}>
                <AccordionTrigger>第 {level} 级标题</AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`font-level-${level}`}>字体</Label>
                      <Select
                        value={config.font}
                        onValueChange={(value) => handleLevelChange(level, 'font', value)}
                      >
                        <SelectTrigger id={`font-level-${level}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {fonts.map(font => <SelectItem key={font} value={font}>{font}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`size-level-${level}`}>字号 (pt)</Label>
                      <Input
                        id={`size-level-${level}`}
                        type="number"
                        value={config.size}
                        onChange={(e) => handleLevelChange(level, 'size', parseInt(e.target.value, 10))}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`numbering-level-${level}`}>自动编号</Label>
                    <Select
                      value={config.numbering}
                      onValueChange={(value) => handleLevelChange(level, 'numbering', value)}
                    >
                      <SelectTrigger id={`numbering-level-${level}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {numberingStyles.map(style => <SelectItem key={style} value={style}>{style}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </ScrollArea>
      <SheetFooter>
        <SheetClose asChild>
          <Button type="button">完成</Button>
        </SheetClose>
      </SheetFooter>
    </div>
  );
}
