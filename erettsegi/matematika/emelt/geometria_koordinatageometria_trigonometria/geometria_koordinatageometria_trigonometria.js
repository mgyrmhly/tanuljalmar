const TOPIC_PROBLEMS = {

elemi_geometria_es_geometriai_transzformaciok: [
//Ide jönnek az elemi geometriai és geometriai transzformációk feladatok:
{
id: "2024-maj-emelt-04",
year: 2024,
season: "május",
part: "I",
problemNumber: 4,
title: "2024. május – I. rész, 4. feladat",
points: 14,

subtopics: ["elemi_geometria_es_geometriai_transzformaciok"],
image: null,

statementHtml: `
<p>Az ábrán látható $ABCD$ négyzet $AC$ átlóját a $P$ és a $Q$ pont három szakaszra bontja, mégpedig úgy, hogy $AP : PQ : QC = 4 : 5 : 3$ teljesül. Jelölje $F$ a négyzet $AB$ oldalának felezőpontját.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 250" width="260" height="250" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- A(30,220), B(222,220), C(222,28), D(30,28) -> oldal 192px -->
<!-- F(126,220), P(30+64=94, 220-64=156), Q(30+144=174, 220-144=76) -->
<rect x="30" y="28" width="192" height="192" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="30" y1="220" x2="222" y2="28" stroke="currentColor" stroke-width="1.8" />
<line x1="126" y1="220" x2="94" y2="156" stroke="currentColor" stroke-width="1.8" />
<line x1="126" y1="220" x2="174" y2="76" stroke="currentColor" stroke-width="1.8" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="14" y="232">A</text>
<text x="228" y="232">B</text>
<text x="228" y="24">C</text>
<text x="14" y="24">D</text>
<text x="121" y="238">F</text>
<text x="76" y="152">P</text>
<text x="156" y="72">Q</text>
</g>
</svg>
</div>
<ol type="a">
<li>Határozza meg, hogy az $AFQ$ háromszög területe hányadrésze az $ABCD$ négyzet területének! <em>(4 pont)</em></li>
</ol>
<p>A négyzet oldala $24$ egység hosszú.</p>
<ol type="a" start="2">
<li>Igazolja, hogy az $FPQ$ háromszögben $FP = 4\\sqrt{5}$ és $QF = 6\\sqrt{10}$! <em>(6 pont)</em></li>
<li>Igazolja, hogy az $AFQ$ háromszög és az $FPQ$ háromszög hasonló! <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az $AC$ átló felezi a négyzet területét, így $T_{ABC} = \\frac{1}{2} T_{ABCD}$. Mivel $F$ az $AB$ oldal felezőpontja, az $AFC$ és $ABC$ háromszögek $C$-hez tartozó magassága közös, alapjaik aránya pedig $AF : AB = 1 : 2$, ezért:</p>
<p>$$T_{AFC} = \\frac{1}{2} T_{ABC} = \\frac{1}{4} T_{ABCD}$$</p>
<p>Az $AP : PQ : QC = 4 : 5 : 3$ arányból következően $AQ : AC = (4 + 5) : (4 + 5 + 3) = 9 : 12 = 3 : 4$. Az $AFQ$ és $AFC$ háromszögek $F$-hez tartozó magassága közös, így területük aránya megegyezik alapjaik arányával:</p>
<p>$$T_{AFQ} = \\frac{3}{4} T_{AFC} = \\frac{3}{4} \\cdot \\frac{1}{4} T_{ABCD} = \\mathbf{\\frac{3}{16}} \\cdot T_{ABCD}$$</p>

<p><strong>b)</strong> A négyzet oldala $24$, így $AF = 12$, az átló hossza pedig $AC = 24\\sqrt{2}$. A megadott arányok alapján:</p>
<p>$$AP = \\frac{4}{12} \\cdot 24\\sqrt{2} = 8\\sqrt{2}, \\qquad PQ = \\frac{5}{12} \\cdot 24\\sqrt{2} = 10\\sqrt{2}, \\qquad AQ = \\frac{9}{12} \\cdot 24\\sqrt{2} = 18\\sqrt{2}$$</p>
<p>Mivel a négyzet átlója $45^{\\circ}$-os szöget zár be az oldalakkal ($\\angle PAF = 45^{\\circ}$), írjuk fel a koszinusztételt a $PAF$ és az $AFQ$ háromszögekben:</p>
<ul>
<li>$FP^{2} = AP^{2} + AF^{2} - 2 \\cdot AP \\cdot AF \\cdot \\cos 45^{\\circ} = (8\\sqrt{2})^{2} + 12^{2} - 2 \\cdot 8\\sqrt{2} \\cdot 12 \\cdot \\frac{\\sqrt{2}}{2} = 128 + 144 - 192 = 80 \\implies \\mathbf{FP = \\sqrt{80} = 4\\sqrt{5}}$</li>
<li>$QF^{2} = AQ^{2} + AF^{2} - 2 \\cdot AQ \\cdot AF \\cdot \\cos 45^{\\circ} = (18\\sqrt{2})^{2} + 12^{2} - 2 \\cdot 18\\sqrt{2} \\cdot 12 \\cdot \\frac{\\sqrt{2}}{2} = 648 + 144 - 432 = 360 \\implies \\mathbf{QF = \\sqrt{360} = 6\\sqrt{10}}$</li>
</ul>

<p><strong>c)</strong> Vizsgáljuk a két háromszög oldalainak arányát (nagyság szerint rendezve):</p>
<ul>
<li>Az $AFQ$ háromszögben: $AF : QF : AQ = 12 : 6\\sqrt{10} : 18\\sqrt{2} = 2 : \\sqrt{10} : 3\\sqrt{2}$ (minden tagot $6$-tal osztva).</li>
<li>Az $FPQ$ háromszögben: $FP : PQ : QF = 4\\sqrt{5} : 10\\sqrt{2} : 6\\sqrt{10} = 2 : \\sqrt{10} : 3\\sqrt{2}$ (minden tagot $2\\sqrt{5}$-tel osztva).</li>
</ul>
<p>Mivel a két háromszög megfelelő oldalainak aránya páronként megegyezik, az $AFQ$ és az $FPQ$ háromszög <strong>hasonló</strong>.</p>
`
},
],

sikbeli_es_terbeli_alakzatok: [
//Ide jönnek a síkbeli és térbeli alakzatok feladatok:
{
id: "2019-maj-emelt-04",
year: 2019,
season: "május",
part: "I",
problemNumber: 4,
title: "2019. május – I. rész, 4. feladat",
points: 11,

subtopics: ["sikbeli_es_terbeli_alakzatok", "kerulet_terulet_felszin_terfogat", "trigonometria", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>Egy bűvész két egyforma „dobótetraédert” használ az egyik mutatványához. A dobótetraéder alakja olyan szabályos háromoldalú gúla, amelynek alapéle $6\\text{ cm}$ hosszú, az oldalélei pedig $30^\\circ$-os szöget zárnak be az alaplap síkjával.</p>
<ol type="a">
<li>Határozza meg a tetraéder térfogatát! <em>(6 pont)</em></li>
</ol>
<p>A tetraéderrel $1$-est, $2$-est, $3$-ast vagy $4$-est lehet dobni (a dobás eredményének az alsó lapon lévő számot tekintjük). Az $1$-es, a $2$-es, illetve a $3$-as dobásának valószínűsége egyenlő. A $4$-es dobásának valószínűsége ötször akkora, mint az $1$-es dobásé.</p>
<ol type="a" start="2">
<li>Ha a bűvész a két dobótetraédert egyszerre dobja fel, akkor mennyi annak a valószínűsége, hogy a dobott számok összege $6$ lesz? <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A szabályos háromszög alaplap $S$ középpontja (súlypontja) a csúcsoktól az alaplap $m$ magasságának kétharmad részére van:</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 240 190" width="240" height="190" style="max-width: 100%; height: auto; color: var(--text-main);">
<polygon points="35,145 205,145 125,45" fill="none" stroke="currentColor" stroke-width="1.8" />
<line x1="205" y1="145" x2="135" y2="110" stroke="currentColor" stroke-width="1.8" />
<line x1="125" y1="45" x2="135" y2="110" stroke="currentColor" stroke-width="1.4" />
<line x1="35" y1="145" x2="135" y2="110" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" />
<line x1="125" y1="45" x2="125" y2="133.3" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" />
<line x1="125" y1="133.3" x2="205" y2="145" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" />
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14">
<text x="20" y="150" font-style="italic">A</text>
<text x="210" y="150" font-style="italic">B</text>
<text x="138" y="106" font-style="italic">C</text>
<text x="120" y="37" font-style="italic">D</text>
<text x="113" y="133" font-style="italic">S</text>
<text x="172" y="136" font-size="12">30°</text>
<text x="102" y="164">6 cm</text>
</g>
</svg>
</div>
$$BS = \\frac{2}{3} m = \\frac{2}{3} \\cdot \\frac{\\sqrt{3}}{2} \\cdot 6 = 2\\sqrt{3}\\text{ cm}$$
<p>A $BSD$ derékszögű háromszögben $SBD\\sphericalangle = 30^\\circ$, így a gúla testmagassága:</p>
$$m_{\\text{test}} = DS = BS \\cdot \\tan 30^\\circ = 2\\sqrt{3} \\cdot \\frac{1}{\\sqrt{3}} = 2\\text{ cm}$$
<p>A szabályos háromszög alaplap területe $T_{\\text{alap}} = \\frac{6^2\\sqrt{3}}{4} = 9\\sqrt{3}\\text{ cm}^2$, így a tetraéder térfogata:</p>
$$V = \\frac{T_{\\text{alap}} \\cdot m_{\\text{test}}}{3} = \\frac{9\\sqrt{3} \\cdot 2}{3} = \\mathbf{6\\sqrt{3}\\text{ cm}^3} \\quad (\\approx 10{,}4\\text{ cm}^3)$$

<p><strong>b)</strong> Jelölje az $1$-es, $2$-es és $3$-as dobásának valószínűségét $p$, ekkor a $4$-es dobás valószínűsége $5p$. Az elemi események valószínűségeinek összege $1$:</p>
$$p + p + p + 5p = 8p = 1 \\implies p = \\frac{1}{8}$$
<p>A két tetraéderrel dobott számok összege pontosan a $(2; 4)$, $(4; 2)$ és $(3; 3)$ kimenetelek esetén lesz $6$. A keresett valószínűség:</p>
$$P = P(2; 4) + P(4; 2) + P(3; 3) = \\frac{1}{8} \\cdot \\frac{5}{8} + \\frac{5}{8} \\cdot \\frac{1}{8} + \\frac{1}{8} \\cdot \\frac{1}{8} = \\mathbf{\\frac{11}{64}} \\quad (\\approx 0{,}172)$$
`
},
{
id: "2020-okt-emelt-09",
year: 2020,
season: "október",
part: "II",
problemNumber: 9,
title: "2020. október – II. rész, 9. feladat",
points: 16,

subtopics: ["sikbeli_es_terbeli_alakzatok", "kombinatorika", "trigonometria", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Az $ABC$ szabályos háromszög mindhárom oldalát $3$-$3$ osztóponttal négy egyenlő részre osztottuk.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 225" width="260" height="225" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Háromszög: A(30, 195), B(230, 195), C(130, 22) -->
<polygon points="30,195 230,195 130,22" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Osztópontok -->
<g fill="currentColor">
<!-- AB oldal -->
<circle cx="80" cy="195" r="2.8" />
<circle cx="130" cy="195" r="2.8" />
<circle cx="180" cy="195" r="2.8" />
<!-- BC oldal -->
<circle cx="205" cy="151.75" r="2.8" />
<circle cx="180" cy="108.5" r="2.8" />
<circle cx="155" cy="65.25" r="2.8" />
<!-- CA oldal -->
<circle cx="105" cy="65.25" r="2.8" />
<circle cx="80" cy="108.5" r="2.8" />
<circle cx="55" cy="151.75" r="2.8" />
</g>
<g fill="currentColor" font-family="Times New Roman, serif" font-size="16" font-style="italic">
<text x="12" y="203">A</text>
<text x="235" y="203">B</text>
<text x="125" y="15">C</text>
</g>
</svg>
</div>
<ol type="a">
<li>Hány olyan négyszög van, melynek mind a négy csúcsa a háromszög oldalain kijelölt $9$ pont közül való úgy, hogy a négyszögnek a háromszög mindegyik oldalán van legalább egy csúcsa? (Két négyszöget különbözőnek tekintünk, ha legalább egy csúcsukban különböznek.) <em>(5 pont)</em></li>
</ol>
<p>Jelölje a $4$ egység oldalú $ABC$ szabályos háromszög $BC$ oldalának $B$-hez közelebbi negyedelőpontját $P$, a $CA$ oldal $C$-hez közelebbi negyedelőpontját $Q$, az $AB$ oldal $A$-hoz közelebbi negyedelőpontját pedig $R$. Jelölje továbbá $AP$ és $BQ$ szakaszok metszéspontját $X$, $BQ$ és $CR$ szakaszok metszéspontját $Y$, végül $CR$ és $AP$ szakaszok metszéspontját $Z$.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 225" width="260" height="225" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Háromszög: A(30, 195), B(230, 195), C(130, 22) -->
<polygon points="30,195 230,195 130,22" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Belső szakaszok: AP, BQ, CR -->
<g stroke="currentColor" stroke-width="1.4">
<line x1="30" y1="195" x2="205" y2="151.75" />
<line x1="230" y1="195" x2="105" y2="65.25" />
<line x1="130" y1="22" x2="80" y2="195" />
</g>
<!-- Osztópontok és metszéspontok -->
<g fill="currentColor">
<circle cx="80" cy="195" r="2.5" /><circle cx="130" cy="195" r="2.5" /><circle cx="180" cy="195" r="2.5" />
<circle cx="205" cy="151.75" r="2.5" /><circle cx="180" cy="108.5" r="2.5" /><circle cx="155" cy="65.25" r="2.5" />
<circle cx="105" cy="65.25" r="2.5" /><circle cx="80" cy="108.5" r="2.5" /><circle cx="55" cy="151.75" r="2.5" />
<!-- X(191.5, 155.1), Y(114.6, 75.2), Z(83.8, 181.7) -->
<circle cx="191.5" cy="155.1" r="2.5" />
<circle cx="114.6" cy="75.2" r="2.5" />
<circle cx="83.8" cy="181.7" r="2.5" />
</g>
<g fill="currentColor" font-family="Times New Roman, serif" font-size="15" font-style="italic">
<text x="12" y="203">A</text>
<text x="235" y="203">B</text>
<text x="125" y="15">C</text>
<text x="75" y="212">R</text>
<text x="212" y="153">P</text>
<text x="90" y="65">Q</text>
<text x="186" y="172">X</text>
<text x="123" y="83">Y</text>
<text x="69" y="175">Z</text>
<text x="53" y="211" font-style="normal" font-size="13">1</text>
<text x="223" y="177" font-style="normal" font-size="13">1</text>
<text x="110" y="45" font-style="normal" font-size="13">1</text>
</g>
</svg>
</div>
<ol type="a" start="2">
<li>Határozza meg az $XYZ$ háromszög területét! <em>(11 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Mivel a négyszögnek $4$ csúcsa van, és a háromszög mind a $3$ oldaláról legalább egyet ki kell választani, ezért a háromszög valamelyik oldaláról $2$ pontot, a másik két oldaláról pedig $1$-$1$ pontot kell választanunk (és mivel a $9$ pont közül semelyik három nincs egy egyenesen, bármely négyes konvex négyszöget alkot).</p>
<ul>
<li>Azt az oldalt, amelyről $2$ pontot választunk, $3$-féleképpen jelölhetjük ki.</li>
<li>Erről az oldalról $\\binom{3}{2} = 3$-féleképpen választhatjuk ki a két csúcsot.</li>
<li>A másik két oldalról egyaránt $\\binom{3}{1} = 3$-féleképpen választhatunk egy-egy csúcsot.</li>
</ul>
<p>A megfelelő négyszögek száma összesen:</p>
$$3 \\cdot 3 \\cdot 3 \\cdot 3 = \\mathbf{81}$$

<p><strong>b)</strong> A szabályos háromszög $120^\\circ$-os forgásszimmetriája miatt az $ARZ$, $BPX$ és $CQY$ háromszögek egybevágók, az $XYZ$ háromszög pedig szabályos.</p>
<p>Írjuk fel a koszinusztételt az $ABP$ háromszögben ($AB = 4$, $BP = 1$, $ABP\\sphericalangle = 60^\\circ$):</p>
$$AP^2 = 4^2 + 1^2 - 2 \\cdot 4 \\cdot 1 \\cdot \\cos 60^\\circ = 16 + 1 - 4 = 13 \\implies AP = \\sqrt{13}$$
<p>A $BXP$ és $ABP$ háromszögek hasonlóak, mert a $P$ csúcsnál lévő szögük közös, továbbá a forgásszimmetria miatt $PXB\\sphericalangle = 180^\\circ - BXA\\sphericalangle = 180^\\circ - (180^\\circ - XAB\\sphericalangle - XBA\\sphericalangle) = XAB\\sphericalangle + XBA\\sphericalangle = XAB\\sphericalangle + QBC\\sphericalangle = 60^\\circ = PBA\\sphericalangle$.</p>
<p>A hasonlóság miatt a megfelelő oldalak aránya egyenlő:</p>
$$\\frac{XP}{PB} = \\frac{PB}{PA} \\implies XP = \\frac{1^2}{\\sqrt{13}} = \\frac{\\sqrt{13}}{13}$$
$$\\frac{XB}{AB} = \\frac{PB}{PA} \\implies XB = \\frac{4 \\cdot 1}{\\sqrt{13}} = \\frac{4\\sqrt{13}}{13}$$
<p>Az egybevágóság miatt $AZ = XB = \\frac{4\\sqrt{13}}{13}$, így az $XYZ$ szabályos háromszög oldalhossza:</p>
$$ZX = AP - AZ - XP = \\sqrt{13} - \\frac{4\\sqrt{13}}{13} - \\frac{\\sqrt{13}}{13} = \\frac{8\\sqrt{13}}{13}$$
<p>Az $XYZ$ szabályos háromszög területe tehát:</p>
$$T_{XYZ} = \\frac{\\sqrt{3}}{4} \\cdot ZX^2 = \\frac{\\sqrt{3}}{4} \\cdot \\left(\\frac{8\\sqrt{13}}{13}\\right)^2 = \\frac{\\sqrt{3}}{4} \\cdot \\frac{64}{13} = \\mathbf{\\frac{16\\sqrt{3}}{13}} \\quad (\\approx 2{,}13)$$
`
},
{
id: "2023-maj-emelt-06",
year: 2023,
season: "május",
part: "II",
problemNumber: 6,
title: "2023. május – II. rész, 6. feladat",
points: 16,

subtopics: ["sikbeli_es_terbeli_alakzatok", "kerulet_terulet_felszin_terfogat", "analizis_elemei"],
image: null,

statementHtml: `
<p>Egy felül nyitott doboz vízszintes asztallapon áll. A dobozt három téglalap és két derékszögű trapéz határolja. A doboznak a vízszintes síkra illeszkedő lapja $8\\text{ cm} \\times 6\\text{ cm}$ méretű, két egymással szemközti függőleges síkú lapja pedig $6\\text{ cm} \\times 5\\text{ cm}$, illetve $6\\text{ cm} \\times 2\\text{ cm}$ méretű téglalap.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 200" width="320" height="200" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Hátsó élek (vékonyabb) -->
<g stroke="currentColor" stroke-width="1.1">
<line x1="42" y1="120" x2="212" y2="95" />
<line x1="212" y1="95" x2="212" y2="22" />
<line x1="212" y1="95" x2="275" y2="132" />
</g>
<!-- Elülső/látható élek (vastagabb) -->
<g stroke="currentColor" stroke-width="2" fill="none">
<!-- Bal függőleges téglalap -->
<polygon points="42,120 105,157 105,127 42,90" />
<!-- Jobb függőleges téglalap -->
<polygon points="212,22 275,59 275,132 212,95" />
<!-- Összekötő élek -->
<line x1="105" y1="157" x2="275" y2="132" />
<line x1="105" y1="127" x2="275" y2="59" />
<line x1="42" y1="90" x2="212" y2="22" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="48" y="152">6 cm</text>
<text x="115" y="143">2 cm</text>
<text x="195" y="160">8 cm</text>
<text x="283" y="100">5 cm</text>
</g>
</svg>
</div>
<ol type="a">
<li>Számítsa ki a doboz testátlóinak hosszát! <em>(3 pont)</em></li>
</ol>
<p>A test kiterített hálóját az ábra sötétített tartománya szemlélteti. Ezt a hálót egy $15\\text{ cm} \\times 16\\text{ cm}$-es téglalapból vágjuk ki (ennek oldalai párhuzamosak a test $8\\text{ cm} \\times 6\\text{ cm}$-es alaplapjának oldalaival).</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 240 225" width="240" height="225" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Külső téglalap: 16 cm széles (16*13=208px -> x: 16..224), 15 cm magas (15*13=195px -> y: 15..210) -->
<!-- Középső oszlop: szélesség 6 cm (78px -> x: 81..159) -->
<!-- Felső téglalap: 6x2 cm -> y: 15..41 -->
<!-- Középső alap téglalap: 6x8 cm -> y: 41..145 -->
<!-- Alsó téglalap: 6x5 cm -> y: 145..210 -->
<!-- Bal trapéz: x: 16..81 (szélesség 5 cm = 65px), felső alap 2 cm (26px -> x: 55..81), alsó alap 5 cm (65px -> x: 16..81) -->
<!-- Jobb trapéz: x: 159..224, felső alap 2 cm (x: 159..185), alsó alap 5 cm (x: 159..224) -->
<g fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.6">
<rect x="81" y="15" width="78" height="26" />
<rect x="81" y="41" width="78" height="104" />
<rect x="81" y="145" width="78" height="65" />
<polygon points="55,41 81,41 81,145 16,145" />
<polygon points="159,41 185,41 224,145 159,145" />
</g>
<rect x="16" y="15" width="208" height="195" fill="none" stroke="currentColor" stroke-width="2" />
</svg>
</div>
<ol type="a" start="2">
<li>Hány százalék hulladék keletkezik? <em>(5 pont)</em></li>
</ol>
<p>Egy téglalap alakú kartonlap oldalhosszait úgy szeretnénk megválasztani, hogy alul és felül $4\\text{–}4\\text{ cm}$-es, jobb és bal oldalon $2\\text{–}2\\text{ cm}$-es margót hagyva a lap közepén megmaradó téglalap alakú terület $50\\text{ cm}^{2}$ nagyságú legyen.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 190" width="260" height="190" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="20" y="15" width="220" height="160" fill="none" stroke="currentColor" stroke-width="2" />
<rect x="52" y="55" width="156" height="80" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,3" />
<!-- Margó jelölések -->
<line x1="130" y1="15" x2="130" y2="55" stroke="currentColor" stroke-width="1.2" />
<line x1="130" y1="135" x2="130" y2="175" stroke="currentColor" stroke-width="1.2" />
<line x1="20" y1="95" x2="52" y2="95" stroke="currentColor" stroke-width="1.2" />
<line x1="208" y1="95" x2="240" y2="95" stroke="currentColor" stroke-width="1.2" />
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle" dominant-baseline="central">
<text x="152" y="35">4 cm</text>
<text x="152" y="155">4 cm</text>
<text x="36" y="83" font-size="11">2 cm</text>
<text x="224" y="83" font-size="11">2 cm</text>
<text x="130" y="95" font-size="15">50 cm²</text>
</g>
</svg>
</div>
<ol type="a" start="3">
<li>Mekkorának válasszuk a kartonlap oldalainak hosszát, hogy a területe a lehető legkisebb legyen? <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A doboz tengelyes szimmetriája miatt kétféle hosszúságú testátlója van: kettő a $2\\text{ cm}$-es él végpontjaiból indul az átellenes $5\\text{ cm}$-es él alsó végpontjáig (egy $8 \\times 6 \\times 2\\text{ cm}$-es téglatest testátlói), kettő pedig az $5\\text{ cm}$-es él felső végpontjaiból indul az alaplap szemközti csúcsaiba (egy $8 \\times 6 \\times 5\\text{ cm}$-es téglatest testátlói):</p>
<ul>
<li>$d_{1} = \\sqrt{8^{2} + 6^{2} + 2^{2}} = \\sqrt{64 + 36 + 4} = \\sqrt{104} \\approx \\mathbf{10,20\\text{ cm}}$ ($\\approx \\mathbf{10,2\\text{ cm}}$)</li>
<li>$d_{2} = \\sqrt{8^{2} + 6^{2} + 5^{2}} = \\sqrt{64 + 36 + 25} = \\sqrt{125} = 5\\sqrt{5} \\approx \\mathbf{11,18\\text{ cm}}$ ($\\approx \\mathbf{11,2\\text{ cm}}$)</li>
</ul>

<p><strong>b)</strong> A befoglaló téglalap területe: $T_{\\text{téglalap}} = 15 \\cdot 16 = 240\\text{ cm}^{2}$.</p>
<p>A hálót alkotó öt lap területe:</p>
<ul>
<li>A három téglalap együttes területe: $6 \\cdot 2 + 6 \\cdot 8 + 6 \\cdot 5 = 6 \\cdot (2 + 8 + 5) = 6 \\cdot 15 = 90\\text{ cm}^{2}$.</li>
<li>A két egybevágó derékszögű trapéz együttes területe: $2 \\cdot \\frac{5 + 2}{2} \\cdot 8 = 7 \\cdot 8 = 56\\text{ cm}^{2}$.</li>
</ul>
<p>A háló teljes területe $90 + 56 = 146\\text{ cm}^{2}$, a hulladék területe pedig $240 - 146 = 94\\text{ cm}^{2}$. A hulladék százalékos aránya:</p>
<p>$$\\frac{94}{240} \\cdot 100\\% \\approx \\mathbf{39,17\\%} \\quad (\\approx \\mathbf{39,2\\%})$$</p>

<p><strong>c)</strong> Legyen a belső, $50\\text{ cm}^{2}$-es téglalap vízszintes oldalának hossza $x\\text{ cm}$ ($x > 0$), ekkor függőleges oldalának hossza $\\frac{50}{x}\\text{ cm}$. A teljes kartonlap oldalai így $(x + 4)\\text{ cm}$ és $\\left(\\frac{50}{x} + 8\\right)\\text{ cm}$, területe pedig:</p>
<p>$$T(x) = (x + 4)\\left(\\frac{50}{x} + 8\\right) = 50 + 8x + \\frac{200}{x} + 32 = 8x + \\frac{200}{x} + 82 \\quad (x > 0)$$</p>
<p>Keressük a $T(x)$ függvény minimumát deriválással:</p>
<p>$$T'(x) = 8 - \\frac{200}{x^{2}} = 0 \\implies x^{2} = 25 \\implies x = 5 \\quad (x > 0)$$</p>
<p>Mivel $T''(x) = \\frac{400}{x^{3}} > 0$ minden $x > 0$ esetén, $x = 5$-nél valóban abszolút minimuma van a területnek ($T_{\\min} = 162\\text{ cm}^{2}$).</p>
<p>Ekkor a kartonlap oldalainak hossza: $5 + 4 = \\mathbf{9\\text{ cm}}$ és $\\frac{50}{5} + 8 = \\mathbf{18\\text{ cm}}$.</p>
`
},
{
id: "2023-okt-emelt-05",
year: 2023,
season: "október",
part: "II",
problemNumber: 5,
title: "2023. október – II. rész, 5. feladat",
points: 16,

subtopics: ["sikbeli_es_terbeli_alakzatok", "grafok"],
image: null,

statementHtml: `
<p>Az $ABCDE$ konvex ötszögben $AB = AE = 20\\text{ cm}$ és $BC = CD = DE$. A $BCDE$ négyszög egy húrtrapéz, amelynek a $B$-nél fekvő belső szöge $40^{\\circ}$-os. Az $A$ csúcs és az $EB$ átló távolsága $10\\text{ cm}$.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 230" width="320" height="230" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- E(30,115), B(290,115), A(160,190), D(108.6,49.5), C(211.4,49.5) -->
<polygon points="160,190 290,115 211.4,49.5 108.6,49.5 30,115" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="30" y1="115" x2="290" y2="115" stroke="currentColor" stroke-width="1.5" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="155" y="212">A</text>
<text x="298" y="120">B</text>
<text x="218" y="45">C</text>
<text x="92" y="45">D</text>
<text x="12" y="120">E</text>
</g>
</svg>
</div>
<ol type="a">
<li>Mekkorák az ötszög (belső) szögei? <em>(4 pont)</em></li>
<li>Mekkora az ötszög területe? <em>(8 pont)</em></li>
<li>Hányféleképpen járható be az ábrán látható $ABCDE$ ötpontú gráf, ha mindegyik élén pontosan egyszer kell végighaladnunk? (A bejárás kezdőpontja a gráf egyik csúcsa; egy csúcsba érkezve csak olyan élen haladhatunk tovább, amely szintén az adott csúcsból indul.) <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az $ABE$ egyenlőszárú háromszögben ($AB = AE = 20\\text{ cm}$) az $A$ csúcsból az $EB$ alapra bocsátott merőleges talppontja ($F$) felezi az $EB$ szakaszt, és $AF = 10\\text{ cm}$.</p>
<p>Az $AFB$ derékszögű háromszögben $\\cos(\\angle BAF) = \\frac{AF}{AB} = \\frac{10}{20} = 0,5$, tehát $\\angle BAF = 60^{\\circ}$. Így az ötszög $A$ csúcsánál levő belső szöge:</p>
<p>$$\\alpha = 2 \\cdot 60^{\\circ} = \\mathbf{120^{\\circ}}$$</p>
<p>Az $ABE$ egyenlőszárú háromszög alapon fekvő szögei: $\\angle ABE = \\angle AEB = \\frac{180^{\\circ} - 120^{\\circ}}{2} = 30^{\\circ}$.</p>
<p>A $BCDE$ húrtrapéz alapon fekvő szögei $40^{\\circ}$-osak ($\\angle EBC = \\angle BED = 40^{\\circ}$), a száron fekvő szögeinek összege pedig $180^{\\circ}$, így a felső alapon fekvő szögei $180^{\\circ} - 40^{\\circ} = 140^{\\circ}$-osak.</p>
<p>Az $ABCDE$ ötszög belső szögei tehát:</p>
<ul>
<li>$\\angle A = \\mathbf{120^{\\circ}}$</li>
<li>$\\angle B = 30^{\\circ} + 40^{\\circ} = \\mathbf{70^{\\circ}}$</li>
<li>$\\angle C = \\mathbf{140^{\\circ}}$</li>
<li>$\\angle D = \\mathbf{140^{\\circ}}$</li>
<li>$\\angle E = 30^{\\circ} + 40^{\\circ} = \\mathbf{70^{\\circ}}$</li>
</ul>

<p><strong>b)</strong> Az $EB$ átló hossza az $AFB$ derékszögű háromszögből Pitagorasz-tétellel:</p>
<p>$$EB = 2 \\cdot FB = 2\\sqrt{20^{2} - 10^{2}} = 2\\sqrt{300} = 20\\sqrt{3} \\approx 34,64\\text{ cm}$$</p>
<p>Az $ABE$ háromszög területe:</p>
<p>$$T_{ABE} = \\frac{EB \\cdot AF}{2} = \\frac{20\\sqrt{3} \\cdot 10}{2} = 100\\sqrt{3} \\approx 173,21\\text{ cm}^{2}$$</p>
<p>Jelölje a $BCDE$ húrtrapéz egyenlő oldalainak hosszát $x$ ($BC = CD = DE = x$). A $C$ és $D$ csúcsokból az $EB$ alapra bocsátott merőlegesek talppontjai az $EB$ szakaszt egy $x$ hosszúságú középső részre és két $x \\cos 40^{\\circ}$ hosszúságú szélső részre bontják:</p>
<p>$$EB = x + 2x \\cos 40^{\\circ} = x(1 + 2 \\cos 40^{\\circ}) = 20\\sqrt{3} \\implies x = \\frac{20\\sqrt{3}}{1 + 2 \\cos 40^{\\circ}} \\approx 13,68\\text{ cm}$$</p>
<p>A húrtrapéz magassága $m = x \\sin 40^{\\circ} \\approx 8,79\\text{ cm}$, területe pedig:</p>
<p>$$T_{BCDE} = \\frac{EB + CD}{2} \\cdot m = \\frac{34,64 + 13,68}{2} \\cdot 8,79 \\approx 212,45\\text{ cm}^{2}$$</p>
<p>Az ötszög teljes területe: $T = 173,21 + 212,45 = \\mathbf{385,66\\text{ cm}^{2}}$ ($\\approx \\mathbf{385,7\\text{ cm}^{2}}$).</p>

<p><strong>c)</strong> A gráfban $A$, $C$ és $D$ fokszáma $2$, míg $B$ és $E$ fokszáma $3$ (két páratlan fokszámú csúcs van). Az Euler-vonal tételének megfelelően egy ilyen nyílt élsorozat kizárólag a két páratlan fokszámú csúcs egyikében ($B$-ben vagy $E$-ben) kezdődhet, és a másikban végződik.</p>
<p>Ha a $B$ csúcsból indulunk el, az $E$ csúcsba három különböző úton juthatunk el először:</p>
<ol>
<li>közvetlenül a $B \\to E$ élen ($1$ él);</li>
<li>a $B \\to A \\to E$ útvonalon ($2$ él);</li>
<li>a $B \\to C \\to D \\to E$ útvonalon ($3$ él).</li>
</ol>
<p>Miután ezen utak valamelyikén elértük $E$-t, a maradék két utat egy $E \\to B \\to E$ hurokként kell bejárnunk, ami $2$ különböző sorrendben lehetséges. Így $B$-ből indulva $3 \\cdot 2 = 6$ bejárás létezik.</p>
<p>Szimmetrikusan, az $E$ csúcsból indulva ugyancsak $6$ bejárás van, tehát összesen $6 + 6 = \\mathbf{12}$-féleképpen járható be a gráf.</p>
`
},
{
id: "2026-maj-emelt-04",
year: 2026,
season: "május",
part: "I",
problemNumber: 4,
title: "2026. május – I. rész, 4. feladat",
points: 14,

subtopics: ["sikbeli_es_terbeli_alakzatok"],
image: null,

statementHtml: `
<p>Az ábrán látható $ABC$ derékszögű háromszög egy belső $D$ pontjából az $AB$ átfogó $120^{\\circ}$-os szög alatt látszik. $AD = 35\\text{ cm}$, $BD = 40\\text{ cm}$ és $AC = 39\\text{ cm}$ hosszú.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 380 215" width="380" height="215" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Skála: 1 cm = 5px. A(25, 185), B(350, 185), C(142, 29), D(180.77, 108.53) -->
<polygon points="25,185 350,185 142,29" fill="none" stroke="currentColor" stroke-width="2" />
<polyline points="25,185 180.77,108.53 350,185" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Derékszög jel C-nél -->
<path d="M 131 37.2 A 14 14 0 0 0 153.2 37.4" fill="none" stroke="currentColor" stroke-width="1.3" />
<circle cx="142" cy="36" r="1.5" fill="currentColor" />
<!-- 120 fokos szögív D-nél -->
<path d="M 157.4 120.0 A 26 26 0 0 0 204.5 119.3" fill="none" stroke="currentColor" stroke-width="1.4" />
<!-- Csúcsok és feliratok -->
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="10" y="190">A</text>
<text x="356" y="190">B</text>
<text x="138" y="21">C</text>
<text x="176" y="98">D</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="45" y="102">39 cm</text>
<text x="95" y="168">35 cm</text>
<text x="242" y="166">40 cm</text>
<text x="181" y="142" text-anchor="middle">120°</text>
</g>
</svg>
</div>
<ol type="a">
<li>Igazolja, hogy az $AB$ átfogó hossza $65\\text{ cm}$! <em>(2 pont)</em></li>
<li>Határozza meg az $ADBC$ konkáv négyszög területét! <em>(5 pont)</em></li>
</ol>
<p>A húrnégyszögek területe kiszámítható a $T = \\sqrt{(s - a)(s - b)(s - c)(s - d)}$ képlettel, ahol $a$, $b$, $c$ és $d$ a négyszög oldalainak a hosszát jelöli, $s$ pedig a négyszög kerületének a fele.</p>
<p>Vannak olyan négyszögek, amelyek érintőnégyszögek és húrnégyszögek is egyben. Ezeket bicentrikus négyszögnek nevezzük.</p>
<ol type="a" start="3">
<li>Igazolja (a húrnégyszögek területképletének felhasználásával), hogy a bicentrikus négyszögek területe kiszámítható a $T = \\sqrt{abcd}$ képlettel! <em>(5 pont)</em></li>
</ol>
<p>Az $EFGH$ bicentrikus négyszög három ismert oldalának hossza $EF = 21\\text{ cm}$, $FG = 56\\text{ cm}$ és $GH = 42\\text{ cm}$.</p>
<ol type="a" start="4">
<li>Határozza meg a négyszög területét! <em>(2 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Alkalmazzuk a koszinusztételt az $ABD$ háromszög $AB$ oldalára:</p>
<p>$$AB^{2} = 35^{2} + 40^{2} - 2 \\cdot 35 \\cdot 40 \\cdot \\cos 120^{\\circ} = 1225 + 1600 - 2800 \\cdot \\left(-\\frac{1}{2}\\right) = 2825 + 1400 = 4225$$</p>
<p>Ebből $AB = \\sqrt{4225} = \\mathbf{65\\text{ cm}}$.</p>

<p><strong>b)</strong> Az $ABC$ derékszögű háromszögben Pitagorasz-tétellel a $BC$ befogó hossza:</p>
<p>$$BC = \\sqrt{65^{2} - 39^{2}} = \\sqrt{4225 - 1521} = \\sqrt{2704} = 52\\text{ cm}$$</p>
<p>Az $ABC$ derékszögű háromszög területe: $T_{ABC} = \\frac{39 \\cdot 52}{2} = 1014\\text{ cm}^{2}$.</p>
<p>Az $ABD$ háromszög területe: $T_{ABD} = \\frac{35 \\cdot 40 \\cdot \\sin 120^{\\circ}}{2} = 700 \\cdot \\frac{\\sqrt{3}}{2} = 350\\sqrt{3} \\approx 606,22\\text{ cm}^{2}$.</p>
<p>Az $ADBC$ konkáv négyszög területe a két háromszög területének különbsége:</p>
<p>$$T_{ADBC} = 1014 - 606,22 \\approx \\mathbf{407,8\\text{ cm}^{2}}$$</p>

<p><strong>c)</strong> Mivel a bicentrikus négyszög érintőnégyszög is, szemközti oldalainak összege egyenlő: $a + c = b + d$. Ekkor a félkerület:</p>
<p>$$s = \\frac{a + b + c + d}{2} = \\frac{2(a + c)}{2} = a + c = b + d$$</p>
<p>Így a képletben szereplő különbségek:</p>
<p>$$s - a = (a + c) - a = c, \\quad s - b = (b + d) - b = d, \\quad s - c = (a + c) - c = a, \\quad s - d = (b + d) - d = b$$</p>
<p>Ezeket behelyettesítve a húrnégyszög területképletébe:</p>
<p>$$T = \\sqrt{(s - a)(s - b)(s - c)(s - d)} = \\sqrt{c \\cdot d \\cdot a \\cdot b} = \\sqrt{abcd}$$</p>

<p><strong>d)</strong> Mivel $EFGH$ érintőnégyszög is, $EF + GH = FG + HE$, amiből a negyedik oldal hossza:</p>
<p>$$HE = 21 + 42 - 56 = 7\\text{ cm}$$</p>
<p>A c) részben igazolt képlet alapján a négyszög területe:</p>
<p>$$T = \\sqrt{21 \\cdot 56 \\cdot 42 \\cdot 7} = \\sqrt{345\\,744} = \\mathbf{588\\text{ cm}^{2}}$$</p>
`
},
],

vektorok_es_koordinatageometria: [
//Ide jönnek a vektorok és koordinátageometria feladatok:
{
id: "2019-maj-emelt-06",
year: 2019,
season: "május",
part: "II",
problemNumber: 6,
title: "2019. május – II. rész, 6. feladat",
points: 16,

subtopics: ["vektorok_es_koordinatageometria", "leiro_statisztika", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Egy egyenlő szárú háromszög oldalai hosszúságának átlaga $10$, szórása $3\\sqrt{2}$.</p>
<ol type="a">
<li>Határozza meg a háromszög oldalainak hosszát! <em>(6 pont)</em></li>
</ol>
<p>Egy háromszög csúcsai a derékszögű koordináta-rendszerben $A(-6; 0)$, $B(6; 0)$ és $C(0; 8)$.</p>
<ol type="a" start="2">
<li>Igazolja, hogy a $3x - 4y = -12$ egyenletű $e$ egyenes felezi az $ABC$ háromszög kerületét és területét is! <em>(10 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Mivel a három oldal átlaga $10$, a háromszög kerülete $3 \\cdot 10 = 30$. Jelölje a szárak hosszát $x$, ekkor az alap hossza $30 - 2x$.</p>
<p>Írjuk fel a szórás definícióját:</p>
$$\\sqrt{\\frac{(x - 10)^2 + (x - 10)^2 + (30 - 2x - 10)^2}{3}} = 3\\sqrt{2}$$
<p>Mindkét oldalt négyzetre emelve és $3$-mal szorozva:</p>
$$2(x - 10)^2 + (20 - 2x)^2 = 54 \\implies 2(x - 10)^2 + 4(x - 10)^2 = 54 \\implies 6(x - 10)^2 = 54$$
$$(x - 10)^2 = 9 \\implies x - 10 = \\pm 3 \\implies x_1 = 7, \\quad x_2 = 13$$
<ul>
<li>$x = 7$ esetén az oldalak $7, 7, 16$, ami nem teljesíti a háromszög-egyenlőtlenséget ($7 + 7 < 16$).</li>
<li>$x = 13$ esetén az oldalak $\\mathbf{13, \\; 13, \\; 4}$, ami valóban alkot háromszöget.</li>
</ul>

<p><strong>b)</strong> Az $ABC$ egyenlő szárú háromszög alapja $AB = 12$, magassága $OC = 8$, szárai pedig a Pitagorasz-tétel alapján $AC = BC = \\sqrt{6^2 + 8^2} = 10$.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 300 220" width="300" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<g stroke="currentColor" stroke-width="1.2">
<line x1="25" y1="180" x2="280" y2="180" />
<polygon points="280,180 272,177 272,183" fill="currentColor" />
<line x1="150" y1="205" x2="150" y2="20" />
<polygon points="150,20 147,28 153,28" fill="currentColor" />
</g>
<polygon points="54,180 246,180 150,52" fill="none" stroke="currentColor" stroke-width="1.8" />
<line x1="54" y1="204" x2="214" y2="84" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5,3" />
<g fill="currentColor">
<circle cx="54" cy="180" r="3" />
<circle cx="246" cy="180" r="3" />
<circle cx="150" cy="52" r="3" />
<circle cx="86" cy="180" r="3" />
<circle cx="188.4" cy="103.2" r="3" />
</g>
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14" font-style="italic">
<text x="42" y="172">A</text>
<text x="249" y="172">B</text>
<text x="155" y="48">C</text>
<text x="80" y="172">D</text>
<text x="195" y="102">M</text>
<text x="218" y="82">e</text>
<text x="275" y="195">x</text>
<text x="137" y="28">y</text>
</g>
</svg>
</div>
<p>Így az $ABC$ háromszög kerülete $K_{ABC} = 12 + 10 + 10 = 32$, területe pedig $T_{ABC} = \\frac{12 \\cdot 8}{2} = 48$.</p>
<p>Keressük meg az $e$ egyenes ($3x - 4y = -12$) és a háromszög oldalainak metszéspontjait:</p>
<ul>
<li>Az $AB$ oldallal ($y = 0$): $3x = -12 \\implies x = -4$, azaz a $D(-4; 0)$ pont (rajta van az $AB$ szakaszon).</li>
<li>A $BC$ egyenes egyenlete (normálvektora $\\vec{n}(4; 3)$, áthalad $B(6; 0)$-n): $4x + 3y = 24$. A két egyenes $M$ metszéspontja:
$$\\begin{cases} 3x - 4y = -12 \\\\ 4x + 3y = 24 \\end{cases} \\implies 25x = 60 \\implies x = 2{,}4, \\quad y = 4{,}8$$
Az $M(2{,}4; 4{,}8)$ pont rajta van a $BC$ szakaszon.</li>
</ul>
<p>Vizsgáljuk a levágott $DBM$ háromszög kerületi részét és területét:</p>
<ul>
<li>$DB = 6 - (-4) = 10$ és $BM = \\sqrt{(6 - 2{,}4)^2 + (0 - 4{,}8)^2} = \\sqrt{3{,}6^2 + 4{,}8^2} = 6$. Így $DB + BM = 10 + 6 = 16 = \\frac{K_{ABC}}{2}$, tehát az $e$ egyenes felezi a kerületet.</li>
<li>A $DBM$ háromszög területe (alapja $DB = 10$, magassága $y_M = 4{,}8$):
$$T_{DBM} = \\frac{10 \\cdot 4{,}8}{2} = 24 = \\frac{T_{ABC}}{2}$$
tehát az $e$ egyenes a háromszög területét is felezi.</li>
</ul>
`
},
{
id: "2020-maj-emelt-07",
year: 2020,
season: "május",
part: "II",
problemNumber: 7,
title: "2020. május – II. rész, 7. feladat",
points: 16,

subtopics: ["vektorok_es_koordinatageometria", "sikbeli_es_terbeli_alakzatok", "trigonometria", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Az $ABCD$ húrnégyszögben $AB = 20$, $BC = 18$, $ABC\\sphericalangle = 70^\\circ$, $CAD\\sphericalangle = 50^\\circ$.</p>
<ol type="a">
<li>Milyen hosszú a $CD$ oldal, és mekkora a húrnégyszög területe? <em>(7 pont)</em></li>
</ol>
<p>A derékszögű koordináta-rendszerben adottak a $P(-2; 0)$, $Q(6; 0)$ és $R(0; 5)$ pontok, a $H$ pedig a $PQ$ szakasz tetszőleges pontja.</p>
<ol type="a" start="2">
<li>Számítsa ki a $\\vec{PH}$ és az $\\vec{RH}$ vektorok skaláris szorzatát, ha $H(-1{,}8; 0)$! <em>(2 pont)</em></li>
<li>Adja meg a $H$ pont koordinátáit úgy, hogy a $\\vec{PH}$ és az $\\vec{RH}$ vektorok skaláris szorzata maximális, illetve úgy is, hogy minimális legyen! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A húrnégyszög szemközti szögeinek összege $180^\\circ$, ezért $ADC\\sphericalangle = 180^\\circ - 70^\\circ = 110^\\circ$.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 220" width="260" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Kör és csúcsok -->
<circle cx="130" cy="110" r="85" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3" opacity="0.5" />
<!-- A(52, 144), B(180, 179), C(213, 93), D(135, 25) -->
<polygon points="52,144 180,179 213,93 135,25" fill="none" stroke="currentColor" stroke-width="1.8" />
<line x1="52" y1="144" x2="213" y2="93" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3" />
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14">
<text x="36" y="152" font-style="italic">A</text>
<text x="183" y="195" font-style="italic">B</text>
<text x="220" y="94" font-style="italic">C</text>
<text x="131" y="18" font-style="italic">D</text>
<text x="110" y="177">20</text>
<text x="204" y="142">18</text>
<text x="163" y="164" font-size="12">70°</text>
<text x="86" y="124" font-size="12">50°</text>
<text x="128" y="46" font-size="12">110°</text>
</g>
</svg>
</div>
<p>Írjuk fel a koszinusztételt az $ABC$ háromszögben az $AC$ átlóra:</p>
$$AC^2 = 20^2 + 18^2 - 2 \\cdot 20 \\cdot 18 \\cdot \\cos 70^\\circ = 400 + 324 - 720 \\cdot \\cos 70^\\circ \\approx 477{,}75 \\implies AC \\approx 21{,}86$$
<p>Az $ACD$ háromszögben alkalmazzuk a szinusztételt:</p>
$$\\frac{CD}{AC} = \\frac{\\sin 50^\\circ}{\\sin 110^\\circ} \\implies CD = 21{,}86 \\cdot \\frac{\\sin 50^\\circ}{\\sin 110^\\circ} \\approx \\mathbf{17{,}82}$$
<p>Az $ACD$ háromszög harmadik szöge $DCA\\sphericalangle = 180^\\circ - 110^\\circ - 50^\\circ = 20^\\circ$. A húrnégyszög területe a két háromszög területének összege:</p>
$$T_{ABCD} = T_{ABC} + T_{ACD} = \\frac{20 \\cdot 18 \\cdot \\sin 70^\\circ}{2} + \\frac{21{,}86 \\cdot 17{,}82 \\cdot \\sin 20^\\circ}{2} \\approx 169{,}14 + 66{,}61 \\approx \\mathbf{235{,}8}$$

<p><strong>b)</strong> A vektorok koordinátái a $H(-1{,}8; 0)$ pont esetén:</p>
$$\\vec{PH} = (-1{,}8 - (-2); \\; 0 - 0) = (0{,}2; \\; 0), \\qquad \\vec{RH} = (-1{,}8 - 0; \\; 0 - 5) = (-1{,}8; \\; -5)$$
<p>A két vektor skaláris szorzata:</p>
$$\\vec{PH} \\cdot \\vec{RH} = 0{,}2 \\cdot (-1{,}8) + 0 \\cdot (-5) = \\mathbf{-0{,}36}$$

<p><strong>c)</strong> Mivel $H$ a $PQ$ szakasz pontja, koordinátái $H(x; 0)$, ahol $-2 \\le x \\le 6$.</p>
<p>Ekkor $\\vec{PH} = (x + 2; \\; 0)$ és $\\vec{RH} = (x; \\; -5)$, így a skaláris szorzat az $x$ függvényében:</p>
$$f(x) = \\vec{PH} \\cdot \\vec{RH} = (x + 2)x + 0 \\cdot (-5) = x^2 + 2x = (x + 1)^2 - 1 \\quad (x \\in [-2; 6])$$
<p>A felfelé nyitott parabola tengelypontja $x = -1 \\in [-2; 6]$, így a függvény a $[-2; -1]$ intervallumon szigorúan monoton csökkenő, a $[-1; 6]$ intervallumon pedig szigorúan monoton növekvő:</p>
<ul>
<li><strong>Minimális</strong> skaláris szorzatot (értéke $-1$) a $\\mathbf{H_1(-1; 0)}$ pontban kapunk;</li>
<li><strong>Maximális</strong> skaláris szorzatot (mivel $f(-2) = 0$ és $f(6) = 48$) a $\\mathbf{H_2(6; 0)}$ (azaz a $Q$) pontban kapunk.</li>
</ul>
`
},
{
id: "2022-maj-emelt-06",
year: 2022,
season: "május",
part: "II",
problemNumber: 6,
title: "2022. május – II. rész, 6. feladat",
points: 16,

subtopics: ["vektorok_es_koordinatageometria", "trigonometria", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Egy egyenlőszárú háromszög csúcsai a derékszögű koordináta-rendszerben $A(0; 0)$, $B(82; 0)$ és $C(41; 71)$. Géza szerint ez a háromszög szabályos.</p>
<ol type="a">
<li>Határozza meg a háromszög szögeit fokban, három tizedesjegyre kerekítve! <em>(5 pont)</em></li>
<li>Határozza meg a háromszög $AC$ és $AB$ oldalainak arányát négy tizedesjegyre kerekítve! <em>(3 pont)</em></li>
</ol>
<p>Egy csonkakúp alapkörének sugara $14\\text{ cm}$, fedőkörének sugara $8\\text{ cm}$, alkotója $10\\text{ cm}$ hosszú. Géza szeretné gyorsan megbecsülni a csonkakúp térfogatát, ezért azt egy henger térfogatával közelíti. A közelítő henger alapkörének sugara megegyezik a csonkakúp alap- és fedőköre sugarának számtani közepével, magassága pedig egyenlő a csonkakúp magasságával.</p>
<ol type="a" start="3">
<li>Határozza meg Géza közelítésének relatív hibáját! (Relatív hibának nevezzük a közelítő értéknek a pontos értéktől mért százalékos eltérését.) <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az $AB$ alap felezőpontja $F(41; 0)$, így a $CF$ szakasz merőleges az $AB$ oldalra, és $CF = 71$, $AF = 41$. Az $AFC$ derékszögű háromszögben:</p>
<p>$$\\operatorname{tg} \\alpha = \\frac{71}{41} \\implies \\alpha \\approx 59,9951^{\\circ}$$</p>
<p>Mivel a háromszög egyenlő szárú ($AC = BC$), a $B$ csúcsnál lévő szög is $\\beta \\approx 59,9951^{\\circ}$. A $C$ csúcsnál lévő szög:</p>
<p>$$\\gamma = 180^{\\circ} - 2\\alpha \\approx 180^{\\circ} - 119,9902^{\\circ} = 60,0098^{\\circ}$$</p>
<p>Három tizedesjegyre kerekítve a háromszög szögei: $\\mathbf{59,995^{\\circ}}$, $\\mathbf{59,995^{\\circ}}$ és $\\mathbf{60,010^{\\circ}}$ (tehát Gézának nincs igaza, a háromszög nem szabályos).</p>

<p><strong>b)</strong> Pitagorasz-tétellel $AC = \\sqrt{41^{2} + 71^{2}} = \\sqrt{1681 + 5041} = \\sqrt{6722} \\approx 81,9878$, míg $AB = 82$. A keresett arány:</p>
<p>$$\\frac{AC}{AB} = \\frac{\\sqrt{6722}}{82} \\approx 0,999851 \\approx \\mathbf{0,9999}$$</p>

<p><strong>c)</strong> A csonkakúp tengelymetszetében a derékszögű háromszög átfogója az $a = 10\\text{ cm}$-es alkotó, egyik befogója pedig $R - r = 14 - 8 = 6\\text{ cm}$. Pitagorasz-tétellel a csonkakúp magassága:</p>
<p>$$m = \\sqrt{10^{2} - 6^{2}} = \\sqrt{64} = 8\\text{ cm}$$</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 140" width="260" height="140" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Szimmetrikus trapéz (tengelymetszet): R=14 (100px fél), r=8 (57px fél), m=8 (70px) -->
<polygon points="30,105 230,105 187,35 73,35" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Magasságvonalak -->
<line x1="73" y1="35" x2="73" y2="105" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" />
<line x1="130" y1="35" x2="130" y2="105" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" />
<g fill="currentColor" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">
<text x="102" y="28">8</text>
<text x="158" y="28">8</text>
<text x="102" y="120">8</text>
<text x="51" y="120">6</text>
<text x="180" y="120">14</text>
<text x="44" y="68">10</text>
<text x="82" y="74">m</text>
</g>
</svg>
</div>
<p>A csonkakúp pontos térfogata:</p>
<p>$$V_{\\text{cs}} = \\frac{m\\pi}{3}(R^{2} + Rr + r^{2}) = \\frac{8\\pi}{3}(14^{2} + 14 \\cdot 8 + 8^{2}) = \\frac{8\\pi}{3} \\cdot 372 = 992\\pi\\text{ cm}^{3} \\quad (\\approx 3116,5\\text{ cm}^{3})$$</p>
<p>A közelítő henger alapkörének sugara $r_{h} = \\frac{14 + 8}{2} = 11\\text{ cm}$, térfogata pedig:</p>
<p>$$V_{h} = r_{h}^{2}\\pi m = 11^{2} \\cdot \\pi \\cdot 8 = 968\\pi\\text{ cm}^{3} \\quad (\\approx 3041,1\\text{ cm}^{3})$$</p>
<p>A közelítő érték aránya a pontos értékhez:</p>
<p>$$\\frac{V_{h}}{V_{\\text{cs}}} = \\frac{968\\pi}{992\\pi} = \\frac{121}{124} \\approx 0,9758 \\quad (97,6\\%)$$</p>
<p>Tehát Géza közelítésének relatív hibája $\\mathbf{-2,4\\%}$ (a közelítő érték $2,4\\%$-kal kisebb a pontos értéknél).</p>
`
},
{
id: "2022-maj-emelt-09",
year: 2022,
season: "május",
part: "II",
problemNumber: 9,
title: "2022. május – II. rész, 9. feladat",
points: 16,

subtopics: ["vektorok_es_koordinatageometria", "analizis_elemei", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Adott az $x^{2} + 2y = 16$ egyenletű parabola és az $x^{2} + (y - 3)^{2} = 9$ egyenletű kör.</p>
<ol type="a">
<li>Határozza meg a parabola fókuszpontjának és a kör középpontjának a koordinátáit! <em>(4 pont)</em></li>
<li>Igazolja, hogy a $Q(2\\sqrt{2}; 4)$ pont a parabolának és a körnek is pontja, és a kör $Q$-ban húzott érintője érinti a parabolát is! <em>(7 pont)</em></li>
<li>Határozza meg a parabola és az $x$ tengely által közrezárt korlátos síkidom területét! <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A kör egyenletéből közvetlenül leolvasható, hogy középpontja a $\\mathbf{C(0; 3)}$ pont (sugara $r = 3$).</p>
<p>A parabola egyenletét rendezzük tengelyponti alakra:</p>
<p>$$x^{2} = -2(y - 8)$$</p>
<p>Ez egy $y$-tengelyre szimmetrikus, lefelé nyíló parabola, amelynek tengelypontja a $T(0; 8)$ pont, paramétere pedig $2p = 2 \\implies p = 1$. Mivel a fókuszpont a tengelyponttól $\\frac{p}{2} = 0,5$ egységgel lefelé található, a fókuszpont koordinátái: $\\mathbf{F(0; 7,5)}$.</p>

<p><strong>b)</strong> Helyettesítsük a $Q(2\\sqrt{2}; 4)$ pont koordinátáit mindkét görbe egyenletébe:</p>
<ul>
<li>Parabola: $(2\\sqrt{2})^{2} + 2 \\cdot 4 = 8 + 8 = 16$ (teljesül).</li>
<li>Kör: $(2\\sqrt{2})^{2} + (4 - 3)^{2} = 8 + 1 = 9$ (teljesül).</li>
</ul>
<p>Tehát $Q$ valóban illeszkedik mindkét görbére.</p>
<p>A kör $Q(2\\sqrt{2}; 4)$ pontbeli érintőjének normálvektora $\\vec{n} = \\overrightarrow{CQ} = (2\\sqrt{2}; 1)$, így az érintő egyenlete:</p>
<p>$$2\\sqrt{2}x + y = 2\\sqrt{2} \\cdot 2\\sqrt{2} + 1 \\cdot 4 \\implies 2\\sqrt{2}x + y = 12$$</p>
<p>Fejezzük ki ebből $y$-t ($y = 12 - 2\\sqrt{2}x$), és helyettesítsük a parabola egyenletébe a közös pontok meghatározásához:</p>
<p>$$x^{2} + 2(12 - 2\\sqrt{2}x) = 16 \\implies x^{2} - 4\\sqrt{2}x + 8 = 0 \\implies (x - 2\\sqrt{2})^{2} = 0$$</p>
<p>Mivel az egyenletnek egyetlen (kétszeres) valós megoldása van ($x = 2\\sqrt{2}$), és az érintőegyenes nem párhuzamos a parabola tengelyével (az $y$-tengellyel), ezért ez az egyenes valóban érinti a parabolát is a $Q$ pontban.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 260" width="280" height="260" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Origo: (125, 200), 1 egység = 20px -->
<!-- Kör: C(0,3)=(125,140), r=3*20=60 -->
<circle cx="125" cy="140" r="60" fill="none" stroke="currentColor" stroke-width="1.6" />
<!-- Parabola: y = 8 - 0.5x^2 -> x in [-4.5, 4.5] -->
<!-- x=-4.5 -> y=-2.125 -> (35, 242.5); x=0 -> y=8 -> (125, 40); x=4.5 -> (215, 242.5) -->
<!-- Kvadratikus Bézier kontrollpont: (125, -162.5) -> csúcs y = 0.5*242.5 + 0.5*(-162.5) = 40 -->
<path d="M 35 242.5 Q 125 -162.5 215 242.5" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Érintő e: 2*sqrt(2)x + y = 12 -> x=1.5 -> y=7.76 (155, 44.8); x=4.8 -> y=-1.58 (221, 231.5) -->
<line x1="145" y1="16" x2="225" y2="243" stroke="currentColor" stroke-width="1.5" />
<!-- Normálvektor CQ: C(125,140) -> Q(2.83,4)=(181.6,120) -->
<line x1="125" y1="140" x2="180" y2="120.5" stroke="currentColor" stroke-width="1.6" />
<polygon points="181.6,120 173,120 175.5,125.5" fill="currentColor" />
<!-- Tengelyek -->
<line x1="20" y1="200" x2="255" y2="200" stroke="currentColor" stroke-width="1.4" />
<polygon points="255,200 248,197 248,203" fill="currentColor" />
<line x1="125" y1="250" x2="125" y2="15" stroke="currentColor" stroke-width="1.4" />
<polygon points="125,15 122,22 128,22" fill="currentColor" />
<circle cx="125" cy="140" r="2.8" fill="currentColor" />
<circle cx="181.6" cy="120" r="2.8" fill="currentColor" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="13">
<text x="248" y="214">x</text>
<text x="112" y="24">y</text>
<text x="163" y="28">e</text>
<text x="150" y="124" font-weight="bold" font-style="normal">n</text>
<text x="188" y="122">Q(2√2; 4)</text>
<text x="108" y="156">C(0; 3)</text>
</g>
</svg>
</div>

<p><strong>c)</strong> Határozzuk meg a parabola $x$-tengelymetszeteit ($y = 0$):</p>
<p>$$x^{2} = 16 \\implies x_{1} = -4, \\quad x_{2} = 4$$</p>
<p>A $[-4; 4]$ intervallumon a parabola az $x$ tengely felett halad ($f(x) = -\\frac{1}{2}x^{2} + 8 \\ge 0$), így a közrezárt síkidom területe a Newton–Leibniz-tétellel:</p>
<p>$$\\begin{aligned} T &= \\int_{-4}^{4} \\left(-\\frac{1}{2}x^{2} + 8\\right) \\mathrm{d}x = \\left[ -\\frac{1}{6}x^{3} + 8x \\right]_{-4}^{4} \\\\ &= \\left(-\\frac{64}{6} + 32\\right) - \\left(\\frac{64}{6} - 32\\right) = 64 - \\frac{64}{3} = \\mathbf{\\frac{128}{3}} \\quad \\left(\\mathbf{42\\frac{2}{3}}\\right) \\end{aligned}$$</p>
`
},
{
id: "2022-okt-emelt-01",
year: 2022,
season: "október",
part: "I",
problemNumber: 1,
title: "2022. október – I. rész, 1. feladat",
points: 11,

subtopics: ["vektorok_es_koordinatageometria"],
image: null,

statementHtml: `
<p>Adott a $C(-6; -2)$ és a $P(-3; 2)$ pont.</p>
<ol type="a">
<li>Írja fel a $C$ középpontú, $P$ ponton átmenő $k$ kör egyenletét! <em>(2 pont)</em></li>
<li>Írja fel a $k$ kör $P$ pontra illeszkedő érintőegyenesének egyenletét! <em>(3 pont)</em></li>
</ol>
<p>A $C$ és $P$ pontokon áthaladó egyenes és a két koordinátatengely egy derékszögű háromszöget határoz meg.</p>
<ol type="a" start="3">
<li>Határozza meg a háromszög köré írható kör sugarának hosszát! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A kör sugara a $C$ és $P$ pontok távolsága:</p>
<p>$$r = |\\overrightarrow{CP}| = \\sqrt{(-3 - (-6))^{2} + (2 - (-2))^{2}} = \\sqrt{3^{2} + 4^{2}} = \\sqrt{25} = 5$$</p>
<p>A $C(-6; -2)$ középpontú, $5$ sugarú $k$ kör egyenlete:</p>
<p>$$\\mathbf{(x + 6)^{2} + (y + 2)^{2} = 25}$$</p>

<p><strong>b)</strong> A kör érintője merőleges az érintési pontba húzott sugárra, ezért az érintő normálvektora $\\vec{n} = \\overrightarrow{CP} = (3; 4)$. Mivel az érintő átmegy a $P(-3; 2)$ ponton, az egyenlete:</p>
<p>$$3(x - (-3)) + 4(y - 2) = 0 \\implies 3(x + 3) + 4(y - 2) = 0 \\implies \\mathbf{3x + 4y = -1}$$</p>

<p><strong>c)</strong> A $C$ és $P$ pontokon átmenő egyenes irányvektora $\\vec{v} = \\overrightarrow{CP} = (3; 4)$, így normálvektora $\\vec{n}_{e} = (4; -3)$. A $P(-3; 2)$ ponton átmenő egyenes egyenlete:</p>
<p>$$4(x + 3) - 3(y - 2) = 0 \\implies 4x - 3y = -18$$</p>
<p>Határozzuk meg az egyenes tengelymetszeteit:</p>
<ul>
<li>Az $x$ tengellyel ($y = 0$): $4x = -18 \\implies x = -4,5$, azaz a $(-4,5; 0)$ pont.</li>
<li>Az $y$ tengellyel ($x = 0$): $-3y = -18 \\implies y = 6$, azaz a $(0; 6)$ pont.</li>
</ul>
<p>A keletkező derékszögű háromszög befogói $a = 4,5$ és $b = 6$ egység hosszúak. Pitagorasz-tétellel az átfogó hossza:</p>
<p>$$c = \\sqrt{4,5^{2} + 6^{2}} = \\sqrt{20,25 + 36} = \\sqrt{56,25} = 7,5\\text{ egység}$$</p>
<p>Mivel egy derékszögű háromszög köré írható körének sugara az átfogó fele (Thalész-tétel megfordítása), a keresett sugár:</p>
<p>$$R = \\frac{7,5}{2} = \\mathbf{3,75\\text{ egység}}$$</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 300 260" width="300" height="260" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Rács (1 egység = 20px, Origo = (230, 175)) -->
<g stroke="currentColor" stroke-opacity="0.15" stroke-width="1">
<line x1="30" y1="15" x2="30" y2="245" /><line x1="50" y1="15" x2="50" y2="245" />
<line x1="70" y1="15" x2="70" y2="245" /><line x1="90" y1="15" x2="90" y2="245" />
<line x1="110" y1="15" x2="110" y2="245" /><line x1="130" y1="15" x2="130" y2="245" />
<line x1="150" y1="15" x2="150" y2="245" /><line x1="170" y1="15" x2="170" y2="245" />
<line x1="190" y1="15" x2="190" y2="245" /><line x1="210" y1="15" x2="210" y2="245" />
<line x1="250" y1="15" x2="250" y2="245" /><line x1="270" y1="15" x2="270" y2="245" />
<line x1="15" y1="35" x2="285" y2="35" /><line x1="15" y1="55" x2="285" y2="55" />
<line x1="15" y1="75" x2="285" y2="75" /><line x1="15" y1="95" x2="285" y2="95" />
<line x1="15" y1="115" x2="285" y2="115" /><line x1="15" y1="135" x2="285" y2="135" />
<line x1="15" y1="155" x2="285" y2="155" /><line x1="15" y1="195" x2="285" y2="195" />
<line x1="15" y1="215" x2="285" y2="215" /><line x1="15" y1="235" x2="285" y2="235" />
</g>
<!-- Derékszögű háromszög sötétítve: (-4.5,0)=(140,175), (0,6)=(230,55), (0,0)=(230,175) -->
<polygon points="140,175 230,55 230,175" fill="currentColor" fill-opacity="0.18" />
<!-- Köré írt kör: középpont (-2.25, 3) = (185, 115), r = 3.75*20 = 75px -->
<circle cx="185" cy="115" r="75" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" />
<!-- k körív: C(-6,-2)=(110,215), r=100px -->
<path d="M 32 152 A 100 100 0 0 1 208 235" fill="none" stroke="currentColor" stroke-width="1.6" />
<!-- Egyenesek -->
<line x1="95" y1="235" x2="260" y2="15" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,3" />
<line x1="50" y1="45" x2="280" y2="212.5" stroke="currentColor" stroke-width="1.5" />
<!-- Tengelyek -->
<line x1="15" y1="175" x2="285" y2="175" stroke="currentColor" stroke-width="1.5" />
<polygon points="285,175 278,172 278,178" fill="currentColor" />
<line x1="230" y1="245" x2="230" y2="15" stroke="currentColor" stroke-width="1.5" />
<polygon points="230,15 227,22 233,22" fill="currentColor" />
<!-- Pontok P(170,135) és C(110,215) -->
<circle cx="170" cy="135" r="3" fill="currentColor" />
<circle cx="110" cy="215" r="3" fill="currentColor" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="14">
<text x="155" y="148">P</text>
<text x="95" y="222">C</text>
<text x="278" y="190">x</text>
<text x="216" y="25">y</text>
<text x="247" y="190" font-style="normal" font-size="12">1</text>
<text x="218" y="160" font-style="normal" font-size="12">1</text>
</g>
</svg>
</div>
`
},
{
id: "2024-maj-emelt-08",
year: 2024,
season: "május",
part: "II",
problemNumber: 8,
title: "2024. május – II. rész, 8. feladat",
points: 16,

subtopics: ["vektorok_es_koordinatageometria"],
image: null,

statementHtml: `
<p>A $k_{1}$ kör egyenlete a derékszögű koordináta-rendszerben $x^{2} - 4x + y^{2} - 12y = 13$.</p>
<ol type="a">
<li>Határozza meg a $k_{1}$ kör sugarát és középpontjának koordinátáit! <em>(3 pont)</em></li>
</ol>
<p>A $k_{1}$ körbe írható $ABCD$ húrtrapéz csúcsai $A(4; 13)$, $B(-5; 4)$, $C(4; -1)$ és $D(9; 4)$.</p>
<ol type="a" start="2">
<li>Határozza meg a húrtrapéz magasságát és szögeit! <em>(8 pont)</em></li>
</ol>
<p>A $k_{2}$ kör egyenlete a derékszögű koordináta-rendszerben $x^{2} + y^{2} = 53$.</p>
<ol type="a" start="3">
<li>Hány olyan pont található a $k_{2}$ körvonalon, amelynek mindkét koordinátája egész szám? <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Alakítsuk teljes négyzetté a kör egyenletét:</p>
<p>$$(x - 2)^{2} - 4 + (y - 6)^{2} - 36 = 13 \\implies (x - 2)^{2} + (y - 6)^{2} = 53$$</p>
<p>A $k_{1}$ kör középpontja $\\mathbf{K(2;\\ 6)}$, sugara pedig $\\mathbf{r = \\sqrt{53}}$ ($\\approx 7,28$).</p>

<p><strong>b)</strong> Számítsuk ki az oldalak hosszát a két pont távolságára vonatkozó képlettel:</p>
<ul>
<li>$AB = \\sqrt{(-5 - 4)^{2} + (4 - 13)^{2}} = \\sqrt{81 + 81} = 9\\sqrt{2}$ (az alsó alap)</li>
<li>$CD = \\sqrt{(9 - 4)^{2} + (4 - (-1))^{2}} = \\sqrt{25 + 25} = 5\\sqrt{2}$ (a felső alap)</li>
<li>$AD = \\sqrt{(9 - 4)^{2} + (4 - 13)^{2}} = \\sqrt{25 + 81} = \\sqrt{106}$ (és $BC = \\sqrt{106}$)</li>
</ul>
<p>A húrtrapéz tengelyes szimmetriája miatt a $D$ csúcsból az $AB$ alapra bocsátott magasság talppontja ($T$) az $A$ csúcstól $AT = \\frac{AB - CD}{2} = \\frac{9\\sqrt{2} - 5\\sqrt{2}}{2} = 2\\sqrt{2}$ távolságra van.</p>
<p>Az $ATD$ derékszögű háromszögben Pitagorasz-tétellel a húrtrapéz magassága:</p>
<p>$$m = \\sqrt{AD^{2} - AT^{2}} = \\sqrt{106 - (2\\sqrt{2})^{2}} = \\sqrt{106 - 8} = \\sqrt{98} = \\mathbf{7\\sqrt{2}} \\quad (\\approx \\mathbf{9,90})$$</p>
<p>Az alapon fekvő $\\alpha$ szög koszinusza:</p>
<p>$$\\cos \\alpha = \\frac{AT}{AD} = \\frac{2\\sqrt{2}}{\\sqrt{106}} = \\frac{2}{\\sqrt{53}} \\approx 0,2747 \\implies \\alpha \\approx \\mathbf{74,05^{\\circ}}$$</p>
<p>A tompaszögek nagysága: $\\gamma = \\delta = 180^{\\circ} - 74,05^{\\circ} \\approx \\mathbf{105,95^{\\circ}}$.</p>

<p><strong>c)</strong> Olyan $(x; y)$ egész számpárokat keresünk, amelyekre $x^{2} + y^{2} = 53$. Bontsuk fel az $53$-at két nemnegatív négyzetszám összegére ($0 \\le x^{2} \\le y^{2}$):</p>
<ul>
<li>$0 + 53$ (nem négyzetszám)</li>
<li>$1 + 52$ (nem négyzetszám)</li>
<li>$4 + 49 = 2^{2} + 7^{2}$ (<strong>megfelelő</strong>)</li>
<li>$9 + 44$ (nem négyzetszám)</li>
<li>$16 + 37$ (nem négyzetszám)</li>
<li>$25 + 28$ (nem négyzetszám)</li>
</ul>
<p>Csak a $4$ és a $49$ jó, így $|x| = 2, |y| = 7$ vagy $|x| = 7, |y| = 2$. Az előjelek megválasztásával az összes rácspont a körvonalon: $(2; 7)$, $(2; -7)$, $(-2; 7)$, $(-2; -7)$, $(7; 2)$, $(7; -2)$, $(-7; 2)$, $(-7; -2)$.</p>
<p>Összesen tehát $\\mathbf{8}$ ilyen pont található a $k_{2}$ körvonalon.</p>
`
},
{
id: "2025-maj-emelt-04",
year: 2025,
season: "május",
part: "I",
problemNumber: 4,
title: "2025. május – I. rész, 4. feladat",
points: 11,

subtopics: ["vektorok_es_koordinatageometria"],
image: null,

statementHtml: `
<p>Adott az $A(5; 14)$ és a $B(7; 6)$ pont a koordináta-rendszerben.</p>
<ol type="a">
<li>Írja fel annak a körnek az egyenletét, amely illeszkedik az $A$ és a $B$ pontokra, és a középpontja az $y$ tengelyen van! <em>(7 pont)</em></li>
<li>Az $y = \\frac{1}{2p}(x - u)^{2} + v$ egyenletű parabola tengelypontja a $B$ pont, és a parabola illeszkedik az $A$ pontra. Határozza meg a parabola $p$ paraméterének értékét! <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Mivel a kör középpontja az $y$ tengelyre illeszkedik, koordinátái $C(0; v)$ alakúak. A középpont egyenlő távolságra van az $A(5; 14)$ és a $B(7; 6)$ ponttól ($CA^{2} = CB^{2}$):</p>
<p>$$(5 - 0)^{2} + (14 - v)^{2} = (7 - 0)^{2} + (6 - v)^{2}$$</p>
<p>$$25 + 196 - 28v + v^{2} = 49 + 36 - 12v + v^{2}$$</p>
<p>$$221 - 28v = 85 - 12v \\implies 16v = 136 \\implies v = 8,5$$</p>
<p>A kör középpontja tehát $C(0; 8,5)$, sugarának négyzete pedig:</p>
<p>$$r^{2} = CA^{2} = 5^{2} + (14 - 8,5)^{2} = 25 + 30,25 = 55,25$$</p>
<p>A keresett kör egyenlete: $\\mathbf{x^{2} + (y - 8,5)^{2} = 55,25}$.</p>

<p><strong>b)</strong> Mivel a parabola tengelypontja a $B(7; 6)$ pont, ezért $u = 7$ és $v = 6$, így a parabola egyenlete:</p>
<p>$$y = \\frac{1}{2p}(x - 7)^{2} + 6$$</p>
<p>A parabola átmegy az $A(5; 14)$ ponton, ezért behelyettesítve $x = 5$-öt és $y = 14$-et:</p>
<p>$$14 = \\frac{1}{2p}(5 - 7)^{2} + 6 \\implies 8 = \\frac{4}{2p} = \\frac{2}{p} \\implies p = \\frac{2}{8} = \\mathbf{\\frac{1}{4}} \\quad (\\mathbf{0,25})$$</p>
`
},
{
id: "2025-okt-emelt-04",
year: 2025,
season: "október",
part: "I",
problemNumber: 4,
title: "2025. október – I. rész, 4. feladat",
points: 12,

subtopics: ["koordinatageometria"],
image: null,

statementHtml: `
<p>A derékszögű koordináta-rendszerben adott az $A(-12; 21)$ és a $B(6; -3)$ pont.</p>
<ol type="a">
<li>Adja meg a pontok által meghatározott szakasz $f$ felezőmerőlegesének egyenletét, és számítsa ki, hány fokos szöget zár be az $f$ egyenes az $y$ tengellyel! <em>(6 pont)</em></li>
</ol>
<p>Egy $26$ egység sugarú kör áthalad a $P(24; 6)$ ponton, a középpontja pedig illeszkedik az $y$ tengelyre.</p>
<ol type="a" start="2">
<li>Határozza meg a kör egyenletét! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az $AB$ szakasz $F$ felezőpontjának koordinátái:</p>
<p>$$F\\left(\\frac{-12 + 6}{2}; \\frac{21 + (-3)}{2}\\right) = F(-3; 9)$$</p>
<p>Az $f$ felezőmerőleges egy normálvektora az $\\overrightarrow{AB} = (6 - (-12); -3 - 21) = (18; -24)$ vektor, amellyel párhuzamos az egyszerűbb $\\mathbf{n} = (3; -4)$ normálvektor is.</p>
<p>Az $f$ egyenes egyenlete: $3x - 4y = 3 \\cdot (-3) - 4 \\cdot 9$, azaz:</p>
<p>$$\\mathbf{3x - 4y = -45} \\qquad \\left(\\text{vagy } y = \\frac{3}{4}x + 11,25\\right)$$</p>
<p>Az egyenes meredeksége $m = \\frac{3}{4} = 0,75$, így az $x$ tengely pozitív felével bezárt $\\alpha$ irányszögére $\\operatorname{tg} \\alpha = 0,75 \\implies \\alpha \\approx 36,87^{\\circ}$.</p>
<p>Az $f$ egyenes és az $y$ tengely által bezárt hegyesszög ennek pótszöge: $90^{\\circ} - 36,87^{\\circ} \\approx \\mathbf{53,1^{\\circ}}$.</p>

<p><strong>b)</strong> Mivel a kör középpontja illeszkedik az $y$ tengelyre, koordinátái $C(0; v)$ alakúak, így a kör egyenlete $x^{2} + (y - v)^{2} = 26^{2}$.</p>
<p>A $P(24; 6)$ pont rajta van a körön, ezért koordinátái kielégítik a kör egyenletét:</p>
<p>$$24^{2} + (6 - v)^{2} = 26^{2} \\implies 576 + (6 - v)^{2} = 676 \\implies (6 - v)^{2} = 100$$</p>
<p>Ebből $6 - v = 10$ vagy $6 - v = -10$, vagyis $v_{1} = -4$ és $v_{2} = 16$.</p>
<p>Két ilyen kör létezik, ezek egyenletei:</p>
<p>$$\\mathbf{x^{2} + (y + 4)^{2} = 676} \\qquad \\text{vagy} \\qquad \\mathbf{x^{2} + (y - 16)^{2} = 676}$$</p>
`
},
],

trigonometria: [
//Ide jönnek a trigonometria feladatok:
{
id: "2021-okt-emelt-04",
year: 2021,
season: "október",
part: "I",
problemNumber: 4,
title: "2021. október – I. rész, 4. feladat",
points: 14,

subtopics: ["trigonometria", "kombinatorika", "leiro_statisztika", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Egy többnapos nemzetközi matematikakonferencia minden résztvevője belépőkártyát kap, amelyen a $PQRST$ konvex ötszög és annak átlói láthatók. A szervezők úgy tervezik, hogy egy-egy belépőkártyán az ötszög oldalai és átlói közül valahányat (egyet vagy többet, akár az összeset, de az is lehet, hogy egyet sem) megvastagítanak, így a különböző személyek különböző ábrájú kártyát kapnak. Az elektronikus kapu optikai leolvasója ez alapján engedélyezi a belépést, és elvégzi a személy regisztrációját. (Két belépőkártya különböző, ha az egyiken szerepel olyan megvastagított szakasz, amelyik a másikon nem.)</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 220 265" width="220" height="265" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Kártya keret -->
<rect x="10" y="10" width="200" height="245" rx="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" />
<!-- Fejléc és nyíl -->
<text x="100" y="34" fill="currentColor" font-family="Times New Roman, serif" font-size="13" font-weight="bold" text-anchor="middle">BELÉPŐKÁRTYA</text>
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="186" y1="38" x2="186" y2="18" />
<polyline points="178,26 186,18 194,26" />
</g>
<!-- Ötszög oldalai és átlói: P(100,62), Q(38,132), R(68,222), S(132,222), T(182,142) -->
<g stroke="currentColor" stroke-width="1.2">
<!-- Oldalak -->
<polygon points="100,62 38,132 68,222 132,222 182,142" fill="none" />
<!-- Átlók -->
<line x1="100" y1="62" x2="68" y2="222" />
<line x1="100" y1="62" x2="132" y2="222" />
<line x1="38" y1="132" x2="132" y2="222" />
<line x1="38" y1="132" x2="182" y2="142" />
<line x1="68" y1="222" x2="182" y2="142" />
</g>
<!-- Csúcsok feliratai -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="16" font-style="italic" text-anchor="middle">
<text x="100" y="54">P</text>
<text x="25" y="135">Q</text>
<text x="62" y="240">R</text>
<text x="136" y="240">S</text>
<text x="193" y="146">T</text>
</g>
</svg>
</div>
<p>A konferenciának $400$ résztvevője lesz.</p>
<ol type="a">
<li>Jut-e mindenkinek különböző belépőkártya? <em>(3 pont)</em></li>
</ol>
<p>A konferencia épülete egy háromszög alakú területen van. Ha a háromszög csúcsai $A$, $B$ és $C$, akkor $AB = AC = 130\\text{ méter}$, és $BC = 100\\text{ méter}$. A háromszög alakú területet kettéosztja az egyenes $CD$ kerítés úgy, hogy a $BCD$ háromszög alakú rész területe $2000\\text{ m}^2$. ($D$ az $AB$ oldalon van.)</p>
<ol type="a" start="2">
<li>Milyen hosszú a $CD$ kerítés? <em>(7 pont)</em></li>
</ol>
<p>A konferencián $200$ magyar, $70$ angol és $130$ német matematikus vesz részt. Az angolok életkorának átlaga $44$ év, a németeké $48$ év, az összes résztvevő életkorának átlaga $45{,}7$ év.</p>
<ol type="a" start="3">
<li>Mennyi a magyar résztvevők életkorának átlaga? <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A konvex ötszögnek $5$ oldala és $\\frac{5 \\cdot 2}{2} = 5$ átlója van, tehát összesen $10$ szakasz szerepel az ábrán. Mind a $10$ szakasz egymástól függetlenül kétféle lehet (megvastagított vagy vékony), így a különböző belépőkártyák száma:</p>
$$2^{10} = 1024$$
<p>Mivel $1024 > 400$, <strong>igen, mindenkinek jut különböző belépőkártya</strong>.</p>

<p><strong>b)</strong> Az $ABC$ egyenlő szárú háromszög $BC$ alapjának felezőpontját jelölje $F$. Ekkor $BF = FC = 50\\text{ m}$, és az $ABF$ derékszögű háromszögben a $B$ csúcsnál lévő $\\beta$ szögre:</p>
$$\\cos \\beta = \\frac{50}{130} = \\frac{5}{13} \\quad (\\beta \\approx 67{,}38^\\circ)$$
<p>A Pitagorasz-tételből $AF = \\sqrt{130^2 - 50^2} = 120\\text{ m}$, így $\\sin \\beta = \\frac{120}{130} = \\frac{12}{13}$.</p>
<p>A $BCD$ háromszög területe $T_{BCD} = 2000\\text{ m}^2$, ezért:</p>
$$\\frac{BD \\cdot BC \\cdot \\sin \\beta}{2} = 2000 \\implies \\frac{BD \\cdot 100 \\cdot \\frac{12}{13}}{2} = 2000 \\implies BD = \\frac{4000 \\cdot 13}{1200} = \\frac{130}{3}\\text{ m } (\\approx 43{,}33\\text{ m})$$
<p>Írjuk fel a koszinusztételt a $BCD$ háromszögben a $CD$ oldalra:</p>
$$CD^2 = BD^2 + BC^2 - 2 \\cdot BD \\cdot BC \\cdot \\cos \\beta = \\left(\\frac{130}{3}\\right)^2 + 100^2 - 2 \\cdot \\frac{130}{3} \\cdot 100 \\cdot \\frac{5}{13}$$
$$CD^2 = \\frac{16900}{9} + 10000 - \\frac{10000}{3} = \\frac{16900 + 90000 - 30000}{9} = \\frac{76900}{9}$$
<p>Ebből a kerítés hossza: $CD = \\frac{\\sqrt{76900}}{3} \\approx \\mathbf{92{,}4\\text{ méter}}$.</p>

<p><strong>c)</strong> Jelölje $x$ a magyar résztvevők életkorának átlagát (években). A súlyozott számtani átlag definíciója szerint:</p>
$$\\frac{200x + 70 \\cdot 44 + 130 \\cdot 48}{200 + 70 + 130} = 45{,}7$$
$$\\frac{200x + 3080 + 6240}{400} = 45{,}7$$
$$200x + 9320 = 18280 \\implies 200x = 8960 \\implies x = \\mathbf{44{,}8}$$
<p>A magyar résztvevők életkorának átlaga tehát $\\mathbf{44{,}8\\text{ év}}$.</p>
`
},
{
id: "2019-okt-emelt-05",
year: 2019,
season: "október",
part: "II",
problemNumber: 5,
title: "2019. október – II. rész, 5. feladat",
points: 16,

subtopics: ["trigonometria", "sikbeli_es_terbeli_alakzatok", "kerulet_terulet_felszin_terfogat", "fuggvenytan"],
image: null,

statementHtml: `
<ol type="a">
<li>Döntse el, hogy igaz-e a következő állítás! Válaszát indokolja!<br>
<em>Ha egy háromszög két magassága egyenlő hosszúságú, akkor a háromszög egyenlő szárú.</em> <em>(4 pont)</em></li>
</ol>
<p>Egy háromszögben a szokásos jelölésekkel $a = 3$, $b = \\sqrt{27}$ és $\\beta = 2\\alpha$.</p>
<ol type="a" start="2">
<li>Számítsa ki a háromszög szögeit! <em>(5 pont)</em></li>
</ol>
<p>Az egységnyi oldalú, szabályos $ABC$ háromszögbe olyan $PQRS$ téglalapot írunk, melynek $PQ$ oldala az $AB$ oldalra illeszkedik, $R$ a $BC$ oldal pontja, $S$ pedig a $CA$ oldalé.</p>
<ol type="a" start="3">
<li>Határozza meg a $PQRS$ téglalap területének maximális értékét! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> <strong>Az állítás igaz.</strong> Jelölje a háromszög két egyenlő hosszúságú magasságát $m_a$ és $m_b$ ($m_a = m_b$). A háromszög területét mindkét oldalhoz tartozó magassággal felírva:</p>
$$T = \\frac{a \\cdot m_a}{2} = \\frac{b \\cdot m_b}{2}$$
<p>Mivel $m_a = m_b > 0$, mindkét oldalt megszorozva $2$-vel és elosztva $m_a$-val adódik, hogy $a = b$, vagyis a háromszög valóban egyenlő szárú.</p>

<p><strong>b)</strong> Alkalmazzuk a szinusztételt a háromszög $a$ és $b$ oldalaira:</p>
$$\\frac{b}{a} = \\frac{\\sin \\beta}{\\sin \\alpha} \\implies \\frac{\\sqrt{27}}{3} = \\frac{\\sin(2\\alpha)}{\\sin \\alpha}$$
<p>Felhasználva, hogy $\\sqrt{27} = 3\\sqrt{3}$, valamint $\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$ (és $\\sin\\alpha \\ne 0$):</p>
$$\\sqrt{3} = \\frac{2\\sin\\alpha\\cos\\alpha}{\\sin\\alpha} = 2\\cos\\alpha \\implies \\cos\\alpha = \\frac{\\sqrt{3}}{2}$$
<p>Mivel $\\alpha$ háromszög belső szöge ($0^\\circ < \\alpha < 180^\\circ$), ezért $\\mathbf{\\alpha = 30^\\circ}$, ebből $\\mathbf{\\beta = 2 \\cdot 30^\\circ = 60^\\circ}$, a harmadik szög pedig $\\mathbf{\\gamma = 180^\\circ - 30^\\circ - 60^\\circ = 90^\\circ}$.</p>

<p><strong>c)</strong> Jelölje a téglalap $PQ$ oldalának hosszát $x$ ($0 < x < 1$).</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 220" width="260" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Szabályos ABC háromszög: A(30, 195), B(230, 195), C(130, 21.8) -->
<polygon points="30,195 230,195 130,21.8" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Beírt PQRS téglalap (x=0.5 esetén): P(80, 195), Q(180, 195), R(180, 108.4), S(80, 108.4) -->
<rect x="80" y="108.4" width="100" height="86.6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.6" />
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14">
<text x="16" y="202" font-style="italic">A</text>
<text x="236" y="202" font-style="italic">B</text>
<text x="125" y="15" font-style="italic">C</text>
<text x="76" y="211" font-style="italic">P</text>
<text x="176" y="211" font-style="italic">Q</text>
<text x="186" y="108" font-style="italic">R</text>
<text x="66" y="108" font-style="italic">S</text>
<text x="126" y="189" font-style="italic">x</text>
<text x="45" y="188" font-size="12">60°</text>
<text x="197" y="188" font-size="12">60°</text>
</g>
</svg>
</div>
<p>A szimmetria miatt $AP = QB = \\frac{1 - x}{2}$. Az $APS$ derékszögű háromszögben $PAS\\sphericalangle = 60^\\circ$, ezért:</p>
$$PS = QR = AP \\cdot \\tan 60^\\circ = \\frac{1 - x}{2} \\cdot \\sqrt{3} = \\frac{\\sqrt{3}}{2}(1 - x)$$
<p>A $PQRS$ téglalap területe az $x$ függvényében:</p>
$$T(x) = PQ \\cdot PS = \\frac{\\sqrt{3}}{2}x(1 - x) \\quad (0 < x < 1)$$
<p>Ez egy lefelé nyitott parabola, amelynek zérushelyei $x_1 = 0$ és $x_2 = 1$, így a maximumhely a két zérushely számtani közepe: $x = \\frac{0 + 1}{2} = 0{,}5 \\in ]0; 1[$.</p>
<p>A téglalap területének maximális értéke tehát:</p>
$$T(0{,}5) = \\frac{\\sqrt{3}}{2} \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\mathbf{\\frac{\\sqrt{3}}{8}} \\quad (\\approx 0{,}217)$$
`
},
{
id: "2021-maj-emelt-02",
year: 2021,
season: "május",
part: "I",
problemNumber: 2,
title: "2021. május – I. rész, 2. feladat",
points: 15,

subtopics: ["trigonometria", "kombinatorika", "kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Az $ABCD$ konvex négyszögben $AB = 50\\text{ m}$, $BC = 60\\text{ m}$, $CD = 70\\text{ m}$, továbbá $BAD\\sphericalangle = BCD\\sphericalangle = 100{,}3^\\circ$.</p>
<ol type="a">
<li>Számítsa ki a négyszög területét! <em>(9 pont)</em></li>
</ol>
<p>Az $ABCD$ konvex négyszöget az átlói négy háromszögre bontják. Ezeket pirosra, kékre, sárgára vagy zöldre színezzük úgy, hogy bármely két szomszédos háromszög különböző színű legyen, de az egymással szemben fekvők azonos színűek is lehetnek. (Két háromszög szomszédos, ha van közös oldaluk.)</p>
<ol type="a" start="2">
<li>Hány olyan különböző színezés lehetséges, amelyhez pontosan $3$ színt használunk? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $BD$ átló két háromszögre bontja az $ABCD$ konvex négyszöget: az $ABD$ és a $BCD$ háromszögre.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 210" width="320" height="210" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Csúcsok: A(65,35), B(35,145), C(165,175), D(265,65) -->
<polygon points="65,35 35,145 165,175 265,65" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="35" y1="145" x2="265" y2="65" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3" />
<!-- Szögívek -->
<path d="M 60 53 A 18 18 0 0 0 83 38" fill="none" stroke="currentColor" stroke-width="1.2" />
<path d="M 148 171 A 18 18 0 0 1 177 162" fill="none" stroke="currentColor" stroke-width="1.2" />
<!-- Feliratok -->
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="52" y="28" font-weight="bold">A</text>
<text x="20" y="152" font-weight="bold">B</text>
<text x="163" y="193" font-weight="bold">C</text>
<text x="272" y="65" font-weight="bold">D</text>
<text x="32" y="92">50</text>
<text x="90" y="175">60</text>
<text x="225" y="132">70</text>
<text x="72" y="62" font-size="11">100,3°</text>
<text x="142" y="154" font-size="11">100,3°</text>
<text x="172" y="95" font-style="italic">ε</text>
</g>
</svg>
</div>
<p>A $BCD$ háromszög területe két oldal és a közbezárt szög segítségével:</p>
$$T_{BCD} = \\frac{BC \\cdot CD \\cdot \\sin 100{,}3^\\circ}{2} = \\frac{60 \\cdot 70 \\cdot \\sin 100{,}3^\\circ}{2} \\approx 2066{,}1\\text{ m}^2$$
<p>Írjuk fel a koszinusztételt a $BCD$ háromszögben a $BD$ átlóra:</p>
$$BD^2 = 60^2 + 70^2 - 2 \\cdot 60 \\cdot 70 \\cdot \\cos 100{,}3^\\circ \\approx 3600 + 4900 + 1501{,}8 = 10\\,001{,}8 \\implies BD \\approx 100{,}0\\text{ m}$$
<p>Az $ABD$ háromszögben az $ADB\\sphericalangle = \\varepsilon$ szögre alkalmazzuk a szinusztételt ($BD > AB$ miatt $\\varepsilon$ hegyesszög):</p>
$$\\frac{\\sin \\varepsilon}{\\sin 100{,}3^\\circ} = \\frac{50}{100{,}0} \\implies \\sin \\varepsilon \\approx 0{,}4919 \\implies \\varepsilon \\approx 29{,}47^\\circ$$
<p>Ebből a harmadik szög: $ABD\\sphericalangle = 180^\\circ - 100{,}3^\\circ - 29{,}47^\\circ = 50{,}23^\\circ$. Az $ABD$ háromszög területe:</p>
$$T_{ABD} = \\frac{AB \\cdot BD \\cdot \\sin 50{,}23^\\circ}{2} = \\frac{50 \\cdot 100{,}0 \\cdot \\sin 50{,}23^\\circ}{2} \\approx 1921{,}5\\text{ m}^2$$
<p>A négyszög teljes területe:</p>
$$T_{ABCD} = T_{BCD} + T_{ABD} \\approx 2066{,}1 + 1921{,}5 \\approx \\mathbf{3988\\text{ m}^2} \\quad (\\text{vagy } 3987\\text{ m}^2)$$

<p><strong>b)</strong> A $4$ szín közül a felhasznált $3$ színt $\\binom{4}{3} = 4$-féleképpen választhatjuk ki.</p>
<p>Mivel $4$ háromszöget színezünk $3$ színnel, a skatulyaelv miatt pontosan két háromszögnek azonos színűnek kell lennie. Mivel szomszédos háromszögek nem lehetnek egyformák, ez a két azonos színű háromszög csak szemközti lehet (erre $2$ lehetőség van: az $AB$-re és $CD$-re illeszkedő, vagy a $BC$-re és $DA$-ra illeszkedő pár).</p>
<p>A kiválasztott szemközti pár színét $3$-féleképpen adhatjuk meg, a maradék két egymással szemközti háromszöget pedig a fennmaradó $2$ színnel $2! = 2$-féleképpen színezhetjük ki.</p>
<p>A megfelelő színezések száma összesen:</p>
$$4 \\cdot 2 \\cdot 3 \\cdot 2 = \\mathbf{48}$$
`
},
{
id: "2022-okt-emelt-06",
year: 2022,
season: "október",
part: "II",
problemNumber: 6,
title: "2022. október – II. rész, 6. feladat",
points: 16,

subtopics: ["trigonometria", "kerulet_terulet_felszin_terfogat", "sikbeli_es_terbeli_alakzatok"],
image: null,

statementHtml: `
<p>Egy ingatlanhirdetésben sík területen fekvő legelőt kínálnak eladásra. A legelő alakja konvex négyszög, ennek csúcsait jelölje $A, B, C$ és $D$. A négyszög három oldala $AB = 126\\text{ m}$, $BC = 65\\text{ m}$, $CD = 80\\text{ m}$, két szöge $ABC\\sphericalangle = 122,5^{\\circ}$ és $ADC\\sphericalangle = 90^{\\circ}$.<br>
A legelőt $0,9\\text{ hektár}$ területűnek hirdeti az eladó.</p>
<ol type="a">
<li>Hány százalékkal nagyobb a legelő valódi területe a meghirdetettnél? ($1\\text{ ha} = 10\\,000\\text{ m}^{2}$) <em>(6 pont)</em></li>
</ol>
<p>Egy itatóvályú alakja háromszög alapú egyenes hasáb. Vízszintes helyzetében a vályú felül nyitott, a hasábnak ez a lapja párhuzamos a vízszintes talaj síkjával, a háromszög alakú lapok pedig a talaj síkjára merőlegesek (ld. az ábrát). A szabályos háromszög alakú lemezek oldalai $38\\text{ cm}$ hosszúak, a két téglalap alakú oldallap pedig $38\\text{ cm} \\times 72\\text{ cm}$-es.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 190" width="360" height="190" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Megdöntött vályú -->
<!-- Hátsó (nem látható) élek -->
<line x1="90" y1="62" x2="295" y2="25" stroke="currentColor" stroke-width="1.1" />
<line x1="122" y1="158" x2="327" y2="121" stroke="currentColor" stroke-width="1.1" />
<!-- Vízfelszín háromszög (122,158) - (295,25) - (327,121) sötétítve -->
<polygon points="122,158 295,25 327,121" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.4" />
<!-- Látható élek -->
<g stroke="currentColor" stroke-width="2" fill="none">
<!-- Bal szabályos háromszög -->
<polygon points="40,72 90,62 122,158" />
<!-- Jobb szabályos háromszög -->
<polygon points="245,35 295,25 327,121" />
<!-- Felső elülső él -->
<line x1="40" y1="72" x2="245" y2="35" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="48" y="130">38 cm</text>
<text x="235" y="158">72 cm</text>
</g>
</svg>
</div>
<p>A vízszintes helyzetű vályú kezdetben tele van vízzel. A vályú egyik végét megemeljük, ezért a víz egy része kifolyik belőle. A vályúban ekkor a vízfelszín a bal oldali szabályos háromszög alsó csúcsától a jobb oldali szabályos háromszög felső éléig ér, ahogyan az ábra mutatja.</p>
<ol type="a" start="2">
<li>Igazolja, hogy ekkor a vályúban (egészre kerekítve) $15\\text{ liter}$ víz van! <em>(5 pont)</em></li>
</ol>
<p>A vályút ezután visszafektetjük eredeti, vízszintes helyzetébe.</p>
<ol type="a" start="3">
<li>Hány $\\text{cm}$ magasan áll a víz a vályúban ekkor? <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Osszuk fel az $ABCD$ konvex négyszöget az $AC$ átlóval az $ABC$ és az $ADC$ háromszögekre!</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 185" width="280" height="185" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- A(30, 155), B(195, 155), C(240, 88), D(135, 25) -->
<polygon points="30,155 195,155 240,88 135,25" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="30" y1="155" x2="240" y2="88" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5,3" />
<!-- Derékszög jel D-nél -->
<path d="M 124 38 A 15 15 0 0 0 146 39" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="135" cy="34" r="1.3" fill="currentColor" />
<!-- Szögív B-nél -->
<path d="M 172 155 A 23 23 0 0 1 208 136" fill="none" stroke="currentColor" stroke-width="1.2" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="15">
<text x="15" y="162">A</text>
<text x="198" y="168">B</text>
<text x="247" y="92">C</text>
<text x="131" y="18">D</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="12">
<text x="112" y="172">126</text>
<text x="225" y="128">65</text>
<text x="192" y="52">80</text>
<text x="165" y="143" font-size="11">122,5°</text>
</g>
</svg>
</div>
<p>Az $ABC$ háromszög területe a két oldal és a közbezárt szög képletével:</p>
<p>$$T_{ABC} = \\frac{126 \\cdot 65 \\cdot \\sin 122,5^{\\circ}}{2} \\approx 3453,7\\text{ m}^{2}$$</p>
<p>Az $AC$ átló hossza az $ABC$ háromszögben koszinusztétellel:</p>
<p>$$AC = \\sqrt{126^{2} + 65^{2} - 2 \\cdot 126 \\cdot 65 \\cdot \\cos 122,5^{\\circ}} \\approx 170,0\\text{ m}$$</p>
<p>Az $ADC$ derékszögű háromszögből Pitagorasz-tétellel $AD = \\sqrt{170,0^{2} - 80^{2}} = 150,0\\text{ m}$, így területe:</p>
<p>$$T_{ADC} = \\frac{AD \\cdot CD}{2} = \\frac{150,0 \\cdot 80}{2} = 6000\\text{ m}^{2}$$</p>
<p>A legelő valódi területe $T = 3453,7 + 6000 = 9453,7\\text{ m}^{2} \\approx 0,9454\\text{ ha}$. A meghirdetett $0,9\\text{ ha} = 9000\\text{ m}^{2}$-es területhez viszonyítva:</p>
<p>$$\\frac{9453,7}{9000} \\approx 1,0504$$</p>
<p>Tehát a legelő valódi területe körülbelül $\\mathbf{5\\%}$-kal nagyobb a meghirdetettnél.</p>

<p><strong>b)</strong> A megdöntött vályúban maradt víztömeg egy olyan háromszög alapú gúla, amelynek alaplapja a jobb oldali, $a = 38\\text{ cm}$ oldalú szabályos háromszög, magassága pedig a hasáb oldaléle, $m = 72\\text{ cm}$.</p>
<p>A szabályos háromszög alaplap területe:</p>
<p>$$T_{\\text{alap}} = \\frac{38^{2}\\sqrt{3}}{4} = 361\\sqrt{3} \\approx 625,27\\text{ cm}^{2}$$</p>
<p>A gúla alakú víztömeg térfogata:</p>
<p>$$V_{\\text{víz}} = \\frac{T_{\\text{alap}} \\cdot m}{3} = \\frac{625,27 \\cdot 72}{3} \\approx 15\\,006,5\\text{ cm}^{3} \\approx 15,01\\text{ dm}^{3}$$</p>
<p>Mivel $1\\text{ dm}^{3} = 1\\text{ liter}$, a vályúban egészre kerekítve valóban $\\mathbf{15\\text{ liter}}$ víz maradt.</p>

<p><strong>c)</strong> Visszafektetve a vályút, a víz egy $m = 72\\text{ cm}$ magasságú, szabályos háromszög alapú hasábot tölt ki. Mivel a víz térfogata a teljes vályú térfogatának pontosan a harmada, a vízoszlop szabályos háromszög alaplapjának területe is harmada a teljes $38\\text{ cm}$ oldalú szabályos háromszög területének:</p>
<p>$$T_{\\text{víz alap}} = \\frac{T_{\\text{alap}}}{3}$$</p>
<p>Két szabályos háromszög hasonló, és területük aránya a hasonlóság arányának négyzetével egyenlő, így a hasonlóság aránya $\\lambda = \\frac{1}{\\sqrt{3}}$. A teljes háromszög magassága $h_{0} = 38 \\cdot \\frac{\\sqrt{3}}{2}$, ezért a vízszint magassága:</p>
<p>$$h = h_{0} \\cdot \\frac{1}{\\sqrt{3}} = 38 \\cdot \\frac{\\sqrt{3}}{2} \\cdot \\frac{1}{\\sqrt{3}} = \\mathbf{19\\text{ cm}}$$</p>
`
},
{
id: "2024-okt-emelt-04",
year: 2024,
season: "október",
part: "I",
problemNumber: 4,
title: "2024. október – I. rész, 4. feladat",
points: 15,

subtopics: ["trigonometria"],
image: null,

statementHtml: `
<p>Tekintsük azokat a háromszögeket, amelyeknek $a$, $b$ és $c$ oldalaira teljesül, hogy (centiméterben mérve) $b = a + 4$ és $c = a + 8$.</p>
<ol type="a">
<li>Adott egy ilyen tulajdonságú háromszög, melynek legnagyobb szöge $120^{\\circ}$. Határozza meg a háromszög oldalainak hosszát! <em>(6 pont)</em></li>
<li>Adott egy ilyen tulajdonságú háromszög, melynek leghosszabb oldala $24\\text{ cm}$ hosszú. Határozza meg a háromszög területét! <em>(5 pont)</em></li>
<li>Igazolja, hogy minden ilyen tulajdonságú háromszög kerülete nagyobb, mint $24\\text{ cm}$! <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A háromszög legnagyobb szöge a leghosszabb oldallal, vagyis a $c$ oldallal szemben található. Alkalmazzuk a koszinusztételt a $c$ oldalra:</p>
<p>$$c^{2} = a^{2} + b^{2} - 2ab \\cos 120^{\\circ}$$</p>
<p>$$(a + 8)^{2} = a^{2} + (a + 4)^{2} - 2a(a + 4) \\cdot (-0,5)$$</p>
<p>$$a^{2} + 16a + 64 = a^{2} + a^{2} + 8a + 16 + a^{2} + 4a$$</p>
<p>Nullára rendezve: $2a^{2} - 4a - 48 = 0 \\implies a^{2} - 2a - 24 = 0$.</p>
<p>A másodfokú egyenlet megoldásai: $a_{1} = 6$ és $a_{2} = -4$. Mivel az oldalhossz pozitív, csak az $a = 6$ lehetséges.</p>
<p>A háromszög oldalai tehát $\\mathbf{6\\text{ cm}}$, $\\mathbf{10\\text{ cm}}$ és $\\mathbf{14\\text{ cm}}$ (amelyekre a háromszög-egyenlőtlenség is teljesül, mert $6 + 10 > 14$).</p>

<p><strong>b)</strong> A leghosszabb oldal $c = 24\\text{ cm}$, innen $a = 24 - 8 = 16\\text{ cm}$ és $b = 16 + 4 = 20\\text{ cm}$.</p>
<p>Számítsuk ki a háromszög területét Héron-képlettel. A félkerület: $s = \\frac{16 + 20 + 24}{2} = 30\\text{ cm}$.</p>
<p>$$T = \\sqrt{s(s - a)(s - b)(s - c)} = \\sqrt{30 \\cdot (30 - 16) \\cdot (30 - 20) \\cdot (30 - 24)} = \\sqrt{30 \\cdot 14 \\cdot 10 \\cdot 6} = \\sqrt{25\\,200} = \\mathbf{60\\sqrt{7}\\text{ cm}^{2}} \\quad (\\approx \\mathbf{158,75\\text{ cm}^{2}})$$</p>

<p><strong>c)</strong> Mivel $c$ a leghosszabb oldal ($a < b < c$), a háromszög pontosan akkor szerkeszthető meg, ha a két rövidebb oldal összege nagyobb a harmadiknál (háromszög-egyenlőtlenség):</p>
<p>$$a + b > c \\implies a + (a + 4) > a + 8 \\implies 2a + 4 > a + 8 \\implies a > 4$$</p>
<p>Ebből a háromszög kerülete:</p>
<p>$$K = a + b + c = a + (a + 4) + (a + 8) = 3a + 12 > 3 \\cdot 4 + 12 = 24\\text{ cm}$$</p>
<p>Ezzel igazoltuk, hogy minden ilyen tulajdonságú háromszög kerülete nagyobb $24\\text{ cm}$-nél.</p>
`
},
{
id: "2025-maj-emelt-03",
year: 2025,
season: "május",
part: "I",
problemNumber: 3,
title: "2025. május – I. rész, 3. feladat",
points: 12,

subtopics: ["trigonometria"],
image: null,

statementHtml: `
<p>Az $\\{a_{n}\\}$ sorozat tagjaira $n \\ge 2$ esetén az $a_{n} = a_{n-1} + n$ összefüggés teljesül. Egy négyszög belső szögei (fokban mérve) $a_{1}$, $a_{2}$, $a_{3}$ és $a_{4}$.</p>
<ol type="a">
<li>Határozza meg a négyszög belső szögeinek nagyságát! <em>(5 pont)</em></li>
</ol>
<p>Az $ABCD$ négyszög oldalai, átlói és szögei közül ismertek a következők: $AB = 18\\text{ cm}$, $AD = 15\\text{ cm}$, $AC = 20\\text{ cm}$, $DAB\\sphericalangle = 90^{\\circ}$, $ABC\\sphericalangle = 70^{\\circ}$.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 270" width="320" height="270" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- A(50, 235), D(50, 85), B(230, 235), C(172.5, 76.7) -->
<polygon points="50,235 230,235 172.5,76.7 50,85" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="50" y1="235" x2="172.5" y2="76.7" stroke="currentColor" stroke-width="1.6" />
<!-- Derékszög jel A-nál -->
<path d="M 50 207 A 28 28 0 0 1 78 235" fill="none" stroke="currentColor" stroke-width="1.4" />
<circle cx="59" cy="226" r="1.5" fill="currentColor" />
<!-- 70 fokos szögív B-nél -->
<path d="M 200 235 A 30 30 0 0 1 219.7 206.8" fill="none" stroke="currentColor" stroke-width="1.4" />
<!-- Csúcsok -->
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="38" y="252">A</text>
<text x="235" y="252">B</text>
<text x="176" y="68">C</text>
<text x="38" y="76">D</text>
</g>
<!-- Méretek -->
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="8" y="162">15 cm</text>
<text x="140" y="253" text-anchor="middle">18 cm</text>
<text x="122" y="162">20 cm</text>
<text x="184" y="226">70°</text>
</g>
</svg>
</div>
<ol type="a" start="2">
<li>Határozza meg a négyszög $BC$ és $CD$ oldalának hosszát! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A megadott rekurzív összefüggés alapján fejezzük ki a szögeket $a_{1}$ segítségével:</p>
<p>$$a_{2} = a_{1} + 2, \\qquad a_{3} = a_{2} + 3 = a_{1} + 5, \\qquad a_{4} = a_{3} + 4 = a_{1} + 9$$</p>
<p>A négyszög belső szögeinek összege $360^{\\circ}$, így:</p>
<p>$$a_{1} + (a_{1} + 2) + (a_{1} + 5) + (a_{1} + 9) = 360 \\implies 4a_{1} + 16 = 360 \\implies 4a_{1} = 344 \\implies a_{1} = 86$$</p>
<p>A négyszög belső szögei tehát $\\mathbf{86^{\\circ}}$, $\\mathbf{88^{\\circ}}$, $\\mathbf{91^{\\circ}}$ és $\\mathbf{95^{\\circ}}$.</p>

<p><strong>b)</strong> Alkalmazzuk a szinusztételt az $ABC$ háromszögben a $BCA\\sphericalangle = \\gamma$ szögre:</p>
<p>$$\\frac{\\sin \\gamma}{\\sin 70^{\\circ}} = \\frac{18}{20} = 0,9 \\implies \\sin \\gamma = 0,9 \\cdot \\sin 70^{\\circ} \\approx 0,8457$$</p>
<p>Mivel az $AB = 18\\text{ cm}$ oldal rövidebb az $AC = 20\\text{ cm}$ oldalnál, a vele szemközti $\\gamma$ szög kisebb $70^{\\circ}$-nál (hegyesszög), így $\\gamma \\approx 57,75^{\\circ}$.</p>
<p>Ebből a háromszög harmadik szöge: $CAB\\sphericalangle = 180^{\\circ} - 70^{\\circ} - 57,75^{\\circ} = 52,25^{\\circ}$.</p>
<p>Az $ABC$ háromszögben koszinusztétellel (vagy szinusztétellel) a $BC$ oldal hossza:</p>
<p>$$BC^{2} = 18^{2} + 20^{2} - 2 \\cdot 18 \\cdot 20 \\cdot \\cos 52,25^{\\circ} \\approx 324 + 400 - 440,81 = 283,19 \\implies BC \\approx \\mathbf{16,83\\text{ cm}}$$</p>
<p>Mivel $DAB\\sphericalangle = 90^{\\circ}$, az $ACD$ háromszög $A$ csúcsnál lévő szöge: $DAC\\sphericalangle = 90^{\\circ} - 52,25^{\\circ} = 37,75^{\\circ}$.</p>
<p>Az $ACD$ háromszögben koszinusztétellel a $CD$ oldal hossza:</p>
<p>$$CD^{2} = 15^{2} + 20^{2} - 2 \\cdot 15 \\cdot 20 \\cdot \\cos 37,75^{\\circ} \\approx 225 + 400 - 474,41 = 150,59 \\implies CD \\approx \\mathbf{12,27\\text{ cm}}$$</p>
`
},
{
id: "2026-okt-emelt-03",
year: 2026,
season: "október",
part: "I",
problemNumber: 3,
title: "2026. október – I. rész, 3. feladat",
points: 11,

subtopics: ["trigonometria"],
image: null,

statementHtml: `
<p>A Kab-hegyen található Kinizsi-kilátóról egyedülálló kilátás nyílik a Vázsonyi-medencére és a Balatonra. A kilátó négy tartógerendája tekinthető egy négyzet alapú szabályos gúla négy oldalélének. A gúla magassága $10$ méter, alapéle $4$ méter hosszú.</p>
<ol type="a">
<li>Hány fokos szöget zárnak be a tartógerendák a talajjal? <em>(4 pont)</em></li>
</ol>
<p>Kilátók építésekor gyakran alkalmaznak olyan átlós áthidaló elemeket a szerkezet megerősítésére, amelyeknek végpontjai trapézt alkotnak. Az ábrán látható szimmetrikus trapéz alapjai $3$ és $2,5$ méter hosszúak, az átlók pedig $120^{\\circ}$-os szöget zárnak be egymással.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 190" width="360" height="190" style="max-width: 100%; height: auto; color: var(--text-main);">
<polygon points="30,160 330,160 305,35 55,35" fill="none" stroke="currentColor" stroke-width="2" />
<g stroke="currentColor" stroke-width="1.5">
<line x1="30" y1="160" x2="305" y2="35" />
<line x1="330" y1="160" x2="55" y2="35" />
</g>
<path d="M 154.5 114.8 A 28 28 0 0 0 205.5 114.8" fill="none" stroke="currentColor" stroke-width="1.4" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="14" y="166">A</text>
<text x="336" y="166">B</text>
<text x="311" y="34">C</text>
<text x="38" y="34">D</text>
<text x="175" y="92">E</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="14" text-anchor="middle">
<text x="180" y="25">2,5 m</text>
<text x="180" y="180">3 m</text>
<text x="180" y="138">120°</text>
</g>
</svg>
</div>
<ol type="a" start="2">
<li>Határozza meg a trapéz átlóinak hosszát és a trapéz területét! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A szabályos négyzet alapú gúla csúcsának az alaplapra eső merőleges vetülete az alaplap középpontja.</p>
<div style="text-align: center; margin: 14px 0;">
<svg viewBox="0 0 260 210" width="260" height="210" style="max-width: 100%; height: auto; color: var(--text-main);">
<g stroke="currentColor" stroke-width="1.6" fill="none">
<line x1="30" y1="175" x2="175" y2="185" />
<line x1="175" y1="185" x2="230" y2="150" />
<line x1="230" y1="150" x2="85" y2="140" stroke-dasharray="4,4" />
<line x1="85" y1="140" x2="30" y2="175" stroke-dasharray="4,4" />
<line x1="30" y1="175" x2="230" y2="150" stroke-dasharray="4,4" />
<line x1="130" y1="22" x2="30" y2="175" />
<line x1="130" y1="22" x2="175" y2="185" />
<line x1="130" y1="22" x2="230" y2="150" />
<line x1="130" y1="22" x2="85" y2="140" stroke-dasharray="4,4" />
<line x1="130" y1="22" x2="130" y2="162.5" stroke-dasharray="5,3" />
</g>
<path d="M 55 171.8 A 25 25 0 0 0 44 154" fill="none" stroke="currentColor" stroke-width="1.4" />
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="92" y="102">10 m</text>
<text x="102" y="196">4 m</text>
<text x="210" y="176">4 m</text>
<text x="58" y="164" font-family="serif" font-style="italic" font-size="15">α</text>
</g>
</svg>
</div>
<p>A $4\\text{ m}$ oldalú négyzet átlója $4\\sqrt{2}\\text{ m}$, így középpontja $\\frac{4\\sqrt{2}}{2} = 2\\sqrt{2} \\approx 2,83\\text{ m}$ távolságra van az alaplap csúcsaitól.</p>
<p>A tartógerenda (oldalél), a gúla magassága és az alaplap félátlója által alkotott derékszögű háromszögben a keresett $\\alpha$ hajlásszögre:</p>
<p>$$\\operatorname{tg} \\alpha = \\frac{10}{2\\sqrt{2}} \\approx 3,5355 \\implies \\alpha \\approx \\mathbf{74,2^{\\circ}}$$</p>

<p><strong>b)</strong> Jelölje a szimmetrikus trapéz alapjainak felezőpontját $F$ és $G$. A szimmetria miatt a trapéz $FG$ szimmetriatengelye átmegy az átlók $E$ metszéspontján, és felezi a $120^{\\circ}$-os szöget.</p>
<div style="text-align: center; margin: 14px 0;">
<svg viewBox="0 0 360 190" width="360" height="190" style="max-width: 100%; height: auto; color: var(--text-main);">
<polygon points="30,160 330,160 305,35 55,35" fill="none" stroke="currentColor" stroke-width="2" />
<g stroke="currentColor" stroke-width="1.5">
<line x1="30" y1="160" x2="305" y2="35" />
<line x1="330" y1="160" x2="55" y2="35" />
<line x1="180" y1="35" x2="180" y2="160" stroke-dasharray="5,3" />
</g>
<g fill="currentColor" font-family="serif" font-style="italic" font-size="15">
<text x="14" y="166">A</text>
<text x="336" y="166">B</text>
<text x="311" y="34">C</text>
<text x="38" y="34">D</text>
<text x="166" y="106">E</text>
<text x="175" y="176">F</text>
<text x="175" y="25">G</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
<text x="242" y="27">1,25 m</text>
<text x="255" y="176">1,5 m</text>
</g>
</svg>
</div>
<p>Az $EFB$ és $ECG$ derékszögű háromszögek hegyesszögei $60^{\\circ}$ és $30^{\\circ}$, a $60^{\\circ}$-os szöggel szemközti befogóik pedig $FB = 1,5\\text{ m}$ és $GC = 1,25\\text{ m}$ hosszúak. Így:</p>
<p>$$EB = \\frac{1,5}{\\sin 60^{\\circ}} = \\sqrt{3} \\approx 1,732\\text{ m}, \\qquad DE = EC = \\frac{1,25}{\\sin 60^{\\circ}} = \\frac{5\\sqrt{3}}{6} \\approx 1,443\\text{ m}$$</p>
<p>A trapéz átlóinak hossza: $AC = BD = \\sqrt{3} + \\frac{5\\sqrt{3}}{6} = \\frac{11\\sqrt{3}}{6} \\approx \\mathbf{3,18\\text{ m}}$.</p>
<p>A magasság darabjai az $EFB$ és $ECG$ háromszögekből: $EF = \\frac{1,5}{\\operatorname{tg} 60^{\\circ}} = \\frac{\\sqrt{3}}{2} \\approx 0,866\\text{ m}$ és $EG = \\frac{1,25}{\\operatorname{tg} 60^{\\circ}} = \\frac{5\\sqrt{3}}{12} \\approx 0,722\\text{ m}$, tehát a trapéz magassága $m = EF + EG \\approx 1,588\\text{ m}$.</p>
<p>A trapéz területe:</p>
<p>$$T = \\frac{3 + 2,5}{2} \\cdot \\frac{11\\sqrt{3}}{12} = \\frac{121\\sqrt{3}}{48} \\approx \\mathbf{4,37\\text{ m}^{2}}$$</p>
`
},
],

