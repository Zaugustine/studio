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
  CheckCircle2,
  FileText,
  Calendar,
  Building,
} from 'lucide-react';
import type { ProjectDetails } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { extractProjectDetails } from '@/ai/flows/extract-project-details-from-tender';
import { useToast } from '@/hooks/use-toast';

interface UploadTenderProps {
  onAnalysisComplete: (details: ProjectDetails) => void;
}

export function UploadTender({ onAnalysisComplete }: UploadTenderProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ProjectDetails | null>(
    null
  );
  const [fileName, setFileName] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0];
      setFileName(selectedFile.name);
      setFile(selectedFile);
      setAnalysisResult(null);
    }
  };

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const tenderDocumentDataUri = await fileToDataUri(file);
      const details = await extractProjectDetails({ tenderDocumentDataUri });
      setAnalysisResult(details);
      // Automatically proceed to the next step on success
      onAnalysisComplete(details); 
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "分析失败",
        description: "无法处理您的文件。请检查文件格式或稍后再试。",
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
          <Label htmlFor="tender-file">标书文件 (.pdf, .docx)</Label>
          <div className="flex gap-2">
            <Input
              id="tender-file"
              type="file"
              onChange={handleFileChange}
              className="cursor-pointer"
              accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            />
            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !fileName}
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
          {fileName && !isAnalyzing && !analysisResult && (
            <p className="text-sm text-muted-foreground mt-2">
              准备分析: {fileName}
            </p>
          )}
        </div>

        {(isAnalyzing || analysisResult) && (
          <div className="flex items-center justify-center p-8 space-x-2 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p>正在用AI分析文件，请稍候...</p>
          </div>
        )}

      </CardContent>
    </Card>
  );
}
