import React, { useState } from 'react';
import { TESTIMONIALS, WHATSAPP_TESTIMONIALS } from '../data/offerData';
import { Star, Quote, CheckCircle, Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todas as Histórias' },
    { id: 'brigas', label: 'Brigas Repetitivas' },
    { id: 'ciume', label: 'Ciúme e Insegurança' },
    { id: 'afastamento', label: 'Silêncio e Afastamento' },
    { id: 'autossabotagem', label: 'Autossabotagem' }
  ];

  const filtered = filterCategory === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.category === filterCategory);

  return (
    <section className="py-16 md:py-24 bg-[#050505] text-white relative border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="p-3 rounded-full bg-red-950/40 text-red-500 w-fit mx-auto mb-3 border border-red-600/30">
            <Quote className="w-6 h-6" />
          </div>

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 bg-red-950/40 px-3.5 py-1 rounded-full border border-red-600/30 inline-block mb-3">
            PROVA SOCIAL VERIFICADA • RESULTADOS REAIS
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
            Pessoas reais, <span className="font-serif italic text-red-600">relacionamentos transformados</span>
          </h2>
          <p className="text-white/70 text-sm md:text-base mt-2">
            Veja como o Método "Antes da Explosão" ajudou centenas de mulheres e homens a desarmar o ciclo de brigas e desconfiança.
          </p>
        </div>

        {/* WhatsApp Real Chat Proof Row */}
        <div className="mb-16 bg-[#0a0a0a] border border-emerald-600/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
            <div className="p-2.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-600/40">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white font-display flex items-center gap-2">
                <span>Mensagens Recebidas no Nosso WhatsApp</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-600/40 uppercase">
                  Depoimentos Diretos
                </span>
              </h3>
              <p className="text-xs text-white/60">Prints e mensagens enviadas espontaneamente por alunas que aplicaram o método</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHATSAPP_TESTIMONIALS.map((wa) => (
              <div
                key={wa.id}
                className="bg-[#111b21] border border-emerald-900/50 rounded-xl p-4 shadow-lg flex flex-col justify-between text-left relative"
              >
                <div>
                  {/* WhatsApp header inside bubble */}
                  <div className="flex items-center justify-between text-xs text-emerald-400/90 font-medium mb-2 pb-2 border-b border-white/5">
                    <span className="font-bold text-white flex items-center gap-1">
                      {wa.name}
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    </span>
                    <span className="text-[10px] text-white/40">{wa.date} às {wa.time}</span>
                  </div>

                  {/* Message body */}
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-sans">
                    "{wa.message}"
                  </p>
                </div>

                <div className="mt-4 pt-2 flex items-center justify-between text-[10px] text-emerald-400/80 font-mono">
                  <span>Aluna Verificada</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Mensagem Real
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-4 py-2 text-xs md:text-sm font-semibold transition-all cursor-pointer rounded-lg ${
                filterCategory === cat.id
                  ? 'bg-red-600 text-white font-bold shadow-lg shadow-red-600/20'
                  : 'bg-black text-white/60 hover:text-white hover:bg-black/80 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(t => (
            <div
              key={t.id}
              className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 shadow-xl flex flex-col justify-between hover:border-red-600/40 transition-all duration-300 relative group"
            >
              <div>
                {/* Avatar & Info Header */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=dc2626&color=fff`;
                    }}
                    className="w-12 h-12 rounded-full object-cover border-2 border-red-600/60 shrink-0 bg-zinc-900"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-1.5 font-display">
                      <span>{t.name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />
                    </h4>
                    <p className="text-xs text-red-500 font-mono">{t.handle}</p>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Highlight Title */}
                <h5 className="text-sm font-bold text-white mb-2 leading-snug font-display">
                  "{t.highlight}"
                </h5>

                {/* Body Quote */}
                <p className="text-xs md:text-sm text-white/70 font-serif italic leading-relaxed">
                  "{t.text}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-white/40 flex justify-between items-center">
                <span className="uppercase font-semibold tracking-wider text-white/60">Compra Verificada</span>
                <span className="text-red-500 font-medium">Relacionamento Salvo</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={onCtaClick}
            className="py-4 px-8 rounded-none bg-red-600 hover:bg-red-700 text-white font-extrabold text-base md:text-lg shadow-xl transition-all hover:scale-105 cursor-pointer inline-flex items-center gap-2 uppercase tracking-widest font-display border border-red-500/50"
          >
            <Sparkles className="w-5 h-5 text-white" />
            <span>QUERO TER ESSA MESMA TRANSFORMAÇÃO HOJE</span>
          </button>
        </div>

      </div>
    </section>
  );
};