kerulet_terulet_felszin_terfogat: [
//Ide kerülnek a kerület terület felszín térfogat feladatok:
{
id: "2019-maj-emelt-01",
year: 2019,
season: "május",
part: "I",
problemNumber: 1,
title: "2019. május – I. rész, 1. feladat",
points: 14,

subtopics: ["kerulet_terulet_felszin_terfogat", "fuggvenytan", "trigonometria"],
image: null,

statementHtml: `
<p>Az $ABCD$ négyzet oldalai $4$ méter hosszúak. A négyzetbe az ábrán látható módon az $EFGH$ paralelogrammát írjuk. Az $AH$ és a $CF$ szakasz hossza $x$ méter, a $BE$ és a $DG$ szakasz hossza $2x$ méter ($0 < x < 2$).</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 250" width="260" height="250" style="max-width: 100%; height: auto; color: var(--text-main);">
<polygon points="107.5,210 220,86.25 152.5,30 40,153.75" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.6" />
<rect x="40" y="30" width="180" height="180" fill="none" stroke="currentColor" stroke-width="1.8" />
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14" font-style="italic">
<text x="24" y="218">A</text>
<text x="226" y="218">B</text>
<text x="226" y="27">C</text>
<text x="24" y="27">D</text>
<text x="103" y="226">E</text>
<text x="227" y="88">F</text>
<text x="148" y="22">G</text>
<text x="23" y="156">H</text>
<text x="28" y="185">x</text>
<text x="228" y="60">x</text>
<text x="158" y="225">2x</text>
<text x="90" y="22">2x</text>
</g>
</svg>
</div>
<ol type="a">
<li>Igazolja, hogy a beírt paralelogramma területe ($\\text{m}^2$-ben mérve): $T(x) = 4x^2 - 12x + 16$. <em>(4 pont)</em></li>
<li>Határozza meg az $x$ értékét úgy, hogy a beírt paralelogramma területe a lehető legkisebb legyen! <em>(4 pont)</em></li>
<li>Számítsa ki a beírt paralelogramma szögeit, ha $x = 1{,}25$! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A négyzet oldalaiból adódóan $BF = DH = 4 - x$ és $AE = CG = 4 - 2x$. Az $EFGH$ paralelogramma területét megkapjuk, ha a $4 \\cdot 4 = 16\\text{ m}^2$ területű négyzetből levonjuk a négy sarkon lévő derékszögű háromszög területét:</p>
$$T(x) = 16 - 2 \\cdot \\frac{x(4 - 2x)}{2} - 2 \\cdot \\frac{2x(4 - x)}{2} = 16 - (4x - 2x^2) - (8x - 2x^2) = \\mathbf{4x^2 - 12x + 16}$$

<p><strong>b)</strong> Alakítsuk teljes négyzetté a másodfokú területfüggvényt:</p>
$$T(x) = 4(x^2 - 3x + 4) = 4\\big((x - 1{,}5)^2 + 1{,}75\\big) = 4(x - 1{,}5)^2 + 7$$
<p>Mivel a főegyüttható pozitív, a függvénynek $\\mathbf{x = 1{,}5}$ helyen (ami eleme a $]0; 2[$ intervallumnak) minimuma van (a minimális terület $7\\text{ m}^2$).</p>

<p><strong>c)</strong> Ha $x = 1{,}25$, akkor $HA = 1{,}25$, $AE = 4 - 2{,}5 = 1{,}5$, $BE = 2{,}5$ és $BF = 4 - 1{,}25 = 2{,}75$.</p>
<p>Jelölje a $HAE$ derékszögű háromszög $E$ csúcsánál lévő szögét $\\alpha$, az $FBE$ derékszögű háromszög $E$ csúcsánál lévő szögét $\\beta$, a paralelogramma $HEF\\sphericalangle$ szögét pedig $\\varepsilon$:</p>
$$\\tan \\alpha = \\frac{1{,}25}{1{,}5} = \\frac{5}{6} \\implies \\alpha \\approx 39{,}81^\\circ$$
$$\\tan \\beta = \\frac{2{,}75}{2{,}5} = 1{,}1 \\implies \\beta \\approx 47{,}73^\\circ$$
<p>Mivel $\\alpha + \\varepsilon + \\beta = 180^\\circ$, ezért:</p>
$$\\varepsilon = 180^\\circ - (39{,}81^\\circ + 47{,}73^\\circ) \\approx 92{,}5^\\circ$$
<p>A paralelogramma szomszédos szögei kiegészítő szögek ($180^\\circ - 92{,}5^\\circ = 87{,}5^\\circ$), így a beírt paralelogramma szögei: $\\mathbf{87{,}5^\\circ, \\; 92{,}5^\\circ, \\; 87{,}5^\\circ, \\; 92{,}5^\\circ}$.</p>
`
},
{
id: "2021-okt-emelt-09",
year: 2021,
season: "október",
part: "II",
problemNumber: 9,
title: "2021. október – II. rész, 9. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat", "kozepertekek_es_egyenlotlensegek", "analizis_elemei"],
image: null,

statementHtml: `
<p>Két forgáshenger alakú viaszgyertyánk van. Az egyik gyertya alapkörének sugara $r$, magassága $h$, a másik alapkörének sugara $R$, magassága szintén $h$. A két gyertyát összeolvasztjuk, majd a viaszból egy ugyancsak $h$ magasságú, forgáshenger alakú gyertyát öntünk ($r, h, R > 0$).</p>
<ol type="a">
<li>Igazolja, hogy az így kapott gyertya alapkörének sugara legalább $\\sqrt{2rR}$. (Az öntés során fellépő anyagveszteségtől eltekinthetünk.) <em>(5 pont)</em></li>
</ol>
<p>Egy forgáshenger alakú tortát egy $15\\text{ cm}$ sugarú, félgömb alakú védőbúra alatt helyezünk el. A torta a félgömb határoló körének síkján áll, és a torta fedőlapjának határoló köre a félgömbre illeszkedik (az ábra szerint).</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 300 185" width="300" height="185" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Félgömb alaplapja (ellipszis) -->
<path d="M 30 145 A 120 22 0 0 1 270 145" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6" />
<path d="M 30 145 A 120 22 0 0 0 270 145" fill="none" stroke="currentColor" stroke-width="1.5" />
<!-- Torta alsó ellipszis (r ≈ 95px) -->
<path d="M 55 145 A 95 16 0 0 1 245 145" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6" />
<path d="M 55 145 A 95 16 0 0 0 245 145" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Torta palástja és fedőlapja (m ≈ 73px, y = 72) -->
<line x1="55" y1="72" x2="55" y2="145" stroke="currentColor" stroke-width="1.8" />
<line x1="245" y1="72" x2="245" y2="145" stroke="currentColor" stroke-width="1.8" />
<ellipse cx="150" cy="72" rx="95" ry="16" fill="var(--bg-surface)" fill-opacity="0.4" stroke="currentColor" stroke-width="1.8" />
<!-- Félgömb kupola -->
<path d="M 30 145 A 120 120 0 0 1 270 145" fill="none" stroke="currentColor" stroke-width="2" />
<!-- Segédvonalak a metszethez (sugár 15, magasság m, alapsugár r) -->
<g stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.8">
<line x1="150" y1="145" x2="245" y2="72" />
<line x1="150" y1="145" x2="150" y2="72" />
<line x1="150" y1="72" x2="245" y2="72" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="12" font-style="italic">
<text x="192" y="103">15</text>
<text x="138" y="112">m</text>
<text x="195" y="66">r</text>
</g>
</svg>
</div>
<ol type="a" start="2">
<li>Igazolja, hogy az $m\\text{ cm}$ magasságú torta térfogata (köbcentiméterben mérve) $225\\pi m - \\pi m^3$. ($0 < m < 15$) <em>(4 pont)</em></li>
<li>Igazolja, hogy a védőbúra alatt (a fent leírt módon) elhelyezhető maximális térfogatú torta térfogata kisebb, mint a félgömb térfogatának $60\\%$-a! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A két eredeti henger térfogatának összege megegyezik az új henger térfogatával. Jelölje az új henger alapkörének sugarát $\\varrho$:</p>
$$\\varrho^2 \\pi h = r^2 \\pi h + R^2 \\pi h$$
<p>Osztva $\\pi h > 0$-val: $\\varrho^2 = r^2 + R^2$, ahonnan $\\varrho = \\sqrt{r^2 + R^2}$.</p>
<p>A két pozitív $r$ és $R$ szám négyzetes és mértani közepe közötti egyenlőtlenség szerint:</p>
$$\\sqrt{\\frac{r^2 + R^2}{2}} \\ge \\sqrt{rR} \\iff \\sqrt{r^2 + R^2} \\ge \\sqrt{2rR}$$
<p>(Másrészt $(r - R)^2 \\ge 0 \\iff r^2 + R^2 \\ge 2rR$, amiből négyzetgyökvonással szintén $\\varrho \\ge \\sqrt{2rR}$ adódik.) Ezzel az állítást igazoltuk.</p>

<p><strong>b)</strong> Tekintsük a henger forgástengelyén áthaladó síkmetszetet. A félgömb középpontja, a torta fedőlapjának középpontja és a fedőlap kerületének egy pontja egy derékszögű háromszöget alkot, amelynek befogói $m$ és $r$, átfogója pedig a félgömb $15\\text{ cm}$-es sugara.</p>
<p>A Pitagorasz-tétel alapján $r^2 + m^2 = 15^2$, azaz $r^2 = 225 - m^2$. A torta térfogata:</p>
$$V = r^2 \\pi m = (225 - m^2)\\pi m = 225\\pi m - \\pi m^3$$

<p><strong>c)</strong> Keressük a $V(m) = 225\\pi m - \\pi m^3$ ($0 < m < 15$) függvény maximumát deriválással:</p>
$$V'(m) = 225\\pi - 3\\pi m^2 = 3\\pi(75 - m^2)$$
<p>A derivált zérushelye a $(0; 15)$ intervallumon: $m^2 = 75 \\implies m = \\sqrt{75} = 5\\sqrt{3}$. Mivel $0 < m < 5\\sqrt{3}$ esetén $V'(m) > 0$, míg $5\\sqrt{3} < m < 15$ esetén $V'(m) < 0$, a függvénynek $m = 5\\sqrt{3}$ helyen maximuma van.</p>
<p>A maximális térfogat:</p>
$$V_{\\max} = V(5\\sqrt{3}) = \\pi \\cdot 5\\sqrt{3} \\cdot (225 - 75) = 750\\sqrt{3}\\pi\\text{ cm}^3 \\quad (\\approx 4081\\text{ cm}^3)$$
<p>A $15\\text{ cm}$ sugarú félgömb térfogata:</p>
$$V_{\\text{félgömb}} = \\frac{1}{2} \\cdot \\frac{4}{3} \\cdot 15^3 \\pi = 2250\\pi\\text{ cm}^3 \\quad (\\approx 7069\\text{ cm}^3)$$
<p>A két térfogat aránya:</p>
$$\\frac{V_{\\max}}{V_{\\text{félgömb}}} = \\frac{750\\sqrt{3}\\pi}{2250\\pi} = \\frac{\\sqrt{3}}{3} \\approx 0{,}5774 = 57{,}74\\% < 60\\%$$
<p>A maximális térfogatú torta térfogata valóban kisebb, mint a félgömb térfogatának $60\\%$-a.</p>
`
},
{
id: "2019-okt-emelt-01",
year: 2019,
season: "október",
part: "I",
problemNumber: 1,
title: "2019. október – I. rész, 1. feladat",
points: 11,

subtopics: ["kerulet_terulet_felszin_terfogat", "fuggvenytan", "egyenletek_es_egyenlotlensegek"],
image: null,

statementHtml: `
<p>Egy fafajta törzsének keresztmetszetét vizsgáljuk egy adott magasságban. Ez a keresztmetszet a fa $5$ és $20$ éves kora közötti növekedése során (jó közelítéssel) mindvégig kör alakúnak tekinthető. A kör átmérőjét a $d: [5; 20] \\to \\mathbb{R}$, $d(x) = -0{,}25x^2 + 20x + 40$ függvény adja meg, ahol $x$ a fa években mért életkorát, $d(x)$ pedig az átmérő milliméterben mért hosszát jelöli.</p>
<ol type="a">
<li>Hány $\\text{cm}$ a törzs keresztmetszetének átmérője akkor, amikor a fa éppen $10$ éves? <em>(2 pont)</em></li>
<li>Hány $\\text{dm}^2$-rel nő a fatörzs keresztmetszetének területe a $11.$ évben? Válaszát egy tizedesjegyre kerekítve adja meg! <em>(4 pont)</em></li>
<li>Hány éves a fa akkor, amikor a törzs keresztmetszetének kerülete éppen $1$ méter? <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Helyettesítsük be az $x = 10$ értéket a függvénybe:</p>
$$d(10) = -0{,}25 \\cdot 10^2 + 20 \\cdot 10 + 40 = -25 + 200 + 40 = 215\\text{ mm}$$
<p>Átváltva centiméterre: a törzs átmérője $\\mathbf{21{,}5\\text{ cm}}$.</p>

<p><strong>b)</strong> A $11.$ év a fa $10$ éves korától $11$ éves koráig tart. A $11.$ év végén az átmérő:</p>
$$d(11) = -0{,}25 \\cdot 11^2 + 20 \\cdot 11 + 40 = -30{,}25 + 220 + 40 = 229{,}75\\text{ mm}$$
<p>A két kör sugara $r_{10} = \\frac{215}{2} = 107{,}5\\text{ mm}$ és $r_{11} = \\frac{229{,}75}{2} = 114{,}875\\text{ mm}$. A keresztmetszet területének növekedése a két kör által határolt körgyűrű területe:</p>
$$\\Delta T = r_{11}^2\\pi - r_{10}^2\\pi = (114{,}875^2 - 107{,}5^2)\\pi \\approx 5152\\text{ mm}^2 = 0{,}5152\\text{ dm}^2$$
<p>Egy tizedesjegyre kerekítve a terület $\\mathbf{0{,}5\\text{ dm}^2}$-rel nő.</p>

<p><strong>c)</strong> Ha a kör kerülete $1\\text{ m} = 1000\\text{ mm}$, akkor az átmérője $d = \\frac{1000}{\\pi} \\approx 318{,}31\\text{ mm}$. Oldjuk meg a $d(x) = \\frac{1000}{\\pi}$ egyenletet:</p>
$$-0{,}25x^2 + 20x + 40 = 318{,}31 \\implies x^2 - 80x + 1113{,}24 = 0$$
<p>A másodfokú egyenlet megoldóképletével:</p>
$$x_{1,2} = \\frac{80 \\pm \\sqrt{6400 - 4452{,}96}}{2} = \\frac{80 \\pm \\sqrt{1947{,}04}}{2} \\implies x_1 \\approx 17{,}94, \\quad x_2 \\approx 62{,}06$$
<p>Mivel $x \\in [5; 20]$, az $x_2$ gyök nem esik az értelmezési tartományba, így a fa megközelítőleg $\\mathbf{18\\text{ éves}}$.</p>
`
},
{
id: "2020-okt-emelt-07",
year: 2020,
season: "október",
part: "II",
problemNumber: 7,
title: "2020. október – II. rész, 7. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat", "sikbeli_es_terbeli_alakzatok", "trigonometria"],
image: null,

