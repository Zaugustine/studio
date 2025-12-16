'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  FileUp,
  Loader2,
} from 'lucide-react';
import type { ProjectDetails } from '@/lib/types';
import { extractProjectDetails } from '@/ai/flows/extract-project-details-from-tender';
import { useToast } from '@/hooks/use-toast';
import mammoth from 'mammoth';

interface UploadTenderProps {
  onAnalysisComplete: (details: ProjectDetails) => void;
}

export function UploadTender({ onAnalysisComplete }: UploadTenderProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [fileName, setFileName] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0];
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const fileToText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' && mammoth) {
        reader.onload = (event) => {
          const arrayBuffer = event.target?.result;
          if (arrayBuffer) {
            mammoth.extractRawText({ arrayBuffer: arrayBuffer as ArrayBuffer })
              .then(result => resolve(result.value))
              .catch(reject);
          } else {
            reject(new Error("无法读取 .docx 文件。"));
          }
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
      } else if (file.type === 'application/pdf' || file.type === 'text/plain') {
         reader.onload = () => {
            resolve(reader.result as string);
         };
         reader.onerror = reject;
         reader.readAsText(file);
      } else {
        // Fallback for other text-based file types
        const reader = new FileReader();
        reader.onload = () => {
          resolve(reader.result as string);
        };
        reader.onerror = reject;
        reader.readAsText(file, "UTF-8");
      }
    });
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    
    try {
      const tenderDocumentText = await fileToText(file);
      const details = await extractProjectDetails({ tenderDocumentText });
      onAnalysisComplete(details); 
    } catch (error: any) {
      console.error("分析失败:", error);
      
      let description = "无法处理您的文件。请检查文件格式或稍后再试。";
      if (error.message && error.message.includes('429')) {
        description = "AI请求过于频繁，请稍等一分钟后再试。";
      }

      toast({
        variant: "destructive",
        title: "分析失败",
        description: description,
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>上传标书文件</CardTitle>
        <CardDescription>
          上传您的标书文件以自动提取关键项目细节。
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="tender-file">标书文件 (.pdf, .docx, .txt)</Label>
          <div className="flex gap-2">
            <Input
              id="tender-file"
              type="file"
              onChange={handleFileChange}
              className="cursor-pointer"
              accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,.txt"
            />
            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !file}
              className="bg-primary hover:bg-primary/90"
            >
              {isAnalyzing ? (
                <Loader2 className="animate-spin" />
              ) : (
                <FileUp />
              )}
              <span className="ml-2 hidden sm:inline">分析</span>
            </Button>
          </div>
          {fileName && (
            <p className="text-sm text-muted-foreground mt-2">
              {isAnalyzing ? `正在分析: ${fileName}...` : `准备分析: ${fileName}`}
            </p>
          )}
        </div>

        {isAnalyzing && (
          <div className="flex items-center justify-center p-8 space-x-2 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p>正在用AI分析文件，请稍候...</p>
          </div>
        )}

      </CardContent>
    </Card>
  );
}
