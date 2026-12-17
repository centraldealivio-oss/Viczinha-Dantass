import React, { useState } from 'react';
import { BONUSES } from '../data/offerData';
import { Headphones, LayoutDashboard, MessageCircle, ShieldCheck, Zap, Target, LifeBuoy, Sparkles, CheckCircle2 } from 'lucide-react';

const BonusCardImage: React.FC<{ bonus: typeof BONUSES[0] }> = ({ bonus }) => {
  const [imgError, setImgError] = useState(false);

  const getIcon = () => {
    switch (bonus.iconName) {
      case 'Target':
        return <Target className="w-8 h-8 text-red-500" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-red-500" />;
      case 'LifeBuoy':
        return <LifeBuoy className="w-8 h-8 text-red-500" />;
      default:
        return <Sparkles className="w-8 h-8 text-red-500" />;
    }
  };

  if (!imgError && bonus.image) {
    return (
      <img
        src={bonus.image}
        alt={bonus.title}
        referrerPolicy="no-referrer"
        onError={(e) => {
          const target = e.currentTarget;
          const fallbackMap: Record<number, string> = {
            1: '/images/protocolo_100_bpm.png',
            2: '/images/raio_x_gatilho.png',
            3: '/images/blindagem_vinc.png'
          };
          const fallback = fallbackMap[bonus.id];
          if (fallback && !target.src.includes(fallback)) {
            target.src = fallback;
          } else {
            setImgError(true);
          }
        }}
        className="w-full max-h-60 md:max-h-64 object-contain rounded drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] hover:scale-105 transition-transform duration-500"
      />
    );
  }

  return (
    <div className="w-full aspect-[4/3] rounded-lg bg-gradient-to-br from-red-950 via-zinc-900 to-black p-5 border border-red-600/60 shadow-2xl flex flex-col justify-between text-left relative overflow-hidden group">
      <div className="flex justify-between items-start z-10">
        <span className="text-[10px] font-black tracking-widest text-red-400 bg-red-950/80 px-2.5 py-1 rounded border border-red-600/40 uppercase">
          {bonus.badge}
        </span>
        {getIcon()}
      </div>

      <div className="my-auto space-y-1 z-10">
        <h4 className="text-xl font-black text-white font-display uppercase tracking-tight">
          {bonus.title}
        </h4>
        <p className="text-[11px] text-red-400 font-serif italic line-clamp-2">
          {bonus.tagline}
        </p>
      </div>

      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-white/60 font-mono z-10">
        <span>ANTES DA EXPLOSÃO</span>
        <span className="text-red-400 font-bold">MÓDULO EXCLUSIVO</span>
      </div>

      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none"></div>
    </div>
  );
};

