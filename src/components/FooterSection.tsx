import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const FooterSection: React.FC = () => {
  return (
    <footer className="py-10 bg-[#050505] text-white/50 text-xs border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
        
        <div className="flex items-center justify-center gap-2 font-bold text-white font-display">
          <ShieldAlert className="w-4 h-4 text-red-500" />
          <span>Central de Alívio • Método Antes da Explosão</span>
        </div>

        <p className="max-w-2xl mx-auto text-white/60 leading-relaxed font-light">
          Central de Alívio — Todos os direitos reservados. Este material tem caráter educacional e não substitui acompanhamento profissional de saúde mental.
        </p>

        <div className="pt-2 text-white/50 text-[11px] flex flex-wrap justify-center items-center gap-4">
          <a href="#privacy" className="hover:text-red-500 transition-colors">Termos de Uso</a>
          <span>•</span>
          <a href="#privacy" className="hover:text-red-500 transition-colors">Políticas de Privacidade</a>
          <span>•</span>
          <a href="https://wa.me/5511926102769" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors text-emerald-400/90 font-medium">
            Suporte WhatsApp: +55 (11) 92610-2769
          </a>
        </div>

      </div>
    </footer>
  );
};
