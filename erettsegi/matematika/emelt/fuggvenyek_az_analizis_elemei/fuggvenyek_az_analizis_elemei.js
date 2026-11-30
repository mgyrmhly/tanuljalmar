const TOPIC_PROBLEMS = {

analizis_elemei: [
//Ide jönnek az analízis elemei feladatok:
{
id: "2019-maj-emelt-05",
year: 2019,
season: "május",
part: "II",
problemNumber: 5,
title: "2019. május – II. rész, 5. feladat",
points: 16,

subtopics: ["analizis_elemei", "kerulet_terulet_felszin_terfogat", "kombinatorika"],
image: null,

statementHtml: `
<p>Egy $33 \\times 18\\text{ cm}$-es kartonlapból (kivágással, hajtogatással) téglatest alakú dobozt készítenek. A doboz (sötétre színezett) kiterített hálóját és méreteit az ábra szerint választják meg.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 380 230" width="380" height="230" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Kiterített háló szürke részei -->
<g fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.5">
<!-- Bal alsó c x a -->
<rect x="50" y="130" width="30" height="60" />
<!-- b oszlop 3 lapja -->
<rect x="80" y="40" width="85" height="60" />
<rect x="80" y="100" width="85" height="30" />
<rect x="80" y="130" width="85" height="60" />
<!-- Jobb oldali két lap a c sávban -->
<rect x="165" y="100" width="60" height="30" />
<rect x="225" y="100" width="85" height="30" />
</g>
<!-- Kartonlap kerete -->
<rect x="50" y="40" width="260" height="150" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Segédvonalak -->
<g stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2">
<line x1="50" y1="22" x2="50" y2="40" />
<line x1="310" y1="22" x2="310" y2="40" />
<line x1="310" y1="40" x2="335" y2="40" />
<line x1="310" y1="190" x2="335" y2="190" />
<line x1="32" y1="40" x2="50" y2="40" />
<line x1="32" y1="100" x2="80" y2="100" />
<line x1="32" y1="130" x2="50" y2="130" />
<line x1="32" y1="190" x2="50" y2="190" />
<line x1="50" y1="190" x2="50" y2="210" />
<line x1="80" y1="190" x2="80" y2="210" />
<line x1="165" y1="190" x2="165" y2="210" />
<line x1="225" y1="130" x2="225" y2="210" />
<line x1="310" y1="190" x2="310" y2="210" />
</g>
<!-- Méretvonalak -->
<g stroke="currentColor" stroke-width="1">
<line x1="50" y1="26" x2="310" y2="26" />
<line x1="330" y1="40" x2="330" y2="190" />
<line x1="37" y1="40" x2="37" y2="190" />
<line x1="50" y1="205" x2="310" y2="205" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14" text-anchor="middle" dominant-baseline="central">
<text x="180" y="16">33</text>
<text x="348" y="115">18</text>
<text x="23" y="70" font-style="italic">a</text>
<text x="23" y="115" font-style="italic">c</text>
<text x="23" y="160" font-style="italic">a</text>
<text x="65" y="218" font-style="italic">c</text>
<text x="122" y="218" font-style="italic">b</text>
<text x="195" y="218" font-style="italic">a</text>
<text x="267" y="218" font-style="italic">b</text>
</g>
</svg>
</div>
<ol type="a">
<li>Határozza meg a doboz térfogatát, ha $a = 7\\text{ cm}$! <em>(3 pont)</em></li>
<li>Hogyan kell megválasztani az $a, b, c$ élek hosszát ahhoz, hogy a doboz térfogata maximális legyen? <em>(9 pont)</em></li>
</ol>
<p>Egy téglatest bármely három csúcsa egy háromszöget határoz meg.</p>
<ol type="a" start="3">
<li>A téglatest csúcsai által meghatározott háromszögek között hány olyan van, amelynek a síkja nem esik egybe a téglatest egyik lapjának síkjával sem? <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az ábráról leolvasható összefüggések (centiméterben): $2a + c = 18$ és $a + 2b + c = 33$.</p>
<p>Ha $a = 7$, akkor $c = 18 - 2 \\cdot 7 = 4\\text{ cm}$, valamint $2b = 33 - 7 - 4 = 22 \\implies b = 11\\text{ cm}$.</p>
<p>A doboz térfogata tehát:</p>
$$V = a \\cdot b \\cdot c = 7 \\cdot 11 \\cdot 4 = \\mathbf{308\\text{ cm}^3}$$

<p><strong>b)</strong> Fejezzük ki $c$-t és $b$-t az $a$ él hosszával ($0 < a < 9$):</p>
$$c = 18 - 2a \\quad \\text{és} \\quad b = \\frac{33 - a - (18 - 2a)}{2} = \\frac{a + 15}{2} = 0{,}5a + 7{,}5$$
<p>A térfogatfüggvény a $]0; 9[$ nyílt intervallumon:</p>
$$V(a) = a(0{,}5a + 7{,}5)(18 - 2a) = a(a + 15)(9 - a) = -a^3 - 6a^2 + 135a$$
<p>Deriváljuk a térfogatfüggvényt:</p>
$$V'(a) = -3a^2 - 12a + 135 = -3(a^2 + 4a - 45)$$
<p>A $V'(a) = 0$ egyenlet gyökei: $(a - 5)(a + 9) = 0$, ahonnan $a_1 = 5 \\in ]0; 9[$ és $a_2 = -9 \\notin ]0; 9[$.</p>
<p>Mivel $V''(a) = -6a - 12$, így $V''(5) = -42 < 0$ (azaz $V'$ pozitívból negatívba vált $a = 5$-nél), a térfogatfüggvénynek $a = 5$ helyen abszolút maximuma van az értelmezési tartományon.</p>
<p>A maximális térfogathoz ($V = 400\\text{ cm}^3$) tartozó élhosszak: $\\mathbf{a = 5\\text{ cm}, \\; b = 10\\text{ cm}, \\; c = 8\\text{ cm}}$.</p>

<p><strong>c)</strong> A téglatest $8$ csúcsából három csúcsot összesen $\\binom{8}{3} = 56$-féleképpen választhatunk ki (mivel nincs három egy egyenesre eső csúcs, mindegyik hármas egy háromszöget határoz meg).</p>
<p>Egy háromszög síkja pontosan akkor esik egybe a téglatest valamelyik lapjának síkjával, ha mindhárom csúcsa azon a lapon van. A téglatest mind a $6$ lapján $\\binom{4}{3} = 4$ ilyen háromszög található, ami összesen $6 \\cdot 4 = 24$ nem megfelelő háromszöget jelent.</p>
<p>A feltételnek megfelelő háromszögek száma tehát $56 - 24 = \\mathbf{32}$.</p>
`
},
{
id: "2021-okt-emelt-07",
year: 2021,
season: "október",
part: "II",
problemNumber: 7,
title: "2021. október – II. rész, 7. feladat",
points: 16,

subtopics: ["analizis_elemei", "vektorok_es_koordinatageometria", "egyvaltozos_valos_fuggvenyek_es_transzformaciok"],
image: null,

statementHtml: `
<p>A statisztikai értékelések során szükség van az adatokat és összefüggéseket szemléltető pontok és egyenesek kölcsönös helyzetének jellemzésére. Egy ilyen jellemző lehet a pontnak egy megadott egyenestől mért <em>függőleges távolsága</em>.</p>
<p>Az ábrán látható $P_1, P_2, P_3, P_4$ pontok esetén a függőleges távolságok rendre a $d_1, d_2, d_3, d_4$ szakaszok hosszával egyenlők. (A távolságokat megadó szakaszok párhuzamosak az $y$ tengellyel.)</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 340 310" width="340" height="310" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Rácsvonalak -->
<g stroke="currentColor" stroke-width="0.6" opacity="0.2">
<line x1="75" y1="20" x2="75" y2="280" />
<line x1="110" y1="20" x2="110" y2="280" />
<line x1="145" y1="20" x2="145" y2="280" />
<line x1="180" y1="20" x2="180" y2="280" />
<line x1="215" y1="20" x2="215" y2="280" />
<line x1="250" y1="20" x2="250" y2="280" />
<line x1="285" y1="20" x2="285" y2="280" />
<line x1="25" y1="240" x2="320" y2="240" />
<line x1="25" y1="210" x2="320" y2="210" />
<line x1="25" y1="180" x2="320" y2="180" />
<line x1="25" y1="150" x2="320" y2="150" />
<line x1="25" y1="120" x2="320" y2="120" />
<line x1="25" y1="90" x2="320" y2="90" />
<line x1="25" y1="60" x2="320" y2="60" />
<line x1="25" y1="30" x2="320" y2="30" />
</g>
<!-- Tengelyek (x=0 -> 40, y=0 -> 270; 1 egység x = 35px, 1 egység y = 30px) -->
<g stroke="currentColor" stroke-width="2">
<line x1="20" y1="270" x2="325" y2="270" />
<polygon points="325,270 316,266 316,274" fill="currentColor" />
<line x1="40" y1="285" x2="40" y2="15" />
<polygon points="40,15 36,24 44,24" fill="currentColor" />
</g>
<!-- Tengely feliratok -->
<g fill="currentColor" font-family="Arial, sans-serif" font-size="11" text-anchor="middle">
<text x="31" y="283">0</text>
<text x="75" y="284">1</text>
<text x="110" y="284">2</text>
<text x="145" y="284">3</text>
<text x="180" y="284">4</text>
<text x="215" y="284">5</text>
<text x="250" y="284">6</text>
<text x="285" y="284">7</text>
<text x="320" y="288" font-size="14" font-style="italic">x</text>
<text x="30" y="244">1</text>
<text x="30" y="214">2</text>
<text x="30" y="184">3</text>
<text x="30" y="154">4</text>
<text x="30" y="124">5</text>
<text x="30" y="94">6</text>
<text x="30" y="64">7</text>
<text x="30" y="34">8</text>
<text x="25" y="22" font-size="14" font-style="italic">y</text>
</g>
<!-- Egyenes: y = 0.5x + 3 (x=-0.5 -> y=2.75 (22.5, 187.5); x=8 -> y=7 (320, 60)) -->
<line x1="15" y1="191" x2="320" y2="60" stroke="currentColor" stroke-width="2" />
<!-- Szaggatott távolságok -->
<!-- P1(1.3, 6.8) -> (85.5, 66), egyenesen y=3.65 -> (85.5, 160.5) -->
<!-- P2(3.25, 2.25) -> (153.75, 202.5), egyenesen y=4.625 -> (153.75, 131.25) -->
<!-- P3(5.65, 3.85) -> (237.75, 154.5), egyenesen y=5.825 -> (237.75, 95.25) -->
<!-- P4(6.4, 7.6) -> (264, 42), egyenesen y=6.2 -> (264, 84) -->
<g stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3">
<line x1="85.5" y1="66" x2="85.5" y2="160.5" />
<line x1="153.75" y1="202.5" x2="153.75" y2="131.25" />
<line x1="237.75" y1="154.5" x2="237.75" y2="95.25" />
<line x1="264" y1="42" x2="264" y2="84" />
</g>
<!-- Keresztek az egyenesen -->
<g stroke="currentColor" stroke-width="1.5">
<line x1="82" y1="157" x2="89" y2="164" /><line x1="82" y1="164" x2="89" y2="157" />
<line x1="150" y1="128" x2="157" y2="135" /><line x1="150" y1="135" x2="157" y2="128" />
<line x1="234" y1="92" x2="241" y2="99" /><line x1="234" y1="99" x2="241" y2="92" />
<line x1="260.5" y1="80.5" x2="267.5" y2="87.5" /><line x1="260.5" y1="87.5" x2="267.5" y2="80.5" />
</g>
<!-- Pontok -->
<g fill="currentColor">
<circle cx="85.5" cy="66" r="3.5" />
<circle cx="153.75" cy="202.5" r="3.5" />
<circle cx="237.75" cy="154.5" r="3.5" />
<circle cx="264" cy="42" r="3.5" />
</g>
<!-- Pont- és távolságfeliratok -->
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" font-style="italic">
<text x="76" y="54">P₁</text>
<text x="92" y="116">d₁</text>
<text x="145" y="220">P₂</text>
<text x="160" y="172">d₂</text>
<text x="228" y="172">P₃</text>
<text x="244" y="128">d₃</text>
<text x="255" y="32">P₄</text>
<text x="270" y="66">d₄</text>
</g>
</svg>
</div>
<ol type="a">
<li>Határozza meg az $R(4; 2)$ és az $S(4; 5)$ pontok függőleges távolságát az $y = \\frac{1}{3}x + \\frac{5}{3}$ egyenestől! <em>(3 pont)</em></li>
</ol>
<p>Ha a derékszögű koordináta-rendszerben az adatokat pontokkal jelenítjük meg, és különböző egyeneseket veszünk fel, akkor mindegyik egyeneshez kiszámítható a pontok függőleges távolságainak négyzetösszege (az ábrán látható példában $d_1^2 + d_2^2 + d_3^2 + d_4^2$). Tekintsük azt az egyenest a pontokra <em>legjobban illeszkedő</em> egyenesnek, amelyre ez a négyzetösszeg a lehető legkisebb.</p>
<p>Adott három pont a koordináta-rendszerben: $A(1; 3)$, $B(3; 5)$ és $C(4; 4)$.</p>
<ol type="a" start="2">
<li>Adja meg az $m$ értékét úgy, hogy az $y = mx$ egyenletű (origón átmenő) egyenes a megadott módszer szerint a legjobban illeszkedjen az $A$, $B$ és $C$ pontokra! ($m \\in \\mathbb{R}$) <em>(6 pont)</em></li>
</ol>
<p>Az $y = \\frac{1}{3}(-2x^2 + 11x)$ egyenletű $g$ görbe áthalad a megadott $A$ és $B$ pontokon, a $h$ egyenes pedig az origón és a $C$ ponton.</p>
<ol type="a" start="3">
<li>Mekkora a $g$ és $h$ által közbezárt korlátos alakzat területe? <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az $y = \\frac{1}{3}x + \\frac{5}{3}$ egyenes $x = 4$ abszcisszájú pontjának ordinátája:</p>
$$y = \\frac{1}{3} \\cdot 4 + \\frac{5}{3} = \\frac{9}{3} = 3$$
<p>Így az $R(4; 2)$ pont függőleges távolsága az egyenestől $|3 - 2| = \\mathbf{1}$, az $S(4; 5)$ pont függőleges távolsága pedig $|5 - 3| = \\mathbf{2}$.</p>

<p><strong>b)</strong> Az $A(1; 3)$, $B(3; 5)$ és $C(4; 4)$ pontok függőleges távolsága az $y = mx$ egyenestől rendre $|m - 3|$, $|3m - 5|$ és $|4m - 4|$. A távolságok négyzetösszege:</p>
$$S(m) = (m - 3)^2 + (3m - 5)^2 + (4m - 4)^2 = (m^2 - 6m + 9) + (9m^2 - 30m + 25) + (16m^2 - 32m + 16) = 26m^2 - 68m + 50$$
<p>Mivel $S(m)$ felfelé nyitott parabola ($a = 26 > 0$), minimumát a tengelypontjában veszi fel (vagy deriválással: $S'(m) = 52m - 68 = 0$):</p>
$$m = -\\frac{-68}{2 \\cdot 26} = \\frac{68}{52} = \\mathbf{\\frac{17}{13}}$$

<p><strong>c)</strong> Az origón és a $C(4; 4)$ ponton átmenő $h$ egyenes egyenlete: $y = x$.</p>
<p>A $g$ parabola és a $h$ egyenes metszéspontjainak abszcisszái:</p>
$$\\frac{1}{3}(-2x^2 + 11x) = x \\implies -2x^2 + 11x = 3x \\implies 2x^2 - 8x = 0 \\implies 2x(x - 4) = 0$$
<p>A két metszéspont abszcisszája $x_1 = 0$ és $x_2 = 4$. A $[0; 4]$ intervallumon a parabola az egyenes fölött halad (például $x = 1$ esetén $g(1) = 3 > 1 = h(1)$), így a közbezárt alakzat területe:</p>
$$T = \\int_{0}^{4} \\left(\\frac{1}{3}(-2x^2 + 11x) - x\\right) dx = \\int_{0}^{4} \\left(-\\frac{2}{3}x^2 + \\frac{8}{3}x\\right) dx = \\left[-\\frac{2}{9}x^3 + \\frac{4}{3}x^2\\right]_{0}^{4} = -\\frac{2}{9} \\cdot 64 + \\frac{4}{3} \\cdot 16 = \\frac{-128 + 192}{9} = \\mathbf{\\frac{64}{9}}$$
`
},
{
id: "2019-okt-emelt-04",
year: 2019,
season: "október",
part: "I",
problemNumber: 4,
title: "2019. október – I. rész, 4. feladat",
points: 13,

subtopics: ["analizis_elemei", "vektorok_es_koordinatageometria"],
image: null,

statementHtml: `
<ol type="a">
<li>Az ábrán a harmadfokú $f$ függvény grafikonjának egy részlete látható. A függvény értelmezési tartományában megjelöltünk öt helyet.<br>
Mindegyik esetben döntse el, hogy az adott helyen az $f$ első, illetve második deriváltjának előjele pozitív ($P$) vagy negatív ($N$)! Válaszát írja a megadott táblázat megfelelő cellájába! (Tudjuk, hogy $f'(x_4) = 0$.) <em>(4 pont)</em></li>
</ol>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 420 220" width="420" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Tengelyek -->
<g stroke="currentColor" stroke-width="1.6">
<line x1="15" y1="185" x2="405" y2="185" />
<polygon points="405,185 397,182 397,188" fill="currentColor" />
<line x1="35" y1="205" x2="35" y2="12" />
<polygon points="35,12 32,20 38,20" fill="currentColor" />
</g>
<!-- Harmadfokú görbe: y_math(x) = 0.00018*(x-150)^3 - 10*(x-150) + 95; svgY = 185 - y_math -->
<!-- Inflexió x=150 (svgY=90), lok max x=150-136? Wait: 3*0.00018*u^2=10 => u^2=18518 => u=136 -> lok min x=286, lok max x=14? Let's use clean cubic! -->
<!-- Clean cubic in SVG coords: P(t) = 0.00016*(x-225)^3 - 1.8*(x-225) + 100 -->
<!-- u^2 = 1.8 / (3*0.00016) = 3750 => u = 61.2 -> lok max at x=163.8 (y=26.5), lok min at x=286.2 (y=173.5) -->
<!-- Let's shift so lok max x=145, lok min x=315 -> mid=230, u=85 -> a = 0.6/(3*7225) -> let's use exact path matching the exam curve -->
<path d="M 42 202 C 62 125, 102 32, 145 32 C 195 32, 265 148, 322 148 C 350 148, 375 122, 396 82" fill="none" stroke="currentColor" stroke-width="2.2" />
<!-- Szaggatott vetítővonalak és pontok -->
<!-- x1=108 (y=58), x2=172 (y=41), x3=298 (y=143), x4=322 (y=148), x5=352 (y=137) -->
<g stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3">
<line x1="108" y1="58" x2="108" y2="185" />
<line x1="172" y1="41" x2="172" y2="185" />
<line x1="298" y1="143" x2="298" y2="185" />
<line x1="322" y1="148" x2="322" y2="185" />
<line x1="352" y1="137" x2="352" y2="185" />
</g>
<g fill="currentColor">
<circle cx="108" cy="58" r="3" />
<circle cx="172" cy="41" r="3" />
<circle cx="298" cy="143" r="3" />
<circle cx="322" cy="148" r="3" />
<circle cx="352" cy="137" r="3" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14" font-style="italic" text-anchor="middle">
<text x="108" y="201">x<tspan dy="3" font-size="10" font-style="normal">1</tspan></text>
<text x="172" y="201">x<tspan dy="3" font-size="10" font-style="normal">2</tspan></text>
<text x="298" y="201">x<tspan dy="3" font-size="10" font-style="normal">3</tspan></text>
<text x="322" y="201">x<tspan dy="3" font-size="10" font-style="normal">4</tspan></text>
<text x="352" y="201">x<tspan dy="3" font-size="10" font-style="normal">5</tspan></text>
<text x="396" y="201">x</text>
<text x="22" y="22">y</text>
<text x="225" y="72">f</text>
</g>
</svg>
</div>
<div style="overflow-x: auto; margin: 12px 0;">
<table style="border-collapse: collapse; margin: 0 auto; text-align: center;">
<tr>
<th style="border: 1px solid currentColor; padding: 6px 12px;">hely</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_1$</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_2$</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_3$</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_4$</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_5$</th>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$f'$ előjele</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$P$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$0$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$f''$ előjele</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
</tr>
</table>
</div>
<ol type="a" start="2">
<li>Adott az $y = -\\frac{1}{4}(x - 2)^2 + 8$ egyenletű parabola.<br>
Határozza meg a $k$ valós paraméter értékét úgy, hogy a $4x - y = k$ egyenletű egyenes érintse a parabolát, és határozza meg az érintési pont koordinátáit is! <em>(9 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A függvény monotonitása alapján az első derivált előjele ($f' > 0$, ahol $f$ szigorúan nő; $f' < 0$, ahol $f$ szigorúan csökken), a görbület (konkáv/konvex) alapján pedig a második derivált előjele ($f'' < 0$, ahol a görbe konkáv; $f'' > 0$, ahol konvex — az inflexiós pont a két szélsőértékhely felezőpontjában van):</p>
<div style="overflow-x: auto; margin: 12px 0;">
<table style="border-collapse: collapse; margin: 0 auto; text-align: center;">
<tr>
<th style="border: 1px solid currentColor; padding: 6px 12px;">hely</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_1$</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_2$</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_3$</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_4$</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">$x_5$</th>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$f'$ előjele</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$P$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{N}$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{N}$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$0$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{P}$</td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$f''$ előjele</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{N}$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{N}$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{P}$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{P}$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{P}$</td>
</tr>
</table>
</div>

<p><strong>b)</strong> Az érintő egyenlete $y = 4x - k$, így meredeksége $m = 4$. A parabola egyenletét megadó $f(x) = -\\frac{1}{4}(x - 2)^2 + 8$ függvény deriváltja:</p>
$$f'(x) = -\\frac{1}{4} \\cdot 2(x - 2) = -\\frac{1}{2}x + 1$$
<p>Az érintési pont $x$ koordinátájára $f'(x) = 4$ teljesül:</p>
$$-\\frac{1}{2}x + 1 = 4 \\implies -\\frac{1}{2}x = 3 \\implies x = -6$$
<p>Az érintési pont ordinátája:</p>
$$y = f(-6) = -\\frac{1}{4}(-6 - 2)^2 + 8 = -\\frac{64}{4} + 8 = -8$$
<p>Tehát az érintési pont koordinátái: $\\mathbf{(-6; -8)}$. Mivel ez a pont rajta van a $4x - y = k$ egyenesen:</p>
$$k = 4 \\cdot (-6) - (-8) = -24 + 8 = \\mathbf{-16}$$
`
},
{
id: "2020-maj-emelt-09",
year: 2020,
season: "május",
part: "II",
problemNumber: 9,
title: "2020. május – II. rész, 9. feladat",
points: 16,

subtopics: ["analizis_elemei", "fuggvenytan", "algebrai_kifejezesek_aranyossag_szazalekszamitas"],
image: null,

statementHtml: `
<p>Egy városban a közösségi közlekedést kizárólag vonaljeggyel lehet igénybe venni, minden utazáshoz egy vonaljegyet kell váltani. A vonaljegy ára jelenleg $300\\text{ tallér}$. Az utazások száma naponta átlagosan $100\\text{ ezer}$. Ismert az is, hogy ennek kb. $10\\%$-ában nem váltanak jegyet (bliccelnek).</p>
<p>A városi közlekedési társaság vezetői hatástanulmányt készíttettek a vonaljegy árának esetleges megváltoztatásáról. A vonaljegy árát $5$ talléronként lehet emelni vagy csökkenteni. A hatástanulmány szerint a vonaljegy árának $5$ talléros emelése várhatóan $1000$-rel csökkenti a napi utazások számát, és $1$ százalékponttal növeli a jegy nélküli utazások (bliccelések) arányát. (Tehát például $310$ talléros jegyár esetén naponta $98\\,000$ utazás lenne, és ennek $12\\%$-a lenne bliccelés.) Ugyanez fordítva is igaz: a vonaljegy árának minden $5$ talléros csökkentése $1000$-rel növelné a napi utazások számát, és $1$ százalékponttal csökkentené a bliccelések arányát. A tanulmány az alkalmazott modellben csak a $245$ tallérnál drágább, de $455$ tallérnál olcsóbb lehetséges jegyárakat vizsgálta.</p>
<ol type="a">
<li>Mekkora lenne a közlekedési társaság vonaljegyekből származó napi bevétele a hatástanulmány becslései alapján, ha $350$ tallérra emelnék a vonaljegyek árát? <em>(4 pont)</em></li>
<li>Hány talléros vonaljegy esetén lenne maximális a napi bevétel? <em>(12 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $350$ talléros ár $50$ talléros, azaz $10$-szer $5$ talléros emelést jelent.</p>
<ul>
<li>A napi utazások száma: $100\\,000 - 10 \\cdot 1000 = 90\\,000$.</li>
<li>A bliccelések aránya: $10\\% + 10\\% = 20\\%$, így a jegyet váltók aránya $80\\%$, számuk pedig $90\\,000 \\cdot 0{,}8 = 72\\,000\\text{ fő}$.</li>
</ul>
<p>A napi bevétel ekkor:</p>
$$72\\,000 \\cdot 350 = \\mathbf{25\\,200\\,000\\text{ tallér}}$$

<p><strong>b)</strong> Jelölje $x$ az $5$ talléros lépések számát ($x \\in \\mathbb{Z}$). A $245 < 300 + 5x < 455$ feltétel alapján $-11 < x < 31$.</p>
<ul>
<li>A vonaljegy ára: $(300 + 5x)\\text{ tallér}$.</li>
<li>A napi utazások száma: $100\\,000 - 1000x = 1000(100 - x)$.</li>
<li>A jegyet váltó utasok aránya $(90 - x)\\%$, így számuk: $1000(100 - x) \\cdot \\frac{90 - x}{100} = 10(100 - x)(90 - x)$.</li>
</ul>
<p>Tekintsük a $]-11; 31[$ nyílt intervallumon értelmezett napi bevételfüggvényt:</p>
$$f(x) = 10(100 - x)(90 - x)(300 + 5x) = 50(x^2 - 190x + 9000)(x + 60)$$
$$f(x) = 50(x^3 - 130x^2 - 2400x + 540\\,000)$$
<p>Deriváljuk a bevételfüggvényt:</p>
$$f'(x) = 50(3x^2 - 260x - 2400)$$
<p>A derivált zérushelyei az $f'(x) = 0$ egyenletből:</p>
$$x_{1,2} = \\frac{260 \\pm \\sqrt{260^2 - 4 \\cdot 3 \\cdot (-2400)}}{6} = \\frac{260 \\pm \\sqrt{96\\,400}}{6} \\implies x_1 \\approx -8{,}41, \\quad x_2 \\approx 95{,}08$$
<p>Az $x_2 \\approx 95{,}08$ kívül esik az értelmezési tartományon. A $]-11; 31[$ intervallumon $f'(x)$ pozitív, ha $-11 < x < x_1$, és negatív, ha $x_1 < x < 31$, tehát $f$-nek $x_1 \\approx -8{,}41$ helyen abszolút maximuma van az intervallumon.</p>
<p>Mivel $x$ csak egész szám lehet, vizsgáljuk meg a két szomszédos egész értéket:</p>
<ul>
<li>$x = -8$ esetén (jegyár: $300 - 40 = 260\\text{ tallér}$): $f(-8) = 10 \\cdot 108 \\cdot 98 \\cdot 260 = 27\\,518\\,400\\text{ tallér}$;</li>
<li>$x = -9$ esetén (jegyár: $300 - 45 = 255\\text{ tallér}$): $f(-9) = 10 \\cdot 109 \\cdot 99 \\cdot 255 = 27\\,517\\,050\\text{ tallér}$.</li>
</ul>
<p>Mivel $f(-8) > f(-9)$, a napi bevétel $\\mathbf{260\\text{ talléros}}$ vonaljegy esetén lesz maximális.</p>
`
},
{
id: "2020-maj-emelt-05",
year: 2020,
season: "május",
part: "II",
problemNumber: 5,
title: "2020. május – II. rész, 5. feladat",
points: 16,

subtopics: ["analizis_elemei", "trigonometria", "egyvaltozos_valos_fuggvenyek_es_transzformaciok"],
image: null,

statementHtml: `
<p>Az északi félteke $50.$ szélességi körén egy adott napon a nappal hosszát (a napkelte és a napnyugta között eltelt időt) jó közelítéssel a következő függvénnyel lehet modellezni:</p>
$$f(n) = -5{,}2\\cos\\left(\\frac{n + 8}{58}\\right) + 11{,}2$$
<p>ahol $n$ az adott nap sorszámát jelöli egy adott éven belül, $f(n)$ pedig a nappal hossza órában számolva ($1 \\le n \\le 365$, $n \\in \\mathbb{N}$).</p>
<p>Az alábbi ábra a $g: [1; 365] \\to \\mathbb{R}$; $g(x) = -5{,}2\\cos\\left(\\frac{x + 8}{58}\\right) + 11{,}2$ függvényt szemlélteti. (A $g$ függvény az $f$-nek egy folytonos kiterjesztése.)</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 420 175" width="420" height="175" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Rács: x=0 -> 30, 1 egység x = 1px; y=0 -> 145, 4 egység y = 26px (1 egység = 6.5px) -->
<g stroke="currentColor" stroke-width="0.6" opacity="0.2">
<!-- Függőleges rácsvonalak 20-anként -->
<line x1="50" y1="12" x2="50" y2="152" />
<line x1="70" y1="12" x2="70" y2="152" />
<line x1="90" y1="12" x2="90" y2="152" />
<line x1="110" y1="12" x2="110" y2="152" />
<line x1="130" y1="12" x2="130" y2="152" />
<line x1="150" y1="12" x2="150" y2="152" />
<line x1="170" y1="12" x2="170" y2="152" />
<line x1="190" y1="12" x2="190" y2="152" />
<line x1="210" y1="12" x2="210" y2="152" />
<line x1="230" y1="12" x2="230" y2="152" />
<line x1="250" y1="12" x2="250" y2="152" />
<line x1="270" y1="12" x2="270" y2="152" />
<line x1="290" y1="12" x2="290" y2="152" />
<line x1="310" y1="12" x2="310" y2="152" />
<line x1="330" y1="12" x2="330" y2="152" />
<line x1="350" y1="12" x2="350" y2="152" />
<line x1="370" y1="12" x2="370" y2="152" />
<line x1="390" y1="12" x2="390" y2="152" />
<!-- Vízszintes rácsvonalak 4-enként -->
<line x1="22" y1="119" x2="405" y2="119" />
<line x1="22" y1="93" x2="405" y2="93" />
<line x1="22" y1="67" x2="405" y2="67" />
<line x1="22" y1="41" x2="405" y2="41" />
<line x1="22" y1="15" x2="405" y2="15" />
</g>
<!-- Tengelyek -->
<g stroke="currentColor" stroke-width="1.6">
<line x1="18" y1="145" x2="412" y2="145" />
<polygon points="412,145 404,142 404,148" fill="currentColor" />
<line x1="30" y1="158" x2="30" y2="8" />
<polygon points="30,8 27,16 33,16" fill="currentColor" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="12" text-anchor="middle">
<text x="50" y="160">20</text>
<text x="210" y="160">180</text>
<text x="370" y="160">340</text>
<text x="405" y="160" font-style="italic" font-size="14">x</text>
<text x="19" y="123">4</text>
<text x="19" y="97">8</text>
<text x="18" y="71">12</text>
<text x="18" y="45">16</text>
<text x="19" y="16" font-style="italic" font-size="14">y</text>
</g>
<!-- g(x) görbe: x in [1, 365] -> svgX = 30+x, svgY = 145 - 6.5*(11.2 - 5.2*cos((x+8)/58)) -->
<path d="M 31 105.6 C 95 104, 145 38.4, 204.2 38.4 C 265 38.4, 320 106, 386.4 106 L 395 105.6" fill="none" stroke="currentColor" stroke-width="2" />
</svg>
</div>
<ol type="a">
<li>Ha $x = 1$, akkor $\\frac{x + 8}{58}$ helyettesítési értéke $\\frac{9}{58}$. Adja meg a $\\frac{9}{58}$ radián értékét fokban mérve! <em>(2 pont)</em></li>
<li>Számítsa ki a modell alapján, hogy az év $50.$ napján milyen hosszú a nappal! Válaszát óra:perc formátumban, egész percre kerekítve adja meg! <em>(3 pont)</em></li>
<li>Igazolja, hogy (a modell szerint) egy évben $164$ olyan nappal van, amelyik $12$ óránál hosszabb! <em>(7 pont)</em></li>
</ol>
<p>Adott egy másik, az $y = -5{,}2\\cos(x) + 11{,}2$ egyenletű görbe, valamint az $x = 0$, az $y = 0$ és az $x = 2\\pi$ egyenletű egyenesek.</p>
<ol type="a" start="4">
<li>Számítsa ki a görbe és a három egyenes által határolt korlátos síkidom területét! <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A radián és fok közötti átváltás alapján ($\\pi\\text{ rad} = 180^\\circ$):</p>
$$\\frac{9}{58} \\cdot \\frac{180^\\circ}{\\pi} \\approx \\mathbf{8{,}89^\\circ}$$

<p><strong>b)</strong> Helyettesítsük be az $n = 50$ értéket az $f(n)$ képletbe:</p>
$$f(50) = -5{,}2\\cos\\left(\\frac{50 + 8}{58}\\right) + 11{,}2 = -5{,}2\\cos(1) + 11{,}2 \\approx -5{,}2 \\cdot 0{,}5403 + 11{,}2 \\approx 8{,}3904\\text{ óra}$$
<p>Átváltva percekre: $0{,}3904 \\cdot 60 \\approx 23{,}4\\text{ perc}$, tehát az év $50.$ napján $\\mathbf{8:23}$ hosszú a nappal.</p>

<p><strong>c)</strong> Keressük meg az $f(n) > 12$ egyenlőtlenség megoldásait az $1 \\le n \\le 365$ ($n \\in \\mathbb{N}$) halmazon. Először oldjuk meg a folytonos $g(x) = 12$ egyenletet a $[1; 365]$ intervallumon:</p>
$$-5{,}2\\cos\\left(\\frac{x + 8}{58}\\right) + 11{,}2 = 12 \\implies -5{,}2\\cos\\left(\\frac{x + 8}{58}\\right) = 0{,}8 \\implies \\cos\\left(\\frac{x + 8}{58}\\right) = -\\frac{2}{13} \\approx -0{,}1538$$
<p>Mivel $x \\in [1; 365]$, az argumentum a $\\left[\\frac{9}{58}; \\frac{373}{58}\\right] \\approx [0{,}155; 6{,}431] \\subset [0; 2\\pi]$ intervallumba esik, így az egyenletnek két megoldása van:</p>
<ul>
<li>$\\frac{x_1 + 8}{58} = \\arccos\\left(-\\frac{2}{13}\\right) \\approx 1{,}7253 \\implies x_1 \\approx 92{,}07$;</li>
<li>$\\frac{x_2 + 8}{58} = 2\\pi - 1{,}7253 \\approx 4{,}5579 \\implies x_2 \\approx 256{,}36$.</li>
</ul>
<p>A $g$ függvény grafikonja alapján $g(x) > 12$ pontosan akkor teljesül, ha $x \\in ]92{,}07; 256{,}36[$. Az ebbe az intervallumba eső egész $n$ értékek: $93 \\le n \\le 256$.</p>
<p>Az ilyen napok száma tehát $256 - 93 + 1 = \\mathbf{164}$.</p>

<p><strong>d)</strong> Mivel a $[0; 2\\pi]$ intervallumon $-5{,}2\\cos(x) + 11{,}2 \\ge 6 > 0$, a görbe az $x$ tengely felett halad, így a korlátos síkidom területe határozott integrállal számítható:</p>
$$T = \\int_{0}^{2\\pi} (-5{,}2\\cos x + 11{,}2) \\, dx = \\big[-5{,}2\\sin x + 11{,}2x\\big]_{0}^{2\\pi} = (0 + 11{,}2 \\cdot 2\\pi) - (0 + 0) = 22{,}4\\pi \\approx \\mathbf{70{,}37}$$
`
},
{
id: "2020-okt-emelt-05",
year: 2020,
season: "október",
part: "II",
problemNumber: 5,
title: "2020. október – II. rész, 5. feladat",
points: 16,

subtopics: ["analizis_elemei", "grafok", "fuggvenytan"],
image: null,

statementHtml: `
<p>Adott négy, a valós számok halmazán értelmezett függvény:<br>
$f(x) = (x + 4)(2 - x)$<br>
$g(x) = x + 4$<br>
$h(x) = x^2 - 4$<br>
$i(x) = |x| - 4$</p>
<ol type="a">
<li>Határozza meg az $f$ és $g$ függvények grafikonja által közrezárt korlátos síkidom területét! <em>(7 pont)</em></li>
</ol>
<p>Egy négypontú gráf csúcsait megfeleltetjük e négy függvénynek. Két csúcsot pontosan akkor kötünk össze éllel, ha a két megfelelő függvénynek van közös zérushelye.</p>
<ol type="a" start="2">
<li>Rajzolja fel az így kapott gráfot! <em>(4 pont)</em></li>
</ol>
<p>A valós számok halmazán értelmezett $k$ függvény zérushelyei $-5$ és $3$, az $m$ függvény zérushelyei $3$ és $-3$, az $n$ függvény zérushelyei pedig $5$ és $-5$. A $p$ elsőfokú függvény hozzárendelési szabálya $p(x) = x + c$, ahol $c$ egy valós szám.</p>
<ol type="a" start="3">
<li>Hányféleképpen választható meg a $c$ konstans értéke úgy, hogy a $k$, $m$, $n$ és $p$ függvényekre a b) feladatban megadott szabály szerint elkészített négypontú gráf fagráf legyen? <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Határozzuk meg az $f$ parabola és a $g$ egyenes metszéspontjainak abszcisszáit:</p>
$$(x + 4)(2 - x) = x + 4$$
$$-x^2 - 2x + 8 = x + 4 \\implies x^2 + 3x - 4 = 0 \\implies (x + 4)(x - 1) = 0$$
<p>A két metszéspont abszcisszája $x_1 = -4$ és $x_2 = 1$. A $[-4; 1]$ intervallumon a lefelé nyitott $f$ parabola az egyenes fölött helyezkedik el (pl. $x = 0$ esetén $f(0) = 8 > 4 = g(0)$), így a közbezárt síkidom területe:</p>
$$T = \\int_{-4}^{1} \\big((x + 4)(2 - x) - (x + 4)\\big) \\, dx = \\int_{-4}^{1} (-x^2 - 3x + 4) \\, dx = \\left[-\\frac{x^3}{3} - \\frac{3x^2}{2} + 4x\\right]_{-4}^{1}$$
$$T = \\left(-\\frac{1}{3} - \\frac{3}{2} + 4\\right) - \\left(\\frac{64}{3} - 24 - 16\\right) = \\frac{13}{6} - \\left(-\\frac{56}{3}\\right) = \\frac{13 + 112}{6} = \\mathbf{\\frac{125}{6}} \\quad (\\approx 20{,}83)$$

<p><strong>b)</strong> Határozzuk meg a négy függvény zérushelyeit:</p>
<ul>
<li>$f(x) = 0 \\implies x_1 = -4, \\; x_2 = 2$</li>
<li>$g(x) = 0 \\implies x = -4$</li>
<li>$h(x) = 0 \\implies x_1 = -2, \\; x_2 = 2$</li>
<li>$i(x) = 0 \\implies x_1 = -4, \\; x_2 = 4$</li>
</ul>
<p>Közös zérushelyek: a $-4$ közös az $f$, $g$ és $i$ függvényeknél (ezek egymással páronként össze vannak kötve), a $2$ pedig közös az $f$ és $h$ függvényeknél. Az így kapott gráf:</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 180" width="280" height="180" style="max-width: 100%; height: auto; color: var(--text-main);">
<g stroke="currentColor" stroke-width="2">
<!-- f-g-i háromszög és f-h él -->
<line x1="150" y1="90" x2="235" y2="40" />
<line x1="150" y1="90" x2="235" y2="140" />
<line x1="235" y1="40" x2="235" y2="140" />
<line x1="150" y1="90" x2="55" y2="90" />
</g>
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="55" cy="90" r="14" />
<circle cx="150" cy="90" r="14" />
<circle cx="235" cy="40" r="14" />
<circle cx="235" cy="140" r="14" />
</g>
<g fill="currentColor" font-family="Times New Roman, serif" font-size="16" font-style="italic" text-anchor="middle" dominant-baseline="central">
<text x="55" y="90">h</text>
<text x="150" y="90">f</text>
<text x="235" y="40">g</text>
<text x="235" y="140">i</text>
</g>
</svg>
</div>

<p><strong>c)</strong> A $k, m, n$ függvények zérushelyei alapján $k$ és $m$ össze van kötve ($3$), valamint $k$ és $n$ is össze van kötve ($-5$), míg $m$ és $n$ nincs összekötve. Így a $\\{k, m, n\\}$ csúcsok már egy $m - k - n$ utat alkotnak.</p>
<p>A $p(x) = x + c$ elsőfokú függvénynek egyetlen zérushelye van: $x = -c$. Ahhoz, hogy a négypontú gráf fagráf (összefüggő és körmentes) legyen, a $p$ csúcsnak pontosan egy éllel kell kapcsolódnia a meglévő komponenshez:</p>
<ul>
<li>Ha $-c = 3$ vagy $-c = -5$, akkor $p$ a $k$ csúcshoz és még egy csúcshoz is kapcsolódna, így $3$ hosszúságú kör jönne létre.</li>
<li>Ha $-c = -3$ (azaz $c = 3$), akkor $p$ csak az $m$ csúcshoz kapcsolódik, ami fagráfot ad.</li>
<li>Ha $-c = 5$ (azaz $c = -5$), akkor $p$ csak az $n$ csúcshoz kapcsolódik, ami szintén fagráfot ad.</li>
<li>Minden más $c$ érték esetén $p$ izolált pont maradna.</li>
</ul>
<p>A $c$ konstans értéke tehát $\\mathbf{2}$-féleképpen választható meg ($c = 3$ vagy $c = -5$).</p>
`
},
{
id: "2021-maj-emelt-04",
year: 2021,
season: "május",
part: "I",
problemNumber: 4,
title: "2021. május – I. rész, 4. feladat",
points: 12,

subtopics: ["analizis_elemei", "valoszinusegszamitas", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Adott az $y = 0{,}25x(x - 5)^2$ ($0 \\le x \\le 5$) egyenletű görbe.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 340 270" width="340" height="270" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Koord-rendszer: O(40, 235), 1 egység x = 48px (x=5 -> 280), 1 egység y = 42px (y=4 -> 67, max y≈4.63 -> 40.5) -->
<!-- Görbe alatti terület kitöltése -->
<path d="M 40 235 C 65 80, 100 32, 136 67 C 180 110, 225 225, 280 235 Z" fill="currentColor" fill-opacity="0.12" />
<!-- Trapéz ABCD kitöltése: A(88,235), B(184,235), C(184,109), D(88,67) -->
<polygon points="88,235 184,235 184,109 88,67" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.5" />
<!-- Derékszög jelölések A-nál és B-nél -->
<path d="M 88 221 A 14 14 0 0 1 102 235" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="93" cy="230" r="1.3" fill="currentColor" />
<path d="M 170 235 A 14 14 0 0 1 184 221" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="179" cy="230" r="1.3" fill="currentColor" />
<!-- Görbe vonala -->
<path d="M 40 235 C 65 80, 100 32, 136 67 C 180 110, 225 225, 280 235" fill="none" stroke="currentColor" stroke-width="2" />
<!-- Tengelyek -->
<g stroke="currentColor" stroke-width="1.8">
<line x1="20" y1="235" x2="320" y2="235" />
<polygon points="320,235 311,231 311,239" fill="currentColor" />
<line x1="40" y1="255" x2="40" y2="15" />
<polygon points="40,15 36,24 44,24" fill="currentColor" />
</g>
<!-- Csúcsok jelölése -->
<g fill="currentColor">
<circle cx="40" cy="235" r="2.5" />
<circle cx="280" cy="235" r="2.5" />
<circle cx="88" cy="235" r="2.5" />
<circle cx="184" cy="235" r="2.5" />
<circle cx="184" cy="109" r="2.5" />
<circle cx="88" cy="67" r="2.5" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="16" font-style="italic">
<text x="315" y="253">x</text>
<text x="23" y="25">y</text>
<text x="82" y="253">A</text>
<text x="179" y="253">B</text>
<text x="191" y="108">C</text>
<text x="71" y="65">D</text>
<text x="115" y="28" font-size="14">y = 0,25x(x − 5)² (0 ≤ x ≤ 5)</text>
</g>
</svg>
</div>
<ol type="a">
<li>Igazolja, hogy az origó és az $(5; 0)$ pont is rajta van a görbén! <em>(2 pont)</em></li>
</ol>
<p>Az $ABCD$ derékszögű trapéz egyik szárának két végpontja az $A(1; 0)$, illetve a $B(3; 0)$ pont, a másik két csúcsa pedig a megadott görbén van, az ábra szerint. A megadott görbe és az $x$ tengely $[0; 5]$ szakasza egy korlátos síkidomot fog közre.</p>
<ol type="a" start="2">
<li>Ha véletlenszerűen kiválasztjuk ennek a korlátos síkidomnak egy pontját, akkor mennyi a valószínűsége, hogy a kiválasztott pont a trapéznak is pontja lesz? <em>(10 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Behelyettesítéssel ellenőrizzük, hogy mindkét pont koordinátái kielégítik a görbe egyenletét:</p>
<ul>
<li>Az origó $(0; 0)$ esetén: $y = 0{,}25 \\cdot 0 \\cdot (0 - 5)^2 = 0$, ami teljesül.</li>
<li>Az $(5; 0)$ pont esetén: $y = 0{,}25 \\cdot 5 \\cdot (5 - 5)^2 = 0$, ami szintén teljesül.</li>
</ul>
<p>Mindkét pont rajta van tehát a görbén.</p>

<p><strong>b)</strong> A geometriai valószínűség definíciója szerint a keresett valószínűség a trapéz területének és a görbe alatti síkidom területének a hányadosa.</p>
<p>Mivel $f(x) = 0{,}25x(x - 5)^2 \\ge 0$ a $[0; 5]$ intervallumon, a görbe és az $x$ tengely által közrezárt síkidom területe határozott integrállal számítható ki:</p>
$$T_{\\text{síkidom}} = \\int_{0}^{5} 0{,}25x(x - 5)^2 \\, dx = 0{,}25 \\int_{0}^{5} (x^3 - 10x^2 + 25x) \\, dx$$
$$T_{\\text{síkidom}} = 0{,}25 \\left[\\frac{x^4}{4} - \\frac{10x^3}{3} + \\frac{25x^2}{2}\\right]_{0}^{5} = 0{,}25 \\left(\\frac{625}{4} - \\frac{1250}{3} + \\frac{625}{2}\\right) = 0{,}25 \\cdot \\frac{625}{12} = \\frac{625}{48} \\approx 13{,}02$$
<p>Határozzuk meg az $ABCD$ derékszögű trapéz $C$ és $D$ csúcsainak koordinátáit (amelyek megadják a trapéz két párhuzamos alapjának hosszát):</p>
<ul>
<li>$D$ pont ($x = 1$): $y_D = f(1) = 0{,}25 \\cdot 1 \\cdot (1 - 5)^2 = 0{,}25 \\cdot 16 = 4 \\implies AD = 4$.</li>
<li>$C$ pont ($x = 3$): $y_C = f(3) = 0{,}25 \\cdot 3 \\cdot (3 - 5)^2 = 0{,}75 \\cdot 4 = 3 \\implies BC = 3$.</li>
</ul>
<p>A trapéz magassága az $AB$ szakasz hossza: $m = 3 - 1 = 2$. Így a trapéz területe:</p>
$$T_{\\text{trapéz}} = \\frac{AD + BC}{2} \\cdot AB = \\frac{4 + 3}{2} \\cdot 2 = 7$$
<p>A keresett valószínűség:</p>
$$P = \\frac{T_{\\text{trapéz}}}{T_{\\text{síkidom}}} = \\frac{7}{\\frac{625}{48}} = \\frac{336}{625} = \\mathbf{0{,}5376} \\quad (\\approx 0{,}538)$$
`
},
{
id: "2021-maj-emelt-08",
year: 2021,
season: "május",
part: "II",
problemNumber: 8,
title: "2021. május – II. rész, 8. feladat",
points: 16,

subtopics: ["analizis_elemei", "valoszinusegszamitas", "fuggvenytan"],
image: null,

statementHtml: `
<p>Egy sorsjegyből jelenleg havonta átlagosan $5000$ darabot értékesítenek. Egy darab sorsjegy ára $500\\text{ Ft}$, de a forgalmazó cég ezt csökkenteni szeretné. A sorsjegy ára $10\\text{ Ft}$-os lépésekben csökkenthető. Azt feltételezik, hogy ha az ár $n$-szer $10\\text{ Ft}$-tal alacsonyabb lesz, akkor havonta $10n^2$-tel több sorsjegyet tudnak eladni ($n \\in \\mathbb{N}^+$). Tekintsük ezt a feltételezést helytállónak.</p>
<ol type="a">
<li>Határozza meg a sorsjegyek eladásából származó havi bevételt, ha a sorsjegy árát $300\\text{ Ft}$-ra csökkentik! <em>(3 pont)</em></li>
<li>Határozza meg azt az $n$ értéket, amelyre a sorsjegyek eladásából származó havi bevétel maximális lenne! <em>(9 pont)</em></li>
</ol>
<p>Az összes sorsjegy $5\\%$-a nyerő. Kétféle nyeremény van: $2500\\text{ Ft}$-os és $50\\,000\\text{ Ft}$-os. A $2500\\text{ Ft}$-os nyerő sorsjegyből pontosan $24$-szer annyi van, mint az $50\\,000\\text{ Ft}$-osból.</p>
<ol type="a" start="3">
<li>Töltse ki az alábbi táblázat üres mezőit, majd számítsa ki egy darab sorsjegy nyereményének várható értékét! <em>(4 pont)</em></li>
</ol>
<div style="overflow-x: auto; margin: 12px 0;">
<table style="border-collapse: collapse; margin: 0 auto; text-align: center;">
<tr>
<th style="border: 1px solid currentColor; padding: 6px 12px;">1 db sorsjegy nyereménye (Ft)</th>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$0$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$2500$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$50\\,000$</td>
</tr>
<tr>
<th style="border: 1px solid currentColor; padding: 6px 12px;">nyeremény valószínűsége</th>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$0{,}95$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
</tr>
</table>
</div>
`,
solutionHtml: `
<p><strong>a)</strong> A $300\\text{ Ft}$-os ár $200\\text{ Ft}$-os árcsökkentést jelent, így $n = \\frac{200}{10} = 20$.</p>
<p>Ekkor az eladott sorsjegyek száma: $5000 + 10 \\cdot 20^2 = 5000 + 4000 = 9000\\text{ db}$. A havi bevétel:</p>
$$9000 \\cdot 300 = \\mathbf{2\\,700\\,000\\text{ Ft}}$$

<p><strong>b)</strong> Ha $n$-szer $10\\text{ Ft}$-tal csökkentik az árat ($1 \\le n < 50$, $n \\in \\mathbb{N}^+$), akkor az egy sorsjegy ára $(500 - 10n)\\text{ Ft}$, a havi eladott mennyiség pedig $(5000 + 10n^2)\\text{ db}$. A havi bevételt megadó függvény:</p>
$$f(x) = (500 - 10x)(5000 + 10x^2) = -100x^3 + 5000x^2 - 50\\,000x + 2\\,500\\,000 \\quad (x \\in [1; 50[)$$
<p>Deriváljuk a bevételfüggvényt:</p>
$$f'(x) = -300x^2 + 10\\,000x - 50\\,000 = -100(3x^2 - 100x + 500)$$
<p>A derivált zérushelyei:</p>
$$x_{1,2} = \\frac{100 \\pm \\sqrt{10\\,000 - 6000}}{6} = \\frac{100 \\pm \\sqrt{4000}}{6} \\implies x_1 \\approx 6{,}13, \\quad x_2 \\approx 27{,}21$$
<p>Mivel $f'(x)$ grafikonja lefelé nyitott parabola, $f'(x)$ a $]x_1; x_2[$ intervallumon pozitív, $x_2$ után pedig negatív, így $f$-nek $x_2 \\approx 27{,}21$ helyen lokális maximuma van (és $f(x_2) > f(1)$, így abszolút maximuma is).</p>
<p>Mivel $n$ csak pozitív egész szám lehet, megvizsgáljuk a szomszédos egész értékeket:</p>
<ul>
<li>$f(27) = (500 - 270)(5000 + 10 \\cdot 27^2) = 230 \\cdot 12\\,290 = 2\\,826\\,700\\text{ Ft}$</li>
<li>$f(28) = (500 - 280)(5000 + 10 \\cdot 28^2) = 220 \\cdot 12\\,840 = 2\\,824\\,800\\text{ Ft}$</li>
</ul>
<p>Mivel $f(27) > f(28)$, a havi bevétel $\\mathbf{n = 27}$ esetén ($230\\text{ Ft}$-os sorsjegyárnál) lesz maximális.</p>

<p><strong>c)</strong> Jelölje $p$ annak a valószínűségét, hogy egy sorsjegy $50\\,000\\text{ Ft}$-ot nyer. Ekkor a $2500\\text{ Ft}$-os nyeremény valószínűsége $24p$. A nyerő sorsjegyek aránya $5\\% = 0{,}05$, így:</p>
$$p + 24p = 0{,}05 \\implies 25p = 0{,}05 \\implies p = 0{,}002, \\quad 24p = 0{,}048$$
<div style="overflow-x: auto; margin: 12px 0;">
<table style="border-collapse: collapse; margin: 0 auto; text-align: center;">
<tr>
<th style="border: 1px solid currentColor; padding: 6px 12px;">1 db sorsjegy nyereménye (Ft)</th>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$0$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$2500$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$50\\,000$</td>
</tr>
<tr>
<th style="border: 1px solid currentColor; padding: 6px 12px;">nyeremény valószínűsége</th>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$0{,}95$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{0{,}048}$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$\\mathbf{0{,}002}$</td>
</tr>
</table>
</div>
<p>Egy darab sorsjegy nyereményének várható értéke:</p>
$$E(X) = 0 \\cdot 0{,}95 + 2500 \\cdot 0{,}048 + 50\\,000 \\cdot 0{,}002 = 0 + 120 + 100 = \\mathbf{220\\text{ Ft}}$$
`
},
{
id: "2022-maj-emelt-07",
year: 2022,
season: "május",
part: "II",
problemNumber: 7,
title: "2022. május – II. rész, 7. feladat",
points: 16,

subtopics: ["analizis_elemei", "algebrai_kifejezesek_aranyossag_szazalekszamitas", "egyvaltozos_valos_fuggvenyek_es_transzformaciok"],
image: null,

statementHtml: `
<p>Flóra kétfajta lisztből süt kenyeret. A kenyérhez a recept alapján $5 : 4$ arányban kell búzaliszt és rozsliszt. Eredetileg $450\\text{ gramm}$ búzalisztet és $400\\text{ gramm}$ rozslisztet kevert össze, de további, összesen $500\\text{ gramm}$ liszt hozzáadásával sikerült elérnie a recept által előírt arányt.</p>
<ol type="a">
<li>A hozzáadott $500\\text{ gramm}$ lisztből hány gramm volt a búzaliszt? <em>(3 pont)</em></li>
</ol>
<p>Ha egy cég $x\\text{ tonna}$ lisztet állít elő egy nap alatt ($0 < x < 5$), és ezt a mennyiséget el is adja, akkor egy elemzés szerint a napi nyereség értékét az $n(x) = 0,8x^{2}(x - 3)(1,5 - x)$ képlet adja meg, a nyereséget tízezer tallérban számítva. (Negatív helyettesítési érték veszteséget jelent.)</p>
<ol type="a" start="2">
<li>Mutassa meg, hogy csak $1,5 < x < 3$ esetén nyereséges a napi termelés! <em>(4 pont)</em></li>
<li>Hány tallér az elérhető legnagyobb napi nyereség, és ezt hány tonna liszt (előállítása és eladása) esetén érik el? <em>(9 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A kenyérhez összesen $450 + 400 + 500 = 1350\\text{ gramm}$ lisztet használt fel Flóra. Az $5 : 4$ arány miatt ennek $\\frac{5}{5 + 4} = \\frac{5}{9}$ része búzaliszt:</p>
<p>$$1350 \\cdot \\frac{5}{9} = 750\\text{ gramm}$$</p>
<p>Mivel kezdetben $450\\text{ gramm}$ búzalisztje volt, a hozzáadott lisztből $750 - 450 = \\mathbf{300\\text{ gramm}}$ volt a búzaliszt.</p>

<p><strong>b)</strong> A $0 < x < 5$ tartományban $0,8x^{2} > 0$, ezért $n(x) > 0$ pontosan akkor teljesül, ha $(x - 3)(1,5 - x) > 0$.</p>
<p>Két tényező szorzata akkor pozitív, ha azonos előjelűek:</p>
<ul>
<li>Mindkettő pozitív lenne, ha $x > 3$ és $x < 1,5$, ami egyszerre lehetetlen.</li>
<li>Mindkettő negatív, ha $x - 3 < 0$ (azaz $x < 3$) és $1,5 - x < 0$ (azaz $x > 1,5$).</li>
</ul>
<p>Így a napi termelés valóban csak $\\mathbf{1,5 < x < 3}$ esetén nyereséges.</p>

<p><strong>c)</strong> Bontsuk fel a zárójeleket az $n(x)$ függvény képletében:</p>
<p>$$n(x) = 0,8x^{2}(1,5x - x^{2} - 4,5 + 3x) = -0,8x^{4} + 3,6x^{3} - 3,6x^{2}$$</p>
<p>Számítsuk ki az első és második deriváltat:</p>
<p>$$n'(x) = -3,2x^{3} + 10,8x^{2} - 7,2x = x(-3,2x^{2} + 10,8x - 7,2)$$</p>
<p>$$n''(x) = -9,6x^{2} + 21,6x - 7,2$$</p>
<p>Az $n'(x) = 0$ egyenlet gyökei: $x_{1} = 0$, valamint a $-3,2x^{2} + 10,8x - 7,2 = 0$ egyenletből $x_{2} = 0,914$ és $x_{3} \\approx 2,461$.</p>
<p>A nyereséges $]1,5; 3[$ intervallumba kizárólag az $x_{3} \\approx 2,46$ hely esik. Mivel $n''(2,46) \\approx -9,6 \\cdot 2,46^{2} + 21,6 \\cdot 2,46 - 7,2 \\approx -12,16 < 0$, itt a függvénynek valóban lokális (és a $]1,5; 3[$ intervallumon abszolút) maximuma van.</p>
<p>A maximum értéke:</p>
<p>$$n(2,46) = 0,8 \\cdot 2,46^{2} \\cdot (2,46 - 3) \\cdot (1,5 - 2,46) \\approx 2,510\\text{ (tízezer tallér)}$$</p>
<p>Tehát az elérhető legnagyobb napi nyereség körülbelül $\\mathbf{25\\,100\\text{ tallér}}$, amelyet $\\mathbf{2,46\\text{ tonna}}$ liszt előállításával és eladásával érnek el.</p>
`
},
{
id: "2022-okt-emelt-04",
year: 2022,
season: "október",
part: "I",
problemNumber: 4,
title: "2022. október – I. rész, 4. feladat",
points: 13,

subtopics: ["analizis_elemei", "sorozatok_es_penzugyi_matematika", "fuggvenytan"],
image: null,

statementHtml: `
<p>Adott az $f(x) = \\sin x$ és a $g(x) = \\left(\\frac{2x}{\\pi}\\right)^{2}$ függvény ($x \\in \\mathbb{R}$).</p>
<ol type="a">
<li>Igazolja, hogy mindkét függvény grafikonja áthalad az origón és a $\\left(\\frac{\\pi}{2}; 1\\right)$ ponton! <em>(3 pont)</em></li>
<li>Határozza meg a két függvény grafikonja által közbezárt síkidom területét, ha $x \\in \\left[0; \\frac{\\pi}{2}\\right]$! <em>(5 pont)</em></li>
</ol>
<p>Adott az $a_{n} = \\frac{2 + 2\\pi n}{n}$ sorozat ($n \\in \\mathbb{N}^{+}$).</p>
<ol type="a" start="3">
<li>Igazolja, hogy ez a sorozat szigorúan monoton csökkenő és korlátos, és adja meg a sorozat határértékét! <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Helyettesítsük be az $x = 0$ és $x = \\frac{\\pi}{2}$ értékeket mindkét függvénybe:</p>
<ul>
<li>$f(0) = \\sin 0 = 0$ és $g(0) = \\left(\\frac{2 \\cdot 0}{\\pi}\\right)^{2} = 0$, így mindkét grafikon áthalad az $(0; 0)$ origón.</li>
<li>$f\\left(\\frac{\\pi}{2}\\right) = \\sin \\frac{\\pi}{2} = 1$ és $g\\left(\\frac{\\pi}{2}\\right) = \\left(\\frac{2}{\\pi} \\cdot \\frac{\\pi}{2}\\right)^{2} = 1^{2} = 1$, így mindkét grafikon áthalad a $\\left(\\frac{\\pi}{2}; 1\\right)$ ponton.</li>
</ul>

<p><strong>b)</strong> A $\\left[0; \\frac{\\pi}{2}\\right]$ intervallumon a $\\sin x$ függvény konkáv, a $g(x)$ másodfokú függvény pedig konvex, ezért $f(x) \\ge g(x)$ teljesül végig ezen az intervallumon.</p>
<p>A két görbe által közbezárt síkidom területe a Newton–Leibniz-tétellel:</p>
<p>$$\\begin{aligned} T &= \\int_{0}^{\\frac{\\pi}{2}} \\left(\\sin x - \\left(\\frac{2x}{\\pi}\\right)^{2}\\right) \\mathrm{d}x = \\int_{0}^{\\frac{\\pi}{2}} \\left(\\sin x - \\frac{4}{\\pi^{2}}x^{2}\\right) \\mathrm{d}x \\\\ &= \\left[ -\\cos x - \\frac{4}{\\pi^{2}} \\cdot \\frac{x^{3}}{3} \\right]_{0}^{\\frac{\\pi}{2}} = \\left(-\\cos \\frac{\\pi}{2} - \\frac{4}{3\\pi^{2}} \\cdot \\frac{\\pi^{3}}{8}\\right) - (-\\cos 0 - 0) \\\\ &= \\left(0 - \\frac{\\pi}{6}\\right) - (-1) = \\mathbf{1 - \\frac{\\pi}{6}} \\quad (\\approx \\mathbf{0,476}) \\end{aligned}$$</p>

<p><strong>c)</strong> Bontsuk két tagra a sorozat általános tagját ($n \\in \\mathbb{N}^{+}$):</p>
<p>$$a_{n} = \\frac{2 + 2\\pi n}{n} = \\frac{2}{n} + 2\\pi$$</p>
<ul>
<li><strong>Monotonitás:</strong> Két szomszédos tag különbsége $a_{n+1} - a_{n} = \\left(\\frac{2}{n + 1} + 2\\pi\\right) - \\left(\\frac{2}{n} + 2\\pi\\right) = \\frac{-2}{n(n + 1)} < 0$ minden $n \\in \\mathbb{N}^{+}$ esetén, tehát a sorozat szigorúan monoton csökkenő.</li>
<li><strong>Korlátosság:</strong> Mivel $n \\ge 1$, ezért $0 < \\frac{2}{n} \\le 2$, így minden $n \\in \\mathbb{N}^{+}$ esetén $2\\pi < a_{n} \\le 2 + 2\\pi$. A sorozat tehát alulról (pl. a $2\\pi$-vel) és felülről (pl. a $2 + 2\\pi$-vel) is korlátos.</li>
<li><strong>Határérték:</strong> Mivel $\\lim_{n \\to \\infty} \\frac{2}{n} = 0$, a határérték:
$$\\lim_{n \\to \\infty} a_{n} = \\lim_{n \\to \\infty} \\left(\\frac{2}{n} + 2\\pi\\right) = 0 + 2\\pi = \\mathbf{2\\pi}$$
</li>
</ul>
`
},
{
id: "2023-maj-emelt-08",
year: 2023,
season: "május",
part: "II",
problemNumber: 8,
title: "2023. május – II. rész, 8. feladat",
points: 16,

subtopics: ["analizis_elemei", "fuggvenytan"],
image: null,

statementHtml: `
<ol type="a">
<li>Legyen $f : [1; \\infty[ \\to [1; \\infty[$, $x \\mapsto 2x - 1$, és $g : [1; \\infty[ \\to [1; \\infty[$, $x \\mapsto \\sqrt{x}$. Oldja meg az $f(g(x)) = g(f(x))$ egyenletet! <em>(7 pont)</em></li>
<li>Igazolja, hogy tetszőleges $a < b$ paraméterek esetén $\\int_{a}^{b} (2x - 1) \\, \\mathrm{d}x = (b - a)(b + a - 1)$! <em>(4 pont)</em></li>
<li>Határozza meg az $a$ és $b$ egész paraméterek lehetséges értékeit, ha tudjuk, hogy $\\int_{a}^{b} (2x - 1) \\, \\mathrm{d}x = 8$ ($a < b$)! <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az értelmezési tartomány $x \\ge 1$. Írjuk fel a két összetett függvényt:</p>
<p>$$f(g(x)) = 2\\sqrt{x} - 1, \\qquad g(f(x)) = \\sqrt{2x - 1}$$</p>
<p>A megoldandó egyenlet ($x \\ge 1$ esetén mindkét oldal pozitív):</p>
<p>$$2\\sqrt{x} - 1 = \\sqrt{2x - 1}$$</p>
<p>Emeljük négyzetre mindkét oldalt:</p>
<p>$$4x - 4\\sqrt{x} + 1 = 2x - 1 \\implies 2x + 2 = 4\\sqrt{x} \\implies x + 1 = 2\\sqrt{x}$$</p>
<p>Ismét négyzetre emelve ($x + 1 > 0$ és $2\\sqrt{x} > 0$):</p>
<p>$$x^{2} + 2x + 1 = 4x \\implies x^{2} - 2x + 1 = 0 \\implies (x - 1)^{2} = 0 \\implies \\mathbf{x = 1}$$</p>
<p><strong>Ellenőrzés:</strong> $x = 1 \\ge 1$, és $f(g(1)) = 2\\sqrt{1} - 1 = 1$, illetve $g(f(1)) = \\sqrt{2 \\cdot 1 - 1} = 1$, tehát $x = 1$ valóban megoldás.</p>

<p><strong>b)</strong> A Newton–Leibniz-tétel segítségével számítsuk ki a határozott integrált:</p>
<p>$$\\int_{a}^{b} (2x - 1) \\, \\mathrm{d}x = \\Big[ x^{2} - x \\Big]_{a}^{b} = (b^{2} - b) - (a^{2} - a) = (b^{2} - a^{2}) - (b - a)$$</p>
<p>Alkalmazzuk a $b^{2} - a^{2} = (b - a)(b + a)$ azonosságot, és emeljük ki a $(b - a)$ tényezőt:</p>
<p>$$= (b - a)(b + a) - (b - a) \\cdot 1 = (b - a)(b + a - 1)$$</p>
<p>Ezzel az állítást igazoltuk.</p>

<p><strong>c)</strong> A <strong>b)</strong> rész alapján $(b - a)(b + a - 1) = 8$. Mivel $a$ és $b$ egész számok és $a < b$, ezért mindkét tényező egész, és $b - a > 0$, így $b + a - 1 > 0$ is teljesül. A $8$ négyféleképpen bontható két pozitív egész szorzatára:</p>
<ul>
<li>$b - a = 8$ és $b + a - 1 = 1 \\implies b - a = 8$ és $b + a = 2 \\implies 2b = 10 \\implies \\mathbf{b = 5,\\ a = -3}$ (egészek, megfelelő).</li>
<li>$b - a = 4$ és $b + a - 1 = 2 \\implies b - a = 4$ és $b + a = 3 \\implies 2b = 7 \\implies b = 3,5$ (nem egész).</li>
<li>$b - a = 2$ és $b + a - 1 = 4 \\implies b - a = 2$ és $b + a = 5 \\implies 2b = 7 \\implies b = 3,5$ (nem egész).</li>
<li>$b - a = 1$ és $b + a - 1 = 8 \\implies b - a = 1$ és $b + a = 9 \\implies 2b = 10 \\implies \\mathbf{b = 5,\\ a = 4}$ (egészek, megfelelő).</li>
</ul>
<p>A paraméterek lehetséges értékei tehát: $\\mathbf{a = -3,\\ b = 5}$ vagy $\\mathbf{a = 4,\\ b = 5}$.</p>
`
},
{
id: "2023-maj-emelt-09",
year: 2023,
season: "május",
part: "II",
problemNumber: 9,
title: "2023. május – II. rész, 9. feladat",
points: 16,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<p>Az ábrán egy medence méretarányos (kicsinyített) felülnézeti tervrajza látható. A medencét az $y = x$ és az $y = -2x + 2$ egyenletű egyenes, valamint az $y = x^{3} - x$ ($0 \\le x \\le 1$) egyenletű görbe fogja közre.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 250" width="280" height="250" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Origo: (35, 130), 1 egység = 180px -> (1;0) = (215, 130), (2/3; 2/3) = (155, 10) -->
<!-- Sötétített medence terület -->
<path d="M 35 130 L 155 10 L 215 130 C 170 215, 105 215, 35 130 Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2" />
<!-- Koordinátatengelyek -->
<line x1="12" y1="130" x2="262" y2="130" stroke="currentColor" stroke-width="1.5" />
<polygon points="262,130 254,126 254,134" fill="currentColor" />
<line x1="35" y1="235" x2="35" y2="10" stroke="currentColor" stroke-width="1.5" />
<polygon points="35,10 31,18 39,18" fill="currentColor" />
<!-- Tengelyfeliratok és pontok -->
<circle cx="35" cy="130" r="2.5" fill="currentColor" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="255" y="148">x</text>
<text x="18" y="22">y</text>
<text x="20" y="148" font-style="normal">0</text>
<text x="215" y="148" font-style="normal" text-anchor="middle">1</text>
</g>
</svg>
</div>
<ol type="a">
<li>Számítsa ki, hogy mekkora a tervezett medence alapterülete, ha a tervrajzon látható $(0; 0)$ és $(1; 0)$ pontok távolsága a valóságban $12\\text{ méter}$ lesz! <em>(8 pont)</em></li>
</ol>
<p>Adott az $f : \\mathbb{R}^{+} \\to \\mathbb{R}$; $f(x) = -x^{3} + kx$ függvény ($k$ valós paraméter). Az $f$ függvény grafikonjához egy-egy érintőt húzunk az $x = 1$, illetve az $x = 2$ abszcisszájú pontjában.</p>
<ol type="a" start="2">
<li>Igazolja, hogy a két érintő metszéspontjának első koordinátája (a $k$ paraméter értékétől függetlenül) $\\frac{14}{9}$! <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A tervrajzon az $x$ tengely feletti rész egy háromszög, amelynek alapja az $(0; 0)$ és $(1; 0)$ pontok közötti $1$ egység hosszúságú szakasz, harmadik csúcsa pedig az $y = x$ és az $y = -2x + 2$ egyenesek metszéspontja:</p>
<p>$$x = -2x + 2 \\implies 3x = 2 \\implies x = \\frac{2}{3}, \\qquad y = \\frac{2}{3}$$</p>
<p>A háromszög magassága tehát $\\frac{2}{3}$ egység, területe pedig:</p>
<p>$$T_{1} = \\frac{1 \\cdot \\frac{2}{3}}{2} = \\frac{1}{3}\\text{ területegység}$$</p>
<p>Az $x$ tengely alatti rész területét határozott integrállal számítjuk ki (mivel a $[0; 1]$ intervallumon $x^{3} - x \\le 0$):</p>
<p>$$T_{2} = -\\int_{0}^{1} (x^{3} - x) \\, \\mathrm{d}x = -\\left[ \\frac{x^{4}}{4} - \\frac{x^{2}}{2} \\right]_{0}^{1} = -\\left(\\frac{1}{4} - \\frac{1}{2}\\right) = \\frac{1}{4}\\text{ területegység}$$</p>
<p>A tervrajzon a medence teljes területe: $T_{\\text{terv}} = \\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}\\text{ területegység}$.</p>
<p>Mivel $1$ hosszegység a valóságban $12\\text{ m}$, ezért $1$ területegység a valóságban $12^{2} = 144\\text{ m}^{2}$-nek felel meg. A tervezett medence alapterülete tehát:</p>
<p>$$T = \\frac{7}{12} \\cdot 144 = \\mathbf{84\\text{ m}^{2}}$$</p>

<p><strong>b)</strong> Határozzuk meg az $f$ függvény deriváltját:</p>
<p>$$f'(x) = -3x^{2} + k$$</p>
<p>Számítsuk ki az érintési pontok koordinátáit és az érintők meredekségét:</p>
<ul>
<li><strong>$x = 1$ helyen:</strong> az érintési pont $(1; f(1)) = (1; k - 1)$, a meredekség $m_{1} = f'(1) = k - 3$. Az érintő egyenlete:
$$y = (k - 3)(x - 1) + k - 1 \\implies y = (k - 3)x + 2$$
</li>
<li><strong>$x = 2$ helyen:</strong> az érintési pont $(2; f(2)) = (2; 2k - 8)$, a meredekség $m_{2} = f'(2) = k - 12$. Az érintő egyenlete:
$$y = (k - 12)(x - 2) + 2k - 8 \\implies y = (k - 12)x + 16$$
</li>
</ul>
<p>A két érintő metszéspontjának első koordinátájára fennáll:</p>
<p>$$(k - 3)x + 2 = (k - 12)x + 16 \\implies kx - 3x + 2 = kx - 12x + 16$$</p>
<p>Vonjunk ki $kx$-et mindkét oldalból:</p>
<p>$$9x = 14 \\implies \\mathbf{x = \\frac{14}{9}}$$</p>
<p>A két érintő metszéspontjának első koordinátája tehát $k$ értékétől függetlenül valóban $\\frac{14}{9}$.</p>
`
},
{
id: "2023-okt-emelt-04",
year: 2023,
season: "október",
part: "I",
problemNumber: 4,
title: "2023. október – I. rész, 4. feladat",
points: 15,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<p>Adott a valós számok halmazán értelmezett másodfokú $f$ függvény. Ismert, hogy egy adott $a \\in \\mathbb{R}$ helyen $f(a) > 0$, $f'(a) > 0$ és $f''(a) > 0$ mindegyike teljesül.</p>
<ol type="a">
<li>Az alábbi ábrákon négy másodfokú függvény grafikonja látható. Ezek alapján töltse ki a táblázat üres mezőit aszerint, hogy a megfelelő kijelentés igaz vagy hamis, majd döntse el, hogy a négy grafikon közül melyik lehet az $f$ függvényé! (Válaszait itt nem kell indokolnia.) <em>(6 pont)</em>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 540 160" width="540" height="160" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- I. grafikon: lefelé nyíló, a-ban negatív és csökkenő -->
<g transform="translate(0, 0)">
<text x="15" y="20" fill="currentColor" font-family="serif" font-weight="bold" font-size="14">I.</text>
<line x1="10" y1="80" x2="120" y2="80" stroke="currentColor" stroke-width="1.3" />
<polygon points="120,80 114,77 114,83" fill="currentColor" />
<line x1="50" y1="145" x2="50" y2="15" stroke="currentColor" stroke-width="1.3" />
<polygon points="50,15 47,21 53,21" fill="currentColor" />
<text x="114" y="93" fill="currentColor" font-family="serif" font-style="italic" font-size="13">x</text>
<text x="38" y="22" fill="currentColor" font-family="serif" font-style="italic" font-size="13">y</text>
<!-- Parabola: csúcs (62, 55), lefelé nyílik -->
<path d="M 32 135 Q 62 -25 92 135" fill="none" stroke="currentColor" stroke-width="2" />
<!-- a hely -->
<line x1="80" y1="76" x2="80" y2="84" stroke="currentColor" stroke-width="1.5" />
<text x="80" y="71" fill="currentColor" font-family="serif" font-style="italic" font-size="13" text-anchor="middle">a</text>
</g>

<!-- II. grafikon: lefelé nyíló, a-ban pozitív és növekvő -->
<g transform="translate(135, 0)">
<text x="15" y="20" fill="currentColor" font-family="serif" font-weight="bold" font-size="14">II.</text>
<line x1="10" y1="105" x2="120" y2="105" stroke="currentColor" stroke-width="1.3" />
<polygon points="120,105 114,102 114,108" fill="currentColor" />
<line x1="35" y1="145" x2="35" y2="15" stroke="currentColor" stroke-width="1.3" />
<polygon points="35,15 32,21 38,21" fill="currentColor" />
<text x="114" y="118" fill="currentColor" font-family="serif" font-style="italic" font-size="13">x</text>
<text x="23" y="22" fill="currentColor" font-family="serif" font-style="italic" font-size="13">y</text>
<!-- Parabola: csúcs (85, 32), lefelé nyílik -->
<path d="M 45 140 Q 85 -75 118 115" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="65" y1="101" x2="65" y2="109" stroke="currentColor" stroke-width="1.5" />
<text x="65" y="121" fill="currentColor" font-family="serif" font-style="italic" font-size="13" text-anchor="middle">a</text>
</g>

<!-- III. grafikon: felfelé nyíló, a-ban pozitív és növekvő -->
<g transform="translate(270, 0)">
<text x="15" y="20" fill="currentColor" font-family="serif" font-weight="bold" font-size="14">III.</text>
<line x1="10" y1="115" x2="120" y2="115" stroke="currentColor" stroke-width="1.3" />
<polygon points="120,115 114,112 114,118" fill="currentColor" />
<line x1="35" y1="145" x2="35" y2="15" stroke="currentColor" stroke-width="1.3" />
<polygon points="35,15 32,21 38,21" fill="currentColor" />
<text x="114" y="128" fill="currentColor" font-family="serif" font-style="italic" font-size="13">x</text>
<text x="23" y="22" fill="currentColor" font-family="serif" font-style="italic" font-size="13">y</text>
<!-- Parabola: csúcs (62, 132), felfelé nyílik -->
<path d="M 28 35 Q 62 225 102 20" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="88" y1="111" x2="88" y2="119" stroke="currentColor" stroke-width="1.5" />
<text x="88" y="131" fill="currentColor" font-family="serif" font-style="italic" font-size="13" text-anchor="middle">a</text>
</g>

<!-- IV. grafikon: felfelé nyíló, a-ban pozitív és csökkenő -->
<g transform="translate(405, 0)">
<text x="15" y="20" fill="currentColor" font-family="serif" font-weight="bold" font-size="14">IV.</text>
<line x1="10" y1="115" x2="120" y2="115" stroke="currentColor" stroke-width="1.3" />
<polygon points="120,115 114,112 114,118" fill="currentColor" />
<line x1="35" y1="145" x2="35" y2="15" stroke="currentColor" stroke-width="1.3" />
<polygon points="35,15 32,21 38,21" fill="currentColor" />
<text x="114" y="128" fill="currentColor" font-family="serif" font-style="italic" font-size="13">x</text>
<text x="23" y="22" fill="currentColor" font-family="serif" font-style="italic" font-size="13">y</text>
<!-- Parabola: csúcs (85, 100), felfelé nyílik -->
<path d="M 48 20 Q 85 180 116 35" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="62" y1="111" x2="62" y2="119" stroke="currentColor" stroke-width="1.5" />
<text x="62" y="131" fill="currentColor" font-family="serif" font-style="italic" font-size="13" text-anchor="middle">a</text>
</g>
</svg>
</div>
<table style="border-collapse: collapse; margin: 12px auto; text-align: center; font-size: 0.95em;">
<thead>
<tr>
<th style="border: 1px solid currentColor; padding: 6px 10px;">függvény-<br>grafikon</th>
<th style="border: 1px solid currentColor; padding: 6px 10px;">az $a$ helyen a<br>függvényérték<br>pozitív</th>
<th style="border: 1px solid currentColor; padding: 6px 10px;">az $a$ helyen az<br>első derivált<br>értéke pozitív</th>
<th style="border: 1px solid currentColor; padding: 6px 10px;">az $a$ helyen a<br>második derivált<br>értéke pozitív</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 10px;">I.</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">hamis</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 10px;">II.</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 10px;">III.</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 10px;">IV.</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"></td>
</tr>
</tbody>
</table>
<p>Az $f$ függvény grafikonja a(z) $\\ldots\\ldots\\ldots$ grafikon lehet.</p>
</li>
<li>A másodfokú $g$ függvény értékét az $x \\in \\mathbb{R}$ helyen a $g(x) = px^{2} + qx + r$ összefüggés adja meg ($p, q, r \\in \\mathbb{R}$, $p \\neq 0$). Határozza meg $p$, $q$ és $r$ értékét úgy, hogy $g(1) = 1$, $g'(1) = 2$ és $g''(1) = 4$ teljesüljön! <em>(6 pont)</em></li>
<li>Számítsa ki $\\int_{-3}^{2} \\left(\\frac{1}{2}x^{2} - 2x + 1\\right) \\mathrm{d}x$ értékét! <em>(3 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A függvényérték az $a$ helyen pozitív, ha a grafikon $x = a$-nál az $x$ tengely felett van; az első derivált pozitív, ha a függvény $x = a$-nál szigorúan növekvő; a második derivált pedig akkor pozitív, ha a parabola felfelé nyíló (konvex).</p>
<table style="border-collapse: collapse; margin: 12px auto; text-align: center; font-size: 0.95em;">
<thead>
<tr>
<th style="border: 1px solid currentColor; padding: 6px 10px;">függvény-<br>grafikon</th>
<th style="border: 1px solid currentColor; padding: 6px 10px;">az $a$ helyen a<br>függvényérték<br>pozitív</th>
<th style="border: 1px solid currentColor; padding: 6px 10px;">az $a$ helyen az<br>első derivált<br>értéke pozitív</th>
<th style="border: 1px solid currentColor; padding: 6px 10px;">az $a$ helyen a<br>második derivált<br>értéke pozitív</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 10px;">I.</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>hamis</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">hamis</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>hamis</strong></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 10px;">II.</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>igaz</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>igaz</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>hamis</strong></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 10px;">III.</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>igaz</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>igaz</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>igaz</strong></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 10px;">IV.</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>igaz</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>hamis</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 10px;"><strong>igaz</strong></td>
</tr>
</tbody>
</table>
<p>Az $f$ függvény grafikonja tehát a <strong>III.</strong> grafikon lehet.</p>

<p><strong>b)</strong> Határozzuk meg a $g$ függvény első és második deriváltját:</p>
<p>$$g'(x) = 2px + q, \\qquad g''(x) = 2p$$</p>
<p>Helyettesítsük be az $x = 1$ értéket a három feltételbe:</p>
<ul>
<li>$g''(1) = 2p = 4 \\implies \\mathbf{p = 2}$</li>
<li>$g'(1) = 2p + q = 2 \\implies 4 + q = 2 \\implies \\mathbf{q = -2}$</li>
<li>$g(1) = p + q + r = 1 \\implies 2 - 2 + r = 1 \\implies \\mathbf{r = 1}$</li>
</ul>
<p>Tehát $g(x) = 2x^{2} - 2x + 1$.</p>

<p><strong>c)</strong> A Newton–Leibniz-formula alkalmazásával:</p>
<p>$$\\int_{-3}^{2} \\left(\\frac{1}{2}x^{2} - 2x + 1\\right) \\mathrm{d}x = \\left[ \\frac{1}{6}x^{3} - x^{2} + x \\right]_{-3}^{2}$$</p>
<p>$$= \\left(\\frac{8}{6} - 4 + 2\\right) - \\left(\\frac{-27}{6} - 9 - 3\\right) = \\left(\\frac{4}{3} - 2\\right) - \\left(-\\frac{9}{2} - 12\\right) = -\\frac{2}{3} + \\frac{33}{2} = \\mathbf{\\frac{95}{6}} \\quad \\left(\\mathbf{15\\frac{5}{6}}\\right)$$</p>
`
},
{
id: "2024-maj-emelt-05",
year: 2024,
season: "május",
part: "II",
problemNumber: 5,
title: "2024. május – II. rész, 5. feladat",
points: 16,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<ol type="a">
<li>Határozza meg az $a_{n} = \\frac{n + 4}{n}$ sorozat határértékét! <em>(3 pont)</em></li>
<li>Igazolja, hogy az $a_{n}$ sorozat szigorúan monoton csökkenő! <em>(3 pont)</em></li>
<li>Határozza meg azokat az $n$ pozitív egész számokat, amelyekre teljesül, hogy <em>(5 pont)</em>
$$\\frac{(n + 4)!}{n!} = 24(n + 1)(n + 3)$$
</li>
<li>Határozza meg a valós számok halmazán értelmezett $f(x) = 24(x + 1)(x + 3)$ függvény grafikonja és az $x$ tengely által közbezárt korlátos síkidom területét! <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Bontsuk két tagra az általános tagot:</p>
<p>$$\\lim_{n \\to \\infty} a_{n} = \\lim_{n \\to \\infty} \\frac{n + 4}{n} = \\lim_{n \\to \\infty} \\left(1 + \\frac{4}{n}\\right) = 1 + 0 = \\mathbf{1}$$</p>

<p><strong>b)</strong> Vizsgáljuk két szomszédos tag különbségét ($n \\in \\mathbb{Z}^{+}$):</p>
<p>$$a_{n+1} - a_{n} = \\left(1 + \\frac{4}{n + 1}\\right) - \\left(1 + \\frac{4}{n}\\right) = \\frac{4}{n + 1} - \\frac{4}{n} = \\frac{4n - 4(n + 1)}{n(n + 1)} = \\frac{-4}{n(n + 1)}$$</p>
<p>Mivel $n > 0$, a nevező pozitív ($n(n + 1) > 0$), a számláló pedig negatív, így $a_{n+1} - a_{n} < 0$, tehát $a_{n+1} < a_{n}$ minden $n \\in \\mathbb{Z}^{+}$ esetén. A sorozat valóban szigorúan monoton csökkenő.</p>

<p><strong>c)</strong> A bal oldali faktoriális hányadost egyszerűsítve ($n \\in \\mathbb{Z}^{+}$):</p>
<p>$$(n + 4)(n + 3)(n + 2)(n + 1) = 24(n + 1)(n + 3)$$</p>
<p>Mivel $n > 0$, ezért $(n + 1)(n + 3) \\neq 0$, így eloszthatunk vele:</p>
<p>$$(n + 4)(n + 2) = 24 \\implies n^{2} + 6n + 8 = 24 \\implies n^{2} + 6n - 16 = 0$$</p>
<p>A másodfokú egyenlet megoldásai: $n_{1} = 2$ és $n_{2} = -8$. Mivel $n$ pozitív egész, csak $\\mathbf{n = 2}$ a megoldás (ellenőrzés: $\\frac{6!}{2!} = 360$ és $24 \\cdot 3 \\cdot 5 = 360$).</p>

<p><strong>d)</strong> Az $f(x) = 24(x + 1)(x + 3) = 24x^{2} + 96x + 72$ függvény grafikonja egy felfelé nyíló parabola, amelynek zérushelyei $x_{1} = -3$ és $x_{2} = -1$. A $[-3; -1]$ intervallumon a függvény nempozitív értékeket vesz fel ($f(x) \\le 0$), ezért a közbezárt terület a határozott integrál ellentettje:</p>
<p>$$T = -\\int_{-3}^{-1} (24x^{2} + 96x + 72) \\, \\mathrm{d}x = -\\Big[ 8x^{3} + 48x^{2} + 72x \\Big]_{-3}^{-1}$$</p>
<p>$$T = -\\Big( (-8 + 48 - 72) - (-216 + 432 - 216) \\Big) = -(-32 - 0) = \\mathbf{32\\text{ területegység}}$$</p>
`
},
{
id: "2024-okt-emelt-08",
year: 2024,
season: "október",
part: "II",
problemNumber: 8,
title: "2024. október – II. rész, 8. feladat",
points: 16,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<p>Egy növényfaj ezer darab magjának tömegét grammban megadva kapjuk az úgynevezett ezermagtömeget. Egy bizonyos fajta zab ezermagtömege $35$ gramm.</p>
<ol type="a">
<li>Kb. hány darab magot tartalmaz egy tonna zabmag ebből a fajtából? Válaszát normálalakban adja meg! <em>(3 pont)</em></li>
</ol>
<p>Jancsi nyári diákmunkaként zabhegyezést vállalt Kukutyinban. Tudja, hogy ha a zabhegyező gépbe $k\\text{ kg}$ zabot helyez, akkor a gép $\\frac{k^{2}}{40} + 90$ perc alatt végez a zabhegyezéssel. Jancsinak összesen $1000\\text{ kg}$ zabot kell kihegyeznie a gép segítségével. Elhatározza, hogy a zabot egyenlő részekre osztva fogja kihegyezni.</p>
<ol type="a" start="2">
<li>Hány óra alatt végez Jancsi a zabhegyezéssel, ha $8$ egyenlő részre osztja az $1000\\text{ kg}$ zabot? <em>(3 pont)</em></li>
<li>Az $1000\\text{ kg}$ zabot $n$ egyenlő részre osztjuk ($n \\in \\mathbb{Z}^{+}$). Határozza meg $n$ értékét úgy, hogy az $1000\\text{ kg}$ zab kihegyezésének ideje minimális legyen! Hány óra ez a minimális idő? <em>(10 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Egy tonna $1000\\text{ kg} = 1\\,000\\,000\\text{ gramm}$. Mivel $35\\text{ gramm}$ zabban $1000$ darab mag van, az egy tonnában található magok száma:</p>
<p>$$\\frac{1\\,000\\,000}{35} \\cdot 1000 \\approx 28\\,571\\,429 \\approx \\mathbf{2,857 \\cdot 10^{7}\\text{ darab}}$$</p>

<p><strong>b)</strong> Ha $8$ egyenlő részre osztjuk az $1000\\text{ kg}$ zabot, akkor egy rész tömege $\\frac{1000}{8} = 125\\text{ kg}$. Az összes munkaidő:</p>
<p>$$8 \\cdot \\left(\\frac{125^{2}}{40} + 90\\right) = 8 \\cdot (390,625 + 90) = 8 \\cdot 480,625 = 3845\\text{ perc}$$</p>
<p>Órába átszámítva: $\\frac{3845}{60} = 64\\frac{1}{12}\\text{ óra} \\approx \\mathbf{64,08\\text{ óra}}$ (vagy $\\mathbf{64\\text{ óra } 5\\text{ perc}}$).</p>

<p><strong>c)</strong> Ha $n$ egyenlő részre osztjuk a zabot, akkor egy adag tömege $\\frac{1000}{n}\\text{ kg}$, a teljes zabhegyezési idő percben pedig:</p>
<p>$$f(n) = n \\cdot \\left(\\frac{1}{40} \\cdot \\left(\\frac{1000}{n}\\right)^{2} + 90\\right) = \\frac{25\\,000}{n} + 90n$$</p>
<p>Vizsgáljuk a pozitív valós számok halmazán értelmezett $f(x) = \\frac{25\\,000}{x} + 90x$ függvény szélsőértékét differenciálszámítással:</p>
<p>$$f'(x) = -\\frac{25\\,000}{x^{2}} + 90 = 0 \\implies x^{2} = \\frac{25\\,000}{90} = \\frac{2500}{9} \\implies x = \\frac{50}{3} \\approx 16,67 \\quad (x > 0)$$</p>
<p>Mivel $f''(x) = \\frac{50\\,000}{x^{3}} > 0$ minden $x > 0$ esetén, a függvénynek $x = \\frac{50}{3}$-ban globális minimuma van.</p>
<p>Mivel $n$ pozitív egész szám, a szomszédos egész értékeket ($n = 16$ és $n = 17$) kell összehasonlítanunk:</p>
<ul>
<li>$f(16) = \\frac{25\\,000}{16} + 90 \\cdot 16 = 1562,5 + 1440 = 3002,5\\text{ perc}$</li>
<li>$f(17) = \\frac{25\\,000}{17} + 90 \\cdot 17 \\approx 1470,59 + 1530 = 3000,59\\text{ perc}$</li>
</ul>
<p>Tehát $\\mathbf{n = 17}$ egyenlő részre osztva minimális a zabhegyezés ideje, és ez a minimális idő $\\frac{3000,59}{60} \\approx \\mathbf{50,01\\text{ óra}}$ (körülbelül $\\mathbf{50\\text{ óra}}$).</p>
`
},
{
id: "2024-okt-emelt-03",
year: 2024,
season: "október",
part: "I",
problemNumber: 3,
title: "2024. október – I. rész, 3. feladat",
points: 12,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<ol type="a">
<li>Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(8 pont)</em>
$$|2\\sin^{2} x + 7\\sin x + 1| = 5$$
</li>
<li>Határozza meg az $f : \\mathbb{R} \\to \\mathbb{R}$, $x \\mapsto \\sin x$ függvény grafikonja, az $x = \\frac{\\pi}{6}$ és az $x = \\frac{5\\pi}{6}$ egyenletű egyenesek, valamint az $x$ tengely által közrezárt korlátos síkidom területét! <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az abszolútérték definíciója alapján két esetet kell megvizsgálnunk:</p>
<ul>
<li><strong>I. eset:</strong> $2\\sin^{2} x + 7\\sin x + 1 = 5 \\implies 2\\sin^{2} x + 7\\sin x - 4 = 0$.<br>
Ez $\\sin x$-ben másodfokú egyenlet, amelynek gyökei: $\\sin x = 0,5$ és $\\sin x = -4$.</li>
<li><strong>II. eset:</strong> $2\\sin^{2} x + 7\\sin x + 1 = -5 \\implies 2\\sin^{2} x + 7\\sin x + 6 = 0$.<br>
Ennek a másodfokú egyenletnek a gyökei: $\\sin x = -1,5$ és $\\sin x = -2$.</li>
</ul>
<p>Mivel $-1 \\le \\sin x \\le 1$ minden valós $x$ esetén, a négy kapott érték közül csak a $\\sin x = 0,5$ egyenletnek van megoldása:</p>
<p>$$\\mathbf{x_{1} = \\frac{\\pi}{6} + 2k\\pi} \\qquad \\text{vagy} \\qquad \\mathbf{x_{2} = \\frac{5\\pi}{6} + 2k\\pi} \\quad (k \\in \\mathbb{Z})$$</p>
<p><strong>Ellenőrzés:</strong> Behelyettesítve $\\sin x = 0,5$-öt: $|2 \\cdot 0,5^{2} + 7 \\cdot 0,5 + 1| = |0,5 + 3,5 + 1| = 5$, ami teljesül.</p>

<p><strong>b)</strong> A $\\left[\\frac{\\pi}{6}; \\frac{5\\pi}{6}\\right]$ intervallumon a $\\sin x$ függvény végig pozitív értékeket vesz fel, így a keresett korlátos síkidom területe a határozott integrállal számítható ki:</p>
<p>$$T = \\int_{\\frac{\\pi}{6}}^{\\frac{5\\pi}{6}} \\sin x \\, \\mathrm{d}x = \\Big[ -\\cos x \\Big]_{\\frac{\\pi}{6}}^{\\frac{5\\pi}{6}} = -\\cos\\left(\\frac{5\\pi}{6}\\right) - \\left(-\\cos\\left(\\frac{\\pi}{6}\\right)\\right) = -\\left(-\\frac{\\sqrt{3}}{2}\\right) + \\frac{\\sqrt{3}}{2} = \\mathbf{\\sqrt{3}} \\quad (\\approx \\mathbf{1,73})$$</p>
`
},
{
id: "2026-okt-emelt-09",
year: 2026,
season: "október",
part: "II",
problemNumber: 9,
title: "2026. október – II. rész, 9. feladat",
points: 16,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<p>A szabad stílusú síversenyzés egyik ágában a sportolók egy meredek sáncon lecsúszva, majd a sánc végéről elrugaszkodva látványos trükköket mutatnak be a levegőben.</p>
<p>A síugrósánc oldalnézetét elhelyeztük egy derékszögű koordináta-rendszerben, ahol egy egység a valóságban $10$ méternek felel meg. Ebben a koordináta-rendszerben az $x$ tengely a talaj szintje, a sánc legfelső pontja pedig az $y$ tengelyre illeszkedik. Az $f$ függvény grafikonja a síelők pályáját szemlélteti a sáncon (lásd az ábrát).</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 380 250" width="380" height="250" style="max-width: 100%; height: auto; color: var(--text-main);">
<g stroke="currentColor" stroke-width="0.6" opacity="0.35">
<line x1="90" y1="20" x2="90" y2="215" />
<line x1="135" y1="20" x2="135" y2="215" />
<line x1="180" y1="20" x2="180" y2="215" />
<line x1="225" y1="20" x2="225" y2="215" />
<line x1="270" y1="20" x2="270" y2="215" />
<line x1="315" y1="20" x2="315" y2="215" />
<line x1="30" y1="165" x2="345" y2="165" />
<line x1="30" y1="120" x2="345" y2="120" />
<line x1="30" y1="75" x2="345" y2="75" />
<line x1="30" y1="30" x2="345" y2="30" />
</g>
<path d="M 45 210 L 45 52.5 L 90 88.05 L 135 120.9 L 180 148.35 L 225 167.7 L 270 176.25 L 315 171.3 L 315 210 Z" fill="currentColor" fill-opacity="0.22" stroke="none" />
<path d="M 45 52.5 L 90 88.05 L 135 120.9 L 180 148.35 L 225 167.7 L 270 176.25 L 315 171.3" fill="none" stroke="currentColor" stroke-width="2.2" />
<line x1="315" y1="171.3" x2="315" y2="210" stroke="currentColor" stroke-width="2" />
<g stroke="currentColor" stroke-width="1.8">
<line x1="25" y1="210" x2="355" y2="210" />
<line x1="45" y1="225" x2="45" y2="15" />
<polyline points="348,206 356,210 348,214" fill="none" />
<polyline points="41,22 45,14 49,22" fill="none" />
</g>
<g fill="currentColor" font-family="serif" font-size="15">
<text x="53" y="24" font-style="italic">y</text>
<text x="355" y="226" font-style="italic">x</text>
<text x="205" y="142" font-style="italic" font-size="17">f</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
<text x="45" y="227">0</text>
<text x="90" y="227">1</text>
<text x="135" y="227">2</text>
<text x="180" y="227">3</text>
<text x="225" y="227">4</text>
<text x="270" y="227">5</text>
<text x="315" y="227">6</text>
</g>
</svg>
</div>
<p>Az $f$ függvény hozzárendelési szabálya $f : [0; 6] \\to \\mathbb{R}$, $f(x) = 0,01x^{3} - 0,8x + 3,5$.</p>
<ol type="a">
<li>A talajtól számítva hány méter magasan van a sánc legfelső pontja, ahonnan a síelők indulnak? <em>(2 pont)</em></li>
<li>A szervezők a sánc egyik oldalfalát szeretnék reklámplakáttal lefedni. Hány $\\text{m}^{2}$ anyagra lesz szükségük az (ábrán szürkével jelölt) oldalfelület lefedéséhez? <em>(5 pont)</em></li>
</ol>
<p>Az elugrás pillanatától a síelők röppályája egy rövid ideig érintőirányban folytatódik. A röppályának ez a része a modellben a $g : \\mathbb{R} \\to \\mathbb{R}$, $g(x) = 0,01x^{3} - 0,8x + 3,5$ függvény grafikonjához az $x = 6$ abszcisszájú pontjában húzott érintőegyenesre illeszkedik. (A $g$ függvény az $f$ kiterjesztése a valós számok halmazára.)</p>
<ol type="a" start="3">
<li>Határozza meg ennek az érintőegyenesnek az egyenletét! <em>(4 pont)</em></li>
</ol>
<p>Tekintsük a valós számok halmazán értelmezett $h(x) = ax^{2} + 6x + c$ függvényt, ahol $a$ és $c$ pozitív egész paraméterek.</p>
<ol type="a" start="4">
<li>Határozza meg $a$ és $c$ lehetséges értékeit, ha tudjuk, hogy a függvénynek két zérushelye van, minimumát pedig $-\\frac{3}{2}$-ben veszi fel! <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A sánc legfelső pontjának magasságát az $x = 0$ helyen felvett függvényérték adja meg:</p>
<p>$$f(0) = 0,01 \\cdot 0^{3} - 0,8 \\cdot 0 + 3,5 = 3,5$$</p>
<p>Mivel egy egység a valóságban $10$ méternek felel meg, a sánc teteje $3,5 \\cdot 10 = \\mathbf{35\\text{ méter}}$ magasan van.</p>

<p><strong>b)</strong> A koordináta-rendszerben a függvénygörbe alatti terület nagyságát határozott integrállal számoljuk ki:</p>
<p>$$T_{\\text{modell}} = \\int_{0}^{6} (0,01x^{3} - 0,8x + 3,5) \\, \\mathrm{d}x = \\left[ \\frac{0,01x^{4}}{4} - 0,4x^{2} + 3,5x \\right]_{0}^{6}$$</p>
<p>$$T_{\\text{modell}} = \\left(\\frac{0,01 \\cdot 6^{4}}{4} - 0,4 \\cdot 6^{2} + 3,5 \\cdot 6\\right) - 0 = 3,24 - 14,4 + 21 = 9,84$$</p>
<p>Az $1:10$-es hosszarányszám miatt a valódi terület $10^{2} = 100$-szor ekkora, tehát $9,84 \\cdot 100 = \\mathbf{984\\text{ m}^{2}}$ anyagra lesz szükség.</p>

<p><strong>c)</strong> Az érintési pont koordinátái: $(6; g(6))$, ahol</p>
<p>$$g(6) = 0,01 \\cdot 6^{3} - 0,8 \\cdot 6 + 3,5 = 2,16 - 4,8 + 3,5 = 0,86$$</p>
<p>A $g$ függvény deriváltja: $g'(x) = 0,03x^{2} - 0,8$, így az érintő meredeksége az $x = 6$ helyen:</p>
<p>$$m = g'(6) = 0,03 \\cdot 6^{2} - 0,8 = 1,08 - 0,8 = 0,28$$</p>
<p>Az érintőegyenes egyenlete: $y - 0,86 = 0,28(x - 6)$, rendezve:</p>
<p>$$\\mathbf{y = 0,28x - 0,82}$$</p>

<p><strong>d)</strong> A $h(x) = ax^{2} + 6x + c$ ($x \\in \\mathbb{R}$) függvény a minimumát az $x = -\\frac{3}{2}$ helyen veszi fel, így ott a deriváltja nulla:</p>
<p>$$h'(x) = 2ax + 6 \\implies h'\\left(-\\frac{3}{2}\\right) = -3a + 6 = 0 \\implies a = 2$$</p>
<p>(Mivel $h''\\left(-\\frac{3}{2}\\right) = 4 > 0$, itt valóban minimuma van a függvénynek.)</p>
<p>A $h(x) = 2x^{2} + 6x + c$ függvénynek akkor van két különböző valós zérushelye, ha a $2x^{2} + 6x + c = 0$ másodfokú egyenlet diszkriminánsa pozitív:</p>
<p>$$D = 6^{2} - 4 \\cdot 2 \\cdot c > 0 \\implies 36 - 8c > 0 \\implies c < \\frac{36}{8} = 4,5$$</p>
<p>Mivel $c$ pozitív egész szám, a lehetséges értékek: $\\mathbf{a = 2}$ és $\\mathbf{c \\in \\{1; 2; 3; 4\\}}$.</p>
`
},
{
id: "2026-maj-emelt-07",
year: 2026,
season: "május",
part: "II",
problemNumber: 7,
title: "2026. május – II. rész, 7. feladat",
points: 16,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<ol type="a">
<li>Adja meg az alábbi függvények közül azoknak a betűjelét, amelyek konkávok a $]-\\infty; 7[$ intervallumon! Válaszát itt nem kell indokolnia. <em>(3 pont)</em>
<ul>
<li><strong>A)</strong> $\\mathbb{R} \\to \\mathbb{R}, \\quad x \\mapsto x^{3} - 7$</li>
<li><strong>B)</strong> $\\mathbb{R} \\to \\mathbb{R}, \\quad x \\mapsto 7 - x^{2}$</li>
<li><strong>C)</strong> $\\mathbb{R} \\to \\mathbb{R}, \\quad x \\mapsto \\left(\\frac{1}{7}\\right)^{x}$</li>
<li><strong>D)</strong> $\\mathbb{R} \\to \\mathbb{R}, \\quad x \\mapsto (x - 7)^{3}$</li>
<li><strong>E)</strong> $\\mathbb{R} \\setminus \\{7\\} \\to \\mathbb{R}, \\quad x \\mapsto \\frac{1}{x - 7}$</li>
</ul>
</li>
</ol>
<p>Egy síkidomot az $y = x^{2}$ egyenletű parabola, az $x$ tengely, valamint az $x = 1$ és az $x = 7$ egyenesek határolnak.</p>
<ol type="a" start="2">
<li>Határozza meg annak az $y$ tengellyel párhuzamos egyenesnek az egyenletét, amelyik a síkidom területét felezi! <em>(5 pont)</em></li>
</ol>
<p>A valós számok halmazán értelmezett $g(x) = x^{3} + bx^{2} + cx + d$ harmadfokú függvénynek $x = 1$-ben és $x = 7$-ben lokális szélsőértéke van, lokális maximumának értéke pedig $6$.</p>
<ol type="a" start="3">
<li>Határozza meg a $b$, $c$ és $d$ paraméterek értékét! <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $]-\\infty; 7[$ intervallumon konkáv függvények betűjelei: $\\mathbf{B, D, E}$.</p>
<ul>
<li><strong>B)</strong> $f''(x) = -2 < 0$ minden $x \\in \\mathbb{R}$ esetén (lefelé nyíló parabola, mindenhol konkáv).</li>
<li><strong>D)</strong> $f''(x) = 6(x - 7) < 0$, ha $x < 7$, tehát a $]-\\infty; 7[$ intervallumon konkáv.</li>
<li><strong>E)</strong> $f''(x) = \\frac{2}{(x - 7)^{3}} < 0$, ha $x < 7$, tehát itt is konkáv.</li>
</ul>

<p><strong>b)</strong> A parabola az $[1; 7]$ intervallumon az $x$ tengely felett halad, így a síkidom területe:</p>
<p>$$T = \\int_{1}^{7} x^{2} \\, \\mathrm{d}x = \\left[ \\frac{x^{3}}{3} \\right]_{1}^{7} = \\frac{343}{3} - \\frac{1}{3} = \\frac{342}{3} = 114\\text{ területegység}$$</p>
<p>Legyen a területfelező, $y$ tengellyel párhuzamos egyenes egyenlete $x = p$ ($1 < p < 7$). Ekkor az $x = 1$ és $x = p$ közötti rész területe $\\frac{114}{2} = 57$:</p>
<p>$$\\int_{1}^{p} x^{2} \\, \\mathrm{d}x = \\left[ \\frac{x^{3}}{3} \\right]_{1}^{p} = \\frac{p^{3} - 1}{3} = 57$$</p>
<p>$$p^{3} - 1 = 171 \\implies p^{3} = 172 \\implies p = \\sqrt[3]{172} \\approx 5,56$$</p>
<p>A keresett egyenes egyenlete: $\\mathbf{x = \\sqrt[3]{172}}$ ($\\approx 5,56$).</p>

<p><strong>c)</strong> Mivel a $g$ függvénynek $x = 1$-ben és $x = 7$-ben szélsőértéke van, ott az első deriváltja nulla: $g'(1) = 0$ és $g'(7) = 0$.</p>
<p>A deriváltfüggvény: $g'(x) = 3x^{2} + 2bx + c$. Felírható az alábbi egyenletrendszer:</p>
<p>$$\\begin{cases} g'(1) = 3 + 2b + c = 0 \\\\ g'(7) = 147 + 14b + c = 0 \\end{cases}$$</p>
<p>A második egyenletből kivonva az elsőt: $144 + 12b = 0 \\implies \\mathbf{b = -12}$.</p>
<p>Visszahelyettesítve az első egyenletbe: $3 + 2 \\cdot (-12) + c = 0 \\implies \\mathbf{c = 21}$.</p>
<p>A második derivált: $g''(x) = 6x - 24$. Mivel $g''(1) = -18 < 0$ és $g''(7) = 18 > 0$, a függvénynek valóban $x = 1$-ben van lokális maximuma.</p>
<p>A lokális maximum értéke $6$, így $g(1) = 6$:</p>
<p>$$1^{3} - 12 \\cdot 1^{2} + 21 \\cdot 1 + d = 6 \\implies 10 + d = 6 \\implies \\mathbf{d = -4}$$</p>
<p>Tehát $\\mathbf{b = -12}$, $\\mathbf{c = 21}$ és $\\mathbf{d = -4}$ (a függvény: $g(x) = x^{3} - 12x^{2} + 21x - 4$).</p>
`
},
{
id: "2026-okt-emelt-07",
year: 2026,
season: "október",
part: "II",
problemNumber: 7,
title: "2026. október – II. rész, 7. feladat",
points: 16,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<p>Legyen az $U$ alaphalmaz a valós számsorozatok halmaza. (Valós számsorozatnak nevezzük azt a sorozatot, amelynek tagjai valós számok.) Tekintsük az $U$ alábbi részhalmazait:</p>
<ul>
<li>$H = \\{\\text{sorozatok, amelyeknek a határértéke } 0\\}$</li>
<li>$K = \\{\\text{korlátos sorozatok}\\}$</li>
<li>$M = \\{\\text{szigorúan monoton csökkenő sorozatok}\\}$</li>
</ul>
<ol type="a">
<li>Helyezze el az alábbi hozzárendelésekkel megadott sorozatok betűjelét az ábra megfelelő részébe! ($n \\in \\mathbb{Z}^{+}$) <em>(6 pont)</em>
$$a_{n} = -\\frac{1}{n} \\qquad\\qquad b_{n} = 0,4^{n} \\qquad\\qquad c_{n} = n^{3}$$
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 280" width="360" height="280" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="10" y="10" width="340" height="260" fill="none" stroke="currentColor" stroke-width="2" />
<text x="20" y="32" fill="currentColor" font-family="serif" font-style="italic" font-size="18">U</text>
<g fill="none" stroke="currentColor" stroke-width="1.8">
<circle cx="135" cy="110" r="75" />
<circle cx="225" cy="110" r="75" />
<circle cx="180" cy="180" r="75" />
</g>
<g fill="currentColor" font-family="serif" font-style="italic" font-size="18">
<text x="52" y="65">H</text>
<text x="296" y="65">K</text>
<text x="172" y="266">M</text>
</g>
</svg>
</div>
</li>
<li>Hozzárendelési szabályával adjon meg egy olyan $d_{n}$ sorozatot, amely a $(K \\cap M) \\setminus H$ halmazba tartozik! <em>(2 pont)</em></li>
</ol>
<p>Az $e_{n} = \\frac{an + b}{cn + d}$ sorozatban az $a$, $b$, $c$ és $d$ paramétereket az egyjegyű pozitív egész számok közül véletlenszerűen választjuk.</p>
<ol type="a" start="3">
<li>Igazolja, hogy az $e_{n}$ sorozat határértéke ekkor $\\frac{a}{c}$! <em>(2 pont)</em></li>
<li>Határozza meg annak a valószínűségét, hogy az $e_{n}$ sorozat határértéke kisebb, mint $0,35$! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Vizsgáljuk meg külön-külön a három sorozat tulajdonságait:</p>
<ul>
<li>$a_{n} = -\\frac{1}{n}$: határértéke $0$ ($a_{n} \\in H$), minden tagja $-1$ és $0$ közé esik, így korlátos ($a_{n} \\in K$), viszont szigorúan monoton növekvő ($a_{n} \\notin M$). Így $a$ a $(H \\cap K) \\setminus M$ tartományba kerül.</li>
<li>$b_{n} = 0,4^{n}$: határértéke $0$ ($b_{n} \\in H$), korlátos ($b_{n} \\in K$), és mivel $0 < 0,4 < 1$, szigorúan monoton csökkenő ($b_{n} \\in M$). Így $b$ mindhárom halmaz közös részébe ($H \\cap K \\cap M$) kerül.</li>
<li>$c_{n} = n^{3}$: a végtelenbe tart ($c_{n} \\notin H$), felülről nem korlátos ($c_{n} \\notin K$), és szigorúan monoton növekvő ($c_{n} \\notin M$). Így $c$ mindhárom körön kívülre, az $U \\setminus (H \\cup K \\cup M)$ tartományba kerül.</li>
</ul>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 280" width="360" height="280" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="10" y="10" width="340" height="260" fill="none" stroke="currentColor" stroke-width="2" />
<text x="20" y="32" fill="currentColor" font-family="serif" font-style="italic" font-size="18">U</text>
<g fill="none" stroke="currentColor" stroke-width="1.8">
<circle cx="135" cy="110" r="75" />
<circle cx="225" cy="110" r="75" />
<circle cx="180" cy="180" r="75" />
</g>
<g fill="currentColor" font-family="serif" font-style="italic" font-size="18">
<text x="52" y="65">H</text>
<text x="296" y="65">K</text>
<text x="172" y="266">M</text>
<text x="176" y="92" font-weight="bold">a</text>
<text x="176" y="138" font-weight="bold">b</text>
<text x="45" y="235" font-weight="bold">c</text>
</g>
</svg>
</div>

<p><strong>b)</strong> Olyan sorozatot kell megadnunk, amely korlátos, szigorúan monoton csökkenő, és a határértéke nem $0$. Ilyen például a $\\mathbf{d_{n} = 1 + \\frac{1}{n}}$ sorozat (amelynek határértéke $1$).</p>

