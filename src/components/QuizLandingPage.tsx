import React from 'react';
import { Brain, ShieldCheck, Star, Users, Sparkles, ArrowRight, Lock } from 'lucide-react';
import { InteractiveQuiz } from './InteractiveQuiz';

interface QuizLandingPageProps {
  onGoToSalesPage: () => void;
  onDirectCheckout: () => void;
}

export const QuizLandingPage: React.FC<QuizLandingPageProps> = ({ onGoToSalesPage, onDirectCheckout }) => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans antialiased selection:bg-red-600 selection:text-white flex flex-col justify-between">
      
      {/* Top Header Bar for Quiz Portal */}
      <header className="border-b border-white/10 bg-black/80 backdrop-blur-md sticky top-0 z-50 py-3.5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-950 border border-red-600/50 text-red-500">
              <Brain className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-xs sm:text-sm font-black tracking-tight text-white font-display block uppercase">
                MÉTODO ANTES DA EXPLOSÃO
              </span>
              <span className="text-[10px] text-white/60 block font-mono">
                Diagnóstico de Reatividade Neuroemocional
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/30 font-mono font-medium">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Diagnóstico Seguro &amp; Anônimo</span>
            <span className="sm:hidden">Anônimo</span>
          </div>
        </div>
      </header>

      {/* Main Top of Funil Container */}
      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6 max-w-4xl mx-auto w-full space-y-8">
        
        {/* Trust Badges & Social Proof Hook */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-950 via-zinc-900 to-red-950 border border-red-500/40 text-red-400 text-[11px] sm:text-xs font-black uppercase tracking-[0.12em] shadow-lg">
            <Users className="w-3.5 h-3.5 text-red-500 shrink-0" />
            <span>+14.820 DIAGNÓSTICOS REALIZADOS ESTE MÊS</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15] font-display">
            Descubra qual é o <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-300 to-white">Gatilho Oculto do Seu Cérebro</span> antes da próxima briga no relacionamento
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed font-light">
            Responda a estas <strong className="text-white font-semibold">5 perguntas rápidas (1 minuto)</strong> para mapear seu padrão neuroemocional e liberar sua <strong className="text-amber-300 font-semibold">Trilha Direcionada de Escuta do Audiobook</strong> por apenas R$ 17,90.
          </p>

          <div className="flex items-center justify-center gap-4 text-xs text-white/60 font-medium pt-1">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> 100% Anônimo & Seguro
            </span>
            <span className="flex items-center gap-1 text-amber-300">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> Nota 4.9/5.0
            </span>
          </div>
        </div>

        {/* Embedded Interactive 5-Question Quiz */}
        <div className="w-full shadow-[0_0_50px_rgba(220,38,38,0.15)] rounded-2xl">
          <InteractiveQuiz onCtaClick={onGoToSalesPage} onViewSalesPage={onGoToSalesPage} hideHeader={true} />
        </div>

      </main>

      {/* Quiz Footer */}
      <footer className="py-6 border-t border-white/10 bg-black text-center text-xs text-white/50 space-y-2 px-4">
        <p className="max-w-xl mx-auto font-light">
          Método Antes da Explosão © {new Date().getFullYear()} — Todos os direitos reservados.
        </p>
        <div className="flex justify-center gap-4 text-[11px] text-white/40">
          <span>Termos de Uso</span>
          <span>•</span>
          <span>Políticas de Privacidade</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-emerald-500" /> Diagnóstico Protegido</span>
        </div>
      </footer>

    </div>
  );
};
