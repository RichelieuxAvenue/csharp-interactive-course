import React from 'react';
import { Terminal } from 'lucide-react';

interface ConsolePanelProps {
    output: string[];
}

export const ConsolePanel: React.FC<ConsolePanelProps> = ({ output }) => {
    return (
        <div className="h-full bg-[#0F111A] text-gray-300 p-6 font-mono text-sm overflow-y-auto border-t border-white/5 flex flex-col">
            <div className="mb-4 text-mimo-muted uppercase text-xs font-bold tracking-widest flex items-center gap-2 opacity-70">
                <Terminal size={14} />
                Console Output
            </div>
            <div className="flex-1 font-mono space-y-2">
                {output.length === 0 ? (
                    <div className="text-gray-600 italic opacity-50">&gt; Waiting for execution...</div>
                ) : (
                    output.map((line, index) => (
                        <div key={index} className="flex gap-3 animate-fade-in">
                            <span className="text-mimo-primary select-none">&gt;</span>
                            <span className={line.startsWith("Error") ? "text-red-400" : "text-gray-200"}>
                                {line}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