<p><strong>c)</strong> Emeljünk ki $n$-et a számlálóban és a nevezőben is:</p>
<p>$$e_{n} = \\frac{an + b}{cn + d} = \\frac{n\\left(a + \\frac{b}{n}\\right)}{n\\left(c + \\frac{d}{n}\\right)} = \\frac{a + \\frac{b}{n}}{c + \\frac{d}{n}}$$</p>
<p>Mivel $\\lim_{n \\to \\infty} \\frac{b}{n} = 0$ és $\\lim_{n \\to \\infty} \\frac{d}{n} = 0$, a számláló határértéke $a$, a nevező határértéke pedig $c$. Mivel $c \\neq 0$, a hányados határértékére vonatkozó tétel alapján:</p>
<p>$$\\lim_{n \\to \\infty} e_{n} = \\frac{a}{c}$$</p>

<p><strong>d)</strong> A sorozat határértéke $\\frac{a}{c}$, így a kérdéses esemény bekövetkezése csak $a$-tól és $c$-től függ. Az $a$ és $c$ paraméter is $9$-féle értéket vehet fel ($\\{1; 2; \\dots; 9\\}$), ezért az összes lehetséges $(a; c)$ számpárok száma: $9 \\cdot 9 = 81$.</p>
<p>Az $\\frac{a}{c} < 0,35$ feltételnek megfelelő $(a; c)$ számpárok:</p>
<ul>
<li>$a = 1$ esetén $c > \\frac{1}{0,35} \\approx 2,86$, tehát $c \\in \\{3; 4; 5; 6; 7; 8; 9\\}$ ($7$ eset),</li>
<li>$a = 2$ esetén $c > \\frac{2}{0,35} \\approx 5,71$, tehát $c \\in \\{6; 7; 8; 9\\}$ ($4$ eset),</li>
<li>$a = 3$ esetén $c > \\frac{3}{0,35} \\approx 8,57$, tehát $c = 9$ ($1$ eset),</li>
<li>$a \\ge 4$ esetén $c > \\frac{4}{0,35} > 11$, ami nem lehetséges.</li>
</ul>
<p>A kedvező esetek száma összesen $7 + 4 + 1 = 12$. A keresett valószínűség tehát $\\frac{12}{81} = \\frac{4}{27} \\approx \\mathbf{0,148}$.</p>
`
},
{
id: "2025-okt-emelt-07",
year: 2025,
season: "október",
part: "II",
problemNumber: 7,
title: "2025. október – II. rész, 7. feladat",
points: 16,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<p>Egy hajójárat üzemeltetési költsége két részből tevődik össze. Az üzemanyagköltség jó közelítéssel egyenesen arányos a hajó sebességével: $v\\text{ km/h}$ sebesség esetén $1,2v$ dukát kilométerenként. Az egyéb rezsiköltség egyenesen arányos a menetidővel: $90$ dukát üzemóránként. A hajónak egy $10\\text{ km}$-es utat kell megtennie.</p>
<ol type="a">
<li>Hány dukát az erre az útra eső üzemeltetési költség, ha a hajó az utat $12\\text{ km/h}$ állandó sebességgel teszi meg? <em>(4 pont)</em></li>
<li>Mekkora állandó sebességgel tegye meg ezt a $10\\text{ km}$-es utat a hajó, hogy az útra eső üzemeltetési költség minimális legyen? Mennyi ez a minimális költség? <em>(9 pont)</em></li>
</ol>
<p>Egy Révfülöpről Balatonboglárra tartó hajójáraton $50$-en utaztak, ők átlagosan $1650\\text{ Ft}$-ot fizettek egy jegyért. Visszafelé Balatonboglárról Révfülöpre $70$-en utaztak ugyanezen a hajón, és ők átlagosan $1500\\text{ Ft}$-ot fizettek egy jegyért.</p>
<ol type="a" start="3">
<li>A két utat tekintve átlagosan mennyibe került egy jegy? <em>(3 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Számoljuk ki külön a két költségrészt $v = 12\\text{ km/h}$ esetén:</p>
<ul>
<li><strong>Üzemanyagköltség:</strong> $10 \\cdot (1,2 \\cdot 12) = 144$ dukát.</li>
<li><strong>Rezsiköltség:</strong> A $10\\text{ km}$-es utat a hajó $\\frac{10}{12}$ óra alatt teszi meg, így a rezsiköltség $\\frac{10}{12} \\cdot 90 = 75$ dukát.</li>
</ul>
<p>A teljes üzemeltetési költség: $144 + 75 = \\mathbf{219\\text{ dukát}}$.</p>

<p><strong>b)</strong> Általánosan, $v\\text{ km/h}$ állandó sebesség ($v > 0$) esetén a $10\\text{ km}$-es útra eső üzemanyagköltség $10 \\cdot 1,2v = 12v$ dukát, a menetidő $\\frac{10}{v}$ óra, a rezsiköltség pedig $\\frac{10}{v} \\cdot 90 = \\frac{900}{v}$ dukát.</p>
<p>A teljes üzemeltetési költséget leíró függvény ($v > 0$):</p>
<p>$$K(v) = 12v + \\frac{900}{v}$$</p>
<p>Keressük a $K$ függvény minimumát differenciálszámítással:</p>
<p>$$K'(v) = 12 - \\frac{900}{v^{2}} = 0 \\implies v^{2} = \\frac{900}{12} = 75 \\implies v = \\sqrt{75} = 5\\sqrt{3} \\approx 8,66\\text{ km/h}$$</p>
<p>Mivel $K''(v) = \\frac{1800}{v^{3}} > 0$ minden $v > 0$ esetén (vagy mert $K'(v) < 0$, ha $0 < v < \\sqrt{75}$, és $K'(v) > 0$, ha $v > \\sqrt{75}$), a függvénynek itt valóban globális minimuma van.</p>
<p>A minimális üzemeltetési költség:</p>
<p>$$K(\\sqrt{75}) = 12\\sqrt{75} + \\frac{900}{\\sqrt{75}} = 60\\sqrt{3} + 60\\sqrt{3} = 120\\sqrt{3} \\approx 207,85\\text{ dukát}$$</p>
<p>Tehát $\\mathbf{\\sqrt{75}\\text{ km/h}}$ ($\\approx \\mathbf{8,66\\text{ km/h}}$) sebességgel kell haladnia a hajónak, és a minimális költség $\\mathbf{120\\sqrt{3}\\text{ dukát}}$ ($\\approx \\mathbf{208\\text{ dukát}}$).</p>

<p><strong>c)</strong> A két úton összesen $50 + 70 = 120$ utas utazott, és összesen $50 \\cdot 1650 + 70 \\cdot 1500 = 82\\,500 + 105\\,000 = 187\\,500\\text{ Ft}$-ot fizettek.</p>
<p>A súlyozott számtani átlag alapján egy jegy átlagára:</p>
<p>$$\\overline{x} = \\frac{187\\,500}{120} = \\mathbf{1562,5\\text{ Ft}}$$</p>
`
},
{
id: "2025-okt-emelt-08",
year: 2025,
season: "október",
part: "II",
problemNumber: 8,
title: "2025. október – II. rész, 8. feladat",
points: 16,

subtopics: ["analizis_elemei"],
image: null,

statementHtml: `
<p>A valós számok halmazán értelmezett $f$ másodfokú függvény zérushelyei $-3$ és $4$. Az $f$ grafikonja egy olyan parabola, amely az $y$ tengelyt a $(0; 6)$ pontban metszi.</p>
<ol type="a">
<li>Határozza meg a parabola egyenletét! <em>(5 pont)</em></li>
</ol>
<p>Adott a valós számok halmazán értelmezett $g(x) = 0,5x^{2} - 2x - 6$ függvény.</p>
<ol type="a" start="2">
<li>A $g$ grafikonjához érintőt húzunk az $x = 4$ abszcisszájú pontjában. Határozza meg az érintő egyenletét! <em>(4 pont)</em></li>
<li>Számítsa ki az $y = -2x + 2$ egyenletű egyenes és az $y = 0,5x^{2} - 2x - 6$ egyenletű parabola által határolt korlátos síkidom területét! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A megadott zérushelyek alapján a parabola egyenletét gyöktényezős alakban keressük: $y = a(x + 3)(x - 4)$ ($a \\neq 0$).</p>
<p>Mivel a parabola átmegy a $(0; 6)$ ponton, behelyettesítve $x = 0$-t és $y = 6$-ot:</p>
<p>$$6 = a \\cdot (0 + 3)(0 - 4) = -12a \\implies a = -0,5$$</p>
<p>A parabola egyenlete tehát $\\mathbf{y = -0,5(x + 3)(x - 4)}$ (kifejtve: $\\mathbf{y = -0,5x^{2} + 0,5x + 6}$).</p>

<p><strong>b)</strong> Az érintési pont ordinátája: $g(4) = 0,5 \\cdot 4^{2} - 2 \\cdot 4 - 6 = 8 - 8 - 6 = -6$, így az érintési pont $E(4; -6)$.</p>
<p>A $g$ függvény deriváltja: $g'(x) = x - 2$, így az érintő meredeksége az $x = 4$ helyen: $m = g'(4) = 4 - 2 = 2$.</p>
<p>Az érintő egyenlete: $y - (-6) = 2(x - 4)$, rendezve:</p>
<p>$$\\mathbf{y = 2x - 14}$$</p>

<p><strong>c)</strong> Határozzuk meg a két görbe metszéspontjainak első koordinátáját:</p>
<p>$$0,5x^{2} - 2x - 6 = -2x + 2 \\implies 0,5x^{2} = 8 \\implies x^{2} = 16 \\implies x_{1} = -4, \\quad x_{2} = 4$$</p>
<div style="text-align: center; margin: 14px 0;">
<svg viewBox="0 0 260 280" width="260" height="280" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Skála: origó (110, 140), 1 egység = 18px -->
<g stroke="currentColor" stroke-width="0.5" opacity="0.3">
<line x1="38" y1="20" x2="38" y2="260" />
<line x1="74" y1="20" x2="74" y2="260" />
<line x1="146" y1="20" x2="146" y2="260" />
<line x1="182" y1="20" x2="182" y2="260" />
<line x1="20" y1="68" x2="230" y2="68" />
<line x1="20" y1="104" x2="230" y2="104" />
<line x1="20" y1="176" x2="230" y2="176" />
<line x1="20" y1="212" x2="230" y2="212" />
</g>
<!-- Besatírozott terület x=-4 (38, -40) és x=4 (182, 248) között -->
<path d="M 38 -40 L 182 248 Q 110 392 38 -40 Z" fill="currentColor" fill-opacity="0.18" stroke="none" />
<!-- Parabola és egyenes -->
<path d="M 32 -72 Q 110 420 198 180" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="28" y1="-60" x2="195" y2="274" stroke="currentColor" stroke-width="1.8" />
<!-- Tengelyek -->
<g stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="140" x2="235" y2="140" />
<line x1="110" y1="15" x2="110" y2="270" />
</g>
<circle cx="38" cy="-40" r="3.5" fill="currentColor" />
<circle cx="182" cy="248" r="3.5" fill="currentColor" />
<g fill="currentColor" font-family="Arial, sans-serif" font-size="11">
<text x="38" y="153" text-anchor="middle">-4</text>
<text x="182" y="134" text-anchor="middle">4</text>
<text x="115" y="108">2</text>
<text x="96" y="252">-6</text>
</g>
</svg>
</div>
<p>A $[-4; 4]$ intervallumon az egyenes a parabola felett halad, így a közrezárt korlátos síkidom területe:</p>
<p>$$T = \\int_{-4}^{4} \\left((-2x + 2) - (0,5x^{2} - 2x - 6)\\right) \\mathrm{d}x = \\int_{-4}^{4} (-0,5x^{2} + 8) \\, \\mathrm{d}x$$</p>
<p>$$T = \\left[ -\\frac{0,5x^{3}}{3} + 8x \\right]_{-4}^{4} = \\left(-\\frac{32}{3} + 32\\right) - \\left(\\frac{32}{3} - 32\\right) = 64 - \\frac{64}{3} = \\mathbf{\\frac{128}{3}} \\quad (\\approx \\mathbf{42,67\\text{ területegység}})$$</p>
`
},
],

