import React, { useState, useEffect } from 'react';
import { QUIZ_QUESTIONS, OFFER_PRICE } from '../data/offerData';
import { CheckCircle, ArrowRight, RotateCcw, Sparkles, Brain, ShieldAlert, Zap, Lock, Loader2, Check, UserCheck, Activity, Award } from 'lucide-react';

export const InteractiveQuiz: React.FC<{ onCtaClick: () => void; onViewSalesPage?: () => void; hideHeader?: boolean }> = ({ onCtaClick, onViewSalesPage, hideHeader = false }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, { pattern: string; label: string; description: string }>>({});
  const [activeInsight, setActiveInsight] = useState<{
    questionId: number;
    optionIdx: number;
    pattern: string;
    label: string;
    description: string;
    insightTitle: string;
    insight: string;
  } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [analysisStepText, setAnalysisStepText] = useState<string>('Iniciando análise neuroemocional...');
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  const handleSelectOption = (
    questionId: number,
    pattern: string,
    label: string,
    description: string,
    insightTitle: string,
    insight: string,
    optionIdx: number
  ) => {
    // Record selected answer for question
    const updated = { ...selectedAnswers, [questionId]: { pattern, label, description } };
    setSelectedAnswers(updated);

    // Show educational/neuro-informative insight card instantly
    setActiveInsight({
      questionId,
      optionIdx,
      pattern,
      label,
      description,
      insightTitle,
      insight
    });
  };

  const handleProceedNextStep = () => {
    setActiveInsight(null);
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
      if (typeof window !== 'undefined') {
        const quizElement = document.getElementById('quiz-container');
        if (quizElement) {
          quizElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else {
      startDiagnosticAnalysis();
    }
  };

  const startDiagnosticAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisProgress(15);
    setAnalysisStepText('Cruzando dados das suas 5 respostas...');

    setTimeout(() => {
      setAnalysisProgress(40);
      setAnalysisStepText('Mapeando hiperatividade da amígdala e cortisol...');
    }, 800);

    setTimeout(() => {
      setAnalysisProgress(70);
      setAnalysisStepText('Sincronizando com o método "Antes da Explosão"...');
    }, 1600);

    setTimeout(() => {
      setAnalysisProgress(95);
      setAnalysisStepText('Estruturando Plano Personalizado de 7 Dias por R$ 17,90...');
    }, 2400);

    setTimeout(() => {
      setAnalysisProgress(100);
      setIsAnalyzing(false);
      setQuizCompleted(true);
    }, 3100);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setCurrentStep(0);
    setActiveInsight(null);
    setIsAnalyzing(false);
    setQuizCompleted(false);
    setAnalysisProgress(0);
  };

  // Determine dominant pattern from answers
  const getDominantPattern = () => {
    const counts: Record<string, number> = { ciume: 0, explosao: 0, afastamento: 0, autossabotagem: 0 };
    (Object.values(selectedAnswers) as Array<{ pattern: string; label: string; description: string }>).forEach((ans) => {
      const p = ans?.pattern;
      if (p && counts[p] !== undefined) {
        counts[p] = counts[p] + 1;
      }
    });

    let topPattern = 'ciume';
    let max = -1;
    Object.entries(counts).forEach(([k, v]) => {
      if (v > max) {
        max = v;
        topPattern = k;
      }
    });

    const q1Label = selectedAnswers[1]?.label || 'Demora de mensagens e tom de voz';
    const q2Label = selectedAnswers[2]?.label || 'Aceleração cardíaca rápida';
    const q3Label = selectedAnswers[3]?.label || 'Ataque ou silêncio involuntário';
    const q4Label = selectedAnswers[4]?.label || 'Medo de desgastar o vínculo';
    const q5Label = selectedAnswers[5]?.label || 'Paz mental e conversa respeitosa';

    switch (topPattern) {
      case 'ciume':
        return {
          patternName: 'Ciúme Reativo e Alerta de Amígdala Hiperativa',
          code: 'PERFIL #01 - ANX-CIU',
          severity: 'Gatilho de Alta Sensibilidade e Desconfiança',
          badgeColor: 'text-amber-400 bg-amber-950/80 border-amber-500/50',
          rootCause: 'Sua mente aprendeu a associar pequenos sinais de distância a uma ameaça iminente de substituição ou rejeição, acionando o cortisol antes de você pensar.',
          chapterFocus: 'Capítulo 3: Desarmando a Falsa Paranoja e o Alerta de Desconfiança',
          bonusFocus: 'Bônus 2: Raio-X do Gatilho + Bônus 1: Protocolo 100 BPM',
          step1To2: 'Desativar o alerta de desconfiança nos primeiros 3 segundos após o gatilho.',
          step3To4: 'Restabelecer a segurança interna sem precisar interrogar ou vigiar o celular.',
          step5To7: 'Trocar o confronto por comunicação serena e atrativa que gera respeito imediato.',
          customSolutionText: `Detectamos que seu maior gatilho é: "${q1Label}". O Audiobook Antes da Explosão vai te dar o passo a passo direto para desligar essa faísca antes do nó no peito.`
        };
      case 'explosao':
        return {
          patternName: 'Impulsividade Emocional e Síndrome dos 100 BPM',
          code: 'PERFIL #02 - IMP-EXP',
          severity: 'Gatilho de Tensão Acumulada e Perda do Córtex',
          badgeColor: 'text-red-400 bg-red-950/80 border-red-500/50',
          rootCause: 'Você guarda desconfortos até que os batimentos atingem 100 BPM. A partir daí, a parte lógica do cérebro desliga e o impulso de ataque assume.',
          chapterFocus: 'Capítulo 4: O Freio Neurobiológico para Falar sem Arrependimento',
          bonusFocus: 'Bônus 1: Protocolo 100 BPM + Bônus 3: Blindagem do Vínculo',
          step1To2: 'Identificar a elevação cardíaca exata antes de elevar o tom de voz.',
          step3To4: 'Acionar a pausa neurobiológica de emergência de 20 minutos sem gerar rancor.',
          step5To7: 'Fazer o parceiro ouvir suas necessidades de forma calma, clara e respeitada.',
          customSolutionText: `Detectamos que no momento de crise o seu corpo sente: "${q2Label}". Você terá a ferramenta exata para frear o impulso antes de falar palavras duras.`
        };
      case 'afastamento':
        return {
          patternName: 'Defesa por Bloqueio e Muro de Silêncio (Freeze)',
          code: 'PERFIL #03 - BLQ-FRZ',
          severity: 'Gatilho de Esgotamento e Retração Defensiva',
          badgeColor: 'text-sky-400 bg-sky-950/80 border-sky-500/50',
          rootCause: 'Em vez de lutar, seu sistema nervoso escolhe o congelamento para evitar brigas maiores. O silêncio parece proteção, mas afasta o parceiro.',
          chapterFocus: 'Capítulo 5: Como Romper o Muro de Gelo sem Ficar Vulnerável',
          bonusFocus: 'Bônus 3: Blindagem do Vínculo + Bônus 2: Raio-X do Gatilho',
          step1To2: 'Aprender a expressar a necessidade de espaço sem parecer desinteresse ou punição.',
          step3To4: 'Substituir a fuga por frases curtas e estruturadas de aproximação.',
          step5To7: 'Recuperar o carinho e a intimidade leve sem medo de conversas difíceis.',
          customSolutionText: `Seu principal comportamento na crise é: "${q3Label}". O método vai te ensinar como se posicionar sem travar em silêncio por dias.`
        };
      case 'autossabotagem':
      default:
        return {
          patternName: 'Apego Ansioso e Autossabotagem Defensiva',
          code: 'PERFIL #04 - APG-SAB',
          severity: 'Gatilho de Medo do Abandono e Rejeição',
          badgeColor: 'text-purple-400 bg-purple-950/80 border-purple-500/50',
          rootCause: 'Seu cérebro aprendeu que a paz é temporária e gera crises antecipadas para "testar" a presença do parceiro antes de ser abandonada(o).',
          chapterFocus: 'Capítulo 2 e 6: Reprogramando a Segurança de Vínculo e Merecimento',
          bonusFocus: 'Bônus 1, 2 e 3 (Trilogia Completa de Alinhamento)',
          step1To2: 'Desarmar o teste inconsciente de término quando o relacionamento está calmo.',
          step3To4: 'Construir segurança interna sem necessitar de validação constante.',
          step5To7: 'Restabelecer a cumplicidade duradoura e a certeza de ser valorizada(o).',
          customSolutionText: `Seu maior objetivo é: "${q5Label}". No Audiobook você terá o mapa definitivo para parar de se sabotar quando tudo vai bem.`
        };
    }
  };

  const currentQuestion = QUIZ_QUESTIONS[currentStep];
  const dominantResult = quizCompleted ? getDominantPattern() : null;

  return (
    <section className={`relative text-white ${hideHeader ? 'py-0 bg-transparent border-none' : 'py-14 md:py-20 bg-[#050505] border-b border-white/10'}`}>
      {/* Background glow */}
      {!hideHeader && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-red-950/20 rounded-full blur-3xl pointer-events-none"></div>
      )}

      <div className={`max-w-4xl mx-auto relative z-10 ${hideHeader ? 'px-0' : 'px-4 sm:px-6'}`}>
        
        {/* Top Header */}
        {!hideHeader && (
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-950 via-red-900/60 to-red-950 border border-red-500/50 text-red-400 text-xs font-black uppercase tracking-[0.15em] shadow-lg">
              <Brain className="w-4 h-4 text-red-500 animate-pulse" />
              <span>AVALIAÇÃO DE PERFIL NEUROEMOCIONAL (1 MINUTO)</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white font-display tracking-tight">
              Descubra qual é o seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-300 to-white">Padrão de Gatilho Exato</span> e como desarmá-lo em 7 dias
            </h2>
            <p className="text-white/80 text-xs sm:text-sm font-light max-w-xl mx-auto">
              Responda às 5 perguntas abaixo para gerarmos o seu <strong className="text-white font-semibold">Plano de Ação Personalizado</strong> para o Audiobook Antes da Explosão.
            </p>
          </div>
        )}

        {/* Main Quiz Container */}
        <div id="quiz-container" className="bg-[#0a0a0a] border border-white/15 rounded-2xl p-5 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-md">
          
          {/* STEP 1: QUESTION FLOW */}
          {!isAnalyzing && !quizCompleted && (
            <div className="space-y-6">
              
              {/* Progress Header */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-white/70">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-red-500" />
                    Pergunta {currentStep + 1} de {QUIZ_QUESTIONS.length}
                  </span>
                  <span className="text-red-400 font-mono font-extrabold">{Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100)}% concluído</span>
                </div>

                <div className="w-full bg-zinc-900 h-2.5 rounded-full overflow-hidden border border-white/10 p-0.5">
                  <div
                    className="bg-gradient-to-r from-red-700 via-red-500 to-amber-400 h-full rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(220,38,38,0.6)]"
                    style={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Question Text */}
              <div className="bg-black/60 border border-white/10 rounded-xl p-4 sm:p-5">
                <h3 className="text-base sm:text-lg md:text-xl font-black text-white leading-snug font-display flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-red-950 border border-red-600/50 text-red-400 flex items-center justify-center text-sm font-extrabold shrink-0 mt-0.5 shadow-md">
                    {currentStep + 1}
                  </span>
                  <span>{currentQuestion.question}</span>
                </h3>
              </div>

              {/* Options Grid */}
              <div className="space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedAnswers[currentQuestion.id]?.label === opt.label;
                  return (
                    <button
                      key={idx}
                      onClick={() =>
                        handleSelectOption(
                          currentQuestion.id,
                          opt.pattern,
                          opt.label,
                          opt.description,
                          opt.insightTitle,
                          opt.insight,
                          idx
                        )
                      }
                      className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-red-950/90 via-zinc-900 to-amber-950/60 border-amber-500/80 text-white shadow-[0_0_25px_rgba(245,158,11,0.25)] scale-[1.01]'
                          : 'bg-black/80 hover:bg-zinc-900/90 border-white/10 hover:border-red-500/50 text-white/90'
                      }`}
                    >
                      <div className="pr-3 flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'border-amber-400 bg-amber-500 text-black font-bold' : 'border-white/30 group-hover:border-red-400'
                        }`}>
                          {isSelected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>}
                        </div>
                        <span className="text-xs sm:text-sm md:text-base font-normal leading-relaxed">{opt.label}</span>
                      </div>

                      <ArrowRight className={`w-5 h-5 transition-all shrink-0 ${
                        isSelected ? 'text-amber-400 translate-x-1' : 'text-white/30 group-hover:text-red-400 group-hover:translate-x-1'
                      }`} />
                    </button>
                  );
                })}
              </div>

              {/* EDUCATIONAL NEURO-INFORMATIVE FEEDBACK CARD */}
              {activeInsight && activeInsight.questionId === currentQuestion.id && (
                <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-amber-950/40 via-zinc-900/95 to-black border-2 border-amber-500/70 shadow-[0_0_35px_rgba(245,158,11,0.25)] text-left space-y-4 animate-fade-in mt-4">
                  <div className="flex items-center justify-between border-b border-amber-500/25 pb-3">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
                      <span>Informativo Neuroemocional</span>
                    </div>
                    <span className="text-[10px] sm:text-xs bg-amber-950/80 text-amber-300 font-mono px-2.5 py-1 rounded-full border border-amber-500/40 font-bold">
                      Resposta Selecionada ✓
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-sm sm:text-base font-extrabold text-amber-200 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{activeInsight.insightTitle}</span>
                    </h4>
                    
                    <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-light bg-black/60 p-4 rounded-xl border border-amber-500/20 shadow-inner">
                      {activeInsight.insight}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleProceedNextStep}
                      className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer group"
                    >
                      <span>
                        {currentStep < QUIZ_QUESTIONS.length - 1
                          ? `Avançar para Pergunta ${currentStep + 2} de 5`
                          : 'Ver Diagnóstico & Trilha de Escuta do Audiobook'}
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              )}

              {/* Bottom Guarantee Note */}
              <div className="pt-2 text-center flex items-center justify-center gap-2 text-[11px] text-white/50 font-medium">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Suas respostas são 100% confidenciais e usadas apenas para calibrar seu diagnóstico.</span>
              </div>
            </div>
          )}

          {/* STEP 2: ANIMATED ANALYSIS LOADING STATE */}
          {isAnalyzing && (
            <div className="py-12 px-4 text-center space-y-6 animate-fade-in">
              <div className="relative inline-flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border-4 border-red-950 border-t-red-500 animate-spin"></div>
                <Brain className="w-8 h-8 text-red-500 absolute animate-pulse" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-red-400 bg-red-950/80 px-3 py-1 rounded-full border border-red-600/40 inline-block">
                  ANALISANDO SEU PERFIL NEUROEMOCIONAL
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                  {analysisStepText}
                </h3>
              </div>

              <div className="max-w-md mx-auto space-y-2">
                <div className="flex justify-between text-xs text-white/60 font-mono">
                  <span>Diagnóstico Individual</span>
                  <span className="text-emerald-400 font-bold">{analysisProgress}%</span>
                </div>
                <div className="w-full bg-zinc-900 h-3 rounded-full overflow-hidden border border-white/10 p-0.5">
                  <div
                    className="bg-gradient-to-r from-red-600 via-amber-400 to-emerald-400 h-full rounded-full transition-all duration-500 shadow-[0_0_15px_rgba(220,38,38,0.8)]"
                    style={{ width: `${analysisProgress}%` }}
                  ></div>
                </div>
              </div>

              <div className="pt-4 text-xs text-white/50 font-light flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-red-400" />
                <span>Sincronizando capítulos específicos para o seu tipo de gatilho...</span>
              </div>
            </div>
          )}

          {/* STEP 3: HIGH-CONVERTING CUSTOMIZED DIAGNOSTIC RESULT */}
          {quizCompleted && dominantResult && (
            <div className="space-y-6 animate-fade-in text-left">
              
              {/* Header Badge */}
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/50 text-xs font-black uppercase tracking-wider shadow-lg">
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span>TRILHA DIRECIONADA DE ESCUTA NO AUDIOBOOK GERADA COM SUCESSO</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight pt-1">
                  Seu Perfil Mapeado: <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-white">{dominantResult.patternName}</span>
                </h3>
                <span className="text-xs font-mono text-white/60 block">{dominantResult.code} • {dominantResult.severity}</span>
              </div>

              {/* Box 1: Custom Diagnosis Details */}
              <div className="bg-black/90 border border-red-600/40 rounded-xl p-5 sm:p-6 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider border-b border-white/10 pb-2">
                  <ShieldAlert className="w-4 h-4 text-red-500" />
                  <span>DIAGNÓSTICO DAS SUAS 5 RESPOSTAS:</span>
                </div>

                <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                  {dominantResult.customSolutionText}
                </p>

                <div className="bg-red-950/40 border-l-4 border-red-500 p-3.5 rounded-r-lg text-xs sm:text-sm text-white/80 space-y-1">
                  <strong className="text-red-400 font-bold block">Mecanismo Biológico Ativado no Seu Cérebro:</strong>
                  <p className="font-light">{dominantResult.rootCause}</p>
                </div>
              </div>

              {/* Box 2: Customized 7-Day Roadmap */}
              <div className="bg-[#0e0e0e] border border-white/15 rounded-xl p-5 sm:p-6 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider border-b border-white/10 pb-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>SUA TRILHA DE ESCUTA DIRECIONADA NO AUDIOBOOK (PRÓXIMOS 7 DIAS):</span>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3 bg-black/60 p-3 rounded-lg border border-white/5">
                    <span className="px-2 py-1 bg-red-950 text-red-400 font-black text-xs rounded border border-red-600/40 shrink-0 font-mono">
                      DIAS 1-2
                    </span>
                    <div className="text-xs sm:text-sm space-y-0.5">
                      <strong className="text-white font-semibold block">Desarme do Gatilho Principal</strong>
                      <p className="text-white/70 font-light">{dominantResult.step1To2}</p>
                      <span className="text-[11px] text-amber-400 font-medium block pt-0.5">📌 Foco no {dominantResult.chapterFocus}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-black/60 p-3 rounded-lg border border-white/5">
                    <span className="px-2 py-1 bg-red-950 text-red-400 font-black text-xs rounded border border-red-600/40 shrink-0 font-mono">
                      DIAS 3-4
                    </span>
                    <div className="text-xs sm:text-sm space-y-0.5">
                      <strong className="text-white font-semibold block">Freio de Emergência no Calor do Momento</strong>
                      <p className="text-white/70 font-light">{dominantResult.step3To4}</p>
                      <span className="text-[11px] text-amber-400 font-medium block pt-0.5">📌 Aplicação com o {dominantResult.bonusFocus}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-black/60 p-3 rounded-lg border border-white/5">
                    <span className="px-2 py-1 bg-red-950 text-red-400 font-black text-xs rounded border border-red-600/40 shrink-0 font-mono">
                      DIAS 5-7
                    </span>
                    <div className="text-xs sm:text-sm space-y-0.5">
                      <strong className="text-white font-semibold block">Reconstrução do Respeito, Carinho e Vínculo</strong>
                      <p className="text-white/70 font-light">{dominantResult.step5To7}</p>
                      <span className="text-[11px] text-emerald-400 font-medium block pt-0.5">✨ Resultado: Diálogo calmo, sem brigas bobas e sem engolir sapo</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Box 3: Offer & High Conversion Checkout CTA */}
              <div className="bg-gradient-to-b from-red-950/80 via-black to-black border-2 border-red-600 rounded-xl p-5 sm:p-7 text-center space-y-4 shadow-2xl">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-widest text-amber-400">
                    Sua Vaga no Kit Completo Está Reservada
                  </span>
                  <p className="text-xl sm:text-2xl font-extrabold text-white font-display">
                    Acesse o Audiobook "Antes da Explosão" + 3 Bônus Práticos
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 font-light">
                    Ouvindo direto do seu celular, no seu fone de ouvido, no seu ritmo.
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <span className="text-xs text-white/50 line-through">De R$ 47,00</span>
                  <span className="text-2xl sm:text-3xl font-black text-white font-display">Por apenas <span className="text-emerald-400">R$ 17,90</span></span>
                </div>

                <button
                  onClick={onCtaClick}
                  className="w-full py-4 sm:py-5 px-6 rounded-none bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm sm:text-lg md:text-xl shadow-[0_0_35px_rgba(220,38,38,0.5)] transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 sm:gap-3 uppercase tracking-wider font-display border border-red-500/60"
                >
                  <Sparkles className="w-5 h-5 text-white shrink-0" />
                  <span>QUERO OUVIR O AUDIOBOOK COMPLETO POR R$ 17,90</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>

                <div className="flex items-center justify-center gap-4 text-[11px] text-white/70 pt-1 font-medium">
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Acesso Imediato no E-mail
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> 7 Dias de Garantia Total
                  </span>
                </div>

                <button
                  onClick={resetQuiz}
                  className="pt-2 text-xs text-white/50 hover:text-white inline-flex items-center gap-1 cursor-pointer underline transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Refazer teste para testar outros cenários
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};

