// Monoline service-line marks from the PurpleGuard design system, for light surfaces.
// Decorative: the card title beside each mark names the service.

const LINES = {
  soc: { code: "SOC" },
  sentry: { code: "SNTRY" },
  vapt: { code: "VAPT" },
  edr: { code: "EDR" },
  firewall: { code: "FWL" },
  waf: { code: "WAF" },
  email: { code: "MAIL" },
  backup: { code: "BCDR" },
  identity: { code: "IDNT" },
  sase: { code: "SASE" },
  endpoint: { code: "ENDP" },
} as const;

export type ServiceLineId = keyof typeof LINES;

const WIDTH = 783.319;
const HEIGHT = 350; // The lockup's small wordmark is left out: it is unreadable at card size.
const SHIELD = [
  "M499.97,2194.504l0.173,-46.052",
  "M499.97,2399.49l0.173,-47.471",
  "M429.524,2348.655l67.85,49.959c0.797,0.588 1.74,0.879 2.682,0.876c0.942,0.003 1.885,-0.288 2.682,-0.876l67.85,-49.959m26.795,-117.517l0,-42.595c0.118,-3.358 -1.897,-5.372 -4.382,-5.372c-50.706,0 -89.589,-33.279 -89.977,-33.615l-0.002,-0.002c-0.851,-0.739 -1.909,-1.105 -2.966,-1.102c-1.057,-0.003 -2.115,0.363 -2.965,1.102l-0.003,0.002c-0.387,0.336 -39.271,33.615 -89.976,33.615c-2.485,0 -4.5,2.014 -4.5,4.5l0,43.467",
];

export function ServiceLineMark({ line, size = 168 }: { line: ServiceLineId; size?: number }) {
  const { code } = LINES[line];
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width={size} height={(size * HEIGHT) / WIDTH} aria-hidden="true" focusable="false" className="block">
      <g transform="translate(-108.341 -2063.11)" style={{ fill: "none", stroke: "var(--pg-purple-300, #ad8ce6)", strokeWidth: 8, strokeMiterlimit: 10 }}>
        {SHIELD.map((d) => <path key={d} d={d} />)}
      </g>
      <text x={WIDTH / 2 - 9} y={254.88} textAnchor="middle" fill="#6633cc" className="font-display"
        style={{ fontSize: code.length > 4 ? 72 : 78, fontWeight: 500, letterSpacing: 18 }}>
        {code}
      </text>
    </svg>
  );
}