egyvaltozos_valos_fuggvenyek_es_transzformaciok: [
//Ide jönnek az egyváltozós valós függvények és transzformációk feladatok:
{
id: "2019-okt-emelt-08",
year: 2019,
season: "október",
part: "II",
problemNumber: 8,
title: "2019. október – II. rész, 8. feladat",
points: 16,

subtopics: ["egyvaltozos_valos_fuggvenyek_es_transzformaciok", "analizis_elemei", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>Egy kétszemélyes társasjátékot olyan négyzet alakú táblán játszanak, amelyet fehér és szürke mezőkre osztottak fel az ábra szerint.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 240" width="280" height="240" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Szürke csillag alakú belső rész: a: (1-x)^3, b: (x+1)^3, c: -(x+1)^3, d: (x-1)^3 -->
<!-- Képpontok: origó (140, 120), 1 egység = 85px -> (-1;1)=(55,35), (1;1)=(225,35), (1;-1)=(225,205), (-1;-1)=(55,205) -->
<path d="M 140 35
C 168.3 120, 196.7 120, 225 120
C 196.7 120, 168.3 120, 140 205
C 111.7 120, 83.3 120, 55 120
C 83.3 120, 111.7 120, 140 35 Z"
fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.8" />
<!-- Külső négyzet -->
<rect x="55" y="35" width="170" height="170" fill="none" stroke="currentColor" stroke-width="2" />
<!-- Tengelyek a négyzeten belül -->
<line x1="55" y1="120" x2="225" y2="120" stroke="currentColor" stroke-width="1" />
<line x1="140" y1="35" x2="140" y2="205" stroke="currentColor" stroke-width="1" />
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="13">
<text x="50" y="27" text-anchor="end">$(-1; 1)$</text>
<text x="230" y="27" text-anchor="start">$(1; 1)$</text>
<text x="50" y="218" text-anchor="end">$(-1; -1)$</text>
<text x="230" y="218" text-anchor="start">$(1; -1)$</text>
<text x="172" y="82" font-style="italic" font-size="15">a</text>
<text x="102" y="82" font-style="italic" font-size="15">b</text>
<text x="102" y="166" font-style="italic" font-size="15">c</text>
<text x="172" y="166" font-style="italic" font-size="15">d</text>
</g>
</svg>
</div>
<p>Ha a táblát egy olyan koordináta-rendszerbe helyezzük, amelyben a négyzet csúcsainak koordinátái $(1; 1)$, $(-1; 1)$, $(-1; -1)$, illetve $(1; -1)$, akkor ebben a koordináta-rendszerben az $a$ jelű ív egyenlete: $y = (1 - x)^3$, $0 \\le x \\le 1$. A tábla középpontosan és tengelyesen is szimmetrikus.</p>
<ol type="a">
<li>Írja fel a másik három (az ábrán $b$, $c$, illetve $d$ jelű) ív egyenletét is! <em>(4 pont)</em></li>
</ol>
<p>A társasjáték gyártója a $2\\text{ dm}$ oldalú tábla fehér színű részének bevonásához egy speciális anyagot használ. Ebből $1\\text{ kg}$ mennyiség $12\\text{ m}^2$ terület bevonásához elegendő.</p>
<ol type="a" start="2">
<li>Számítsa ki, hogy $4000$ darab tábla elkészítéséhez hány $\\text{kg}$ speciális anyag szükséges! <em>(5 pont)</em></li>
</ol>
<p>A kétszemélyes társasjátékban minden játszma csak valamelyik játékos győzelmével végződhet, döntetlen nincs. Minden játszmában $1$ pontot kap a győztes, a vesztes pedig $0$ pontot.</p>
<p>Anna és Bori nagyon szereti ezt a társasjátékot, sok játszmát lejátszottak már. Ha egymás ellen játszanak, akkor Anna $0{,}4$ valószínűséggel, Bori pedig $0{,}6$ valószínűséggel nyer meg egy játszmát. Egyik alkalommal megállapodnak, hogy addig játszanak újabb játszmákat, amíg valamelyikük először éri el a $10$ pontot (és így megnyeri a játékot).</p>
<ol type="a" start="3">
<li>Mennyi annak a valószínűsége, hogy Bori legfeljebb $12$ játszma után megnyeri a játékot? (Kezdéskor mindkettőjüknek $0$ pontja van.) <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A tengelyes és középpontos szimmetriák felhasználásával:</p>
<ul>
<li>A $b$ jelű ív az $a$ ív $y$ tengelyre vonatkozó tükörképe ($x \\mapsto -x$): $\\mathbf{y = (x + 1)^3, \\quad -1 \\le x \\le 0}$.</li>
<li>A $c$ jelű ív a $b$ ív $x$ tengelyre vonatkozó tükörképe ($y \\mapsto -y$): $\\mathbf{y = -(x + 1)^3, \\quad -1 \\le x \\le 0}$.</li>
<li>A $d$ jelű ív az $a$ ív $x$ tengelyre vonatkozó tükörképe ($y \\mapsto -y$, hiszen $-(1 - x)^3 = (x - 1)^3$): $\\mathbf{y = (x - 1)^3, \\quad 0 \\le x \\le 1}$.</li>
</ul>

<p><strong>b)</strong> A koordináta-rendszerben $1$ egység $1\\text{ dm}$-nek felel meg, így a teljes négyzet területe $2 \\cdot 2 = 4\\text{ dm}^2$. Az első síknegyedbe eső szürke rész területe:</p>
$$T_1 = \\int_{0}^{1} (1 - x)^3 \\, dx = \\left[-\\frac{(1 - x)^4}{4}\\right]_{0}^{1} = 0 - \\left(-\\frac{1}{4}\\right) = \\frac{1}{4}\\text{ dm}^2$$
<p>A négy egybevágó szürke rész területe összesen $4 \\cdot \\frac{1}{4} = 1\\text{ dm}^2$, így egy tábla fehér részének területe $4 - 1 = 3\\text{ dm}^2$.</p>
<p>A $4000$ darab tábla fehér részének együttes területe $4000 \\cdot 3 = 12\\,000\\text{ dm}^2 = 120\\text{ m}^2$. Ehhez $\\frac{120}{12} = \\mathbf{10\\text{ kg}}$ speciális anyag szükséges.</p>

<p><strong>c)</strong> Bori pontosan akkor nyeri meg a játékot legfeljebb $12$ játszma után, ha a végeredmény $10:0$, $10:1$ vagy $10:2$ lesz:</p>
<ul>
<li>$P(10:0) = 0{,}6^{10} \\approx 0{,}00605$;</li>
<li>$P(10:1)$: az első $10$ játszmából Bori $9$-et nyer, $1$-et veszít, és a $11.$ játszmát is ő nyeri:<br>
$P(10:1) = \\binom{10}{9} \\cdot 0{,}6^9 \\cdot 0{,}4 \\cdot 0{,}6 = 10 \\cdot 0{,}6^{10} \\cdot 0{,}4 \\approx 0{,}02419$;</li>
<li>$P(10:2)$: az első $11$ játszmából Bori $9$-et nyer, $2$-t veszít, és a $12.$ játszmát is ő nyeri:<br>
$P(10:2) = \\binom{11}{9} \\cdot 0{,}6^9 \\cdot 0{,}4^2 \\cdot 0{,}6 = 55 \\cdot 0{,}6^{10} \\cdot 0{,}4^2 \\approx 0{,}05321$.</li>
</ul>
<p>A keresett valószínűség ezen három eset valószínűségének összege:</p>
$$P = 0{,}6^{10} \\cdot (1 + 4 + 8{,}8) = 13{,}8 \\cdot 0{,}6^{10} \\approx \\mathbf{0{,}083} \\quad (8{,}3\\%)$$
`
},
{
id: "2020-okt-emelt-01",
year: 2020,
season: "október",
part: "I",
problemNumber: 1,
title: "2020. október – I. rész, 1. feladat",
points: 13,

subtopics: ["egyvaltozos_valos_fuggvenyek_es_transzformaciok", "fuggvenytan", "analizis_elemei"],
image: null,

statementHtml: `
<p>Adott két függvény:<br>
$f: ]0; 130[ \\to \\mathbb{R}$; $f(x) = 900 - 0{,}25(x - 60)^2$, illetve $g: ]0; 130[ \\to \\mathbb{R}$; $g(x) = 6{,}4x$.</p>
<ol type="a">
<li>Adja meg az $f$ zérushelyét! <em>(4 pont)</em></li>
<li>Számítsa ki az $f(20) - g(20)$ különbség értékét! <em>(3 pont)</em></li>
<li>Adja meg a $h: ]0; 130[ \\to \\mathbb{R}$; $h(x) = f(x) - g(x)$ függvény szélsőértékét (típusát, helyét és értékét)! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Oldjuk meg az $f(x) = 0$ egyenletet a $]0; 130[$ értelmezési tartományon:</p>
$$900 - 0{,}25(x - 60)^2 = 0 \\implies 0{,}25(x - 60)^2 = 900 \\implies (x - 60)^2 = 3600$$
<p>Ebből $x - 60 = 60 \\implies x_1 = 120$, vagy $x - 60 = -60 \\implies x_2 = 0$.</p>
<p>Mivel $0 \\notin ]0; 130[$, az $f$ függvény egyetlen zérushelye: $\\mathbf{x = 120}$.</p>

<p><strong>b)</strong> Helyettesítsük be az $x = 20$ értéket a két függvénybe:</p>
$$f(20) = 900 - 0{,}25(20 - 60)^2 = 900 - 0{,}25 \\cdot 1600 = 900 - 400 = 500$$
$$g(20) = 6{,}4 \\cdot 20 = 128$$
<p>A különbség értéke: $f(20) - g(20) = 500 - 128 = \\mathbf{372}$.</p>

