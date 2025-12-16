export type ProjectDetails = {
  projectName: string;
  clientName: string;
  importantDates: string[];
};

export type ProposalChapter = {
  id: string;
  title: string;
  wordCount: number;
  content: string;
  level: number;
  weight?: number;
};

export type ProposalOutline = ProposalChapter[];
