import React from 'react';
import { InstructionPanel } from './InstructionPanel';
import { EditorPanel } from './EditorPanel';
import { ConsolePanel } from './ConsolePanel';
import { Play, SkipForward, RotateCcw } from 'lucide-react';
import type { Level, ValidationResult } from '../types';

interface LayoutProps {
    level: Level;
    code: string;
    onCodeChange: (value: string | undefined) => void;
    onRun: () => void;
    onNext: () => void;
    onReset: () => void;
    consoleOutput: string[];
    validationResult: ValidationResult | null;
}

export const Layout: React.FC<LayoutProps> = ({
    level,
    code,
    onCodeChange,
    onRun,
    onNext,
    onReset,
    consoleOutput,
    validationResult
}) => {
    return (
        <div className="flex h-screen w-full bg-mimo-gradient text-mimo-text overflow-hidden font-sans">
            {/* Left Panel: Instructions */}
            <div className="w-[40%] h-full flex flex-col relative z-10 shadow-2xl shadow-black/50">
                <InstructionPanel level={level} validationResult={validationResult} />

                {/* Navigation Bar (Bottom of Left Panel) */}
                <div className="p-6 bg-mimo-panel backdrop-blur-md border-t border-white/10 flex justify-between items-center">
                    <button
                        onClick={onReset}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 transition-all duration-200 border border-white/5 hover:border-white/10"
                    >
                        <RotateCcw size={18} />
                        Reset
                    </button>
                    <div className="flex gap-3">
                        <button
                            onClick={onRun}
                            className="flex items-center gap-2 px-6 py-2.5 bg-mimo-primary hover:bg-mimo-primaryHover rounded-xl font-bold text-white shadow-lg shadow-mimo-primary/30 transition-all hover:scale-105 active:scale-95 border border-white/10"
                        >
                            <Play size={18} fill="currentColor" />
                            Run Code
                        </button>
                        <button
                            onClick={onNext}
                            disabled={!validationResult?.success}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold transition-all duration-200 border border-white/10 ${validationResult?.success
                                    ? 'bg-mimo-accent hover:bg-purple-500 shadow-lg shadow-purple-500/30 cursor-pointer hover:scale-105'
                                    : 'bg-white/5 opacity-50 cursor-not-allowed'
                                }`}
                        >
                            Next Level
                            <SkipForward size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Panel: Editor & Console */}
            <div className="w-[60%] h-full flex flex-col border-l border-white/5 bg-[#1e1e1e]">
                {/* Top: Editor */}
                <div className="h-[70%] relative">
                    <EditorPanel code={code} onChange={onCodeChange} />
                </div>

                {/* Bottom: Console */}
                <div className="h-[30%] relative z-10 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
                    <ConsolePanel output={consoleOutput} />
                </div>
            </div>
        </div>
    );
};