<p><strong>c)</strong> Írjuk fel a $h(x)$ függvény hozzárendelési szabályát rendezett alakban:</p>
$$h(x) = 900 - 0{,}25(x^2 - 120x + 3600) - 6{,}4x = 900 - 0{,}25x^2 + 30x - 900 - 6{,}4x = -0{,}25x^2 + 23{,}6x$$
<p>A $h(x) = -0{,}25x(x - 94{,}4)$ másodfokú függvény főegyütthatója negatív ($a = -0{,}25 < 0$), grafikonja lefelé nyitott parabola, így <strong>maximuma</strong> van (minimuma a nyílt $]0; 130[$ intervallumon nincs).</p>
<p>A maximum helye a két zérushely ($0$ és $94{,}4$) számtani közepe (vagy $h'(x) = -0{,}5x + 23{,}6 = 0$ alapján):</p>
$$x_{\\max} = \\frac{0 + 94{,}4}{2} = \\mathbf{47{,}2} \\in ]0; 130[$$
<p>A maximum értéke:</p>
$$h(47{,}2) = -0{,}25 \\cdot 47{,}2^2 + 23{,}6 \\cdot 47{,}2 = -556{,}96 + 1113{,}92 = \\mathbf{556{,}96}$$
`
},
{
id: "2021-maj-emelt-05",
year: 2021,
season: "május",
part: "II",
problemNumber: 5,
title: "2021. május – II. rész, 5. feladat",
points: 16,

subtopics: ["egyvaltozos_valos_fuggvenyek_es_transzformaciok", "egyenletek_es_egyenlotlensegek", "valoszinusegszamitas"],
image: null,

statementHtml: `
<ol type="a">
<li>Határozza meg az $m$ valós szám összes lehetséges értékét úgy, hogy az alábbi kijelentés igaz legyen!<br>
<em>Az $x^2 - 2x + 4 = mx$ egyenletnek pontosan két különböző valós gyöke van.</em> <em>(6 pont)</em></li>
<li>Mutassa meg, hogy az alábbi kijelentés igaz!<br>
<em>Az $f: \\mathbb{R} \\to \\mathbb{R}$; $f(x) = \\frac{3}{(1 + \\cos x)^2 + 2}$ függvény értékkészlete az $\\left[\\frac{1}{2}; \\frac{3}{2}\\right]$ intervallum.</em> <em>(5 pont)</em></li>
<li>Tudjuk, hogy az $A, B, C$ kijelentések mindegyike $0{,}6$ valószínűséggel igaz és $0{,}4$ valószínűséggel hamis. Ebben az esetben mennyi annak a valószínűsége, hogy az $(A \\wedge B) \\vee C$ kijelentés igaz? <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Rendezzük nullára a másodfokú egyenletet:</p>
$$x^2 - (2 + m)x + 4 = 0$$
<p>Egy másodfokú egyenletnek pontosan akkor van két különböző valós gyöke, ha a diszkriminánsa szigorúan pozitív:</p>
$$D = (2 + m)^2 - 4 \\cdot 1 \\cdot 4 > 0$$
$$m^2 + 4m + 4 - 16 > 0 \\implies m^2 + 4m - 12 > 0$$
<p>Az $m^2 + 4m - 12 = 0$ egyenlet gyökei: $m_1 = -6$ és $m_2 = 2$. Mivel az $m \\mapsto m^2 + 4m - 12$ függvény grafikonja felfelé nyitott parabola, az egyenlőtlenség pontosan akkor teljesül, ha:</p>
$$\\mathbf{m < -6 \\quad \\text{vagy} \\quad m > 2} \\qquad \\left(m \\in ]-\\infty; -6[ \\cup ]2; +\\infty[\\right)$$

<p><strong>b)</strong> A koszinuszfüggvény értékkészlete a $[-1; 1]$ zárt intervallum, azaz minden $x \\in \\mathbb{R}$ esetén $-1 \\le \\cos x \\le 1$. Ebből lépésről lépésre becsüljük a nevezőt:</p>
$$0 \\le 1 + \\cos x \\le 2$$
<p>Mivel a nemnegatív számokon az $t \\mapsto t^2$ függvény szigorúan monoton növekvő:</p>
$$0 \\le (1 + \\cos x)^2 \\le 4$$
$$2 \\le (1 + \\cos x)^2 + 2 \\le 6$$
<p>Mivel a pozitív számok halmazán a reciprokfüggvény szigorúan monoton csökkenő, reciprokot véve és $3$-mal szorozva az egyenlőtlenségek iránya megfordul:</p>
$$\\frac{1}{6} \\le \\frac{1}{(1 + \\cos x)^2 + 2} \\le \\frac{1}{2} \\implies \\frac{3}{6} \\le \\frac{3}{(1 + \\cos x)^2 + 2} \\le \\frac{3}{2}$$
$$\\frac{1}{2} \\le f(x) \\le \\frac{3}{2}$$
<p>Mivel $f$ folytonos a teljes $\\mathbb{R}$ halmazon, és a szélsőértékeket felveszi (pl. $f(\\pi) = \\frac{3}{2}$ és $f(0) = \\frac{1}{2}$), a Bolzano–Darboux-tétel miatt a köztes értékeket is felveszi, így értékkészlete valóban a $\\mathbf{\\left[\\frac{1}{2}; \\frac{3}{2}\\right]}$ intervallum.</p>

