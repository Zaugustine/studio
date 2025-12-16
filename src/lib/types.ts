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
  directoryDepth: number; // Changed from level
  weight?: number;
  multiplier: number;
};

export type ProposalOutline = ProposalChapter[];

export type StyleSettings = {
  levels: {
    [key: string]: {
      font: string;
      size: number;
      numbering: string;
    };
  };
  body: {
    font: string;
    size: number;
    linesPerPage: number;
  };
};

export type PrincipleTemplate = {
  id: string;
  title: string;
  content: string;
};
