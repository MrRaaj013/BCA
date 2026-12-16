import React from 'react';

/**
 * Lightweight CSS-only black & white cinematic cloud backdrop
 * with subtle purple and electric blue neon ambiance.
 * Zero 3D/WebGL overhead for smooth performance on integrated graphics.
 */
export const CloudBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-[#050508] pointer-events-none select-none"
    >
      {/* Subtle monochrome sky gradient + moonlit top-right glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 14%, rgba(255,255,255,0.08) 0%, rgba(139,92,246,0.07) 24%, transparent 56%), radial-gradient(circle at 18% 82%, rgba(56,189,248,0.06) 0%, rgba(124,58,237,0.06) 28%, transparent 60%)',
        }}
      />

      {/* Drifting Cloud Layer 1 (Leftward) */}
      <div className="cloud-layer cloud-drift-1 opacity-30">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 32% 18% at 15% 22%, rgba(255,255,255,0.22), transparent 70%),
              radial-gradient(ellipse 26% 15% at 42% 68%, rgba(228,228,231,0.18), transparent 70%),
              radial-gradient(ellipse 30% 16% at 65% 24%, rgba(255,255,255,0.20), transparent 70%),
              radial-gradient(ellipse 28% 15% at 90% 72%, rgba(212,212,216,0.18), transparent 70%)
            `,
          }}
        />
      </div>

      {/* Drifting Cloud Layer 2 (Rightward, softer depth) */}
      <div className="cloud-layer cloud-drift-2 opacity-20">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 35% 20% at 22% 76%, rgba(255,255,255,0.2), transparent 72%),
              radial-gradient(ellipse 28% 16% at 54% 34%, rgba(244,244,245,0.16), transparent 72%),
              radial-gradient(ellipse 34% 18% at 78% 78%, rgba(255,255,255,0.18), transparent 72%)
            `,
          }}
        />
      </div>

      {/* Small floating cloud wisps */}
      <div
        className="cloud-float-small absolute left-[8%] top-[18%] h-24 w-64 rounded-full opacity-20 blur-2xl"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.35), transparent 70%)' }}
      />
      <div
        className="cloud-float-small-delayed absolute right-[12%] bottom-[20%] h-28 w-72 rounded-full opacity-15 blur-2xl"
        style={{ background: 'radial-gradient(circle, rgba(228,228,231,0.32), transparent 70%)' }}
      />

      {/* Subtle dark vignette for crisp text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 45%, rgba(5,5,8,0.72) 100%)',
        }}
      />
    </div>
  );
};
