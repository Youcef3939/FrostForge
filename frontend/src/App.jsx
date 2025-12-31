import { useState } from 'react';
import Snowflakes from './components/Snowflakes';
import PromptBar from './components/PromptBar';
import SettingsPanel from './components/SettingsPanel';
import Viewer3D from './components/Viewer3D';

function App() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [settings, setSettings] = useState({ quality: "Balanced", resolution: 1024 });
  const [generatedResult, setGeneratedResult] = useState(null); // { glb_url, obj_url, ... }
  const [loadingStage, setLoadingStage] = useState("");

  const handleGenerate = async (prompt, style) => {
    setIsGenerating(true);
    setGeneratedResult(null);
    setLoadingStage("Parsing Winter Magic...");

    // Simulated stages for UX (Feature 8)
    const stageTimer = setInterval(() => {
      setLoadingStage(prev => {
        if (prev.startsWith("Parsing")) return "Generating Geometry...";
        if (prev.startsWith("Generating")) return "Rendering Frost...";
        return prev;
      });
    }, 4000);

    try {
      const response = await fetch('http://localhost:8000/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          style,
          sensitivity: settings.quality,
          resolution: settings.resolution
        })
      });

      if (!response.ok) {
        throw new Error('Generation failed');
      }

      const data = await response.json();

      // Add backend URL prefix if needed, assume relative or absolute correctly
      // Our backend returns "/static/...", we need fully qualified if running on different port
      const backendUrl = "http://localhost:8000";
      setGeneratedResult({
        ...data,
        glb_url: backendUrl + data.glb_url,
        obj_url: backendUrl + data.obj_url
      });

    } catch (error) {
      console.error(error);
      alert("Failed to create world. Please try again.");
    } finally {
      clearInterval(stageTimer);
      setIsGenerating(false);
      setLoadingStage("");
    }
  };

  return (
    <div className="relative min-h-screen bg-winter-gradient selection:bg-frost-200">
      <Snowflakes />

      <SettingsPanel settings={settings} onUpdate={setSettings} />

      <main className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-frost-200 drop-shadow-lg mb-4">
            FrostForge
          </h1>
          <p className="text-xl text-frost-100 font-light max-w-lg mx-auto">
            Need help? Youcef got your back:))
          </p>
        </div>

        {/* Viewer or Input */}
        <div className="w-full max-w-4xl flex flex-col gap-8 transition-all duration-500">

          <PromptBar onGenerate={handleGenerate} isGenerating={isGenerating} />

          {/* Progress Bar / Feedback */}
          {isGenerating && (
            <div className="w-full max-w-xl mx-auto text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-frost-200 animate-pulse-slow">
                <span className="text-2xl">❄️</span>
                <span className="text-lg font-medium tracking-wide">{loadingStage}</span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-frost-400 animate-progress-indeterminate"></div>
              </div>
            </div>
          )}

          {/* Result Viewer */}
          {generatedResult && !isGenerating && (
            <div className="w-full animate-fade-in-up">
              <p className="text-center text-frost-200 mb-4 text-sm font-bold tracking-widest uppercase">
                ✨ Your winter world is ready! ✨
              </p>
              <Viewer3D
                modelUrl={generatedResult.glb_url}
                glbUrl={generatedResult.glb_url}
                objUrl={generatedResult.obj_url}
              />
              <div className="mt-4 p-4 glass-panel text-center">
                <p className="text-xs text-slate-500">Enhanced Prompt Used:</p>
                <p className="text-sm text-slate-700 italic">"{generatedResult.enhanced_prompt}"</p>
              </div>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

export default App;