statementHtml: `
<p>Ádám balatoni telkén áll egy kis hétvégi ház. A ház felülnézete egy $7\\text{ m} \\times 4\\text{ m}$-es téglalap. Ha esik az eső, akkor a tetőre lehulló csapadékot a tető négy oldalán körbefutó ereszcsatornák gyűjtik össze és vezetik be négy nagy, kezdetben üres (fedett) hordóba. A hordók forgáshenger alakúak, belső átmérőjük $40\\text{ cm}$, magasságuk $90\\text{ cm}$.</p>
<p>Egy nyári zivatar alkalmával $15\\text{ mm}$ csapadék hullott a településen (ez azt jelenti, hogy minden vízszintes felületen $15\\text{ mm}$ magasan állna az esővíz, ha nem szivárogna el). A zivatar közben a tetőre lehullott csapadék $95\\%$-a összegyűlt a hordókban.</p>
<ol type="a">
<li>A zivatar után mindegyik hordóban ugyanolyan magasan állt a víz. Mekkora ez a magasság? <em>(5 pont)</em></li>
</ol>
<p>A ház cserépteteje elöregedett, cserélni kell. A tető felülete négy síkidomból áll. A háztető $7$ méteres oldalaihoz két egybevágó húrtrapéz csatlakozik, amelyek síkja a vízszintessel egyaránt $30$ fokos szöget zár be. A trapézok egymáshoz csatlakozó, rövidebb oldala $3$ méter hosszú. A háztető $4$ méteres oldalaihoz két egybevágó, egyenlő szárú háromszög csatlakozik.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 185" width="320" height="185" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Alap téglalap (perspektívában): bal-elöl (35,135), jobb-elöl (215,155), jobb-hátul (285,105), bal-hátul (105,85) -->
<g stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6" fill="none">
<line x1="35" y1="135" x2="105" y2="85" />
<line x1="105" y1="85" x2="285" y2="105" />
</g>
<!-- Látható élek és tetőgerinc: bal-csúcs (120,45), jobb-csúcs (200,54) -->
<g stroke="currentColor" stroke-width="2" fill="none">
<polyline points="35,135 215,155 285,105" />
<!-- Gerinc -->
<line x1="120" y1="45" x2="200" y2="54" />
<!-- Tető élei -->
<line x1="35" y1="135" x2="120" y2="45" />
<line x1="215" y1="155" x2="200" y2="54" />
<line x1="285" y1="105" x2="200" y2="54" />
<line x1="105" y1="85" x2="120" y2="45" stroke-dasharray="4,3" opacity="0.6" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14">
<text x="115" y="164">7 m</text>
<text x="256" y="142">4 m</text>
<text x="155" y="42">3 m</text>
</g>
</svg>
</div>
<ol type="a" start="2">
<li>Hány darab cserepet kell vásárolnia Ádámnak a tető újracserepezéséhez, ha a tetőfelület egy négyzetméterére $30$ darabra van szükség, és a megvásárolt mennyiség $8\\%$-a hulladék lesz? <em>(11 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A tető vízszintes vetületének (alapterületének) területe $7 \\cdot 4 = 28\\text{ m}^2$. A $15\\text{ mm} = 0{,}015\\text{ m}$ csapadékból a tetőre hullott víz térfogata:</p>
$$V_{\\text{összes}} = 28 \\cdot 0{,}015 = 0{,}42\\text{ m}^3 = 420\\text{ liter}$$
<p>Ennek $95\\%$-a gyűlt össze a $4$ hordóban, így egyetlen hordóba jutott víz térfogata:</p>
$$V_{\\text{hordó}} = \\frac{0{,}42 \\cdot 0{,}95}{4} = 0{,}09975\\text{ m}^3 = 99\\,750\\text{ cm}^3$$
<p>A henger alakú hordó belső sugara $r = 20\\text{ cm}$, alapterülete $T_{\\text{alap}} = 20^2 \\pi = 400\\pi\\text{ cm}^2$. A víz magassága a hordókban:</p>
$$h = \\frac{99\\,750}{400\\pi} \\approx \\mathbf{79{,}4\\text{ cm}} \\quad (\\text{vagy } \\mathbf{79\\text{ cm}})$$
<p>(Ez kisebb a hordó $90\\text{ cm}$-es magasságánál, tehát a víz nem folyt túl.)</p>

<p><strong>b)</strong> Tekintsük a tetőgerincre merőleges, a padláson áthaladó keresztmetszetet: ez egy $4\\text{ m}$ alapú egyenlő szárú háromszög, amelynek alapon fekvő szögei $30^\\circ$-osak. A háromszög szára éppen a tetőt alkotó húrtrapézok magassága ($m_1$):</p>
$$m_1 = \\frac{2}{\\cos 30^\\circ} = \\frac{4}{\\sqrt{3}}\\text{ m } (\\approx 2{,}309\\text{ m})$$
<p>Így a két egybevágó húrtrapéz együttes területe:</p>
$$2T_1 = 2 \\cdot \\frac{7 + 3}{2} \\cdot \\frac{4}{\\sqrt{3}} = \\frac{40}{\\sqrt{3}}\\text{ m}^2 \\quad (\\approx 23{,}09\\text{ m}^2)$$
<p>A húrtrapézok alapjainak különbsége $7 - 3 = 4\\text{ m}$, így a trapéz szára (amely egyben a tetőt alkotó egyenlő szárú háromszögek szára is) a Pitagorasz-tétellel:</p>
$$b = \\sqrt{2^2 + m_1^2} = \\sqrt{4 + \\frac{16}{3}} = \\sqrt{\\frac{28}{3}}\\text{ m}$$
<p>A tető két végén lévő, $4\\text{ m}$ alapú egyenlő szárú háromszögek magassága ($m_2$):</p>
$$m_2 = \\sqrt{b^2 - 2^2} = \\sqrt{\\frac{28}{3} - 4} = \\sqrt{\\frac{16}{3}} = \\frac{4}{\\sqrt{3}}\\text{ m}$$
<p>A két egybevágó háromszög együttes területe:</p>
$$2T_2 = 2 \\cdot \\frac{4 \\cdot \\frac{4}{\\sqrt{3}}}{2} = \\frac{16}{\\sqrt{3}}\\text{ m}^2 \\quad (\\approx 9{,}24\\text{ m}^2)$$
<p>A tető teljes felülete:</p>
$$A_{\\text{tető}} = 2T_1 + 2T_2 = \\frac{40}{\\sqrt{3}} + \\frac{16}{\\sqrt{3}} = \\frac{56}{\\sqrt{3}} \\approx 32{,}33\\text{ m}^2$$
<p>A felhasznált cserepek száma $32{,}33 \\cdot 30 \\approx 970\\text{ db}$. Mivel a megvásárolt mennyiség $8\\%$-a hulladék lesz, a felhasznált mennyiség a vásárolt cserepek $92\\%$-a:</p>
$$N = \\frac{970}{0{,}92} \\approx 1054{,}3 \\implies \\mathbf{1055\\text{ darab}}$$
<p>cserepet kell vásárolnia Ádámnak.</p>
`
},
{
id: "2020-okt-emelt-04",
year: 2020,
season: "október",
part: "I",
problemNumber: 4,
title: "2020. október – I. rész, 4. feladat",
points: 14,

subtopics: ["kerulet_terulet_felszin_terfogat", "sorozatok_es_penzugyi_matematika", "szamelmelet_es_szamrendszerek"],
image: null,

statementHtml: `
<p>Ha András az asztalra ejti a pingponglabdáját, akkor a labda az ejtési magasság kb. $84\\%$-ára pattan vissza. Ezután tovább pattog úgy, hogy minden asztalra érkezés után az előző felpattanás magasságának $84\\%$-áig emelkedik fel.</p>
<ol type="a">
<li>András egy alkalommal (az asztal lapjától mérve) $1$ méter magasságból ejtette az asztalra a pingponglabdát. Mekkora utat tesz meg összesen a pingponglabda az első asztalra érkezésétől a tizenötödikig? (Feltételezzük, hogy a labda csak függőleges irányban mozog, a vízszintes irányú elmozdulása elhanyagolható.) <em>(4 pont)</em></li>
</ol>
<p>András azt állítja, hogy az összes pingponglabdájának száma $6$-tal osztva $2$ maradékot, $15$-tel osztva pedig $1$ maradékot ad.</p>
<ol type="a" start="2">
<li>Mutassa meg, hogy András állítása hamis! <em>(3 pont)</em></li>
</ol>
<p>Dóri olyan pingponglabda-készletet vásárolt, amelynek dobozába három egyforma labda – az ábrán látható elrendezésben – szorosan belefér. A doboz hengeres test, melynek alaplapját három egybevágó körív és három egyenlő hosszúságú szakasz határolja. (Az ábrán a dobozt felülnézetből látjuk.)</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 210 195" width="210" height="195" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- 3 érintkező kör: r = 34px; középpontok: O1(105, 68), O2(71, 126.9), O3(139, 126.9) -->
<!-- Külső kontúr (lekerekített háromszög, R=34 eltolással) -->
<path d="M 75.56 51 A 34 34 0 0 1 134.44 51 L 168.44 109.9 A 34 34 0 0 1 139 160.9 L 71 160.9 A 34 34 0 0 1 41.56 109.9 Z" fill="none" stroke="currentColor" stroke-width="2" />
<!-- Három pingponglabda -->
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5">
<circle cx="105" cy="68" r="34" />
<circle cx="71" cy="126.9" r="34" />
<circle cx="139" cy="126.9" r="34" />
</g>
</svg>
</div>
<ol type="a" start="3">
<li>A doboz térfogatának hány százalékát tölti ki a három pingponglabda, ha a labdák átmérője $40\\text{ mm}$? (A doboz falvastagsága elhanyagolható.) <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az első asztalra érkezés után a labda $0{,}84\\text{ m}$ magasra pattan fel, majd ugyanennyit esik vissza a második leérkezésig, így az első két földet érés között megtett út $a_1 = 2 \\cdot 0{,}84 = 1{,}68\\text{ m}$.</p>
<p>Az egymást követő leérkezések között megtett utak egy mértani sorozatot alkotnak, amelynek első tagja $a_1 = 1{,}68$, hányadosa pedig $q = 0{,}84$. Az első és a $15.$ asztalra érkezés között $14$ ilyen pattanási szakasz van, így a megtett út hossza:</p>
$$S_{14} = a_1 \\cdot \\frac{q^{14} - 1}{q - 1} = 1{,}68 \\cdot \\frac{0{,}84^{14} - 1}{0{,}84 - 1} \\approx \\mathbf{9{,}59\\text{ méter}}$$

<p><strong>b)</strong> Ha a labdák száma $N = 6k + 2$ ($k \\in \\mathbb{N}$), akkor $N = 3(2k) + 2$, tehát $3$-mal osztva $2$ maradékot ad. Ha viszont $N = 15m + 1$ ($m \\in \\mathbb{N}$), akkor $N = 3(5m) + 1$, tehát $3$-mal osztva $1$ maradékot ad.</p>
<p>Mivel egy egész szám $3$-mal való osztási maradéka egyértelmű, nem lehet egyszerre $2$ és $1$, így András állítása <strong>hamis</strong>.</p>

<p><strong>c)</strong> A labdák sugara $r = 20\\text{ mm}$, a doboz magassága pedig a labdák átmérőjével egyezik meg: $m = 2r = 40\\text{ mm}$.</p>
<p>A doboz alaplapja felbontható:</p>
<ul>
<li>egy $40\\text{ mm}$ oldalú szabályos háromszögre (a körök középpontjai által alkotott háromszög), melynek területe $T_1 = \\frac{40^2\\sqrt{3}}{4} = 400\\sqrt{3}\\text{ mm}^2$;</li>
<li>három darab $40\\text{ mm} \\times 20\\text{ mm}$-es téglalapra, melyek együttes területe $T_2 = 3 \\cdot 40 \\cdot 20 = 2400\\text{ mm}^2$;</li>
<li>három darab $120^\\circ$-os középponti szögű, $20\\text{ mm}$ sugarú körcikkre, amelyek együtt egy teljes kört alkotnak, területük $T_3 = 20^2 \\pi = 400\\pi\\text{ mm}^2$.</li>
</ul>
<p>A doboz alapterülete és térfogata:</p>
$$T_{\\text{alap}} = 400\\sqrt{3} + 2400 + 400\\pi \\approx 4349{,}46\\text{ mm}^2$$
$$V_{\\text{doboz}} = T_{\\text{alap}} \\cdot 40 \\approx 173\\,978\\text{ mm}^3$$
<p>A három gömb alakú pingponglabda együttes térfogata:</p>
$$V_{\\text{labdák}} = 3 \\cdot \\frac{4}{3} \\cdot 20^3 \\pi = 32\\,000\\pi \\approx 100\\,531\\text{ mm}^3$$
<p>A kitöltöttség aránya:</p>
$$\\frac{V_{\\text{labdák}}}{V_{\\text{doboz}}} = \\frac{32\\,000\\pi}{1600(\\sqrt{3} + 6 + \\pi)} = \\frac{2\\pi}{\\sqrt{3} + 6 + \\pi} \\approx 0{,}5778 \\approx \\mathbf{58\\%}$$
`
},
{
id: "2021-maj-emelt-09",
year: 2021,
season: "május",
part: "II",
problemNumber: 9,
title: "2021. május – II. rész, 9. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat", "sikbeli_es_terbeli_alakzatok", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>Egy teherautó raktere $2{,}4$ méter széles, $2$ méter magas és $7$ méter hosszú. Ezzel a teherautóval kell olyan, méretre vágott farönköket szállítani, amelyek forgáshenger alakúak, $24$ centiméter az átmérőjük, és $7$ méter hosszúak.</p>
<p>A rakomány biztonsági okokból nem nyúlhat túl a raktéren egyik irányban sem. A szállítócég az ábrán látható stratégiával rendezi el a farönköket.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 340 205" width="340" height="205" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Raktér fala és alja -->
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="30" y1="20" x2="30" y2="165" />
<line x1="30" y1="165" x2="255" y2="165" />
<line x1="275" y1="165" x2="320" y2="165" />
</g>
<!-- Három pont jelölések -->
<g fill="currentColor">
<circle cx="46" cy="40" r="1.5" /><circle cx="46" cy="52" r="1.5" /><circle cx="46" cy="64" r="1.5" />
<circle cx="242" cy="147" r="1.5" /><circle cx="254" cy="147" r="1.5" /><circle cx="266" cy="147" r="1.5" />
<circle cx="261" cy="165" r="1.3" /><circle cx="265" cy="165" r="1.3" /><circle cx="269" cy="165" r="1.3" />
</g>
<!-- Farönk körök (r = 18px, dy = 18*sqrt(3) ≈ 31.18px) -->
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5">
<!-- 1. sor (alul) -->
<circle cx="48" cy="147" r="18" />
<circle cx="84" cy="147" r="18" />
<circle cx="120" cy="147" r="18" />
<circle cx="156" cy="147" r="18" />
<circle cx="192" cy="147" r="18" />
<!-- 2. sor -->
<circle cx="66" cy="115.8" r="18" />
<circle cx="102" cy="115.8" r="18" />
<circle cx="138" cy="115.8" r="18" />
<circle cx="174" cy="115.8" r="18" />
<!-- 3. sor -->
<circle cx="48" cy="84.6" r="18" />
<circle cx="84" cy="84.6" r="18" />
<circle cx="120" cy="84.6" r="18" />
</g>
<!-- Méretjelölés: 2,4 m -->
<g stroke="currentColor" stroke-width="1" stroke-dasharray="2,2" opacity="0.75">
<line x1="30" y1="165" x2="30" y2="195" />
<line x1="320" y1="165" x2="320" y2="195" />
</g>
<line x1="30" y1="188" x2="320" y2="188" stroke="currentColor" stroke-width="1.2" />
<text x="175" y="183" fill="currentColor" font-family="Times New Roman, serif" font-size="14" text-anchor="middle">2,4 m</text>
</svg>
</div>
<ol type="a">
<li>Mutassa meg, hogy legfeljebb $86$ farönköt lehet így a raktérben elhelyezni! <em>(8 pont)</em></li>
<li>A raktérnek hány százaléka marad üresen, ha $86$ farönköt szállítanak? <em>(4 pont)</em></li>
</ol>
<p>Kiderült, hogy a fák egy részében megtelepedtek a szúbogarak. Bármelyik fát kiválasztva $4\\%$ annak a valószínűsége, hogy van benne szú. Az egyik vásárló cég $50$ fát vett.</p>
<ol type="a" start="3">
<li>Mennyi a valószínűsége, hogy legfeljebb egy szúrágta fa kerül a rakományába? <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A raktér szélessége $2{,}4\\text{ m} = 240\\text{ cm}$, egy farönk átmérője $d = 24\\text{ cm}$, sugara $r = 12\\text{ cm}$.</p>
<ul>
<li>Az alsó (1.) sorban egymás mellé $\\frac{240}{24} = 10$ darab farönk fér el, és ezek pontosan kitöltik a $240\\text{ cm}$-es szélességet. Ugyanígy minden páratlan sorszámú sorban $10$ rönk fér el.</li>
<li>A 2. sor (és minden páros sorszámú sor) rönkjei az alsó sor rönkjei közötti mélyedésekbe kerülnek, így ezekben a sorokban $9$ darab farönk helyezhető el.</li>
</ul>
<p>Három egymást érintő kör középpontja egy $24\\text{ cm}$ oldalú szabályos háromszöget alkot, amelynek magassága $m = 12\\sqrt{3}\\text{ cm} \\approx 20{,}78\\text{ cm}$. Ennyivel emelkedik minden egyes újabb sor középpontja az előzőhöz képest.</p>
<p>Ha $k$ darab sort rakunk egymásra, a rakomány teljes magassága $(k - 1) \\cdot 12\\sqrt{3} + 2 \\cdot 12\\text{ cm}$. A $2\\text{ m} = 200\\text{ cm}$-es raktérmagasság miatt:</p>
$$(k - 1) \\cdot 12\\sqrt{3} + 24 \\le 200 \\implies k - 1 \\le \\frac{176}{12\\sqrt{3}} \\approx 8{,}47 \\implies k \\le 9{,}47$$
<p>Tehát legfeljebb $k = 9$ sor fér el a raktérben ($9$ sor magassága $8 \\cdot 12\\sqrt{3} + 24 \\approx 190{,}3\\text{ cm} \\le 200\\text{ cm}$, míg $10$ soré már $211{,}1\\text{ cm} > 200\\text{ cm}$).</p>
<p>A $9$ sor közül $5$ páratlan és $4$ páros sorszámú, így a elhelyezhető farönkök maximális száma:</p>
$$5 \\cdot 10 + 4 \\cdot 9 = 50 + 36 = \\mathbf{86\\text{ darab}}$$

<p><strong>b)</strong> A raktér térfogata:</p>
$$V_{\\text{raktér}} = 2{,}4 \\cdot 2 \\cdot 7 = 33{,}6\\text{ m}^3$$
<p>A $86$ darab $0{,}12\\text{ m}$ sugarú és $7\\text{ m}$ hosszú hengeres farönk együttes térfogata:</p>
$$V_{\\text{fa}} = 86 \\cdot 0{,}12^2 \\cdot \\pi \\cdot 7 \\approx 27{,}23\\text{ m}^3$$
<p>A kitöltött térfogat aránya $\\frac{27{,}23}{33{,}6} \\approx 0{,}8105 = 81{,}05\\%$, így a raktérnek:</p>
$$100\\% - 81{,}05\\% \\approx \\mathbf{19\\%}\\text{-a}$$
<p>marad üresen.</p>

