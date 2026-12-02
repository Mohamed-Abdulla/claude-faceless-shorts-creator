import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
} from 'remotion';
import { VO } from './vo.gen';
import { TeacherCharacter } from './TeacherCharacter';
import { FONT_BODY, FONT_DISPLAY } from '../../fonts';

// =============================================================================
// COMPOSITION CONFIG
// =============================================================================
export const compositionConfig = {
  id: 'Short17LinearEquations',
  durationInSeconds: 60,
  fps: 30,
  width: 1080,
  height: 1920,
};

// =============================================================================
// STYLE CONSTANTS (Obsidian + Emerald Chalkboard + Warm Amber/Gold + Cream)
// =============================================================================
const COLORS = {
  bg: '#090C10',
  bgWarm: '#111815',
  board: '#0B2920',
  boardBorder: '#10B981',
  gold: '#F59E0B',
  goldLight: '#FDE68A',
  cream: '#FEFCE8',
  emerald: '#10B981',
  emeraldLight: '#34D399',
  pink: '#F472B6',
  muted: '#94A3B8',
} as const;

const EASINGS = {
  easeOut: Easing.bezier(0.33, 1, 0.68, 1),
  overshoot: Easing.bezier(0.34, 1.56, 0.64, 1),
} as const;

// =============================================================================
// REUSABLE CHOCOLATE BAR COMPONENT (3D-shaded SVG)
// =============================================================================
const ChocolateBar: React.FC<{
  index: number;
  variant?: 'classic' | 'gift';
  scale?: number;
}> = ({ index, variant = 'classic', scale = 1 }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.08 + index * 0.9) * 3;
  const wrapperColor = variant === 'gift' ? '#F59E0B' : '#10B981';
  const wrapperDark = variant === 'gift' ? '#B45309' : '#047857';

  return (
    <div
      style={{
        width: 104,
        height: 126,
        transform: `scale(${scale}) translateY(${bob}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <svg viewBox="0 0 104 126" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <linearGradient id={`choc-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C2D12" />
            <stop offset="50%" stopColor="#5C200C" />
            <stop offset="100%" stopColor="#3B1206" />
          </linearGradient>
          <filter id="chocShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.45" />
          </filter>
        </defs>
        <g filter="url(#chocShadow)">
          {/* Exposed Chocolate Squares on top */}
          <rect x="14" y="8" width="76" height="54" rx="10" fill={`url(#choc-${variant})`} />
          <rect x="20" y="14" width="28" height="20" rx="4" fill="#9A3412" opacity="0.7" />
          <rect x="54" y="14" width="28" height="20" rx="4" fill="#9A3412" opacity="0.7" />
          <rect x="20" y="38" width="28" height="16" rx="4" fill="#9A3412" opacity="0.5" />
          <rect x="54" y="38" width="28" height="16" rx="4" fill="#9A3412" opacity="0.5" />

          {/* Foil Rim */}
          <path d="M 10 52 L 94 52 L 90 62 L 14 62 Z" fill="#E2E8F0" />

          {/* Colorful Paper Wrapper */}
          <rect x="12" y="58" width="80" height="60" rx="8" fill={wrapperColor} />
          <rect x="12" y="96" width="80" height="22" rx="6" fill={wrapperDark} />
          {/* Wrapper Highlight */}
          <rect x="22" y="68" width="60" height="10" rx="5" fill="#FFFFFF" opacity="0.3" />
        </g>
      </svg>
    </div>
  );
};

// =============================================================================
// WORD-BY-WORD SYNCED CAPTIONS (Safe zone y = 1450px)
// =============================================================================
const EducationalCaptions: React.FC<{ lines: typeof VO }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  let activeLine: (typeof lines)[0] | null = null;
  for (const line of lines) {
    if (t >= line.start - 0.08 && t <= line.end + 0.15) {
      activeLine = line;
      break;
    }
  }

  if (!activeLine) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        top: 1450,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px 13px',
        padding: '22px 28px',
        borderRadius: 28,
        background: 'rgba(9, 12, 16, 0.88)',
        border: '2px solid rgba(16, 185, 129, 0.45)',
        boxShadow: '0 20px 45px rgba(0, 0, 0, 0.65)',
        fontFamily: FONT_DISPLAY,
        zIndex: 60,
      }}
    >
      {activeLine.words && activeLine.words.length > 0 ? (
        activeLine.words.map((w, i) => {
          const isSpoken = t >= w.start && t <= w.end + 0.12;
          return (
            <span
              key={i}
              style={{
                fontSize: 42,
                fontWeight: 700,
                color: isSpoken ? COLORS.goldLight : '#F8FAFC',
                textShadow: isSpoken
                  ? '0 0 18px rgba(245, 158, 11, 0.7)'
                  : '0 2px 6px rgba(0, 0, 0, 0.5)',
                transform: isSpoken ? 'scale(1.12)' : 'scale(1)',
                display: 'inline-block',
              }}
            >
              {w.w}
            </span>
          );
        })
      ) : (
        <span style={{ fontSize: 40, fontWeight: 700, color: '#FFFFFF' }}>
          {activeLine.text}
        </span>
      )}
    </div>
  );
};

