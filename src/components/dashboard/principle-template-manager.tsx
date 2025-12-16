'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BookUser, PlusCircle, Trash2, Edit, ChevronDown, Check } from 'lucide-react';
import type { PrincipleTemplate } from '@/lib/types';

interface PrincipleTemplateManagerProps {
  templates: PrincipleTemplate[];
  onTemplatesChange: (templates: PrincipleTemplate[]) => void;
  onSelectTemplate: (template: PrincipleTemplate) => void;
}

export function PrincipleTemplateManager({
  templates,
  onTemplatesChange,
  onSelectTemplate,
}: PrincipleTemplateManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<PrincipleTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleAddNew = () => {
    setEditingTemplate({ id: Date.now().toString(), title: '', content: '' });
    setIsEditing(true);
  };

  const handleEdit = (template: PrincipleTemplate) => {
    setEditingTemplate({ ...template });
    setIsEditing(true);
  };
  
  const handleSave = () => {
    if (!editingTemplate) return;

    if (templates.some(t => t.id === editingTemplate.id)) {
      onTemplatesChange(templates.map(t => t.id === editingTemplate.id ? editingTemplate : t));
    } else {
      onTemplatesChange([...templates, editingTemplate]);
    }
    
    setEditingTemplate(null);
    setIsEditing(false);
  };
  
  const handleDelete = (id: string) => {
    onTemplatesChange(templates.filter(t => t.id !== id));
  }

  const renderEditView = () => (
    <>
      <DialogHeader>
        <DialogTitle>{editingTemplate?.id && templates.some(t => t.id === editingTemplate.id) ? '编辑模板' : '创建新模板'}</DialogTitle>
        <DialogDescription>为您的内容生成总纲创建或修改一个模板。</DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="title" className="text-right">
            标题
          </Label>
          <Input
            id="title"
            value={editingTemplate?.title || ''}
            onChange={(e) => setEditingTemplate(prev => prev ? {...prev, title: e.target.value} : null)}
            className="col-span-3"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="content" className="text-right">
            内容
          </Label>
          <Textarea
            id="content"
            value={editingTemplate?.content || ''}
            onChange={(e) => setEditingTemplate(prev => prev ? {...prev, content: e.target.value} : null)}
            className="col-span-3"
            rows={6}
          />
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => setIsEditing(false)}>返回</Button>
        <Button onClick={handleSave}>保存</Button>
      </DialogFooter>
    </>
  );

  const renderListView = () => (
    <>
      <DialogHeader>
        <DialogTitle>管理总纲模板</DialogTitle>
        <DialogDescription>
          在这里查看、编辑或删除您的模板。
        </DialogDescription>
      </DialogHeader>
      <div className="py-4 space-y-2">
        {templates.map(template => (
          <div key={template.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted">
            <span className="font-medium">{template.title}</span>
            <div className='flex gap-2'>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(template)}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(template.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <DialogFooter className='sm:justify-between'>
        <Button variant="outline" onClick={handleAddNew}>
            <PlusCircle className="mr-2 h-4 w-4" />
            添加新模板
        </Button>
        <DialogClose asChild>
            <Button>完成</Button>
        </DialogClose>
      </DialogFooter>
    </>
  );

  return (
    <div className='flex items-center gap-2'>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                 <Button variant="outline">
                    <BookUser />
                    <span className="ml-2">选择模板</span>
                    <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {templates.map(template => (
                <DropdownMenuItem key={template.id} onSelect={() => onSelectTemplate(template)}>
                    {template.title}
                </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm">管理</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]" onInteractOutside={(e) => {
                if(isEditing) e.preventDefault();
            }}>
                {isEditing ? renderEditView() : renderListView()}
            </DialogContent>
        </Dialog>
    </div>
  );
}