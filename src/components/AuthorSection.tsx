import React, { useState } from 'react';
import { GraduationCap, Award, Heart, CheckCircle, User } from 'lucide-react';
import isabellaImg from '../assets/images/isabella_xavier.jpg';

export const AuthorSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="py-16 md:py-20 bg-[#050505] text-white border-b border-white/10 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#0a0a0a] border border-white/10 rounded-xl p-6 md:p-10 shadow-2xl">
          
          {/* Author Image Column */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-red-600/80 shadow-[0_0_40px_rgba(220,38,38,0.3)] bg-zinc-900 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src="https://i.ibb.co/Y7BYYnqv/Captura-de-tela-2026-07-22-224407.png"
                    alt="Isabella Xavier"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.includes('/images/isabella_xavier.png')) {
                        target.src = '/images/isabella_xavier.png';
                      } else {
                        setImgError(true);
                      }
                    }}
                    className="w-full h-full object-cover filter brightness-100 hover:scale-105 transition-all duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <User className="w-20 h-20 text-red-500/70 mb-2" />
                    <span className="text-sm font-bold text-white font-display">Isabella Xavier</span>
                  </div>
                )}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-red-600 text-white p-2.5 rounded-full border-2 border-black shadow-lg">
                <GraduationCap className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Author Description Column */}
          <div className="md:col-span-7 space-y-4 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 bg-red-950/40 px-3.5 py-1 rounded-full border border-red-600/30 inline-block">
              AUTORA E PESQUISADORA
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              Quem escreveu o <span className="text-red-600 font-serif italic">"Antes da Explosão"</span>
            </h2>

            <h3 className="text-lg font-semibold text-white">
              Isabella Xavier — Especialista em Neurociência Comportamental
            </h3>

            <div className="space-y-3 text-sm text-white/70 leading-relaxed font-light">
              <p>
                Isabella Xavier estudou neurociência comportamental e psicologia aplicada à tomada de decisão. O método <em className="text-white font-serif">Antes da Explosão</em> nasceu de uma pergunta simples que intrigou sua carreira: <strong className="text-white">"Por que a gente sabe exatamente o que deveria fazer, e mesmo assim continua fazendo o oposto na hora da raiva?"</strong>
              </p>
              <p>
                A partir de anos de análise de padrões de resposta emocional e neurobiologia do apego, ela criou um material direto que já ajudou centenas de leitores a enxergar, pela primeira vez, o motivo real por trás de suas reações automáticas — sem fórmulas prontas, sem enrolação e sem clichês de autoajuda.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 justify-center md:justify-start text-xs text-white/60 font-medium">
              <span className="flex items-center gap-1 text-red-500">
                <CheckCircle className="w-4 h-4 text-red-500" /> Base Científica Comprovada
              </span>
              <span className="flex items-center gap-1 text-white">
                <Award className="w-4 h-4 text-red-500" /> Centenas de Leitores Impactados
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
