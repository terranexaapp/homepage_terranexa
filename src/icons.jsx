/* TerraNexa homepage icons — stroked line set matching the production SVGs. */
const S = (p) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", ...p });

const Chevron = (p) => (<svg {...S(p)}><path d="m5 7.5 5 5 5-5" /></svg>);
const ChevronLeft = (p) => (<svg {...S(p)}><path d="m15 18-6-6 6-6" /></svg>);
const ChevronRight = (p) => (<svg {...S(p)}><path d="m9 18 6-6-6-6" /></svg>);
const ChevronDown = (p) => (<svg {...S(p)}><path d="m7 10 5 5 5-5" /></svg>);
const Play = (p) => (<svg {...S({ strokeWidth: 1.5, ...p })}><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4z" /></svg>);
const Check = (p) => (<svg {...S({ strokeWidth: 2, ...p })}><path d="m5 13 4 4L19 7" /></svg>);
const Integration = (p) => (<svg {...S(p)}><path d="M4 12h16M12 4v16M6.5 6.5l11 11M17.5 6.5l-11 11" /></svg>);
const Trend = (p) => (<svg {...S(p)}><path d="m4 16 5-5 4 3 7-9" /></svg>);
const Leaf = (p) => (<svg {...S(p)}><path d="M5 17c8 2 13-3 14-12-8-1-14 4-14 12Zm2-1L17 7" /></svg>);
const Farm = (p) => (<svg {...S(p)}><path d="m3 11 9-8 9 8v10H3zM8 21v-8h8v8" /></svg>);
const Order = (p) => (<svg {...S(p)}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4m8-4v4M3 10h18" /></svg>);
const Soil = (p) => (<svg {...S(p)}><path d="M5 18c9 1 14-4 14-14C9 3 4 9 5 18Zm2-1L17 7" /></svg>);
const Layers = (p) => (<svg {...S(p)}><path d="M4 7 12 3l8 4-8 4-8-4Zm0 5 8 4 8-4M4 17l8 4 8-4" /></svg>);
const Rain = (p) => (<svg {...S(p)}><path d="M7 15a4 4 0 0 1 .5-7.97 5 5 0 0 1 9.5 1.3A3.5 3.5 0 0 1 16.5 15H7Z" /><path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5" /></svg>);
const Download = (p) => (<svg {...S(p)}><path d="M12 3v11m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>);

/* Logotipo do Google Play. Marca de terceiro: cores oficiais fixas, fora do
   sistema de tokens e sem currentColor (não pode ser recolorido). */
const GooglePlay = (p) => (
  <svg viewBox="0 0 256 283" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" {...p}>
    <path fill="#EA4335" d="M119.553 134.916 1.06 259.061c2.696 9.556 9.658 17.33 18.861 21.059 9.202 3.729 19.612 2.996 28.2-1.988l133.328-75.935-61.896-67.281Z" />
    <path fill="#FBBC04" d="m239.371 113.814-57.658-33.023-64.897 56.951 65.162 64.279 57.216-32.67c10.332-5.409 16.806-16.107 16.806-27.769 0-11.661-6.474-22.359-16.806-27.768h.177Z" />
    <path fill="#4285F4" d="M1.06 23.487A31.62 31.62 0 0 0 0 31.61v219.327c.008 2.742.364 5.472 1.06 8.124l122.555-120.966L1.06 23.487Z" />
    <path fill="#34A853" d="m120.436 141.274 61.277-60.483L48.563 4.503A31.996 31.996 0 0 0 32.052 0C17.644-.028 4.978 9.534 1.06 23.399l119.376 117.875Z" />
  </svg>
);

export { Chevron, ChevronLeft, ChevronRight, ChevronDown, Play, Check, Integration, Trend, Leaf, Rain, Farm, Order, Soil, Layers, Download, GooglePlay };
