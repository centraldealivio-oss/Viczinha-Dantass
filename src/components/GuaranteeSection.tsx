import React from 'react';
import { Award, ShieldCheck, RefreshCw } from 'lucide-react';

export const GuaranteeSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  return (
    <section className="py-16 md:py-20 bg-[#050505] text-white relative border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 sm:p-10 text-center relative overflow-hidden shadow-2xl">
          
          <div className="w-20 h-20 rounded-full bg-black text-red-500 border border-white/10 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(220,38,38,0.2)]">
            <Award className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 bg-red-950/40 px-3.5 py-1 rounded-full border border-red-600/30 inline-block mb-3">
            SEU INVESTIMENTO ESTÁ 100% PROTEGIDO
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display mb-4">
            Garantia Incondicional de <span className="text-red-600 font-serif italic">7 Dias</span>
          </h2>

          <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-6 font-light">
            Se depois de ouvir o audiobook e aplicar o que está no material você sentir que não fez sentido para o seu caso, basta nos enviar uma mensagem dentro do prazo de 7 dias e devolveremos 100% do seu dinheiro. Sem perguntas, sem enrolação e sem letras miúdas. O risco é inteiramente nosso.
          </p>

          <div className="inline-flex items-center gap-2 text-xs md:text-sm text-white font-semibold bg-black px-4 py-2 rounded-full border border-white/10">
            <ShieldCheck className="w-4 h-4 text-red-500" />
            <span>Risco Zero • Teste sem compromisso por 7 dias inteiros</span>
          </div>

        </div>
      </div>
    </section>
  );
};
