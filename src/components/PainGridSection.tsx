import React, { useState } from 'react';
import { ShieldAlert, Flame, Snowflake, HeartHandshake, AlertCircle, Zap, Activity, Info } from 'lucide-react';
import { PAIN_POINTS } from '../data/offerData';

export const PainGridSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [activePainId, setActivePainId] = useState<string>('ciume');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-red-500" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-red-500" />;
      case 'Snowflake':
        return <Snowflake className="w-6 h-6 text-red-400" />;
      case 'HeartCrush':
      default:
        return <HeartHandshake className="w-6 h-6 text-red-400" />;
    }
  };

  const selectedPain = PAIN_POINTS.find(p => p.id === activePainId) || PAIN_POINTS[0];

  return (
    <section className="py-16 md:py-24 bg-[#050505] text-white relative overflow-hidden border-b border-white/10">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-950/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/40 border border-red-600/30 text-red-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>IDENTIFIQUE SEU PADRÃO DE DOR</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
            A verdade sobre por que você <span className="font-serif italic text-red-600">explode, desconfia ou se afasta</span> sem querer.
          </h2>

          <p className="mt-4 text-white/70 text-sm md:text-base leading-relaxed">
            Ninguém acorda querendo brigar com a pessoa que ama. O problema é que o seu cérebro aprendeu a se defender com padrões inconscientes. Veja em qual desses 4 perfis você mais se reconhece:
          </p>
        </div>

        {/* Pain Cards Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {PAIN_POINTS.map((pain) => {
            const isSelected = pain.id === activePainId;
            return (
              <div
                key={pain.id}
                onClick={() => {
                  setActivePainId(pain.id);
                  onCtaClick();
                }}
                className={`p-5 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0a0a0a] border-red-600/80 shadow-[0_0_25px_rgba(220,38,38,0.25)]'
                    : 'bg-[#0a0a0a]/50 border-white/10 hover:border-red-600/30 hover:bg-[#0a0a0a]'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 bg-red-600 text-white text-[9px] font-bold px-2.5 py-0.5 rounded-bl uppercase tracking-widest">
                    Selecionado
                  </div>
                )}

                <div>
                  <div className="p-2.5 rounded-lg bg-black border border-white/10 inline-block mb-3">
                    {getIcon(pain.icon)}
                  </div>
                  <h3 className="font-bold text-base text-white mb-2 font-display">{pain.title}</h3>
                  <p className="text-xs text-white/60 line-clamp-3 font-serif italic">
                    {pain.quote}
                  </p>
                </div>

                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePainId(pain.id);
                    onCtaClick();
                  }}
                  className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-red-500 uppercase tracking-wider hover:text-red-400 transition-colors"
                >
                  <span>Analisar este sintoma</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Pain Deep Breakdown Box */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-red-600"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Column - Quote & Symptom */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-950/60 text-red-400 text-xs font-bold border border-red-600/30">
                <span>PADRÃO DOMINANTE:</span>
                <span className="uppercase tracking-widest text-white">{selectedPain.title}</span>
              </div>

              <blockquote className="text-lg md:text-xl font-medium text-white font-serif italic border-l-2 border-red-600 pl-4 py-1">
                {selectedPain.quote}
              </blockquote>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-white/60 uppercase tracking-widest flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-red-500" />
                  Sinais Físicos e Comportamentais:
                </h4>
                <p className="text-sm text-white/80 bg-black/60 p-3.5 rounded-lg border border-white/10">
                  {selectedPain.symptom}
                </p>
              </div>
            </div>

            {/* Right Column - What happens in the brain */}
            <div className="lg:col-span-5 bg-black/80 p-5 md:p-6 rounded-lg border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-red-500 font-bold text-sm font-display">
                <Zap className="w-4 h-4 text-red-500 fill-red-500/30" />
                <span>O que a Neurociência Explica:</span>
              </div>

              <p className="text-xs md:text-sm text-white/80 leading-relaxed">
                {selectedPain.neuroExplanation}
              </p>

              <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-red-300">
                <Info className="w-4 h-4 shrink-0 text-red-400" />
                <span>Sem neutralizar esse mecanismo, conselhos normais de "ficar calmo" falham em 98% das vezes.</span>
              </div>
            </div>

          </div>
        </div>

        {/* 100 BPM Bio-Mechanism Interactive Banner */}
        <div className="mt-12 bg-[#0a0a0a] border border-red-600/30 rounded-xl p-6 md:p-8 text-center max-w-4xl mx-auto shadow-xl">
          <div className="flex items-center justify-center gap-2 text-red-500 font-bold text-xs uppercase tracking-[0.2em] mb-2">
            <Activity className="w-5 h-5 text-red-600 animate-pulse" />
            <span>O LIMIAR BIOLÓGICO DOS 100 BPM</span>
          </div>

          <h3 className="text-xl md:text-2xl font-extrabold text-white mb-3 font-display">
            Por que você se arrepende amargamente depois de explodir?
          </h3>

          <p className="text-sm md:text-base text-white/70 max-w-2xl mx-auto leading-relaxed mb-6">
            Quando seus batimentos cardíacos passam de <span className="text-red-500 font-bold underline decoration-red-600/50">100 BPM</span> durante uma briga, seu cérebro desliga a área responsável pela empatia. Você não está mais conversando com o seu parceiro — você está lutando contra uma ameaça de morte imaginária.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto text-left text-xs md:text-sm mb-6">
            <div className="p-4 rounded-lg bg-red-950/20 border border-red-600/30">
              <span className="text-red-500 font-bold uppercase tracking-wider block mb-1">🚨 Estado Alterado (Sem o Método):</span>
              <p className="text-white/70">A amígdala assume o controle. O corpo treme, a voz altera, o raciocínio é bloqueado. Você ataca ou foge, ferindo quem mais ama.</p>
            </div>

            <div className="p-4 rounded-lg bg-black border border-white/10">
              <span className="text-white font-bold uppercase tracking-wider block mb-1">🛡️ Estado Protegido (Com Antes da Explosão):</span>
              <p className="text-white/70">Você identifica o pico dos 100 BPM nos primeiros 3 segundos, aplica a técnica de regulagem e impede que a briga aconteça.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