<p><strong>c)</strong> A szúrágta fák száma az $n = 50$ kiválasztott fa között binomiális eloszlású valószínűségi változó $p = 0{,}04$ paraméterrel. Annak valószínűsége, hogy legfeljebb $1$ szúrágta fa van közöttük ($0$ vagy $1$ darab):</p>
$$P(X \\le 1) = P(X = 0) + P(X = 1) = \\binom{50}{0} \\cdot 0{,}04^0 \\cdot 0{,}96^{50} + \\binom{50}{1} \\cdot 0{,}04^1 \\cdot 0{,}96^{49}$$
$$P(X \\le 1) = 0{,}96^{50} + 50 \\cdot 0{,}04 \\cdot 0{,}96^{49} \\approx 0{,}1299 + 0{,}2706 = 0{,}4005 \\approx \\mathbf{0{,}401}$$
`
},
{
id: "2021-okt-emelt-06",
year: 2021,
season: "október",
part: "II",
problemNumber: 6,
title: "2021. október – II. rész, 6. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat", "egyenletek_es_egyenlotlensegek", "szamelmelet_es_szamrendszerek"],
image: null,

statementHtml: `
<p>Az ókori egyiptomiak az egyenlő szárú háromszög területét (közelítő módszerrel) úgy számolták ki, hogy az alap és a szár szorzatának a felét vették.</p>
<ol type="a">
<li>Egy egyenlő szárú háromszög alapja $18\\text{ cm}$ hosszú. Mekkora lehet a szára, ha az ókori egyiptomiak módszere e háromszög valódi területét $25\\%$-nál kisebb hibával adja meg? <em>(9 pont)</em></li>
</ol>
<p>Az ókori Egyiptom matematikájában a számok négyzetének is jelentős szerep jutott.</p>
<ol type="a" start="2">
<li>Hány olyan $1000$-nél kisebb pozitív egész szám van, amellyel az $1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot 6$ számot megszorozva négyzetszámot kapunk? <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelölje a háromszög szárának hosszát $b$ (centiméterben; a háromszög-egyenlőtlenség miatt $2b > 18$, azaz $b > 9$). Az ókori egyiptomiak közelítő képlete szerint a terület:</p>
$$T_{\\text{közelítő}} = \\frac{18 \\cdot b}{2} = 9b$$
<p>A háromszög alapjához tartozó magassága a Pitagorasz-tétel alapján $m = \\sqrt{b^2 - 9^2} = \\sqrt{b^2 - 81}$, így a valódi terület:</p>
$$T_{\\text{valódi}} = \\frac{18 \\cdot m}{2} = 9\\sqrt{b^2 - 81}$$
<p>Mivel az átfogó hosszabb a befogónál ($b > m$), a közelítő terület mindig nagyobb a valódi területnél. A relatív hiba akkor kisebb $25\\%$-nál, ha:</p>
$$\\frac{T_{\\text{közelítő}} - T_{\\text{valódi}}}{T_{\\text{valódi}}} < 0{,}25 \\iff \\frac{T_{\\text{közelítő}}}{T_{\\text{valódi}}} < 1{,}25$$
$$\\frac{9b}{9\\sqrt{b^2 - 81}} < 1{,}25 \\implies b < 1{,}25\\sqrt{b^2 - 81}$$
<p>Mivel mindkét oldal pozitív ($b > 9$), a négyzetre emelés ekvivalens átalakítás:</p>
$$b^2 < 1{,}5625(b^2 - 81)$$
$$b^2 < 1{,}5625b^2 - 126{,}5625$$
$$0{,}5625b^2 > 126{,}5625 \\implies b^2 > \\frac{126{,}5625}{0{,}5625} = 225$$
<p>Mivel $b > 0$, ebből $\\mathbf{b > 15\\text{ cm}}$ adódik (ilyen egyenlő szárú háromszög minden $b > 15$ esetén létezik).</p>

