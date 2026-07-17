export type TemplateType = 'PRD' | 'Test Procedure' | 'Technical Review' | 'Meeting Minutes';

export interface DraftRequest {
  templateType: TemplateType;
  title: string;
  description: string;
  sourceData: string;
}

export interface AppState {
  step: number;
  request: DraftRequest;
  generatedDraft: string;
  isLoading: boolean;
}
