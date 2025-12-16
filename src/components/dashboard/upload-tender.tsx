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

interface UploadTenderProps {
  onAnalysisComplete: (details: ProjectDetails) => void;
}

export function UploadTender({ onAnalysisComplete }: UploadTenderProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ProjectDetails | null>(
    null
  );
  const [fileName, setFileName] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFileName(event.target.files[0].name);
    }
  };

  const handleAnalyze = async () => {
    if (!fileName) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Simulate AI analysis delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mocked response from `extractProjectDetails` AI flow
    const mockDetails: ProjectDetails = {
      projectName: 'Corporate Website Revamp',
      clientName: 'Innovate Inc.',
      importantDates: ['Submission Deadline: 2024-08-15', 'Q&A Period Ends: 2024-08-01'],
    };

    setAnalysisResult(mockDetails);
    setIsAnalyzing(false);
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Upload Tender Document</CardTitle>
        <CardDescription>
          Upload your tender document to automatically extract key project details.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="tender-file">Tender Document (.pdf, .docx)</Label>
          <div className="flex gap-2">
            <Input
              id="tender-file"
              type="file"
              onChange={handleFileChange}
              className="cursor-pointer"
              accept=".pdf,.doc,.docx"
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
              <span className="ml-2 hidden sm:inline">Analyze</span>
            </Button>
          </div>
          {fileName && !isAnalyzing && !analysisResult && (
            <p className="text-sm text-muted-foreground mt-2">
              Ready to analyze: {fileName}
            </p>
          )}
        </div>

        {isAnalyzing && (
          <div className="flex items-center justify-center p-8 space-x-2 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p>Analyzing document with AI...</p>
          </div>
        )}

        {analysisResult && (
          <Alert variant="default" className="bg-secondary">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <AlertTitle>Analysis Complete!</AlertTitle>
            <AlertDescription>
              Please review the extracted information before proceeding.
            </AlertDescription>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start">
                <FileText className="mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Project Name:</span>{' '}
                  {analysisResult.projectName}
                </div>
              </div>
              <div className="flex items-start">
                <Building className="mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Client Name:</span>{' '}
                  {analysisResult.clientName}
                </div>
              </div>
              <div className="flex items-start">
                <Calendar className="mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Important Dates:</span>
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
          Next: Customize Outline
        </Button>
      </CardFooter>
    </Card>
  );
}
