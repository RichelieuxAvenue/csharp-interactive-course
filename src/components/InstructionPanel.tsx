import React from 'react';
import type { Level, ValidationResult } from '../types';
import ReactMarkdown from 'react-markdown';

interface InstructionPanelProps {
    level: Level;
    validationResult: ValidationResult | null;
}

export const InstructionPanel: React.FC<InstructionPanelProps> = ({ level, validationResult }) => {
    return (
        <div className="h-full bg-mimo-panel backdrop-blur-sm p-8 overflow-y-auto flex flex-col">
            <div className="mb-6">
                <span className="text-xs font-bold tracking-wider text-mimo-accent uppercase bg-mimo-accent/10 px-3 py-1 rounded-full border border-mimo-accent/20">
                    Level {level.id}
                </span>
                <h2 className="text-3xl font-bold mt-4 mb-2 text-white tracking-tight">{level.title}</h2>
            </div>

            <div className="prose prose-invert max-w-none flex-1 overflow-y-auto prose-p:text-gray-100 prose-headings:text-white prose-strong:text-mimo-accent prose-code:text-mimo-accent prose-code:bg-mimo-accent/10 prose-code:px-1 prose-code:rounded prose-code:before:content-none prose-code:after:content-none font-sans text-xl leading-relaxed">
                <ReactMarkdown>{level.description}</ReactMarkdown>
            </div>

            {validationResult && !validationResult.success && (
                <div className="mt-8 p-5 bg-red-500/10 border border-red-500/20 rounded-2xl animate-fade-in backdrop-blur-md">
                    <h3 className="text-lg font-bold mb-2 text-red-400 flex items-center gap-2">
                        <span>⚠️</span> Attention
                    </h3>
                    <p className="text-red-200/90">{validationResult.message}</p>
                    {level.hints.length > 0 && (
                        <div className="mt-4 p-3 bg-red-500/10 rounded-xl text-sm text-red-200/80 border border-red-500/10">
                            <strong>💡 Conseil :</strong> {level.hints[0]}
                        </div>
                    )}
                </div>
            )}

            {validationResult && validationResult.success && (
                <div className="mt-8 p-5 bg-green-500/10 border border-green-500/20 rounded-2xl animate-fade-in backdrop-blur-md">
                    <h3 className="text-lg font-bold mb-2 text-green-400 flex items-center gap-2">
                        <span>🎉</span> Succès !
                    </h3>
                    <p className="text-green-200/90">{validationResult.message}</p>
                </div>
            )}
        </div>
    );
};
