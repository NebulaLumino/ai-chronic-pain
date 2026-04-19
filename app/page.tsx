"use client";
import { useState } from "react";

export default function ChronicPainPage() {
  const [painLevel, setPainLevel] = useState("5");
  const [triggers, setTriggers] = useState("");
  const [thoughts, setThoughts] = useState("");
  const [emotions, setEmotions] = useState("");
  const [mode, setMode] = useState<"reframe" | "pacing" | "acceptance" | "analysis" | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState<{ pain: string; triggers: string; thought: string; emotion: string }[]>([]);

  const callGenerate = async (action: string) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, painLevel, triggers, thoughts, emotions }),
      });
      const data = await res.json();
      setResult(data.result || data.error);
    } catch {
      setResult("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const logEntry = () => {
    setLog(prev => [...prev, { pain: painLevel, triggers, thought: thoughts, emotion: emotions }]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">💜</div>
          <h1 className="text-3xl font-bold text-white mb-2">Chronic Pain Psychological Coping Advisor</h1>
          <p className="text-gray-400">Cognitive tools for living well alongside chronic pain</p>
        </div>

        {/* Pain Log Input */}
        <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-purple-300 mb-4">Log How You're Feeling</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Pain Level (0-10)</label>
              <input type="number" min="0" max="10" value={painLevel}
                onChange={e => setPainLevel(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white text-center" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Triggers</label>
              <input value={triggers} onChange={e => setTriggers(e.target.value)}
                placeholder="e.g., Sitting too long, stress, weather..."
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white placeholder-gray-500 text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Thoughts</label>
              <input value={thoughts} onChange={e => setThoughts(e.target.value)}
                placeholder="What is going through your mind?"
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white placeholder-gray-500 text-sm" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Emotions</label>
              <input value={emotions} onChange={e => setEmotions(e.target.value)}
                placeholder="How are you feeling emotionally?"
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white placeholder-gray-500 text-sm" />
            </div>
          </div>
          <button onClick={logEntry}
            className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            📓 Log Entry
          </button>
        </div>

        {/* Mode Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { key: "reframe", label: "🧠 Cognitive Reframe", color: "from-purple-600 to-violet-600" },
            { key: "pacing", label: "🥱 Pacing Guidance", color: "from-teal-600 to-cyan-600" },
            { key: "acceptance", label: "🕯️ Acceptance Exercise", color: "from-amber-600 to-orange-600" },
            { key: "analysis", label: "📊 Pain Log Analysis", color: "from-rose-600 to-pink-600" },
          ].map(action => (
            <button
              key={action.key}
              onClick={() => { setMode(action.key as "reframe" | "pacing" | "acceptance" | "analysis"); setResult(null); }}
              className={`bg-gradient-to-r ${action.color} p-4 rounded-xl text-center hover:opacity-90 transition-opacity border border-white/10`}
            >
              <div className="text-sm font-semibold text-white">{action.label}</div>
            </button>
          ))}
        </div>

        {mode && (
          <button
            onClick={() => callGenerate(mode === "reframe" ? "cognitiveReframe" : mode === "pacing" ? "pacingGuidance" : mode === "acceptance" ? "acceptanceExercise" : "painLogAnalysis")}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900 text-white px-8 py-3 rounded-xl font-medium transition-colors mb-4"
          >
            {loading ? "Generating..." : "✨ Generate"}
          </button>
        )}

        {result && (
          <div className="bg-gray-800/80 border border-purple-500/30 rounded-2xl p-6 mb-6">
            <div className="text-sm text-purple-400 font-semibold mb-3">AI Response</div>
            <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}

        {/* Pain Log History */}
        {log.length > 0 && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-3">📓 Pain & Emotion Log</h3>
            {log.map((entry, i) => (
              <div key={i} className="text-gray-300 text-sm border-b border-gray-700 pb-3 mb-3">
                <span className="text-purple-400 font-semibold">Pain: {entry.pain}/10</span>
                <span className="text-gray-500 mx-2">|</span>
                <span>Triggers: {entry.triggers}</span>
                <span className="text-gray-500 mx-2">|</span>
                <span>Thoughts: {entry.thought}</span>
                <span className="text-gray-500 mx-2">|</span>
                <span>Emotion: {entry.emotion}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
