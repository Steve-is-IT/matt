// Generated from the design handoff ("What's here" scene, desktop frame).
// Static illustration markup; generated path lists are interpolated from scene.ts.
import type { SceneData } from './scene';

export function sceneMarkup(S: SceneData, R: Record<string, string>, p: string): string {
  return `<defs>
<linearGradient id="${p}lakeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B7866"></stop><stop offset=".45" stop-color="#3D5A4B"></stop><stop offset="1" stop-color="#243A30"></stop></linearGradient>
<linearGradient id="${p}fallA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DB8A8"></stop><stop offset=".35" stop-color="#DCE6DC"></stop><stop offset="1" stop-color="#F4F1E8"></stop></linearGradient>
<radialGradient id="${p}glowSoft"><stop offset="0" stop-color="#F2B66A" stop-opacity=".14"></stop><stop offset=".5" stop-color="#F2B66A" stop-opacity=".06"></stop><stop offset="1" stop-color="#F2B66A" stop-opacity="0"></stop></radialGradient><radialGradient id="${p}glow"><stop offset="0" stop-color="#F2B66A" stop-opacity=".45"></stop><stop offset="1" stop-color="#F2B66A" stop-opacity="0"></stop></radialGradient>
</defs>
${R.scene1}
<path d="M610 432 Q720 368 800 370 Q890 372 990 432 Z" fill="#253620"></path>
<circle cx="800" cy="320" r="170" fill="url(#${p}glowSoft)"></circle>
<g transform="translate(800 386)">
<rect x="-124" y="-18" width="248" height="18" fill="#6C5A46"></rect>
<path d="M-124 -12H124M-124 -6H124M-90 -18V-12M-40 -12V-6M10 -18V-12M60 -12V-6M100 -18V-12" stroke="#5A4A3A" stroke-width="1"></path>
<rect x="-116" y="-60" width="84" height="42" fill="#8A5A35"></rect>
<rect x="-106" y="-52" width="64" height="28" fill="#F2B66A"></rect>
<path d="M-85 -52V-24M-64 -52V-24" stroke="#6A4528" stroke-width="2"></path>
<rect x="-122" y="-67" width="96" height="8" fill="#241A12"></rect>
<path d="M-32 -18 L80 -18 L80 -132 L-32 -102 Z" fill="#8A5A35"></path>
<path d="M-22 -26 H70 V-121 L-22 -96 Z" fill="#F2B66A"></path>
<path d="M1 -26V-102 M24 -26V-108 M47 -26V-115 M-22 -62H70" stroke="#6A4528" stroke-width="2"></path>
<rect x="56" y="-158" width="16" height="34" fill="#6C5A46"></rect>
<rect x="54" y="-162" width="20" height="5" fill="#5A4A3A"></rect>
<path d="M-48 -99 L96 -138 L96 -129 L-48 -90 Z" fill="#241A12"></path>
<rect x="80" y="-54" width="44" height="36" fill="#7A5A3A"></rect>
<rect x="88" y="-46" width="28" height="16" fill="#F2B66A"></rect>
<path d="M102 -46V-30" stroke="#6A4528" stroke-width="2"></path>
<rect x="76" y="-60" width="54" height="7" fill="#241A12"></rect>
<rect x="-170" y="-22" width="300" height="4" fill="#3A2A1E"></rect>
<path d="M-170 -36 H-118 M-34 -36 H80 M-170 -36 V-18 M-156 -36V-18 M-142 -36V-18 M-128 -36V-18 M-118 -36V-18 M-20 -36V-22 M10 -36V-22 M40 -36V-22 M70 -36V-22 M-162 -18 V6 M-130 -18 V6" stroke="#3A2A1E" stroke-width="2"></path>
</g>
${R.scene2}
<g transform="translate(660 512) scale(.8)">
<ellipse cx="2" cy="0" rx="18" ry="2.2" fill="#16231A" opacity=".5"></ellipse>
<path d="M-13 -17 C-16 -21 -16 -26 -13 -28 L-18 -35 L-25 -33 C-27 -33 -27 -36 -25 -36 L-19 -39 L-17 -41 L-14 -44 L-14 -40 L-13 -37 L-7 -28 C2 -29 10 -29 14 -27 C17 -26 18 -23 17 -20 L19 -22 L18 -18 C16 -16 14 -15 13 -15 L13 0 L11 0 L11 -13 L9 -13 L9 0 L7 0 L7 -14 C2 -15 -4 -15 -8 -15 L-8 0 L-10 0 L-10 -15 L-11 -15 L-12 0 L-14 0 L-13 -17 Z" fill="#8C6A48"></path>
<path d="M15 -25 L18 -23 L17 -19 L15 -20 Z" fill="#D6C7A8"></path>
<path d="M-15 -41 C-14 -46 -11 -49 -7 -50 M-11 -47 L-10 -51 M-16 -41 C-18 -46 -21 -48 -24 -48 M-20 -46 L-21 -50" stroke="#B9A27E" stroke-width="1.3" stroke-linecap="round" fill="none"></path>
</g>
${R.scene3}
<g transform="translate(300 660) scale(.88) translate(-300 -700)">
<path d="${S.hill}" fill="#6E7B48"></path>
${R.hillStripes}
<g transform="translate(200 642)">
<path d="M-44 0 V-40 L-34 -62 L0 -74 L34 -62 L44 -40 V0 Z" fill="#8E4A2C"></path>
<path d="M-50 -37 L-37 -65 L0 -79 L37 -65 L50 -37 L45 -35 L34 -60 L0 -72 L-34 -60 L-45 -35 Z" fill="#2E2218"></path>
<rect x="-14" y="-30" width="28" height="30" fill="#6E3820"></rect>
<path d="M-14 -30 L14 0 M14 -30 L-14 0 M-14 -30 H14 V0 H-14 Z" stroke="#E6DCC6" stroke-width="1.6" fill="none"></path>
<rect x="-7" y="-57" width="14" height="13" fill="#E6DCC6"></rect>
<rect x="-5" y="-55" width="10" height="9" fill="#3A2A1E"></rect>
<rect x="52" y="-62" width="20" height="62" fill="#A39A88"></rect>
<path d="M52 -62 A10 10 0 0 1 72 -62 Z" fill="#7A7264"></path>
<path d="M52 -44 H72 M52 -26 H72" stroke="#8C8476" stroke-width="1.2"></path>
</g>
${R.bales}
<path d="${S.fence}" stroke="#4A3A2A" stroke-width="2.2" fill="none"></path>
<g transform="translate(468 660)"><rect x="-3" y="-28" width="6" height="28" fill="#3A2A1E"></rect><circle cx="0" cy="-42" r="20" fill="#4E6A3A"></circle><circle cx="-15" cy="-32" r="14" fill="#4E6A3A"></circle><circle cx="15" cy="-34" r="15" fill="#47613A"></circle><circle cx="4" cy="-55" r="13" fill="#56733F"></circle></g>
</g>
${R.scene4}
<path d="M50 768 C 160 756, 300 772, 470 792" stroke="#8C7A5A" stroke-width="7" fill="none" opacity=".4" stroke-linecap="round"></path>
<g transform="translate(170 765) scale(-1.3 1.3)">
<ellipse cx="2" cy="1" rx="18" ry="2.5" fill="#1F2A1C" opacity=".35"></ellipse>
<path d="M-9 -15 L-10 0 M-5 -15 L-3 0 M6 -15 L8 0 M10 -15 L12 0" stroke="#6A4228" stroke-width="2.6" stroke-linecap="round"></path>
<path d="M-14 -22 Q-21 -17 -18 -7" stroke="#2E2218" stroke-width="2.6" fill="none" stroke-linecap="round"></path>
<ellipse cx="0" cy="-20" rx="14.5" ry="7" fill="#6A4228"></ellipse>
<path d="M8 -25 L15 -37 L21 -35 L15 -19 Z" fill="#6A4228"></path>
<path d="M14 -38 L25 -33 L24 -29 L16 -31 Z" fill="#6A4228"></path>
<path d="M16 -38 L17 -42 L19 -38 Z" fill="#6A4228"></path>
<path d="M13 -37 L9 -28" stroke="#2E2218" stroke-width="2" stroke-linecap="round"></path>
<path d="M-2 -26 L0 -40 L6 -40 L5 -26 Z" fill="#B5653A"></path>
<path d="M2 -26 L1 -15" stroke="#3A2A1E" stroke-width="2.4" stroke-linecap="round"></path>
<path d="M5 -36 L15 -31" stroke="#B5653A" stroke-width="2" stroke-linecap="round"></path>
<circle cx="3" cy="-44" r="3.3" fill="#D9B48C"></circle>
<path d="M-2 -46 H9" stroke="#3A2A1E" stroke-width="1.8" stroke-linecap="round"></path>
<rect x="0" y="-51" width="6" height="5" rx="1" fill="#3A2A1E"></rect>
</g>
<g transform="translate(250 770) scale(-1.3 1.3)">
<ellipse cx="2" cy="1" rx="18" ry="2.5" fill="#1F2A1C" opacity=".35"></ellipse>
<path d="M-9 -15 L-10 0 M-5 -15 L-3 0 M6 -15 L8 0 M10 -15 L12 0" stroke="#3A2A1E" stroke-width="2.6" stroke-linecap="round"></path>
<path d="M-14 -22 Q-21 -17 -18 -7" stroke="#2E2218" stroke-width="2.6" fill="none" stroke-linecap="round"></path>
<ellipse cx="0" cy="-20" rx="14.5" ry="7" fill="#3A2A1E"></ellipse>
<path d="M8 -25 L15 -37 L21 -35 L15 -19 Z" fill="#3A2A1E"></path>
<path d="M14 -38 L25 -33 L24 -29 L16 -31 Z" fill="#3A2A1E"></path>
<path d="M16 -38 L17 -42 L19 -38 Z" fill="#3A2A1E"></path>
<path d="M13 -37 L9 -28" stroke="#2E2218" stroke-width="2" stroke-linecap="round"></path>
<path d="M-2 -26 L0 -40 L6 -40 L5 -26 Z" fill="#3E6A3F"></path>
<path d="M2 -26 L1 -15" stroke="#3A2A1E" stroke-width="2.4" stroke-linecap="round"></path>
<path d="M5 -36 L15 -31" stroke="#3E6A3F" stroke-width="2" stroke-linecap="round"></path>
<circle cx="3" cy="-44" r="3.3" fill="#D9B48C"></circle>
<path d="M-2 -46 H9" stroke="#3A2A1E" stroke-width="1.8" stroke-linecap="round"></path>
<rect x="0" y="-51" width="6" height="5" rx="1" fill="#3A2A1E"></rect>
</g>
<g transform="translate(330 777) scale(-1.3 1.3)">
<ellipse cx="2" cy="1" rx="18" ry="2.5" fill="#1F2A1C" opacity=".35"></ellipse>
<path d="M-9 -15 L-10 0 M-5 -15 L-3 0 M6 -15 L8 0 M10 -15 L12 0" stroke="#A0784E" stroke-width="2.6" stroke-linecap="round"></path>
<path d="M-14 -22 Q-21 -17 -18 -7" stroke="#2E2218" stroke-width="2.6" fill="none" stroke-linecap="round"></path>
<ellipse cx="0" cy="-20" rx="14.5" ry="7" fill="#A0784E"></ellipse>
<path d="M8 -25 L15 -37 L21 -35 L15 -19 Z" fill="#A0784E"></path>
<path d="M14 -38 L25 -33 L24 -29 L16 -31 Z" fill="#A0784E"></path>
<path d="M16 -38 L17 -42 L19 -38 Z" fill="#A0784E"></path>
<path d="M13 -37 L9 -28" stroke="#2E2218" stroke-width="2" stroke-linecap="round"></path>
<path d="M-2 -26 L0 -40 L6 -40 L5 -26 Z" fill="#C9B48E"></path>
<path d="M2 -26 L1 -15" stroke="#3A2A1E" stroke-width="2.4" stroke-linecap="round"></path>
<path d="M5 -36 L15 -31" stroke="#C9B48E" stroke-width="2" stroke-linecap="round"></path>
<circle cx="3" cy="-44" r="3.3" fill="#D9B48C"></circle>
<path d="M-2 -46 H9" stroke="#3A2A1E" stroke-width="1.8" stroke-linecap="round"></path>
<rect x="0" y="-51" width="6" height="5" rx="1" fill="#3A2A1E"></rect>
</g>
<ellipse cx="1066" cy="738" rx="176" ry="22" fill="#3F5A33"></ellipse>
<path d="M1060 746 C 1052 786, 1084 820, 1050 858 C 1030 880, 1018 894, 1014 908 L1052 908 C 1056 894, 1066 882, 1076 862 C 1104 820, 1072 786, 1072 746 Z" fill="#8C7A5A" opacity=".5"></path>
<path d="M1008 909 H1058" stroke="#8C7A5A" stroke-width="3" opacity=".5" stroke-linecap="round"></path>
<circle cx="1066" cy="686" r="180" fill="url(#${p}glowSoft)"></circle>
<g transform="translate(968 694) scale(.72)">
<rect x="40" y="-102" width="14" height="40" fill="#6C5A46"></rect>
<circle cx="50" cy="-114" r="6" fill="#C9C3B0" opacity=".35"></circle><circle cx="58" cy="-127" r="8" fill="#C9C3B0" opacity=".24"></circle><circle cx="68" cy="-142" r="10" fill="#C9C3B0" opacity=".14"></circle>
<path d="M-56 -4 V-50 L0 -92 L56 -50 V-4 Z" fill="#7A5A3A"></path>
<path d="M-56 -44H56 M-56 -37H56 M-56 -30H56 M-56 -23H56 M-56 -16H56 M-56 -9H56 M-40 -58H40 M-28 -67H28 M-16 -76H16" stroke="#654A30" stroke-width="1.6"></path>
<path d="M-76 -40 L0 -100 L76 -40" stroke="#2E2218" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"></path>
<circle cx="0" cy="-64" r="8" fill="#F2B66A"></circle>
<path d="M0 -72 V-56 M-8 -64 H8" stroke="#654A30" stroke-width="1.5"></path>
<rect x="-70" y="-31" width="140" height="6" fill="#2E2218"></rect>
<rect x="-46" y="-22" width="22" height="16" fill="#F2B66A"></rect><rect x="24" y="-22" width="22" height="16" fill="#F2B66A"></rect>
<path d="M-35 -22V-6M35 -22V-6" stroke="#654A30" stroke-width="1.5"></path>
<rect x="-9" y="-24" width="18" height="22" fill="#3A2A1E"></rect>
<path d="M-66 -25 V-2 M-20 -25 V-2 M20 -25 V-2 M66 -25 V-2" stroke="#3A2A1E" stroke-width="3"></path>
<path d="M-66 -12 H-20 M20 -12 H66" stroke="#3A2A1E" stroke-width="2"></path>
<rect x="-72" y="-3" width="144" height="5" fill="#5E3F25"></rect>
</g>
<g transform="translate(1168 702) scale(.78)">
<rect x="40" y="-102" width="14" height="40" fill="#6C5A46"></rect>
<circle cx="50" cy="-114" r="6" fill="#C9C3B0" opacity=".35"></circle><circle cx="58" cy="-127" r="8" fill="#C9C3B0" opacity=".24"></circle><circle cx="68" cy="-142" r="10" fill="#C9C3B0" opacity=".14"></circle>
<path d="M-56 -4 V-50 L0 -92 L56 -50 V-4 Z" fill="#7A5A3A"></path>
<path d="M-56 -44H56 M-56 -37H56 M-56 -30H56 M-56 -23H56 M-56 -16H56 M-56 -9H56 M-40 -58H40 M-28 -67H28 M-16 -76H16" stroke="#654A30" stroke-width="1.6"></path>
<path d="M-76 -40 L0 -100 L76 -40" stroke="#2E2218" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"></path>
<circle cx="0" cy="-64" r="8" fill="#F2B66A"></circle>
<path d="M0 -72 V-56 M-8 -64 H8" stroke="#654A30" stroke-width="1.5"></path>
<rect x="-70" y="-31" width="140" height="6" fill="#2E2218"></rect>
<rect x="-46" y="-22" width="22" height="16" fill="#F2B66A"></rect><rect x="24" y="-22" width="22" height="16" fill="#F2B66A"></rect>
<path d="M-35 -22V-6M35 -22V-6" stroke="#654A30" stroke-width="1.5"></path>
<rect x="-9" y="-24" width="18" height="22" fill="#3A2A1E"></rect>
<path d="M-66 -25 V-2 M-20 -25 V-2 M20 -25 V-2 M66 -25 V-2" stroke="#3A2A1E" stroke-width="3"></path>
<path d="M-66 -12 H-20 M20 -12 H66" stroke="#3A2A1E" stroke-width="2"></path>
<rect x="-72" y="-3" width="144" height="5" fill="#5E3F25"></rect>
</g>
<g transform="translate(1066 740) scale(.98)">
<rect x="40" y="-102" width="14" height="40" fill="#6C5A46"></rect>
<circle cx="50" cy="-114" r="6" fill="#C9C3B0" opacity=".35"></circle><circle cx="58" cy="-127" r="8" fill="#C9C3B0" opacity=".24"></circle><circle cx="68" cy="-142" r="10" fill="#C9C3B0" opacity=".14"></circle>
<path d="M-56 -4 V-50 L0 -92 L56 -50 V-4 Z" fill="#7A5A3A"></path>
<path d="M-56 -44H56 M-56 -37H56 M-56 -30H56 M-56 -23H56 M-56 -16H56 M-56 -9H56 M-40 -58H40 M-28 -67H28 M-16 -76H16" stroke="#654A30" stroke-width="1.6"></path>
<path d="M-76 -40 L0 -100 L76 -40" stroke="#2E2218" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"></path>
<circle cx="0" cy="-64" r="8" fill="#F2B66A"></circle>
<path d="M0 -72 V-56 M-8 -64 H8" stroke="#654A30" stroke-width="1.5"></path>
<rect x="-70" y="-31" width="140" height="6" fill="#2E2218"></rect>
<rect x="-46" y="-22" width="22" height="16" fill="#F2B66A"></rect><rect x="24" y="-22" width="22" height="16" fill="#F2B66A"></rect>
<path d="M-35 -22V-6M35 -22V-6" stroke="#654A30" stroke-width="1.5"></path>
<rect x="-9" y="-24" width="18" height="22" fill="#3A2A1E"></rect>
<path d="M-66 -25 V-2 M-20 -25 V-2 M20 -25 V-2 M66 -25 V-2" stroke="#3A2A1E" stroke-width="3"></path>
<path d="M-66 -12 H-20 M20 -12 H66" stroke="#3A2A1E" stroke-width="2"></path>
<rect x="-72" y="-3" width="144" height="5" fill="#5E3F25"></rect>
</g>
<g>
<path d="M1151 727 C 1166 660, 1178 600, 1185 560" stroke="#E6DCC6" stroke-width=".9" fill="none" opacity=".85"></path>
<path d="M1185 531 L1196 544 L1185 560 L1174 544 Z" fill="#D9894A"></path>
<path d="M1185 531 L1185 560 M1174 544 L1196 544" stroke="#8A5A35" stroke-width="1"></path>
<path d="M1185 560 C 1180 569, 1190 575, 1184 585 C 1179 593, 1188 599, 1183 608" stroke="#E6DCC6" stroke-width="1" fill="none"></path>
<path d="M1181 571 l4 -2 l0 4 Z M1183 588 l4 -2 l0 4 Z M1180 602 l4 -2 l0 4 Z" fill="#C4562B"></path>
<path d="M1143 744 L1141 754 M1148 744 L1151 754" stroke="#3A2A1E" stroke-width="2.4" stroke-linecap="round"></path>
<path d="M1140 733 h10 v12 h-10 Z" fill="#C4562B"></path>
<path d="M1148 735 L1151 727" stroke="#C4562B" stroke-width="2.4" stroke-linecap="round"></path>
<circle cx="1145" cy="729" r="3.6" fill="#D9B48C"></circle>
<path d="M1141.5 727.5 Q1145 723 1148.5 727.5" fill="#5A3A22"></path>
<path d="M1122 746 L1117 755 M1126 746 L1131 754" stroke="#3A2A1E" stroke-width="2.2" stroke-linecap="round"></path>
<path d="M1119 736 h9 v11 h-9 Z" fill="#E3B54A"></path>
<path d="M1119 739 L1113 734 M1128 739 L1134 735" stroke="#E3B54A" stroke-width="2.2" stroke-linecap="round"></path>
<circle cx="1123.5" cy="732" r="3.3" fill="#C9966A"></circle>
<path d="M1120.2 731 Q1123.5 726.5 1126.8 731" fill="#2E2218"></path>
<ellipse cx="1134" cy="756" rx="20" ry="2.2" fill="#243A22" opacity=".45"></ellipse>
</g>
<g transform="translate(948 758)">
<circle cx="0" cy="-12" r="34" fill="url(#${p}glow)"></circle>
<ellipse cx="0" cy="2" rx="24" ry="5" fill="#243A22" opacity=".5"></ellipse>
<rect x="-38" y="-6" width="14" height="6" rx="2" fill="#6A4C30"></rect>
<rect x="24" y="-6" width="14" height="6" rx="2" fill="#6A4C30"></rect>
<path d="M-16 0 Q-16 -11 0 -11 Q16 -11 16 0 Z" fill="#7A7264"></path>
<path d="M-15 -5 H15 M-9 -11 V0 M0 -11 V-5 M9 -11 V0 M-4 -5 V0 M4 -5 V0" stroke="#5A544A" stroke-width="1"></path>
<path d="M-8 -12 Q-6 -24 -2 -15 Q0 -28 4 -14 Q7 -21 8 -12 Z" fill="#E3A35C"></path>
<path d="M-3 -12 Q0 -19 3 -12 Z" fill="#F7D08A"></path>
<path d="M-19 -12 H19" stroke="#2E2218" stroke-width="2.2" stroke-linecap="round"></path>
<circle cx="3" cy="-32" r="5" fill="#C9C3B0" opacity=".25"></circle><circle cx="8" cy="-44" r="7" fill="#C9C3B0" opacity=".16"></circle><circle cx="15" cy="-58" r="9" fill="#C9C3B0" opacity=".1"></circle>
</g>

<path d="M482 908 Q640 852 798 908 Z" fill="#4A6A3C"></path>
<circle cx="640" cy="826" r="165" fill="url(#${p}glowSoft)"></circle>
<g transform="translate(640 904) scale(1.3)">
<rect x="-70" y="-14" width="140" height="14" fill="#6C5A46"></rect>
<path d="M-70 -9H70M-70 -4H70" stroke="#5A4A3A" stroke-width="1"></path>
<rect x="-64" y="-72" width="128" height="58" fill="#D6C7A8"></rect>
<path d="M-60 -72 L0 -112 L60 -72 Z" fill="#D6C7A8"></path>
<path d="M-64 -64H64M-64 -56H64M-64 -48H64M-64 -40H64M-64 -32H64M-64 -24H64M-48 -80H48M-36 -88H36M-24 -96H24" stroke="#C2B190" stroke-width="1"></path>
<path d="M-30 -16 V-74 L0 -96 L30 -74 V-16 Z" fill="#F2B66A"></path>
<path d="M0 -96 V-16 M-30 -46 H30 M-30 -74 H30" stroke="#7A5A3A" stroke-width="2.2"></path>
<path d="M-82 -67 L0 -122 L82 -67" stroke="#2E2218" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"></path>
<rect x="-56" y="-62" width="16" height="22" fill="#F2B66A"></rect><rect x="40" y="-62" width="16" height="22" fill="#F2B66A"></rect>
<rect x="-94" y="-18" width="188" height="5" fill="#5E3F25"></rect>
<path d="M-94 -32 H94 M-94 -32 V-13 M-74 -32 V-13 M-54 -32V-13 M54 -32V-13 M74 -32V-13 M94 -32V-13" stroke="#5E3F25" stroke-width="2"></path>
</g>
<path d="${S.lake}" fill="url(#${p}lakeG)"></path>
<path d="${S.shore}" stroke="#93A684" stroke-width="2" fill="none" opacity=".5"></path>
${R.ripples}
<g transform="translate(340 0)">
<path d="M370 883 L398 906 L414 906 L386 883 Z" fill="#6A4C30"></path>
<path d="M398 906 L414 906 L428 976 L392 976 Z" fill="#8A5A35"></path>
<path d="M399 918 H416 M397 932 H419 M395 946 H422 M394 960 H425" stroke="#6A4C30" stroke-width="1.2"></path>
<path d="M360 972 L462 972 L468 990 L354 990 Z" fill="#8A5A35"></path>
<path d="M358 981 H465" stroke="#6A4C30" stroke-width="1.2"></path>
<path d="M362 990 V1006 M410 990 V1006 M460 990 V1006" stroke="#5E3F25" stroke-width="4"></path>
<path d="M354 1010 H468" stroke="#8A5A35" stroke-width="5" opacity=".22"></path>
</g>
<g transform="translate(484 1078) scale(.6)">
<ellipse cx="0" cy="6" rx="30" ry="5" fill="none" stroke="#C9D2C2" stroke-width="1.2" opacity=".55"></ellipse>
<ellipse cx="0" cy="6" rx="46" ry="8" fill="none" stroke="#C9D2C2" stroke-width="1" opacity=".28"></ellipse>
<path d="M-12 4 Q-14 -6 -10 -12 M10 4 Q14 -4 12 -10 M-2 4 Q0 -8 2 -14" stroke="#E6EEE6" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"></path>
<circle cx="-16" cy="-14" r="1.6" fill="#E6EEE6" opacity=".8"></circle><circle cx="15" cy="-16" r="1.3" fill="#E6EEE6" opacity=".7"></circle><circle cx="4" cy="-22" r="1.2" fill="#E6EEE6" opacity=".7"></circle>
<g transform="translate(4 -34) rotate(-28) scale(1.25)">
<path d="M-22 0 L-32 -9 L-29 0 L-32 9 Z" fill="#4E6A3A"></path>
<path d="M-8 -7 L-4 -15 L4 -14 L9 -7 Z" fill="#4E6A3A"></path>
<path d="M-22 0 C -14 -9, 8 -10, 18 -5 L23 -2 L18 3 C 8 8, -14 8, -22 0 Z" fill="#6E7B48"></path>
<path d="M-18 2 C -8 7, 8 7, 18 3 C 8 4, -8 4, -18 2 Z" fill="#D6C7A8"></path>
<path d="M-19 0 H15" stroke="#3E5A33" stroke-width="1.2" opacity=".7"></path>
<path d="M4 6 L1 11 L8 7 Z" fill="#4E6A3A"></path>
<circle cx="15" cy="-2.5" r="1.4" fill="#1F2A1C"></circle>
<path d="M23 -2 L17 0" stroke="#3A2A1E" stroke-width="1"></path>
</g>
</g>
<g transform="translate(250 1140) scale(1.4)">
<ellipse cx="0" cy="15" rx="58" ry="4" fill="#1C2E26" opacity=".55"></ellipse>
<path d="M-48 -2 L50 -2 L42 12 L-42 12 Z" fill="#7A5A3A"></path>
<path d="M-48 -2 L50 -2 L49 1 L-47 1 Z" fill="#5E3F25"></path>
<rect x="-57" y="-11" width="8" height="11" rx="1.5" fill="#2E2218"></rect>
<path d="M-53 0 V14" stroke="#2E2218" stroke-width="2"></path>
<rect x="22" y="-8" width="11" height="6" fill="#3E6A3F"></rect>
<path d="M-20 -2 L-18 -24 Q-10 -30 -2 -24 L0 -2 Z" fill="#B5653A"></path>
<path d="M-6 -20 L8 -17" stroke="#B5653A" stroke-width="4" stroke-linecap="round"></path>
<circle cx="-10" cy="-33" r="6" fill="#D9B48C"></circle>
<path d="M-18 -36 H-2 L-4 -38 Q-10 -47 -16 -38 Z" fill="#3E6A3F"></path>
<path d="M6 -17 L62 -58" stroke="#2E2218" stroke-width="1.4" stroke-linecap="round"></path>
<path d="M62 -58 Q72 -22 76 10" stroke="#E6DCC6" stroke-width=".8" fill="none"></path>
<circle cx="76" cy="10" r="2.3" fill="#C4562B"></circle>
<ellipse cx="76" cy="12" rx="9" ry="2" fill="none" stroke="#C9D2C2" stroke-width=".8" opacity=".55"></ellipse>
<ellipse cx="76" cy="12" rx="16" ry="3.5" fill="none" stroke="#C9D2C2" stroke-width=".8" opacity=".3"></ellipse>
</g>
${R.scene5}`;
}