<p><strong>c)</strong> Az események függetlenségét feltételezve használjuk a komplementer eseményt. Az $(A \\wedge B) \\vee C$ kijelentés pontosan akkor hamis, ha $A \\wedge B$ is hamis és $C$ is hamis.</p>
<ul>
<li>Annál a valószínűsége, hogy $A \\wedge B$ igaz: $P(A \\wedge B) = 0{,}6 \\cdot 0{,}6 = 0{,}36$, így annak valószínűsége, hogy hamis: $1 - 0{,}36 = 0{,}64$.</li>
<li>Annak valószínűsége, hogy $C$ hamis: $0{,}4$.</li>
</ul>
<p>Így annak valószínűsége, hogy az összetett kijelentés hamis: $0{,}64 \\cdot 0{,}4 = 0{,}256$. Tehát annak a valószínűsége, hogy az $(A \\wedge B) \\vee C$ kijelentés igaz:</p>
$$P = 1 - 0{,}256 = \\mathbf{0{,}744}$$
`
},
{
id: "2023-okt-emelt-07",
year: 2023,
season: "október",
part: "II",
problemNumber: 7,
title: "2023. október – II. rész, 7. feladat",
points: 16,

subtopics: ["egyvaltozos_valos_fuggvenyek_es_transzformaciok", "analizis_elemei", "sorozatok_es_penzugyi_matematika", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Egy bizonyos fenyőfa (méterben mért) várható magasságának becslésére az alábbi képletet használják:</p>
<p>$$h(t) = \\frac{30}{1 + 59 \\cdot 0,905^{t}}$$</p>
<p>ahol $t$ a megfigyelés kezdetétől eltelt idő években számítva.</p>
<ol type="a">
<li>Hány méter magas volt a fa a megfigyelés kezdetekor? <em>(2 pont)</em></li>
<li>A megfigyelés kezdetétől számítva hány év múlva lesz a fa $10\\text{ méter}$ magas? <em>(5 pont)</em></li>
<li>Számítsa ki az $\\{a_{n}\\}$ sorozat határértékét, ha $a_{n} = \\frac{30}{1 + 59 \\cdot 0,905^{n}}$! <em>(3 pont)</em></li>
</ol>
<p>Különleges facsemeték neveléséhez egy téglalap alakú részt akarnak elkeríteni. A téglalap két szomszédos oldala természetes határokkal védhető, ezért csak a másik két oldalon kell kerítést építeni. A környezeti adottságok miatt a kerítés építési költsége a két oldalon különböző: az egyik oldalon $5\\text{ ezer Ft/m}$, a másik oldalon pedig $10\\text{ ezer Ft/m}$. A kerítés építésére összesen $400\\text{ ezer Ft}$ áll rendelkezésre.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 190" width="320" height="190" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Természetes határ (hullámos vonalak balra és felül) -->
<path d="M 60 35 Q 85 27 110 35 T 160 35 T 210 35 T 250 35" fill="none" stroke="currentColor" stroke-width="1.8" />
<path d="M 60 35 Q 52 55 60 75 T 60 115 T 60 145" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Kerítés (jobbra és alul) -->
<polyline points="250,35 250,145 60,145" fill="none" stroke="currentColor" stroke-width="2.5" />
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="155" y="20" text-anchor="middle">természetes határ</text>
<text x="155" y="92" text-anchor="middle" font-size="14">ültetvény</text>
<text x="260" y="92" text-anchor="start">kerítés</text>
<text x="155" y="165" text-anchor="middle">kerítés</text>
</g>
</svg>
</div>
<ol type="a" start="4">
<li>Hogyan kell megválasztani a két kerítésszakasz hosszát, hogy a rendelkezésre álló összegből a legnagyobb területű ültetvényt lehessen elkeríteni? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A megfigyelés kezdetekor $t = 0$, így a fa magassága:</p>
<p>$$h(0) = \\frac{30}{1 + 59 \\cdot 0,905^{0}} = \\frac{30}{1 + 59 \\cdot 1} = \\frac{30}{60} = \\mathbf{0,5\\text{ m}}$$</p>

<p><strong>b)</strong> Oldjuk meg a $h(t) = 10$ exponenciális egyenletet:</p>
<p>$$10 = \\frac{30}{1 + 59 \\cdot 0,905^{t}} \\implies 1 + 59 \\cdot 0,905^{t} = 3 \\implies 59 \\cdot 0,905^{t} = 2 \\implies 0,905^{t} = \\frac{2}{59}$$</p>
<p>Vegyük mindkét oldal tízes alapú logaritmusát:</p>
<p>$$t = \\log_{0,905} \\frac{2}{59} = \\frac{\\lg \\frac{2}{59}}{\\lg 0,905} \\approx \\mathbf{33,9\\text{ év}}$$</p>
<p>Tehát a megfigyelés kezdetétől számítva körülbelül $\\mathbf{34\\text{ év}}$ múlva lesz a fa $10\\text{ méter}$ magas.</p>

<p><strong>c)</strong> Mivel $|0,905| < 1$, ezért a $\\{0,905^{n}\\}$ mértani sorozat konvergens, és $\\lim_{n \\to \\infty} 0,905^{n} = 0$. A határértékre vonatkozó műveleti szabályok alapján:</p>
<p>$$\\lim_{n \\to \\infty} a_{n} = \\lim_{n \\to \\infty} \\frac{30}{1 + 59 \\cdot 0,905^{n}} = \\frac{30}{1 + 59 \\cdot 0} = \\mathbf{30}$$</p>

<p><strong>d)</strong> Jelölje az $5\\text{ ezer Ft/m}$ költségű kerítésszakasz hosszát $x\\text{ m}$, a $10\\text{ ezer Ft/m}$ költségű szakasz hosszát pedig $y\\text{ m}$ ($x, y > 0$). A költségkeretből adódó feltétel:</p>
<p>$$5x + 10y = 400 \\implies y = 40 - 0,5x \\quad (0 < x < 80)$$</p>
<p>Az ültetvény területe $x$ függvényében ($\\text{m}^{2}$-ben):</p>
<p>$$T(x) = x \\cdot y = x(40 - 0,5x) = -0,5x^{2} + 40x$$</p>
<p>Teljes négyzetté alakítással (vagy deriválással: $T'(x) = -x + 40 = 0$):</p>
<p>$$T(x) = -0,5(x^{2} - 80x) = -0,5(x - 40)^{2} + 800$$</p>
<p>A függvénynek $x = 40$ esetén van maximuma (ekkor $T_{\\max} = 800\\text{ m}^{2}$), amelyhez $y = 40 - 0,5 \\cdot 40 = 20$ tartozik.</p>
<p>Tehát az $5\\text{ ezer Ft/m}$ költségű kerítésszakaszt $\\mathbf{40\\text{ m}}$ hosszúra, a $10\\text{ ezer Ft/m}$ költségű szakaszt pedig $\\mathbf{20\\text{ m}}$ hosszúra kell választani.</p>
`
},
],

