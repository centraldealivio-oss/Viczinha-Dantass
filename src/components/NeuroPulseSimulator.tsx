import React, { useState } from 'react';
import { HeartPulse, Brain, ShieldAlert, Sparkles, CheckCircle, Flame, ArrowRight } from 'lucide-react';

export const NeuroPulseSimulator: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [bpmState, setBpmState] = useState<'calm' | 'triggered'>('triggered');

  return (
    <section className="py-14 bg-[#070707] text-white border-y border-white/10 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
        bpmState === 'triggered' ? 'bg-red-950/40' : 'bg-emerald-950/30'
      }`}></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/50 border border-red-600/40 text-red-400 text-xs font-semibold tracking-wider uppercase mb-4">
          <Brain className="w-4 h-4 text-red-400" />
          <span>SIMULADOR INTERATIVO DA NEUROCIÊNCIA</span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display">
          O que acontece no seu corpo quando a briga começa?
        </h2>
        <p className="text-white/70 text-xs sm:text-sm max-w-xl mx-auto mt-2">
          Alterne abaixo entre os estados e entenda porque você não consegue 'pensar com calma' durante a discussão:
        </p>

        {/* Interactive Toggle Buttons */}
        <div className="flex items-center justify-center gap-3 mt-6 mb-8">
          <button
            onClick={() => setBpmState('calm')}
            className={`px-4 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 border ${
              bpmState === 'calm'
                ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] scale-105'
                : 'bg-black/60 border-white/10 text-white/50 hover:text-white'
            }`}
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>72 BPM • Estado Acolhedor (Calma)</span>
          </button>

          <button
            onClick={() => setBpmState('triggered')}
            className={`px-4 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 border ${
              bpmState === 'triggered'
                ? 'bg-red-950 border-red-600 text-red-400 shadow-[0_0_25px_rgba(220,38,38,0.4)] scale-105'
                : 'bg-black/60 border-white/10 text-white/50 hover:text-white'
            }`}
          >
            <Flame className="w-4 h-4 text-red-500" />
            <span>110 BPM • Gatilho de Explosão</span>
          </button>
        </div>

        {/* Dynamic Interactive Card */}
        <div className={`transition-all duration-500 rounded-2xl p-6 sm:p-8 border shadow-2xl text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center ${
          bpmState === 'triggered'
            ? 'bg-gradient-to-br from-[#120404] via-[#0d0a0a] to-black border-red-600/50 shadow-red-950/50'
            : 'bg-gradient-to-br from-[#02140a] via-[#050f0a] to-black border-emerald-600/50 shadow-emerald-950/50'
        }`}>
          
          {/* Visual Heart Pulse Icon Box */}
          <div className="md:col-span-5 flex flex-col items-center text-center p-6 bg-black/50 rounded-xl border border-white/10">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 ${
              bpmState === 'triggered'
                ? 'bg-red-950/80 text-red-500 border-2 border-red-600 animate-pulse'
                : 'bg-emerald-950/80 text-emerald-400 border-2 border-emerald-500'
            }`}>
              <HeartPulse className={`w-12 h-12 ${bpmState === 'triggered' ? 'animate-ping' : ''}`} />
            </div>

            <span className={`text-2xl font-black font-mono tracking-tight ${
              bpmState === 'triggered' ? 'text-red-500' : 'text-emerald-400'
            }`}>
              {bpmState === 'triggered' ? '110 BPM (Inundação)' : '72 BPM (Equilíbrio)'}
            </span>

            <span className="text-xs text-white/60 mt-1 font-medium">
              {bpmState === 'triggered' ? 'Amígdala ativada • Córtex Desligado' : 'Córtex Pré-Frontal Ativo • Conexão'}
            </span>
          </div>

          {/* Explanation Text */}
          <div className="md:col-span-7 space-y-4">
            {bpmState === 'triggered' ? (
              <>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-red-950 text-red-400 border border-red-600/30 text-[11px] font-bold uppercase">
                  <ShieldAlert className="w-3.5 h-3.5" /> Estado de Sequestro Emocional
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-display">
                  Por que você sente que não é você mesma?
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                  Acima de 100 BPM, o fígado injeta adrenalina e o cortisol trava a área de raciocínio lógico. Você ataca ou se defende por sobrevivência. <strong className="text-red-400 font-semibold">O Audiobook ensina a pausar esse disparo biológico em 3 segundos.</strong>
                </p>
              </>
            ) : (
              <>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-600/30 text-[11px] font-bold uppercase">
                  <CheckCircle className="w-3.5 h-3.5" /> Estado de Segurança Biológica
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-display">
                  A sensação de alívio e clareza mental
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                  Abaixo de 85 BPM, a escuta empática volta a funcionar. As discussões bobas não viram guerras e o diálogo flui naturalmente com respeito e carinho.
                </p>
              </>
            )}

            <div className="pt-2">
              <button
                onClick={onCtaClick}
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider font-display border border-red-500/50"
              >
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span>Quero Aprender o Método R$ 17,90</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
