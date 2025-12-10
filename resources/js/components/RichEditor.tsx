import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import { useEffect, useRef } from 'react';

interface RichEditorProps {
    value: string;
    onChange: (content: string) => void;
    placeholder?: string;
}

export default function RichEditor({
    value,
    onChange,
    placeholder,
}: RichEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const quillRef = useRef<Quill | null>(null);

    useEffect(() => {
        if (editorRef.current && !quillRef.current) {
            const quill = new Quill(editorRef.current, {
                theme: 'snow',
                placeholder: placeholder || 'Tulis sesuatu...',
                modules: {
                    toolbar: [
                        [{ header: [2, 3, false] }],
                        ['bold', 'italic', 'underline', 'strike'],
                        [{ list: 'ordered' }, { list: 'bullet' }],
                        ['link', 'clean'],
                    ],
                },
            });

            quillRef.current = quill;

            if (value) {
                quill.clipboard.dangerouslyPasteHTML(value);
            }

            quill.on('text-change', () => {
                const html = quill.getSemanticHTML();
                if (quill.getText().trim().length === 0) {
                    onChange('');
                } else {
                    onChange(html);
                }
            });
        }
    }, []);

    return (
        <div className="rich-editor-wrapper">
            <style>{`
                /* --- LIGHT MODE (Standar Putih) --- */
                .rich-editor-wrapper .ql-toolbar {
                    border-top-left-radius: 0.5rem; /* rounded-lg */
                    border-top-right-radius: 0.5rem;
                    border-color: #e5e5e5; /* neutral-200 */
                    background-color: #fafafa; /* neutral-50 */
                    font-family: inherit;
                }
                
                .rich-editor-wrapper .ql-container {
                    border-bottom-left-radius: 0.5rem;
                    border-bottom-right-radius: 0.5rem;
                    border-color: #e5e5e5;
                    background-color: white;
                    font-family: inherit;
                    min-height: 250px;
                    font-size: 0.875rem;
                }
                
                .rich-editor-wrapper .ql-editor {
                    min-height: 250px;
                    line-height: 1.6;
                    padding: 0.75rem 1rem;
                }

                /* --- DARK MODE OVERRIDES (Neutral / True Black) --- */
                
                /* Toolbar: Hitam Neutral (Sama kayak input) */
                .dark .rich-editor-wrapper .ql-toolbar {
                    background-color: #0a0a0a; /* Neutral-950 */
                    border-color: #262626; /* Neutral-800 */
                    border-bottom: 1px solid #262626 !important;
                }
                
                /* Container Text: Hitam Neutral (Sama kayak input) */
                .dark .rich-editor-wrapper .ql-container {
                    background-color: #0a0a0a; /* Neutral-950 */
                    border-color: #262626; /* Neutral-800 */
                    color: #e5e5e5; /* Neutral-200 (Text Putih) */
                }

                /* Icon Colors (Stroke) */
                .dark .rich-editor-wrapper .ql-stroke {
                    stroke: #a3a3a3; /* Neutral-400 */
                }
                
                /* Icon Colors (Fill) */
                .dark .rich-editor-wrapper .ql-fill {
                    fill: #a3a3a3;
                }
                
                /* Dropdown Picker Text */
                .dark .rich-editor-wrapper .ql-picker {
                    color: #a3a3a3;
                }
                
                /* Hover Effects: Putih Bersih */
                .dark .rich-editor-wrapper button:hover .ql-stroke,
                .dark .rich-editor-wrapper .ql-picker-label:hover {
                    stroke: white !important;
                    color: white !important;
                }
                .dark .rich-editor-wrapper button:hover .ql-fill {
                    fill: white !important;
                }

                /* Active/Selected Button (Biru standar) */
                .dark .rich-editor-wrapper .ql-active .ql-stroke {
                    stroke: #3b82f6 !important; /* Blue-500 */
                }
                .dark .rich-editor-wrapper .ql-active .ql-fill {
                    fill: #3b82f6 !important;
                }

                /* Placeholder Text (Abu agak gelap) */
                .dark .ql-editor.ql-blank::before {
                    color: #737373; /* Neutral-500 */
                    font-style: normal;
                    font-size: 0.875rem;
                }

                /* Custom Scrollbar (Biar menyatu) */
                .dark .rich-editor-wrapper .ql-editor::-webkit-scrollbar {
                    width: 8px;
                }
                .dark .rich-editor-wrapper .ql-editor::-webkit-scrollbar-track {
                    background: #0a0a0a;
                }
                .dark .rich-editor-wrapper .ql-editor::-webkit-scrollbar-thumb {
                    background: #404040; /* Neutral-700 */
                    border-radius: 4px;
                }
            `}</style>

            <div ref={editorRef} />
        </div>
    );
}
