// NOVA: a little star explorer. mood: wave | rest | pencil | party | search | surprised
export default function Nova({ mood = 'wave', size = 120 }) {
  const wow = mood === 'surprised';
  return (
    <svg className={`nova nova-${mood}`} width={size} height={size} viewBox="0 0 140 140" role="img" aria-label={`NOVA the star mascot, ${mood}`}>
      <g fill="none" stroke="#FFD166" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M58 108l-6 20M82 108l6 20" />
        <path className="arm" d={mood === 'wave' || mood === 'party' ? 'M104 68l22-24' : 'M104 70l18 16'} />
        <path d={mood === 'party' || wow ? 'M36 68L14 44' : 'M36 70L18 86'} />
        <path d="M70 12l17 34 37 6-27 27 6 37-33-17-33 17 6-37-27-27 37-6z" fill="#FFD166" />
        <g stroke="#0E1B2C" strokeWidth="3">
          {mood === 'party' ? <path d="M53 66q6-8 12 0M76 66q6-8 12 0" /> : (
            <g fill="#0E1B2C"><circle cx="59" cy="64" r={wow ? 6 : 4} /><circle cx="82" cy="64" r={wow ? 6 : 4} /></g>
          )}
          {wow ? <circle cx="70" cy="83" r="6" /> : <path d="M60 78q10 11 21 0" />}
        </g>
        <ellipse cx="70" cy="70" rx="66" ry="17" stroke="#5EE6C1" strokeWidth="2" strokeDasharray="4 9" />
        {mood === 'pencil' && <path d="M116 96l12-38" stroke="#5EE6C1" strokeWidth="9" />}
        {mood === 'search' && <path d="M122 104a13 13 0 1 0 .1 0M130 126l8 10" stroke="#5EE6C1" />}
        {mood === 'rest' && <path d="M6 132h50V106H6zM31 106v26" fill="#172A40" stroke="#5EE6C1" strokeWidth="3" />}
        {mood === 'party' && <path d="M22 16v12M16 22h12M116 12v12M110 18h12M8 96h10" stroke="#5EE6C1" strokeWidth="3" />}
      </g>
    </svg>
  );
}