fuggvenytan: [
//Ide jönnek a függvénytan feladatok:
],

sorozatok_es_penzugyi_matematika: [
//Ide jönnek a sorozatok és pénzügyi matematika feladatok:
{
id: "2019-maj-emelt-02",
year: 2019,
season: "május",
part: "I",
problemNumber: 2,
title: "2019. május – I. rész, 2. feladat",
points: 13,

subtopics: ["sorozatok_es_penzugyi_matematika", "leiro_statisztika", "kombinatorika"],
image: null,

statementHtml: `
<ol type="a">
<li>Egy mértani sorozat negyedik tagja $12$, a kilencedik tagja $384$.<br>
Számítsa ki a sorozat első hat tagjának az átlagát, és az átlagtól mért átlagos abszolút eltérését! <em>(6 pont)</em></li>
<li>Hány olyan pozitív egész szám van, amelyben a számjegyek szorzata és összege is $12$? <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A mértani sorozat $a_4 = 12$ és $a_9 = 384$ tagjaiból a hányados:</p>
$$q^5 = \\frac{a_9}{a_4} = \\frac{384}{12} = 32 \\implies q = 2$$
<p>Ebből $a_1 = \\frac{a_4}{q^3} = \\frac{12}{8} = 1{,}5$, így a sorozat első hat tagja: $1{,}5; \\; 3; \\; 6; \\; 12; \\; 24; \\; 48$.</p>
<p>Az első hat tag átlaga:</p>
$$\\bar{x} = \\frac{1{,}5 + 3 + 6 + 12 + 24 + 48}{6} = \\frac{94{,}5}{6} = \\mathbf{15{,}75}$$
<p>Az átlagtól mért átlagos abszolút eltérés:</p>
$$d = \\frac{|1{,}5 - 15{,}75| + |3 - 15{,}75| + |6 - 15{,}75| + |12 - 15{,}75| + |24 - 15{,}75| + |48 - 15{,}75|}{6}$$
$$d = \\frac{14{,}25 + 12{,}75 + 9{,}75 + 3{,}75 + 8{,}25 + 32{,}25}{6} = \\frac{81}{6} = \\mathbf{13{,}5}$$

<p><strong>b)</strong> A $12$ háromféleképpen írható fel $1$-nél nagyobb számjegyek szorzataként: $12 = 6 \\cdot 2 = 4 \\cdot 3 = 3 \\cdot 2 \\cdot 2$. Ahhoz, hogy a számjegyek összege is $12$ legyen, megfelelő számú $1$-es számjegyet kell melléjük írnunk:</p>
<ul>
<li><strong>$6$, $2$ és négy darab $1$-es</strong> ($6 + 2 + 4 \\cdot 1 = 12$): a $6$ számjegy ismétléses permutációinak száma $\\frac{6!}{4!} = 6 \\cdot 5 = \\mathbf{30}$;</li>
<li><strong>$4$, $3$ és öt darab $1$-es</strong> ($4 + 3 + 5 \\cdot 1 = 12$): a $7$ számjegy ismétléses permutációinak száma $\\frac{7!}{5!} = 7 \\cdot 6 = \\mathbf{42}$;</li>
<li><strong>$3$, két darab $2$-es és öt darab $1$-es</strong> ($3 + 2 + 2 + 5 \\cdot 1 = 12$): a $8$ számjegy ismétléses permutációinak száma $\\frac{8!}{2! \\cdot 5!} = \\frac{8 \\cdot 7 \\cdot 6}{2} = \\mathbf{168}$.</li>
</ul>
<p>Összesen tehát $30 + 42 + 168 = \\mathbf{240}$ ilyen pozitív egész szám van.</p>
`
},
{
id: "2021-okt-emelt-05",
year: 2021,
season: "október",
part: "II",
problemNumber: 5,
title: "2021. október – II. rész, 5. feladat",
points: 16,

subtopics: ["sorozatok_es_penzugyi_matematika", "leiro_statisztika", "analizis_elemei"],
image: null,

statementHtml: `
<p>Tekintsük az $(a_n)$ sorozatot: $a_1 = \\binom{2}{2} = 1$; $a_2 = \\binom{3}{2} = 3$; $a_3 = \\binom{4}{2} = 6$ és így tovább, $a_n = \\binom{n+1}{2}$ ($n \\in \\mathbb{N}^+$).</p>
<ol type="a">
<li>Számítsa ki az $(a_n)$ sorozat első öt tagjából álló számsokaság átlagát és szórását! <em>(4 pont)</em></li>
<li>A fenti $(a_n)$ sorozatból képezzük a $(b_n)$ sorozatot: $b_n = \\frac{a_{n+1}}{a_n}$. Mennyi a $(b_n)$ sorozat határértéke? <em>(4 pont)</em></li>
</ol>
<p>A $(c_n)$ számtani sorozat differenciája $0{,}25$. A sorozat első $n$ tagjának összege $100$, első $2n$ tagjának összege $300$ ($n \\in \\mathbb{N}^+$).</p>
<ol type="a" start="3">
<li>Határozza meg $n$ értékét! <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A sorozat első öt tagja: $a_1 = 1$, $a_2 = 3$, $a_3 = 6$, $a_4 = \\binom{5}{2} = 10$, $a_5 = \\binom{6}{2} = 15$.</p>
<p>A számsokaság átlaga:</p>
$$\\overline{x} = \\frac{1 + 3 + 6 + 10 + 15}{5} = \\frac{35}{5} = \\mathbf{7}$$
<p>A szórás:</p>
$$\\sigma = \\sqrt{\\frac{(1 - 7)^2 + (3 - 7)^2 + (6 - 7)^2 + (10 - 7)^2 + (15 - 7)^2}{5}} = \\sqrt{\\frac{36 + 16 + 1 + 9 + 64}{5}} = \\sqrt{\\frac{126}{5}} = \\sqrt{25{,}2} \\approx \\mathbf{5{,}02}$$

<p><strong>b)</strong> Írjuk fel $b_n$ általános tagját:</p>
$$b_n = \\frac{a_{n+1}}{a_n} = \\frac{\\binom{n+2}{2}}{\\binom{n+1}{2}} = \\frac{\\frac{(n+2)(n+1)}{2}}{\\frac{(n+1)n}{2}} = \\frac{n+2}{n} = 1 + \\frac{2}{n}$$
<p>Mivel $\\lim_{n \\to \\infty} \\frac{2}{n} = 0$, a $(b_n)$ sorozat határértéke:</p>
$$\\lim_{n \\to \\infty} b_n = 1 + 0 = \\mathbf{1}$$

<p><strong>c)</strong> Írjuk fel a számtani sorozat összegképletét az első $n$ és az első $2n$ tagra ($d = 0{,}25$):</p>
$$S_n = \\frac{2c_1 + (n - 1) \\cdot 0{,}25}{2} \\cdot n = 100 \\implies 2c_1 n + 0{,}25n^2 - 0{,}25n = 200$$
$$S_{2n} = \\frac{2c_1 + (2n - 1) \\cdot 0{,}25}{2} \\cdot 2n = 300 \\implies 2c_1 n + 0{,}5n^2 - 0{,}25n = 300$$
<p>Vonjuk ki az első egyenletet a másodikból:</p>
$$0{,}25n^2 = 100 \\implies n^2 = 400$$
<p>Mivel $n \\in \\mathbb{N}^+$, csak a pozitív gyök jöhet szóba, így $\\mathbf{n = 20}$.</p>
<p><em>Ellenőrzés:</em> $n = 20$ esetén $c_1 = 2{,}625$, amivel $S_{20} = \\frac{2 \\cdot 2{,}625 + 19 \\cdot 0{,}25}{2} \\cdot 20 = 100$ és $S_{40} = \\frac{2 \\cdot 2{,}625 + 39 \\cdot 0{,}25}{2} \\cdot 40 = 300$ valóban teljesül.</p>
`
},
{
id: "2019-okt-emelt-07",
year: 2019,
season: "október",
part: "II",
problemNumber: 7,
title: "2019. október – II. rész, 7. feladat",
points: 16,

subtopics: ["sorozatok_es_penzugyi_matematika", "kombinatorika", "egyenletek_es_egyenlotlensegek"],
image: null,

statementHtml: `
<ol type="a">
<li>Igazolja, hogy nincs olyan $2$-nél nagyobb $n$ egész szám, melyre $\\binom{n}{1}$, $\\binom{n}{2}$ és $\\binom{n}{3}$ (ebben a sorrendben) egy mértani sorozat egymást követő tagjai! <em>(7 pont)</em></li>
<li>Határozza meg azokat az $5$-nél nagyobb $n$ egész számokat, melyekre $\\binom{n}{4}$, $\\binom{n}{5}$ és $\\binom{n}{6}$ (ebben a sorrendben) egy számtani sorozat egymást követő tagjai! <em>(9 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> <strong>Indirekt bizonyítás:</strong> Tegyük fel, hogy létezik olyan $n > 2$ egész szám, amelyre a három binomiális együttható mértani sorozatot alkot. Ekkor a középső tag négyzete megegyezik a két szélső tag szorzatával:</p>
$$\\binom{n}{1} \\cdot \\binom{n}{3} = \\binom{n}{2}^2$$
<p>Fejtsük ki a binomiális együtthatókat:</p>
$$n \\cdot \\frac{n(n - 1)(n - 2)}{6} = \\left(\\frac{n(n - 1)}{2}\\right)^2 = \\frac{n^2(n - 1)^2}{4}$$
<p>Mivel $n > 2$, ezért $n^2(n - 1) \\ne 0$, így mindkét oldalt eloszthatjuk $n^2(n - 1)$-gyel:</p>
$$\\frac{n - 2}{6} = \\frac{n - 1}{4} \\implies 2(n - 2) = 3(n - 1) \\implies 2n - 4 = 3n - 3 \\implies n = -1$$
<p>Ez ellentmond az $n > 2$ feltételnek, tehát valóban nincs ilyen $n$ egész szám.</p>

<p><strong>b)</strong> A számtani sorozat tulajdonsága alapján a két szélső tag összege a középső tag kétszerese:</p>
$$\\binom{n}{4} + \\binom{n}{6} = 2\\binom{n}{5}$$
<p>Írjuk fel a binomiális együtthatókat faktoriálisokkal:</p>
$$\\frac{n!}{(n - 4)! \\cdot 4!} + \\frac{n!}{(n - 6)! \\cdot 6!} = 2 \\cdot \\frac{n!}{(n - 5)! \\cdot 5!}$$
<p>Osszuk el mindkét oldalt $n!$-sal és szorozzuk meg $6! = 720$-szal:</p>
$$\\frac{30}{(n - 4)!} + \\frac{1}{(n - 6)!} = \\frac{12}{(n - 5)!}$$
<p>Mivel $n > 5$, ezért $(n - 4)! = (n - 4)(n - 5) \\cdot (n - 6)! > 0$. Szorozzuk meg mindkét oldalt $(n - 4)!$-sal:</p>
$$30 + (n - 4)(n - 5) = 12(n - 4)$$
<p>A zárójeleket felbontva és nullára rendezve:</p>
$$30 + n^2 - 9n + 20 = 12n - 48 \\implies n^2 - 21n + 98 = 0$$
<p>A másodfokú egyenlet gyökei: $(n - 7)(n - 14) = 0$, ahonnan $\\mathbf{n_1 = 7}$ és $\\mathbf{n_2 = 14}$.</p>
<p>Ellenőrzés: $n = 7$ esetén a tagok $35, 21, 7$ ($d = -14$); $n = 14$ esetén pedig $1001, 2002, 3003$ ($d = 1001$). Mindkét érték megfelelő.</p>
`
},
{
id: "2020-maj-emelt-01",
year: 2020,
season: "május",
part: "I",
problemNumber: 1,
title: "2020. május – I. rész, 1. feladat",
points: 11,

subtopics: ["sorozatok_es_penzugyi_matematika", "egyenletek_es_egyenlotlensegek"],
image: null,

statementHtml: `
<p>Az $\\{a_n\\}$ számtani sorozat első és harmadik tagjának összege $26$, a második és negyedik tagjának összege pedig $130$.</p>
<ol type="a">
<li>Adja meg a sorozat ötödik tagját! <em>(5 pont)</em></li>
</ol>
<p>Az $\\{b_n\\}$ mértani sorozat első és harmadik tagjának összege $26$, a második és negyedik tagjának összege pedig $130$.</p>
<ol type="a" start="2">
<li>Adja meg a sorozat ötödik tagját! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A számtani sorozat tulajdonsága alapján bármely tag a két szomszédjának számtani közepe, így:</p>
$$a_2 = \\frac{a_1 + a_3}{2} = \\frac{26}{2} = 13 \\quad \\text{és} \\quad a_3 = \\frac{a_2 + a_4}{2} = \\frac{130}{2} = 65$$
<p>Ebből a sorozat differenciája: $d = a_3 - a_2 = 65 - 13 = 52$.</p>
<p>A sorozat ötödik tagja tehát:</p>
$$a_5 = a_3 + 2d = 65 + 2 \\cdot 52 = \\mathbf{169}$$

<p><strong>b)</strong> A mértani sorozat definíciója alapján $b_2 = b_1 q$, $b_3 = b_1 q^2$ és $b_4 = b_1 q^3$ ($b_1 \\ne 0, q \\ne 0$). A feladat feltételeiből:</p>
$$\\begin{cases} b_1(1 + q^2) = 26 \\\\ b_1 q(1 + q^2) = 130 \\end{cases}$$
<p>Mivel $1 + q^2 > 0$ és $b_1 \\ne 0$, osszuk el a második egyenletet az elsővel:</p>
$$q = \\frac{130}{26} = 5$$
<p>Visszahelyettesítve az első egyenletbe: $b_1(1 + 25) = 26 \\implies b_1 = 1$. A mértani sorozat ötödik tagja tehát:</p>
$$b_5 = b_1 q^4 = 1 \\cdot 5^4 = \\mathbf{625}$$
`
},
{
id: "2020-okt-emelt-06",
year: 2020,
season: "október",
part: "II",
problemNumber: 6,
title: "2020. október – II. rész, 6. feladat",
points: 16,

subtopics: ["sorozatok_es_penzugyi_matematika", "analizis_elemei", "valos_szamok_hatvany_gyok_logaritmus"],
image: null,

statementHtml: `
<p>Egyes kutatók szerint a városokban az influenzával fertőzött betegek száma a</p>
$$B(t) = \\frac{L}{1 + \\left(\\frac{L}{B_0} - 1\\right) \\cdot 0{,}75^t}$$
<p>formula szerint alakul. A képletben $t$ az influenzajárvány kezdetétől eltelt idő napokban kifejezve ($0 \\le t < 30$), $L$ a város lakosainak száma, $B_0$ pedig a járvány kezdetekor a fertőzött betegek száma a városban ($0 < B_0 < L$).</p>
<p>Egy nagyvárosban $L = 1{,}5\\text{ millió}$, $B_0 = 1000$.</p>
<ol type="a">
<li>A modell szerint hány fertőzött betegre lehet számítani ebben a városban a járvány kezdete után $5$ nappal? <em>(3 pont)</em></li>
<li>Hány nap múlva lesz a város lakosainak $10\\%$-a fertőzött beteg a modell szerint? <em>(6 pont)</em></li>
<li>Igazolja, hogy ha $L$ és $K$ adott pozitív számok, $n \\in \\mathbb{N}^+$, akkor a $b_n = \\frac{L}{1 + K \\cdot 0{,}75^n}$ képlettel megadott sorozat korlátos, szigorúan monoton növekedő, és $\\lim_{n \\to \\infty} b_n = L$. <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Helyettesítsük be a $t = 5$, $L = 1\\,500\\,000$ és $B_0 = 1000$ adatokat a képletbe:</p>
$$B(5) = \\frac{1\\,500\\,000}{1 + \\left(\\frac{1\\,500\\,000}{1000} - 1\\right) \\cdot 0{,}75^5} = \\frac{1\\,500\\,000}{1 + 1499 \\cdot 0{,}75^5} \\approx 4204{,}98$$
<p>A járvány kezdete után $5$ nappal körülbelül $\\mathbf{4205}$ (vagy $\\mathbf{4200}$) fertőzött betegre lehet számítani.</p>

<p><strong>b)</strong> A város lakosainak $10\\%$-a $150\\,000$ fő. Oldjuk meg a $B(t) = 150\\,000$ egyenletet:</p>
$$\\frac{1\\,500\\,000}{1 + 1499 \\cdot 0{,}75^t} = 150\\,000$$
$$1 + 1499 \\cdot 0{,}75^t = 10 \\implies 1499 \\cdot 0{,}75^t = 9 \\implies 0{,}75^t = \\frac{9}{1499}$$
<p>Mindkét oldal tízes alapú logaritmusát véve:</p>
$$t \\cdot \\lg 0{,}75 = \\lg\\left(\\frac{9}{1499}\\right) \\implies t = \\frac{\\lg\\frac{9}{1499}}{\\lg 0{,}75} \\approx 17{,}78$$
<p>Tehát körülbelül $\\mathbf{18\\text{ nap}}$ múlva lesz a város lakosainak $10\\%$-a fertőzött.</p>

<p><strong>c)</strong> Vizsgáljuk a $b_n = \\frac{L}{1 + K \\cdot 0{,}75^n}$ ($L, K > 0$, $n \\in \\mathbb{N}^+$) sorozat tulajdonságait:</p>
<ul>
<li><strong>Korlátosság:</strong> Mivel $L > 0$, $K > 0$ és $0{,}75^n > 0$, a tört számlálója és nevezője is pozitív, így $b_n > 0$ minden $n \\in \\mathbb{N}^+$-ra (a $0$ alsó korlát). Másrészt a nevezőre $1 + K \\cdot 0{,}75^n > 1$, ezért $b_n = \\frac{L}{1 + K \\cdot 0{,}75^n} < L$ minden $n \\in \\mathbb{N}^+$-ra (az $L$ felső korlát). A sorozat tehát alulról és felülről is korlátos.</li>
<li><strong>Szigorú monotonitás:</strong> A $0 < 0{,}75 < 1$ alapú exponenciális sorozat szigorúan monoton csökkenő, így minden $n \\in \\mathbb{N}^+$-ra $0{,}75^{n+1} < 0{,}75^n$. Mivel $K > 0$, ezért $1 + K \\cdot 0{,}75^{n+1} < 1 + K \\cdot 0{,}75^n$. Pozitív nevezők esetén a kisebb nevezőjű tört nagyobb, így ($L > 0$ miatt):
$$b_{n+1} = \\frac{L}{1 + K \\cdot 0{,}75^{n+1}} > \\frac{L}{1 + K \\cdot 0{,}75^n} = b_n$$
tehát a sorozat szigorúan monoton növekedő.
</li>
<li><strong>Határérték:</strong> Mivel $|0{,}75| < 1$, ezért $\\lim_{n \\to \\infty} 0{,}75^n = 0$. A határértékre vonatkozó műveleti szabályok alapján:
$$\\lim_{n \\to \\infty} b_n = \\frac{L}{1 + K \\cdot 0} = \\mathbf{L}$$
</li>
</ul>
`
},
{
id: "2021-maj-emelt-03",
year: 2021,
season: "május",
part: "I",
problemNumber: 3,
title: "2021. május – I. rész, 3. feladat",
points: 13,

subtopics: ["sorozatok_es_penzugyi_matematika", "egyenletek_es_egyenlotlensegek"],
image: null,

statementHtml: `
<p>Van egy részvénycsomagunk, amely $6600\\text{ Ft}$-os és $4800\\text{ Ft}$-os névértékű részvényeket tartalmaz. A részvényeink névértékének összege $131\\,400\\text{ Ft}$.</p>
<p>Ha a $4800\\text{ Ft}$-os névértékű részvényeink harmadát $6600\\text{ Ft}$-osra cserélnénk, akkor a névértékek összege $140\\,400\\text{ Ft}$-ra növekedne.</p>
<ol type="a">
<li>Hány darab részvényünk van az egyes fajtákból? <em>(6 pont)</em></li>
</ol>
<p>Van két, most induló hosszú távú befektetésünk is. Az egyiknél $500\\,000$ forint a befektetett összeg, amely havi $1\\%$-os kamatos kamattal növekszik. A másik – magasabb hozamú, de kockázatosabb – üzletbe $450\\,000$ forintot fektettünk; ez az összeg havi $1{,}3\\%$-os kamatos kamattal növekszik.</p>
<ol type="a" start="2">
<li>Hányadik hónap végén lesz először több pénz a második befektetésünkben, ha a kamatfeltételek közben nem változnak? <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelölje $x$ a $6600\\text{ Ft}$-os, $y$ pedig a $4800\\text{ Ft}$-os részvények darabszámát. A feladat szövege alapján az alábbi egyenletrendszert írhatjuk fel:</p>
$$\\begin{cases} 6600x + 4800y = 131\\,400 \\\\ 6600\\left(x + \\frac{y}{3}\\right) + 4800 \\cdot \\frac{2}{3}y = 140\\,400 \\end{cases}$$
<p>A második egyenletet kibontva: $6600x + 2200y + 3200y = 140\\,400$, azaz $6600x + 5400y = 140\\,400$.</p>
<p>Vonjuk ki az első egyenletet a másodikból:</p>
$$600y = 9000 \\implies y = 15$$
<p>Visszahelyettesítve az első egyenletbe:</p>
$$6600x + 4800 \\cdot 15 = 131\\,400 \\implies 6600x + 72\\,000 = 131\\,400 \\implies 6600x = 59\\,400 \\implies x = 9$$
<p>Tehát $\\mathbf{9\\text{ db } 6600\\text{ Ft-os}}$ és $\\mathbf{15\\text{ db } 4800\\text{ Ft-os}}$ részvényünk van.</p>

<p><strong>b)</strong> Jelölje $n$ az eltelt hónapok számát ($n \\in \\mathbb{N}^+$). Az $n$-edik hónap végén a két befektetés értéke:</p>
<ul>
<li>Első befektetés: $500\\,000 \\cdot 1{,}01^n\\text{ Ft}$</li>
<li>Második befektetés: $450\\,000 \\cdot 1{,}013^n\\text{ Ft}$</li>
</ul>
<p>A feltétel szerint:</p>
$$450\\,000 \\cdot 1{,}013^n > 500\\,000 \\cdot 1{,}01^n$$
<p>Osszuk el mindkét oldalt a pozitív $450\\,000 \\cdot 1{,}01^n$ kifejezéssel:</p>
$$\\left(\\frac{1{,}013}{1{,}01}\\right)^n > \\frac{500\\,000}{450\\,000} = \\frac{10}{9}$$
<p>Mivel a tízes alapú logaritmusfüggvény szigorúan monoton növekvő, vegyük mindkét oldal logaritmusát:</p>
$$n \\cdot \\lg\\left(\\frac{1{,}013}{1{,}01}\\right) > \\lg\\left(\\frac{10}{9}\\right)$$
<p>Mivel $\\frac{1{,}013}{1{,}01} > 1$, ezért $\\lg\\left(\\frac{1{,}013}{1{,}01}\\right) > 0$, így ezzel osztva az egyenlőtlenség iránya változatlan marad:</p>
$$n > \\frac{\\lg\\frac{10}{9}}{\\lg\\frac{1{,}013}{1{,}01}} \\approx \\frac{0{,}045757}{0{,}001288} \\approx 35{,}53$$
<p>Mivel $n$ pozitív egész szám, a legkisebb megfelelő érték $n = 36$, tehát a $\\mathbf{36.\\text{ hónap}}$ végén lesz először több pénz a második befektetésben.</p>
`
},
{
id: "2022-maj-emelt-02",
year: 2022,
season: "május",
part: "I",
problemNumber: 2,
title: "2022. május – I. rész, 2. feladat",
points: 13,

subtopics: ["sorozatok_es_penzugyi_matematika"],
image: null,

statementHtml: `
<ol type="a">
<li>Egy számtani sorozat első tagja $5$, differenciája $3$, az első $n$ tag összege pedig $4900$. Határozza meg $n$ értékét! <em>(5 pont)</em></li>
<li>Egy mértani sorozat első és második tagjának összege $6$, harmadik és negyedik tagjának összege pedig $96$. Adja meg a sorozat első tagját és hányadosát! <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A számtani sorozat első $n$ tagjának összegképletét használva ($a_{1} = 5$, $d = 3$):</p>
<p>$$S_{n} = \\frac{2a_{1} + (n - 1)d}{2} \\cdot n = \\frac{10 + 3(n - 1)}{2} \\cdot n = 4900$$</p>
<p>Rendezzük másodfokú egyenletté:</p>
<p>$$(3n + 7)n = 9800 \\implies 3n^{2} + 7n - 9800 = 0$$</p>
<p>A megoldóképlettel:</p>
<p>$$n_{1,2} = \\frac{-7 \\pm \\sqrt{49 - 4 \\cdot 3 \\cdot (-9800)}}{6} = \\frac{-7 \\pm \\sqrt{117\\,649}}{6} = \\frac{-7 \\pm 343}{6}$$</p>
<p>Innen $n_{1} = \\frac{336}{6} = 56$ és $n_{2} = -\\frac{350}{6} \\approx -58,3$. Mivel $n$ pozitív egész szám, az egyetlen megoldás: $\\mathbf{n = 56}$.</p>

<p><strong>b)</strong> Jelölje a mértani sorozat első tagját $a_{1}$, hányadosát pedig $q$. A feltételek szerint:</p>
<p>$$\\begin{cases} a_{1} + a_{1}q = 6 \\\\ a_{1}q^{2} + a_{1}q^{3} = 96 \\end{cases}$$</p>
<p>Emeljük ki a második egyenlet bal oldalából $q^{2}$-et: $q^{2}(a_{1} + a_{1}q) = 96$. Helyettesítsük be az első egyenletet ($a_{1} + a_{1}q = 6$):</p>
<p>$$6q^{2} = 96 \\implies q^{2} = 16 \\implies q_{1} = 4 \\quad \\text{vagy} \\quad q_{2} = -4$$</p>
<ul>
<li><strong>I. eset ($\\mathbf{q = 4}$):</strong> $a_{1} + 4a_{1} = 6 \\implies 5a_{1} = 6 \\implies \\mathbf{a_{1} = \\frac{6}{5}}$ ($\\mathbf{1,2}$).</li>
<li><strong>II. eset ($\\mathbf{q = -4}$):</strong> $a_{1} - 4a_{1} = 6 \\implies -3a_{1} = 6 \\implies \\mathbf{a_{1} = -2}$.</li>
</ul>
<p>Behelyettesítéssel ellenőrizve mindkét számpár kielégíti a feltételeket.</p>
`
},
{
id: "2023-maj-emelt-04",
year: 2023,
season: "május",
part: "I",
problemNumber: 4,
title: "2023. május – I. rész, 4. feladat",
points: 12,

subtopics: ["sorozatok_es_penzugyi_matematika"],
image: null,

statementHtml: `
<p>Egy számtani sorozat $20$. tagja $108$. A sorozat első $20$ tagjának összege $1115$.</p>
<ol type="a">
<li>Számítsa ki a sorozat első tagját és differenciáját! <em>(5 pont)</em></li>
</ol>
<p>Egy mértani sorozat első tagja $3$, és hányadosa is $3$. A sorozat első $n$ tagjának szorzata $3^{435}$.</p>
<ol type="a" start="2">
<li>Számítsa ki $n$ értékét! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A számtani sorozat első $20$ tagjának összegképletéből ($a_{20} = 108$):</p>
<p>$$S_{20} = \\frac{a_{1} + a_{20}}{2} \\cdot 20 = (a_{1} + 108) \\cdot 10 = 1115$$</p>
<p>$$a_{1} + 108 = 111,5 \\implies \\mathbf{a_{1} = 3,5}$$</p>
<p>A $20$. tag képletéből ($a_{20} = a_{1} + 19d$) a differencia:</p>
<p>$$108 = 3,5 + 19d \\implies 19d = 104,5 \\implies \\mathbf{d = 5,5}$$</p>

<p><strong>b)</strong> A mértani sorozat tagjai $a_{1} = 3$, $a_{2} = 3^{2}$, $a_{3} = 3^{3}$, $\\ldots$, $a_{n} = 3^{n}$. Az első $n$ tag szorzata:</p>
<p>$$3^{1} \\cdot 3^{2} \\cdot 3^{3} \\cdot \\ldots \\cdot 3^{n} = 3^{1 + 2 + 3 + \\ldots + n} = 3^{435}$$</p>
<p>A $3$-as alapú exponenciális függvény szigorú monotonitása (kölcsönös egyértelműsége) miatt a kitevők egyenlők:</p>
<p>$$1 + 2 + 3 + \\ldots + n = 435 \\implies \\frac{n(n + 1)}{2} = 435 \\implies n^{2} + n - 870 = 0$$</p>
<p>A másodfokú egyenlet megoldásai: $n_{1} = 29$ és $n_{2} = -30$. Mivel $n$ pozitív egész ($n \\in \\mathbb{Z}^{+}$), csak $\\mathbf{n = 29}$ a megoldás.</p>
`
},
{
id: "2024-maj-emelt-06",
year: 2024,
season: "május",
part: "II",
problemNumber: 6,
title: "2024. május – II. rész, 6. feladat",
points: 16,

subtopics: ["sorozatok_es_penzugyi_matematika"],
image: null,

statementHtml: `
<p>Domi két héten keresztül felüléseket végzett reggeli tornaként. A második naptól kezdve minden reggel $5$-tel több felülést végzett, mint az előző napon. A két hét alatt összesen $1001$ felülést végzett.</p>
<ol type="a">
<li>Hány felülést végzett Domi a legelső napon, és hányat a legutolsón? <em>(5 pont)</em></li>
</ol>
<p>Dalma az $5250$ méter hosszú margitszigeti futókörön edz. Egyik nap két kört futott: a második körben az átlagsebessége $3,5\\text{ km/h}$-val kisebb volt, mint az első körben. A teljes kétkörös futás átlagsebessége $12\\text{ km/h}$ volt. (Az átlagsebesség a megtett út hosszának és az út megtételéhez szükséges időnek a hányadosa.)</p>
<ol type="a" start="2">
<li>Határozza meg Dalma átlagsebességét az első, illetve a második körben! <em>(9 pont)</em></li>
<li>Írja a következő mondatban a pontozott vonalakra a megadottak közül a megfelelő szavakat úgy, hogy az állítás igaz legyen: <em>számtani, harmonikus, mértani</em>. <em>(2 pont)</em><br>
<em>„Két különböző pozitív valós szám $\\ldots\\ldots\\ldots\\ldots$ közepe mindig nagyobb, mint a $\\ldots\\ldots\\ldots\\ldots$ közepe, de kisebb, mint a $\\ldots\\ldots\\ldots\\ldots$ közepe.”</em>
</li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A napi felülések száma egy $14$ tagú számtani sorozatot alkot, amelynek differenciája $d = 5$ és összege $S_{14} = 1001$:</p>
<p>$$S_{14} = \\frac{2a_{1} + 13d}{2} \\cdot 14 = (2a_{1} + 13 \\cdot 5) \\cdot 7 = 1001$$</p>
<p>$$2a_{1} + 65 = 143 \\implies 2a_{1} = 78 \\implies a_{1} = 39$$</p>
<p>A $14$. napon végzett felülések száma: $a_{14} = 39 + 13 \\cdot 5 = 39 + 65 = 104$.</p>
<p>Domi a legelső napon $\\mathbf{39}$, a legutolsó napon pedig $\\mathbf{104}$ felülést végzett.</p>

<p><strong>b)</strong> Egy kör hossza $s = 5250\\text{ m} = 5,25\\text{ km}$, a két kör összesen $10,5\\text{ km}$. Jelölje Dalma átlagsebességét az első körben $v\\text{ km/h}$ ($v > 3,5$), ekkor a második körben $v - 3,5\\text{ km/h}$.</p>
<p>A teljes futás ideje $\\frac{10,5}{12} = 0,875\\text{ óra}$, így a két kör idejének összege:</p>
<p>$$\\frac{5,25}{v} + \\frac{5,25}{v - 3,5} = 0,875$$</p>
<p>Osszuk el az egyenletet $0,875$-tel ($5,25 : 0,875 = 6$):</p>
<p>$$\\frac{6}{v} + \\frac{6}{v - 3,5} = 1 \\implies 6(v - 3,5) + 6v = v(v - 3,5) \\implies 12v - 21 = v^{2} - 3,5v$$</p>
<p>$$v^{2} - 15,5v + 21 = 0$$</p>
<p>A másodfokú egyenlet megoldásai: $v_{1} = 14$ és $v_{2} = 1,5$. Mivel $v > 3,5$, csak $v = 14$ lehetséges.</p>
<p>Dalma átlagsebessége az első körben $\\mathbf{14\\text{ km/h}}$, a második körben pedig $14 - 3,5 = \\mathbf{10,5\\text{ km/h}}$ volt.</p>

<p><strong>c)</strong> <em>„Két különböző pozitív valós szám <strong>mértani</strong> közepe mindig nagyobb, mint a <strong>harmonikus</strong> közepe, de kisebb, mint a <strong>számtani</strong> közepe.”</em></p>
`
},
{
id: "2024-okt-emelt-09",
year: 2024,
season: "október",
part: "II",
problemNumber: 9,
title: "2024. október – II. rész, 9. feladat",
points: 16,

subtopics: ["sorozatok_es_penzugyi_matematika"],
image: null,

statementHtml: `
<p>Egy mértani sorozat $n$-edik tagja $a_{n} = 2 \\cdot \\left(-\\frac{1}{2}\\right)^{n}$ ($n \\in \\mathbb{Z}^{+}$).</p>
<ol type="a">
<li>Határozza meg azt a legkisebb $n$ értéket, amelyre $|a_{n}| < 10^{-7}$ teljesül! <em>(6 pont)</em></li>
<li>Határozza meg a mértani sorozat első $10$ tagjának összegét! Válaszát $-\\frac{k}{m}$ alakban adja meg, ahol $k$ és $m$ relatív prímek! <em>(4 pont)</em></li>
</ol>
<p>A $\\{b_{n}\\}$ sorozat $n$-edik tagja $b_{n} = 2 \\cdot \\left(-\\frac{1}{2}\\right)^{n} + 2$ ($n \\in \\mathbb{Z}^{+}$).</p>
<ol type="a" start="3">
<li>Igazolja, hogy (minden pozitív egész $n$-re) $2b_{n+2} - b_{n+1} - b_{n} = 0$! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A feltétel alapján megoldandó az alábbi egyenlőtlenség ($n \\in \\mathbb{Z}^{+}$):</p>
<p>$$\\left|2 \\cdot \\left(-\\frac{1}{2}\\right)^{n}\\right| < 10^{-7} \\implies 2 \\cdot \\frac{1}{2^{n}} < 10^{-7} \\implies \\frac{1}{2^{n-1}} < 10^{-7} \\implies 2^{n-1} > 10^{7}$$</p>
<p>Mivel a $2$-es alapú logaritmusfüggvény szigorúan monoton növekvő:</p>
<p>$$n - 1 > \\log_{2} 10^{7} = \\frac{7}{\\lg 2} \\approx 23,253 \\implies n > 24,253$$</p>
<p>A legkisebb megfelelő pozitív egész tehát $\\mathbf{n = 25}$.</p>

<p><strong>b)</strong> A mértani sorozat első tagja $a_{1} = 2 \\cdot \\left(-\\frac{1}{2}\\right) = -1$, hányadosa pedig $q = -\\frac{1}{2}$.</p>
<p>Az első $10$ tag összege:</p>
<p>$$S_{10} = a_{1} \\cdot \\frac{q^{10} - 1}{q - 1} = (-1) \\cdot \\frac{\\left(-\\frac{1}{2}\\right)^{10} - 1}{-\\frac{1}{2} - 1} = (-1) \\cdot \\frac{\\frac{1}{1024} - 1}{-\\frac{3}{2}} = (-1) \\cdot \\frac{-\\frac{1023}{1024}}{-\\frac{3}{2}} = -\\frac{1023}{1024} \\cdot \\frac{2}{3} = \\mathbf{-\\frac{341}{512}}$$</p>

<p><strong>c)</strong> Vegyük észre, hogy $b_{n} = a_{n} + 2$. Helyettesítsük ezt be a bizonyítandó kifejezés bal oldalába:</p>
<p>$$2b_{n+2} - b_{n+1} - b_{n} = 2(a_{n+2} + 2) - (a_{n+1} + 2) - (a_{n} + 2) = 2a_{n+2} - a_{n+1} - a_{n} + 4 - 2 - 2$$</p>
<p>Mivel $\\{a_{n}\\}$ egy $q = -\\frac{1}{2}$ hányadosú mértani sorozat, ezért $a_{n+1} = -\\frac{1}{2}a_{n}$ és $a_{n+2} = \\left(-\\frac{1}{2}\\right)^{2} a_{n} = \\frac{1}{4}a_{n}$. Behelyettesítve:</p>
<p>$$2 \\cdot \\left(\\frac{1}{4}a_{n}\\right) - \\left(-\\frac{1}{2}a_{n}\\right) - a_{n} = \\frac{1}{2}a_{n} + \\frac{1}{2}a_{n} - a_{n} = 0$$</p>
<p>Ezzel igazoltuk, hogy $2b_{n+2} - b_{n+1} - b_{n} = 0$ minden pozitív egész $n$ esetén teljesül.</p>
`
},
{
id: "2026-okt-emelt-08",
year: 2026,
season: "október",
part: "II",
problemNumber: 8,
title: "2026. október – II. rész, 8. feladat",
points: 16,

subtopics: ["sorozatok_es_penzugyi_matematika"],
image: null,

statementHtml: `
<p>Egy számtani sorozat első három tagjának összege $39$. Ha az első tagból és a második tagból is kivonunk $1$-et, a harmadikhoz pedig hozzáadunk $1$-et, akkor egy mértani sorozat három egymást követő tagját kapjuk.</p>
<ol type="a">
<li>Határozza meg a számtani sorozat első három tagját! <em>(8 pont)</em></li>
</ol>
<p>Egy szabályos háromszög centiméterben mért magassága, beírt körének sugara, köréírt körének sugara, valamint négyzetcentiméterben mért területe valamilyen sorrendben egy számtani sorozat első négy tagja.</p>
<ol type="a" start="2">
<li>Hány centiméter hosszú a szabályos háromszög oldala? <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelölje a számtani sorozat első három tagját $a_{1}$, $a_{2}$, $a_{3}$, differenciáját pedig $d$. Ekkor $a_{1} = a_{2} - d$ és $a_{3} = a_{2} + d$.</p>
<p>Az első három tag összege:</p>
<p>$$(a_{2} - d) + a_{2} + (a_{2} + d) = 39 \\implies 3a_{2} = 39 \\implies a_{2} = 13$$</p>
<p>A mértani sorozat három egymást követő tagja a szöveg alapján rendre $12 - d$, $12$ és $14 + d$. A mértani sorozat tulajdonsága alapján:</p>
<p>$$(12 - d)(14 + d) = 12^{2}$$</p>
<p>$$168 + 12d - 14d - d^{2} = 144 \\implies d^{2} + 2d - 24 = 0$$</p>
<p>A másodfokú egyenlet két megoldása: $d_{1} = 4$ és $d_{2} = -6$.</p>
<ul>
<li>Ha $d_{1} = 4$, akkor a számtani sorozat első három tagja: $\\mathbf{9, 13, 17}$.</li>
<li>Ha $d_{2} = -6$, akkor a számtani sorozat első három tagja: $\\mathbf{19, 13, 7}$.</li>
</ul>
<p><strong>Ellenőrzés:</strong> Az első esetben $8, 12, 18$ (kvóciens $1,5$), a másodikban $18, 12, 8$ (kvóciens $\\frac{2}{3}$) a kapott három szám, amelyek valóban mértani sorozat egymást követő tagjai.</p>

<p><strong>b)</strong> Jelöljük $a$-val a szabályos háromszög oldalának hosszát ($a > 0$, cm-ben). Ekkor a háromszög magassága $m$, beírt körének sugara $r$, köréírt körének sugara $R$, területe pedig $T$ az alábbi képletekkel adható meg:</p>
<p>$$m = \\frac{\\sqrt{3}}{2}a, \\qquad r = \\frac{1}{3}m = \\frac{\\sqrt{3}}{6}a, \\qquad R = \\frac{2}{3}m = \\frac{\\sqrt{3}}{3}a, \\qquad T = \\frac{\\sqrt{3}}{4}a^{2}$$</p>
<p>Megfigyelhetjük, hogy $R = 2r$ és $m = 3r$, tehát $r$, $R$ és $m$ ebben a sorrendben egy olyan számtani sorozat egymást követő tagjai, amelynek differenciája $r$ (vagy fordított sorrendben $-r$).</p>
<ul>
<li>Ha $T$ a sorozat első tagja (a növekvő sorrendben), akkor $T = r - r = 0$, ami nem lehetséges, mert $a > 0$.</li>
<li>Ha $T$ a sorozat negyedik tagja, akkor $T = m + r = 4r = \\frac{2\\sqrt{3}}{3}a$.</li>
</ul>
<p>Felírhatjuk a következő egyenletet:</p>
<p>$$\\frac{\\sqrt{3}}{4}a^{2} = \\frac{2\\sqrt{3}}{3}a$$</p>
<p>Mivel $\\frac{\\sqrt{3}}{4}a \\neq 0$, mindkét oldalt elosztva vele kapjuk:</p>
<p>$$a = \\mathbf{\\frac{8}{3}\\text{ cm}}$$</p>
`
},
],

};