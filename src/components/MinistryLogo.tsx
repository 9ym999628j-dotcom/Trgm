import React, { useState } from "react";

interface MinistryLogoProps {
  className?: string;
}

export const MinistryLogo: React.FC<MinistryLogoProps> = ({ className = "w-24 h-24" }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/2/25/%D8%B4%D8%B9%D8%A7%D8%B1_%D9%88%D8%B2%D8%A7%D8%B1%D8%A9_%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9_%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82%D9%8A%D8%A9.svg"
        alt="شعار وزارة التربية العراقية"
        className={className}
        onError={() => setImgFailed(true)}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <svg 
      className={className} 
      viewBox="0 0 500 500" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Metallic Gold Gradient representing a shiny gold plate */}
        <linearGradient id="moe-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c59b27" />
          <stop offset="20%" stopColor="#fbe68f" />
          <stop offset="40%" stopColor="#dfb15b" />
          <stop offset="60%" stopColor="#fff8db" />
          <stop offset="80%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#8a6d1c" />
        </linearGradient>

        <linearGradient id="moe-gold-light" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b3861b" />
          <stop offset="50%" stopColor="#f7e192" />
          <stop offset="100%" stopColor="#d4af37" />
        </linearGradient>

        {/* Center Green Gradient */}
        <radialGradient id="moe-green" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5cc865" />
          <stop offset="60%" stopColor="#319639" />
          <stop offset="100%" stopColor="#1e5c23" />
        </radialGradient>

        {/* Text Paths for top and bottom curved text */}
        {/* Top outer curve for "جمهورية العراق" */}
        <path id="path-top-outer" d="M 65 250 A 185 185 0 0 1 435 250" fill="none" />
        
        {/* Top inner curve for "REPUBLIC OF IRAQ" */}
        <path id="path-top-inner" d="M 95 250 A 155 155 0 0 1 405 250" fill="none" />

        {/* Bottom outer curve for "وزارة التربية" (Going from right to left so text is upright) */}
        <path id="path-bottom-outer" d="M 435 250 A 185 185 0 0 1 65 250" fill="none" />

        {/* Bottom inner curve for "MINISTRY OF EDUCATION" */}
        <path id="path-bottom-inner" d="M 405 250 A 155 155 0 0 1 95 250" fill="none" />
      </defs>

      {/* Outer black boundary ring */}
      <circle cx="250" cy="250" r="242" fill="#000" />
      
      {/* Golden metallic ring */}
      <circle cx="250" cy="250" r="236" fill="url(#moe-gold)" stroke="#000" strokeWidth="3" />
      
      {/* Inner thin black divider of gold ring */}
      <circle cx="250" cy="250" r="182" stroke="#000" strokeWidth="2" fill="none" />

      {/* Inner Green Circle */}
      <circle cx="250" cy="250" r="176" fill="url(#moe-green)" stroke="#000" strokeWidth="4" />

      {/* ================= GOLD RING DECORATIONS & TEXT ================= */}

      {/* Top Banner Accent Lines (geometric folds seen on the logo) */}
      <path d="M 120 70 L 140 95 L 110 100 Z" fill="url(#moe-gold-light)" stroke="#000" strokeWidth="1.5" />
      <path d="M 380 70 L 360 95 L 390 100 Z" fill="url(#moe-gold-light)" stroke="#000" strokeWidth="1.5" />
      
      <path d="M 140 68 C 190 50, 310 50, 360 68 L 350 90 C 310 75, 190 75, 150 90 Z" fill="url(#moe-gold-light)" stroke="#000" strokeWidth="1.5" />
      
      {/* Cuneiform characters on the left (Simplified Mesopotamia representation) */}
      <g transform="translate(68, 170) scale(0.8)" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="#000">
        <path d="M 10 10 L 30 10 M 10 10 L 20 0 M 10 10 L 20 20" />
        <path d="M 10 35 L 35 35 M 35 35 L 25 25 M 35 35 L 25 45" />
        <path d="M 10 60 L 30 60 M 20 50 L 20 70" />
        <path d="M 15 90 L 15 120 M 5 105 L 25 105" />
        <path d="M 10 140 L 30 150 M 10 160 L 30 150" />
      </g>

      {/* Cuneiform characters on the right */}
      <g transform="translate(390, 170) scale(0.8)" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="#000">
        <path d="M 25 10 L 5 10 M 25 10 L 15 0 M 25 10 L 15 20" />
        <path d="M 25 35 L 0 35 M 0 35 L 10 25 M 0 35 L 10 45" />
        <path d="M 25 60 L 5 60 M 15 50 L 15 70" />
        <path d="M 20 90 L 20 120 M 30 105 L 10 105" />
        <path d="M 25 140 L 5 150 M 25 160 L 5 150" />
      </g>

      {/* Bottom ribbon folding shapes */}
      <path d="M 120 430 L 155 400 L 130 380 Z" fill="url(#moe-gold-light)" stroke="#000" strokeWidth="1.5" />
      <path d="M 380 430 L 345 400 L 370 380 Z" fill="url(#moe-gold-light)" stroke="#000" strokeWidth="1.5" />

      {/* Curved Texts */}
      {/* 1. جمهورية العراق */}
      <text fontStyle="normal" fontWeight="900" fill="#000" fontSize="23" fontFamily="system-ui, sans-serif">
        <textPath href="#path-top-outer" startOffset="50%" textAnchor="middle">
          جمهورية العراق
        </textPath>
      </text>

      {/* 2. REPUBLIC OF IRAQ */}
      <text fontStyle="normal" fontWeight="800" fill="#000" fontSize="15" fontFamily="'Arial Black', Impact, sans-serif" letterSpacing="1">
        <textPath href="#path-path-top-inner" startOffset="50%" textAnchor="middle">
          {/* Note: using path-top-inner as fallback or direct href reference */}
        </textPath>
      </text>
      <text fontStyle="normal" fontWeight="800" fill="#000" fontSize="15" fontFamily="'Arial Black', Impact, sans-serif" letterSpacing="0.5">
        <textPath href="#path-top-inner" startOffset="50%" textAnchor="middle">
          REPUBLIC OF IRAQ
        </textPath>
      </text>

      {/* 3. وزارة التربية */}
      <text fontStyle="normal" fontWeight="900" fill="#000" fontSize="23" fontFamily="system-ui, sans-serif">
        <textPath href="#path-bottom-outer" startOffset="50%" textAnchor="middle">
          وزارة التربية
        </textPath>
      </text>

      {/* 4. MINISTRY OF EDUCATION */}
      <text fontStyle="normal" fontWeight="800" fill="#000" fontSize="14" fontFamily="'Arial Black', Impact, sans-serif" letterSpacing="0.2">
        <textPath href="#path-bottom-inner" startOffset="50%" textAnchor="middle">
          MINISTRY OF EDUCATION
        </textPath>
      </text>

      {/* ================= GREEN CENTER CONTENT ================= */}

      {/* 1. Sunrays at the ground level (inside the green circle) */}
      <g stroke="url(#moe-gold-light)" strokeWidth="2.5" opacity="0.65">
        <line x1="140" y1="380" x2="190" y2="350" />
        <line x1="120" y1="350" x2="180" y2="330" />
        <line x1="110" y1="310" x2="175" y2="305" />
        
        <line x1="360" y1="380" x2="310" y2="350" />
        <line x1="380" y1="350" x2="320" y2="330" />
        <line x1="390" y1="310" x2="325" y2="305" />
      </g>

      {/* 2. Ground arc */}
      <path d="M 120 370 Q 250 340 380 370 C 340 415, 160 415, 120 370 Z" fill="url(#moe-gold)" stroke="#000" strokeWidth="2.5" />

      {/* 3. Golden Palm Tree Leaves / Fronds */}
      <g stroke="url(#moe-gold)" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Straight center */}
        <path d="M 250 160 C 250 120, 250 90, 250 78" />
        {/* Left fronds */}
        <path d="M 250 160 C 220 150, 190 125, 175 105" />
        <path d="M 250 160 C 215 160, 175 145, 160 125" />
        <path d="M 250 160 C 210 170, 170 165, 155 155" />
        <path d="M 250 160 C 215 180, 180 190, 165 185" />
        {/* Right fronds */}
        <path d="M 250 160 C 280 150, 310 125, 325 105" />
        <path d="M 250 160 C 285 160, 325 145, 340 125" />
        <path d="M 250 160 C 290 170, 330 165, 345 155" />
        <path d="M 250 160 C 285 180, 320 190, 335 185" />

        {/* Detailed leaflet spikes on each frond */}
        {/* Center spikes */}
        <path d="M 250 135 L 243 125 M 250 120 L 241 110 M 250 105 L 243 95 M 250 90 L 244 80 M 250 135 L 257 125 M 250 120 L 259 110 M 250 105 L 257 95 M 250 90 L 256 80" strokeWidth="2.5" />
        {/* Left top spikes */}
        <path d="M 215 130 L 205 115 M 200 120 L 188 108 M 185 110 L 174 98" strokeWidth="2.5" />
        {/* Right top spikes */}
        <path d="M 285 130 L 295 115 M 300 120 L 312 108 M 315 110 L 326 98" strokeWidth="2.5" />
      </g>

      {/* 4. Pencil Palm Trunk */}
      <g fill="url(#moe-gold)" stroke="#000" strokeWidth="1.5">
        <path d="M 244 165 L 256 165 L 255 180 L 245 180 Z" />
        <path d="M 244 180 L 256 180 L 255 195 L 245 195 Z" />
        <path d="M 245 195 L 255 195 L 254 210 L 246 210 Z" />
        <path d="M 245 210 L 255 210 L 254 225 L 246 225 Z" />
        <path d="M 246 225 L 254 225 L 253 240 L 247 240 Z" />
        <path d="M 246 240 L 254 240 L 253 255 L 247 255 Z" />
        <path d="M 247 255 L 253 255 L 252 270 L 248 270 Z" />
        <path d="M 247 270 L 253 270 L 252 285 L 248 285 Z" />
        <path d="M 248 285 L 252 285 L 251 300 L 249 300 Z" />
        <path d="M 248 300 L 252 300 L 251 315 L 249 315 Z" />
        {/* Pencil Tip sharpening */}
        <path d="M 248 315 L 252 315 L 250 330 Z" fill="#fff" />
        {/* Pencil Lead Point */}
        <path d="M 249.2 324 L 250.8 324 L 250 330 Z" fill="#000" stroke="none" />
      </g>

      {/* 5. Left Calligraphy "إقرأ" in Arabic */}
      <g stroke="url(#moe-gold)" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0, -3)">
        {/* Alif */}
        <path d="M 185 210 Q 183 240 178 285" />
        {/* Hamza above Alif */}
        <path d="M 183 194 Q 188 190 185 198 Q 180 202 188 202" strokeWidth="4" />
        {/* Qaf-Ra curve */}
        <path d="M 228 232 C 220 215, 195 215, 190 235 C 185 255, 215 265, 228 262 C 235 260, 238 250, 238 242" />
        {/* Under loop of Ra */}
        <path d="M 198 258 C 170 270, 160 295, 140 305 Q 165 315, 232 288" />
        {/* Qaf dots */}
        <circle cx="205" cy="225" r="2.5" fill="url(#moe-gold)" stroke="none" />
        <circle cx="215" cy="223" r="2.5" fill="url(#moe-gold)" stroke="none" />
      </g>

      {/* 6. Right Open Book in Gold Outline */}
      <g stroke="url(#moe-gold)" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Book pages sweeping outwards right */}
        <path d="M 276 215 C 310 215, 335 235, 360 240 L 356 265 C 330 260, 310 240, 276 240 Z" />
        <path d="M 273 225 C 307 225, 332 245, 357 250 L 353 275 C 327 270, 307 250, 273 250 Z" />
        <path d="M 270 235 C 304 235, 329 255, 354 260 L 350 285 C 324 280, 304 260, 270 260 Z" />
        <line x1="356" y1="240" x2="350" y2="285" />
      </g>

      {/* 7. Golden inkwell / Vase at the bottom */}
      <g fill="url(#moe-gold)" stroke="#000" strokeWidth="1.5">
        <path d="M 230 335 C 230 325, 270 325, 270 335 L 265 390 C 265 396, 235 396, 235 390 Z" />
        {/* Vase flutings */}
        <line x1="237" y1="335" x2="241" y2="390" stroke="#000" strokeWidth="1.5" />
        <line x1="244" y1="335" x2="246" y2="391" stroke="#000" strokeWidth="1.5" />
        <line x1="250" y1="335" x2="250" y2="392" stroke="#000" strokeWidth="1.5" />
        <line x1="256" y1="335" x2="254" y2="391" stroke="#000" strokeWidth="1.5" />
        <line x1="263" y1="335" x2="259" y2="390" stroke="#000" strokeWidth="1.5" />
      </g>

      {/* 8. Fountain / Ink channels overflowing the inkwell */}
      <g stroke="url(#moe-gold)" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M 233 336 C 215 330, 200 345, 195 390" />
        <path d="M 231 341 C 205 340, 192 355, 185 390" />
        <path d="M 229 346 C 195 350, 184 365, 175 390" />

        <path d="M 267 336 C 285 330, 300 345, 305 390" />
        <path d="M 269 341 C 295 340, 308 355, 315 390" />
        <path d="M 271 346 C 305 350, 316 365, 325 390" />
      </g>
    </svg>
  );
};
