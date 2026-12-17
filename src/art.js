(function (I) {
  'use strict';
  const drawings = {
    arrow:'<path d="M4 12h15m-7-7 7 7-7 7"/>',
    back:'<path d="M20 12H5m7-7-7 7 7 7"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    replay:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
    plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
    rotate:'<path d="M20 10a8 8 0 1 0-1 7m1-13v6h-6"/>',
    swap:'<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
    book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
    table:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    bulb:'<path d="M9 17c0-3-4-4-4-9a7 7 0 1 1 14 0c0 5-4 6-4 9zM10 21h4"/>',
    cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
    layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    path:'<circle cx="5" cy="18" r="3"/><circle cx="19" cy="6" r="3"/><path d="M8 18h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
    star:'<path fill="#ffca38" stroke="#e8990c" stroke-width="1.5" d="M10.4 3.1Q12 .1 13.6 3l2.1 4.2 4.7.8q3.5.5 1 3l-3.3 3.5.7 4.6q.5 3.5-2.5 1.9L12 18.8 7.7 21q-3 1.6-2.5-1.9l.7-4.6L2.6 11q-2.5-2.5 1-3l4.7-.8z"/><path stroke="#fff5b6" stroke-width="1.8" d="m10 9 2-4"/>'
  };
  const icon = (name, size=22) => `<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.35">${drawings[name]}</svg>`;
  const logo = `<svg aria-hidden="true" width="54" height="54" viewBox="0 0 62 62">
    <g transform="rotate(-8 31 31)"><path fill="#288965" d="M29 21Q9 20 11 5q18-1 20 13Q33 1 51 4q-1 16-18 17v6h-4"/><path fill="#ffb32b" d="M5 40C5 24 13 17 31 17S57 24 57 40Q57 58 31 58T5 40"/><path fill="#ffce44" d="M6 38Q6 17 31 17T56 38Q55 53 31 53T6 38"/><path stroke="#263e39" stroke-linecap="round" stroke-width="4.6" d="M21 33v3m20-3v3"/><path d="M27 39q4 6 8 0" fill="none" stroke="#263e39" stroke-linecap="round" stroke-width="3"/><path stroke="#ff8870" stroke-linecap="round" stroke-width="4" d="M14 40h4m26 0h4"/></g></svg>`;
  function fruit(gold=false) {
    return `<path fill="#784027" d="M23 15q3-9-1-12l4-2q4 6 0 14"/><path d="M24 11Q10 13 10 2q11-1 14 9" fill="#3b9a50"/>
      <path fill="${gold?'#efa01a':'#d94b3e'}" d="M24 13C4 3-3 27 10 42Q16 49 24 45Q33 49 39 41C51 26 43 4 24 13"/>
      <path fill="${gold?'#ffca32':'#ff6853'}" d="M24 13C7 4 1 22 8 35Q12 43 24 41Q37 43 41 32C46 17 39 6 24 13"/>
      <path d="M12 24q0-4 5-6" stroke="#fff" stroke-opacity=".72" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  }
  const apple = gold => `<svg class="apple" aria-hidden="true" viewBox="0 0 48 48">${fruit(gold)}</svg>`;
  const cloud = (x,y,s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M6 35C-7 34 2 17 15 20 15 6 34 2 40 11 56-12 83 3 82 19 102 15 110 34 97 35Z" fill="#fffffa" opacity=".95"/>`;
  const grass = (x,y,s=1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-14-19-1-7Q6-29 5-6 18-18 9 0Z" fill="#61ae59"/>`;
  function flower(x,y,s=1,c='#fffdf3') {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 1V18" stroke="#528f45" stroke-width="2.8"/><path fill="#68a548" d="M0 15q-12-1-11-8Q0 7 0 15q2-9 11-8Q10 14 0 15"/>${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cy="-5" rx="4.1" ry="5.8" fill="${c}"/>`).join('')}<circle r="4" fill="#ffb12e"/></g>`;
  }
  const fox = `<g transform="translate(355 151) rotate(5)">
    <path fill="#ef7028" d="M21 16Q81-17 108 1t39-31Q169 85 42 80Z"/>
    <path fill="#fff4d5" d="M107 0q26 5 40-30 9 43-11 67l-5-15-13 2 3-13-14 0Z"/>
    <ellipse rx="61" ry="48" cy="42" fill="#ea6724"/><ellipse rx="35" ry="42" cy="45" fill="#fff1c9"/>
    <path fill="#138874" d="M-52 14q47 33 99-4l-5 21-37 26-50-28z"/>
    <path fill="#0ca58b" d="M24 35q19-19 50 2-16 19-50-2 34 10 30 33-21-1-30-33"/>
    <path fill="#fa8735" d="M-65-43Q-82-129-61-121q36 12 53 46Q11-79 25-72 74-134 80-109q9 34-8 79l10 13-9 1 7 9Q66 30-3 32q-67 0-78-36l9-4-12-6 15-11Z"/>
    <path fill="#b84c30" d="M-52-54Q-67-102-57-103q27 13 34 40ZM40-62Q65-97 69-94q5 17-8 50Z"/>
    <path fill="#ffbb86" d="M-52-54Q-61-78-55-91l24 30ZM46-59l20-25-4 38Z"/>
    <path fill="#fff4d9" d="M-77-17Q-26-31-4 1 33-30 76-18l-6 5 9 6Q58 30-4 32-66 30-81-4l9-3Z"/>
    <g fill="#412e29"><ellipse cx="-36" cy="-20" rx="6.2" ry="8.2"/><ellipse cx="31" cy="-20" rx="6.2" ry="8.2"/><path d="M-14-5Q-14-12-3-11T7-5Q-3 9-14-5"/></g>
    <path d="M-16 4q8 10 13-3 5 13 14 3" fill="none" stroke="#412e29" stroke-linecap="round" stroke-width="3"/>
    <path d="M-34-23h.2m67 0h.2" stroke="white" stroke-linecap="round" stroke-width="4"/>
    <path d="M-52-5h9m81 0h9" stroke="#ffad8c" stroke-linecap="round" stroke-width="8"/>
    <path d="M-13-61q8 10 13 1l7 4" stroke="#ffd080" fill="none" stroke-linecap="round" stroke-width="4"/>
    <ellipse cx="45" cy="69" rx="27" ry="17" fill="#bd542b"/>
    <g transform="translate(-54 46) rotate(-36)"><rect x="-15" y="-25" width="30" height="50" rx="15" fill="#fa8735"/><rect x="-15" y="-29" width="30" height="27" rx="14" fill="#773e2c"/></g>
    </g>`;
  function orchard() {
    return `<defs><linearGradient id="mint" x2="0" y2="1"><stop stop-color="#91e0d4"/><stop offset="1" stop-color="#eeffd6"/></linearGradient></defs>
      <path fill="url(#mint)" d="M0 0h520v260H0z"/>
      <circle cx="242" cy="59" r="36" fill="#fff097"/>
      ${cloud(-24,45,1.08)}${cloud(172,76,.8)}${cloud(418,24,1.2)}
      <path d="M0 159Q60 82 150 129T304 130Q448 68 520 119V260H0" fill="#85ce85"/>
      <path d="M0 149Q103 125 233 178T520 131V260H0" fill="#6dbb78"/>
      <path d="M0 193Q166 141 328 176T520 171V260H0" fill="#b2df6a"/>
      <path d="M0 227Q118 191 290 227T520 198V260H0" fill="#98d160"/>
      <ellipse cx="338" cy="232" rx="126" ry="13" fill="#77bb55"/>
      ${fox}
      <g transform="translate(47 74) rotate(-7 70 47)"><rect x="58" y="40" width="20" height="95" rx="4" fill="#ae6834"/>
       <rect y="6" width="147" height="75" rx="11" fill="#a95c2e"/><rect width="147" height="74" rx="11" fill="#ffbf69"/>
       <rect x="5" y="5" width="137" height="63" rx="8" fill="#ffd488"/>
       <path d="M10 14h40m55 45h30M9 56h13m94-43h17" stroke="#f1b35e" stroke-width="3" stroke-linecap="round"/>
       <g fill="#aa612e"><circle cx="12" cy="37" r="3"/><circle cx="135" cy="37" r="3"/></g>
       <text x="73.5" y="54" text-anchor="middle" font-size="48" font-weight="1000" fill="#864226" font-family="Arial Rounded MT Bold,Arial,sans-serif">3+2</text></g>
      <ellipse cx="184" cy="237" rx="94" ry="12" fill="#77bb55"/>
      <path d="M118 191q65-83 130 0" stroke="#a65b29" fill="none" stroke-width="10"/>
      ${[[139,140,1],[182,136,1],[119,162,0],[161,161,0],[204,159,0]].map(([x,y,g])=>`<g transform="translate(${x} ${y}) scale(1.05)">${fruit(g)}</g>`).join('')}
      <path d="M111 192h148l-12 40q-6 13-126 3Z" fill="#cd762e"/><path d="M119 207h130l-4 14-121 2Zm7 20h116l-4 8q-54 6-108 0Z" fill="#ed973d"/>
      <rect x="105" y="186" width="157" height="20" rx="8" fill="#ac5526"/><rect x="105" y="184" width="157" height="17" rx="7" fill="#ffc262"/>
      <path d="M145 204l3 30m75-30-4 30" stroke="#b5612d" stroke-width="7"/>
      ${grass(35,198)}${grass(474,222,.8)}${flower(53,216,1.15)}${flower(79,230,.7)}${flower(491,229,.91,'#fff097')}${grass(293,242,.72)}
      <path d="M0 0h95Q84 26 59 21 43 47 24 34q-5 25-24 22M520 0h-66q0 30 33 25 0 23 33 20" fill="#4baf6d"/>
      <path d="M0 0h48q-8 23-33 17Q8 33 0 30M520 0h-42q16 18 42 21" fill="#82cf62"/>
      <path d="M146 30q-21 0-27-18 24-2 27 18m6 13q5-16 18-16-5 17-18 16" fill="#6ab952"/>`;
  }
  const palettes = [
    ['#ffdb63','#ffb62c','#eb8a25'],['#a5efe3','#41cfbc','#159f9b'],
    ['#ffad90','#ff7d68','#df5347'],['#ade0ff','#65b6f9','#377ede']];
  // Common orthographic projection for the cover and the 3D activities.
  function cube(x,y,w,p=0,stroke='#fff',sw=1.6) {
    const [top,left,right]=palettes[p];
    const h=w*.51, v=w*1.09;
    return `<g transform="translate(${x} ${y})" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round">
      <path fill="${left}" d="M-${w} 0L0 ${h}v${v}L-${w} ${v}Z"/>
      <path fill="${right}" d="M${w} 0L0 ${h}v${v}L${w} ${v}Z"/>
      <path fill="${top}" d="M0 -${h}L${w} 0 0 ${h} -${w} 0Z"/></g>`;
  }
  function pine(x,y,s) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 4h8V-30h-8z" fill="#3c7f91"/><path fill="#4297a8" d="M0-83 18-44h-6l12 20h-8L31-4q-31 7-62 0l15-20h-8l12-20h-6z"/><path fill="#7dc8ce" d="M0-83 18-44h-6l12 20h-8L31-4 0-9Z"/><path fill="#f6fffa" d="M0-83 12-57 1-62-11-56Z"/></g>`;
  }
  const penguin=`<g transform="translate(161 148) rotate(-8)">
    <path d="M-54-22q-18-5-48-36c-29-23-22 47 50 70M52-17q51 20 41 58-18 7-47-21" fill="#233d60"/>
    <ellipse cx="-35" cy="71" rx="33" ry="13" fill="#f59d31"/><ellipse cx="35" cy="71" rx="33" ry="13" fill="#f59d31"/>
    <path d="M-68-22Q-74-103-6-105 62-109 68-40l6 63Q76 77 0 76T-72 16Z" fill="#27486c"/>
    <path d="M-52-19Q-58-77-27-77-6-77 0-63 33-94 50-60L55 4Q71 67 0 68T-54 4Z" fill="#fffdf1"/>
    <ellipse cy="34" rx="32" ry="21" fill="#ffefd8"/>
    <g fill="#232f41"><ellipse cx="-23" cy="-46" rx="6.5" ry="8.5"/><ellipse cx="25" cy="-46" rx="6.5" ry="8.5"/></g>
    <path d="M-22-49h.2m48 0h.2" stroke="white" stroke-linecap="round" stroke-width="4"/>
    <path d="M-40-32h9m61 0h9" stroke="#ffa897" stroke-linecap="round" stroke-width="9"/>
    <path d="M-14-34Q0-51 16-34 2-14-14-34" fill="#f48b27"/><path d="M-14-34Q0-51 16-34Z" fill="#ffbc33"/>
    <path d="M-69-21q57 26 135 5l4 20q-55 29-141-3z" fill="#ed563e"/><path d="M-67-20q68 28 132 4" fill="none" stroke="#ff8760" stroke-width="9" stroke-linecap="round"/>
    <path d="M-31 2q-18 55-67 38l9-23q18 10 35-23Z" fill="#ff7046"/>
    <path d="M-77 21l-7 22m16-19-4 18" stroke="#ffd56a" stroke-width="6"/>
    <path d="M-64-78q17-71 90-41 21 10 31 43-51-21-121-2" fill="#ffaf26"/>
    <path d="M-9-119Q-37-116-42-82m36-35q-6 22-3 29m9-28q19 16 20 29" stroke="#ef9223" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M-64-79q57-23 119 2" stroke="#ffcf43" stroke-width="19" stroke-linecap="round" fill="none"/>
    <circle cx="-8" cy="-127" r="16" fill="#fff4cf"/></g>`;
  function mountain() {
    return `<defs><linearGradient id="blue" x2="0" y2="1"><stop stop-color="#86ceff"/><stop offset="1" stop-color="#edfaff"/></linearGradient></defs>
      <path fill="url(#blue)" d="M0 0h520v260H0z"/>
      ${cloud(-26,20,1.12)}${cloud(210,49,.82)}${cloud(436,14,1)}
      <path fill="#8cc5ed" d="M0 123 72 67 199 187 285 109 368 165 455 62 520 121V230H0Z"/>
      <path fill="#f8ffff" d="M34 97 72 67 106 99 74 90 64 97 56 90ZM409 116l46-54 50 45-27-5-9 11-22-19-18 20-6-9Z"/>
      <path d="M0 153Q102 103 244 151T520 125V252H0" fill="#aad9f1"/>
      ${pine(38,185,1.03)}${pine(4,190,.69)}${pine(224,175,.78)}${pine(475,178,1.08)}${pine(508,182,.74)}
      <path d="M0 182Q90 152 204 174T520 150V260H0" fill="#e6f8ff"/>
      <path d="M0 219Q130 196 247 216T520 179V260H0" fill="#c3eafb"/>
      <ellipse cx="163" cy="225" rx="97" ry="14" fill="#98cfed"/>
      ${penguin}
      <ellipse cx="349" cy="220" rx="125" ry="22" fill="#97cde6"/>
      ${cube(345,135,42,2)}${cube(303,156.42,42,0)}${cube(387,156.42,42,3)}${cube(345,177.84,42,1)}${cube(345,89.22,42,0)}${cube(387,110.64,42,2)}
      <path d="M247 37Q264 8 287 22T312 46C303 64 279 44 307 30Q334 16 362 31" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 8"/>
      <path d="M349 35 436 12 403 64 384 44 371 52 373 40Z" fill="#fffef2"/><path d="M436 12 374 40 371 52 384 44Z" fill="#4098d5"/><path d="M436 12 384 44 403 64Z" fill="#deeffc"/>
      <path d="M28 219h29m-6 12h19m381-22h34m-53 21h17" stroke="white" stroke-width="6" stroke-linecap="round"/>
      ${[[73,65],[262,104],[465,185],[38,47]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0-11Q1-1 9 0 1 1 0 11-1 1-9 0-1-1 0-11" fill="white"/>`).join('')}`;
  }
  function cover(id) {
    return `<svg class="cover" aria-hidden="true" width="520" height="254" viewBox="0 0 520 254" preserveAspectRatio="xMidYMid slice">${id==='number'?orchard():mountain()}</svg>`;
  }
  function landscape(){
    return `<svg width="1440" height="270" viewBox="0 0 1440 270" preserveAspectRatio="none">
      <path fill="#e4efc6" d="M0 16Q105 23 290 144T843 206Q1128 190 1230 108T1440 19V270H0"/>
      <path fill="#cee8af" d="M0 87Q160 61 385 187T925 221Q1307 84 1440 115V270H0"/>
      <path fill="#b8dc9a" d="M0 153Q310 130 621 242T1440 174V270H0"/>
      ${flower(64,128,1.3)}${flower(103,155,.85,'#ffda6a')}${flower(199,202,1.05)}${grass(134,208,1.35)}${grass(36,220,1.5)}${grass(278,233)}
      ${flower(1306,210,1.2,'#ffdf6a')}${flower(1361,175,1.46)}${flower(1398,153,.84)}${grass(1410,229,1.2)}${grass(1208,247)}
    </svg>`;
  }
  // A separate foreground keeps the characters in proportion on wide and narrow screens.
  function panorama(id,celebrating){
    const green=id==='number';
    const sky=green?['#afe9d7','#f2fae4','#a3d991','#76c18a','#b3df79']:['#a2d9ff','#eff9ff','#9dcbea','#c6e3f8','#f4fcff'];
    const foxFriend=`<g transform="translate(154 106) scale(-.74 .74) translate(-355 -151)">${fox}</g>`;
    const snowFriend=`<g transform="translate(134 110) scale(-.7 .7) translate(-161 -148)">${penguin}</g>`;
    const meadow=`<path fill="#55b67b" d="M0 40q39-8 64 18 37-4 46 26 41-2 42 33 59-10 91 43H0Z"/>
      <path fill="#86ce72" d="M0 75q35-14 52 19 46-2 54 35 36-19 67 31H0Z"/>
      <path d="M0 130q30-28 66 2 52-5 88 28H0Z" fill="#b1dc66"/>`;
    const kite=`<g transform="translate(102 26) rotate(15)">
      <path d="M30 55Q18 77 45 90t-4 27" stroke="#b77f42" stroke-width="2" fill="none"/>
      <path d="M30 0L59 25 30 62 0 25Z" fill="#ff804c"/>
      <path d="M30 0V25H0ZM30 25V62L59 25Z" fill="#ffd443"/>
      <path d="M30 0V62M0 25H59" stroke="#fff5ce" stroke-width="2"/>
      <path d="M18 68 39 78V66L18 79Z" fill="#ec6951"/></g>`;
    const plane=`<path d="M2 68Q61 0 85 34Q108 72 72 63T94 34L143 39" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 9"/>
      <g transform="translate(-212 22)"><path d="M349 35 436 12 403 64 384 44 371 52 373 40Z" fill="#fffef2"/><path d="M436 12 374 40 371 52 384 44Z" fill="#458aca"/><path d="M436 12 384 44 403 64Z" fill="#d9eefd"/></g>`;
    const header=`<svg class="sky" viewBox="0 0 1200 160" preserveAspectRatio="none">
      <defs><linearGradient id="sky"><stop stop-color="${sky[0]}"/><stop offset=".3" stop-color="${sky[1]}"/><stop offset=".7" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[0]}"/></linearGradient></defs>
      <path fill="url(#sky)" d="M0 0H1200V160H0z"/>
      <circle cx="205" cy="69" r="37" fill="#fff3a8"/>
      ${cloud(167,73,.97)}${cloud(32,22,.86)}${cloud(912,24,.7)}${cloud(1093,20,1.2)}
      <path d="M0 91 Q182 54 346 139T783 159 Q961 130 1038 96T1200 78V160H0Z" fill="${sky[2]}"/>
      <path d="M0 130Q205 80 380 162H800Q1025 98 1200 104V160H0Z" fill="${sky[3]}"/>
      <path d="M0 127Q70 138 186 127T438 160H756Q900 150 993 124T1200 119V160H0Z" fill="${sky[4]}"/></svg>`;
    return `<div class="panorama" aria-hidden="true">${header}
      <svg class="visit-left" viewBox="0 0 275 160" preserveAspectRatio="xMinYMax meet">
      ${green?meadow:pine(14,142,1.32)+pine(58,145,.91)}
      <g class="friend ${celebrating?'happy':''}">${green?foxFriend:snowFriend}</g>
      ${green?flower(46,138,1.2)+flower(73,136,.76,'#fff08b')+grass(230,155):'<path d="M0 148Q100 155 181 150T275 160H0Z" fill="#f8ffff"/>'}</svg>
      <svg class="visit-right" viewBox="0 0 275 160" preserveAspectRatio="xMaxYMax meet">
      ${green?`<g transform="translate(275 0) scale(-1 1)">${meadow}</g>
        <path d="M0 160q113-39 185-20t90-6v26Z" fill="#a3d967"/>${kite}
        ${flower(179,131,1.4)}${flower(200,140,.83,'#ffd373')}${flower(239,117,.92)}${grass(69,146)}
        <path d="M275 0h-88q12 26 39 24 9 27 49 21Z" fill="#43aa71"/><path d="M275 0h-59q7 17 26 12 4 12 33 16Z" fill="#87d26c"/>`:
        `<path d="M41 143 127 70 190 116 253 39 275 65V160H41Z" fill="#92c3e5"/><path d="m92 100 35-30 43 32-26-8-9 10-11-12ZM215 86l38-47 22 26v12l-18-10-15 14-11-5Z" fill="#f9ffff"/>
         ${plane}${pine(201,148,.83)}${pine(254,152,1.18)}${pine(166,152,.59)}
         <path d="M0 160q78-34 142-20t133-5v25Z" fill="#f8ffff"/>`}
      </svg></div>`;
  }
  I.art={icon,logo,apple,cube,cover,landscape,panorama};
})(Island);
