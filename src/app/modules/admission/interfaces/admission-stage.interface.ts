export interface AdmissionStage {
    id: number;
    name: string;
    priority: number;
    description?: string;
    stageType: 'REVIEW' | 'INTERVIEW' | 'OFFER' | 'MATRICULATION';
    isFinal: boolean;
}
