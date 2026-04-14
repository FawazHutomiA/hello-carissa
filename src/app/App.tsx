import { useState, useEffect } from 'react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number; size: number }>>([]);

  useEffect(() => {
    if (isOpen) {
      // Generate floating hearts
      const newHearts = [...Array(30)].map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        size: Math.random() * 30 + 20
      }));
      setHearts(newHearts);
    }
  }, [isOpen]);

  return (
    <div className="size-full flex items-center justify-center relative overflow-hidden p-4" style={{
      background: 'radial-gradient(ellipse at top, #2d1b1f 0%, #1a0f12 50%, #0d0608 100%)'
    }}>
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              background: '#ffd6ba',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Celebratory Hearts Animation */}
      {isOpen && hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute pointer-events-none"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            animation: `floatUp 4s ease-out forwards`,
            animationDelay: `${heart.delay}s`
          }}
        >
          <svg width={heart.size} height={heart.size} viewBox="0 0 50 50" className="animate-spin-slow">
            <path
              d="M25 10 C25 10, 15 5, 10 10 C5 15, 5 25, 10 30 C15 35, 25 45, 25 45 C25 45, 35 35, 40 30 C45 25, 45 15, 40 10 C35 5, 25 10, 25 10 Z"
              fill="#ff6b9d"
              opacity="0.8"
            />
          </svg>
        </div>
      ))}

      {/* Confetti/Sparkles */}
      {isOpen && [...Array(40)].map((_, i) => (
        <div
          key={`sparkle-${i}`}
          className="absolute pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `sparkle ${Math.random() * 2 + 1}s ease-out forwards`,
            animationDelay: `${Math.random() * 0.5}s`
          }}
        >
          <div
            className="rounded-full"
            style={{
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              background: ['#ff6b9d', '#ffd6ba', '#ffb6c1', '#fff5e6', '#ffe4e1'][Math.floor(Math.random() * 5)]
            }}
          />
        </div>
      ))}

      {/* Invitation Card */}
      <div
        className={`relative cursor-pointer transition-all duration-1000 w-full ${isOpen ? 'max-w-[95vw] sm:max-w-[700px] scale-105 sm:scale-110' : 'max-w-[90vw] sm:max-w-[600px] scale-100 hover:scale-105'}`}
        onClick={() => !isOpen && setIsOpen(true)}
        style={{
          perspective: '2000px',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Envelope/Card Container — in flow when closed; absolute when open so opened card defines height and stays viewport-centered */}
        <div
          className={`w-full transition-all duration-1000 ${isOpen ? 'absolute inset-0 opacity-0 scale-95 pointer-events-none' : 'relative aspect-[3/2] opacity-100'}`}
        >
          {/* Wax Seal */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div
              className="w-16 h-16 sm:w-24 sm:h-24 rounded-full flex items-center justify-center relative animate-pulse-slow"
              style={{
                background: 'linear-gradient(135deg, #8b2f39 0%, #6b1f29 100%)',
                boxShadow: '0 8px 32px rgba(139, 47, 57, 0.6), inset 0 -4px 8px rgba(0, 0, 0, 0.4), inset 0 4px 8px rgba(255, 255, 255, 0.1), 0 0 30px rgba(255, 107, 157, 0.4)'
              }}
            >
              <svg width="30" height="30" viewBox="0 0 50 50" className="opacity-80 sm:w-[50px] sm:h-[50px]">
                <path d="M25 5 L30 20 L45 20 L33 28 L38 43 L25 35 L12 43 L17 28 L5 20 L20 20 Z"
                  fill="#ffd6ba"
                  stroke="#d4a574"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>

          {/* Envelope */}
          <div
            className="absolute inset-0 rounded-lg"
            style={{
              background: 'linear-gradient(to bottom, #f5e6d3 0%, #e8d4bd 100%)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.5)'
            }}
          >
            {/* Decorative Border */}
            <div className="absolute inset-2 sm:inset-4 border-2 rounded" style={{
              borderColor: '#d4a574',
              borderStyle: 'double'
            }} />

            {/* Corner Flourishes */}
            <div className="absolute top-3 left-3 sm:top-6 sm:left-6 w-8 h-8 sm:w-12 sm:h-12 opacity-40" style={{ color: '#8b2f39' }}>
              <svg viewBox="0 0 50 50" fill="currentColor">
                <path d="M0 0 Q25 0 25 25 Q25 0 50 0" stroke="currentColor" fill="none" strokeWidth="1.5"/>
                <path d="M0 0 Q0 25 25 25 Q0 25 0 50" stroke="currentColor" fill="none" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="absolute top-3 right-3 sm:top-6 sm:right-6 w-8 h-8 sm:w-12 sm:h-12 opacity-40 rotate-90" style={{ color: '#8b2f39' }}>
              <svg viewBox="0 0 50 50" fill="currentColor">
                <path d="M0 0 Q25 0 25 25 Q25 0 50 0" stroke="currentColor" fill="none" strokeWidth="1.5"/>
                <path d="M0 0 Q0 25 25 25 Q0 25 0 50" stroke="currentColor" fill="none" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 w-8 h-8 sm:w-12 sm:h-12 opacity-40 -rotate-90" style={{ color: '#8b2f39' }}>
              <svg viewBox="0 0 50 50" fill="currentColor">
                <path d="M0 0 Q25 0 25 25 Q25 0 50 0" stroke="currentColor" fill="none" strokeWidth="1.5"/>
                <path d="M0 0 Q0 25 25 25 Q0 25 0 50" stroke="currentColor" fill="none" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-8 h-8 sm:w-12 sm:h-12 opacity-40 rotate-180" style={{ color: '#8b2f39' }}>
              <svg viewBox="0 0 50 50" fill="currentColor">
                <path d="M0 0 Q25 0 25 25 Q25 0 50 0" stroke="currentColor" fill="none" strokeWidth="1.5"/>
                <path d="M0 0 Q0 25 25 25 Q0 25 0 50" stroke="currentColor" fill="none" strokeWidth="1.5"/>
              </svg>
            </div>

            {/* "Click to Open" hint */}
            <div className="absolute bottom-4 sm:bottom-8 left-0 right-0 text-center">
              <p
                className="animate-pulse"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: '10px',
                  letterSpacing: '2px',
                  color: '#8b2f39',
                  textTransform: 'uppercase'
                }}
              >
                <span className="sm:hidden">Tap to Open</span>
                <span className="hidden sm:inline" style={{ fontSize: '14px', letterSpacing: '3px' }}>Click to Open</span>
              </p>
            </div>
          </div>
        </div>

        {/* Opened Message — relative when open so parent height matches card; absolute overlay when closed */}
        <div
          className={`transition-all duration-1000 ${isOpen ? 'relative opacity-100 scale-100' : 'absolute inset-0 opacity-0 scale-90 pointer-events-none'}`}
        >
          <div
            className={`w-full rounded-2xl p-6 sm:p-12 lg:p-16 relative overflow-hidden ${isOpen ? 'min-h-[80vh] sm:min-h-[500px]' : 'min-h-0 h-full'}`}
            style={{
              background: 'linear-gradient(to bottom, #faf5f0 0%, #f0e6d8 100%)',
              boxShadow: '0 30px 90px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 0 80px rgba(255, 107, 157, 0.3)',
              border: '1px solid rgba(212, 165, 116, 0.3)'
            }}
          >
            {/* Animated glow effect */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(255, 107, 157, 0.15) 0%, transparent 70%)',
                animation: 'pulse 3s ease-in-out infinite'
              }}
            />

            {/* Decorative header */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce-slow">
              <div
                className="px-4 py-2 sm:px-8 sm:py-3 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #8b2f39 0%, #6b1f29 100%)',
                  boxShadow: '0 4px 20px rgba(139, 47, 57, 0.5), 0 0 40px rgba(255, 107, 157, 0.4)'
                }}
              >
                <svg width="30" height="30" viewBox="0 0 50 50" className="sm:w-[40px] sm:h-[40px] animate-heartbeat">
                  <path
                    d="M25 10 C25 10, 15 5, 10 10 C5 15, 5 25, 10 30 C15 35, 25 45, 25 45 C25 45, 35 35, 40 30 C45 25, 45 15, 40 10 C35 5, 25 10, 25 10 Z"
                    fill="#ffd6ba"
                    stroke="#d4a574"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>

            {/* Paper texture overlay */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none opacity-30"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                mixBlendMode: 'multiply'
              }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full space-y-4 sm:space-y-8 pt-8 sm:pt-0">
              {/* Greeting */}
              <div className="text-center space-y-3 sm:space-y-6">
                <p
                  className="opacity-0 animate-fadeIn"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: '12px',
                    letterSpacing: '3px',
                    color: '#8b2f39',
                    textTransform: 'uppercase',
                    animationDelay: '0.3s',
                    animationFillMode: 'forwards'
                  }}
                >
                  <span className="sm:hidden" style={{ fontSize: '12px', letterSpacing: '3px' }}>Hello</span>
                  <span className="hidden sm:inline" style={{ fontSize: '16px', letterSpacing: '4px' }}>Hello</span>
                </p>

                <h1
                  className="opacity-0 animate-fadeIn px-4"
                  style={{
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: '48px',
                    color: '#6b1f29',
                    lineHeight: '1.2',
                    animationDelay: '0.6s',
                    animationFillMode: 'forwards',
                    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1), 0 0 20px rgba(255, 107, 157, 0.3)'
                  }}
                >
                  <span className="sm:hidden">Carissa Ramadhani</span>
                  <span className="hidden sm:inline" style={{ fontSize: '72px' }}>Carissa Ramadhani</span>
                </h1>

                {/* Decorative divider */}
                <div
                  className="flex items-center justify-center gap-3 sm:gap-4 opacity-0 animate-fadeIn"
                  style={{
                    animationDelay: '0.9s',
                    animationFillMode: 'forwards'
                  }}
                >
                  <div className="w-12 sm:w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, #d4a574, transparent)' }} />
                  <svg width="16" height="16" viewBox="0 0 50 50" className="animate-heartbeat sm:w-[20px] sm:h-[20px]">
                    <path
                      d="M25 10 C25 10, 15 5, 10 10 C5 15, 5 25, 10 30 C15 35, 25 45, 25 45 C25 45, 35 35, 40 30 C45 25, 45 15, 40 10 C35 5, 25 10, 25 10 Z"
                      fill="#8b2f39"
                    />
                  </svg>
                  <div className="w-12 sm:w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, #d4a574, transparent)' }} />
                </div>
              </div>

              {/* Main Message */}
              <div
                className="max-w-md text-center space-y-3 sm:space-y-4 opacity-0 animate-fadeIn px-4"
                style={{
                  animationDelay: '1.2s',
                  animationFillMode: 'forwards'
                }}
              >
                <p
                  className="animate-shimmer"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '20px',
                    lineHeight: '1.8',
                    color: '#2d1b1f',
                    fontWeight: 400
                  }}
                >
                  <span className="sm:hidden">Keep your spirit up today.</span>
                  <span className="hidden sm:inline" style={{ fontSize: '28px' }}>Keep your spirit up today.</span>
                </p>

                <p
                  className="animate-shimmer"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '24px',
                    lineHeight: '1.8',
                    color: '#6b1f29',
                    fontWeight: 600,
                    fontStyle: 'italic',
                    animationDelay: '0.3s',
                    textShadow: '0 0 10px rgba(255, 107, 157, 0.2)'
                  }}
                >
                  <span className="sm:hidden">I love you more than you know,</span>
                  <span className="hidden sm:inline" style={{ fontSize: '32px' }}>I love you more than you know,</span>
                </p>

                <p
                  className="animate-shimmer"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '20px',
                    lineHeight: '1.8',
                    color: '#2d1b1f',
                    fontWeight: 400,
                    animationDelay: '0.6s'
                  }}
                >
                  <span className="sm:hidden">please never get tired of me!!</span>
                  <span className="hidden sm:inline" style={{ fontSize: '28px' }}>please never get tired of me!!</span>
                </p>
              </div>

              {/* Decorative footer hearts */}
              <div
                className="flex gap-2 opacity-0 animate-fadeIn"
                style={{
                  animationDelay: '1.5s',
                  animationFillMode: 'forwards'
                }}
              >
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 50 50" className="animate-heartbeat sm:w-[16px] sm:h-[16px]" style={{
                    animationDelay: `${1.8 + i * 0.15}s`
                  }}>
                    <path
                      d="M25 10 C25 10, 15 5, 10 10 C5 15, 5 25, 10 30 C15 35, 25 45, 25 45 C25 45, 35 35, 40 30 C45 25, 45 15, 40 10 C35 5, 25 10, 25 10 Z"
                      fill="#d4a574"
                    />
                  </svg>
                ))}
              </div>
            </div>

            {/* Corner embellishments */}
            <div className="absolute top-4 left-4 sm:top-8 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 opacity-20 animate-float-slow" style={{ color: '#8b2f39' }}>
              <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 50 Q25 25 50 50 Q25 75 0 50" />
                <path d="M50 0 Q75 25 50 50 Q75 75 50 100" />
              </svg>
            </div>
            <div className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 opacity-20 scale-x-[-1] animate-float-slow" style={{ color: '#8b2f39', animationDelay: '0.5s' }}>
              <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 50 Q25 25 50 50 Q25 75 0 50" />
                <path d="M50 0 Q75 25 50 50 Q75 75 50 100" />
              </svg>
            </div>
            <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 w-12 h-12 sm:w-16 sm:h-16 opacity-20 scale-y-[-1] animate-float-slow" style={{ color: '#8b2f39', animationDelay: '1s' }}>
              <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 50 Q25 25 50 50 Q25 75 0 50" />
                <path d="M50 0 Q75 25 50 50 Q75 75 50 100" />
              </svg>
            </div>
            <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 w-12 h-12 sm:w-16 sm:h-16 opacity-20 scale-[-1] animate-float-slow" style={{ color: '#8b2f39', animationDelay: '1.5s' }}>
              <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 50 Q25 25 50 50 Q25 75 0 50" />
                <path d="M50 0 Q75 25 50 50 Q75 75 50 100" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-40px) translateX(-10px); }
          75% { transform: translateY(-20px) translateX(5px); }
        }

        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes sparkle {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 1;
          }
          100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.15); }
          50% { transform: scale(1); }
          75% { transform: scale(1.1); }
        }

        @keyframes shimmer {
          0%, 100% {
            filter: brightness(1);
            transform: scale(1);
          }
          50% {
            filter: brightness(1.2);
            transform: scale(1.02);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(-50%) scale(1);
          }
          50% {
            transform: translateY(-50%) scale(1.1);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 8px 32px rgba(139, 47, 57, 0.6), inset 0 -4px 8px rgba(0, 0, 0, 0.4), inset 0 4px 8px rgba(255, 255, 255, 0.1), 0 0 30px rgba(255, 107, 157, 0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 8px 32px rgba(139, 47, 57, 0.8), inset 0 -4px 8px rgba(0, 0, 0, 0.4), inset 0 4px 8px rgba(255, 255, 255, 0.1), 0 0 50px rgba(255, 107, 157, 0.8);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-heartbeat {
          animation: heartbeat 1.5s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 6s linear infinite;
        }
      `}</style>
    </div>
  );
}