<p><strong>b)</strong> Írjuk fel a szorzat prímtényezős felbontását:</p>
$$6! = 1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot 6 = 720 = 2^4 \\cdot 3^2 \\cdot 5 = 5 \\cdot 12^2$$
<p>Egy pozitív egész szám pontosan akkor négyzetszám, ha a prímtényezős felbontásában minden prím kitevője páros. Mivel a $6!$ felbontásában csak az $5$ kitevője páratlan, a keresett $k$ szorzó pontosan akkor teszi négyzetszámmá a szorzatot, ha $k = 5m^2$ alakú ($m \\in \\mathbb{N}^+$).</p>
<p>A feltétel szerint $k < 1000$:</p>
$$5m^2 < 1000 \\implies m^2 < 200 \\implies m \\le 14 \\quad (\\text{mivel } 14^2 = 196 < 200 < 225 = 15^2)$$
<p>Mivel $m \\in \\{1, 2, \\dots, 14\\}$, összesen $\\mathbf{14}$ ilyen pozitív egész szám van.</p>
`
},
{
id: "2022-okt-emelt-08",
year: 2022,
season: "október",
part: "II",
problemNumber: 8,
title: "2022. október – II. rész, 8. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat", "analizis_elemei", "kombinatorika", "sikbeli_es_terbeli_alakzatok"],
image: null,

statementHtml: `
<p>Egy téglatest egyik éle $4\\text{ dm}$, egy másik éle $2\\text{ dm}$ hosszú. A téglatest térfogata $72\\text{ dm}^{3}$.</p>
<ol type="a">
<li>Határozza meg a téglatest felszínét! <em>(2 pont)</em></li>
</ol>
<p>Egy téglatest térfogata $72\\text{ dm}^{3}$. A téglatest egyik éle kétszer olyan hosszú, mint egy másik éle.</p>
<ol type="a" start="2">
<li>Határozza meg az ilyen tulajdonságú téglatestek közül a minimális felszínű téglatest éleinek hosszát! <em>(8 pont)</em></li>
<li>Hányféleképpen választhatunk ki egy téglatest csúcsai közül hármat úgy, hogy a kiválasztott három csúcs által meghatározott sík ne tartalmazza a téglatest egyetlen további csúcsát sem? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A téglatest harmadik élének hossza $c = \\frac{72}{4 \\cdot 2} = 9\\text{ dm}$. A téglatest felszíne:</p>
<p>$$A = 2(4 \\cdot 2 + 4 \\cdot 9 + 2 \\cdot 9) = 2(8 + 36 + 18) = 2 \\cdot 62 = \\mathbf{124\\text{ dm}^{2}}$$</p>

