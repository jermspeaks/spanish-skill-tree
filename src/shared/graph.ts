export type GraphNodeStatus =
  | "locked"
  | "available"
  | "in_progress"
  | "mastered";

export type GraphNode = {
  id: string;
  title: string;
  summary: string;
  kind: string;
  sortKey: number;
  prereqs: string[];
  status: GraphNodeStatus;
  mastery: number;
};

export type GraphEdge = {
  from: string;
  to: string;
};

export type GraphPayload = {
  nodes: GraphNode[];
  edges: GraphEdge[];
};

export type LessonVocabItem = {
  term: string;
  translation: string;
  partOfSpeech: string;
  exampleSentence: string;
};

export type LessonPayload = {
  id: string;
  title: string;
  summary: string;
  kind: string;
  body: string;
  examples: { es: string; en: string }[];
  vocab: LessonVocabItem[];
  status: GraphNodeStatus;
};
