import { useEffect, useRef } from 'react'

export default function HandloomAnimation() {
  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(180deg, #87CEEB 0%, #B0E0E6 30%, #DEB887 60%, #D2B48C 100%)' }}>
      <svg viewBox="0 0 800 500" className="w-full h-full max-w-4xl" style={{ maxHeight: '80vh' }}>

        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5DEB3" />
            <stop offset="100%" stopColor="#DEB887" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D2B48C" />
            <stop offset="100%" stopColor="#C4A265" />
          </linearGradient>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#87CEEB" />
            <stop offset="100%" stopColor="#B0E2FF" />
          </linearGradient>
          <linearGradient id="dhotiGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#DAA520" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D2691E" />
            <stop offset="100%" stopColor="#CD853F" />
          </linearGradient>
          <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="50%" stopColor="#A0522D" />
            <stop offset="100%" stopColor="#8B4513" />
          </linearGradient>
          <linearGradient id="fabricGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B0000" />
            <stop offset="50%" stopColor="#B22222" />
            <stop offset="100%" stopColor="#8B0000" />
          </linearGradient>
          <clipPath id="windowClip">
            <rect x="520" y="40" width="120" height="150" rx="3" />
          </clipPath>
        </defs>

        <rect x="0" y="0" width="800" height="250" fill="url(#skyGrad)" />

        <rect x="0" y="0" width="800" height="350" fill="url(#wallGrad)" />
        <rect x="0" y="320" width="800" height="180" fill="url(#floorGrad)" />
        <line x1="0" y1="320" x2="800" y2="320" stroke="#B8860B" strokeWidth="3" />

        <g>
          <rect x="520" y="40" width="120" height="150" rx="5" fill="#8B4513" stroke="#6B3410" strokeWidth="4" />
          <rect x="526" y="46" width="108" height="138" fill="url(#skyGrad)" />
          {[...Array(5)].map((_, i) => (
            <rect key={`vb${i}`} x={532 + i * 22} y="46" width="4" height="138" fill="#8B4513" />
          ))}
          <rect x="526" y="105" width="108" height="4" fill="#8B4513" />
          <rect x="526" y="160" width="108" height="4" fill="#8B4513" />
          <rect x="516" y="36" width="128" height="8" rx="3" fill="#6B3410" />
          <rect x="516" y="190" width="128" height="8" rx="3" fill="#6B3410" />
        </g>

        <g>
          <rect x="80" y="100" width="30" height="220" rx="4" fill="url(#woodGrad)" stroke="#6B3410" strokeWidth="2" />
          <rect x="440" y="100" width="30" height="220" rx="4" fill="url(#woodGrad)" stroke="#6B3410" strokeWidth="2" />
          <rect x="80" y="100" width="390" height="18" rx="4" fill="url(#woodGrad)" stroke="#6B3410" strokeWidth="2" />

          {[...Array(6)].map((_, i) => (
            <g key={`pulley${i}`}>
              <circle cx={130 + i * 60} cy="115" r="10" fill="#696969" stroke="#555" strokeWidth="2" />
              <circle cx={130 + i * 60} cy="115" r="3" fill="#888" />
              <line x1={130 + i * 60} y1="125" x2={130 + i * 60} y2="170" stroke="#DEB887" strokeWidth="2" strokeDasharray="3,2" />
            </g>
          ))}

          {[...Array(6)].map((_, i) => (
            <g key={`heddle${i}`}>
              <rect x={126 + i * 60} y="170" width="8" height="50" rx="2" fill="#DEB887" stroke="#C4A265" strokeWidth="1">
                <animate attributeName="y" values="170;165;170" dur="1.5s" repeatCount="indefinite" begin={`${i * 0.15}s`} />
              </rect>
            </g>
          ))}

          <rect x="110" y="220" width="340" height="12" rx="3" fill="url(#woodGrad)" stroke="#6B3410" strokeWidth="2" />

          {[...Array(35)].map((_, i) => {
            const colors = ['#8B0000', '#DC143C', '#D4AF37', '#8B0000', '#FFD700', '#B8860B']
            return (
              <line key={`warp${i}`} x1={120 + i * 9} y1="135" x2={120 + i * 9} y2="280"
                stroke={colors[i % colors.length]} strokeWidth="1.5" opacity="0.9">
                <animate attributeName="x1" values={`${120 + i * 9};${120 + i * 9 - 1};${120 + i * 9}`} dur="1.5s" repeatCount="indefinite" begin={`${(i % 2) * 0.75}s`} />
              </line>
            )
          })}

          <g>
            <rect x="110" y="248" width="340" height="25" rx="3" fill="url(#woodGrad)" stroke="#6B3410" strokeWidth="2" />
            {[...Array(40)].map((_, i) => (
              <line key={`dent${i}`} x1={115 + i * 8.5} y1="250" x2={115 + i * 8.5} y2="270" stroke="#6B3410" strokeWidth="1" opacity="0.5" />
            ))}
            <animate attributeName="transform" type="translate" values="0,0;0,3;0,0" dur="1.5s" repeatCount="indefinite" />
          </g>

          {[...Array(8)].map((_, i) => {
            const colors = ['#8B0000', '#D4AF37', '#DC143C', '#B8860B', '#8B0000', '#FFD700', '#8B0000', '#D4AF37']
            return (
              <line key={`weft${i}`} x1="115" y1={235 + i * 5} x2="445" y2={235 + i * 5}
                stroke={colors[i]} strokeWidth="2" opacity="0.9" />
            )
          })}

          <g>
            {[...Array(7)].map((_, i) => {
              const x = 130 + i * 45
              const dir = i % 2 === 0 ? 1 : -1
              return (
                <line key={`zig${i}`} x1={x} y1={235 + dir * 4} x2={x + 45} y2={235 - dir * 4}
                  stroke="#FFD700" strokeWidth="2.5" opacity="0.8" />
              )
            })}
          </g>

          <rect x="230" y="255" width="60" height="10" rx="5" fill="#D4AF37" stroke="#B8860B" strokeWidth="1">
            <animate attributeName="x" values="130;380;130" dur="1.5s" repeatCount="indefinite" />
          </rect>
        </g>

        <g>
          <rect x="60" y="320" width="450" height="15" rx="3" fill="#A0522D" stroke="#6B3410" strokeWidth="2" />
          {[...Array(5)].map((_, i) => (
            <rect key={`leg${i}`} x={80 + i * 100} y="335" width="12" height="30" rx="2" fill="#8B4513" stroke="#6B3410" strokeWidth="1" />
          ))}
        </g>

        <g transform="translate(540, 200)">
          <g>
            <ellipse cx="0" cy="120" rx="30" ry="10" fill="#DAA520" opacity="0.3" />

            <ellipse cx="0" cy="110" rx="22" ry="18" fill="url(#dhotiGrad)" stroke="#B8860B" strokeWidth="1">
              <animate attributeName="ry" values="18;19;18" dur="2s" repeatCount="indefinite" />
            </ellipse>

            <ellipse cx="0" cy="90" rx="18" ry="25" fill="url(#skinGrad)" />
            <ellipse cx="0" cy="90" rx="16" ry="23" fill="url(#skinGrad)" />
            <rect x="-14" y="78" width="28" height="8" rx="4" fill="url(#skinGrad)" />

            <rect x="-16" y="68" width="32" height="25" rx="5" fill="#FFFAF0" stroke="#E8D8C8" strokeWidth="1" />
            <line x1="-16" y1="75" x2="16" y2="75" stroke="#E8D8C8" strokeWidth="0.5" />
            <line x1="-16" y1="82" x2="16" y2="82" stroke="#E8D8C8" strokeWidth="0.5" />

            <circle cx="0" cy="58" r="18" fill="url(#skinGrad)" />
            <circle cx="0" cy="52" r="15" fill="#2F1B0E" />
            <ellipse cx="0" cy="48" rx="16" ry="10" fill="#2F1B0E" />
            <path d="M-12,55 Q0,42 12,55" fill="#2F1B0E" />

            <circle cx="-6" cy="58" r="2" fill="#1a0d04" />
            <circle cx="6" cy="58" r="2" fill="#1a0d04" />
            <ellipse cx="0" cy="63" rx="2" ry="1" fill="#CD853F" opacity="0.5" />
            <path d="M-4,67 Q0,70 4,67" fill="none" stroke="#8B4513" strokeWidth="1" />

            <ellipse cx="-5" cy="60" rx="3" ry="1.5" fill="none" stroke="#1a0d04" strokeWidth="0.5" />
            <ellipse cx="5" cy="60" rx="3" ry="1.5" fill="none" stroke="#1a0d04" strokeWidth="0.5" />

            <g>
              <path d="M16,82 Q35,75 50,90 Q55,95 50,100" fill="url(#skinGrad)" stroke="none">
                <animate attributeName="d" values="M16,82 Q35,75 50,90 Q55,95 50,100;M16,82 Q35,72 50,88 Q55,93 50,98;M16,82 Q35,75 50,90 Q55,95 50,100" dur="1.5s" repeatCount="indefinite" />
              </path>
              <ellipse cx="50" cy="98" rx="6" ry="5" fill="url(#skinGrad)">
                <animate attributeName="cy" values="98;96;98" dur="1.5s" repeatCount="indefinite" />
              </ellipse>
            </g>

            <g>
              <path d="M-16,82 Q-35,80 -45,95 Q-48,100 -42,105" fill="url(#skinGrad)" stroke="none">
                <animate attributeName="d" values="M-16,82 Q-35,80 -45,95 Q-48,100 -42,105;M-16,82 Q-35,78 -45,93 Q-48,98 -42,103;M-16,82 Q-35,80 -45,95 Q-48,100 -42,105" dur="1.5s" repeatCount="indefinite" begin="0.75s" />
              </path>
              <ellipse cx="-42" cy="103" rx="6" ry="5" fill="url(#skinGrad)">
                <animate attributeName="cy" values="103;101;103" dur="1.5s" repeatCount="indefinite" begin="0.75s" />
              </ellipse>
            </g>
          </g>
        </g>

        <g>
          {[...Array(3)].map((_, i) => (
            <g key={`thread${i}`}>
              <line x1="490" y1={120 + i * 30} x2="530" y2={80 + i * 20} stroke="#DEB887" strokeWidth="1" opacity="0.6">
                <animate attributeName="y2" values={`${80 + i * 20};${75 + i * 20};${80 + i * 20}`} dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
              </line>
              <circle cx="490" cy={120 + i * 30} r="2" fill="#D4AF37" />
            </g>
          ))}
        </g>

        <g>
          {[...Array(20)].map((_, i) => (
            <circle key={`dust${i}`} cx={100 + Math.random() * 500} cy={50 + Math.random() * 250}
              r={1 + Math.random() * 2} fill="#D4AF37" opacity={0.2 + Math.random() * 0.4}>
              <animate attributeName="cy" values={`${50 + Math.random() * 250};${30 + Math.random() * 250};${50 + Math.random() * 250}`}
                dur={`${3 + Math.random() * 4}s`} repeatCount="indefinite" begin={`${Math.random() * 3}s`} />
              <animate attributeName="opacity" values="0.2;0.6;0.2" dur={`${3 + Math.random() * 3}s`} repeatCount="indefinite" begin={`${Math.random() * 3}s`} />
            </circle>
          ))}
        </g>

        <g transform="translate(80, 350)">
          <ellipse cx="0" cy="10" rx="8" ry="3" fill="#B8860B" opacity="0.2" />
          <rect x="-5" y="-5" width="10" height="15" rx="5" fill="#D4AF37" stroke="#B8860B" strokeWidth="1" />
          <rect x="-3" y="-3" width="6" height="5" rx="3" fill="#FF8C00">
            <animate attributeName="ry" values="5;7;5" dur="0.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.7;1" dur="0.5s" repeatCount="indefinite" />
          </rect>
          <rect x="-2" y="-6" width="4" height="4" rx="2" fill="#FFD700" opacity="0.8">
            <animate attributeName="ry" values="4;5;4" dur="0.3s" repeatCount="indefinite" />
          </rect>
          <circle cx="0" cy="-3" r="8" fill="#FFD700" opacity="0.05">
            <animate attributeName="r" values="8;12;8" dur="1s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.05;0.1;0.05" dur="1s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
    </div>
  )
}