<p><strong>b)</strong> Legyenek a téglatest élei (dm-ben) $a$, $2a$ és $b$ ($a, b > 0$). A térfogatból kifejezhetjük $b$-t:</p>
<p>$$V = a \\cdot 2a \\cdot b = 2a^{2}b = 72 \\implies b = \\frac{36}{a^{2}}$$</p>
<p>A téglatest felszíne $a$ függvényében ($\\text{dm}^{2}$-ben):</p>
<p>$$A(a) = 2(a \\cdot 2a + a \\cdot b + 2a \\cdot b) = 4a^{2} + 6ab = 4a^{2} + 6a \\cdot \\frac{36}{a^{2}} = 4a^{2} + \\frac{216}{a} \\quad (a > 0)$$</p>
<p>Keressük az $A : \\mathbb{R}^{+} \\to \\mathbb{R}$ függvény minimumát deriválással:</p>
<p>$$A'(a) = 8a - \\frac{216}{a^{2}} = 0 \\implies 8a^{3} = 216 \\implies a^{3} = 27 \\implies a = 3$$</p>
<p>Mivel $A''(a) = 8 + \\frac{432}{a^{3}} > 0$ minden $a > 0$ esetén, az $a = 3$ helyen valóban abszolút minimuma van a felszínnek ($A_{\\min} = 108\\text{ dm}^{2}$).</p>
<p>Ekkor $2a = 6\\text{ dm}$ és $b = \\frac{36}{3^{2}} = 4\\text{ dm}$, tehát a minimális felszínű téglatest éleinek hossza: $\\mathbf{3\\text{ dm},\\ 6\\text{ dm}\\text{ és }4\\text{ dm}}$.</p>

