{
const $=i=>document.getElementById(i);
const SH='<ellipse cx="120" cy="214" rx="78" ry="9" fill="#000" opacity=".13"/>';
const P={
cat:{n:'貓',def:'麻糬',say:{hi:'喵～',pet:'呼嚕呼嚕…',food:'喵嗚！',play:'喵！喵！',sleep:'呼…'},
svg:()=>`<svg viewBox="0 0 240 240"><defs><radialGradient id="cf" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#f6c286"/><stop offset=".7" stop-color="#e0924a"/><stop offset="1" stop-color="#b0612a"/></radialGradient><radialGradient id="ce" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#f9de7c"/><stop offset=".7" stop-color="#d99a2b"/><stop offset="1" stop-color="#7d500f"/></radialGradient></defs>${SH}
<g class="sw"><path d="M160 204 C204 206 222 176 206 150" stroke="#d98a45" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M160 204 C204 206 222 176 206 150" stroke="#b0612a" stroke-width="15" fill="none" stroke-dasharray="5 13" opacity=".7"/></g>
<g class="br"><path d="M78 206 C64 170 72 128 98 108 L142 108 C168 128 176 170 162 206 Z" fill="url(#cf)"/><path d="M104 116 C96 150 100 182 120 202 C140 182 144 150 136 116 Z" fill="#f8e6cc"/><path d="M80 150 q10 4 14 -6 M77 170 q12 4 16 -6 M79 189 q10 4 14 -6 M160 150 q-10 4 -14 -6 M163 170 q-12 4 -16 -6 M161 189 q-10 4 -14 -6" stroke="#a85a26" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></g>
<path d="M100 160 C98 185 98 200 100 208 L114 208 C116 190 116 175 114 160Z M126 160 C124 175 124 190 126 208 L140 208 C142 200 142 185 140 160Z" fill="#eaa965"/><ellipse cx="107" cy="208" rx="10" ry="6" fill="#f8e6cc"/><ellipse cx="133" cy="208" rx="10" ry="6" fill="#f8e6cc"/>
<path d="M76 72 L70 22 L114 52 Z M164 72 L170 22 L126 52Z" fill="url(#cf)"/><path d="M81 63 L78 35 L102 52Z M159 63 L162 35 L138 52Z" fill="#efaaa0"/><path d="M82 60 L80 42 M158 60 L160 42" stroke="#fff" stroke-width="1.2" opacity=".8"/>
<path d="M120 40 C160 40 178 66 176 92 C174 118 150 130 120 130 C90 130 66 118 64 92 C62 66 80 40 120 40Z" fill="url(#cf)"/>
<ellipse cx="108" cy="106" rx="16" ry="12" fill="#f8e6cc"/><ellipse cx="132" cy="106" rx="16" ry="12" fill="#f8e6cc"/><ellipse cx="120" cy="116" rx="10" ry="7" fill="#f8e6cc"/>
<path d="M120 46 v16 M108 48 q2 9 4 15 M132 48 q-2 9 -4 15 M68 84 h13 M67 94 h12 M172 84 h-13 M173 94 h-12" stroke="#a85a26" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>
<g class="bl"><path d="M84 86 Q98 70 112 86 Q98 97 84 86Z" fill="url(#ce)" stroke="#3a2410" stroke-width="2"/><ellipse cx="98" cy="85" rx="3" ry="8" fill="#140a04"/><circle cx="102" cy="80" r="2.6" fill="#fff"/><path d="M128 86 Q142 70 156 86 Q142 97 128 86Z" fill="url(#ce)" stroke="#3a2410" stroke-width="2"/><ellipse cx="142" cy="85" rx="3" ry="8" fill="#140a04"/><circle cx="146" cy="80" r="2.6" fill="#fff"/></g>
<path d="M114 99 Q120 96 126 99 L120 106Z" fill="#d9787a"/><path d="M120 106 v5 M120 111 q-6 6 -12 2 M120 111 q6 6 12 2" stroke="#5a3418" stroke-width="2" fill="none" stroke-linecap="round"/>
<g stroke="#fff" stroke-width="1.3" opacity=".9" fill="none"><path d="M96 106 L52 99 M96 110 L50 112 M96 114 L54 124 M144 106 L188 99 M144 110 L190 112 M144 114 L186 124"/></g></svg>`},
dog:{n:'狗',def:'阿福',say:{hi:'汪！',pet:'嗚～（搖尾巴）',food:'汪汪！',play:'汪汪汪！',sleep:'呼嚕…'},
svg:()=>`<svg viewBox="0 0 240 240"><defs><radialGradient id="df" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#eeac66"/><stop offset=".75" stop-color="#cf7f36"/><stop offset="1" stop-color="#96561f"/></radialGradient></defs>${SH}
<g class="sw"><path d="M160 172 C202 172 208 130 182 122 C164 118 160 140 176 142" stroke="#cf7f36" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M178 140 C168 138 168 127 180 128" stroke="#f6e6cc" stroke-width="7" fill="none" stroke-linecap="round"/></g>
<g class="br"><path d="M74 208 C62 170 72 130 100 112 L140 112 C168 130 178 170 166 208Z" fill="url(#df)"/><path d="M100 116 C92 150 98 185 120 205 C142 185 148 150 140 116Z" fill="#f6e6cc"/></g>
<path d="M98 158 C96 184 96 200 98 208 L113 208 C115 190 115 175 113 158Z M127 158 C125 175 125 190 127 208 L142 208 C144 200 144 184 142 158Z" fill="#e3994f"/><ellipse cx="106" cy="208" rx="11" ry="6" fill="#f6e6cc"/><ellipse cx="134" cy="208" rx="11" ry="6" fill="#f6e6cc"/>
<path d="M72 76 L80 20 L116 50Z M168 76 L160 20 L124 50Z" fill="url(#df)"/><path d="M82 64 L86 33 L106 52Z M158 64 L154 33 L134 52Z" fill="#f2d4b8"/>
<path d="M120 40 C158 40 176 64 174 90 C172 116 152 132 120 134 C88 132 68 116 66 90 C64 64 82 40 120 40Z" fill="url(#df)"/>
<path d="M74 94 C84 120 104 134 120 134 C136 134 156 120 166 94 C152 104 140 98 132 92 L120 97 L108 92 C100 98 88 104 74 94Z" fill="#f6e6cc"/><ellipse cx="98" cy="70" rx="6" ry="4" fill="#f6e6cc"/><ellipse cx="142" cy="70" rx="6" ry="4" fill="#f6e6cc"/>
<ellipse cx="120" cy="110" rx="22" ry="16" fill="#fbf2e4"/>
<g class="bl"><path d="M87 85 Q98 75 109 85 Q98 92 87 85Z" fill="#24130a" stroke="#120804" stroke-width="2"/><circle cx="101" cy="82" r="2.2" fill="#fff"/><path d="M131 85 Q142 75 153 85 Q142 92 131 85Z" fill="#24130a" stroke="#120804" stroke-width="2"/><circle cx="145" cy="82" r="2.2" fill="#fff"/></g>
<path d="M110 100 Q120 94 130 100 Q128 108 120 110 Q112 108 110 100Z" fill="#1d120a"/><ellipse cx="116" cy="100" rx="3" ry="1.5" fill="#fff" opacity=".5"/>
<path d="M114 119 q6 12 12 0z" fill="#e2706a"/><path d="M120 110 v6 M120 116 q-8 6 -14 1 M120 116 q8 6 14 1" stroke="#3a2410" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`},
snake:{n:'蛇',def:'小紅',say:{hi:'嘶…',pet:'（慢慢纏上你的手指）',food:'嘶嘶！',play:'（吐舌頭）',sleep:'（盤成一圈）'},
svg:()=>{const seg=d=>`<path d="${d}" stroke="#5e2412" stroke-width="34"/><path d="${d}" stroke="url(#sg)" stroke-width="29"/><path d="${d}" stroke="#5e2412" stroke-width="22" stroke-dasharray="11 23"/><path d="${d}" stroke="#c4402a" stroke-width="17" stroke-dasharray="11 23"/>`;
return `<svg viewBox="0 0 240 240"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8b27a"/><stop offset="1" stop-color="#d8693a"/></linearGradient></defs>${SH}
<g class="br" fill="none" stroke-linecap="round">${seg('M70 198 C28 198 28 158 70 158 L170 158 C212 158 212 198 170 198 L110 198')}${seg('M92 160 C60 160 60 126 92 126 L148 126 C180 126 180 160 148 160')}${seg('M118 150 C94 124 100 88 128 74')}</g>
<g class="tg"><path d="M176 72 L196 72 L203 67 M196 72 L203 77" stroke="#d6283a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
<path d="M118 70 C124 54 152 48 168 56 C182 62 182 76 167 81 C150 87 128 85 120 80Z" fill="url(#sg)" stroke="#5e2412" stroke-width="3"/><path d="M132 60 q9 -5 18 0 M128 76 q8 3 16 0" stroke="#b5361f" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="156" cy="64" r="5.5" fill="#c9561e" stroke="#3a1206" stroke-width="1.5"/><ellipse cx="156" cy="64" rx="1.5" ry="4.5" fill="#120604"/><circle cx="157.6" cy="62" r="1.3" fill="#fff"/><circle cx="173" cy="66" r="1.3" fill="#3a1206"/><path d="M148 77 Q162 77 175 71" stroke="#5e2412" stroke-width="1.5" fill="none"/></svg>`}},
bird:{n:'鸚鵡',def:'嘰嘰',say:{hi:'啾啾！',pet:'嘰～',food:'好吃！好吃！',play:'哈囉！哈囉！',sleep:'啾…'},
svg:()=>`<svg viewBox="0 0 240 240"><defs><radialGradient id="pg" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#d2d2cc"/><stop offset="1" stop-color="#7a7a74"/></radialGradient><radialGradient id="py" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fff4a8"/><stop offset="1" stop-color="#eecb40"/></radialGradient></defs>
<path class="sw" d="M118 172 L100 238 L122 238 L134 172Z" fill="#62625d"/>
<rect x="24" y="196" width="192" height="12" rx="6" fill="#8a5a2e"/><rect x="24" y="196" width="192" height="4" rx="2" fill="#a8743f"/>
<g class="br"><path d="M92 110 C80 140 88 180 112 196 C132 200 150 186 154 160 C158 130 146 106 124 98Z" fill="url(#pg)"/><path d="M100 130 C96 160 104 185 120 194 C130 180 132 150 124 128Z" fill="#bdbdb6" opacity=".8"/><path d="M134 112 C164 124 168 170 146 194 C138 170 130 140 134 112Z" fill="#6c6c66"/><path d="M140 124 C152 136 154 152 148 164 C142 152 138 138 140 124Z" fill="#f4f4f0"/></g>
<path d="M110 194 q-4 8 -10 7 M114 196 q0 8 -3 10 M128 194 q4 8 10 7 M124 196 q0 8 3 10" stroke="#c99a8a" stroke-width="4" fill="none" stroke-linecap="round"/>
<g class="sw"><path d="M110 60 C104 32 112 16 124 10 C118 30 120 46 122 60 M118 60 C120 38 132 24 146 22 C134 36 128 50 126 62" fill="none" stroke="#eecb40" stroke-width="7" stroke-linecap="round"/></g>
<circle cx="118" cy="86" r="32" fill="url(#py)"/><circle cx="104" cy="99" r="10" fill="#f08a3c"/>
<path d="M92 86 C82 86 79 96 84 104 C89 101 93 99 97 96Z" fill="#a89a92"/><path d="M84 104 C88 100 92 98 96 97" stroke="#7a6d66" stroke-width="1.5" fill="none"/>
<g class="bl"><circle cx="114" cy="81" r="6" fill="#161616"/><circle cx="116" cy="79" r="2" fill="#fff"/></g></svg>`},
ham:{n:'倉鼠',def:'湯圓',say:{hi:'吱！',pet:'吱吱～',food:'（塞滿兩頰）',play:'吱吱吱！',sleep:'（縮成一球）'},
svg:()=>`<svg viewBox="0 0 240 240"><defs><radialGradient id="hg" cx=".4" cy=".28" r=".85"><stop offset="0" stop-color="#f4c68c"/><stop offset=".8" stop-color="#df9a4e"/><stop offset="1" stop-color="#b0702c"/></radialGradient></defs>${SH}
<ellipse cx="82" cy="78" rx="16" ry="14" fill="#cf8a44"/><ellipse cx="82" cy="80" rx="10" ry="8" fill="#efb2a6"/><ellipse cx="158" cy="78" rx="16" ry="14" fill="#cf8a44"/><ellipse cx="158" cy="80" rx="10" ry="8" fill="#efb2a6"/>
<g class="br"><path d="M120 70 C176 70 196 120 190 160 C186 196 156 212 120 212 C84 212 54 196 50 160 C44 120 64 70 120 70Z" fill="url(#hg)"/><path d="M70 152 C70 132 90 122 120 122 C150 122 170 132 170 152 C170 190 150 208 120 208 C90 208 70 190 70 152Z" fill="#fbf3e6"/></g>
<ellipse class="ck" cx="84" cy="128" rx="24" ry="20" fill="#fbf3e6"/><ellipse class="ck" cx="156" cy="128" rx="24" ry="20" fill="#fbf3e6"/>
<ellipse cx="106" cy="162" rx="7" ry="5" fill="#efb2a6"/><ellipse cx="134" cy="162" rx="7" ry="5" fill="#efb2a6"/><ellipse cx="94" cy="210" rx="13" ry="5" fill="#efb2a6"/><ellipse cx="146" cy="210" rx="13" ry="5" fill="#efb2a6"/>
<g class="bl"><circle cx="98" cy="108" r="8" fill="#140c06"/><circle cx="101" cy="105" r="2.7" fill="#fff"/><circle cx="142" cy="108" r="8" fill="#140c06"/><circle cx="145" cy="105" r="2.7" fill="#fff"/></g>
<path d="M115 123 L125 123 L120 129Z" fill="#e48c8c"/><path d="M120 129 v4 M120 133 q-4 4 -8 1 M120 133 q4 4 8 1" stroke="#8a5a3a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<g stroke="#9a8270" stroke-width="1" opacity=".8"><path d="M108 128 L76 122 M108 131 L78 134 M132 128 L164 122 M132 131 L162 134"/></g></svg>`}
};
const S={a:'cat',names:{},love:0,st:{},custom:[],breed:{}};
const BR={
cat:[{n:'橘虎斑'},
{n:'英國短毛',map:{'#f6c286':'#b3bdca','#e0924a':'#7f8a99','#b0612a':'#56606d','#d98a45':'#7f8a99','#a85a26':'#7f8a99','#eaa965':'#8f9aa8','#f8e6cc':'#a9b3c0','#f9de7c':'#f6c26a','#d99a2b':'#d07a1e','#7d500f':'#7a3e0a'}},
{n:'暹羅',map:{'#f6c286':'#fbf1e2','#e0924a':'#ead6b6','#b0612a':'#c2a47a','#d98a45':'#5a4030','#a85a26':'#ead6b6','#eaa965':'#6b4c38','#f8e6cc':'#8a6a52','#f9de7c':'#cfeaff','#d99a2b':'#4a90d9','#7d500f':'#1d4f8a'},swap:[['<ellipse cx="108" cy="106"','<ellipse cx="120" cy="104" rx="30" ry="22" fill="#5a4030" opacity=".85"/><ellipse cx="108" cy="106"']]},
{n:'黑貓',map:{'#f6c286':'#4c4752','#e0924a':'#29262e','#b0612a':'#141216','#d98a45':'#29262e','#a85a26':'#29262e','#eaa965':'#29262e','#f8e6cc':'#29262e','#f9de7c':'#eef58a','#d99a2b':'#b9c63a','#7d500f':'#5e6a12','#5a3418':'#0d0c0e'}}],
dog:[{n:'柴犬'},
{n:'黃金獵犬',map:{'#eeac66':'#f5d593','#cf7f36':'#dcab5c','#96561f':'#a8782e','#f6e6cc':'#edcf92','#fbf2e4':'#f3dca6','#e3994f':'#e2b467'},swap:[[/<path d="M72 76 L80 20[^>]*\/><path d="M82 64[^>]*\/>/,''],['<g class="bl">','<path d="M78 54 C54 58 48 98 58 122 C70 130 84 112 86 78Z M162 54 C186 58 192 98 182 122 C170 130 156 112 154 78Z" fill="#c8963f"/><g class="bl">']]},
{n:'哈士奇',map:{'#eeac66':'#a7b0ba','#cf7f36':'#6f7882','#96561f':'#3f454e','#f6e6cc':'#f5f7f9','#fbf2e4':'#ffffff','#e3994f':'#eef1f4','#f2d4b8':'#e8d8d8','#24130a':'#6fb6ea'}}],
snake:[{n:'玉米蛇'},
{n:'球蟒',map:{'#f8b27a':'#d2ae72','#d8693a':'#8a6a3a','#5e2412':'#2a1c10','#c4402a':'#3e2a18','#b5361f':'#3e2a18','#c9561e':'#4a3420'}},
{n:'綠樹蟒',map:{'#f8b27a':'#8ae070','#d8693a':'#3c9a38','#5e2412':'#1e4a1c','#c4402a':'#eaf7d8','#b5361f':'#eaf7d8','#c9561e':'#d9c24a'}}],
bird:[{n:'玄鳳鸚鵡'},
{n:'虎皮鸚鵡',map:{'#d2d2cc':'#aee472','#7a7a74':'#4c9a2a','#fff4a8':'#fff7a8','#eecb40':'#f3df50','#f08a3c':'#3a4fb0','#62625d':'#2a5a8a','#6c6c66':'#5a6a2a','#f4f4f0':'#f3df50','#bdbdb6':'#8fd05a','#a89a92':'#e8c090'},swap:[[/<g class="sw"><path d="M110 60[\s\S]*?<\/g>/,'']]},
{n:'太陽鸚鵡',map:{'#d2d2cc':'#ffc04a','#7a7a74':'#e8701a','#fff4a8':'#ffe466','#eecb40':'#ff9a2a','#f08a3c':'#ff6a2a','#62625d':'#2f8a5a','#6c6c66':'#3aa36a','#f4f4f0':'#2a6fb0','#bdbdb6':'#ffcf5a','#a89a92':'#2a2a2a','#7a6d66':'#111111'},swap:[[/<g class="sw"><path d="M110 60[\s\S]*?<\/g>/,'']]}],
ham:[{n:'黃金鼠'},
{n:'三線鼠',map:{'#f4c68c':'#d3d0cc','#df9a4e':'#a09b96','#b0702c':'#6a6560','#cf8a44':'#8a8580'},swap:[['<ellipse class="ck"','<path d="M120 74 L120 100" stroke="#3a3632" stroke-width="7" stroke-linecap="round"/><ellipse class="ck"']]},
{n:'布丁鼠',map:{'#f4c68c':'#fff0b8','#df9a4e':'#f3d47a','#b0702c':'#d2aa48','#cf8a44':'#e6c26a','#fbf3e6':'#fffaf0'}}]
};
const PX='https://videos.pexels.com/video-files/';
const DEF={
cat:[{idle:'34793142/14751262_1080_1920_60fps.mp4',pet:'39368762/16759169_1920_1080_60fps.mp4',sleep:'14458880/uhd_30fps.mp4'},
{idle:'40067145/17102801_1440_2560_30fps.mp4',pet:'35536554/15054871_1440_2560_30fps.mp4',play:'37633531/15951567_1440_2560_30fps.mp4',sleep:'35380028/14990479_1080_1920_60fps.mp4'},
{idle:'29319783/12639737_2560_1440_60fps.mp4',pet:'14326398/14326398-uhd_1440_2560_60fps.mp4',sleep:'31600793/13465328_2560_1440_60fps.mp4'},
{idle:'38519169/16358405_2730_1440_25fps.mp4',pet:'6864369/6864369-uhd_2732_1440_25fps.mp4',play:'6864596/6864596-uhd_1440_2732_25fps.mp4',sleep:'32084318/13676597_2560_1440_60fps.mp4'}],
dog:[{idle:'29243903/12619086_1080_1920_30fps.mp4',pet:'5998009/5998009-uhd_2732_1440_25fps.mp4',sleep:'20378106/20378106-uhd_2560_1440_30fps.mp4'},
{idle:'29477854/12689083_1080_1920_30fps.mp4',pet:'7516651/7516651-hd_1920_1080_30fps.mp4',play:'39995023/17065907_1440_2560_30fps.mp4',sleep:'7516713/7516713-hd_1920_1080_30fps.mp4'},
{idle:'29781558/12797009_1440_2560_50fps.mp4',pet:'3873995/3873995-uhd_2560_1440_30fps.mp4',play:'6054940/6054940-uhd_2560_1440_24fps.mp4',sleep:'39086742/16632529_2560_1440_30fps.mp4'}],
snake:[{idle:'40775251/17416163_1080_1920_30fps.mp4'},
{idle:'40608773/17347734_1920_1080_30fps.mp4',pet:'8989179/8989179-uhd_2732_1144_24fps.mp4'},
{idle:'4408526/4408526-uhd_2560_1440_30fps.mp4'}],
bird:[{idle:'35585207/15079073_1080_1920_60fps.mp4',pet:'35302231/14956854_1440_2560_30fps.mp4'},
{idle:'35328583/14968710_1440_2560_30fps.mp4',pet:'41430058/17763707_1440_2560_30fps.mp4',food:'32206332/13735931_1440_1440_30fps.mp4'},
{idle:'15575459/15575459-hd_1920_1080_30fps.mp4'}],
ham:[{idle:'33308094/14185886_1080_1920_30fps.mp4',pet:'6962176/6962176-hd_1080_1920_30fps.mp4',food:'991770/991770-hd_1920_1080_25fps.mp4',sleep:'38773782/16475028_1080_1920_30fps.mp4'},
{idle:'8434018/8434018-uhd_2732_1440_25fps.mp4'},
{}]
};
let REAL=true;
function defOf(k){if(!REAL)return null;const d=DEF[S.a]?.[S.breed[S.a]|0];return d&&d[k]?{u:PX+d[k],v:true,def:true}:null}
function setPet(h){const p=$('pet');p.innerHTML=h;const v=p.querySelector('video');if(v)v.addEventListener('error',()=>{if(p.contains(v))p.innerHTML=svgOf(S.a)},{once:true})}
function svgOf(a){let x=P[a].svg();const b=BR[a]?.[S.breed[a]|0];if(!b)return x;
if(b.map){const re=new RegExp(Object.keys(b.map).join('|'),'gi');x=x.replace(re,c=>b.map[c.toLowerCase()]??c)}
(b.swap||[]).forEach(([f,t])=>{x=x.replace(f,t)});return x}
function breeds(){const L=BR[S.a];$('brd').innerHTML=L?L.map((b,i)=>`<button data-b="${i}" aria-pressed="${(S.breed[S.a]|0)===i}">${b.n}</button>`).join(''):''}
const RATE={cat:{h:.7,b:.8,s:.5},dog:{h:.8,b:1,s:.5},snake:{h:.15,b:.3,s:.35},bird:{h:.6,b:1.2,s:.5},ham:{h:.9,b:.7,s:.6}};
const MEDIA={};
let FAST=false;const SPEED=()=>FAST?1:1/240;
const LS='xiaowo-v1';
function save(){try{localStorage.setItem(LS,JSON.stringify({a:S.a,names:S.names,st:S.st,custom:S.custom,breed:S.breed,fast:FAST,real:REAL,t:Date.now()}))}catch(e){}}
function idb(){return new Promise((res,rej)=>{try{const r=indexedDB.open('xiaowo',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
async function mset(k,v){try{const d=await idb();const t=d.transaction('m','readwrite');v?t.objectStore('m').put(v,k):t.objectStore('m').delete(k)}catch(e){}}
const SLOTS=[['idle','待機','一直循環播放'],['pet','摸摸','摸牠時播一次'],['food','餵食','餵牠時播一次'],['play','陪玩','陪玩時播一次'],['sleep','睡覺','哄睡時播一次'],['snd','叫聲','打招呼和通知時播放，放音檔或影片']];
const mk=b=>({u:URL.createObjectURL(b),v:(b.type||'').startsWith('video'),au:(b.type||'').startsWith('audio')});
async function mget(d,k){return new Promise(r=>{try{const q=d.transaction('m').objectStore('m').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}})}
async function mload(){try{const d=await idb();for(const k of Object.keys(P)){const m=MEDIA[k]||(MEDIA[k]={});const old=await mget(d,k);if(old){m.idle=mk(old);mset(k+':idle',old);mset(k,null)}
for(const [sl] of SLOTS){const b=await mget(d,k+':'+sl);if(b)m[sl]=mk(b)}}draw()}catch(e){}}
const PH=()=>`<svg viewBox="0 0 240 240" class="ph"><rect x="30" y="30" width="180" height="180" rx="28" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8" opacity=".5"/><path d="M105 92 L148 118 L105 144Z" fill="currentColor" opacity=".5"/><text x="120" y="186" text-anchor="middle" font-size="17" font-family="sans-serif" fill="currentColor" opacity=".75">點這裡放影片</text></svg>`;
function addCustom(c){P[c.id]={n:c.n,def:c.n,custom:1,base:c.base,say:c.base==='none'?{hi:'……',pet:'♥',food:'♥',play:'♥',sleep:'zZ'}:P[c.base].say,svg:PH};RATE[c.id]=RATE[c.base]||RATE.cat}
const fresh=()=>({h:20,b:20,s:15,m:85});
const cur=()=>S.st[S.a]||(S.st[S.a]=fresh());
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
let ac;
const A=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.state==='suspended'&&ac.resume()}catch(e){}return ac};
const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.001,t+a+d)};
const noise=(c,len)=>{const b=c.createBuffer(1,c.sampleRate*len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;return s};
function tone(type,f,t,dur,v,glide){const c=ac,o=c.createOscillator(),g=c.createGain(),bp=c.createBiquadFilter();o.type=type;bp.type='bandpass';bp.Q.value=1.2;
o.frequency.setValueAtTime(f[0],t);f.slice(1).forEach((x,i)=>o.frequency.linearRampToValueAtTime(x,t+dur*(i+1)/(f.length-1)));
bp.frequency.setValueAtTime(f[0]*2,t);bp.frequency.linearRampToValueAtTime(Math.max(...f)*2.2,t+dur/2);
o.connect(bp).connect(g).connect(c.destination);env(g,t,.04,dur,v);o.start(t);o.stop(t+dur+.1)}
const SND={
meow(t){tone('sawtooth',[480,820,900,560],t,.7,.35)},
purr(t){const c=ac,o=c.createOscillator(),lfo=c.createOscillator(),lg=c.createGain(),g=c.createGain(),f=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=70;lfo.frequency.value=24;lg.gain.value=.25;f.type='lowpass';f.frequency.value=400;lfo.connect(lg).connect(g.gain);o.connect(f).connect(g).connect(c.destination);g.gain.setValueAtTime(.25,t);g.gain.linearRampToValueAtTime(0,t+1.6);o.start(t);lfo.start(t);o.stop(t+1.7);lfo.stop(t+1.7)},
bark(t){[0,.22].forEach(d=>{tone('square',[320,420,200],t+d,.14,.3);const n=noise(ac,.15),g=ac.createGain(),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=900;n.connect(f).connect(g).connect(ac.destination);env(g,t+d,.01,.12,.35);n.start(t+d)})},
whine(t){tone('sine',[700,1100,800],t,.9,.25)},
hiss(t,len=1){const n=noise(ac,len+.1),g=ac.createGain(),f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=3500;n.connect(f).connect(g).connect(ac.destination);env(g,t,.15,len,.35);n.start(t)},
chirp(t,k=3){for(let i=0;i<k;i++)tone('sine',[2200,3600],t+i*.13,.08,.25)},
squeak(t,k=2){for(let i=0;i<k;i++)tone('triangle',[2800,3400,2900],t+i*.16,.1,.25)},
snore(t){const n=noise(ac,1.3),g=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=500;n.connect(f).connect(g).connect(ac.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.6);g.gain.linearRampToValueAtTime(0,t+1.2);n.start(t)}
};
const MAP={
cat:{hi:'meow',pet:'purr',food:'meow',play:'meow',sleep:'purr'},
dog:{hi:'bark',pet:'whine',food:'bark',play:'bark',sleep:'snore'},
snake:{hi:'hiss',pet:'hiss',food:'hiss',play:'hiss',sleep:'hiss'},
bird:{hi:'chirp',pet:'chirp',food:'chirp',play:'chirp',sleep:'chirp'},
ham:{hi:'squeak',pet:'squeak',food:'squeak',play:'squeak',sleep:'squeak'}
};
let snd;
function sound(kind){const m=MEDIA[S.a]?.snd;if(m&&(kind==='hi'||!MAP[P[S.a].base||S.a])){try{snd&&snd.pause();snd=new Audio(m.u);snd.play().catch(()=>{})}catch(e){}return}
const mp=MAP[P[S.a].custom?P[S.a].base:S.a];if(!mp||!A())return;const t=ac.currentTime+.02,s=mp[kind];
if(s==='hiss')SND.hiss(t,kind==='sleep'?.5:kind==='pet'?.6:1);
else if(s==='chirp')SND.chirp(t,kind==='play'?6:kind==='sleep'?1:3);
else if(s==='squeak')SND.squeak(t,kind==='play'?4:kind==='sleep'?1:2);
else SND[s](t);
if(s==='meow'&&kind==='play')SND.meow(t+.5)}
const ACT=[['pet','摸摸','<path d="M7 12V5a2 2 0 0 1 4 0v6M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v7a7 7 0 0 1-14 0v-2a2 2 0 0 1 4 0"/>'],['food','餵食','<path d="M4 12h16a8 8 0 0 1-16 0zM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>'],['play','陪玩','<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a12 12 0 0 1 0 16"/>'],['sleep','哄睡','<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>']];
$('acts').innerHTML=ACT.map(([k,l,p])=>`<button data-k="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>${l}</button>`).join('');
function tabs(){$('tabs').innerHTML=Object.entries(P).map(([k,v])=>`<button data-a="${k}" aria-pressed="${k===S.a}">${esc(v.custom?(S.names[k]||v.n):v.n)}</button>`).join('')+'<button class="add" data-add="1" aria-label="新增動物">＋ 新增</button>'}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nm=()=>S.names[S.a]||P[S.a].def;
const MOODS=['剛睡醒','在發呆','想你了','心情很好','在窗邊曬太陽'];
function vis(m,loop){return m.v?`<video src="${m.u}" autoplay ${loop?'loop muted':''} playsinline></video>`:`<img src="${m.u}" alt="">`}
function art(){const m=MEDIA[S.a]?.idle||defOf('idle');if(!m)return svgOf(S.a);return `<div class="real">${vis(m,1)}</div>`}
let clipT;
function clip(k){const m=(MEDIA[S.a]?.[k])||(MEDIA[S.a]?.idle?null:defOf(k));if(!m||m.au)return false;const a0=S.a;
const back=()=>{clearTimeout(clipT);if(S.a===a0)setPet(art())};
setPet(`<div class="real">${vis(m,0)}</div>`);
const v=$('pet').querySelector('video');clearTimeout(clipT);
if(v){if(m.def)v.muted=true;v.onended=back;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});clipT=setTimeout(back,m.def?7000:60000)}else clipT=setTimeout(back,3000);
return !!m.v&&!m.def}
function draw(){tabs();breeds();setPet(art());$('nm').textContent=nm();$('stage').classList.remove('zz');stats();moodText()}
const STL=[['h','飢餓'],['b','無聊'],['s','睏意'],['m','心情']];
$('stats').innerHTML=STL.map(([k,l])=>`<div class="st"><em style="font-style:normal">${l}</em><i><b id="b${k}"></b></i><span id="sv${k}"></span></div>`).join('');
function stats(){const c=cur();STL.forEach(([k])=>{const v=Math.round(c[k]),b=$('b'+k);b.style.width=v+'%';b.className=k==='m'?'md':v>70?'hi':'';$('sv'+k).textContent=v})}
function need(){const c=cur();const n=[['s',c.s],['h',c.h],['b',c.b]].sort((x,y)=>y[1]-x[1])[0];return n[1]>70?n[0]:null}
function moodText(){if($('stage').classList.contains('zz'))return;const c=cur(),n=need();$('md').textContent=n==='h'?'肚子餓了，在等你':n==='b'?'有點無聊，想跟你玩':n==='s'?'好睏，想睡了':c.m>80?'心情很好':MOODS[Math.floor(Date.now()/30000)%MOODS.length]}
let st;
function say(txt){const s=$('say');s.textContent=txt;s.classList.add('on');clearTimeout(st);st=setTimeout(()=>s.classList.remove('on'),1600)}
function heart(x,y){const h=document.createElement('div');h.className='heart';h.textContent='♥';h.style.left=x+'px';h.style.top=y+'px';$('stage').appendChild(h);setTimeout(()=>h.remove(),1200)}
function anim(c){const s=$('pet').firstElementChild;if(!s)return;s.classList.remove('wig','hop');void s.offsetWidth;s.classList.add(c)}
function act(k,x,y){const stg=$('stage'),r=stg.getBoundingClientRect();stg.classList.toggle('zz',k==='sleep');
const c=cur();
if(k==='food'&&c.h<12){say('吃不下了～');anim('wig');return}
if(k==='sleep'&&c.s<12){stg.classList.remove('zz');say('還不睏，想玩');anim('wig');return}
if(k==='food'){c.h=cl(c.h-40,0,100);c.m+=6}
if(k==='play'){c.b=cl(c.b-40,0,100);c.s=cl(c.s+8,0,100);c.h=cl(c.h+6,0,100);c.m+=8}
if(k==='pet'){c.b=cl(c.b-10,0,100);c.m+=5}
if(k==='sleep'){c.s=cl(c.s-60,0,100);c.m+=4;clearTimeout(window._zz);window._zz=setTimeout(()=>{stg.classList.remove('zz');moodText()},6000)}
c.m=cl(c.m,40,100);stats();
say(P[S.a].say[k]);if(!clip(k))sound(k);S.love++;
const hx=x??r.width/2,hy=y??r.height/2;for(let i=0;i<(k==='sleep'?1:3);i++)setTimeout(()=>heart(hx+(Math.random()*60-30),hy-20),i*150);
anim(k==='play'?'hop':'wig');
const sv=$('pet').firstElementChild;if(S.a==='ham'&&k==='food'&&sv){sv.classList.add('puff');setTimeout(()=>sv.classList.remove('puff'),4000)}
$('md').textContent={pet:'很舒服',food:'吃飽了',play:'玩得好開心',sleep:'睡得好香'}[k];snap()}
$('brd').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;S.breed[S.a]=+b.dataset.b;draw();A();say(P[S.a].say.hi);sound('hi');save();snap()};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.add){$('npn').value='';$('np').classList.add('on');setTimeout(()=>$('npn').focus(),300);return}S.a=b.dataset.a;draw();A();say(P[S.a].say.hi);sound('hi');snap()};
$('acts').onclick=e=>{const b=e.target.closest('button');b&&act(b.dataset.k)};
let last=0;
$('stage').addEventListener('pointermove',e=>{if(e.buttons!==1&&e.pointerType==='mouse')return;const now=Date.now();if(now-last<900)return;last=now;const r=$('stage').getBoundingClientRect();act('pet',e.clientX-r.left,e.clientY-r.top)});
$('stage').addEventListener('pointerdown',e=>{const r=$('stage').getBoundingClientRect();heart(e.clientX-r.left,e.clientY-r.top)});
$('nm').onclick=()=>{const b=$('nm'),i=document.createElement('input');i.value=nm();i.maxLength=8;i.id='nmi';i.setAttribute('aria-label','名字');i.style.cssText='font:900 22px "Noto Sans TC",sans-serif;width:9em;border:0;border-bottom:2px solid currentColor;background:transparent;color:inherit';b.replaceWith(i);i.focus();i.select();
const done=()=>{S.names[S.a]=i.value.trim()||P[S.a].def;i.replaceWith(b);b.textContent=nm();tabs();save();snap()};i.onblur=done;i.onkeydown=e=>e.key==='Enter'&&i.blur()};
$('hb').onclick=()=>$('sheet').classList.add('on');
$('hc').onclick=()=>$('sheet').classList.remove('on');
function decay(sec){for(const a in P){const c=S.st[a]||(S.st[a]=fresh()),r=RATE[a],asleep=a===S.a&&$('stage').classList.contains('zz'),f=sec*SPEED();
c.h=cl(c.h+r.h*f,0,100);c.b=cl(c.b+(asleep?0:r.b*f),0,100);c.s=cl(c.s+(asleep?-3*sec:r.s*f),0,100);
const tgt=cl(100-.5*Math.max(c.h,c.b,c.s)-.2*(c.h+c.b+c.s)/3,40,100);c.m=cl(c.m+(tgt-c.m)*Math.min(1,.05*sec),40,100)}}
let tPrev=Date.now();
setInterval(()=>{const now=Date.now(),sec=Math.min((now-tPrev)/1000,600);tPrev=now;decay(sec);stats();moodText();snap();save();autoCheck()},1000);
function clock(){const d=new Date(),t=d.toTimeString().slice(0,5);$('t1').textContent=t;$('t2').textContent=t;$('dt').textContent=`${d.getMonth()+1}月${d.getDate()}日 星期${'日一二三四五六'[d.getDay()]}`}
clock();setInterval(clock,10000);
function push(n){const p=P[S.a],m=MEDIA[S.a]?.idle,k=n==='h'?'food':n==='b'?'play':'hi';$('nico').innerHTML=m&&!m.v?`<img src="${m.u}" alt="">`:svgOf(S.a);$('ntxt').textContent=p.say[k];$('lock').classList.add('on');const nf=$('ntf');nf.style.animation='none';void nf.offsetWidth;nf.style.animation='';A();sound(k)}
$('sim').onclick=()=>push(need());
$('ntf').onclick=()=>{$('lock').classList.remove('on');say(P[S.a].say.hi);anim('hop')};
let iv=null;
let lastPush=0;
function sysNotify(n){const p=P[S.a],k=n==='h'?'food':n==='b'?'play':'hi',title=nm(),o={body:p.say[k],tag:'xiaowo',icon:'icon.svg'};
try{if(navigator.serviceWorker?.controller)navigator.serviceWorker.ready.then(r=>r.showNotification(title,o));else new Notification(title,o)}catch(e){}}
function autoCheck(){if(!iv)return;const n=need();if(!n||Date.now()-lastPush<(FAST?25000:3600000))return;
if(document.hidden){if(window.Notification&&Notification.permission==='granted'){lastPush=Date.now();sysNotify(n)}}
else if(!$('lock').classList.contains('on')){lastPush=Date.now();push(n)}}
$('auto').onclick=()=>{iv=!iv;if(iv)A();$('auto').textContent=iv?'自動推播：開（牠有需要時）':'自動推播：關'};
let slotNow='idle',delArm=false;
function slots(){const m=MEDIA[S.a]||{};$('vt').textContent=nm()+' 的影片區';
$('slots').innerHTML=SLOTS.map(([k,l,h])=>{const x=m[k];const th=!x?'空的':x.au?'音檔':x.v?`<video src="${x.u}" muted preload="metadata" playsinline></video>`:`<img src="${x.u}" alt="">`;
return `<div class="slot"><div class="th">${th}</div><div><b>${l}</b><small>${h}</small></div><div class="sb"><button data-up="${k}">${x?'更換':'上傳'}</button>${x?`<button data-del="${k}" aria-label="移除${l}">移除</button>`:''}</div></div>`}).join('');
$('cdel').innerHTML=P[S.a].custom?`<button class="dang" id="cdx">${delArm?'再按一次確認刪除，影片也會一起刪掉':'刪除這位夥伴'}</button>`:''}
function openVid(){delArm=false;slots();$('vid').classList.add('on')}
$('vb').onclick=openVid;$('vo').onclick=()=>{$('set').classList.remove('on');openVid()};$('vc').onclick=()=>{$('vid').classList.remove('on');draw()};
$('stage').addEventListener('click',e=>{if(e.target.closest('.ph'))openVid()});
$('slots').onclick=e=>{const u=e.target.closest('[data-up]'),d=e.target.closest('[data-del]');
if(u){slotNow=u.dataset.up;$('vf').accept=slotNow==='snd'?'audio/*,video/*':'video/*,image/*';$('vf').click()}
if(d){const k=d.dataset.del,m=MEDIA[S.a];if(m?.[k]){URL.revokeObjectURL(m[k].u);delete m[k];mset(S.a+':'+k,null);slots();draw()}}};
$('vf').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=MEDIA[S.a]||(MEDIA[S.a]={});if(m[slotNow])URL.revokeObjectURL(m[slotNow].u);
m[slotNow]=mk(f);if(slotNow==='snd')m.snd.au=true;mset(S.a+':'+slotNow,f);slots();if(slotNow!=='snd')setPet(art())};
$('cdel').onclick=e=>{if(!e.target.closest('#cdx'))return;if(!delArm){delArm=true;slots();return}
const id=S.a;S.custom=S.custom.filter(c=>c.id!==id);for(const [k] of SLOTS){if(MEDIA[id]?.[k])URL.revokeObjectURL(MEDIA[id][k].u);mset(id+':'+k,null)}
delete MEDIA[id];delete P[id];delete S.st[id];delete S.names[id];S.a='cat';$('vid').classList.remove('on');draw();save();snap()};
$('npc').onclick=()=>$('np').classList.remove('on');
$('npo').onclick=()=>{const n=$('npn').value.trim()||'新夥伴',c={id:'c'+Date.now().toString(36),n,base:$('npb').value};S.custom.push(c);addCustom(c);S.a=c.id;
$('np').classList.remove('on');draw();save();snap();setTimeout(openVid,320)};
$('npn').onkeydown=e=>e.key==='Enter'&&$('npo').click();
$('gb').onclick=()=>$('set').classList.add('on');$('sc').onclick=()=>$('set').classList.remove('on');
$('sim').addEventListener('click',()=>$('set').classList.remove('on'));
const fastT=()=>$('fast').textContent=FAST?'加速展示：開（約兩三分鐘會餓）':'加速展示：關（按真實時間）';
const realT=()=>$('real').textContent=REAL?'真實影片：開（用比較多流量）':'真實影片：關（用插畫）';
$('real').onclick=()=>{REAL=!REAL;realT();draw();save()};
$('fast').onclick=()=>{FAST=!FAST;fastT();save()};
const permT=()=>{const p=window.Notification?.permission;$('perm').textContent=!window.Notification?'這個瀏覽器不支援系統通知':p==='granted'?'系統通知：已開啟':p==='denied'?'系統通知被封鎖了，請到手機設定打開':'開啟系統通知'};
$('perm').onclick=async()=>{try{await Notification.requestPermission()}catch(e){}permT()};
function snap(){window.claude?.hot?.snapshot?.(()=>({a:S.a,names:S.names,love:S.love,st:S.st,custom:S.custom,breed:S.breed}))}
function start(d){if(!d||!d.a){try{const L=JSON.parse(localStorage.getItem(LS)||'null');if(L){d=L;if(typeof L.fast==='boolean')FAST=L.fast;if(typeof L.real==='boolean')REAL=L.real;if(L.t){S.st=L.st||{};decay(Math.min((Date.now()-L.t)/1000,86400*3))}}}catch(e){}}
if(Array.isArray(d?.custom)){S.custom=d.custom.filter(c=>c&&c.id&&P[c.base]||c?.base==='none');S.custom.forEach(addCustom)}
if(d?.breed)S.breed=d.breed;
if(d&&P[d.a])S.a=d.a;if(d?.names)S.names=d.names;S.love=d?.love|0;if(d?.st)S.st=d.st;fastT();realT();permT();draw();mload();
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
