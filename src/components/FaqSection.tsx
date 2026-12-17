import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/offerData';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

export const FaqSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-[#050505] text-white relative border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 bg-red-950/40 px-3.5 py-1 rounded-full border border-red-600/30 inline-block mb-3">
            PERGUNTAS FREQUENTES (FAQ)
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
            Ainda tem <span className="font-serif italic text-red-600">dúvidas</span>? A gente responde:
          </h2>
          <p className="text-white/70 text-sm mt-2">
            Clique nas perguntas abaixo para entender todos os detalhes antes de adquirir.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-[#0a0a0a] border-red-600/50 shadow-lg'
                    : 'bg-[#0a0a0a] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-5 text-left font-bold text-base md:text-lg text-white flex items-center justify-between gap-4 cursor-pointer font-display"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-red-500 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs md:text-sm text-white/70 leading-relaxed border-t border-white/10 pt-4 animate-fade-in">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA below FAQ */}
        <div className="mt-12 text-center space-y-4">
          <p className="text-xs text-white/60">Tirou todas as suas dúvidas?</p>
          
          <a
            href="https://wa.me/5511926102769"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-bold hover:bg-emerald-900/60 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Falar com o Suporte no WhatsApp: (11) 92610-2769</span>
          </a>
        </div>

      </div>
    </section>
  );
};
