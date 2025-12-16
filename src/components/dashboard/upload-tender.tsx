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

        {isAnalyzing && (
          <div className="flex items-center justify-center p-8 space-x-2 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p>正在用AI分析文件...</p>
          </div>
        )}

        {analysisResult && (
          <Alert variant="default" className="bg-secondary">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <AlertTitle>分析完成!</AlertTitle>
            <AlertDescription>
              在继续之前，请检查提取的信息。
            </AlertDescription>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start">
                <FileText className="mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">项目名称:</span>{' '}
                  {analysisResult.projectName}
                </div>
              </div>
              <div className="flex items-start">
                <Building className="mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">客户名称:</span>{' '}
                  {analysisResult.clientName}
                </div>
              </div>
              <div className="flex items-start">
                <Calendar className="mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">重要日期:</span>
                  <ul className="list-disc pl-5">
                    {analysisResult.importantDates.map((date, i) => (
                      <li key={i}>{date}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Alert>
        )}
      </CardContent>
      <CardFooter>
        <Button
          onClick={() => analysisResult && onAnalysisComplete(analysisResult)}
          disabled={!analysisResult}
          className="ml-auto bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          下一步: 定制大纲
        </Button>
      </CardFooter>
    </Card>
  );
}
