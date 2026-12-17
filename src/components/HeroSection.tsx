import React, { useState } from 'react';
import { Flame, CheckCircle2, ArrowRight, Sparkles, Lock, BookOpen, Star, ShieldCheck, Zap, Heart, Brain, ShieldAlert, Headphones, Activity } from 'lucide-react';
import { OFFER_PRICE } from '../data/offerData';

export const HeroSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden bg-[#050505] text-white border-b border-white/10">
      {/* Background ambient lighting effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-red-950/40 via-red-900/15 to-transparent blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-red-950/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Urgent & Empathetic Curiosity Hook Banner */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-950 via-red-900/60 to-red-950 border border-red-500/60 text-red-400 text-xs sm:text-sm font-extrabold tracking-[0.12em] uppercase shadow-[0_0_25px_rgba(220,38,38,0.4)] backdrop-blur-md">
            <Flame className="w-4 h-4 text-red-500 animate-pulse fill-red-500/50 shrink-0" />
            <span>MÉTODO NEUROCIENTÍFICO DE DESARME EM 3 SEGUNDOS</span>
          </div>
        </div>

        {/* Reconstructed Professional Conversion Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8 space-y-4">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12] font-display">
            Desarme as brigas repetitivas e recupere o amor e a paz do seu relacionamento em até <span className="text-white font-black underline decoration-red-600 decoration-4">7 dias</span>...
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-300 to-white block mt-2 text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold font-sans">
              Sem precisar calar o que sente, sem discussões diárias e sem medo de ser ignorada.
            </span>
          </h1>

          <p className="text-sm sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-normal pt-1">
            Com o Audiobook prático e direto <strong className="text-white font-bold underline decoration-red-500">"Antes da Explosão"</strong>, você descobre no seu fone de ouvido como controlar reações impulsivas no momento da raiva, desativar os gatilhos da ansiedade e fazer o seu parceiro te ouvir com <strong className="text-white font-bold border-b border-red-500/60 pb-0.5">respeito, carinho e cumplicidade</strong>.
          </p>
        </div>

        {/* 4 Neurotransmitter & Brain Activation Visual Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-4xl mx-auto mb-10">
          <div className="bg-[#0e0e0e] border border-red-500/30 rounded-xl p-3 text-center flex flex-col items-center justify-center gap-1 shadow-lg">
            <div className="flex items-center gap-1.5 text-red-400 font-bold text-xs uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>DOPAMINA</span>
            </div>
            <span className="text-[11px] text-white/80 font-medium">Clareza & Resultados em 7 Dias</span>
          </div>

          <div className="bg-[#0e0e0e] border border-emerald-500/30 rounded-xl p-3 text-center flex flex-col items-center justify-center gap-1 shadow-lg">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 fill-emerald-400/30" />
              <span>OCITOCINA</span>
            </div>
            <span className="text-[11px] text-white/80 font-medium">Volte a Ter Carinho & Paz no Lar</span>
          </div>

          <div className="bg-[#0e0e0e] border border-rose-500/30 rounded-xl p-3 text-center flex flex-col items-center justify-center gap-1 shadow-lg">
            <div className="flex items-center gap-1.5 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5" />
              <span>ENDORFINA</span>
            </div>
            <span className="text-[11px] text-white/80 font-medium">Fim do Aperto no Peito & Cansaço</span>
          </div>

          <div className="bg-[#0e0e0e] border border-red-500/30 rounded-xl p-3 text-center flex flex-col items-center justify-center gap-1 shadow-lg">
            <div className="flex items-center gap-1.5 text-red-300 font-bold text-xs uppercase tracking-wider">
              <Brain className="w-3.5 h-3.5" />
              <span>SEROTONINA</span>
            </div>
            <span className="text-[11px] text-white/80 font-medium">Sinta-se Forte e Respeitada</span>
          </div>
        </div>

        {/* Main 2-Column Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto mb-10">
          
          {/* Left Column: Specific Story Callout & Key Benefit Bullets */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Mirroring Story Callout Box */}
            <div className="bg-gradient-to-r from-red-950/50 via-[#0d0d0d] to-black border-l-4 border-red-600 rounded-r-xl p-5 shadow-2xl space-y-2">
              <span className="text-xs font-bold text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-red-500" />
                VOCÊ RECONHECE ESSE SEGUNDO?
              </span>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-serif italic">
                "Você promete para si mesma que dessa vez vai manter a calma. Mas numa fração de segundo, o tom de voz dele muda, seu coração dispara e seu cérebro entra em modo de defesa automático. Quando percebe, você já falou o que não devia e chora de frustração se perguntando por que fez isso de novo..."
              </p>
              <p className="text-xs text-red-300 font-semibold pt-1 font-sans">
                ✨ O Audiobook 'Antes da Explosão' foi desenhado especificamente para você assumir o comando exatamente nessa fração de segundo.
              </p>
            </div>

            {/* Feature Bullets Grid */}
            <div className="space-y-3.5 bg-[#0a0a0a] border border-white/10 rounded-xl p-5 sm:p-6 shadow-2xl">
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-md bg-red-950/80 text-red-500 border border-red-600/30 shrink-0 mt-0.5">
                  <Zap className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-snug">
                  <strong className="text-white font-semibold">Paz em Menos de 7 Dias:</strong> Um método direto e simples, pensado para a rotina corrida de quem não tem tempo a perder.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-md bg-red-950/80 text-red-500 border border-red-600/30 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-snug">
                  <strong className="text-white font-semibold">Desarme as Brigas em 3 Segundos:</strong> Saiba exatamente como desativar a amígdala cerebral antes que o diálogo vire discussão.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-md bg-red-950/80 text-red-500 border border-red-600/30 shrink-0 mt-0.5">
                  <BookOpen className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-snug">
                  <strong className="text-white font-semibold">Format de Audiobook Prático:</strong> Escute no carro, na academia ou com fone de ouvido em momentos de descanso.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-md bg-red-950/80 text-red-400 border border-red-600/30 shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-snug">
                  <strong className="text-white font-semibold">Kit Completo Inclui 3 Bônus Práticos:</strong> Protocolo 100 BPM, Raio-X do Gatilho e Blindagem do Vínculo.
                </p>
              </div>
            </div>

            {/* Call to Action Button Block */}
            <div className="space-y-3 pt-2">
              {/* Highlight Price Above the Fold */}
              <div className="bg-red-950/60 border border-red-600/40 rounded-xl p-3.5 text-center shadow-lg">
                <span className="text-[11px] uppercase text-red-400 font-extrabold tracking-wider block">OFERTA ESPECIAL COM DESCONTO DE LANÇAMENTO</span>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="text-xs text-white/50 line-through font-medium">De R$ 47,00</span>
                  <span className="text-xl sm:text-2xl font-black text-white font-display">Por apenas <span className="text-emerald-400">R$ 17,90</span></span>
                  <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-600/40 font-bold px-2 py-0.5 rounded">62% OFF</span>
                </div>
              </div>

              <button
                onClick={onCtaClick}
                className="w-full py-4 sm:py-5 px-6 rounded-none bg-red-600 hover:bg-red-700 text-white font-extrabold text-base sm:text-lg md:text-xl shadow-[0_0_30px_rgba(220,38,38,0.4)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 sm:gap-3 cursor-pointer group border border-red-500/50 uppercase tracking-wider font-display"
              >
                <Sparkles className="w-5 h-5 text-white shrink-0" />
                <span>QUERO O MEU PLANO DE 7 DIAS AGORA</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform shrink-0" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-white/60 font-medium">
                <span className="flex items-center gap-1 text-white/90">
                  <Lock className="w-3.5 h-3.5 text-red-500" /> Compra 100% Segura
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-red-400 font-bold">
                  Acesso Imediato no E-mail por {OFFER_PRICE.current}
                </span>
                <span>•</span>
                <span className="text-white/80">Garantia Incondicional de 7 Dias</span>
              </div>
            </div>

          </div>

          {/* Right Column: Book Cover Mockup & Social Proof Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            
            <div className="relative group w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[320px] mb-6">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-red-500 to-red-800 rounded-2xl blur-xl opacity-50 group-hover:opacity-80 transition duration-500"></div>

              {!imgError ? (
                <img
                  src="https://i.ibb.co/MknXtDHj/Chat-GPT-Image-25-de-jul-de-2026-00-26-48-Copia.png"
                  alt="Ebook Antes da Explosão"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.includes('/images/ebook_main_cover.png')) {
                      target.src = '/images/ebook_main_cover.png';
                    } else {
                      setImgError(true);
                    }
                  }}
                  className="relative rounded-xl shadow-2xl border border-white/20 w-full h-auto transform group-hover:scale-105 transition-transform duration-500 object-cover"
                />
              ) : (
                <div className="relative aspect-[3/4] w-full rounded-xl bg-gradient-to-br from-red-950 via-zinc-900 to-black p-6 border-2 border-red-600/80 shadow-2xl flex flex-col justify-between text-left group-hover:scale-105 transition-transform duration-500">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-black tracking-widest text-red-500 bg-red-950/80 px-2.5 py-1 rounded border border-red-600/40 uppercase">
                      AUDIOBOOK COMPLETO
                    </span>
                    <BookOpen className="w-5 h-5 text-red-500" />
                  </div>

                  <div className="my-auto space-y-1">
                    <h3 className="text-2xl font-black text-white font-display uppercase tracking-tight leading-none">
                      ANTES DA <br />
                      <span className="text-red-600 font-serif italic text-3xl">EXPLOSÃO</span>
                    </h3>
                    <p className="text-xs text-white/70 font-medium">
                      Neurociência Aplicada aos Relacionamentos
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-red-400 font-bold">
                    <span>ISABELLA XAVIER</span>
                    <span className="text-red-500">MÉTODO PRÁTICO</span>
                  </div>
                </div>
              )}
            </div>

            {/* Social Proof Floating Badge */}
            <div className="w-full max-w-[300px] bg-[#0a0a0a] border border-white/10 rounded-xl p-4 shadow-xl text-center space-y-2">
              <div className="flex items-center justify-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs font-bold text-white ml-1.5">4.9 / 5.0</span>
              </div>

              <p className="text-xs text-white/80 font-medium">
                Mais de <strong className="text-red-500 font-bold">3.480 alunas</strong> transformaram seus relacionamentos
              </p>

              <div className="flex items-center justify-center gap-1 text-[11px] text-emerald-400 font-semibold pt-1 border-t border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Método 100% Aprovado</span>
              </div>
            </div>

          </div>

        </div>

        {/* Horizontal Trust & Stats Ribbon */}
        <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-lg p-3.5 flex flex-col items-center justify-center">
            <span className="text-xl sm:text-2xl font-black text-red-500 font-display">3.480+</span>
            <span className="text-xs text-white/70 font-medium">Alunas Impactadas</span>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 rounded-lg p-3.5 flex flex-col items-center justify-center">
            <span className="text-xl sm:text-2xl font-black text-emerald-400 font-display">98.4%</span>
            <span className="text-xs text-white/70 font-medium">Taxa de Satisfação</span>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 rounded-lg p-3.5 flex flex-col items-center justify-center">
            <span className="text-xl sm:text-2xl font-black text-red-400 font-display">7 Dias</span>
            <span className="text-xs text-white/70 font-medium">Garantia Total de Risco Zero</span>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 rounded-lg p-3.5 flex flex-col items-center justify-center">
            <span className="text-xl sm:text-2xl font-black text-white font-display">100%</span>
            <span className="text-xs text-white/70 font-medium">Acesso Imediato no E-mail</span>
          </div>
        </div>

      </div>
    </section>
  );
};


