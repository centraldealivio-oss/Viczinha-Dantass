import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, ShieldAlert, Sparkles, Flame, RotateCcw } from 'lucide-react';

interface VslPlayerProps {
  onVideoEnd?: () => void;
  onOfferClick?: () => void;
  youtubeId?: string;
}

export const VslPlayer: React.FC<VslPlayerProps> = ({
  onVideoEnd,
  onOfferClick,
  youtubeId = 'YBek-r_vVMs',
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isEnded, setIsEnded] = useState(false);
  const [viewerCount, setViewerCount] = useState(1842);

  // Simulated live viewers fluctuation for urgency
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount((prev) => prev + Math.floor(Math.random() * 5) - 2);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Listen to YouTube Iframe API state change events
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (!data) return;

        // Check various formats YouTube sends when video ends
        const isEndedMessage =
          data.info === 0 ||
          data.playerState === 0 ||
          data.info?.playerState === 0 ||
          data.info?.playerState === '0' ||
          (data.event === 'onStateChange' && (data.info === 0 || data.info?.playerState === 0)) ||
          (data.event === 'infoDelivery' && (data.info?.playerState === 0 || data.info?.playerState === '0')) ||
          (typeof data.info?.currentTime === 'number' && typeof data.info?.duration === 'number' && data.info.duration > 0 && data.info.duration - data.info.currentTime < 1.5);

        if (isEndedMessage) {
          setIsEnded(true);
          if (onVideoEnd) onVideoEnd();
        }
      } catch (err) {
        // ignore non-json postMessages
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onVideoEnd]);

  const disableCaptions = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'unloadModule', args: ['captions'] }),
          '*'
        );
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'setOption', args: ['captions', 'track', {}] }),
          '*'
        );
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'setOption', args: ['cc', 'track', {}] }),
          '*'
        );
      } catch (err) {
        // ignore
      }
    }
  };

  const handleUnmute = () => {
    setIsMuted(false);
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'unMute', args: [] }),
          '*'
        );
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'setVolume', args: [100] }),
          '*'
        );
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
          '*'
        );
        disableCaptions();
      } catch (err) {
        console.log('Error postMessaging iframe:', err);
      }
    }
  };

  const handleReplay = () => {
    setIsEnded(false);
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'seekTo', args: [0, true] }),
          '*'
        );
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
          '*'
        );
        disableCaptions();
      } catch (err) {
        console.log('Error postMessaging iframe:', err);
      }
    }
  };

  // Repeatedly postMessage listening and disable captions to ensure events are captured
  useEffect(() => {
    const timer = setInterval(() => {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        try {
          iframeRef.current.contentWindow.postMessage(
            JSON.stringify({ event: 'listening', id: 1 }),
            '*'
          );
          iframeRef.current.contentWindow.postMessage(
            JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }),
            '*'
          );
        } catch (err) {
          // ignore
        }
      }
      disableCaptions();
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Clean VSL URL with mute=1 statically so changing isMuted never reloads the iframe element
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&enablejsapi=1&playsinline=1&cc_load_policy=0&cc_lang_pref=off`;

  return (
    <div className="relative rounded-xl overflow-hidden bg-[#070707] border-2 border-red-600/50 shadow-[0_0_60px_rgba(220,38,38,0.35)] group select-none transition-all">
      {/* Top High-Conversion Urgency Bar */}
      <div className="bg-gradient-to-r from-red-950 via-zinc-900 to-red-950 px-3 py-2 border-b border-red-600/30 flex items-center justify-between text-xs text-white">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
          </span>
          <span className="font-extrabold tracking-wider text-red-400 uppercase text-[10px] sm:text-xs font-mono">
            AULA EXCLUSIVA
          </span>
          <span className="text-white/40 hidden sm:inline">•</span>
          <span className="text-white/80 text-[11px] font-medium hidden sm:inline flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-500 inline" />
            {viewerCount} pessoas assistindo
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-amber-400 text-[11px] font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>VÍDEO LIBERADO</span>
        </div>
      </div>

      {/* Main Cropped Video Container (Vertical 9:16 format) */}
      <div className="relative aspect-[9/16] max-h-[620px] w-full bg-black flex items-center justify-center overflow-hidden">
        {/* Scale and offset wrapper to crop out YouTube top header title, bottom bar & scrubber line */}
        <div className="absolute inset-0 w-full h-full scale-[1.38] origin-center flex items-center justify-center overflow-hidden pointer-events-none">
          <iframe
            ref={iframeRef}
            src={embedUrl}
            title="Apresentação VSL - Antes da Explosão"
            className="w-full h-full border-0 pointer-events-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>

        {/* TAP TO UNMUTE OVERLAY (When Muted and Not Ended) */}
        {isMuted && !isEnded && (
          <div
            onClick={handleUnmute}
            className="absolute inset-0 bg-black/30 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 text-center cursor-pointer z-30 group/unmute"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600/90 border-4 border-white shadow-[0_0_50px_rgba(220,38,38,0.9)] flex items-center justify-center mb-4 group-hover/unmute:scale-110 transition-transform animate-pulse">
              <VolumeX className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-0.5" />
            </div>

            <div className="bg-red-600 text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-full uppercase tracking-wider shadow-lg border border-red-400 font-display flex items-center justify-center gap-2 max-w-[90%] leading-snug text-center">
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 animate-bounce" />
              <span>SEU VÍDEO JÁ COMEÇOU — CLIQUE PARA OUVIR COM SOM</span>
            </div>

            <p className="text-white/90 text-xs sm:text-sm mt-3 max-w-xs font-semibold shadow-black drop-shadow">
              Aperte no botão para ativar o som
            </p>
          </div>
        )}

        {/* REPLAY OVERLAY (When Video Ends) */}
        {isEnded && (
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-40">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600/20 border-2 border-red-500 text-red-500 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(220,38,38,0.4)]">
              <RotateCcw className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-display uppercase tracking-wider">
              Apresentação Concluída
            </h3>

            <p className="text-xs sm:text-sm text-white/70 max-w-xs mb-6">
              Deseja assistir à aula novamente? Clique no botão abaixo para reiniciar o vídeo.
            </p>

            <button
              onClick={handleReplay}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-full uppercase tracking-wider shadow-[0_0_25px_rgba(220,38,38,0.5)] border border-red-400 flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer font-display"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>ASSISTIR NOVAMENTE</span>
            </button>
          </div>
        )}
      </div>

      {/* Video Footer */}
      <div className="bg-[#0c0c0c] px-4 py-2.5 text-center text-xs text-white/70 border-t border-white/10 flex items-center justify-center">
        <span className="flex items-center gap-1.5 text-red-400 font-medium text-[11px]">
          <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
          Vídeo de apresentação direta
        </span>
      </div>
    </div>
  );
};
