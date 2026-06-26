export interface Patient {
  name: string;
  age: number;
  profession: string;
  diagnoses: string[];
  complaints: string[];
  history: {
    onset: string;
    past: string[];
    medications: string[];
    familyHistory: string[];
  };
  evaluation: {
    painScale: string;
    physicalExam: string[];
    posture: string;
    balance: string;
    gait: string;
    strengthAndROM: string;
  };
  objectives: string[];
  techniques: {
    name: string;
    description: string;
    benefit: string;
    hydroProperty: string; // e.g. "Flutuação", "Pressão Hidrostática", "Temperatura"
  }[];
  feedback: string[];
}

export interface AcademicMetadata {
  academicName: string;
  subject: string;
  professor: string;
  date: string;
}
