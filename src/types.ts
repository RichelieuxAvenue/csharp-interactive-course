export interface ValidationResult {
    success: boolean;
    message: string;
    output: string[];
}

export interface Level {
    id: number;
    title: string;
    description: string;
    initialCode: string;
    validate: (code: string) => ValidationResult;
    hints: string[];
}
