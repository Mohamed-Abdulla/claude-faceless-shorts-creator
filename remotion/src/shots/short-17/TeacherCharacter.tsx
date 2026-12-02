import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export type TeacherPose = 'wave' | 'pointUp' | 'cheer' | 'pointDown' | 'idle';

interface TeacherCharacterProps {
  scale?: number;
  pose?: TeacherPose;
  mouthOpen?: boolean;
  lookDirection?: 'center' | 'up';
}

export const TeacherCharacter: React.FC<TeacherCharacterProps> = ({
  scale = 1,
  pose = 'idle',
  mouthOpen = false,
  lookDirection = 'center',
}) => {
  const frame = useCurrentFrame();

  // Subtle breathing and gentle teacher sway
  const breathe = Math.sin(frame * 0.09) * 4;
  const headTilt = Math.sin(frame * 0.05) * 1.8;

  // Natural eye blink every ~3.5 seconds (105 frames)
  const blinkCycle = frame % 105;
  const eyeScaleY =
    blinkCycle >= 98 && blinkCycle <= 103
      ? interpolate(blinkCycle, [98, 100, 103], [1, 0.1, 1])
      : 1;

  // Animated hand wave / gesture motion
  const waveAngle =
    pose === 'wave'
      ? Math.sin(frame * 0.25) * 18 - 10
      : pose === 'pointUp'
        ? Math.sin(frame * 0.1) * 4 - 4
        : pose === 'cheer'
          ? Math.sin(frame * 0.18) * 8
          : pose === 'pointDown'
            ? Math.sin(frame * 0.16) * 5
            : Math.sin(frame * 0.08) * 3;

  const pupilOffsetY = lookDirection === 'up' ? -3 : 0;

  return (
    <div
      style={{
        width: 460,
        height: 580,
        position: 'relative',
        transform: `scale(${scale}) translateY(${breathe}px)`,
        transformOrigin: 'bottom center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <svg
        viewBox="0 0 460 580"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        <defs>
          {/* Soft 3D-shaded Pastel Pink Hijab */}
          <linearGradient id="hijabMain" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBCFE8" />
            <stop offset="55%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#DB2777" />
          </linearGradient>
          <linearGradient id="hijabFold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F9A8D4" />
            <stop offset="100%" stopColor="#BE185D" />
          </linearGradient>

          {/* Warm Skin Tone */}
          <radialGradient id="skinGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FDE2C8" />
            <stop offset="70%" stopColor="#F3C19D" />
            <stop offset="100%" stopColor="#DDA079" />
          </radialGradient>

          {/* Modest Emerald-Teal Long-Sleeved Outfit */}
          <linearGradient id="outfitGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="60%" stopColor="#059669" />
            <stop offset="100%" stopColor="#065F46" />
          </linearGradient>

          {/* Warm Soft Shadow */}
          <filter id="teacherShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* 1. MODEST LONG-SLEEVED OUTFIT (TORSO) */}
        <g id="torso" filter="url(#teacherShadow)">
          {/* Main Tunic Body */}
          <path
            d="M 130 330 Q 230 305 330 330 L 365 565 Q 230 580 95 565 Z"
            fill="url(#outfitGrad)"
          />
          {/* Subtle Cream Inner Blouse / Collar Accent */}
          <path
            d="M 195 315 L 230 355 L 265 315 Z"
            fill="#FEFCE8"
          />
          {/* Gold Brooch Pin */}
          <circle cx="230" cy="355" r="7" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />

          {/* Left Arm (Resting or Cheer) */}
          {pose === 'cheer' ? (
            <g transform={`rotate(${-waveAngle} 145 355)`}>
              <path
                d="M 145 350 C 90 340, 70 270, 95 225"
                stroke="url(#outfitGrad)"
                strokeWidth="42"
                strokeLinecap="round"
                fill="none"
              />
              {/* Hand */}
              <circle cx="95" cy="215" r="18" fill="url(#skinGrad)" />
            </g>
          ) : (
            <g>
              <path
                d="M 145 350 C 105 385, 100 455, 125 495"
                stroke="url(#outfitGrad)"
                strokeWidth="42"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="128" cy="500" r="17" fill="url(#skinGrad)" />
            </g>
          )}

          {/* Right Arm (Pose-driven gesture!) */}
          {pose === 'wave' && (
            <g transform={`rotate(${waveAngle} 315 350)`}>
              <path
                d="M 315 350 C 370 335, 395 275, 380 215"
                stroke="url(#outfitGrad)"
                strokeWidth="42"
                strokeLinecap="round"
                fill="none"
              />
              {/* Waving Hand */}
              <g transform="translate(380, 200)">
                <ellipse cx="0" cy="0" rx="18" ry="22" fill="url(#skinGrad)" />
                <path d="M -12 -14 L -15 -28 M -4 -18 L -4 -33 M 5 -17 L 7 -31 M 13 -12 L 17 -24" stroke="#F3C19D" strokeWidth="6" strokeLinecap="round" />
              </g>
            </g>
          )}

          {pose === 'pointUp' && (
            <g transform={`rotate(${waveAngle} 315 350)`}>
              <path
                d="M 315 350 C 375 325, 390 250, 365 180"
                stroke="url(#outfitGrad)"
                strokeWidth="40"
                strokeLinecap="round"
                fill="none"
              />
              {/* Pointing Hand */}
              <g transform="translate(362, 168)">
                <circle cx="0" cy="6" r="16" fill="url(#skinGrad)" />
                <path d="M -4 -4 L -12 -32" stroke="#F3C19D" strokeWidth="10" strokeLinecap="round" />
              </g>
            </g>
          )}

          {pose === 'cheer' && (
            <g transform={`rotate(${waveAngle} 315 350)`}>
              <path
                d="M 315 350 C 370 340, 390 270, 365 225"
                stroke="url(#outfitGrad)"
                strokeWidth="42"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="365" cy="215" r="18" fill="url(#skinGrad)" />
            </g>
          )}

          {pose === 'pointDown' && (
            <g transform={`rotate(${waveAngle} 315 350)`}>
              <path
                d="M 315 350 C 365 390, 360 460, 330 505"
                stroke="url(#outfitGrad)"
                strokeWidth="40"
                strokeLinecap="round"
                fill="none"
              />
              {/* Pointing Downward Hand */}
              <g transform="translate(326, 515)">
                <circle cx="0" cy="0" r="16" fill="url(#skinGrad)" />
                <path d="M 0 10 L -4 38" stroke="#F3C19D" strokeWidth="10" strokeLinecap="round" />
              </g>
            </g>
          )}

          {pose === 'idle' && (
            <g>
              <path
                d="M 315 350 C 355 385, 360 455, 335 495"
                stroke="url(#outfitGrad)"
                strokeWidth="42"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="332" cy="500" r="17" fill="url(#skinGrad)" />
            </g>
          )}
        </g>

        {/* 2. HEAD & HIJAB GROUP (Gentle tilt) */}
        <g id="head-group" transform={`rotate(${headTilt} 230 280)`} filter="url(#teacherShadow)">
          {/* Back / Outer Hijab Drape */}
          <path
            d="M 110 210
               C 105 110, 165 65, 230 65
               C 295 65, 355 110, 350 210
               C 355 290, 335 375, 295 405
               C 265 425, 195 425, 165 405
               C 125 375, 105 290, 110 210 Z"
            fill="url(#hijabMain)"
          />

          {/* Hijab Soft Shoulder Drape */}
          <path
            d="M 145 305 Q 230 390 315 305 C 325 360, 290 420, 230 425 C 170 420, 135 360, 145 305 Z"
            fill="url(#hijabFold)"
          />
          {/* Subtle Drape Fold Lines */}
          <path
            d="M 165 340 Q 230 395 295 340"
            stroke="#FCE7F3"
            strokeWidth="3"
            fill="none"
            opacity="0.45"
          />

          {/* Inner Hijab Underscarf Frame */}
          <ellipse cx="230" cy="212" rx="92" ry="104" fill="#BE185D" opacity="0.25" />

          {/* Face */}
          <ellipse cx="230" cy="215" rx="82" ry="96" fill="url(#skinGrad)" />

          {/* Soft Warm Rosy Cheeks */}
          <ellipse cx="176" cy="236" rx="16" ry="9" fill="#FB7185" opacity="0.35" />
          <ellipse cx="284" cy="236" rx="16" ry="9" fill="#FB7185" opacity="0.35" />

          {/* Expressive Eyebrows */}
          <path
            d="M 176 180 Q 194 170 210 180"
            stroke="#451A03"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 250 180 Q 266 170 284 180"
            stroke="#451A03"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Expressive Eyes with Natural Blink */}
          <g transform={`translate(194, 206) scale(1, ${eyeScaleY})`}>
            <ellipse cx="0" cy="0" rx="15" ry="17" fill="#FFFFFF" />
            <circle cx="0" cy={pupilOffsetY} r="9" fill="#291A10" />
            <circle cx="3" cy={pupilOffsetY - 3} r="3.2" fill="#FFFFFF" />
            {/* Soft Upper Eyelash */}
            <path d="M -16 -5 Q 0 -18 16 -5" stroke="#1E293B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </g>

          <g transform={`translate(266, 206) scale(1, ${eyeScaleY})`}>
            <ellipse cx="0" cy="0" rx="15" ry="17" fill="#FFFFFF" />
            <circle cx="0" cy={pupilOffsetY} r="9" fill="#291A10" />
            <circle cx="3" cy={pupilOffsetY - 3} r="3.2" fill="#FFFFFF" />
            <path d="M -16 -5 Q 0 -18 16 -5" stroke="#1E293B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </g>

          {/* Subtle Cute Nose */}
          <path
            d="M 226 230 Q 230 238 234 230"
            stroke="#C27D57"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Warm Smile / Animated Talking Mouth */}
          {mouthOpen ? (
            <g>
              <path
                d="M 206 254 Q 230 282 254 254 Z"
                fill="#991B1B"
                stroke="#7F1D1D"
                strokeWidth="2.5"
              />
              {/* Teeth highlight */}
              <path d="M 214 255 Q 230 260 246 255 L 243 261 L 217 261 Z" fill="#FFFFFF" />
            </g>
          ) : (
            <path
              d="M 206 256 Q 230 274 254 256"
              stroke="#991B1B"
              strokeWidth="4.5"
              fill="none"
              strokeLinecap="round"
            />
          )}

          {/* Hijab Top Crown Fold */}
          <path
            d="M 135 168 Q 230 85 325 168 Q 280 112 230 112 Q 180 112 135 168 Z"
            fill="#FCE7F3"
            opacity="0.35"
          />
        </g>
      </svg>
    </div>
  );
};
