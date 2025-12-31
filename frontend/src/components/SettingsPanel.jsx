const SettingsPanel = ({ settings, onUpdate }) => {
    return (
        <div className="absolute top-4 right-4 glass-panel p-4 z-20 flex flex-col gap-4 w-64">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider border-b border-slate-200 pb-2">Generation Settings</h3>

            {/* Quality */}
            <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500">Quality Mode</label>
                <select
                    value={settings.quality}
                    onChange={(e) => onUpdate({ ...settings, quality: e.target.value })}
                    className="w-full bg-white/50 border border-slate-200 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-frost-400 outline-none"
                >
                    <option value="Fast">Fast</option>
                    <option value="Balanced">Balanced</option>
                    <option value="High">High</option>
                </select>
            </div>

            {/* Resolution */}
            <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500">Resolution</label>
                <select
                    value={settings.resolution}
                    onChange={(e) => onUpdate({ ...settings, resolution: parseInt(e.target.value) })}
                    className="w-full bg-white/50 border border-slate-200 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-frost-400 outline-none"
                >
                    <option value={512}>512x512</option>
                    <option value={1024}>1024x1024</option>
                    <option value={2048}>2048x2048</option>
                </select>
            </div>
        </div>
    );
};

export default SettingsPanel;