// =============================================================================
// TOP LESSON HEADER BADGE
// =============================================================================
const LessonBadge: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      position: 'absolute',
      top: 90,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      zIndex: 30,
    }}
  >
    <div
      style={{
        padding: '10px 26px',
        borderRadius: 999,
        background: 'rgba(11, 41, 32, 0.92)',
        border: '2px solid rgba(16, 185, 129, 0.6)',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <span style={{ fontSize: 22 }}>📐</span>
      <span
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 22,
          fontWeight: 700,
          color: COLORS.emeraldLight,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  </div>
);

// =============================================================================
// SCENE 1: THE HOOK (0s - 6.2s / Frame 0 - 186)
// =============================================================================
const SceneHook: React.FC<{ mouthOpen: boolean }> = ({ mouthOpen }) => {
  const frame = useCurrentFrame();
  const enter = spring({ frame, fps: 30, config: { damping: 14, stiffness: 90 } });
  const zoom = interpolate(frame, [0, 186], [1, 1.06], { extrapolateRight: 'clamp' });
  const qBob = Math.sin(frame * 0.1) * 14;

  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
      <LessonBadge label="Lesson 01 • Linear Equations" />

      {/* Title Card */}
      <div
        style={{
          position: 'absolute',
          top: 200,
          left: 60,
          right: 60,
          textAlign: 'center',
          opacity: interpolate(enter, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(enter, [0, 1], [-30, 0])}px)`,
        }}
      >
        <h1
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 64,
            fontWeight: 700,
            color: COLORS.cream,
            lineHeight: 1.15,
            margin: 0,
            textShadow: '0 6px 24px rgba(0,0,0,0.6)',
          }}
        >
          Can You Find the{' '}
          <span style={{ color: COLORS.gold }}>Missing Number?</span>
        </h1>
      </div>

      {/* Floating Glowing Question Mark */}
      <div
        style={{
          position: 'absolute',
          top: 430 + qBob,
          right: 130,
          width: 140,
          height: 140,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.3) 0%, rgba(245,158,11,0.08) 70%)',
          border: '3px solid rgba(245, 158, 11, 0.7)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 0 40px rgba(245, 158, 11, 0.35)',
        }}
      >
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 82, fontWeight: 700, color: COLORS.gold }}>
          ?
        </span>
      </div>

      {/* Friendly Muslim Female Teacher waving */}
      <div
        style={{
          position: 'absolute',
          top: 560,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(enter, [0, 1], [120, 0])}px)`,
        }}
      >
        <TeacherCharacter scale={1.35} pose="wave" mouthOpen={mouthOpen} />
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 2: INTRODUCE THE STORY (6.2s - 17.2s / Frame 186 - 516)
// =============================================================================
const SceneStoryIntro: React.FC<{ mouthOpen: boolean }> = ({ mouthOpen }) => {
  const frame = useCurrentFrame();
  const rel = frame - 186;

  // Phase 1: 3 chocolates appear (rel 10..60)
  // Phase 2: Mother's gift box / hand brings extra chocolates (rel 105..200)
  // Phase 3: Total 7 chocolates shown together (rel 200..330)
  const giftProgress = spring({ frame: rel - 105, fps: 30, config: { damping: 14 } });
  const showTotal = rel >= 200;
  const totalSpring = spring({ frame: rel - 200, fps: 30, config: { damping: 12 } });

  return (
    <AbsoluteFill>
      <LessonBadge label="The Chocolate Mystery 🍫" />

      {/* Visual Story Board */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 60,
          right: 60,
          height: 610,
          borderRadius: 36,
          background: COLORS.board,
          border: `4px solid ${COLORS.boardBorder}`,
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
          padding: '36px 32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Equation Preview */}
        <div
          style={{
            padding: '14px 32px',
            borderRadius: 20,
            background: 'rgba(9, 12, 16, 0.7)',
            border: '2px solid rgba(245, 158, 11, 0.5)',
            fontFamily: FONT_DISPLAY,
            fontSize: 40,
            fontWeight: 700,
            color: COLORS.cream,
          }}
        >
          <span style={{ color: COLORS.emeraldLight }}>3</span> chocolates +{' '}
          <span style={{ color: COLORS.gold }}>?</span> ={' '}
          <span style={{ color: COLORS.goldLight }}>7</span> chocolates
        </div>

        {/* Chocolates Display Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            width: '100%',
            minHeight: 260,
          }}
        >
          {/* Left Group: Original 3 Chocolates */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              padding: '16px 20px',
              borderRadius: 24,
              background: 'rgba(16, 185, 129, 0.12)',
              border: '2px solid rgba(16, 185, 129, 0.35)',
            }}
          >
            <div style={{ display: 'flex', gap: 10 }}>
              {[0, 1, 2].map((i) => {
                const s = spring({ frame: rel - i * 12, fps: 30, config: { damping: 12 } });
                return <ChocolateBar key={i} index={i} variant="classic" scale={s * 0.85} />;
              })}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 700, color: COLORS.emeraldLight }}>
              You had: 3
            </div>
          </div>

          <span style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: COLORS.cream }}>
            +
          </span>

          {/* Right Group: Mother's Gift */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              padding: '16px 24px',
              borderRadius: 24,
              background: 'rgba(245, 158, 11, 0.14)',
              border: '2px dashed rgba(245, 158, 11, 0.7)',
              opacity: interpolate(giftProgress, [0, 1], [0, 1]),
              transform: `scale(${interpolate(giftProgress, [0, 1], [0.6, 1])})`,
            }}
          >
            {showTotal ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 68px)',
                  gap: 10,
                  justifyItems: 'center',
                  alignItems: 'center',
                  transform: `scale(${totalSpring})`,
                }}
              >
                {[3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: 68,
                      height: 82,
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <ChocolateBar index={i} variant="gift" scale={0.64} />
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  width: 150,
                  height: 126,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 58 }}>🎁</span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 700, color: COLORS.gold }}>
                  Mom's Gift
                </span>
              </div>
            )}
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 700, color: COLORS.goldLight }}>
              From Mom: ?
            </div>
          </div>
        </div>

        {/* Bottom Total Banner */}
        <div
          style={{
            opacity: showTotal ? interpolate(totalSpring, [0, 1], [0, 1]) : 0.35,
            padding: '12px 30px',
            borderRadius: 16,
            background: showTotal ? COLORS.gold : 'rgba(255,255,255,0.08)',
            color: showTotal ? COLORS.bg : COLORS.muted,
            fontFamily: FONT_DISPLAY,
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          Total Now: 7 Chocolates!
        </div>
      </div>

      {/* Friendly Teacher below */}
      <div style={{ position: 'absolute', top: 820, left: '50%', transform: 'translateX(-50%)' }}>
        <TeacherCharacter scale={0.98} pose="idle" mouthOpen={mouthOpen} />
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 3: INTRODUCE THE UNKNOWN X (17.2s - 27.2s / Frame 516 - 816)
// =============================================================================
const SceneIntroduceX: React.FC<{ mouthOpen: boolean }> = ({ mouthOpen }) => {
  const frame = useCurrentFrame();
  const rel = frame - 516;

  // Mystery ? morphs into glowing X around rel = 150
  const xReveal = spring({ frame: rel - 150, fps: 30, config: { damping: 12 } });
  const eqReveal = spring({ frame: rel - 200, fps: 30, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <LessonBadge label="Meet the Variable: X" />

      {/* Emerald Whiteboard */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 60,
          right: 60,
          height: 580,
          borderRadius: 36,
          background: COLORS.board,
          border: `4px solid ${COLORS.boardBorder}`,
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
          padding: 40,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 34, color: COLORS.cream, fontWeight: 600 }}>
          We don't know the mystery number yet...
        </div>

        {/* ? -> X Transformation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
          <div
            style={{
              width: 130,
              height: 130,
              borderRadius: 28,
              background: 'rgba(255,255,255,0.08)',
              border: '3px dashed rgba(245, 158, 11, 0.6)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontFamily: FONT_DISPLAY,
              fontSize: 72,
              fontWeight: 700,
              color: COLORS.gold,
            }}
          >
            ?
          </div>

          <span style={{ fontSize: 54, color: COLORS.emeraldLight }}>➜</span>

          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: 32,
              background: 'linear-gradient(135deg, rgba(245,158,11,0.3), rgba(16,185,129,0.25))',
              border: '4px solid #F59E0B',
              boxShadow: '0 0 40px rgba(245, 158, 11, 0.45)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontFamily: FONT_DISPLAY,
              fontSize: 92,
              fontWeight: 700,
              color: COLORS.goldLight,
              transform: `scale(${interpolate(xReveal, [0, 1], [0.5, 1])})`,
              opacity: interpolate(xReveal, [0, 1], [0.2, 1]),
            }}
          >
            x
          </div>
        </div>

        {/* Progressive Equation Display */}
        <div
          style={{
            opacity: interpolate(eqReveal, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(eqReveal, [0, 1], [24, 0])}px)`,
            padding: '20px 56px',
            borderRadius: 24,
            background: 'rgba(9, 12, 16, 0.85)',
            border: '3px solid #10B981',
            fontFamily: FONT_DISPLAY,
            fontSize: 82,
            fontWeight: 700,
            color: COLORS.cream,
            letterSpacing: 4,
          }}
        >
          <span style={{ color: COLORS.goldLight }}>x</span> + 3 = 7
        </div>
      </div>

      {/* Teacher pointing up at the Whiteboard */}
      <div style={{ position: 'absolute', top: 790, left: '50%', transform: 'translateX(-50%)' }}>
        <TeacherCharacter scale={1.05} pose="pointUp" mouthOpen={mouthOpen} lookDirection="up" />
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 4: EXPLAIN & SOLVE STEP BY STEP (27.2s - 40.5s / Frame 816 - 1215)
// =============================================================================
const SceneSolve: React.FC<{ mouthOpen: boolean }> = ({ mouthOpen }) => {
  const frame = useCurrentFrame();
  const rel = frame - 816;

  const step1 = spring({ frame: rel, fps: 30, config: { damping: 14 } });
  const step2 = spring({ frame: rel - 95, fps: 30, config: { damping: 14 } });
  const step3 = spring({ frame: rel - 210, fps: 30, config: { damping: 10, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <LessonBadge label="Step-by-Step Solution" />

      {/* Emerald Whiteboard */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 60,
          right: 60,
          height: 610,
          borderRadius: 36,
          background: COLORS.board,
          border: `4px solid ${COLORS.boardBorder}`,
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
          padding: '32px 40px',
        }}
      >
        {/* Step 1: x + 3 = 7 */}
        <div
          style={{
            opacity: interpolate(step1, [0, 1], [0, 1]),
            fontFamily: FONT_DISPLAY,
            fontSize: 72,
            fontWeight: 700,
            color: COLORS.cream,
          }}
        >
          <span style={{ color: COLORS.goldLight }}>x</span> + 3 = 7
        </div>

        {/* Step 2: Subtract 3 from both sides */}
        <div
          style={{
            opacity: interpolate(step2, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(step2, [0, 1], [20, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              padding: '8px 24px',
              borderRadius: 999,
              background: 'rgba(245, 158, 11, 0.2)',
              border: '1px solid rgba(245, 158, 11, 0.6)',
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 600,
              color: COLORS.goldLight,
            }}
          >
            Subtract 3 from both sides
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 68,
              fontWeight: 700,
              color: COLORS.cream,
            }}
          >
            <span style={{ color: COLORS.goldLight }}>x</span> = 7{' '}
            <span style={{ color: '#F87171' }}>− 3</span>
          </div>
        </div>

        {/* Step 3: Glowing Final Answer x = 4 */}
        <div
          style={{
            opacity: interpolate(step3, [0, 1], [0, 1]),
            transform: `scale(${interpolate(step3, [0, 1], [0.7, 1])})`,
            padding: '18px 64px',
            borderRadius: 26,
            background: 'linear-gradient(135deg, #065F46, #047857)',
            border: '4px solid #34D399',
            boxShadow: '0 0 45px rgba(16, 185, 129, 0.65)',
            fontFamily: FONT_DISPLAY,
            fontSize: 88,
            fontWeight: 700,
            color: '#FFFFFF',
          }}
        >
          <span style={{ color: COLORS.goldLight }}>x</span> = 4
        </div>
      </div>

      {/* Teacher pointing to Whiteboard */}
      <div style={{ position: 'absolute', top: 820, left: '50%', transform: 'translateX(-50%)' }}>
        <TeacherCharacter scale={0.98} pose="pointUp" mouthOpen={mouthOpen} lookDirection="up" />
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 5: REINFORCE LEARNING (40.5s - 51.0s / Frame 1215 - 1530)
// =============================================================================
const SceneReinforce: React.FC<{ mouthOpen: boolean }> = ({ mouthOpen }) => {
  const frame = useCurrentFrame();
  const rel = frame - 1215;

  const badgeSpring = spring({ frame: rel, fps: 30, config: { damping: 12 } });

  return (
    <AbsoluteFill>
      <LessonBadge label="You Got It! 🎉" />

      {/* Reinforcement Card with ALL 7 Chocolates */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 60,
          right: 60,
          height: 580,
          borderRadius: 36,
          background: COLORS.board,
          border: `4px solid ${COLORS.gold}`,
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            fontWeight: 700,
            color: COLORS.goldLight,
          }}
        >
          x = 4 Chocolates!
        </div>

        {/* All 7 Chocolates clearly visible: 3 classic + 4 gift */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 14,
            maxWidth: 780,
          }}
        >
          {[0, 1, 2].map((i) => (
            <ChocolateBar key={i} index={i} variant="classic" scale={0.86} />
          ))}
          {[3, 4, 5, 6].map((i) => {
            const pop = spring({ frame: rel - (i - 2) * 10, fps: 30, config: { damping: 10 } });
            return <ChocolateBar key={i} index={i} variant="gift" scale={pop * 0.86} />;
          })}
        </div>

        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.cream,
            textAlign: 'center',
          }}
        >
          A linear equation finds an <span style={{ color: COLORS.emeraldLight }}>unknown number</span>!
        </div>
      </div>

      {/* Teacher smiling and cheering */}
      <div style={{ position: 'absolute', top: 790, left: '50%', transform: 'translateX(-50%)' }}>
        <TeacherCharacter scale={1.04} pose="cheer" mouthOpen={mouthOpen} />
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 6: INTERACTIVE ENDING (51.0s - 60.0s / Frame 1530 - 1800)
// =============================================================================
const SceneEngagement: React.FC<{ mouthOpen: boolean }> = ({ mouthOpen }) => {
  const frame = useCurrentFrame();
  const rel = frame - 1530;

  const eqSpring = spring({ frame: rel, fps: 30, config: { damping: 12 } });
  const pulse = 1 + Math.sin(rel * 0.14) * 0.04;

  return (
    <AbsoluteFill>
      <LessonBadge label="Your Turn! ✍️" />

      {/* Challenge Equation Card */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 60,
          right: 60,
          height: 460,
          borderRadius: 36,
          background: COLORS.board,
          border: `4px solid ${COLORS.emerald}`,
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
          padding: 36,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            fontWeight: 700,
            color: COLORS.emeraldLight,
          }}
        >
          Solve This Puzzle:
        </div>

        <div
          style={{
            transform: `scale(${eqSpring * pulse})`,
            padding: '22px 64px',
            borderRadius: 26,
            background: 'rgba(9, 12, 16, 0.85)',
            border: '3px solid #F59E0B',
            boxShadow: '0 0 36px rgba(245, 158, 11, 0.35)',
            fontFamily: FONT_DISPLAY,
            fontSize: 94,
            fontWeight: 700,
            color: '#FFFFFF',
          }}
        >
          <span style={{ color: COLORS.goldLight }}>x</span> + 2 = 8
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 34,
            fontWeight: 700,
            color: COLORS.goldLight,
          }}
        >
          What's the value of X? Comment below! 👇
        </div>
      </div>

      {/* Teacher pointing toward comments area */}
      <div style={{ position: 'absolute', top: 720, left: '50%', transform: 'translateX(-50%)' }}>
        <TeacherCharacter scale={1.12} pose="pointDown" mouthOpen={mouthOpen} />
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// MAIN COMPONENT
// =============================================================================
const Short17LinearEquations: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  // Lip-sync mouthOpen whenever a VO word is actively spoken
  const isSpeaking = VO.some((line) =>
    line.words?.some((w) => t >= w.start && t <= w.end + 0.05)
  );
  // Subtle mouth flap during speech
  const mouthOpen = isSpeaking && Math.floor(frame / 4) % 2 === 0;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Warm Obsidian-Emerald Classroom Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 28%, #10241D 0%, #090C10 72%)',
        }}
      />

      {/* Subtle Classroom Grid Lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(16, 185, 129, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />

      {/* 6 Sequential Scenes */}
      {frame < 186 && <SceneHook mouthOpen={mouthOpen} />}
      {frame >= 186 && frame < 516 && <SceneStoryIntro mouthOpen={mouthOpen} />}
      {frame >= 516 && frame < 816 && <SceneIntroduceX mouthOpen={mouthOpen} />}
      {frame >= 816 && frame < 1215 && <SceneSolve mouthOpen={mouthOpen} />}
      {frame >= 1215 && frame < 1530 && <SceneReinforce mouthOpen={mouthOpen} />}
      {frame >= 1530 && <SceneEngagement mouthOpen={mouthOpen} />}

      {/* Synchronized Word-by-Word Captions */}
      <EducationalCaptions lines={VO} />
    </AbsoluteFill>
  );
};

export default Short17LinearEquations;