<p><strong>c)</strong> Számoljuk meg komplementer módszerrel! A téglatest $8$ csúcsa közül összesen $\\binom{8}{3} = 56$-féleképpen választhatunk ki $3$ csúcsot (mivel a téglatestnek nincs három egy egyenesre eső csúcsa, bármely $3$ csúcs egyértelműen meghatároz egy síkot).</p>
<p>Azok a kiválasztások nem megfelelőek, amelyeknél a sík egy $4$-edik csúcsot is tartalmaz. A téglatest csúcsain áthaladó $4$ csúcsot tartalmazó síkok kétfélék lehetnek:</p>
<ul>
<li><strong>Oldallapok síkjai:</strong> A $6$ oldallap mindegyikén $4$ csúcs van, ezekből $\\binom{4}{3} = 4$-féleképpen választhatunk $3$-at. Ez $6 \\cdot 4 = 24$ nem megfelelő eset.</li>
<li><strong>Átlós síkok:</strong> A $6$ párhuzamos élpár által meghatározott átlós síkok mindegyikén szintén $4$ csúcs van, ezekből is $\\binom{4}{3} = 4$-féleképpen választhatunk $3$-at. Ez további $6 \\cdot 4 = 24$ nem megfelelő eset.</li>
</ul>
<p>A feltételnek megfelelő kiválasztások száma tehát:</p>
<p>$$56 - 24 - 24 = \\mathbf{8}$$</p>
<p><em>(Megjegyzés: Ez pontosan a téglatest $8$ csúcsához tartozó egy-egy „saroklevágás”, azaz egy adott csúcs három élszomszédjának kiválasztása.)</em></p>
`
},
{
id: "2023-maj-emelt-03",
year: 2023,
season: "május",
part: "I",
problemNumber: 3,
title: "2023. május – I. rész, 3. feladat",
points: 13,

subtopics: ["kerulet_terulet_felszin_terfogat", "elemi_geometria_es_geometriai_transzformaciok"],
image: null,

statementHtml: `
<p>Az ábrán látható trapéz alakú kert alapjainak hossza: $AB = 36\\text{ m}$, $CD = 8\\text{ m}$. A $11\\text{ méter}$ hosszú $AC$ átló merőleges a trapéz alapjaira.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 150" width="360" height="150" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- A(80, 120), B(330, 120), C(80, 30), D(24, 30) -->
<polygon points="80,120 330,120 80,30 24,30" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="80" y1="120" x2="80" y2="30" stroke="currentColor" stroke-width="1.8" />
<!-- Derékszög jelek -->
<path d="M 94 120 A 14 14 0 0 0 80 106" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="85" cy="115" r="1.3" fill="currentColor" />
<path d="M 80 44 A 14 14 0 0 0 66 30" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="75" cy="35" r="1.3" fill="currentColor" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="74" y="138">A</text>
<text x="334" y="136">B</text>
<text x="76" y="22">C</text>
<text x="12" y="24">D</text>
</g>
</svg>
</div>
<ol type="a">
<li>Mekkora a kert kerülete és területe? <em>(4 pont)</em></li>
</ol>
<p>A kert tulajdonosa egy $10\\text{ cm}$ átmérőjű, henger alakú kutat fúratott a kertben.</p>
<ol type="a" start="2">
<li>Hány méter mély lett a kút, ha a térfogata $0,1\\text{ köbméter}$? <em>(3 pont)</em></li>
</ol>
<p>Az $e$ egyenes párhuzamos a fenti $ABCD$ trapéz alapjaival, és az $AD$ szárat az $E$ pontban, a $BC$ szárat pedig az $F$ pontban metszi. Az $AC$ átló felezi az $EF$ szakaszt.</p>
<ol type="a" start="3">
<li>Az $A$ ponttól mekkora távolságra metszi az $e$ egyenes az $AC$ átlót? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Mivel az $AC$ átló merőleges mindkét alapra, az $ABC$ és az $ACD$ háromszögek derékszögűek. Pitagorasz-tétellel a szárak hossza:</p>
<p>$$BC = \\sqrt{36^{2} + 11^{2}} = \\sqrt{1417} \\approx 37,64\\text{ m}, \\qquad AD = \\sqrt{8^{2} + 11^{2}} = \\sqrt{185} \\approx 13,60\\text{ m}$$</p>
<p>A kert kerülete: $K = 36 + 37,64 + 8 + 13,60 = \\mathbf{95,24\\text{ m}}$ ($\\approx \\mathbf{95,2\\text{ m}}$).</p>
<p>A trapéz magassága $m = AC = 11\\text{ m}$, így a kert területe:</p>
<p>$$T = \\frac{36 + 8}{2} \\cdot 11 = 22 \\cdot 11 = \\mathbf{242\\text{ m}^{2}}$$</p>

<p><strong>b)</strong> A henger alapkörének sugara $r = 5\\text{ cm} = 0,05\\text{ m}$. Jelölje a kút mélységét $h\\text{ m}$:</p>
<p>$$V = r^{2} \\pi h \\implies 0,1 = 0,05^{2} \\cdot \\pi \\cdot h \\implies h = \\frac{0,1}{0,0025\\pi} = \\frac{40}{\\pi} \\approx \\mathbf{12,73\\text{ m}} \\quad (\\approx \\mathbf{12,7\\text{ m}})$$</p>

<p><strong>c)</strong> Jelölje az $e$ egyenes és az $AC$ átló metszéspontját $M$, az $AM$ távolságot $y$ (ekkor $MC = 11 - y$), továbbá $EM = MF = x$.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 155" width="360" height="155" style="max-width: 100%; height: auto; color: var(--text-main);">
<polygon points="80,120 330,120 80,30 24,30" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="80" y1="120" x2="80" y2="30" stroke="currentColor" stroke-width="1.8" />
<!-- e egyenes (y = 9/11 arányban A-tól, azaz 120 - 90*9/11 = 46.4) -->
<line x1="10" y1="46.4" x2="345" y2="46.4" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5,3" />
<circle cx="34.2" cy="46.4" r="2.5" fill="currentColor" />
<circle cx="80" cy="46.4" r="2.5" fill="currentColor" />
<circle cx="125.8" cy="46.4" r="2.5" fill="currentColor" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="15">
<text x="74" y="138">A</text>
<text x="334" y="136">B</text>
<text x="76" y="22">C</text>
<text x="12" y="24">D</text>
<text x="18" y="61">E</text>
<text x="85" y="61">M</text>
<text x="130" y="61">F</text>
<text x="338" y="40">e</text>
</g>
</svg>
</div>
<p>Mivel $EF \\parallel CD$ és $EF \\parallel AB$, a párhuzamos szelőszakaszok tétele (vagy az $AME \\sim ACD$ és $CMF \\sim CAB$ derékszögű háromszögek hasonlósága) alapján:</p>
<p>$$\\frac{x}{8} = \\frac{y}{11} \\implies x = \\frac{8y}{11}, \\qquad \\text{illetve} \\qquad \\frac{x}{36} = \\frac{11 - y}{11}$$</p>
<p>Helyettesítsük be $x = \\frac{8y}{11}$-et a második egyenletbe:</p>
<p>$$\\frac{8y}{11 \\cdot 36} = \\frac{11 - y}{11} \\implies 8y = 36(11 - y) \\implies 8y = 396 - 36y \\implies 44y = 396 \\implies \\mathbf{y = 9\\text{ m}}$$</p>
<p>Az $e$ egyenes tehát az $A$ ponttól $\\mathbf{9\\text{ méter}}$ távolságra metszi az $AC$ átlót.</p>
`
},
{
id: "2023-okt-emelt-02",
year: 2023,
season: "október",
part: "I",
problemNumber: 2,
title: "2023. október – I. rész, 2. feladat",
points: 12,

subtopics: ["kerulet_terulet_felszin_terfogat", "trigonometria"],
image: null,

statementHtml: `
<p>Egy családi ház egy téglatest alakú földszinti részből és a rá illeszkedő, háromoldalú egyenes hasáb alakú tetőtérből áll. A ház néhány méretét elölnézetben és oldalnézetben mutatja az alábbi ábra. (A falvastagságtól mindenütt eltekintünk.)</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 460 190" width="460" height="190" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Elölnézet (bal) -->
<g transform="translate(15, 10)">
<rect x="10" y="85" width="180" height="72" fill="none" stroke="currentColor" stroke-width="1.8" />
<polyline points="10,85 100,4 190,85" fill="none" stroke="currentColor" stroke-width="1.8" />
<line x1="10" y1="85" x2="190" y2="85" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3" />
<!-- Derékszög jelek -->
<path d="M 10 99 A 14 14 0 0 0 24 85" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="15" cy="90" r="1.2" fill="currentColor" />
<path d="M 176 85 A 14 14 0 0 0 190 99" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="185" cy="90" r="1.2" fill="currentColor" />
<path d="M 24 157 A 14 14 0 0 0 10 143" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="15" cy="152" r="1.2" fill="currentColor" />
<path d="M 190 143 A 14 14 0 0 0 176 157" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="185" cy="152" r="1.2" fill="currentColor" />
<!-- 42° ívek -->
<path d="M 38 85 A 28 28 0 0 0 30.8 66.3" fill="none" stroke="currentColor" stroke-width="1.2" />
<path d="M 169.2 66.3 A 28 28 0 0 0 162 85" fill="none" stroke="currentColor" stroke-width="1.2" />
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
<text x="100" y="58">tetőtér</text>
<text x="100" y="126">földszint</text>
<text x="100" y="175">8 m</text>
<text x="212" y="126">3,2 m</text>
<text x="48" y="80" font-size="11">42°</text>
<text x="152" y="80" font-size="11">42°</text>
</g>
</g>

<!-- Oldalnézet (jobb) -->
<g transform="translate(260, 10)">
<rect x="0" y="85" width="185" height="72" fill="none" stroke="currentColor" stroke-width="1.8" />
<rect x="0" y="4" width="185" height="81" fill="none" stroke="currentColor" stroke-width="1.8" />
<path d="M 0 99 A 14 14 0 0 0 14 85" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="5" cy="90" r="1.2" fill="currentColor" />
<path d="M 171 85 A 14 14 0 0 0 185 99" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="180" cy="90" r="1.2" fill="currentColor" />
<path d="M 14 157 A 14 14 0 0 0 0 143" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="5" cy="152" r="1.2" fill="currentColor" />
<path d="M 185 143 A 14 14 0 0 0 171 157" fill="none" stroke="currentColor" stroke-width="1.2" />
<circle cx="180" cy="152" r="1.2" fill="currentColor" />
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
<text x="92.5" y="50">tetőtér</text>
<text x="92.5" y="126">földszint</text>
<text x="92.5" y="175">8,5 m</text>
</g>
</g>
</svg>
</div>
<p>Az ábrán megadott méretek alapján számolva válaszoljon az alábbi kérdésekre!</p>
<ol type="a">
<li>A teljes tetőfelületet cseréppel fedik. Mekkora ez a felület? Válaszát $\\text{m}^{2}$-ben, egészre kerekítve adja meg! <em>(4 pont)</em></li>
<li>Hány köbméter a ház teljes térfogata (földszint és tetőtér összesen)? <em>(4 pont)</em></li>
</ol>
<p>A beépített tetőtér alapterületének csak az a része számít lakóterületnek, ahol a belmagasság legalább $1,9\\text{ méter}$.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 185" width="260" height="185" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="20" y="85" width="180" height="72" fill="none" stroke="currentColor" stroke-width="1.8" />
<polyline points="20,85 110,4 200,85" fill="none" stroke="currentColor" stroke-width="1.8" />
<line x1="20" y1="85" x2="200" y2="85" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3" />
<!-- 1,9 m belmagasság jelölése -->
<line x1="67.5" y1="42.2" x2="67.5" y2="85" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4,3" />
<line x1="152.5" y1="42.2" x2="152.5" y2="85" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4,3" />
<path d="M 48 85 A 28 28 0 0 0 40.8 66.3" fill="none" stroke="currentColor" stroke-width="1.2" />
<path d="M 179.2 66.3 A 28 28 0 0 0 172 85" fill="none" stroke="currentColor" stroke-width="1.2" />
<g fill="currentColor" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">
<text x="85" y="68">1,9 m</text>
<text x="135" y="68">1,9 m</text>
<text x="110" y="175" font-size="13">8 m</text>
<text x="225" y="126" font-size="13">3,2 m</text>
<text x="54" y="80" font-size="11">42°</text>
<text x="166" y="80" font-size="11">42°</text>
</g>
</svg>
</div>
<ol type="a" start="3">
<li>Hány négyzetméter a ház teljes lakóterülete (a földszinti és tetőtérbeli lakóterület összesen)? <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A tetőtér elölnézete egy egyenlőszárú háromszög, amelynek alapja $8\\text{ m}$ (a fél alap $4\\text{ m}$), alapon fekvő szögei $42^{\\circ}$-osak. A tetősík ferde oldalának ($s$) hossza derékszögű háromszögből:</p>
<p>$$\\cos 42^{\\circ} = \\frac{4}{s} \\implies s = \\frac{4}{\\cos 42^{\\circ}} \\approx 5,383\\text{ m}$$</p>
<p>A két téglalap alakú tetőfelület együttes területe ($h = 8,5\\text{ m}$ hosszúsággal):</p>
<p>$$A_{\\text{tető}} = 2 \\cdot s \\cdot 8,5 = 2 \\cdot 5,383 \\cdot 8,5 \\approx 91,51\\text{ m}^{2} \\approx \\mathbf{92\\text{ m}^{2}}$$</p>

<p><strong>b)</strong> A téglatest alakú földszint térfogata:</p>
<p>$$V_{\\text{földszint}} = 8 \\cdot 8,5 \\cdot 3,2 = 217,6\\text{ m}^{3}$$</p>
<p>A tetőtéri háromszög magassága: $m = 4 \\cdot \\text{tg}\\, 42^{\\circ} \\approx 3,602\\text{ m}$, így a háromszög alapú hasáb térfogata:</p>
<p>$$V_{\\text{tetőtér}} = \\frac{8 \\cdot 3,602}{2} \\cdot 8,5 \\approx 122,46\\text{ m}^{3}$$</p>
<p>A ház teljes térfogata: $V = 217,6 + 122,46 = \\mathbf{340,06\\text{ m}^{3}}$ (körülbelül $\\mathbf{340\\text{ m}^{3}}$).</p>

<p><strong>c)</strong> A tetőtér két szélén levő, $1,9\\text{ m}$-nél alacsonyabb sávok szélességét jelölje $x$:</p>
<p>$$\\text{tg}\\, 42^{\\circ} = \\frac{1,9}{x} \\implies x = \\frac{1,9}{\\text{tg}\\, 42^{\\circ}} \\approx 2,110\\text{ m}$$</p>
<p>Így a tetőtéri lakóterület szélessége $8 - 2 \\cdot 2,110 = 3,780\\text{ m}$, területe pedig:</p>
<p>$$T_{\\text{tetőtér}} = 3,780 \\cdot 8,5 \\approx 32,13\\text{ m}^{2}$$</p>
<p>A földszint alapterülete $T_{\\text{földszint}} = 8 \\cdot 8,5 = 68\\text{ m}^{2}$, így a ház teljes lakóterülete:</p>
<p>$$T_{\\text{összes}} = 68 + 32,13 = \\mathbf{100,13\\text{ m}^{2}} \\quad (\\approx \\mathbf{100\\text{ m}^{2}})$$</p>
`
},
{
id: "2024-maj-emelt-07",
year: 2024,
season: "május",
part: "II",
problemNumber: 7,
title: "2024. május – II. rész, 7. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat", "analizis_elemei"],
image: null,

statementHtml: `
<p>A finom homokban az egyes gömb alakú homokszemek sugarát egységesen $0,1\\text{ mm}$-nek tekinthetjük. Egy $2\\text{ dl}$-es poharat teletöltünk finom homokkal. A homok (mivel a gömb alakú homokszemek nem töltik ki teljesen a teret) a pohár űrtartalmának $60\\%$-át tölti ki.</p>
<ol type="a">
<li>Határozza meg, hány homokszem található a $2\\text{ dl}$-es pohárban! Válaszát millióra kerekítve adja meg! <em>(5 pont)</em></li>
</ol>
<p>Egy építkezéshez homokot rendelt Szabó úr. A homok megérkezett, és lerakás után a homokkupac jó közelítéssel egy $1,8\\text{ méter}$ alkotójú forgáskúpnak tekinthető.</p>
<ol type="a" start="2">
<li>Határozza meg a homokkupac térfogatát, ha alapkörének átmérője $3,1\\text{ méter}$! <em>(3 pont)</em></li>
<li>Határozza meg az $1,8\\text{ méter}$ alkotójú forgáskúpok közül annak a sugarát és a magasságát, amelynek a térfogata maximális! Mekkora ez a maximális térfogat? <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A pohár űrtartalma $2\\text{ dl} = 0,2\\text{ dm}^{3} = 200\\,000\\text{ mm}^{3}$, így a homokszemek által ténylegesen kitöltött térfogat:</p>
<p>$$V_{\\text{homok}} = 0,6 \\cdot 200\\,000 = 120\\,000\\text{ mm}^{3}$$</p>
<p>Egyetlen gömb alakú homokszem térfogata ($r = 0,1\\text{ mm}$):</p>
<p>$$V_{\\text{szem}} = \\frac{4 \\cdot 0,1^{3} \\cdot \\pi}{3} = \\frac{0,004\\pi}{3} \\approx 0,0041888\\text{ mm}^{3}$$</p>
<p>A homokszemek száma: $N = \\frac{120\\,000}{\\frac{0,004\\pi}{3}} = \\frac{90\\,000\\,000}{\\pi} \\approx 28\\,647\\,890$, ami millióra kerekítve $\\mathbf{29\\text{ millió}}$.</p>

<p><strong>b)</strong> A forgáskúp alapkörének sugara $r = \\frac{3,1}{2} = 1,55\\text{ m}$, alkotója $a = 1,8\\text{ m}$. Pitagorasz-tétellel a kúp magassága:</p>
<p>$$m = \\sqrt{1,8^{2} - 1,55^{2}} = \\sqrt{3,24 - 2,4025} = \\sqrt{0,8375} \\approx 0,915\\text{ m}$$</p>
<p>A homokkupac térfogata:</p>
<p>$$V = \\frac{r^{2}\\pi m}{3} = \\frac{1,55^{2} \\cdot \\pi \\cdot 0,915}{3} \\approx \\mathbf{2,30\\text{ m}^{3}}$$</p>

