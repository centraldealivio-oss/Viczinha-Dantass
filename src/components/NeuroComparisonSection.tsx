import React from 'react';
import { XCircle, CheckCircle, Flame, Shield, ArrowRight } from 'lucide-react';

export const NeuroComparisonSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  return (
    <section className="py-16 md:py-24 bg-[#050505] text-white relative border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 bg-red-950/40 px-3.5 py-1 rounded-full border border-red-600/30 inline-block mb-3">
            O IMPACTO DA SUA DECISÃO HOJE
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display">
            Qual dessas duas vidas você prefere viver no seu relacionamento <span className="font-serif italic text-red-600">daqui a 30 dias</span>?
          </h2>
          <p className="text-white/70 text-sm md:text-base mt-3">
            A dor de continuar no piloto automático versus a paz e maturidade de dominar seu próprio cérebro.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          
          {/* Path A - WITHOUT Method */}
          <div className="bg-[#0a0a0a] border border-red-600/30 rounded-xl p-6 md:p-8 space-y-6 relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-red-950/60 text-red-500 border border-red-600/30">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-red-500 font-display">CAMINHO A: SEM O MÉTODO</h3>
                  <p className="text-xs text-white/50">Continuar no Piloto Automático</p>
                </div>
              </div>
              <XCircle className="w-7 h-7 text-red-500/80" />
            </div>

            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✕</span>
                <p><strong className="text-white">Brigas semanais repetitivas</strong> sempre pelos mesmos motivos fúteis, desgastando o amor aos poucos.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✕</span>
                <p><strong className="text-white">Ressaca moral pós-explosão:</strong> o remorso sufocante de ter gritado ou xingado e ver a mágoa nos olhos do outro.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✕</span>
                <p><strong className="text-white">Ciúme paranoico e investigativo</strong> que gasta toda sua energia conferindo redes sociais, curtidas e horários.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✕</span>
                <p><strong className="text-white">Silêncios de dias e distanciamento:</strong> o acúmulo de raiva não dita que transforma a casa num ambiente gelado.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✕</span>
                <p><strong className="text-white">Risco real de término definitivo:</strong> o esgotamento total da paciência do parceiro(a) até não haver mais volta.</p>
              </li>
            </ul>

            <div className="p-3.5 bg-black/80 border border-red-600/30 text-xs text-red-400 font-medium">
              ⚠️ <strong>Custo Emocional:</strong> Viver pisando em ovos, com medo de perder a pessoa e com vergonha das próprias reações.
            </div>
          </div>

          {/* Path B - WITH Method */}
          <div className="bg-[#0a0a0a] border border-red-600/60 rounded-xl p-6 md:p-8 space-y-6 relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-black text-red-500 border border-white/10">
                  <Shield className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-display">CAMINHO B: COM O MÉTODO</h3>
                  <p className="text-xs text-red-500 font-medium">Com o Antes da Explosão</p>
                </div>
              </div>
              <CheckCircle className="w-7 h-7 text-red-500" />
            </div>

            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✓</span>
                <p><strong className="text-white">Percepção imediata do gatilho:</strong> saber exatamente quando seu corpo começa a acelerar e desarmar antes do estopim.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✓</span>
                <p><strong className="text-white">Conversas adultas e calmas:</strong> conseguir expressar incômodos e limites sem gritar, acusar ou perder a razão.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✓</span>
                <p><strong className="text-white">Segurança e paz no peito:</strong> liberdade em relação ao ciúme doentio, sabendo diferenciar fatos de medos antigos.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✓</span>
                <p><strong className="text-white">Conexão emocional blindada:</strong> o parceiro passa a se sentir seguro ao seu lado, abrindo espaço para intimidade e carinho.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold text-base shrink-0">✓</span>
                <p><strong className="text-white">Orgulho do seu autocontrole:</strong> olhar no espelho e saber que você é maduro(a) e dono(a) das suas ações.</p>
              </li>
            </ul>

            <div className="p-3.5 bg-black/80 border border-white/10 text-xs text-white/80 font-medium">
              💡 <strong>Ganho Real:</strong> Salvamento do vínculo afetivo, tranquilidade mental e dignidade nas conversas a dois.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
