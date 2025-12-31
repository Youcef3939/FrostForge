import { useState } from 'react';
import { Sparkles, Wand2 } from 'lucide-react';

const styles = ["Realistic", "Low-poly", "Stylized", "Anime", "Pixel Art"];

const PromptBar = ({ onGenerate, isGenerating }) => {
    const [prompt, setPrompt] = useState("");
    const [selectedStyle, setSelectedStyle] = useState("Realistic");

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleGenerate();
        }
        if (e.key === 'Escape') {
            setPrompt("");
        }
    };

    const handleGenerate = () => {
        if (!prompt.trim()) return;
        onGenerate(prompt, selectedStyle);
    };

    return (
        <div className="w-full max-w-3xl mx-auto glass-panel p-6 mb-8 relative z-10 transition-all duration-500 hover:shadow-2xl hover:bg-white/40">
            <div className="flex flex-col gap-4">
                {/* Style Selector */}
                <div className="flex flex-wrap gap-2 justify-center">
                    {styles.map((style) => (
                        <button
                            key={style}
                            onClick={() => setSelectedStyle(style)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${selectedStyle === style
                                ? 'bg-frost-500 text-white shadow-frost-glow transform scale-105'
                                : 'bg-white/50 text-slate-600 hover:bg-white/80'
                                }`}
                        >
                            {style}
                        </button>
                    ))}
                </div>

                {/* Input Area */}
                <div className="relative">
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Describe your world… e.g. ‘A snowy village with frozen lakes and lanterns at night’"
                        className="w-full h-32 pl-4 pr-4 pt-4 pb-12 rounded-xl border-none ring-1 ring-frost-200 focus:ring-2 focus:ring-frost-500 bg-white/80 backdrop-blur-sm text-lg placeholder-slate-400 resize-none shadow-inner"
                        autoFocus
                    />
                    <div className="absolute bottom-3 right-3 flex items-center gap-2 text-xs text-slate-400">
                        <span>Enter to generate</span>
                        <span>•</span>
                        <span>Shift+Enter for new line</span>
                    </div>
                </div>

                {/* Generate Button */}
                <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt.trim()}
                    className={`w-full py-4 rounded-xl font-display font-bold text-xl tracking-wide flex items-center justify-center gap-3 transition-all duration-300 ${isGenerating
                        ? 'bg-slate-400 cursor-not-allowed opacity-70'
                        : 'bg-gradient-to-r from-frost-500 to-frost-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02]'
                        }`}
                >
                    {isGenerating ? (
                        <>
                            <span className="animate-spin">❄️</span> Chilling your winter world...
                        </>
                    ) : (
                        <>
                            <Wand2 className="w-6 h-6" /> Generate World
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default PromptBar;
