import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, Grid, Stars } from '@react-three/drei';
import { useState, Suspense } from 'react';
import { Maximize, Moon, Sun, Download } from 'lucide-react';

const Model = ({ url }) => {
    const { scene } = useGLTF(url);
    return <primitive object={scene} />;
};

const Viewer3D = ({ modelUrl, glbUrl, objUrl }) => {
    const [isNight, setIsNight] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.getElementById('viewer-container').requestFullscreen();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    if (!modelUrl) return null;

    return (
        <div
            id="viewer-container"
            className={`relative w-full ${isFullscreen ? 'h-screen fixed inset-0 z-50 bg-slate-900' : 'h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-frost-200 bg-gradient-to-b from-slate-900 to-slate-800'}`}
        >
            {/* Controls Overlay */}
            <div className="absolute top-4 left-4 z-10 flex gap-2">
                <button
                    onClick={() => setIsNight(!isNight)}
                    className="p-2 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors"
                    title="Toggle Day/Night"
                >
                    {isNight ? <Moon size={20} /> : <Sun size={20} />}
                </button>
            </div>

            <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button
                    onClick={toggleFullscreen}
                    className="p-2 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors"
                    title="Toggle Fullscreen"
                >
                    <Maximize size={20} />
                </button>
            </div>

            {/* Download Actions */}
            <div className="absolute bottom-4 right-4 z-10 flex gap-2">
                <a
                    href={glbUrl}
                    download
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-frost-500 hover:bg-frost-600 text-white font-bold shadow-lg transition-all"
                >
                    <Download size={16} /> GLB
                </a>
                {objUrl && (
                    <a
                        href={objUrl}
                        download
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold shadow-lg transition-all"
                    >
                        <Download size={16} /> OBJ
                    </a>
                )}
            </div>

            <Canvas camera={{ position: [5, 5, 5], fov: 45 }}>
                <Suspense fallback={null}>
                    <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.8} />

                    <Model url={modelUrl} />

                    <Environment preset={isNight ? "night" : "snow"} background={false} />
                    <ambientLight intensity={isNight ? 0.2 : 0.6} />
                    <directionalLight position={[10, 10, 5]} intensity={isNight ? 0.5 : 1.5} castShadow />

                    {isNight && <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />}

                    <Grid
                        position={[0, -0.01, 0]}
                        args={[20, 20]}
                        cellColor={isNight ? "#475569" : "#cbd5e1"}
                        sectionColor={isNight ? "#64748b" : "#94a3b8"}
                        fadeDistance={20}
                        infiniteGrid
                    />
                </Suspense>
            </Canvas>

            {/* Loading Overlay (if needed inside, but usually handled by parent) */}
        </div>
    );
};

export default Viewer3D;