<p><strong>c)</strong> Jelölje a kúp magasságát $m$, alapkörének sugarát $r$ ($0 < m < 1,8$). A Pitagorasz-tétel szerint $r^{2} + m^{2} = 1,8^{2} = 3,24$, ahonnan $r^{2} = 3,24 - m^{2}$.</p>
<p>A kúp térfogata a magasság függvényében:</p>
<p>$$V(m) = \\frac{(3,24 - m^{2}) \\cdot \\pi \\cdot m}{3} = \\frac{\\pi}{3}(3,24m - m^{3})$$</p>
<p>Deriváljuk a függvényt:</p>
<p>$$V'(m) = \\frac{\\pi}{3}(3,24 - 3m^{2}) = 0 \\implies m^{2} = 1,08 \\implies m = \\sqrt{1,08} \\approx \\mathbf{1,04\\text{ m}} \\quad (m > 0)$$</p>
<p>Mivel $V''(m) = -2\\pi m < 0$ minden $m > 0$ esetén, $m = \\sqrt{1,08}$-nál valóban abszolút maximuma van a térfogatnak.</p>
<p>Ekkor az alapkör sugara:</p>
<p>$$r = \\sqrt{3,24 - 1,08} = \\sqrt{2,16} \\approx \\mathbf{1,47\\text{ m}}$$</p>
<p>A maximális térfogat pedig:</p>
<p>$$V_{\\max} = \\frac{2,16 \\cdot \\pi \\cdot \\sqrt{1,08}}{3} = 0,72\\pi\\sqrt{1,08} \\approx \\mathbf{2,35\\text{ m}^{3}}$$</p>
`
},
{
id: "2024-okt-emelt-06",
year: 2024,
season: "október",
part: "II",
problemNumber: 6,
title: "2024. október – II. rész, 6. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Az $OAB$ egyenlőszárú háromszög $OA$ és $OB$ szárai $12\\text{ cm}$ hosszúak, $AOB$ szöge $75^{\\circ}$. Az $OA$ szakasz $C$ pontját és az $OB$ szakasz $D$ pontját (az ábra szerint) egy $O$ középpontú, $8\\text{ cm}$ sugarú körív köti össze.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 300 265" width="300" height="265" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- O(35, 235), A(265, 235), B(94.5, 12.8) [12cm -> 230px, 8cm -> 153.3px, szög 75°] -->
<!-- Besatírozott tartomány: C(188.3, 235) -> A(265, 235) -> B(94.5, 12.8) -> D(74.7, 86.9) -> ív C-be -->
<path d="M 188.3 235 L 265 235 L 94.5 12.8 L 74.7 86.9 A 153.3 153.3 0 0 1 188.3 235 Z" fill="currentColor" fill-opacity="0.18" stroke="none" />
<polygon points="35,235 265,235 94.5,12.8" fill="none" stroke="currentColor" stroke-width="2" />
<path d="M 74.7 86.9 A 153.3 153.3 0 0 1 188.3 235" fill="none" stroke="currentColor" stroke-width="1.8" />
<circle cx="35" cy="235" r="3.5" fill="currentColor" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="18" y="246">O</text>
<text x="272" y="246">A</text>
<text x="86" y="10">B</text>
<text x="184" y="253">C</text>
<text x="56" y="88">D</text>
</g>
</svg>
</div>
<ol type="a">
<li>Határozza meg a szürkére színezett tartomány területét és kerületét! <em>(8 pont)</em></li>
</ol>
<p>Az $OAB$ háromszöget megforgatjuk az $OA$ oldal egyenese körül.</p>
<ol type="a" start="2">
<li>Határozza meg az így keletkező forgástest térfogatát! <em>(4 pont)</em></li>
</ol>
<p>Az ábrán látható négy tartományt piros, kék és zöld színnel színezzük ki úgy, hogy egy tartományhoz egy színt használunk.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 250" width="280" height="250" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- O(30, 225), A(250, 225), B(87, 12.5) -->
<polygon points="30,225 250,225 87,12.5" fill="none" stroke="currentColor" stroke-width="2" />
<path d="M 68 83.3 A 146.7 146.7 0 0 1 176.7 225" fill="none" stroke="currentColor" stroke-width="1.6" />
<!-- Szögfelező / belső szakasz O-ból AB-re -->
<line x1="30" y1="225" x2="168.5" y2="118.8" stroke="currentColor" stroke-width="1.6" />
</svg>
</div>
<ol type="a" start="3">
<li>Hányféleképpen színezhetjük ki a négy tartományt, ha szomszédos tartományok nem lehetnek azonos színűek? (Két tartomány szomszédos, ha van közös határvonaluk. A színezéshez nem szükséges mindhárom színt felhasználni.) <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A szürkére színezett tartomány területe az $OAB$ háromszög és az $OCD$ körcikk területének különbsége:</p>
<ul>
<li>$T_{OAB} = \\frac{12^{2} \\cdot \\sin 75^{\\circ}}{2} = 72 \\cdot \\sin 75^{\\circ} \\approx 69,55\\text{ cm}^{2}$</li>
<li>$T_{OCD} = \\frac{75^{\\circ}}{360^{\\circ}} \\cdot 8^{2} \\cdot \\pi = \\frac{40\\pi}{3} \\approx 41,89\\text{ cm}^{2}$</li>
</ul>
<p>A szürke tartomány területe: $T = 69,55 - 41,89 = \\mathbf{27,66\\text{ cm}^{2}}$ ($\\approx \\mathbf{27,7\\text{ cm}^{2}}$).</p>
<p>A kerülethez számítsuk ki a határoló szakaszok és a körív hosszát:</p>
<ul>
<li>$CA = DB = 12 - 8 = 4\\text{ cm}$</li>
<li>$AB = \\sqrt{12^{2} + 12^{2} - 2 \\cdot 12 \\cdot 12 \\cdot \\cos 75^{\\circ}} = \\sqrt{288(1 - \\cos 75^{\\circ})} \\approx 14,61\\text{ cm}$ (vagy $2 \\cdot 12 \\cdot \\sin 37,5^{\\circ} \\approx 14,61\\text{ cm}$)</li>
<li>$\\widehat{CD} = \\frac{75^{\\circ}}{360^{\\circ}} \\cdot 2 \\cdot 8 \\cdot \\pi = \\frac{10\\pi}{3} \\approx 10,47\\text{ cm}$</li>
</ul>
<p>A szürke tartomány kerülete: $K = 4 + 4 + 14,61 + 10,47 = \\mathbf{33,08\\text{ cm}}$ ($\\approx \\mathbf{33,1\\text{ cm}}$).</p>

<p><strong>b)</strong> Az $OAB$ háromszöget az $OA$ egyenes körül megforgatva két közös alapkörű egyenes körkúp egyesítését kapjuk. A közös alapkör sugara az $OA$ oldalhoz tartozó magasság:</p>
<p>$$r = m_{a} = 12 \\cdot \\sin 75^{\\circ} \\approx 11,59\\text{ cm}$$</p>
<p>A két kúp magasságának összege maga az $OA = 12\\text{ cm}$-es szakasz ($m_{1} + m_{2} = 12\\text{ cm}$), így a forgástest térfogata:</p>
<p>$$V = \\frac{r^{2}\\pi m_{1}}{3} + \\frac{r^{2}\\pi m_{2}}{3} = \\frac{r^{2}\\pi (m_{1} + m_{2})}{3} = \\frac{11,59^{2} \\cdot \\pi \\cdot 12}{3} = 4r^{2}\\pi \\approx \\mathbf{1688,4\\text{ cm}^{3}} \\quad (\\approx \\mathbf{1691\\text{ cm}^{3}})$$</p>

<p><strong>c)</strong> A négy tartomány ciklikusan szomszédos egymással (mindegyik pontosan két másikkal szomszédos, és a szemköztiek nem szomszédosak). Haladjunk körbe:</p>
<ul>
<li>Az első tartományt $3$-féle színűre, a vele szomszédos másodikat $2$-féle színűre festhetjük ($3 \\cdot 2 = 6$ lehetőség).</li>
<li>A harmadik tartomány (amely a másodikkal szomszédos, az elsővel pedig szemben van) színe:
<ul>
<li>ha megegyezik az első tartomány színével ($1$ lehetőség), akkor a negyedik tartomány (amely mindkettővel szomszédos) $2$-féle színű lehet;</li>
<li>ha különbözik az első tartomány színétől ($1$ lehetőség, a harmadik szín), akkor a negyedik tartomány színe egyértelmű ($1$ lehetőség, a második szín).</li>
</ul>
</li>
</ul>
<p>Összesen tehát $3 \\cdot 2 \\cdot (1 \\cdot 2 + 1 \\cdot 1) = 6 \\cdot 3 = \\mathbf{18}$-féleképpen színezhetjük ki a négy tartományt.</p>
`
},
{
id: "2025-maj-emelt-07",
year: 2025,
season: "május",
part: "II",
problemNumber: 7,
title: "2025. május – II. rész, 7. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Felül nyitott, négyzet alapú egyenes hasáb alakú tárolódobozt készítünk. A doboz alaplapjának anyagköltsége $4$ tallér négyzetdeciméterenként, az oldallapok anyagköltsége $3$ tallér négyzetdeciméterenként. Az egész doboz anyagköltségére összesen $300$ tallér áll rendelkezésre.</p>
<ol type="a">
<li>Legfeljebb mekkora lehet a doboz magassága, ha alapélei $6\\text{ dm}$ hosszúak? <em>(4 pont)</em></li>
<li>Határozza meg a $300$ tallérból elkészíthető maximális térfogatú doboz éleinek hosszát! <em>(8 pont)</em></li>
</ol>
<p>Az elkészült doboz alaplapját és négy oldallapját kívül kékre vagy pirosra festjük, egy-egy lapot egyszínűre.</p>
<ol type="a" start="3">
<li>Hányféle különböző színezésű doboz készíthető? (Két színezést különbözőnek tekintünk, ha forgatással nem vihetők át egymásba. Nem szükséges mindkét színt felhasználni.) <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $6\\text{ dm}$ alapélű négyzet alaplap területe $6^{2} = 36\\text{ dm}^{2}$, amelynek anyagköltsége $36 \\cdot 4 = 144$ tallér.</p>
<p>A négy oldallapra legfeljebb $300 - 144 = 156$ tallér marad. Ha a doboz magassága $m\\text{ dm}$, akkor a négy oldallap összterülete $4 \\cdot 6m = 24m\\text{ dm}^{2}$, költsége pedig $24m \\cdot 3 = 72m$ tallér:</p>
<p>$$72m \\le 156 \\implies m \\le \\frac{156}{72} = \\frac{13}{6}\\text{ dm}$$</p>
<p>A doboz magassága tehát legfeljebb $\\mathbf{\\frac{13}{6}\\text{ dm}}$ ($2\\frac{1}{6}\\text{ dm} \\approx 2,17\\text{ dm}$) lehet.</p>

<p><strong>b)</strong> Jelölje a doboz alapélét $a$, magasságát pedig $b$ ($a, b > 0$, dm-ben). A teljes $300$ talléros keret felhasználásával:</p>
<p>$$4a^{2} + 4ab \\cdot 3 = 300 \\implies 4a^{2} + 12ab = 300 \\implies b = \\frac{300 - 4a^{2}}{12a} = \\frac{25}{a} - \\frac{a}{3}$$</p>
<p>A doboz térfogata az alapél függvényében ($0 < a < \\sqrt{75}$):</p>
<p>$$V(a) = a^{2}b = a^{2}\\left(\\frac{25}{a} - \\frac{a}{3}\\right) = 25a - \\frac{a^{3}}{3}$$</p>
<p>Keressük a $V(a)$ függvény maximumát differenciálszámítással:</p>
<p>$$V'(a) = 25 - a^{2} = 0 \\implies a = 5\\text{ dm} \\quad (a > 0)$$</p>
<p>Mivel $V''(a) = -2a < 0$ minden $a > 0$ esetén, az $a = 5\\text{ dm}$ helyen a térfogatnak valóban maximuma van. Ekkor a magasság:</p>
<p>$$b = \\frac{25}{5} - \\frac{5}{3} = 5 - \\frac{5}{3} = \\frac{10}{3}\\text{ dm}$$</p>
<p>A maximális térfogatú doboz alapélei $\\mathbf{5\\text{ dm}}$ hosszúak, magassága pedig $\\mathbf{\\frac{10}{3}\\text{ dm}}$.</p>

<p><strong>c)</strong> Tegyük fel először, hogy a doboz alaplapja kék, és számoljuk össze a négy oldallap lehetséges színezéseit a piros oldallapok száma szerint:</p>
<ul>
<li><strong>$0$ piros oldallap</strong> (mind a négy kék): $1$ lehetőség.</li>
<li><strong>$1$ piros oldallap</strong> (három kék): $1$ lehetőség (forgatással bármelyik oldalra vihető).</li>
<li><strong>$2$ piros oldallap</strong> (két kék): $2$ lehetőség (a két piros oldallap vagy egymás mellett van, vagy egymással szemben).</li>
<li><strong>$3$ piros oldallap</strong> (egy kék): $1$ lehetőség.</li>
<li><strong>$4$ piros oldallap</strong> (mind piros): $1$ lehetőség.</li>
</ul>
<p>Kék alaplap esetén ez $1 + 1 + 2 + 1 + 1 = 6$ különböző színezés. Ugyanennyi ($6$) lehetőség van akkor is, ha az alaplap piros (hiszen a felül nyitott doboz alaplapja forgatással nem vihető át oldallapba).</p>
<p>Összesen tehát $6 + 6 = \\mathbf{12}$ különböző színezésű doboz készíthető.</p>
`
},
{
id: "2026-okt-emelt-05",
year: 2026,
season: "október",
part: "II",
problemNumber: 5,
title: "2026. október – II. rész, 5. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>A budapesti Hősök tere központi részét tekinthetjük egy olyan síkidomnak, amely egy téglalapból és a téglalap egyik oldalához illesztett körszeletből áll. A körszelet egy $52$ méter sugarú körből származik. A síkidom szélessége $96$ méter, teljes hosszúsága $140$ méter (az alábbi ábrának megfelelően).</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 330" width="320" height="330" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="80" y="89" width="192" height="216" fill="none" stroke="currentColor" stroke-width="2" />
<path d="M 80 89 A 104 104 0 0 1 272 89" fill="none" stroke="currentColor" stroke-width="2" />
<path d="M 272 89 A 104 104 0 1 1 80 89" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3" />
<circle cx="176" cy="129" r="2" fill="currentColor" />
<g stroke="currentColor" stroke-width="1" stroke-dasharray="3,2">
<line x1="45" y1="25" x2="176" y2="25" />
<line x1="45" y1="305" x2="80" y2="305" />
<line x1="80" y1="305" x2="80" y2="320" />
<line x1="272" y1="305" x2="272" y2="320" />
</g>
<g stroke="currentColor" stroke-width="1.2">
<line x1="52" y1="25" x2="52" y2="305" />
<line x1="80" y1="315" x2="272" y2="315" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
<text x="26" y="170">140 m</text>
<text x="176" y="328">96 m</text>
</g>
</svg>
</div>
<ol type="a">
<li>Számítsa ki a síkidom területét! <em>(10 pont)</em></li>
</ol>
<p>A tér közvetlen közelében található egy népszerű korcsolyapálya és egy fürdő. Mindkét helyre a diákok diákjeggyel léphetnek be. Egy téli délelőtt a korcsolyázók és a fürdőzők aránya $11 : 9$ volt. A korcsolyapályára látogatóknak a $65\\%$-a, a fürdőbe látogatóknak pedig a $40\\%$-a vásárolt diákjegyet (olyan látogató nem volt, aki mindkét helyre vásárolt jegyet). A két hely összes délelőtti látogatója közül véletlenszerűen kiválasztunk egy személyt.</p>
<ol type="a" start="2">
<li>Határozza meg annak a valószínűségét, hogy a kiválasztott személy korcsolyázni volt, és diákjegyet vásárolt! <em>(2 pont)</em></li>
<li>Határozza meg annak a valószínűségét, hogy a kiválasztott személy a fürdőbe látogatott, feltéve, hogy nem diákjegyet vett! <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelöljük $K$-val a kör középpontját, $A$-val és $D$-vel a körszelet húrjának két végpontját, $M$-mel az $AD$ húr felezőpontját, $N$-nel pedig a körív legmagasabb pontját.</p>
<div style="text-align: center; margin: 14px 0;">
<svg viewBox="0 0 320 200" width="320" height="200" style="max-width: 100%; height: auto; color: var(--text-main);">
<path d="M 60 110 A 104 104 0 0 1 252 110" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="60" y1="110" x2="252" y2="110" stroke="currentColor" stroke-width="2" />
<line x1="60" y1="110" x2="60" y2="185" stroke="currentColor" stroke-width="2" />
<line x1="252" y1="110" x2="252" y2="185" stroke="currentColor" stroke-width="2" />
<g stroke="currentColor" stroke-width="1.5">
<line x1="156" y1="150" x2="60" y2="110" />
<line x1="156" y1="150" x2="252" y2="110" />
<line x1="156" y1="150" x2="156" y2="46" stroke-dasharray="4,3" />
</g>
<g fill="currentColor" font-family="serif" font-style="italic" font-size="15">
<text x="44" y="114">A</text>
<text x="258" y="114">D</text>
<text x="151" y="168">K</text>
<text x="160" y="105">M</text>
<text x="151" y="38">N</text>
<text x="135" y="138">α</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="86" y="144">52 m</text>
<text x="95" y="103">48 m</text>
</g>
</svg>
</div>
<p>Ekkor $AM = \\frac{96}{2} = 48\\text{ m}$ és $AK = 52\\text{ m}$. Az $AKM$ derékszögű háromszögben a Pitagorasz-tétel alapján:</p>
<p>$$KM^{2} = 52^{2} - 48^{2} = 2704 - 2304 = 400 \\implies KM = 20\\text{ m}$$</p>
<p>A körszelet magassága $MN = KN - KM = 52 - 20 = 32\\text{ m}$, így a téglalap másik oldala $140 - 32 = 108\\text{ m}$, területe pedig:</p>
<p>$$T_{\\text{téglalap}} = 96 \\cdot 108 = 10\\,368\\text{ m}^{2}$$</p>
<p>Jelölje $\\alpha$ az $AKM$ szöget. Ekkor $\\sin \\alpha = \\frac{48}{52}$, amiből $\\alpha \\approx 67,38^{\\circ}$.</p>
<ul>
<li>Az $AKD$ körcikk területe: $T_{\\text{körcikk}} = 52^{2}\\pi \\cdot \\frac{2 \\cdot 67,38^{\\circ}}{360^{\\circ}} \\approx 3181\\text{ m}^{2}$.</li>
<li>A $DAK$ háromszög területe: $T_{\\text{háromszög}} = \\frac{96 \\cdot 20}{2} = 960\\text{ m}^{2}$.</li>
<li>A körszelet területe: $T_{\\text{körszelet}} = 3181 - 960 = 2221\\text{ m}^{2}$.</li>
</ul>
<p>A síkidom teljes területe: $10\\,368 + 2221 = \\mathbf{12\\,589\\text{ m}^{2}}$.</p>

<p><strong>b)</strong> A $11 : 9$ arány miatt annak a valószínűsége, hogy a kiválasztott személy korcsolyázni volt: $P(K) = \\frac{11}{11 + 9} = \\frac{11}{20} = 0,55$.</p>
<p>Annak a valószínűsége, hogy korcsolyázni volt és diákjegyet vásárolt ($D$):</p>
<p>$$P(K \\cap D) = 0,55 \\cdot 0,65 = 0,3575 \\approx \\mathbf{0,358}$$</p>

<p><strong>c)</strong> Jelölje $P(F) = \\frac{9}{20} = 0,45$ annak a valószínűségét, hogy a kiválasztott személy a fürdőt választotta, $P(\\overline{D})$ pedig annak a valószínűségét, hogy nem diákjegyet vett.</p>
<p>A teljes valószínűség tétele alapján:</p>
<p>$$P(\\overline{D}) = P(F) \\cdot P(\\overline{D} \\mid F) + P(K) \\cdot P(\\overline{D} \\mid K) = 0,45 \\cdot 0,6 + 0,55 \\cdot 0,35 = 0,27 + 0,1925 = 0,4625$$</p>
<p>A feltételes valószínűség definíciója (Bayes-tétel) alapján:</p>
<p>$$P(F \\mid \\overline{D}) = \\frac{P(F \\cap \\overline{D})}{P(\\overline{D})} = \\frac{0,27}{0,4625} = \\frac{108}{185} \\approx \\mathbf{0,584}$$</p>
`
},
{
id: "2026-maj-emelt-09",
year: 2026,
season: "május",
part: "II",
problemNumber: 9,
title: "2026. május – II. rész, 9. feladat",
points: 16,

subtopics: ["kerulet_terulet_felszin_terfogat"],
image: null,

statementHtml: `
<p>Az alábbi vázlatos ábrán egy akvárium alaplapja látható. Az alaplap az $ABCD$ téglalapból és a téglalap $CD$ élére illeszkedő körszeletből áll. A téglalap oldalai $AB = 80\\text{ cm}$ és $BC = 30\\text{ cm}$ hosszúak. A körszelet körívének középpontja az $AB$ szakasz felezőpontja. Az akvárium $35\\text{ cm}$ magas. (Az akváriumot alkotó test bármely, az alaplappal párhuzamos síkmetszete egybevágó az alaplappal. Az akvárium oldalélei merőlegesek az alaplapra.)</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 230" width="320" height="230" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Skála: 1 cm = 3px. AB = 80cm -> 240px (x: 40..280). BC = 30cm -> 90px (y: 110..200). -->
<!-- Középpont F: (160, 200), sugár r = 50cm -> 150px. -->
<rect x="40" y="110" width="240" height="90" fill="none" stroke="currentColor" stroke-width="2" />
<path d="M 40 110 A 150 150 0 0 1 280 110" fill="none" stroke="currentColor" stroke-width="2" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="24" y="206">A</text>
<text x="286" y="206">B</text>
<text x="286" y="112">C</text>
<text x="24" y="112">D</text>
</g>
</svg>
</div>
<ol type="a">
<li>Határozza meg az akvárium térfogatát! Válaszát literben, egészre kerekítve adja meg! <em>(8 pont)</em></li>
</ol>
<p>Egy felül nyitott téglatest magassága $35\\text{ cm}$, a térfogata $126\\,000\\text{ cm}^{3}$.</p>
<ol type="a" start="2">
<li>Mekkorának válasszuk a téglatest alaplapjának az éleit, hogy a felszíne (az alaplap és a négy oldallap területének összege) minimális legyen? <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelölje $F$ az $AB$ szakasz felezőpontját. Ekkor $FB = 40\\text{ cm}$ és $BC = 30\\text{ cm}$.</p>
<div style="text-align: center; margin: 14px 0;">
<svg viewBox="0 0 320 230" width="320" height="230" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="40" y="110" width="240" height="90" fill="none" stroke="currentColor" stroke-width="2" />
<path d="M 40 110 A 150 150 0 0 1 280 110" fill="none" stroke="currentColor" stroke-width="2" />
<g stroke="currentColor" stroke-width="1.5">
<line x1="160" y1="200" x2="40" y2="110" />
<line x1="160" y1="200" x2="280" y2="110" />
<line x1="160" y1="200" x2="160" y2="110" stroke-dasharray="4,3" />
</g>
<circle cx="160" cy="200" r="2.5" fill="currentColor" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="15">
<text x="24" y="206">A</text>
<text x="286" y="206">B</text>
<text x="286" y="112">C</text>
<text x="24" y="112">D</text>
<text x="156" y="218">F</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="220" y="216" text-anchor="middle">40 cm</text>
<text x="286" y="160">30 cm</text>
<text x="215" y="148">50 cm</text>
</g>
</svg>
</div>
<p>A körszelet körívének sugara az $FBC$ derékszögű háromszögben a Pitagorasz-tétellel:</p>
<p>$$r = FC = \\sqrt{30^{2} + 40^{2}} = 50\\text{ cm}$$</p>
<p>A $CD$ ívhez tartozó $\\alpha$ középponti szögre: $\\operatorname{tg} \\frac{\\alpha}{2} = \\frac{40}{30} = \\frac{4}{3}$, amiből $\\frac{\\alpha}{2} \\approx 53,13^{\\circ}$, tehát $\\alpha \\approx 106,26^{\\circ}$.</p>
<ul>
<li>Az $FCD$ körcikk területe: $T_{\\text{körcikk}} = \\frac{106,26^{\\circ}}{360^{\\circ}} \\cdot 50^{2}\\pi \\approx 2318,3\\text{ cm}^{2}$.</li>
<li>Az $FCD$ háromszög területe: $T_{FCD} = \\frac{80 \\cdot 30}{2} = 1200\\text{ cm}^{2}$.</li>
<li>A körszelet területe: $T_{\\text{körszelet}} = 2318,3 - 1200 = 1118,3\\text{ cm}^{2}$.</li>
</ul>
<p>Az alaplap területe: $T_{\\text{alap}} = 80 \\cdot 30 + 1118,3 = 3518,3\\text{ cm}^{2}$.</p>
<p>Az egyenes hasáb alakú akvárium térfogata: $V = 3518,3 \\cdot 35 \\approx 123\\,140\\text{ cm}^{3} \\approx 123,14\\text{ liter}$, ami egészre kerekítve $\\mathbf{123\\text{ liter}}$.</p>

<p><strong>b)</strong> A téglatest alaplapjának éleit jelöljük $a$-val és $b$-vel ($a, b > 0$, cm-ben). A térfogatból:</p>
<p>$$a \\cdot b \\cdot 35 = 126\\,000 \\implies ab = 3600 \\implies b = \\frac{3600}{a}$$</p>
<p>A felül nyitott téglatest felszíne az alaplap és a négy oldallap területének összege:</p>
<p>$$A(a) = ab + 2 \\cdot 35a + 2 \\cdot 35b = 3600 + 70a + \\frac{252\\,000}{a} \\qquad (a > 0)$$</p>
<p>Keressük az $A(a)$ függvény minimumát differenciálszámítással:</p>
<p>$$A'(a) = 70 - \\frac{252\\,000}{a^{2}} = 0 \\implies a^{2} = \\frac{252\\,000}{70} = 3600 \\implies a = 60\\text{ cm}$$</p>
<p>Mivel $A''(a) = \\frac{504\\,000}{a^{3}} > 0$ minden $a > 0$ esetén (vagy mert $A'(a) < 0$, ha $0 < a < 60$, és $A'(a) > 0$, ha $a > 60$), az $a = 60\\text{ cm}$ helyen a függvénynek valóban globális minimuma van. Ekkor $b = \\frac{3600}{60} = 60\\text{ cm}$.</p>
<p>A felszín tehát akkor minimális, ha az alaplap élei $\\mathbf{60\\text{ cm}}$ és $\\mathbf{60\\text{ cm}}$ hosszúak (azaz az alaplap négyzet).</p>
`
},
],

};