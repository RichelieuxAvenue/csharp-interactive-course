import React, { useRef, useEffect } from 'react';
import Editor, { type OnMount } from '@monaco-editor/react';
import { analyzeCode } from '../utils/validator';

interface EditorPanelProps {
    code: string;
    onChange: (value: string | undefined) => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({ code, onChange }) => {
    const editorRef = useRef<any>(null);
    const monacoRef = useRef<any>(null);

    const handleEditorDidMount: OnMount = (editor, monaco) => {
        editorRef.current = editor;
        monacoRef.current = monaco;

        // Register Quick Fix Provider
        monaco.languages.registerCodeActionProvider('csharp', {
            provideCodeActions: (model: any, _range: any, context: any) => {
                const actions: any[] = [];

                context.markers.forEach((marker: any) => {
                    if (marker.code === 'missing_semicolon') {
                        actions.push({
                            title: "Ajouter ';'",
                            diagnostics: [marker],
                            kind: "quickfix",
                            edit: {
                                edits: [
                                    {
                                        resource: model.uri,
                                        textEdit: {
                                            range: {
                                                startLineNumber: marker.startLineNumber,
                                                startColumn: marker.startColumn,
                                                endLineNumber: marker.endLineNumber,
                                                endColumn: marker.endColumn
                                            },
                                            text: ";"
                                        }
                                    }
                                ]
                            },
                            isPreferred: true
                        });
                    }
                });

                return {
                    actions: actions,
                    dispose: () => { }
                };
            }
        });

        // Initial validation
        validate();

        // Validate on change
        editor.onDidChangeModelContent(() => {
            validate();
        });
    };

    const validate = () => {
        if (!editorRef.current || !monacoRef.current) return;

        const model = editorRef.current.getModel();
        const currentCode = model.getValue();
        const markers = analyzeCode(currentCode);

        monacoRef.current.editor.setModelMarkers(model, 'owner', markers);
    };

    // Re-validate when code prop changes (e.g. level switch)
    useEffect(() => {
        if (editorRef.current) {
            validate();
        }
    }, [code]);

    return (
        <div className="h-full flex flex-col bg-[#1e1e1e]">
            <div className="bg-[#1e1e1e] text-gray-400 px-6 py-3 text-sm font-medium border-b border-white/5 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                    <span className="ml-3 text-gray-300">Program.cs</span>
                </div>
                <span className="text-xs px-2 py-1 rounded bg-white/5 border border-white/5 text-gray-500">C#</span>
            </div>
            <div className="flex-1">
                <Editor
                    height="100%"
                    defaultLanguage="csharp"
                    value={code}
                    onChange={onChange}
                    onMount={handleEditorDidMount}
                    beforeMount={(monaco) => {
                        monaco.editor.defineTheme('mimo-dark', {
                            base: 'vs-dark',
                            inherit: true,
                            rules: [],
                            colors: {
                                'editor.background': '#1F1E33', // Dark purple background
                                'editor.lineHighlightBackground': '#2D2B55',
                            }
                        });
                    }}
                    theme="mimo-dark"
                    options={{
                        minimap: { enabled: false },
                        fontSize: 15,
                        fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                        lineHeight: 24,
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        padding: { top: 24, bottom: 24 },
                        renderLineHighlight: 'all',
                        cursorBlinking: 'smooth',
                        cursorSmoothCaretAnimation: 'on',
                        smoothScrolling: true
                    }}
                />
            </div>
        </div>
    );
};
