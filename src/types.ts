export interface ProjectScope {
  projectName: string;
  summary: string;
  techStack: string[];
  architecture: {
    phase: string;
    description: string;
  }[];
  vivaQuestions: {
    question: string;
    answer: string;
  }[];
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  projectType: "PRNEX" | "PRNEX_PRO";
  idea: string;
  estimatedPrice: number;
  estimatedTimeline: string;
  status: "Reviewing" | "Allocated" | "In Development" | "Documentation Ready" | "Completed";
  timestamp: string;
  blueprint?: ProjectScope;
}

export interface CodeLine {
  lineNumber: number;
  code: string;
  concept: string;
  explanation: string;
  vivaQuestion: string;
  vivaAnswer: string;
}

export interface CodeSnippet {
  id: string;
  projectId: string; // The 3-digit access ID required to unlock this codebase (e.g., "112")
  title: string;
  language: "typescript" | "python";
  description: string;
  lines: CodeLine[];
}

export interface SampleProject {
  id: string;
  title: string;
  description: string;
  category: string;
  tech: string[];
  status: "Completed" | "Active" | "Beta";
  downloadSize: string;
  features: string[];
}

