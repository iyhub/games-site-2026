import { useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';

interface GamePlayerProps {
  embedUrl: string;
  title: string;
  image: {
    url: string;
    alt: string;
  };
  jump?: boolean;
  lang?: string;
}

// Translations for GamePlayer
const translations: Record<string, Record<string, string>> = {
  en: {
    startGame: 'START GAME',
    loading: 'LOADING...',
    fullscreen: 'FULLSCREEN',
    exit: 'EXIT',
  },
  de: {
    startGame: 'SPIEL STARTEN',
    loading: 'LADEN...',
    fullscreen: 'VOLLBILD',
    exit: 'BEENDEN',
  },
  fr: {
    startGame: 'JOUER',
    loading: 'CHARGEMENT...',
    fullscreen: 'PLEIN ÉCRAN',
    exit: 'QUITTER',
  },
  es: {
    startGame: 'JUGAR',
    loading: 'CARGANDO...',
    fullscreen: 'PANTALLA COMPLETA',
    exit: 'SALIR',
  },
};

export default function GamePlayer({ embedUrl, title, image, jump = false, lang = 'en' }: GamePlayerProps) {
  const t = translations[lang] || translations.en;
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePlay = useCallback(() => {
    setIsLoading(true);

    // Simulate loading delay (especially for external links)
    const delay = jump ? 2000 : 500;

    setTimeout(() => {
      setIsLoading(false);
      setIsPlaying(true);
    }, delay);
  }, [jump]);

  const handleExitFullscreen = useCallback(() => {
    setIsFullscreen(false);
  }, []);

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => !prev);
  }, []);

  // ESC key to exit fullscreen
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isFullscreen) {
        handleExitFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, handleExitFullscreen]);

  // Prevent body scroll when fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  return (
    <div id='game-player' className="relative bg-pokemon-gray overflow-hidden aspect-video rounded-lg border border-pokemon-dark/60 ring ring-pokemon-yellow/50">
      {!isPlaying && !isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <img
            src={image.url}
            alt={image.alt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* 遮罩层 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
          <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6 px-4">
            <button
              onClick={handlePlay}
              className="bg-pokemon-red hover:bg-red-600 text-pokemon-light px-6 md:px-8 py-4 md:py-4 min-h-[44px] rounded-lg text-xs md:text-sm transition-all hover:scale-105 border-b-4 border-red-800 active:border-b-0 active:translate-y-1 shadow-lg shadow-black/50"
            >
              {t.startGame}
            </button>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-pokemon-dark">
          <div className="flex flex-col items-center gap-4">
            {/* Pokeball loading animation */}
            <div className="w-16 h-16 relative animate-bounce">
              <div className="absolute inset-0 bg-pokemon-red rounded-full border-4 border-pokemon-dark">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-pokemon-dark -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-pokemon-light rounded-full border-2 border-pokemon-dark -translate-x-1/2 -translate-y-1/2"></div>
              </div>
            </div>
            <p className="text-xs text-pokemon-yellow animate-pulse">{t.loading}</p>
          </div>
        </div>
      )}

      {isPlaying && !isFullscreen && (
        <div className="relative w-full h-full">
          <iframe
            src={embedUrl}
            title={title}
            className="w-full h-full border-0"
            allowFullScreen
            allow="gamepad; autoplay"
          />
          <button
            onClick={toggleFullscreen}
            className="absolute top-2 right-2 bg-pokemon-dark/80 hover:bg-pokemon-dark text-pokemon-light px-3 py-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded text-[10px] transition-colors z-10"
          >
            {t.fullscreen}
          </button>
        </div>
      )}

      {/* 全屏时用 Portal 渲染到 body */}
      {isPlaying && isFullscreen && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[9999] bg-black animate-fade-in">
          <iframe
            src={embedUrl}
            title={title}
            className="w-full h-full border-0 animate-scale-in"
            allowFullScreen
            allow="gamepad; autoplay"
          />
          <button
            onClick={handleExitFullscreen}
            className="absolute top-4 right-4 bg-pokemon-dark/80 hover:bg-pokemon-dark text-pokemon-light px-3 py-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded text-[10px] transition-colors animate-fade-in"
          >
            {t.exit}
          </button>
        </div>,
        document.body
      )}
    </div>
  );
}