export const ProductModulesSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  return (
    <section className="py-16 md:py-24 bg-[#050505] text-white relative border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 bg-red-950/40 px-3.5 py-1 rounded-full border border-red-600/30 inline-block mb-3">
            O PACOTE COMPLETO DE TRANSFORMAÇÃO
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
            Tudo o que você vai receber para <span className="font-serif italic text-red-600">desarmar as brigas</span> na prática
          </h2>
          <p className="text-white/70 text-sm md:text-base mt-3">
            Conteúdo direto ao ponto, sem enrolação teórica. Tudo pronto para você consumir e colocar em prática no mesmo dia.
          </p>
        </div>

        {/* Main Product Deliverable Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 hover:border-red-600/50 transition-all shadow-xl group">
            <div className="p-3.5 rounded-lg bg-black text-red-500 w-fit mb-4 border border-white/10 group-hover:scale-110 transition-transform">
              <Headphones className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-red-500 bg-red-950/60 px-2.5 py-0.5 rounded border border-red-600/30 inline-block mb-2">
              FORMATO ÁUDIO
            </span>
            <h3 className="text-xl font-bold text-white mb-2 font-display">Audiobook Completo "Antes da Explosão"</h3>
            <p className="text-xs md:text-sm text-white/70 leading-relaxed mb-4">
              O áudio em narração guiada definitivo que revela a neurociência por trás dos ciúmes, explosões e impulsos. Para ouvir onde e quando quiser, sem precisar parar seu dia.
            </p>
            <div className="text-xs text-red-500 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-red-500" /> Ouça no celular, tablet ou computador
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 hover:border-red-600/50 transition-all shadow-xl group">
            <div className="p-3.5 rounded-lg bg-black text-red-500 w-fit mb-4 border border-white/10 group-hover:scale-110 transition-transform">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-red-500 bg-red-950/60 px-2.5 py-0.5 rounded border border-red-600/30 inline-block mb-2">
              ÁREA DE MEMBROS
            </span>
            <h3 className="text-xl font-bold text-white mb-2 font-display">Área de Membros Exclusiva</h3>
            <p className="text-xs md:text-sm text-white/70 leading-relaxed mb-4">
              Plataforma intuitiva e de fácil acesso para você ouvir o Audiobook com comodidade e praticidade a qualquer hora.
            </p>
            <div className="text-xs text-red-500 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-red-500" /> Acesso imediato pelo seu e-mail
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 hover:border-red-600/50 transition-all shadow-xl group">
            <div className="p-3.5 rounded-lg bg-black text-emerald-400 w-fit mb-4 border border-white/10 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-600/30 inline-block mb-2">
              SUPORTE EXCLUSIVO
            </span>
            <h3 className="text-xl font-bold text-white mb-2 font-display">Suporte via WhatsApp</h3>
            <p className="text-xs md:text-sm text-white/70 leading-relaxed mb-4">
              Atendimento direto e humanizado com a nossa equipe para tirar qualquer dúvida sobre seu acesso ou material.
            </p>
            <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> WhatsApp: +55 (11) 92610-2769
            </div>
          </div>

        </div>

        {/* Exclusive Modules Sub-Section */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 bg-red-950/40 px-3.5 py-1 rounded-full border border-red-600/30 inline-block mb-2">
              MÓDULOS PRÁTICOS DE APROFUNDAMENTO
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display">
              3 Ferramentas Práticas de Aprofundamento
            </h3>
            <p className="text-xs md:text-sm text-white/60 mt-2">
              Ferramentas aceleradoras para quem deseja dar um passo ainda mais profundo no seu processo.
            </p>
          </div>

          <div className="space-y-8">
            {BONUSES.map((bonus) => (
              <div
                key={bonus.id}
                className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-2xl hover:border-red-600/40 transition-all relative overflow-hidden"
              >
                {/* Image / Mockup preview */}
                <div className="w-full md:w-1/3 shrink-0 rounded-lg overflow-hidden bg-gradient-to-b from-zinc-900 to-black border border-white/10 p-3 flex items-center justify-center">
                  <BonusCardImage bonus={bonus} />
                </div>

                {/* Content */}
                <div className="w-full md:w-2/3 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="inline-block px-3 py-1 rounded-full bg-red-950/60 text-red-400 border border-red-600/30 text-xs font-extrabold uppercase tracking-wider">
                      MÓDULO DE APROFUNDAMENTO {bonus.id}
                    </div>
                  </div>

                  <h4 className="text-xl md:text-2xl font-extrabold text-white font-display">{bonus.title}</h4>
                  <p className="text-sm font-semibold text-red-500 font-serif italic">{bonus.tagline}</p>

                  <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                    {bonus.description}
                  </p>

                  <div className="p-3.5 rounded-lg bg-black border border-white/10 text-xs text-white/80 space-y-1">
                    <span className="font-bold text-red-500 uppercase tracking-wider block">🎯 QUANDO ISSO TE SALVA:</span>
                    <p className="text-white/80">{bonus.whenItHelps}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Extra guarantees summary row */}
        <div className="mt-12 p-6 rounded-xl bg-[#0a0a0a] border border-white/10 flex flex-wrap items-center justify-around gap-6 text-center text-xs md:text-sm text-white/80">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-red-500" />
            <span>Acesso Vitalício Garantido</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-red-500" />
            <span>Atualizações Futuras Incluídas</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-500" />
            <span>Suporte via WhatsApp: (11) 92610-2769</span>
          </div>
        </div>

      </div>
    </section>
  );
};
