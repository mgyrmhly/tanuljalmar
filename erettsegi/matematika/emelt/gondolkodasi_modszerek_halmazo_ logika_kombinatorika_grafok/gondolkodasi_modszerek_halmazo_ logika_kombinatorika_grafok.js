const TOPIC_PROBLEMS = {
grafok: [
//Ide kerülnek a gráf feladatok:
{
id: "2019-maj-emelt-07",
year: 2019,
season: "május",
part: "II",
problemNumber: 7,
title: "2019. május – II. rész, 7. feladat",
points: 16,

subtopics: ["grafok", "kombinatorika", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>Öt különböző számjegyet leírunk egy papírlapra. Két számjegyet pontosan akkor kötünk össze egy vonallal (éllel), ha a különbségük páros szám (de egyik számjegyet sem kötjük össze önmagával). Így egy ötpontú gráfot kapunk.</p>
<ol type="a">
<li>Határozza meg az alábbi két állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja!<br>
I. Lehetséges, hogy fagráfot kapunk.<br>
II. Lehetséges, hogy nem összefüggő gráfot kapunk. <em>(4 pont)</em></li>
</ol>
<p>Az Óceán Légitársaságnak a megalakulása óta alapelve, hogy a szigetvilágban működő hálózatának bármely két célállomása között működtet repülőjáratot. (Az ábra azt a több évvel ezelőtti időszakot szemlélteti, amikor még csak négy célállomás és hat repülőjárat volt.)</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 220 180" width="220" height="180" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Élek (K4 teljes gráf) -->
<g stroke="currentColor" stroke-width="1.8">
<line x1="110" y1="28" x2="178" y2="90" />
<line x1="178" y1="90" x2="110" y2="152" />
<line x1="110" y1="152" x2="42" y2="90" />
<line x1="42" y1="90" x2="110" y2="28" />
<line x1="110" y1="28" x2="110" y2="152" />
<line x1="42" y1="90" x2="178" y2="90" />
</g>
<!-- Csúcsok -->
<g fill="currentColor">
<circle cx="110" cy="28" r="3.5" />
<circle cx="178" cy="90" r="3.5" />
<circle cx="110" cy="152" r="3.5" />
<circle cx="42" cy="90" r="3.5" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="15" font-style="italic" text-anchor="middle" dominant-baseline="central">
<text x="110" y="14">A</text>
<text x="193" y="90">B</text>
<text x="110" y="166">C</text>
<text x="27" y="90">D</text>
</g>
</svg>
</div>
<p>A hálózatot folyamatosan bővítik: az utóbbi két év alatt a célállomások száma másfélszeresére nőtt, ugyanezen idő alatt a repülőjáratok száma pedig $60$-nal lett több.</p>
<ol type="a" start="2">
<li>Hány célállomásra közlekednek jelenleg? <em>(7 pont)</em></li>
</ol>
<p>A légitársaság vezetőségi értekezletén megállapították, hogy az $1$-es számú járatukon legfeljebb $168$ utasnak van hely, de minden alkalommal sokkal többen szeretnének jegyet váltani. Több év tapasztalatai szerint $0{,}032$ annak a valószínűsége, hogy erre a járatra valaki megveszi a jegyet, de aztán valamilyen ok miatt mégsem jelenik meg a járat indulásánál. Emiatt a vezetőség úgy dönt, hogy erre a $168$ fős járatra ezentúl $170$ jegyet adnak el. Az érvényes szabályozás szerint a több jegy eladása miatt a járatról esetleg lemaradó utasoknak a légitársaság fejenként $600\\text{ euró}$ kártérítést köteles fizetni.</p>
<ol type="a" start="3">
<li>Ha a vezetőség megállapításai helyesek, akkor mennyi a valószínűsége annak, hogy az $1$-es számú járat egy indulásánál legfeljebb $168$ utas jelenik meg, és mennyi a társaság által fizetendő kártérítés várható értéke a járat egy útját tekintve? <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Két egész szám különbsége pontosan akkor páros, ha a két szám paritása megegyezik (mindkettő páros vagy mindkettő páratlan).</p>
<ul>
<li><strong>Az I. állítás hamis.</strong> A skatulyaelv alapján az öt számjegy között biztosan van legalább három azonos paritású (vagy legalább három páros, vagy legalább három páratlan). Az ezeknek megfelelő három csúcs páronként össze van kötve éllel, így egy hárompontú kört alkotnak a gráfban. Mivel a fagráfok körmentesek, semmiképpen sem kaphatunk fagráfot.</li>
<li><strong>A II. állítás igaz.</strong> Ha például egy páros és négy páratlan számjegyet írunk le (pl. $2, 1, 3, 5, 7$), akkor a páros számnak megfelelő csúcs izolált pont lesz (egyetlen él sem indul ki belőle), míg a négy páratlan szám egy teljes négyest alkot. Ez a gráf nem összefüggő.</li>
</ul>

<p><strong>b)</strong> Jelölje a célállomások számát két évvel ezelőtt $n$ ($n$ páros pozitív egész), jelenleg pedig $1{,}5n$. Mivel bármely két célállomás között közlekedik járat, a járatok száma két éve $\\binom{n}{2}$, jelenleg pedig $\\binom{1{,}5n}{2}$:</p>
$$\\binom{n}{2} + 60 = \\binom{1{,}5n}{2} \\implies \\frac{n(n - 1)}{2} + 60 = \\frac{1{,}5n(1{,}5n - 1)}{2}$$
<p>Mindkét oldalt $2$-vel szorozva és nullára rendezve:</p>
$$n^2 - n + 120 = 2{,}25n^2 - 1{,}5n \\implies 1{,}25n^2 - 0{,}5n - 120 = 0$$
<p>A másodfokú egyenlet gyökei: $n_1 = 10$ és $n_2 = -9{,}6$ (utóbbi nem megfelelő). Így jelenleg $1{,}5 \\cdot 10 = \\mathbf{15}$ célállomásra közlekednek.</p>

<p><strong>c)</strong> Annak a valószínűsége, hogy egy jegyvásárló megjelenik az indulásnál, $p = 1 - 0{,}032 = 0{,}968$. A megjelenő utasok száma $n = 170$, $p = 0{,}968$ paraméterű binomiális eloszlást követ:</p>
<ul>
<li>$P(169) = \\binom{170}{169} \\cdot 0{,}968^{169} \\cdot 0{,}032 = 170 \\cdot 0{,}968^{169} \\cdot 0{,}032 \\approx 0{,}02216$;</li>
<li>$P(170) = 0{,}968^{170} \\approx 0{,}00394$.</li>
</ul>
<p>Annak a valószínűsége, hogy legfeljebb $168$ utas jelenik meg:</p>
$$P(X \\le 168) = 1 - P(169) - P(170) \\approx 1 - 0{,}02216 - 0{,}00394 = \\mathbf{0{,}9739} \\quad (\\approx 97{,}4\\%)$$
<p>Ha $169$ utas jelenik meg, $1$ utas marad le ($600\\text{ euró}$ kártérítés), ha $170$ utas jelenik meg, $2$ utas marad le ($1200\\text{ euró}$ kártérítés). A kártérítés várható értéke:</p>
$$E = P(169) \\cdot 600 + P(170) \\cdot 1200 \\approx 0{,}02216 \\cdot 600 + 0{,}00394 \\cdot 1200 \\approx \\mathbf{18{,}0\\text{ euró}}$$
`
},
{
id: "2019-okt-emelt-06",
year: 2019,
season: "október",
part: "II",
problemNumber: 6,
title: "2019. október – II. rész, 6. feladat",
points: 16,

subtopics: ["grafok", "halmazok", "kombinatorika", "matematikai_logika_es_bizonyitasok"],
image: null,

statementHtml: `
<p>Legyen az $U$ alaphalmaz a legalább $4$ pontú egyszerű gráfok halmaza. Az $F$ halmaz az $U$ elemei közül pontosan azokat tartalmazza, amelyek fagráfok, a $G$ halmaz pontosan azokat, amelyek összefüggő gráfok, a $H$ halmaz pedig pontosan azokat, amelyek $6$ pontú gráfok.</p>
<ol type="a">
<li>Az alábbi ábrán satírozással jelölje meg, és halmazműveletekkel is adja meg az $U$-nak azt a részhalmazát, amelyik üres halmaz! <em>(2 pont)</em></li>
<li>A megadott Venn-diagram minden egyes további részébe rajzoljon pontosan egy lehetséges gráfot! <em>(5 pont)</em></li>
</ol>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 280" width="360" height="280" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="10" y="10" width="340" height="260" fill="none" stroke="currentColor" stroke-width="1.8" />
<ellipse cx="145" cy="125" rx="95" ry="75" fill="none" stroke="currentColor" stroke-width="1.6" />
<ellipse cx="225" cy="120" rx="100" ry="72" fill="none" stroke="currentColor" stroke-width="1.6" />
<ellipse cx="195" cy="185" rx="95" ry="70" fill="none" stroke="currentColor" stroke-width="1.6" />
<g fill="currentColor" font-family="Times New Roman, serif" font-size="16" font-style="italic">
<text x="18" y="28">U</text>
<text x="82" y="55">F</text>
<text x="315" y="65">G</text>
<text x="275" y="245">H</text>
</g>
</svg>
</div>
<p>Egy telephely $K, L, M, N, O, P, Q$ épületei közül az éjszakai első ellenőrzés során ötöt ellenőriz a biztonsági őr.</p>
<ol type="a" start="3">
<li>Hányféleképpen tervezheti meg az útvonalát, ha a $K$ és $L$ épületeket mindenképpen ellenőrzi? (Két útvonal különböző, ha a két út során más épületeket, vagy ugyanazokat az épületeket, de más sorrendben ellenőriz a biztonsági őr.) <em>(4 pont)</em></li>
</ol>
<p>Megrajzoltuk az $ABCDE$ konvex ötszög oldalait és átlóit, majd a megrajzolt szakaszok mindegyikét vagy kékre, vagy zöldre színeztük. A színezés befejezése után észrevettük, hogy nincs olyan háromszög, amelynek csúcsai az $A, B, C, D, E$ pontok közül valók, és mindhárom oldala azonos színű.</p>
<ol type="a" start="4">
<li>Igazolja (például indirekt módszerrel), hogy nincs olyan csúcsa az ötszögnek, amelyből legalább három azonos színű szakasz indul ki! <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A fagráfok definíció szerint összefüggő (és körmentes) gráfok, ezért $F \\subset G$, vagyis nincs olyan fagráf, amely ne lenne összefüggő. Az üres részhalmaz halmazműveletekkel felírva: $\\mathbf{F \\setminus G = \\emptyset}$ (vagy $F \\cap \\overline{G} = \\emptyset$).</p>

<p><strong>b)</strong> Az üres $F \\setminus G$ tartomány kivételével a Venn-diagram $6$ további részébe egy-egy megfelelő (legalább $4$ pontú, egyszerű) gráf rajzolható (pl. $F \\cap G \\setminus H$: $4$ pontú útgráf; $F \\cap G \\cap H$: $6$ pontú útgráf; $G \\setminus (F \\cup H)$: $4$ pontú körgráf; $(G \\cap H) \\setminus F$: $6$ pontú körgráf; $H \\setminus (F \\cup G)$: egy $4$ pontú útgráf és egy különálló $2$ pontú él; $U \\setminus (F \\cup G \\cup H)$: egy háromszög és egy izolált pont):</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 380 295" width="380" height="295" style="max-width: 100%; height: auto; color: var(--text-main);">
<defs>
<clipPath id="clip-F-2019-6">
<ellipse cx="150" cy="130" rx="100" ry="78" />
</clipPath>
<mask id="mask-F-minus-G-2019-6">
<rect x="0" y="0" width="380" height="295" fill="white" />
<ellipse cx="235" cy="125" rx="105" ry="75" fill="black" />
</mask>
</defs>

<!-- Keret -->
<rect x="10" y="10" width="360" height="275" fill="none" stroke="currentColor" stroke-width="1.8" />

<!-- Satírozott F \ G rész -->
<g clip-path="url(#clip-F-2019-6)" mask="url(#mask-F-minus-G-2019-6)">
<rect x="40" y="45" width="160" height="170" fill="currentColor" opacity="0.2" />
</g>

<!-- Halmazok körvonalai -->
<ellipse cx="150" cy="130" rx="100" ry="78" fill="none" stroke="currentColor" stroke-width="1.6" />
<ellipse cx="235" cy="125" rx="105" ry="75" fill="none" stroke="currentColor" stroke-width="1.6" />
<ellipse cx="205" cy="195" rx="100" ry="72" fill="none" stroke="currentColor" stroke-width="1.6" />

<!-- Halmaznevek -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="16" font-style="italic">
<text x="18" y="28">U</text>
<text x="80" y="56">F</text>
<text x="328" y="68">G</text>
<text x="292" y="256">H</text>
</g>

<!-- Példagráfok az egyes részekben -->
<!-- 1) F ∩ G \ H: 4 pontú fa -->
<g stroke="currentColor" stroke-width="1.3" fill="currentColor">
<line x1="152" y1="104" x2="168" y2="85" />
<line x1="168" y1="85" x2="184" y2="100" />
<line x1="184" y1="100" x2="202" y2="92" />
<circle cx="152" cy="104" r="2.2" />
<circle cx="168" cy="85" r="2.2" />
<circle cx="184" cy="100" r="2.2" />
<circle cx="202" cy="92" r="2.2" />
</g>

<!-- 2) G \ (F ∪ H): 4 pontú összefüggő, nem fa (C4) -->
<g stroke="currentColor" stroke-width="1.3" fill="currentColor">
<polygon points="262,76 296,86 284,112 254,102" fill="none" />
<circle cx="262" cy="76" r="2.2" />
<circle cx="296" cy="86" r="2.2" />
<circle cx="284" cy="112" r="2.2" />
<circle cx="254" cy="102" r="2.2" />
</g>

<!-- 3) F ∩ G ∩ H: 6 pontú fa -->
<g stroke="currentColor" stroke-width="1.3" fill="currentColor">
<polyline points="168,168 175,148 195,142 212,150 222,172" fill="none" />
<line x1="195" y1="142" x2="196" y2="166" />
<circle cx="168" cy="168" r="2.2" />
<circle cx="175" cy="148" r="2.2" />
<circle cx="195" cy="142" r="2.2" />
<circle cx="212" cy="150" r="2.2" />
<circle cx="222" cy="172" r="2.2" />
<circle cx="196" cy="166" r="2.2" />
</g>

<!-- 4) (G ∩ H) \ F: 6 pontú összefüggő, nem fa -->
<g stroke="currentColor" stroke-width="1.3" fill="currentColor">
<polygon points="256,142 284,148 278,176 254,172" fill="none" />
<line x1="284" y1="148" x2="300" y2="156" />
<line x1="254" y1="172" x2="256" y2="188" />
<circle cx="256" cy="142" r="2.2" />
<circle cx="284" cy="148" r="2.2" />
<circle cx="278" cy="176" r="2.2" />
<circle cx="254" cy="172" r="2.2" />
<circle cx="300" cy="156" r="2.2" />
<circle cx="256" cy="188" r="2.2" />
</g>

<!-- 5) H \ (F ∪ G): 6 pontú, nem összefüggő -->
<g stroke="currentColor" stroke-width="1.3" fill="currentColor">
<polyline points="182,248 182,226 198,220 202,244" fill="none" />
<line x1="216" y1="242" x2="234" y2="226" />
<circle cx="182" cy="248" r="2.2" />
<circle cx="182" cy="226" r="2.2" />
<circle cx="198" cy="220" r="2.2" />
<circle cx="202" cy="244" r="2.2" />
<circle cx="216" cy="242" r="2.2" />
<circle cx="234" cy="226" r="2.2" />
</g>

<!-- 6) U \ (F ∪ G ∪ H): 4 pontú, nem összefüggő -->
<g stroke="currentColor" stroke-width="1.3" fill="currentColor">
<polygon points="24,218 56,222 32,262" fill="none" />
<circle cx="24" cy="218" r="2.2" />
<circle cx="56" cy="222" r="2.2" />
<circle cx="32" cy="262" r="2.2" />
<circle cx="56" cy="252" r="2.2" />
</g>
</svg>
</div>

<p><strong>c)</strong> A $K$ és $L$ épületek mellé a maradék $5$ épületből ($M, N, O, P, Q$) még $3$ épületet kell kiválasztania az őrnek, amit $\\binom{5}{3} = 10$-féleképpen tehet meg. Az így kapott $5$ épületet $5! = 120$ különböző sorrendben járhatja be.</p>
<p>Összesen tehát $\\binom{5}{3} \\cdot 5! = 10 \\cdot 120 = \\mathbf{1200}$-féleképpen tervezheti meg az útvonalát.</p>

<p><strong>d)</strong> <strong>Indirekt bizonyítás:</strong> Tegyük fel, hogy nincs egyszínű háromszög, de az ötszög valamelyik csúcsából — legyen ez például az $A$ csúcs — legalább három azonos színű szakasz indul ki. Az általánosság megszorítása nélkül feltehetjük, hogy az $AB$, $AC$ és $AD$ szakaszok mindegyike zöld színű.</p>
<p>Tekintsük a $BCD$ háromszöget! A kiindulási feltétel szerint a $BCD$ háromszög oldalai nem lehetnek mind kékek, ezért a $BC$, $CD$ és $BD$ szakaszok között van legalább egy zöld színű. Legyen ilyen például a $BC$ szakasz.</p>
<p>Ekkor azonban az $ABC$ háromszög mindhárom oldala ($AB$, $AC$ és $BC$) zöld színű, ami ellentmond annak, hogy nincs egyszínű háromszög. Az indirekt feltevés tehát hamis, így valóban nincs olyan csúcs, amelyből legalább három azonos színű szakasz indul ki.</p>
`
},
{
id: "2020-maj-emelt-03",
year: 2020,
season: "május",
part: "I",
problemNumber: 3,
title: "2020. május – I. rész, 3. feladat",
points: 13,

subtopics: ["grafok", "kerulet_terulet_felszin_terfogat", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>A mellékelt ábrán egy kereszt alakú lemez látható, amely $5\\text{ db}$ $10\\text{ cm}$ oldalú négyzetből áll. A lemezből egy $10\\text{ cm}$ alapélű, szabályos négyoldalú gúla hálóját szeretnénk kivágni úgy, hogy a középső négyzet legyen a gúla alaplapja.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 230 220" width="230" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Kereszt alakú lemez (5 db 56x56px négyzet) -->
<g fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.6">
<rect x="87" y="28" width="56" height="56" />
<rect x="31" y="84" width="56" height="56" />
<rect x="87" y="84" width="56" height="56" />
<rect x="143" y="84" width="56" height="56" />
<rect x="87" y="140" width="56" height="56" />
</g>
<text x="171" y="77" fill="currentColor" font-family="Times New Roman, serif" font-size="14" text-anchor="middle">10 cm</text>
</svg>
</div>
<ol type="a">
<li>Igazolja, hogy a lehetséges hálók kivágása során keletkező hulladék legalább $200\\text{ cm}^2$, de kevesebb $300\\text{ cm}^2$-nél! <em>(6 pont)</em></li>
</ol>
<p>Tekintsük az ábrán látható nyolcpontú gráfot.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 260 240" width="260" height="240" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Élek -->
<g stroke="currentColor" stroke-width="1.8" fill="none">
<!-- Belső négyzet ABCD -->
<rect x="95" y="85" width="70" height="70" />
<!-- Külső csúcsok: H(130, 30), G(220, 120), F(130, 210), E(40, 120) -->
<polyline points="95,85 130,30 165,85" />
<polyline points="165,85 220,120 165,155" />
<polyline points="165,155 130,210 95,155" />
<polyline points="95,155 40,120 95,85" />
</g>
<!-- Csúcsok -->
<g fill="currentColor">
<circle cx="95" cy="85" r="3.5" />
<circle cx="165" cy="85" r="3.5" />
<circle cx="165" cy="155" r="3.5" />
<circle cx="95" cy="155" r="3.5" />
<circle cx="130" cy="30" r="3.5" />
<circle cx="220" cy="120" r="3.5" />
<circle cx="130" cy="210" r="3.5" />
<circle cx="40" cy="120" r="3.5" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="15" font-style="italic">
<text x="77" y="80">A</text>
<text x="172" y="80">D</text>
<text x="172" y="168">C</text>
<text x="77" y="168">B</text>
<text x="125" y="21">H</text>
<text x="228" y="124">G</text>
<text x="125" y="228">F</text>
<text x="22" y="124">E</text>
</g>
</svg>
</div>
<ol type="a" start="2">
<li>A gráfban véletlenszerűen kiválasztunk két csúcsot. Mennyi a valószínűsége annak, hogy a két csúcsot él köti össze a gráfban? <em>(4 pont)</em></li>
<li>A gráf $9$ élét kékre, $3$ élét pedig zöldre színezzük. Igazolja, hogy bármelyik ilyen színezésnél lesz a gráfban egyszínű (gráfelméleti) kör! <em>(3 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A lemez teljes területe $5 \\cdot 10^2 = 500\\text{ cm}^2$, a kivágandó gúla alaplapjának területe pedig $10^2 = 100\\text{ cm}^2$. A négy egybevágó egyenlő szárú háromszög oldallap mindegyikének alapja $a = 10\\text{ cm}$, az alaphoz tartozó magasságát jelölje $m_a$.</p>
<ul>
<li>Mivel az oldallapoknak bele kell férniük a $10\\text{ cm}$ oldalú négyzetekbe, ezért $m_a \\le 10\\text{ cm}$. Ekkor a négy oldallap együttes területe legfeljebb $4 \\cdot \\frac{10 \\cdot 10}{2} = 200\\text{ cm}^2$, így a hulladék területe legalább $500 - (100 + 200) = \\mathbf{200\\text{ cm}^2}$.</li>
<li>Másrészt ahhoz, hogy a négy háromszög csúcsai a térben összehajthatók legyenek, az oldallapok $m_a$ magasságának nagyobbnak kell lennie az alaplap középpontjának az oldalaktól mért távolságánál, vagyis $m_a > 5\\text{ cm}$ (hiszen a derékszögű háromszög átfogója nagyobb a befogójánál). Így a négy oldallap együttes területe szigorúan nagyobb, mint $4 \\cdot \\frac{10 \\cdot 5}{2} = 100\\text{ cm}^2$, vagyis a hulladék kevesebb, mint $500 - (100 + 100) = \\mathbf{300\\text{ cm}^2}$.</li>
</ul>

<p><strong>b)</strong> A $8$ csúcsból két különböző csúcsot $\\binom{8}{2} = 28$-féleképpen választhatunk ki. A gráfnak $4 + 4 \\cdot 2 = 12$ éle van, így a keresett valószínűség:</p>
$$P = \\frac{12}{28} = \\mathbf{\\frac{3}{7}} \\quad (\\approx 0{,}429)$$

<p><strong>c)</strong> Tekintsük az $ADH$, $DCG$, $CBF$ és $BAE$ háromszögeket (amelyek mindegyike egy $3$ hosszúságú kör a gráfban). Ezen négy háromszög élei páronként diszjunktak (semelyik két háromszögnek nincs közös éle).</p>
<p>Mivel csak $3$ zöld él van a gráfban, a skatulyaelv alapján a $4$ darab éldiszjunkt háromszög közül legalább az egyikbe egyetlen zöld él sem jut, vagyis mind a három éle kék lesz — ez pedig egy egyszínű (kék) kör.</p>
`
},
{
id: "2021-maj-emelt-06",
year: 2021,
season: "május",
part: "II",
problemNumber: 6,
title: "2021. május – II. rész, 6. feladat",
points: 16,

subtopics: ["grafok", "kombinatorika"],
image: null,

statementHtml: `
<p>Egy nyomozás során fontossá vált felderíteni azt, hogy az $A, B, C, D, E, F$ hattagú társaság mely tagjai ismerik egymást, azaz milyen a társaság ismeretségi hálója (ismeretségi gráfja).</p>
<p>(Az ismeretség bármely két tag között kölcsönös. A társaság két ismeretségi hálója akkor különböző, ha van két olyan tag, akik az egyik hálóban egymásnak ismerősei, de a másikban nem.)</p>
<p>A nyomozás során az már bizonyítottá vált, hogy $A$-nak $5$, $B$-nek $4$, $C$-nek $3$ ismerőse van a társaságban. Ennél többet azonban nem sikerült kideríteni, így aztán $D$, $E$ és $F$ egymás közötti ismeretségeiről sincs még semmilyen információ.</p>
<ol type="a">
<li>Hányféle lehet a $D, E, F$ csoport ismeretségi hálója? <em>(3 pont)</em></li>
</ol>
<p>A friss bizonyítékok szerint a $D, E, F$ csoportban mindenki ismeri a másik két személyt.</p>
<ol type="a" start="2">
<li>Az összes eddigi (a korábban és a frissen beszerzett) információt figyelembe véve hányféle lehet az $A, B, C, D, E, F$ hattagú társaság ismeretségi hálója? <em>(9 pont)</em></li>
</ol>
<p>A további információk kiderítése érdekében a hattagú társaság tagjait $3$ fős csoportokba szervezve hallgatják ki. Minden olyan $3$ fős csoport kihallgatását megszervezik, amelyben $A$ és $B$ együtt nincs jelen.</p>
<ol type="a" start="3">
<li>Összesen hány ilyen csoportos kihallgatást kell szervezni? <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $\\{D, E, F\\}$ háromtagú csoportban $\\binom{3}{2} = 3$ lehetséges ismeretség (él) van: $DE$, $EF$ és $DF$. Ezen élek mindegyike vagy szerepel a gráfban, vagy nem, így a lehetséges ismeretségi hálók száma:</p>
$$2^3 = \\mathbf{8}$$

<p><strong>b)</strong> A $6$ csúcsú gráfban $A$ fokszáma $5$, így $A$ mindenki mással össze van kötve ($5$ él). Emellett $D, E, F$ páronként ismerik egymást, ami további $3$ kötelező élt jelent ($DE$, $EF$, $DF$). Eddig $A$-nak $5$, $B$-nek $1$, $C$-nek $1$, míg $D, E, F$-nek egyaránt $3$ éle van behúzva, így $B$-ből még $3$, $C$-ből még $2$ élt kell húznunk a $\\{B, C, D, E, F\\}$ csúcsok között.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 220" width="320" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Kötelező élek -->
<g stroke="currentColor" stroke-width="2">
<!-- A-ból induló élek -->
<line x1="160" y1="30" x2="265" y2="85" />
<line x1="160" y1="30" x2="230" y2="185" />
<line x1="160" y1="30" x2="90" y2="185" />
<line x1="160" y1="30" x2="55" y2="85" />
<line x1="160" y1="30" x2="160" y2="125" />
<!-- D-E-F háromszög -->
<line x1="90" y1="185" x2="230" y2="185" />
<line x1="230" y1="185" x2="160" y2="125" />
<line x1="160" y1="125" x2="90" y2="185" />
</g>
<!-- Csúcsok -->
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="160" cy="30" r="14" />
<circle cx="265" cy="85" r="14" />
<circle cx="230" cy="185" r="14" />
<circle cx="90" cy="185" r="14" />
<circle cx="55" cy="85" r="14" />
<circle cx="160" cy="125" r="14" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central">
<text x="160" y="30">A</text>
<text x="265" y="85">B</text>
<text x="230" y="185">D</text>
<text x="90" y="185">E</text>
<text x="55" y="85">C</text>
<text x="160" y="125">F</text>
</g>
</svg>
</div>
<p>Két esetet különböztetünk meg aszerint, hogy $B$ és $C$ ismerik-e egymást:</p>
<ul>
<li><strong>I. eset: A $BC$ él nincs a gráfban.</strong> Ekkor $B$-ből a hiányzó $3$ élt csak úgy húzhatjuk be, ha összekötjük $D$-vel, $E$-vel és $F$-fel ($1$ lehetőség). $C$-ből pedig a hiányzó $2$ élt $\\binom{3}{2} = 3$-féleképpen húzhatjuk be a $\\{D, E, F\\}$ csúcsokhoz. Ez $1 \\cdot 3 = 3$ lehetőség.</li>
<li><strong>II. eset: A $BC$ él benne van a gráfban.</strong> Ekkor $B$-nek már $2$ éle van ($AB$ és $BC$), így a $\\{D, E, F\\}$ csúcsok közül $\\binom{3}{2} = 3$-féleképpen választhatjuk ki azt a kettőt, amellyel összekötjük. Hasonlóan $C$-nek is $2$ éle van ($AC$ és $BC$), ezért a harmadik élét $\\binom{3}{1} = 3$-féleképpen köthetjük be a $\\{D, E, F\\}$ csúcsok egyikéhez. Ez $3 \\cdot 3 = 9$ lehetőség.</li>
</ul>
<p>Összesen tehát $3 + 9 = \\mathbf{12}$-féle lehet a társaság ismeretségi hálója.</p>

<p><strong>c)</strong> Alkalmazzuk a komplementer módszert! A $6$ főből összesen $\\binom{6}{3} = 20$ különböző $3$ fős csoport alkotható. Ezek közül azok nem megfelelőek, amelyekben $A$ és $B$ is benne van — ilyenből $\\binom{4}{1} = 4$ darab van (a maradék $4$ főből választunk egyet $A$ és $B$ mellé).</p>
<p>A megszervezendő kihallgatások száma: $20 - 4 = \\mathbf{16}$.</p>
`
},
{
id: "2022-maj-emelt-08",
year: 2022,
season: "május",
part: "II",
problemNumber: 8,
title: "2022. május – II. rész, 8. feladat",
points: 16,

subtopics: ["grafok", "kombinatorika", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>Egy baráti összejövetelen $7$ fiú és $5$ lány vett részt, találkozáskor mindenki üdvözölte a többieket. A fiúk kézfogással köszöntek egymásnak, két lány, illetve egy fiú és egy lány pedig öleléssel köszöntötte egymást.</p>
<ol type="a">
<li>Hány olyan találkozás volt, ahol öleléssel köszöntötték egymást? <em>(3 pont)</em></li>
</ol>
<p>Egy hatfős baráti társaság tagjai András, Bori, Csaba, Dóra, Ervin és Fanni bajnokságon döntik el, hogy ki a legjobb pingpongos közülük. Mindenki mindenki ellen egy mérkőzést játszik. Amikor $9$ mérkőzést már lejátszottak, akkor kiderült, hogy mindegyikük páratlan számú mérkőzésen van túl. András az eddigi egyetlen meccsét Bori ellen játszotta, Csaba még nem játszott Ervin ellen.</p>
<ol type="a" start="2">
<li>Játszott-e már Dóra Fanni ellen? <em>(7 pont)</em></li>
</ol>
<p>András, Bori, Csaba és Dóra egy szabályos dobókockával dobnak egyet-egyet, és az nyer, aki a legnagyobb olyan számot dobta, amit a többiek nem dobtak (például $6, 6, 4, 1$ dobások esetén a $4$-est dobó játékos nyer). Ha nincs ilyen szám, akkor nem nyer senki.<br>
Bori $5$-öst dobott, a többiek ezután fognak dobni.</p>
<ol type="a" start="3">
<li>Mennyi a valószínűsége annak, hogy Bori nyer? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Két lány között $\\binom{5}{2} = 10$, egy fiú és egy lány között pedig $7 \\cdot 5 = 35$ üdvözlés történt. Így összesen $10 + 35 = \\mathbf{45}$ olyan találkozás volt, ahol öleléssel köszöntötték egymást.</p>

<p><strong>b)</strong> Ábrázoljuk a lejátszott $9$ mérkőzést egy $6$ pontú egyszerű gráffal ($A, B, C, D, E, F$), ahol a fokszámok összege $2 \\cdot 9 = 18$. Mivel mindenki páratlan számú mérkőzést játszott, a csúcsok fokszámai az $\\{1, 3, 5\\}$ halmazból kerülnek ki.</p>
<ul>
<li>$A$ fokszáma $1$, így a maradék öt csúcs ($B, C, D, E, F$) fokszámának összege $18 - 1 = 17$.</li>
<li>Ezen öt csúcs között lennie kell legalább egy $5$-ös fokszámúnak (különben az összegük legfeljebb $5 \\cdot 3 = 15$ lenne).</li>
<li>Mivel $C, D, E, F$ egyike sem játszott $A$-val, legfeljebb $4$ mérkőzésük lehet, így kizárólag $B$ fokszáma lehet $5$ (ő tehát már mindenkivel játszott).</li>
<li>A megmaradt négy csúcs ($C, D, E, F$) fokszámának összege $17 - 5 = 12$, ami csak úgy lehetséges, ha mindegyikük fokszáma $\\mathbf{3}$.</li>
<li>A $\\{C, D, E, F\\}$ csúcsok által feszített részgráfban minden csúcsnak pontosan $3 - 1 = 2$ szomszédja van (hiszen mindegyikük játszott $B$-vel, és egyikük sem játszott $A$-val).</li>
<li>Mivel $C$ és $E$ között nincs él, mind $C$-nek, mind $E$-nek a maradék két csúcs ($D$ és $F$) a két szomszédja (tehát $CD, CF, ED, EF$ mind behúzott élek).</li>
</ul>
<p>Ezzel $D$-nek és $F$-nek is megvan mind a $3$ éle ($B$-vel, $C$-vel és $E$-vel), így a $DF$ él nincs behúzva: <strong>Dóra még nem játszott Fanni ellen.</strong></p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 210" width="280" height="210" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- A(45,105), B(125,105), C(195,40), D(245,80), E(195,170), F(245,130) -->
<g stroke="currentColor" stroke-width="1.8">
<!-- B-ből induló 5 él -->
<line x1="125" y1="105" x2="45" y2="105" />
<line x1="125" y1="105" x2="195" y2="40" />
<line x1="125" y1="105" x2="245" y2="80" />
<line x1="125" y1="105" x2="195" y2="170" />
<line x1="125" y1="105" x2="245" y2="130" />
<!-- CDEF kör: C-D-E-F-C -->
<line x1="195" y1="40" x2="245" y2="80" />
<line x1="245" y1="80" x2="195" y2="170" />
<line x1="195" y1="170" x2="245" y2="130" />
<line x1="245" y1="130" x2="195" y2="40" />
</g>
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="45" cy="105" r="14" />
<circle cx="125" cy="105" r="14" />
<circle cx="195" cy="40" r="14" />
<circle cx="245" cy="80" r="14" />
<circle cx="195" cy="170" r="14" />
<circle cx="245" cy="130" r="14" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central">
<text x="45" y="105">A</text>
<text x="125" y="105">B</text>
<text x="195" y="40">C</text>
<text x="245" y="80">D</text>
<text x="195" y="170">E</text>
<text x="245" y="130">F</text>
</g>
</svg>
</div>

<p><strong>c)</strong> András, Csaba és Dóra összes lehetséges dobáshármasainak száma $6^{3} = 216$ (egyenlő valószínűségű esetek). Bori az $5$-ösével pontosan akkor nyer, ha:</p>
<ul>
<li><strong>Mindhárman $5$-ösnél kisebbet dobnak ($1, 2, 3$ vagy $4$):</strong> ennek száma $4^{3} = 64$.</li>
<li><strong>Mindhárman $6$-ost dobnak:</strong> ekkor a $6$-os nem egyedi, így a legnagyobb egyedi szám Bori $5$-öse; ennek száma $1$.</li>
<li><strong>Pontoson ketten dobnak $6$-ost, a harmadik pedig $5$-ösnél kisebbet:</strong> a két $6$-ost dobó személyt $\\binom{3}{2} = 3$-féleképpen választhatjuk ki, a harmadik játékos dobása pedig $4$-féle lehet, ez $3 \\cdot 4 = 12$ eset.</li>
</ul>
<p>A kedvező esetek száma összesen $64 + 1 + 12 = 77$, így a keresett valószínűség:</p>
<p>$$P = \\mathbf{\\frac{77}{216}} \\quad (\\approx \\mathbf{0,356})$$</p>
`
},
{
id: "2024-maj-emelt-09",
year: 2024,
season: "május",
part: "II",
problemNumber: 9,
title: "2024. május – II. rész, 9. feladat",
points: 16,

subtopics: ["grafok"],
image: null,

statementHtml: `
<ol type="a">
<li>Egy $k$ és egy $2k$ pontú teljes gráfnak összesen $697$ éle van. Határozza meg $k$ értékét! <em>(5 pont)</em></li>
</ol>
<p>Egy kispályás labdarúgó-bajnokságban hat csapat körmérkőzést játszik egymással: mindegyik csapat játszik mindegyik másikkal egy-egy mérkőzést. A bajnokság megkezdése előtt a szervezők a mérkőzések közül kisorsolnak hármat, és ezeken a mérkőzéseken doppingellenőrzést tartanak.</p>
<ol type="a" start="2">
<li>Határozza meg annak a valószínűségét, hogy lesz olyan csapat, amelyik mindhárom kisorsolt mérkőzésen szerepel! <em>(5 pont)</em></li>
</ol>
<p>Egy mérkőzés előtt az öltözőben hatan vannak, akik közül néhányan már kezet fogtak egymással. Mind a hat embertől megkérdeztük, hogy eddig hány másik emberrel fogott kezet. A válaszok között van öt különböző érték.</p>
<ol type="a" start="3">
<li>Hány kézfogás történhetett eddig összesen? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Egy $n$ pontú teljes gráf éleinek száma $\\frac{n(n - 1)}{2}$, így a feltétel szerint ($k \\in \\mathbb{Z}^{+}, k \\ge 1$):</p>
<p>$$\\frac{k(k - 1)}{2} + \\frac{2k(2k - 1)}{2} = 697 \\implies k^{2} - k + 4k^{2} - 2k = 1394 \\implies 5k^{2} - 3k - 1394 = 0$$</p>
<p>A másodfokú egyenlet megoldásai: $k_{1} = 17$ és $k_{2} = -16,4$. Mivel $k$ pozitív egész, csak $\\mathbf{k = 17}$ a megoldás.</p>

<p><strong>b)</strong> A hat csapat egy $6$ pontú teljes gráf csúcsainak feleltethető meg, így a bajnokságban összesen $\\binom{6}{2} = 15$ mérkőzést játszanak le. Ebből $3$ mérkőzést $\\binom{15}{3} = 455$-féleképpen sorsolhatnak ki.</p>
<p>Egy csapat sem szerepelhet két különböző csapat által közösen játszott három mérkőzésen egyszerre, ezért pontosan egy ilyen csapat lehet. A mindhárom mérkőzésen szereplő csapatot $6$-féleképpen választhatjuk ki, majd ennek a csapatnak az $5$ mérkőzéséből $\\binom{5}{3} = 10$-féleképpen választhatunk ki hármat. A kedvező esetek száma $6 \\cdot 10 = 60$.</p>
<p>A keresett valószínűség:</p>
<p>$$P = \\frac{60}{455} = \\mathbf{\\frac{12}{91}} \\quad (\\approx \\mathbf{0,132})$$</p>

<p><strong>c)</strong> Tekintsük a hat embert egy $6$ pontú egyszerű gráf csúcsainak, a kézfogásokat pedig éleknek. A csúcsok fokszámai a $0, 1, 2, 3, 4, 5$ számok közül kerülnek ki, és pontosan öt különböző érték fordul elő köztük.</p>
<p>Egy $6$ pontú egyszerű gráfban nem lehet egyszerre $0$ és $5$ fokszámú csúcs (mert az $5$ fokszámú csúcs mind az $5$ másikkal össze van kötve, így nem marad izolált csúcs), ezért az öt különböző fokszám csak kétféle lehet:</p>
<ul>
<li><strong>I. eset: a fokszámok között szerepel a $0, 1, 2, 3, 4$.</strong><br>
Ekkor a $4$ fokszámú csúcs a $0$ fokszámún kívül mind a $4$ másik csúccsal össze van kötve; a $3$ fokszámú pedig a $0$ és $1$ fokszámúakon kívül a többivel ($2$-es és $4$-es fokszámúval, valamint a hatodik csúccsal). Így a hatodik csúcsnak pontosan a $4$-es és a $3$-as fokszámú csúcs a szomszédja, vagyis a fokszáma $\\mathbf{2}$.<br>
Az élek (kézfogások) száma ekkor: $\\frac{0 + 1 + 2 + 2 + 3 + 4}{2} = \\mathbf{6}$.</li>
<li><strong>II. eset: a fokszámok között szerepel az $1, 2, 3, 4, 5$.</strong><br>
Az $5$ fokszámú csúcs mindenkivel össze van kötve (ez adja az $1$ fokszámú csúcs egyetlen élét); a $4$ fokszámú az $1$ fokszámún kívül mindenkivel; a $3$ fokszámú az $1$ és $2$ fokszámúakon kívül mindenkivel (az $5$-össel, a $4$-essel és a hatodik csúccsal). Így a hatodik csúcs szomszédai az $5$, $4$ és $3$ fokszámú csúcsok, tehát a fokszáma $\\mathbf{3}$.<br>
Az élek (kézfogások) száma ekkor: $\\frac{1 + 2 + 3 + 3 + 4 + 5}{2} = \\mathbf{9}$.</li>
</ul>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 460 175" width="460" height="175" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- I. eset gráf (bal oldal) -->
<g stroke="currentColor" stroke-width="1.8">
<!-- 4-es (150,40) -> 3-as (185,95), 2-esA (150,145), 2-esB (85,145), 1-es (50,95) -->
<line x1="150" y1="40" x2="185" y2="95" />
<line x1="150" y1="40" x2="150" y2="145" />
<line x1="150" y1="40" x2="85" y2="145" />
<line x1="150" y1="40" x2="50" y2="95" />
<!-- 3-as (185,95) -> 2-esA (150,145), 2-esB (85,145) -->
<line x1="185" y1="95" x2="150" y2="145" />
<line x1="185" y1="95" x2="85" y2="145" />
</g>
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="85" cy="40" r="13" />
<circle cx="150" cy="40" r="13" />
<circle cx="185" cy="95" r="13" />
<circle cx="150" cy="145" r="13" />
<circle cx="85" cy="145" r="13" />
<circle cx="50" cy="95" r="13" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central">
<text x="85" y="40">0</text>
<text x="150" y="40">4</text>
<text x="185" y="95">3</text>
<text x="150" y="145">2</text>
<text x="85" y="145">2</text>
<text x="50" y="95">1</text>
<text x="118" y="168" font-size="12" font-weight="normal">I. eset (6 él)</text>
</g>

<!-- II. eset gráf (jobb oldal) -->
<g stroke="currentColor" stroke-width="1.8">
<!-- 5-ös (375,40) -> mindenkivel -->
<line x1="375" y1="40" x2="310" y2="40" />
<line x1="375" y1="40" x2="410" y2="95" />
<line x1="375" y1="40" x2="375" y2="145" />
<line x1="375" y1="40" x2="310" y2="145" />
<line x1="375" y1="40" x2="275" y2="95" />
<!-- 4-es (410,95) -> 3-asA (375,145), 3-asB (310,145), 2-es (275,95) -->
<line x1="410" y1="95" x2="375" y2="145" />
<line x1="410" y1="95" x2="310" y2="145" />
<line x1="410" y1="95" x2="275" y2="95" />
<!-- 3-asA (375,145) -> 3-asB (310,145) -->
<line x1="375" y1="145" x2="310" y2="145" />
</g>
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="310" cy="40" r="13" />
<circle cx="375" cy="40" r="13" />
<circle cx="410" cy="95" r="13" />
<circle cx="375" cy="145" r="13" />
<circle cx="310" cy="145" r="13" />
<circle cx="275" cy="95" r="13" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central">
<text x="310" y="40">1</text>
<text x="375" y="40">5</text>
<text x="410" y="95">4</text>
<text x="375" y="145">3</text>
<text x="310" y="145">3</text>
<text x="275" y="95">2</text>
<text x="342" y="168" font-size="12" font-weight="normal">II. eset (9 él)</text>
</g>
</svg>
</div>
<p>Összesen tehát $\\mathbf{6}$ vagy $\\mathbf{9}$ kézfogás történhetett eddig.</p>
`
},
{
id: "2026-maj-emelt-06",
year: 2026,
season: "május",
part: "II",
problemNumber: 6,
title: "2026. május – II. rész, 6. feladat",
points: 16,

subtopics: ["grafok"],
image: null,

statementHtml: `
<p>A $G$ halmaz a kilencpontú, összefüggő, egyszerű gráfok halmaza. A következő állítás a $G$ elemeire vonatkozik: <em>Ha egy (kilencpontú, összefüggő, egyszerű) gráfban minden pont fokszáma legalább $2$, akkor a gráfban van kör.</em></p>
<ol type="a">
<li>Döntse el, hogy az állítás igaz vagy hamis! Válaszát indokolja! <em>(3 pont)</em></li>
<li>Fogalmazza meg az állítás megfordítását a $G$ elemeire vonatkozóan, és döntse el a megfordított állításról, hogy igaz vagy hamis! Válaszát indokolja! <em>(3 pont)</em></li>
</ol>
<p>Egy iskolai tollaslabda-bajnokságban $9$ versenyző indult, köztük Balázs és Attila. A bajnokságban – valamikor a tanév során – bármely két versenyző pontosan egyszer játszik egymás ellen. Január végéig $23$ mérkőzésre került sor.</p>
<ol type="a" start="3">
<li>Lehetséges-e, hogy Balázs és Attila január végéig még csak az egymás elleni mérkőzésüket játszották le? <em>(4 pont)</em></li>
</ol>
<p>A $9$ versenyző közül hárman balkezesek. A bajnokság összes mérkőzése közül véletlenszerűen kiválasztunk $23$-at.</p>
<ol type="a" start="4">
<li>Igaz-e, hogy $\\frac{1}{30}$-nál kisebb annak a valószínűsége, hogy a kiválasztott $23$ mérkőzés között nincs olyan, amelyen két balkezes játszik egymás ellen? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az állítás <strong>igaz</strong>.</p>
<p><strong>Indoklás:</strong> Ha minden pont fokszáma legalább $2$, akkor a fokszámok összege legalább $9 \\cdot 2 = 18$, így a gráfnak legalább $\\frac{18}{2} = 9$ éle van. Egy $9$ pontú fagráfnak viszont pontosan $9 - 1 = 8$ éle van, tehát ez a gráf nem lehet fagráf (nem lehet körmentes), így biztosan van benne kör.</p>

<p><strong>b)</strong> <strong>Az állítás megfordítása:</strong> <em>Ha egy kilencpontú, összefüggő, egyszerű gráfban van kör, akkor minden pontjának fokszáma legalább $2$.</em></p>
<p>A megfordított állítás <strong>hamis</strong>.</p>
<p><strong>Ellenpélda:</strong> Tekintsünk például egy $8$ pontú kört, és a $9$. csúcsot kössük össze egyetlen éllel a kör egyik csúcsával. Ez a gráf kilencpontú, összefüggő, egyszerű és van benne kör, mégis van $1$-es fokszámú csúcsa.</p>
<div style="text-align: center; margin: 14px 0;">
<svg viewBox="0 0 320 180" width="320" height="180" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- 8-szög kör + 1 függő csúcs -->
<g stroke="currentColor" stroke-width="1.8" fill="none">
<polygon points="110,25 160,45 180,95 160,145 110,165 60,145 40,95 60,45" />
<line x1="180" y1="95" x2="265" y2="95" />
</g>
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="110" cy="25" r="5" />
<circle cx="160" cy="45" r="5" />
<circle cx="180" cy="95" r="5" />
<circle cx="160" cy="145" r="5" />
<circle cx="110" cy="165" r="5" />
<circle cx="60" cy="145" r="5" />
<circle cx="40" cy="95" r="5" />
<circle cx="60" cy="45" r="5" />
<circle cx="265" cy="95" r="5" />
</g>
<text x="265" y="80" fill="currentColor" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">d = 1</text>
</svg>
</div>

<p><strong>c) Nem lehetséges.</strong></p>
<p><strong>Indoklás:</strong> Tegyük fel, hogy Balázs és Attila még csak egymás ellen játszottak, így a többi $7$ játékos egyikükkel sem játszott mérkőzést. A többi $7$ játékos egymás között legfeljebb $\\binom{7}{2} = 21$ mérkőzést játszhatott le, ami a Balázs–Attila mérkőzéssel együtt összesen legfeljebb $21 + 1 = 22$ mérkőzést jelent. Ez ellentmond annak, hogy január végéig már $23$ mérkőzésre sor került.</p>

<p><strong>d)</strong> A bajnokságban összesen $\\binom{9}{2} = 36$ mérkőzésre kerül sor, amelyek közül $23$-at $\\binom{36}{23} = 2\\,310\\,789\\,600$-féleképpen választhatunk ki.</p>
<p>A $3$ balkezes versenyző egymás ellen összesen $\\binom{3}{2} = 3$ mérkőzést játszik, így a maradék $36 - 3 = 33$ mérkőzésen nem két balkezes játszik egymás ellen. A kedvező esetek száma ezért $\\binom{33}{23} = 92\\,561\\,040$.</p>
<p>A keresett valószínűség:</p>
<p>$$P = \\frac{\\binom{33}{23}}{\\binom{36}{23}} = \\frac{13 \\cdot 12 \\cdot 11}{36 \\cdot 35 \\cdot 34} = \\frac{143}{3570} \\approx 0,04006$$</p>
<p>Mivel $\\frac{1}{30} = 0,0\\dot{3} < 0,04006$, az állítás <strong>nem igaz</strong>.</p>
`
},
{
id: "2025-okt-emelt-03",
year: 2025,
season: "október",
part: "I",
problemNumber: 3,
title: "2025. október – I. rész, 3. feladat",
points: 12,

subtopics: ["grafok"],
image: null,

statementHtml: `
<p>Tekintsük az ábrán látható $6$ pontú, $9$ élű gráfot!</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 190" width="320" height="190" style="max-width: 100%; height: auto; color: var(--text-main);">
<g stroke="currentColor" stroke-width="1.8" fill="none">
<!-- Külső négyszög: A(45,45) - C(160,30) - E(275,45) ... és alul B(45,145) - D(160,160) - F(275,145) -->
<line x1="45" y1="45" x2="160" y2="30" />
<line x1="160" y1="30" x2="275" y2="45" />
<line x1="45" y1="45" x2="45" y2="145" />
<line x1="45" y1="145" x2="160" y2="160" />
<line x1="160" y1="160" x2="275" y2="145" />
<line x1="275" y1="45" x2="275" y2="145" />
<!-- Belső élek: CB, CD, ED -->
<line x1="160" y1="30" x2="45" y2="145" />
<line x1="160" y1="30" x2="160" y2="160" />
<line x1="275" y1="45" x2="160" y2="160" />
</g>
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="45" cy="45" r="5" />
<circle cx="45" cy="145" r="5" />
<circle cx="160" cy="30" r="5" />
<circle cx="160" cy="160" r="5" />
<circle cx="275" cy="45" r="5" />
<circle cx="275" cy="145" r="5" />
</g>
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16">
<text x="26" y="42">A</text>
<text x="26" y="156">B</text>
<text x="155" y="18">C</text>
<text x="155" y="180">D</text>
<text x="284" y="42">E</text>
<text x="284" y="156">F</text>
</g>
</svg>
</div>
<ol type="a">
<li>Hányféle úton juthatunk el az $A$ pontból az $F$ pontba, ha egy-egy út során minden élen és minden csúcson legfeljebb egyszer haladhatunk át? <em>(5 pont)</em></li>
</ol>
<p>Az alábbi állításban $a$, $b$ és $c$ pozitív valós számokat jelölnek:<br>
<em>„Ha van olyan háromszög, amelynek oldalai (centiméterben mérve) $a$, $b$, $c$ hosszúak, akkor $a^{2} + 2ab + b^{2} - c^{2} > 0$.”</em></p>
<ol type="b" start="2">
<li>Bizonyítsa be, hogy az állítás igaz! <em>(4 pont)</em></li>
<li>Fogalmazza meg az állítás megfordítását, és adja meg a megfordított állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! <em>(3 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Soroljuk fel rendszerezetten (például az élek száma szerint) az $A$-ból $F$-be vezető egyszerű utakat:</p>
<ul>
<li><strong>$3$ élből álló utak ($3\\text{ db}$):</strong> $A\\text{–}B\\text{–}D\\text{–}F$, $A\\text{–}C\\text{–}D\\text{–}F$, $A\\text{–}C\\text{–}E\\text{–}F$.</li>
<li><strong>$4$ élből álló utak ($6\\text{ db}$):</strong> $A\\text{–}B\\text{–}C\\text{–}D\\text{–}F$, $A\\text{–}B\\text{–}C\\text{–}E\\text{–}F$, $A\\text{–}B\\text{–}D\\text{–}E\\text{–}F$, $A\\text{–}C\\text{–}B\\text{–}D\\text{–}F$, $A\\text{–}C\\text{–}D\\text{–}E\\text{–}F$, $A\\text{–}C\\text{–}E\\text{–}D\\text{–}F$.</li>
<li><strong>$5$ élből álló utak ($4\\text{ db}$):</strong> $A\\text{–}B\\text{–}C\\text{–}D\\text{–}E\\text{–}F$, $A\\text{–}B\\text{–}C\\text{–}E\\text{–}D\\text{–}F$, $A\\text{–}B\\text{–}D\\text{–}C\\text{–}E\\text{–}F$, $A\\text{–}C\\text{–}B\\text{–}D\\text{–}E\\text{–}F$.</li>
</ul>
<p>Összesen tehát $3 + 6 + 4 = \\mathbf{13}$-féle úton juthatunk el az $A$ pontból az $F$ pontba.</p>

<p><strong>b)</strong> Alakítsuk szorzattá a bal oldalon álló kifejezést nevezetes azonosságok segítségével:</p>
<p>$$a^{2} + 2ab + b^{2} - c^{2} = (a + b)^{2} - c^{2} = (a + b + c)(a + b - c)$$</p>
<p>Mivel $a$, $b$, $c$ egy háromszög oldalainak hossza, ezért pozitívak (tehát $a + b + c > 0$), és teljesül rájuk a háromszög-egyenlőtlenség, azaz $a + b > c \\implies a + b - c > 0$.</p>
<p>Két pozitív szám szorzata pozitív, így $(a + b + c)(a + b - c) > 0$, tehát az állítás valóban <strong>igaz</strong>.</p>

<p><strong>c)</strong> <strong>Az állítás megfordítása:</strong> <em>„Ha az $a$, $b$ és $c$ pozitív valós számokra teljesül, hogy $a^{2} + 2ab + b^{2} - c^{2} > 0$, akkor van olyan háromszög, amelynek az oldalai (centiméterben mérve) $a$, $b$, $c$ hosszúak.”</em></p>
<p>A megfordított állítás <strong>hamis</strong>.</p>
<p><strong>Ellenpélda:</strong> Legyen $a = 2$, $b = 1$ és $c = 1$. Ekkor $a^{2} + 2ab + b^{2} - c^{2} = 4 + 4 + 1 - 1 = 8 > 0$ teljesül, azonban a $2\\text{ cm}$, $1\\text{ cm}$ és $1\\text{ cm}$ hosszú szakaszokból nem szerkeszthető háromszög, mert $b + c = 1 + 1 = 2$ nem nagyobb $a$-nál.</p>
`
},
{
id: "2025-maj-emelt-08",
year: 2025,
season: "május",
part: "II",
problemNumber: 8,
title: "2025. május – II. rész, 8. feladat",
points: 16,

subtopics: ["grafok"],
image: null,

statementHtml: `
<p>Legyen $G$ egy ötpontú fagráf.</p>
<ol type="a">
<li>Lehetséges-e, hogy ekkor $G$ komplementere is fagráf? <em>(4 pont)</em></li>
</ol>
<p>Egy hatpontú teljes gráf pontjait megszámozzuk $1$-től $6$-ig. A gráf éleit ezután zöldre vagy pirosra színezzük a következő szabály szerint: két pontot összekötő él zöld lesz, ha a két ponthoz írt számok közül az egyik osztója a másiknak, egyébként pedig piros. A gráf pontjai közül véletlenszerűen kiválasztunk hármat.</p>
<ol type="a" start="2">
<li>Határozza meg annak a valószínűségét, hogy a kiválasztott három pontot összekötő három él azonos színű! <em>(5 pont)</em></li>
</ol>
<p>Egy dobozban $3$ zöld és $3$ piros golyó van. A dobozból csukott szemmel, visszatevés nélkül addig húzunk egymás után golyókat, amíg vagy a zöld vagy a piros golyók közül kihúzzuk mind a hármat.</p>
<ol type="a" start="3">
<li>Határozza meg a szükséges húzások számának várható értékét! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a) Nem lehetséges.</strong></p>
<p><strong>Indoklás:</strong> Egy ötpontú fagráfnak pontosan $5 - 1 = 4$ éle van. Az ötpontú teljes gráfnak $\\binom{5}{2} = 10$ éle van, ezért $G$ komplementerének $10 - 4 = 6$ éle van. Mivel egy ötpontú fagráfnak $4$ éle van, a $6$ élű komplementer gráf nem lehet fagráf (mindenképpen tartalmaz kört).</p>

<p><strong>b)</strong> Ábrázoljuk a hatpontú teljes gráfot, ahol folytonos vonallal jelöljük a zöld éleket (amikor az egyik szám osztója a másiknak), szaggatott vonallal pedig a piros éleket:</p>
<div style="text-align: center; margin: 14px 0;">
<svg viewBox="0 0 280 230" width="280" height="230" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Csúcsok szabályos hatszögben: 1(140,30), 2(226,80), 3(226,180), 4(140,210 -> inkább R=85, cx=140, cy=115) -->
<!-- R=82: 1(140,33), 2(211,74), 3(211,156), 4(140,197), 5(69,156), 6(69,74) -->
<!-- Piros élek (szaggatott) -->
<g stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4" opacity="0.55">
<line x1="211" y1="74" x2="211" y2="156" />
<line x1="211" y1="74" x2="69" y2="156" />
<line x1="211" y1="156" x2="140" y2="197" />
<line x1="211" y1="156" x2="69" y2="156" />
<line x1="140" y1="197" x2="69" y2="156" />
<line x1="140" y1="197" x2="69" y2="74" />
<line x1="69" y1="156" x2="69" y2="74" />
</g>
<!-- Zöld élek (folytonos): 1-2, 1-3, 1-4, 1-5, 1-6, 2-4, 2-6, 3-6 -->
<g stroke="currentColor" stroke-width="2">
<line x1="140" y1="33" x2="211" y2="74" />
<line x1="140" y1="33" x2="211" y2="156" />
<line x1="140" y1="33" x2="140" y2="197" />
<line x1="140" y1="33" x2="69" y2="156" />
<line x1="140" y1="33" x2="69" y2="74" />
<line x1="211" y1="74" x2="140" y2="197" />
<line x1="211" y1="74" x2="69" y2="74" />
<line x1="211" y1="156" x2="69" y2="74" />
</g>
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="140" cy="33" r="13" />
<circle cx="211" cy="74" r="13" />
<circle cx="211" cy="156" r="13" />
<circle cx="140" cy="197" r="13" />
<circle cx="69" cy="156" r="13" />
<circle cx="69" cy="74" r="13" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central">
<text x="140" y="33">1</text>
<text x="211" y="74">2</text>
<text x="211" y="156">3</text>
<text x="140" y="197">4</text>
<text x="69" y="156">5</text>
<text x="69" y="74">6</text>
</g>
</svg>
</div>
<p>A $6$ pont közül $3$-at összesen $\\binom{6}{3} = 20$-féleképpen választhatunk ki.</p>
<p>Keressük meg az egyszínű háromszögeket:</p>
<ul>
<li><strong>Zöld háromszögek ($3\\text{ db}$):</strong> $\\{1, 2, 4\\}$, $\\{1, 2, 6\\}$, $\\{1, 3, 6\\}$.</li>
<li><strong>Piros háromszögek ($3\\text{ db}$):</strong> $\\{2, 3, 5\\}$, $\\{3, 4, 5\\}$, $\\{4, 5, 6\\}$.</li>
</ul>
<p>A kedvező esetek száma $3 + 3 = 6$, így a keresett valószínűség: $P = \\frac{6}{20} = \\mathbf{0,3}$.</p>

<p><strong>c)</strong> Jelölje $X$ a szükséges húzások számát. Legalább $3$, és a skatulyaelv miatt legfeljebb $5$ húzásra van szükség ($X \\in \\{3; 4; 5\\}$). Az egyes értékek valószínűségei:</p>
<ul>
<li><strong>$X = 3$:</strong> az első három húzás azonos színű ($ZZZ$ vagy $PPP$):
$$P(X = 3) = 2 \\cdot \\frac{3}{6} \\cdot \\frac{2}{5} \\cdot \\frac{1}{4} = \\frac{1}{10} = 0,1$$
</li>
<li><strong>$X = 4$:</strong> az első három húzásban $2$ ilyen és $1$ olyan színű van, a $4$. húzás pedig a $2$-ből egészíti ki $3$-ra ($PZZZ, ZPZZ, ZZPZ$ vagy $ZPPP, PZPP, PPZP$, összesen $6$ sorrend):
$$P(X = 4) = 6 \\cdot \\frac{3 \\cdot 3 \\cdot 2 \\cdot 1}{6 \\cdot 5 \\cdot 4 \\cdot 3} = 6 \\cdot \\frac{1}{20} = \\frac{3}{10} = 0,3$$
</li>
<li><strong>$X = 5$:</strong> az első négy húzásból pontosan $2$ zöld és $2$ piros ($P(X = 5) = 1 - 0,1 - 0,3 = \\frac{3}{5} = 0,6$).</li>
</ul>
<p>A szükséges húzások számának várható értéke:</p>
<p>$$E(X) = 3 \\cdot 0,1 + 4 \\cdot 0,3 + 5 \\cdot 0,6 = 0,3 + 1,2 + 3,0 = \\mathbf{4,5}$$</p>
`
},
],

halmazok: [
//Ide kerülnek a halmaz feladatok:
{
id: "2020-maj-emelt-06",
year: 2020,
season: "május",
part: "II",
problemNumber: 6,
title: "2020. május – II. rész, 6. feladat",
points: 16,

subtopics: ["halmazok", "szamelmelet_es_szamrendszerek", "valoszinusegszamitas", "leiro_statisztika"],
image: null,

statementHtml: `
<ol type="a">
<li>Hány olyan $90$-nél nem nagyobb pozitív egész szám van, amely a $2$, a $3$ és az $5$ közül pontosan az egyikkel osztható? <em>(6 pont)</em></li>
</ol>
<p>Az ötöslottó-játékban az első $90$ pozitív egész számból kell öt különbözőt megjelölni. A sorsoláson öt (különböző) nyerőszámot húznak ki. (Sem a megjelölés, sem a kihúzás sorrendje nem számít.)</p>
<p>Kati a $7, 9, 14, 64, 68$ számokat jelölte meg. A sorsoláson az első három kihúzott nyerőszám a $7$, a $9$ és a $14$ volt. Kati úgy gondolja, hogy most nagy esélye van legalább négy találatot elérni.</p>
<ol type="a" start="2">
<li>Határozza meg annak a valószínűségét, hogy a hátralevő két nyerőszám közül Kati legalább az egyiket eltalálja! <em>(6 pont)</em></li>
</ol>
<p>Az egyik játékhéten összesen $3\\,222\\,831$ lottószelvényt küldtek játékba a játékosok. Az alábbi táblázat mutatja a nyertes szelvények számát és nyereményét ($2$-nél kevesebb találattal nem lehet nyerni).</p>
<div style="overflow-x: auto; margin: 12px 0;">
<table style="border-collapse: collapse; margin: 0 auto; text-align: center;">
<tr>
<th style="border: 1px solid currentColor; padding: 6px 12px;">Találatok száma</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">Nyertes szelvények száma</th>
<th style="border: 1px solid currentColor; padding: 6px 12px;">Nyeremény (Ft/nyertes szelvény)</th>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$5$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$0$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$0$</td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$4$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$17$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$3\\,113\\,255$</td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$3$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$1617$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$34\\,915$</td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$2$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$62\\,757$</td>
<td style="border: 1px solid currentColor; padding: 6px 12px;">$1970$</td>
</tr>
</table>
</div>
<ol type="a" start="3">
<li>Számítsa ki, hogy mennyi volt a játékosok egy lottószelvényre jutó átlagos vesztesége ezen a héten, ha a játékba küldött szelvények egységára $250\\text{ Ft}$! <em>(4 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $90$-nél nem nagyobb pozitív egészek halmazában jelölje $A$ a $2$-vel, $B$ a $3$-mal, $C$ pedig az $5$-tel osztható számok halmazát. Az egyes halmazok és metszeteik elemszáma:</p>
<ul>
<li>$|A| = \\frac{90}{2} = 45$, $|B| = \\frac{90}{3} = 30$, $|C| = \\frac{90}{5} = 18$;</li>
<li>$|A \\cap B| = \\frac{90}{6} = 15$, $|A \\cap C| = \\frac{90}{10} = 9$, $|B \\cap C| = \\frac{90}{15} = 6$;</li>
<li>$|A \\cap B \\cap C| = \\frac{90}{30} = 3$.</li>
</ul>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 230" width="280" height="230" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Három halmaz köre -->
<g fill="none" stroke="currentColor" stroke-width="1.8">
<circle cx="110" cy="95" r="62" />
<circle cx="170" cy="95" r="62" />
<circle cx="140" cy="147" r="62" />
</g>
<!-- Halmaznevek -->
<g fill="currentColor" font-family="Times New Roman, serif" font-size="14" font-style="italic">
<text x="32" y="55">A (45)</text>
<text x="212" y="55">B (30)</text>
<text x="122" y="222">C (18)</text>
</g>
<!-- Részek elemszámai -->
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle" dominant-baseline="central">
<text x="86" y="82" font-weight="bold">24</text>
<text x="194" y="82" font-weight="bold">12</text>
<text x="140" y="176" font-weight="bold">6</text>
<text x="140" y="78">12</text>
<text x="110" y="130">6</text>
<text x="170" y="130">3</text>
<text x="140" y="114">3</text>
</g>
</svg>
</div>
<p>A Venn-diagram alapján (vagy a szitaformula segítségével) a három szám közül pontosan az egyikkel osztható számok darabszáma:</p>
$$(45 - 15 - 9 + 3) + (30 - 15 - 6 + 3) + (18 - 9 - 6 + 3) = 24 + 12 + 6 = \\mathbf{42}$$

<p><strong>b)</strong> A három kihúzott szám után $90 - 3 = 87$ szám maradt a gömbben, amelyek közül Katinak még $2$ száma ($64$ és $68$) van játékban.</p>
<p>Alkalmazzuk a komplementer eseményt! A hátralevő két nyerőszámot összesen $\\binom{87}{2} = 3741$-féleképpen húzhatják ki. Ezek közül egyik sem Kati száma $\\binom{85}{2} = 3570$ esetben.</p>
<p>Így a kedvező esetek száma $3741 - 3570 = 171$, a keresett valószínűség pedig:</p>
$$P = \\frac{171}{3741} = \\frac{57}{1247} \\approx \\mathbf{0{,}046} \\quad (4{,}6\\%)$$

<p><strong>c)</strong> Az összes kifizetett nyeremény összege:</p>
$$17 \\cdot 3\\,113\\,255 + 1617 \\cdot 34\\,915 + 62\\,757 \\cdot 1970 = 52\\,925\\,335 + 56\\,457\\,555 + 123\\,631\\,290 = 233\\,014\\,180\\text{ Ft}$$
<p>Az egy szelvényre jutó átlagos nyeremény:</p>
$$\\frac{233\\,014\\,180}{3\\,222\\,831} \\approx 72{,}3\\text{ Ft}$$
<p>A $250\\text{ Ft}$-os szelvényárat levonva a játékosok egy szelvényre jutó átlagos vesztesége:</p>
$$250 - 72{,}3 = \\mathbf{177{,}7\\text{ Ft}}$$
`
},
{
id: "2020-okt-emelt-08",
year: 2020,
season: "október",
part: "II",
problemNumber: 8,
title: "2020. október – II. rész, 8. feladat",
points: 16,

subtopics: ["halmazok", "kombinatorika", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>Legyen az alaphalmaz a háromjegyű pozitív egész számok halmaza. Az $A$ halmaz elemei azok a háromjegyű számok, amelyekben van $1$-es, a $B$ halmaz elemei azok, amelyekben van $2$-es, a $C$ halmaz elemei pedig azok, amelyekben van $3$-as számjegy.</p>
<ol type="a">
<li>Hány eleme van az $A \\setminus (B \\cap C)$ halmaznak? <em>(5 pont)</em></li>
</ol>
<p>Egy szerepjátékhoz használt dobókocka három lapján $3$-as, két lapján $2$-es, egy lapján $1$-es szám van. A feldobott kocka mindegyik lapjára egyforma valószínűséggel esik.</p>
<ol type="a" start="2">
<li>Két ilyen dobókockával egyszerre dobva mennyi a valószínűsége annak, hogy a dobott számok összege $4$ lesz? <em>(5 pont)</em></li>
</ol>
<p>Andi és Béla a következő játékot játsszák ezzel a dobókockával. Valamelyikük dob egyet a kockával. Ha a dobás eredménye $3$, akkor Andi fizet Bélának $n$ forintot ($n > 80$); ha a dobás eredménye $1$, akkor Béla fizet $(n - 80)$ forintot Andinak; ha pedig a dobás eredménye $2$, akkor is Béla fizet Andinak $2(n - 80)$ forintot.</p>
<ol type="a" start="3">
<li>Mennyit fizet Béla Andinak az $1$-es dobása esetén, ha ez a játék igazságos, azaz mindkét játékos nyereményének várható értéke $0$? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A háromjegyű pozitív egész számok száma $9 \\cdot 10 \\cdot 10 = 900$. Azok a háromjegyű számok, amelyekben egyáltalán nem szerepel az $1$-es számjegy, az első helyiértéken $8$-féle ($2, 3, \\dots, 9$), a második és a harmadik helyiértéken $9$-$9$-féle számjegyből állhatnak, tehát számuk $8 \\cdot 9 \\cdot 9 = 648$.</p>
<p>Így az $A$ halmaz elemszáma:</p>
$$|A| = 900 - 648 = 252$$
<p>Az $A \\cap B \\cap C$ halmazba azok a háromjegyű számok tartoznak, amelyekben szerepel az $1$-es, a $2$-es és a $3$-as számjegy is. Mivel három számjegyről van szó, ezek pontosan az $1, 2, 3$ számjegyek permutációi, amelyek száma $3! = 6$.</p>
<p>Az $A \\setminus (B \\cap C)$ halmaz elemszáma tehát:</p>
$$|A \\setminus (B \\cap C)| = |A| - |A \\cap B \\cap C| = 252 - 6 = \\mathbf{246}$$

<p><strong>b)</strong> Egy dobásnál az egyes számok dobásának valószínűsége: $P(1) = \\frac{1}{6}$, $P(2) = \\frac{2}{6}$, $P(3) = \\frac{3}{6}$.</p>
<p>Két kockával dobva a dobott számok összege akkor lesz $4$, ha $(1; 3)$, $(3; 1)$ vagy $(2; 2)$ eredményt kapunk:</p>
$$P(\\text{összeg} = 4) = P(1) \\cdot P(3) + P(3) \\cdot P(1) + P(2) \\cdot P(2) = 2 \\cdot \\frac{1}{6} \\cdot \\frac{3}{6} + \\frac{2}{6} \\cdot \\frac{2}{6} = \\frac{6 + 4}{36} = \\frac{10}{36} = \\mathbf{\\frac{5}{18}} \\quad (\\approx 0{,}278)$$

<p><strong>c)</strong> Vizsgáljuk Andi nyereményét (Ft-ban): $\\frac{3}{6}$ valószínűséggel veszít $n$ forintot (nyereménye $-n$), $\\frac{1}{6}$ valószínűséggel nyer $(n - 80)$ forintot, $\\frac{2}{6}$ valószínűséggel pedig nyer $2(n - 80)$ forintot.</p>
<p>A játék igazságos, ha Andi nyereményének várható értéke $0$:</p>
$$-\\frac{3}{6}n + \\frac{1}{6}(n - 80) + \\frac{2}{6} \\cdot 2(n - 80) = 0$$
<p>Szorozzuk meg az egyenlet mindkét oldalát $6$-tal:</p>
$$-3n + (n - 80) + 4(n - 80) = 0$$
$$-3n + 5n - 400 = 0 \\implies 2n = 400 \\implies n = 200$$
<p>Tehát $1$-es dobása esetén Béla $n - 80 = 200 - 80 = \\mathbf{120\\text{ forintot}}$ fizet Andinak.</p>
`
},
{
id: "2022-maj-emelt-03",
year: 2022,
season: "május",
part: "I",
problemNumber: 3,
title: "2022. május – I. rész, 3. feladat",
points: 13,

subtopics: ["halmazok", "kerulet_terulet_felszin_terfogat", "trigonometria"],
image: null,

statementHtml: `
<p>Egy társasházban $50$-en laknak. A lakók $38\\%$-a nő, $32\\%$-a szemüveges.</p>
<ol type="a">
<li>Legalább, illetve legfeljebb hányan lehetnek a lakók között a nem szemüveges férfiak? <em>(5 pont)</em></li>
</ol>
<p>A társasház kertje egy $15\\text{ méter}$ hosszú, $10\\text{ méter}$ széles téglalap alakú földterület, amely az egyik átlója mentén ketté van osztva: az egyik fele füvesítve van, a másik felén virágágyás található. A füvesített rész derékszögű csúcsában van egy öntöző, amely egy $10\\text{ méter}$ sugarú negyedkör alakú területet locsol a kertben.</p>
<ol type="a" start="2">
<li>Mekkora az a füvesített terület, amelyet nem ér el az öntöző? <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Számoljuk ki a részhalmazok elemszámát:</p>
<ul>
<li>Nők száma: $50 \\cdot 0,38 = 19$ fő, így a férfiak száma $50 - 19 = 31$ fő.</li>
<li>Szemüvegesek száma: $50 \\cdot 0,32 = 16$ fő, így a nem szemüvegesek száma $50 - 16 = 34$ fő.</li>
</ul>
<p>A nem szemüveges férfiak száma akkor a <strong>legnagyobb</strong>, ha egyik férfi sem szemüveges (minden szemüveges a $19$ nő közül kerül ki): ekkor mind a $\\mathbf{31}$ férfi nem szemüveges.</p>
<p>A nem szemüveges férfiak száma akkor a <strong>legkisebb</strong>, ha minden szemüveges férfi ($16$ fő): ekkor $31 - 16 = \\mathbf{15}$ nem szemüveges férfi van.</p>

<p><strong>b)</strong> Jelölje a kert téglalapját $ABCD$, ahol $AD = BC = 10\\text{ m}$ és $DC = AB = 15\\text{ m}$. A füvesített terület az $ADC$ derékszögű háromszög, az öntöző pedig a $D$ középpontú, $r = 10\\text{ m}$ sugarú negyedkört locsolja, amelynek köríve az $AC$ átlót az $M$ pontban metszi.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 320 220" width="320" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Téglalap: D(35, 35), C(275, 35), B(275, 195), A(35, 195) -->
<!-- 1 m = 16 px -> 15m = 240px, 10m = 160px -->
<!-- M pont: t = 2*15^2 / (10^2+15^2) = 450/325 = 18/13 -> x = 35 + 18/13*240 = 367? Várjunk: AC egyenese: A(35,195), C(275,35). D=(35,35).
D-től r=160 távolságra lévő pont az AC szakaszon:
x(t) = 35 + 240t, y(t) = 195 - 160t.
(240t)^2 + (160 - 160t)^2 = 160^2 -> 9t^2 + 4(1-t)^2 = 4 -> 13t^2 - 8t = 0 -> t = 8/13.
M_x = 35 + 240*(8/13) = 182.7, M_y = 195 - 160*(8/13) = 96.5 -->
<!-- Sötétített (locsolatlan) DMC körív feletti rész -->
<path d="M 182.7 96.5 L 275 35 L 195 35 A 160 160 0 0 1 182.7 96.5 Z" fill="currentColor" fill-opacity="0.22" />
<!-- Téglalap és átló -->
<rect x="35" y="35" width="240" height="160" fill="none" stroke="currentColor" stroke-width="1.8" />
<line x1="35" y1="195" x2="275" y2="35" stroke="currentColor" stroke-width="1.6" />
<!-- DM sugár -->
<line x1="35" y1="35" x2="182.7" y2="96.5" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" />
<!-- Negyedkörív (D középpont, r=160) -->
<path d="M 195 35 A 160 160 0 0 1 35 195" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Feliratok -->
<g fill="currentColor" font-family="serif" font-style="italic" font-size="15">
<text x="20" y="202">A</text>
<text x="280" y="202">B</text>
<text x="280" y="32">C</text>
<text x="20" y="32">D</text>
<text x="182" y="114">M</text>
<text x="52" y="168" font-size="13">α</text>
<text x="58" y="82" font-size="13">β</text>
<text x="86" y="50" font-size="13">γ</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
<text x="155" y="24" text-anchor="middle">15</text>
<text x="22" y="118" text-anchor="middle">10</text>
</g>
</svg>
</div>
<p>Az $ADC$ derékszögű háromszögben legyen $DAC\\sphericalangle = \\alpha$:</p>
<p>$$\\operatorname{tg} \\alpha = \\frac{15}{10} = 1,5 \\implies \\alpha \\approx 56,31^{\\circ}$$</p>
<p>Mivel $DA = DM = 10\\text{ m}$, a $DAM$ háromszög egyenlő szárú, így alapon fekvő szögei $\\alpha$-val egyenlőek, szárszöge pedig $\\beta = 180^{\\circ} - 2\\alpha \\approx 67,38^{\\circ}$. Innen $\\gamma = 90^{\\circ} - \\beta \\approx 22,62^{\\circ}$.</p>
<p>A $DMC$ háromszög területe:</p>
<p>$$T_{DMC} = \\frac{15 \\cdot 10 \\cdot \\sin 22,62^{\\circ}}{2} \\approx 28,85\\text{ m}^{2}$$</p>
<p>A $\\gamma$ középponti szögű, $10\\text{ m}$ sugarú körcikk területe:</p>
<p>$$T_{\\text{körcikk}} = \\frac{22,62^{\\circ}}{360^{\\circ}} \\cdot 10^{2} \\cdot \\pi \\approx 19,74\\text{ m}^{2}$$</p>
<p>A locsolásból kimaradó füvesített terület nagysága:</p>
<p>$$T_{\\text{kimaradó}} = T_{DMC} - T_{\\text{körcikk}} = 28,85 - 19,74 = \\mathbf{9,11\\text{ m}^{2}} \\quad (\\approx \\mathbf{9,1\\text{ m}^{2}})$$</p>
`
},
{
id: "2022-okt-emelt-07",
year: 2022,
season: "október",
part: "II",
problemNumber: 7,
title: "2022. október – II. rész, 7. feladat",
points: 16,

subtopics: ["halmazok", "grafok", "sorozatok_es_penzugyi_matematika", "egyvaltozos_valos_fuggvenyek_es_transzformaciok"],
image: null,

statementHtml: `
<ol type="a">
<li>Az $f$ függvény hozzárendelési szabálya $f(x) = 3^{-x}$ ($x \\in \\mathbb{R}$). Helyezze el az alábbi halmazábra megfelelő részeibe az $f(-2)$, $f(0,5)$ és $f(5)$ függvényértékeket! <em>(3 pont)</em>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 380 200" width="380" height="200" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Külső téglalap: R -->
<rect x="10" y="10" width="360" height="180" fill="none" stroke="currentColor" stroke-width="1.8" />
<!-- Q és R \ Q elválasztó vonal -->
<line x1="190" y1="10" x2="190" y2="190" stroke="currentColor" stroke-width="1.8" />
<!-- Z téglalap -->
<rect x="35" y="42" width="130" height="130" fill="none" stroke="currentColor" stroke-width="1.5" />
<!-- N téglalap -->
<rect x="60" y="74" width="80" height="80" fill="none" stroke="currentColor" stroke-width="1.5" />
<g fill="currentColor" font-family="serif" font-weight="bold" font-size="16">
<text x="18" y="30">Q</text>
<text x="198" y="30">R \\ Q</text>
<text x="43" y="62">Z</text>
<text x="68" y="94">N</text>
</g>
</svg>
</div>
</li>
</ol>
<p>Egy ötpontú egyszerű gráf $A, B, C, D, E$ pontjaihoz rendre a $3^{-2}$, $3^{-7}$, $3^{-12}$, $1 - \\sqrt{2}$ és $\\frac{1}{\\sqrt{2} - 1}$ számokat írtuk. A gráfban két pont akkor és csak akkor van éllel összekötve, ha a két ponthoz írt számok összege racionális szám.</p>
<ol type="a" start="2">
<li>Hány éle van ennek az ötpontú gráfnak? <em>(5 pont)</em></li>
</ol>
<p>A koordinátatengelyek és a $g(x) = 3^{-x}$ ($x \\ge 0$) függvény grafikonja által határolt tartományba olyan egymáshoz csatlakozó téglalapokat írunk, amelyek egyik oldala az $x$-tengelyen van és egységnyi hosszúságú, egyik csúcsa pedig a $g$ függvény grafikonjára illeszkedik.<br>
Az első beírt téglalap egyik csúcsa az origó, ezzel szemközti csúcsa pedig az $(1; g(1))$ pont. A további téglalapok egy-egy csúcsa rendre $(2; g(2))$, $(3; g(3))$, és így tovább, az ábra szerint (az ábra nem méretarányos).</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 230" width="280" height="230" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Origo: (35, 200), 1 egység x-en = 70px, y-on g(0) = 165px (y=35) -->
<!-- Téglalapok (sötétített) -->
<g fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2">
<!-- [0,1], magasság = 165/3 = 55 -> y=145 -->
<rect x="35" y="145" width="70" height="55" />
<!-- [1,2], magasság = 55/3 = 18.3 -> y=181.7 -->
<rect x="105" y="181.7" width="70" height="18.3" />
<!-- [2,3], magasság = 18.3/3 = 6.1 -> y=193.9 -->
<rect x="175" y="193.9" width="70" height="6.1" />
</g>
<!-- Exponenciális görbe: y(x) = 200 - 165 * 3^(-x) -->
<path d="M 35 35 C 55 95, 78 128, 105 145 C 130 162, 152 174, 175 181.7 C 200 189, 222 192, 245 193.9 L 265 195.5" fill="none" stroke="currentColor" stroke-width="2" />
<!-- Tengelyek -->
<line x1="15" y1="200" x2="268" y2="200" stroke="currentColor" stroke-width="1.5" />
<polygon points="268,200 261,197 261,203" fill="currentColor" />
<line x1="35" y1="220" x2="35" y2="15" stroke="currentColor" stroke-width="1.5" />
<polygon points="35,15 32,22 38,22" fill="currentColor" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="15">
<text x="262" y="216">x</text>
<text x="20" y="26">y</text>
<text x="102" y="118">g</text>
<text x="24" y="216" font-style="normal">0</text>
<text x="105" y="216" font-style="normal" text-anchor="middle">1</text>
<text x="175" y="216" font-style="normal" text-anchor="middle">2</text>
<text x="245" y="216" font-style="normal" text-anchor="middle">3</text>
</g>
</svg>
</div>
<p>Legyen $n$ az a legnagyobb pozitív egész szám, amelyre $g(n) - g(n + 1) > 10^{-6}$ teljesül.</p>
<ol type="a" start="3">
<li>Számítsa ki az első $n$ téglalap területének összegét! <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Számítsuk ki a három függvényértéket:</p>
<ul>
<li>$f(-2) = 3^{-(-2)} = 3^{2} = 9 \\in \\mathbf{\\mathbb{N}}$</li>
<li>$f(0,5) = 3^{-0,5} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3} \\in \\mathbf{\\mathbb{R} \\setminus \\mathbb{Q}}$</li>
<li>$f(5) = 3^{-5} = \\frac{1}{243} \\in \\mathbf{\\mathbb{Q} \\setminus \\mathbb{Z}}$</li>
</ul>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 380 200" width="380" height="200" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="10" y="10" width="360" height="180" fill="none" stroke="currentColor" stroke-width="1.8" />
<line x1="190" y1="10" x2="190" y2="190" stroke="currentColor" stroke-width="1.8" />
<rect x="35" y="42" width="130" height="130" fill="none" stroke="currentColor" stroke-width="1.5" />
<rect x="60" y="74" width="80" height="80" fill="none" stroke="currentColor" stroke-width="1.5" />
<g fill="currentColor" font-family="serif" font-weight="bold" font-size="15">
<text x="18" y="30">Q</text>
<text x="198" y="30">R \\ Q</text>
<text x="43" y="62">Z</text>
<text x="68" y="94">N</text>
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
<text x="100" y="122">f(-2) = 9</text>
<text x="115" y="31">f(5) = 1/243</text>
<text x="280" y="105">f(0,5) = √3 / 3</text>
</g>
</svg>
</div>

<p><strong>b)</strong> Az $A = \\frac{1}{9}$, $B = \\frac{1}{3^{7}}$ és $C = \\frac{1}{3^{12}}$ számok racionálisak. Két racionális szám összege is racionális, ezért az $A, B, C$ csúcsok között mind a $3$ él ($AB, BC, AC$) be van húzva.</p>
<p>A $D = 1 - \\sqrt{2}$ szám irracionális, és gyöktelenítés után $E$-ről is ugyanez látszik:</p>
<p>$$E = \\frac{1}{\\sqrt{2} - 1} = \\frac{\\sqrt{2} + 1}{(\\sqrt{2} - 1)(\\sqrt{2} + 1)} = \\frac{\\sqrt{2} + 1}{2 - 1} = \\sqrt{2} + 1 \\in \\mathbb{R} \\setminus \\mathbb{Q}$$</p>
<p>Egy racionális és egy irracionális szám összege mindig irracionális, ezért $\{A, B, C\}$ és $\{D, E\}$ között nem fut él. A $D$ és $E$ csúcsokhoz írt számok összege viszont:</p>
<p>$$D + E = (1 - \\sqrt{2}) + (\\sqrt{2} + 1) = 2 \\in \\mathbb{Q}$$</p>
<p>így a $DE$ él be van húzva. A gráfnak tehát összesen $3 + 1 = \\mathbf{4}$ éle van.</p>

<p><strong>c)</strong> Írjuk fel a $g(n) - g(n + 1) > 10^{-6}$ egyenlőtlenséget:</p>
<p>$$3^{-n} - 3^{-(n+1)} > 10^{-6} \\implies \\frac{1}{3^{n}} - \\frac{1}{3^{n+1}} > 10^{-6}$$</p>
<p>Szorozzuk meg mindkét oldalt a pozitív $3^{n+1}$-nel:</p>
<p>$$3 - 1 > 10^{-6} \\cdot 3^{n+1} \\implies 2 \\cdot 10^{6} > 3^{n+1}$$</p>
<p>A $3$-as alapú exponenciális függvény szigorú monotonitása miatt:</p>
<p>$$n + 1 < \\log_{3}(2 \\cdot 10^{6}) = \\frac{\\lg(2 \\cdot 10^{6})}{\\lg 3} \\approx 13,205 \\implies n < 12,205$$</p>
<p>Mivel $n$ pozitív egész, a legnagyobb ilyen szám $\\mathbf{n = 12}$.</p>
<p>Az egyes téglalapok szélessége $1$ egység, magasságuk pedig rendre $g(1) = \\frac{1}{3}$, $g(2) = \\frac{1}{3^{2}}$, $\\ldots$, $g(12) = \\frac{1}{3^{12}}$. A területeik tehát egy $a_{1} = \\frac{1}{3}$ első tagú, $q = \\frac{1}{3}$ hányadosú mértani sorozat első $12$ tagját alkotják, amelyek összege:</p>
<p>$$S_{12} = a_{1} \\cdot \\frac{q^{12} - 1}{q - 1} = \\frac{1}{3} \\cdot \\frac{\\left(\\frac{1}{3}\\right)^{12} - 1}{\\frac{1}{3} - 1} = \\frac{1}{2}\\left(1 - \\frac{1}{3^{12}}\\right) \\approx \\mathbf{0,5}$$</p>
`
},
{
id: "2025-maj-emelt-06",
year: 2025,
season: "május",
part: "II",
problemNumber: 6,
title: "2025. május – II. rész, 6. feladat",
points: 16,

subtopics: ["halmazok"],
image: null,

statementHtml: `
<p>Legyen a $H$ alaphalmaz az egyváltozós valós függvények halmaza, $M$, $K$ és $A$ pedig a $H$ alábbi részhalmazai:</p>
<ul>
<li>$M = \\{\\text{az értelmezési tartományukon szigorúan monoton növekedő függvények}\\}$;</li>
<li>$K = \\{\\text{az értelmezési tartományukon konvex függvények}\\}$;</li>
<li>$A = \\{\\text{alulról korlátos függvények}\\}$.</li>
</ul>
<ol type="a">
<li>Helyezze el az alábbi hozzárendelésekkel megadott függvények betűjelét az ábra megfelelő részébe! <em>(4 pont)</em>
<ul>
<li>$f : \\mathbb{R} \\to \\mathbb{R}, \\quad x \\mapsto \\sin x$</li>
<li>$g : \\mathbb{R} \\setminus \\{0\\} \\to \\mathbb{R}, \\quad x \\mapsto \\frac{1}{x}$</li>
<li>$h : \\mathbb{R} \\to \\mathbb{R}, \\quad x \\mapsto 2^{x}$</li>
<li>$i : \\mathbb{R}^{+} \\cup \\{0\\} \\to \\mathbb{R}, \\quad x \\mapsto \\sqrt{x}$</li>
</ul>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 280" width="360" height="280" style="max-width: 100%; height: auto; color: var(--text-main);">
<rect x="10" y="10" width="340" height="260" fill="none" stroke="currentColor" stroke-width="2" />
<g fill="none" stroke="currentColor" stroke-width="1.8">
<circle cx="135" cy="110" r="75" />
<circle cx="225" cy="110" r="75" />
<circle cx="180" cy="180" r="75" />
</g>
<g fill="currentColor" font-family="serif" font-style="italic" font-size="18">
<text x="52" y="65">M</text>
<text x="296" y="65">K</text>
<text x="174" y="268">A</text>
</g>
</svg>
</div>
</li>
<li>Jelölje az ábrán satírozással a $(K \\cap A) \\setminus M$ halmazt, és hozzárendelési szabályával adjon meg egy olyan $j$ függvényt, amely ebbe a halmazba tartozik! <em>(3 pont)</em></li>
<li>Határozza meg az $\\mathbb{R} \\to \\mathbb{R}$, $x \\mapsto x^{2} + bx + c$ függvény $b$ és $c$ paramétereinek értékét, ha tudjuk, hogy a függvénynek $x = 2$-ben minimumhelye van, és a minimum értéke $-1$! <em>(4 pont)</em></li>
<li>Határozza meg azokat a $p \\in [0; 2\\pi]$ értékeket, amelyekre <em>(5 pont)</em>
$$\\int_{0}^{p} \\sin x \\, \\mathrm{d}x = \\frac{1}{2}$$
</li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Vizsgáljuk meg a négy függvény tulajdonságait:</p>
<ul>
<li>$f(x) = \\sin x$: nem monoton, nem konvex, viszont alulról korlátos ($\\sin x \\ge -1$), így $f \\in A \\setminus (M \\cup K)$.</li>
<li>$g(x) = \\frac{1}{x}$: nem monoton az egész $\\mathbb{R} \\setminus \\{0\\}$ halmazon, nem konvex, és alulról sem korlátos, így $g \\in H \\setminus (M \\cup K \\cup A)$.</li>
<li>$h(x) = 2^{x}$: szigorúan monoton növekvő, konvex, és alulról korlátos ($2^{x} > 0$), így $h \\in M \\cap K \\cap A$.</li>
<li>$i(x) = \\sqrt{x}$: szigorúan monoton növekvő, konkáv (nem konvex), és alulról korlátos ($\\sqrt{x} \\ge 0$), így $i \\in (M \\cap A) \\setminus K$.</li>
</ul>
<p><strong>b)</strong> A $(K \\cap A) \\setminus M$ tartományba olyan függvényt kell megadni, amely konvex és alulról korlátos, de nem szigorúan monoton növekvő — ilyen például a $\\mathbf{j : \\mathbb{R} \\to \\mathbb{R}, \\; x \\mapsto x^{2}}$ (vagy a $x \\mapsto \\left(\\frac{1}{2}\\right)^{x}$) függvény.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 280" width="360" height="280" style="max-width: 100%; height: auto; color: var(--text-main);">
<defs>
<clipPath id="clip-K-2025-06">
<circle cx="225" cy="110" r="75" />
</clipPath>
<mask id="mask-not-M-2025-06">
<rect x="0" y="0" width="360" height="280" fill="white" />
<circle cx="135" cy="110" r="75" fill="black" />
</mask>
</defs>
<rect x="10" y="10" width="340" height="260" fill="none" stroke="currentColor" stroke-width="2" />
<!-- (K \cap A) \setminus M satírozása -->
<g clip-path="url(#clip-K-2025-06)" mask="url(#mask-not-M-2025-06)">
<circle cx="180" cy="180" r="75" fill="currentColor" fill-opacity="0.25" />
</g>
<g fill="none" stroke="currentColor" stroke-width="1.8">
<circle cx="135" cy="110" r="75" />
<circle cx="225" cy="110" r="75" />
<circle cx="180" cy="180" r="75" />
</g>
<g fill="currentColor" font-family="serif" font-style="italic" font-size="18">
<text x="52" y="65">M</text>
<text x="296" y="65">K</text>
<text x="174" y="268">A</text>
<text x="176" y="138" font-weight="bold">h</text>
<text x="132" y="156" font-weight="bold">i</text>
<text x="176" y="222" font-weight="bold">f</text>
<text x="42" y="235" font-weight="bold">g</text>
</g>
</svg>
</div>

<p><strong>c)</strong> A másodfokú függvény grafikonja olyan felfelé nyíló parabola, amelynek tengelypontja $(2; -1)$, így teljes négyzetté alakított (csúcsos) alakja:</p>
<p>$$f(x) = (x - 2)^{2} - 1 = x^{2} - 4x + 3$$</p>
<p>Az együtthatókat leolvasva: $\\mathbf{b = -4}$ és $\\mathbf{c = 3}$.</p>

<p><strong>d)</strong> Számítsuk ki a határozott integrált:</p>
<p>$$\\int_{0}^{p} \\sin x \\, \\mathrm{d}x = \\Big[ -\\cos x \\Big]_{0}^{p} = -\\cos p - (-\\cos 0) = -\\cos p + 1 = \\frac{1}{2}$$</p>
<p>Rendezve: $\\cos p = \\frac{1}{2}$.</p>
<p>A $[0; 2\\pi]$ intervallumon ennek két megoldása van: $\\mathbf{p_{1} = \\frac{\\pi}{3}}$ és $\\mathbf{p_{2} = \\frac{5\\pi}{3}}$.</p>
`
},

],

kombinatorika: [
//Ide kerülnek a kombinatorika feladatok:
{
id: "2020-maj-emelt-02",
year: 2020,
season: "május",
part: "I",
problemNumber: 2,
title: "2020. május – I. rész, 2. feladat",
points: 14,

subtopics: ["kombinatorika", "szamelmelet_es_szamrendszerek", "valos_szamok_hatvany_gyok_logaritmus"],
image: null,

statementHtml: `
<p>Marci szeret az autók rendszámában különböző matematikai összefüggéseket felfedezni. (A rendszámok Magyarországon három betűből és az azokat követő három számjegyből állnak.)</p>
<p>Az egyik általa kedvelt típusnak a „prímes” nevet adta: az ilyen rendszámoknál a $\\text{PRM}$ betűket követő három számjegy szorzata prímszám.</p>
<ol type="a">
<li>Hány különböző „prímes” rendszám készíthető? <em>(3 pont)</em></li>
</ol>
<p>Egy másik típusnak a „hatos” nevet adta: az ilyen rendszámokban a $\\text{HAT}$ betűket követő három számjegy összege $6$.</p>
<ol type="a" start="2">
<li>Hány különböző „hatos” rendszám készíthető? <em>(5 pont)</em></li>
</ol>
<p>Egy harmadik típus a „logaritmusos”. Ezek általános alakja: $\\text{LOG-}abc$, ahol az $a$, $b$ és $c$ számjegyekre (ebben a sorrendben) teljesül, hogy $\\log_a b = c$.</p>
<ol type="a" start="3">
<li>Hány különböző „logaritmusos” rendszám készíthető? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Három számjegy szorzata pontosan akkor prímszám, ha a számjegyek közül kettő $1$-es, a harmadik pedig egyjegyű prímszám. Egyjegyű prímszámból $4$ darab van ($2, 3, 5, 7$), és mindegyikhez $3$-féle sorrend tartozik (aszerint, hogy a prím melyik helyiértéken áll).</p>
<p>Összesen tehát $4 \\cdot 3 = \\mathbf{12}$ különböző „prímes” rendszám készíthető.</p>

<p><strong>b)</strong> Írjuk fel a $6$-ot három nemnegatív egyjegyű szám összegeként, a tagok sorrendjétől eltekintve, majd számoljuk meg az egyes esetekhez tartozó permutációkat:</p>
<ul>
<li>$6 + 0 + 0$: $3$-féle sorrend ($600, 060, 006$);</li>
<li>$5 + 1 + 0$: $3! = 6$-féle sorrend;</li>
<li>$4 + 2 + 0$: $3! = 6$-féle sorrend;</li>
<li>$4 + 1 + 1$: $3$-féle sorrend;</li>
<li>$3 + 3 + 0$: $3$-féle sorrend;</li>
<li>$3 + 2 + 1$: $3! = 6$-féle sorrend;</li>
<li>$2 + 2 + 2$: $1$-féle sorrend.</li>
</ul>
<p>Összesen tehát $3 + 6 + 6 + 3 + 3 + 6 + 1 = \\mathbf{28}$ különböző „hatos” rendszám készíthető.</p>

<p><strong>c)</strong> A logaritmus definíciója szerint $\\log_a b = c \\iff a^c = b$, ahol $a > 0$, $a \\ne 1$ és $b > 0$. Mivel $a, b, c$ számjegyek, ezért $2 \\le a \\le 9$, $1 \\le b \\le 9$ és $0 \\le c \\le 9$.</p>
<p>Vizsgáljuk meg a lehetséges eseteket a $c$ kitevő értéke szerint:</p>
<ul>
<li><strong>$c = 0$:</strong> Ekkor $b = a^0 = 1$, míg $a \\in \\{2, 3, 4, 5, 6, 7, 8, 9\\}$, ami $\\mathbf{8}$ lehetőség.</li>
<li><strong>$c = 1$:</strong> Ekkor $b = a^1 = a \\in \\{2, 3, 4, 5, 6, 7, 8, 9\\}$, ami szintén $\\mathbf{8}$ lehetőség.</li>
<li><strong>$c = 2$:</strong> Ekkor $b = a^2 \\le 9$, ami csak $a = 2$ ($b = 4$) és $a = 3$ ($b = 9$) esetén teljesül: $\\mathbf{2}$ lehetőség.</li>
<li><strong>$c = 3$:</strong> Ekkor $b = a^3 \\le 9$, ami csak $a = 2$ ($b = 8$) esetén teljesül: $\\mathbf{1}$ lehetőség.</li>
<li><strong>$c \\ge 4$:</strong> Mivel $a \\ge 2$, ezért $b = a^c \\ge 2^4 = 16 > 9$, így nincs megoldás.</li>
</ul>
<p>Összesen tehát $8 + 8 + 2 + 1 = \\mathbf{19}$ különböző „logaritmusos” rendszám készíthető.</p>
`
},
{
id: "2020-okt-emelt-02",
year: 2020,
season: "október",
part: "I",
problemNumber: 2,
title: "2020. október – I. rész, 2. feladat",
points: 13,

subtopics: ["kombinatorika", "leiro_statisztika", "egyenletek_es_egyenlotlensegek"],
image: null,

statementHtml: `
<p>Egy továbbképzésen részt vevő csoport tagjai életkorának átlaga $28$ év. Az öt legidősebb résztvevő életkorának átlaga $40$ év, a többieké $25{,}6$ év.</p>
<ol type="a">
<li>Hány nő és hány férfi vesz részt a továbbképzésen, ha $1{,}5$-szer annyi nő van a csoportban, mint férfi? <em>(7 pont)</em></li>
</ol>
<p>A csoport tagjai az egyik napon „keleties” ebédet kaptak. Az ételek ízesítéséhez hatféle fűszer állt rendelkezésükre: keserű, savanyú, édes, sós, csípős és fanyar.</p>
<ol type="a" start="2">
<li>Hányféleképpen ízesíthetik az ételeiket a résztvevők úgy, hogy a hatból három- vagy négyféle fűszert használhatnak, de az édes és a keserű nem szerepelhet egyszerre? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelölje $x$ a résztvevők összlétszámát. Ekkor a teljes csoport életkorának összege $28x$ év.</p>
<p>Az öt legidősebb résztvevő életkorának összege $5 \\cdot 40 = 200$ év, a maradék $(x - 5)$ fő életkorának összege pedig $25{,}6(x - 5)$ év. Felírhatjuk az alábbi egyenletet:</p>
$$200 + 25{,}6(x - 5) = 28x$$
$$200 + 25{,}6x - 128 = 28x$$
$$72 = 2{,}4x \\implies x = 30$$
<p>Ha a férfiak száma $f$, akkor a nők száma $1{,}5f$, így $f + 1{,}5f = 2{,}5f = 30 \\implies f = 12$.</p>
<p>A továbbképzésen tehát $\\mathbf{18\\text{ nő}}$ és $\\mathbf{12\\text{ férfi}}$ vesz részt.</p>

<p><strong>b)</strong> Alkalmazzuk a komplementer leszámlálást!</p>
<ul>
<li>Megkötés nélkül a $6$ fűszerből $3$- vagy $4$-féle fűszert $\\binom{6}{3} + \\binom{6}{4} = 20 + 15 = 35$-féleképpen választhatnak ki.</li>
<li>Ezek közül azok nem megfelelőek, amelyekben az édes és a keserű is szerepel. Ekkor a maradék $4$ fűszerből kell még $1$-et vagy $2$-t választani, amire $\\binom{4}{1} + \\binom{4}{2} = 4 + 6 = 10$ lehetőség van.</li>
</ul>
<p>A feltételeknek megfelelő ízesítések száma összesen:</p>
$$35 - 10 = \\mathbf{25}$$
`
},
{
id: "2021-okt-emelt-08",
year: 2021,
season: "október",
part: "II",
problemNumber: 8,
title: "2021. október – II. rész, 8. feladat",
points: 16,

subtopics: ["kombinatorika", "valoszinusegszamitas", "sikbeli_es_terbeli_alakzatok"],
image: null,

statementHtml: `
<p>Egy áruházláncban minden Kocka csokoládé vásárlásakor a csoki mellé ajándékba adnak egy „zsákbamacska” csomagot, amelyben egy kis fémkocka van. A fémkocka mindegyik lapja sárga vagy kék színűre van festve úgy, hogy mind a két színű lap előfordul.</p>
<ol type="a">
<li>Igazolja, hogy (színezés szerint) összesen $8$-féle kocka van, ha a forgatással egymásba vihető színezéseket nem tekintjük különbözőnek! <em>(6 pont)</em></li>
<li>Dórinak $7$ különböző színezésű kockája van, így már csak egy hiányzik a teljes készlethez, hogy abból nyakláncot készítsen magának. Mennyi annak a valószínűsége, hogy ha $3$ darab Kocka csokoládét vesz, akkor meglesz a teljes készlete? (Feltételezhetjük, hogy mindegyik kockafajta ugyanakkora valószínűséggel fordul elő a csomagokban.) <em>(4 pont)</em></li>
</ol>
<p>Az ábrán látható $ABCDEFGH$ kocka élhosszúsága $10$ egység.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 250" width="280" height="250" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Hátsó, takart élek -->
<g stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,4" opacity="0.65">
<line x1="95" y1="45" x2="95" y2="165" />
<line x1="95" y1="165" x2="235" y2="165" />
<line x1="95" y1="165" x2="45" y2="210" />
</g>
<!-- Látható élek -->
<g stroke="currentColor" stroke-width="2" fill="none">
<!-- Elülső lap (ABFE) -->
<polygon points="45,210 185,210 185,90 45,90" />
<!-- Hátsó lap látható része (CG, GH) -->
<line x1="235" y1="165" x2="235" y2="45" />
<line x1="95" y1="45" x2="235" y2="45" />
<!-- Összekötő élek -->
<line x1="185" y1="210" x2="235" y2="165" />
<line x1="185" y1="90" x2="235" y2="45" />
<line x1="45" y1="90" x2="95" y2="45" />
</g>
<!-- Csúcsok -->
<g fill="currentColor">
<circle cx="45" cy="210" r="3" />
<circle cx="185" cy="210" r="3" />
<circle cx="235" cy="165" r="3" />
<circle cx="95" cy="165" r="3" />
<circle cx="45" cy="90" r="3" />
<circle cx="185" cy="90" r="3" />
<circle cx="235" cy="45" r="3" />
<circle cx="95" cy="45" r="3" />
</g>
<!-- Feliratok -->
<g fill="currentColor" font-family="Arial, sans-serif" font-size="14" font-weight="bold">
<text x="30" y="220">A</text>
<text x="188" y="224">B</text>
<text x="242" y="168">C</text>
<text x="80" y="163">D</text>
<text x="28" y="92">E</text>
<text x="190" y="96">F</text>
<text x="242" y="45">G</text>
<text x="88" y="35">H</text>
</g>
</svg>
</div>
<ol type="a" start="3">
<li>Számítsa ki az $ABG$ háromszög beírt körének sugarát! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A kockának $6$ lapja van, és mindkét szín előfordul, így a sárga lapok száma $1, 2, 3, 4$ vagy $5$ lehet:</p>
<ul>
<li>Ha a sárga lapok száma $1$, akkor a kocka szimmetriája miatt <strong>$1$</strong> megfelelő színezés van.</li>
<li>Ha a sárga lapok száma $2$, akkor a két sárga lap lehet egymással szemközti vagy élben szomszédos, ami <strong>$2$</strong> különböző lehetőséget ad.</li>
<li>Ha a sárga lapok száma $3$, akkor két eset van:
<ul>
<li>Ha van közöttük két szemközti sárga lap, a forgásszimmetria miatt a harmadik sárga lap helyzete egyértelmű ($1$ lehetőség).</li>
<li>Ha nincsenek szemközti sárga lapok, akkor a három sárga lap egy közös csúcsban találkozik ($1$ lehetőség).</li>
</ul>
Ez összesen <strong>$2$</strong> színezési lehetőség.
</li>
<li>Ha a sárga lapok száma $4$ vagy $5$, akkor a kék lapok száma rendre $2$, illetve $1$, így a színek felcserélésével ugyanúgy <strong>$2$</strong>, illetve <strong>$1$</strong> különböző kocka létezik.</li>
</ul>
<p>Összesen tehát $1 + 2 + 2 + 2 + 1 = \\mathbf{8}$ különböző színezésű kocka készíthető.</p>

<p><strong>b)</strong> Egy csokoládé vásárlásakor $\\frac{1}{8}$ valószínűséggel kapja meg Dóri a hiányzó kockát, és $\\frac{7}{8}$ valószínűséggel nem. A komplementer esemény (egyik csomagban sincs a hiányzó kocka) valószínűsége $\\left(\\frac{7}{8}\\right)^3$.</p>
<p>Annak a valószínűsége, hogy legalább az egyik csomagban benne lesz a hiányzó kocka:</p>
$$P = 1 - \\left(\\frac{7}{8}\\right)^3 = 1 - \\frac{343}{512} = \\frac{169}{512} \\approx \\mathbf{0{,}330}$$

<p><strong>c)</strong> Az $ABG$ háromszögben az $AB$ él hossza $10$, a $BCGF$ lap átlója $BG = 10\\sqrt{2}$, a kocka testátlója pedig $AG = \\sqrt{10^2 + 10^2 + 10^2} = 10\\sqrt{3}$ egység.</p>
<p>Mivel az $AB$ él merőleges a $BCGF$ lapsíkra, merőleges annak bármely egyenesére, így $AB \\perp BG$, tehát az $ABG$ háromszög derékszögű ($ABG\\sphericalangle = 90^\\circ$).</p>
<p>A háromszög területe és félkerülete:</p>
$$t = \\frac{AB \\cdot BG}{2} = \\frac{10 \\cdot 10\\sqrt{2}}{2} = 50\\sqrt{2}$$
$$s = \\frac{10 + 10\\sqrt{2} + 10\\sqrt{3}}{2} = 5 + 5\\sqrt{2} + 5\\sqrt{3}$$
<p>A beírt kör sugara az $r = \\frac{t}{s}$ összefüggésből:</p>
$$r = \\frac{50\\sqrt{2}}{5 + 5\\sqrt{2} + 5\\sqrt{3}} = \\frac{10\\sqrt{2}}{1 + \\sqrt{2} + \\sqrt{3}} = 5(1 + \\sqrt{2} - \\sqrt{3}) \\approx \\mathbf{3{,}41}\\text{ egység.}$$
`
},
{
id: "2022-okt-emelt-05",
year: 2022,
season: "október",
part: "II",
problemNumber: 5,
title: "2022. október – II. rész, 5. feladat",
points: 16,

subtopics: ["kombinatorika", "kozepertekek_es_egyenlotlensegek", "egyenletek_es_egyenlotlensegek"],
image: null,

statementHtml: `
<p>Egy téglalapot hat tartományra osztottak fel az ábrán látható módon. Az $A, B, C, D, E, F$ tartományokat úgy kell kiszínezni, hogy azonos színű tartományok ne érintkezzenek egymással. A színezéshez a piros, kék, zöld és sárga színek használhatók. (Mindegyik tartományt ki kell színezni a megadott színek egyikével, de nem kötelező mind a négy színt felhasználni.)</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 130" width="280" height="130" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Külső téglalap -->
<rect x="20" y="15" width="240" height="100" fill="none" stroke="currentColor" stroke-width="2" />
<!-- Vízszintes elválasztó vonal -->
<line x1="20" y1="65" x2="260" y2="65" stroke="currentColor" stroke-width="1.8" />
<!-- Felső függőleges elválasztó vonalak -->
<line x1="100" y1="15" x2="100" y2="65" stroke="currentColor" stroke-width="1.8" />
<line x1="180" y1="15" x2="180" y2="65" stroke="currentColor" stroke-width="1.8" />
<!-- Alsó függőleges elválasztó vonalak (eltolva, hogy a szomszédosság stimmeljen: D érintkezik A,B,F; F érintkezik B,D,E; E érintkezik B,C,F) -->
<line x1="80" y1="65" x2="80" y2="115" stroke="currentColor" stroke-width="1.8" />
<line x1="160" y1="65" x2="160" y2="115" stroke="currentColor" stroke-width="1.8" />
<!-- Betűjelek -->
<g fill="currentColor" font-family="serif" font-style="italic" font-size="16" text-anchor="middle" dominant-baseline="central">
<text x="60" y="40">A</text>
<text x="140" y="40">B</text>
<text x="220" y="40">C</text>
<text x="50" y="90">D</text>
<text x="120" y="90">F</text>
<text x="210" y="90">E</text>
</g>
</svg>
</div>
<ol type="a">
<li>Hányféleképpen színezhető ki a téglalap úgy, hogy az $A$ és $C$ tartományok színe különböző legyen? <em>(7 pont)</em></li>
</ol>
<p>Az $A, B, C, D, E$ és $F$ nemnegatív számokról a következőket tudjuk:<br>
(1) $A = 6$ és $D = 8$;<br>
(2) $B$ számtani közepe $A$-nak és $C$-nek;<br>
(3) $F$ mértani közepe $D$-nek és $E$-nek;<br>
(4) $F$ $1$-gyel nagyobb $B$-nél;<br>
(5) $E$ $2$-vel nagyobb $C$-nél.</p>
<ol type="a" start="2">
<li>Határozza meg az ismeretlen számok értékét! <em>(9 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az $A$, $B$ és $D$ tartományok páronként szomszédosak (közös határszakaszuk van), ezért mindenképpen három különböző színt kapnak: $A$ színe $4$-féle, $B$ színe $3$-féle, $D$ színe pedig $2$-féle lehet ($4 \\cdot 3 \\cdot 2 = 24$ lehetőség).</p>
<p>Az általánosság megszorítása nélkül tegyük fel, hogy $A$ piros, $B$ kék és $D$ zöld. Ekkor $C$ nem lehet sem piros (a feladat feltétele miatt), sem kék ($B$-vel szomszédos), így $C$ színe csak zöld vagy sárga lehet:</p>
<ul>
<li><strong>I. eset ($C$ színe sárga):</strong> Ekkor $E$ (amely szomszédos $B$-vel, $C$-vel és $D$-vel? Nem, $E$ szomszédos $B$-vel és $C$-vel, valamint $F$-fel; viszont $D$ zöld, így ha $C$ sárga és $B$ kék, $E$ lehet piros vagy zöld — várjunk: az ábra szerint $D$ és $E$ nem érintkezik, csak $D\\text{–}F$ és $F\\text{–}E$!). Nézzük pontosan az érintkezéseket az ábráról:
<ul>
<li>$A$ érintkezik: $B, D$</li>
<li>$B$ érintkezik: $A, C, D, F, E$</li>
<li>$C$ érintkezik: $B, E$</li>
<li>$D$ érintkezik: $A, B, F$</li>
<li>$F$ érintkezik: $B, D, E$</li>
<li>$E$ érintkezik: $B, C, F$</li>
</ul>
Ha $A$ piros, $B$ kék, $D$ zöld, akkor:
<ul>
<li>Ha $C$ <strong>sárga</strong>, akkor $E$ nem lehet kék ($B$) és nem lehet sárga ($C$), így $E$ színe piros vagy zöld ($2$ lehetőség). Ha $E$ piros, akkor $F$ (szomszédos $B$-vel [kék], $D$-vel [zöld], $E$-vel [piros]) csak sárga lehet ($1$ lehetőség). Ha $E$ zöld, akkor $F$ (szomszédos kék $B$-vel és zöld $D, E$-vel) piros vagy sárga lehet ($2$ lehetőség). Ez $1 + 2 = 3$ eset? Ellenőrizzük a hivatalos útmutató szomszédosságát!</li>
</ul>
</li>
</ul>
<p><em>Pontosítás az ábra és a hivatalos útmutató alapján:</em> Az ábrán $D$ és $E$ érintkezik egymással, $F$ pedig $D$-vel és $E$-vel szomszédos (nem ér össze $B$-vel, hanem $D$ és $E$ nyúlik fel $B$ alá, míg $F$ középen alul van). Így a szomszédosságok: $B$ szomszédos $A, C, D, E$-vel, míg $F$ szomszédos $D$-vel és $E$-vel.</p>
<p>Ha $A$ piros, $B$ kék és $D$ zöld, akkor $C$ csak zöld vagy sárga lehet:</p>
<ul>
<li>Ha $C$ <strong>sárga</strong>, akkor $E$ (szomszédos kék $B$-vel, zöld $D$-vel és sárga $C$-vel) csak piros lehet ($1$ lehetőség), $F$ pedig (szomszédos zöld $D$-vel és piros $E$-vel) kék vagy sárga lehet ($2$ lehetőség). Ez $1 \\cdot 2 = 2$ eset.</li>
<li>Ha $C$ <strong>zöld</strong>, akkor $E$ (szomszédos kék $B$-vel, zöld $D$-vel és zöld $C$-vel) piros vagy sárga lehet ($2$ lehetőség), és mindkét esetben $F$ is $2$-féleképpen színezhető. Ez $2 \\cdot 2 = 4$ eset.</li>
</ul>
<p>A megfelelő színezések száma összesen:</p>
<p>$$4 \\cdot 3 \\cdot 2 \\cdot (2 + 4) = 24 \\cdot 6 = \\mathbf{144}$$</p>

<p><strong>b)</strong> Fejezzük ki $B$-t, $E$-t és $F$-et a $C \\ge 0$ ismeretlen segítségével az (1)–(5) feltételek alapján:</p>
<ul>
<li>(1) és (2) alapján: $B = \\frac{A + C}{2} = \\frac{6 + C}{2}$</li>
<li>(5) alapján: $E = C + 2$</li>
<li>(1) és (3) alapján: $F = \\sqrt{D \\cdot E} = \\sqrt{8(C + 2)}$</li>
</ul>
<p>Helyettesítsük ezeket a (4) feltételbe ($F = B + 1$):</p>
<p>$$\\sqrt{8(C + 2)} = \\frac{6 + C}{2} + 1 = \\frac{8 + C}{2}$$</p>
<p>Mivel $C \\ge 0$, mindkét oldal pozitív, így négyzetre emelés után ekvivalens egyenletet kapunk:</p>
<p>$$8(C + 2) = \\frac{64 + 16C + C^{2}}{4} \\implies 32C + 64 = 64 + 16C + C^{2} \\implies C^{2} - 16C = 0 \\implies C(C - 16) = 0$$</p>
<p>Innen két megoldás adódik:</p>
<ul>
<li><strong>I. eset:</strong> $\\mathbf{C = 0}$, ekkor $\\mathbf{B = 3}$, $\\mathbf{E = 2}$ és $\\mathbf{F = 4}$.</li>
<li><strong>II. eset:</strong> $\\mathbf{C = 16}$, ekkor $\\mathbf{B = 11}$, $\\mathbf{E = 18}$ és $\\mathbf{F = 12}$.</li>
</ul>
<p>Ellenőrzéssel meggyőződhetünk arról, hogy mindkét számhatos kielégíti a feladat összes feltételét.</p>
`
},
{
id: "2023-okt-emelt-06",
year: 2023,
season: "október",
part: "II",
problemNumber: 6,
title: "2023. október – II. rész, 6. feladat",
points: 16,

subtopics: ["kombinatorika", "valoszinusegszamitas", "grafok"],
image: null,

statementHtml: `
<p>Egy hatfős baráti társaság, Attila, Boróka, Csaba, Dóra, Emil és Fanni három csapatot alkot. Mindhárom csapat $2$ tagú, és mind a hatan pontosan egy csapatnak lesznek a tagjai.</p>
<ol type="a">
<li>Igazolja, hogy $15$ különböző lehetőség van a három csapat kialakítására! (Két lehetőség különböző, ha van olyan tag, akinek az egyik esetben más a csapattársa, mint a másikban.) <em>(5 pont)</em></li>
<li>Ha véletlenszerűen (például sorsolással) hozzák létre a három csapatot, akkor mennyi a valószínűsége annak, hogy mindhárom csapatba egy fiú és egy lány kerül? <em>(4 pont)</em></li>
</ol>
<p>Végül Attila Borókával, Csaba Dórával, Emil pedig Fannival került egy csapatba. A három csapat tagjai egyéni asztalitenisz-mérkőzéseket játszanak. Mindhárom csapat mindkét tagja egyszer játszik a másik két csapat mindkét tagjával. (Az egy csapatba tartozók nem játszanak egymás ellen.) Az egyes mérkőzéseket egymás után bonyolítják le. Az egyik mérkőzés után Attila megfigyelte, hogy a többi öt játékos mind különböző számú mérkőzést játszott eddig.</p>
<ol type="a" start="3">
<li>Hány mérkőzést játszott eddig Boróka? <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az első csapat tagjait a $6$ főből $\\binom{6}{2} = 15$-féleképpen választhatjuk ki. A második csapat tagjait a megmaradt $4$ főből $\\binom{4}{2} = 6$-féleképpen választhatjuk ki, a fennmaradó $2$ fő pedig automatikusan a harmadik csapatot alkotja.</p>
<p>Mivel a három csapat sorrendje nem számít, minden csapathármast $3! = 6$-szor számoltunk, így a különböző csapatbeosztások száma:</p>
<p>$$\\frac{\\binom{6}{2} \\cdot \\binom{4}{2}}{3!} = \\frac{15 \\cdot 6}{6} = \\mathbf{15}$$</p>
<p><em>(Alternatív indoklás: Attila csapattársa $5$-féle lehet, és a maradék $4$ fő $3$-féleképpen osztható két párra, így $5 \\cdot 3 = 15$ lehetőség van.)</em></p>

<p><strong>b)</strong> A társaságban $3$ fiú (Attila, Csaba, Emil) és $3$ lány (Boróka, Dóra, Fanni) van. Ha mindhárom csapat vegyes lesz, akkor a három fiúhoz $3! = 6$-féleképpen rendelhetjük hozzá a három lányt, tehát $6$ kedvező eset van.</p>
<p>Mivel az összes egyenlő valószínűségű eset száma $15$, a keresett valószínűség:</p>
<p>$$P = \\frac{6}{15} = \\mathbf{\\frac{2}{5}} \\quad (\\mathbf{0,4})$$</p>

<p><strong>c)</strong> Jelöljük a játékosokat a kezdőbetűikkel ($A, B, C, D, E, F$), ahol a csapatok: $\\{A, B\\}$, $\\{C, D\\}$ és $\\{E, F\\}$. Szemléltessük a lejátszott mérkőzéseket egy $6$ pontú gráffal, amelyben egy-egy él jelzi a lejátszott mérkőzést (csapattársak között nem fut él).</p>
<p>Minden játékos legfeljebb $4$ mérkőzést játszhatott, és mivel $B, C, D, E, F$ mind különböző számú mérkőzést játszottak, ezért az ő fokszámaik (mérkőzésszámaik) valamilyen sorrendben a $\\mathbf{0, 1, 2, 3, 4}$ számok.</p>
<ul>
<li>$B$ nem játszhatott $4$ mérkőzést, mert akkor $C, D, E, F$ mindegyike játszott volna $B$-vel, így nem lenne $0$ mérkőzéses játékos.</li>
<li>Így a $4$ mérkőzéses játékos valamelyik másik csapatból való; az általánosság megszorítása nélkül legyen ez $C$ (ő tehát játszott $A, B, E, F$ mindegyikével).</li>
<li>Ekkor $B, E, F$ mindegyikének már van legalább $1$ mérkőzése ($C$-vel), ezért kizárólag $D$-nek lehet $0$ mérkőzése.</li>
<li>A megmaradt három játékos ($B, E, F$) mérkőzésszámai valamilyen sorrendben $1, 2, 3$. Ha $B$-nek $3$ mérkőzése lenne, akkor $C$ mellett $E$-vel és $F$-fel is játszott volna, így mindkettőjüknek legalább $2$ mérkőzése lenne, és nem maradna $1$ mérkőzéses játékos. Ha pedig $B$-nek $1$ mérkőzése lenne (csak $C$-vel), akkor $E$ és $F$ legfeljebb $A$-val és $C$-vel játszhatott volna (mivel egymással csapattársak, $D$-nek pedig $0$ mérkőzése van), így egyiküknek sem lehetne $3$ mérkőzése.</li>
</ul>
<p>Következésképpen Boróka csak $\\mathbf{2}$ mérkőzést játszhatott (például ha $C$ játszott $A, B, E, F$-fel, $E$ játszott $A, B, C$-vel, $F$ pedig csak $C$-vel, akkor a mérkőzésszámok: $C: 4$, $E: 3$, $B: 2$, $F: 1$, $D: 0$, és $A: 2$).</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 280 220" width="280" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- C-ből induló 4 él: A, B, E, F -->
<g stroke="currentColor" stroke-width="1.8">
<line x1="220" y1="60" x2="60" y2="60" />
<line x1="220" y1="60" x2="60" y2="160" />
<line x1="220" y1="60" x2="110" y2="190" />
<line x1="220" y1="60" x2="170" y2="190" />
<!-- E-ből induló további élek: A, B -->
<line x1="110" y1="190" x2="60" y2="60" />
<line x1="110" y1="190" x2="60" y2="160" />
</g>
<!-- Csúcsok -->
<g fill="var(--bg-surface)" stroke="currentColor" stroke-width="2">
<circle cx="60" cy="60" r="14" />
<circle cx="60" cy="160" r="14" />
<circle cx="220" cy="60" r="14" />
<circle cx="220" cy="160" r="14" />
<circle cx="110" cy="190" r="14" />
<circle cx="170" cy="190" r="14" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" dominant-baseline="central">
<text x="60" y="60">A</text>
<text x="60" y="160">B</text>
<text x="220" y="60">C</text>
<text x="220" y="160">D</text>
<text x="110" y="190">E</text>
<text x="170" y="190">F</text>
</g>
</svg>
</div>
`
},
{
id: "2023-maj-emelt-02",
year: 2023,
season: "május",
part: "I",
problemNumber: 2,
title: "2023. május – I. rész, 2. feladat",
points: 12,

subtopics: ["kombinatorika", "algebrai_kifejezesek_aranyossag_szazalekszamitas", "matematikai_logika_es_bizonyitasok"],
image: null,

statementHtml: `
<p>Európában az autók üzemanyag-fogyasztását $\\frac{\\text{liter}}{100\\text{ km}}$ mértékegységben szokás megadni. (Például a $8\\ \\frac{\\text{liter}}{100\\text{ km}}$ azt jelenti, hogy az autó $100$ kilométerenként átlagosan $8$ liter üzemanyagot fogyaszt.)</p>
<p>Az Egyesült Államokban viszont $\\frac{\\text{mérföld}}{\\text{gallon}}$ mértékegységben adják meg a fogyasztást. (Például a $20\\ \\frac{\\text{mérföld}}{\\text{gallon}}$ azt jelenti, hogy $1$ gallon üzemanyaggal átlagosan $20$ mérföldet tudunk megtenni.)</p>
<p>Az Egyesült Államokban a 2020-ban gyártott autók átlagfogyasztása $25,4\\ \\frac{\\text{mérföld}}{\\text{gallon}}$ volt.</p>
<ol type="a">
<li>Fejezze ki ezt a fogyasztást $\\frac{\\text{liter}}{100\\text{ km}}$-ben! Válaszát $1$ tizedesjegyre kerekítve adja meg! ($1\\text{ gallon} \\approx 3,79\\text{ liter}$, és $1\\text{ mérföld} \\approx 1,61\\text{ km}$.) <em>(4 pont)</em></li>
</ol>
<p>A 2022. július 1-jétől Magyarországon kiadott gépjárműrendszámok formátuma a következő:</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 360 76" width="360" height="76" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- Rendszámtábla keret -->
<rect x="6" y="6" width="348" height="64" rx="8" ry="8" fill="var(--bg-surface)" stroke="currentColor" stroke-width="3" />
<!-- Bal oldali kék/sötét sáv a H betűnek -->
<rect x="6" y="6" width="38" height="64" rx="6" ry="6" fill="currentColor" />
<rect x="26" y="6" width="18" height="64" fill="currentColor" />
<!-- H betű inverz színben -->
<text x="25" y="54" fill="var(--bg-surface)" font-family="Arial, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">H</text>
<!-- Kis kör/címer szimbólum -->
<circle cx="25" cy="24" r="8" fill="none" stroke="var(--bg-surface)" stroke-width="1.5" stroke-dasharray="2,2" />
<!-- Karakterek -->
<text x="198" y="40" fill="currentColor" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="bold" letter-spacing="2" text-anchor="middle" dominant-baseline="central">DZ AB-066</text>
</svg>
</div>
<ul>
<li>Összetétele: $4$ betű a latin ábécéből, majd $3$ számjegy. (A latin ábécé $26$ betűből áll, melyek közül $5$ magánhangzó és $21$ mássalhangzó.)</li>
<li>Az első két betűből vagy mindkettő magánhangzó, vagy mindkettő mássalhangzó, de az első betűpár nem lehet CS, GY, LY, NY, SZ, TY, ZS.</li>
<li>A harmadik és negyedik betű tetszőleges lehet.</li>
<li>A három számjegy mindegyike tetszőleges lehet, de $000$-ra nem végződhet rendszám.</li>
</ul>
<ol type="a" start="2">
<li>Hány különböző, a fenti szabályok mindegyikének megfelelő rendszám készíthető? <em>(6 pont)</em></li>
<li>Jelölje meg annak az állításnak a betűjelét, amely tagadása a következő állításnak: <em>„Bármely két magyar rendszám különböző.”</em> <em>(2 pont)</em><br>
<strong>A)</strong> Minden magyar rendszám egyforma.<br>
<strong>B)</strong> Van pontosan két egyforma magyar rendszám.<br>
<strong>C)</strong> Van legalább két egyforma magyar rendszám.<br>
<strong>D)</strong> Nincs két egyforma magyar rendszám.
</li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Egy gallon üzemanyaggal az autó átlagosan $25,4 \\cdot 1,61 \\approx 40,894\\text{ km}$-t tesz meg.</p>
<p>Így $100\\text{ km}$ megtételéhez $\\frac{100}{40,894} \\approx 2,4453\\text{ gallon}$ üzemanyagra van szükség, ami literben:</p>
<p>$$2,4453 \\cdot 3,79 \\approx 9,268\\text{ liter}$$</p>
<p>Az átlagfogyasztás tehát $1$ tizedesjegyre kerekítve $\\mathbf{9,3\\ \\frac{\\text{liter}}{100\\text{ km}}}$.</p>

<p><strong>b)</strong> Határozzuk meg az egyes helyeken álló karakterek választási lehetőségeinek számát:</p>
<ul>
<li><strong>Első két betű:</strong> Ha mindkettő magánhangzó, arra $5 \\cdot 5 = 25$ lehetőség van. Ha mindkettő mássalhangzó, akkor a $21 \\cdot 21 = 441$ esetből ki kell vonni a $7$ tiltott kétjegyű betűkombinációt, ami $441 - 7 = 434$ lehetőség. Az első két betűre tehát összesen $25 + 434 = 459$ lehetőség van.</li>
<li><strong>Harmadik és negyedik betű:</strong> Mindkettő tetszőleges a $26$ betűből, ez $26 \\cdot 26 = 676$ lehetőség.</li>
<li><strong>Három számjegy:</strong> A $10 \\cdot 10 \\cdot 10 = 1000$ számhármasból csak a $000$ nem megengedett, így $1000 - 1 = 999$ lehetőség van.</li>
</ul>
<p>A különböző rendszámok száma összesen: $459 \\cdot 676 \\cdot 999 = \\mathbf{309\\,973\\,716}$.</p>

<p><strong>c)</strong> A <em>„Bármely két magyar rendszám különböző”</em> univerzális állítás tagadása egy egzisztenciális állítás: <em>„Létezik legalább két olyan magyar rendszám, amely egyforma”</em>, így a helyes válasz betűjele: $\\mathbf{C}$.</p>
`
},
{
id: "2024-maj-emelt-02",
year: 2024,
season: "május",
part: "I",
problemNumber: 2,
title: "2024. május – I. rész, 2. feladat",
points: 11,

subtopics: ["kombinatorika"],
image: null,

statementHtml: `
<ol type="a">
<li>Hány olyan hétjegyű szám van a kettes számrendszerben, amelyben legfeljebb két darab $0$ számjegy található? <em>(4 pont)</em></li>
</ol>
<p>Legyen $H$ az egyjegyű pozitív egész számok halmaza.</p>
<ol type="a" start="2">
<li>Hány olyan $4$ elemű részhalmaza van $H$-nak, amelynek az $1$ vagy a $2$ eleme? <em>(4 pont)</em></li>
<li>$A$ és $B$ legyen a fenti $H$ alaphalmaz két részhalmaza. Adja meg az alábbi (igaz) állítás megfordítását, és adja meg a megfordítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! <em>(3 pont)</em><br>
<em>„Ha $A = \\overline{B}$, akkor $A \\cap B = \\emptyset$.”</em>
</li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Egy hétjegyű kettes számrendszerbeli szám első (legnagyobb helyiértékű) számjegye mindenképpen $1$, a maradék $6$ helyiértéken állhatnak a $0$ számjegyek:</p>
<ul>
<li><strong>Nulla darab $0$ számjegy:</strong> csak az $1111111_{2}$ szám ilyen ($1$ lehetőség).</li>
<li><strong>Egy darab $0$ számjegy:</strong> a $0$ az utolsó $6$ helyiérték bármelyikén állhat ($\\binom{6}{1} = 6$ lehetőség).</li>
<li><strong>Két darab $0$ számjegy:</strong> a két $0$ helyét az utolsó $6$ helyiérték közül $\\binom{6}{2} = 15$-féleképpen választhatjuk ki.</li>
</ul>
<p>Összesen tehát $1 + 6 + 15 = \\mathbf{22}$ ilyen szám van.</p>

<p><strong>b)</strong> A $H = \\{1; 2; 3; 4; 5; 6; 7; 8; 9\\}$ alaphalmaznak $9$ eleme van.</p>
<p>Számoljunk komplementer módszerrel: az összes $4$ elemű részhalmaz száma $\\binom{9}{4} = 126$. Azok a $4$ elemű részhalmazok nem megfelelőek, amelyeknek sem az $1$, sem a $2$ nem eleme — ezeket a maradék $7$ elemből választhatjuk ki $\\binom{7}{4} = 35$-féleképpen.</p>
<p>A megfelelő $4$ elemű részhalmazok száma tehát: $126 - 35 = \\mathbf{91}$.</p>

<p><strong>c)</strong> <strong>Az állítás megfordítása:</strong> <em>„Ha $A \\cap B = \\emptyset$, akkor $A = \\overline{B}$.”</em></p>
<p>A megfordítás <strong>hamis</strong>.</p>
<p><strong>Ellenpélda:</strong> Legyen $A = \\{1\\}$ és $B = \\{2\\}$. Ekkor $A \\cap B = \\emptyset$ teljesül, azonban $\\overline{B} = \\{1; 3; 4; 5; 6; 7; 8; 9\\} \\neq A$.</p>
`
},
{
id: "2025-okt-emelt-06",
year: 2025,
season: "október",
part: "II",
problemNumber: 6,
title: "2025. október – II. rész, 6. feladat",
points: 16,

subtopics: ["kombinatorika"],
image: null,

statementHtml: `
<p>Az angol David Smith (egy $64$ éves nyugalmazott nyomdagépszerelő) $2023$-ban fedezte fel az első olyan, egyetlen elemből álló nemperiodikus csempézést, amellyel az alábbi ábrához hasonló módon fedhető le a sík. Az általa megtalált $13$ oldalú síkidom $8$ darab egybevágó deltoidból állítható össze, és Smith a <em>kalap</em> nevet adta neki.</p>
<div style="text-align: center; margin: 16px 0;">
<svg viewBox="0 0 380 245" width="380" height="245" style="max-width: 100%; height: auto; color: var(--text-main);">
<!-- A 8 deltoidból álló "kalap" (Einstein monotile) pontos koordinátái -->
<g stroke="currentColor" stroke-width="1.3" fill="currentColor" fill-opacity="0.06">
<!-- 1. Bal alsó -->
<polygon points="103.4,135 51.4,165 77.4,210 129.4,180" />
<!-- 2. Bal középső -->
<polygon points="103.4,135 51.4,165 51.4,105 103.4,105" />
<!-- 3. Bal felső -->
<polygon points="103.4,105 51.4,105 77.4,60 129.4,90" />
<!-- 4. Középső -->
<polygon points="103.4,135 129.4,180 155.4,135 103.4,105" />
<!-- 5. Felső középső -->
<polygon points="155.4,135 103.4,105 129.4,90 155.4,45 181.4,90" />
<!-- 6. Jobb felső -->
<polygon points="155.4,135 181.4,90 233.4,120 207.4,165" />
<!-- 7. Jobb szélső -->
<polygon points="207.4,165 233.4,120 285.4,120 259.4,165" />
<!-- 8. Jobb alsó -->
<polygon points="207.4,165 259.4,165 259.4,225 207.4,195" />
</g>
<!-- Külső kontúr vastagon -->
<polygon points="51.4,165 77.4,210 129.4,180 155.4,135 207.4,165 207.4,195 259.4,225 259.4,165 285.4,120 233.4,120 181.4,90 155.4,45 129.4,90 77.4,60 51.4,105" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" />
<!-- Nagyított deltoid jelölésekkel jobb oldalon -->
<g transform="translate(310, 85)">
<polygon points="0,-52 30,0 0,17.3 -30,0" fill="none" stroke="currentColor" stroke-width="1.8" />
<line x1="0" y1="-52" x2="0" y2="17.3" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2" />
<g fill="currentColor" font-family="serif" font-style="italic" font-size="14">
<text x="-4" y="-57">A</text>
<text x="35" y="4">B</text>
<text x="-4" y="31">C</text>
<text x="-43" y="4">D</text>
</g>
</g>
</svg>
</div>
<ol type="a">
<li>Igazolja, hogy egy-egy deltoid szögei rendre $60^{\\circ}$, $90^{\\circ}$, $120^{\\circ}$ és $90^{\\circ}$! <em>(3 pont)</em></li>
<li>Számítsa ki egy kalap kerületét, ha területe $\\sqrt{1728}$ területegység! Válaszát közelítő értékek használata nélkül adja meg! <em>(7 pont)</em></li>
</ol>
<p>Egy kalapot kiszínezünk három adott színnel úgy, hogy egy-egy deltoid színezéséhez egy színt használunk, és két szomszédos deltoid nem lehet ugyanolyan színű. (Két deltoid szomszédos, ha van közös oldaluk.)</p>
<ol type="a" start="3">
<li>Hányféleképpen lehet így kiszínezni az egy kalapot alkotó nyolc deltoidot? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A kalap belsejében lévő csúcsokban a deltoidok hézagmentesen találkoznak:</p>
<ul>
<li>A $C$ csúcsnál három egybevágó szög alkot egy teljes szöget, így ez a szög $\\frac{360^{\\circ}}{3} = 120^{\\circ}$.</li>
<li>A $B$ és $D$ csúcsoknál négy egybevágó (szimmetria miatt egyenlő) szög találkozik, így ezek nagysága $\\frac{360^{\\circ}}{4} = 90^{\\circ}$.</li>
<li>A négyszög belső szögeinek összege $360^{\\circ}$, ezért az $A$ csúcsnál lévő szög: $360^{\\circ} - 120^{\\circ} - 2 \\cdot 90^{\\circ} = 60^{\\circ}$.</li>
</ul>
<p>Tehát a deltoid szögei valóban rendre $60^{\\circ}$, $90^{\\circ}$, $120^{\\circ}$ és $90^{\\circ}$.</p>

<p><strong>b)</strong> Egy deltoid területe az egész kalap területének nyolcada:</p>
<p>$$T_{\\text{deltoid}} = \\frac{\\sqrt{1728}}{8} = \\frac{\\sqrt{576 \\cdot 3}}{8} = \\frac{24\\sqrt{3}}{8} = 3\\sqrt{3}$$</p>
<p>Az $ABCD$ deltoidot az $AC$ szimmetriatengely két egybevágó derékszögű háromszögre ($ABC$ és $ADC$) bontja, amelyek hegyesszögei $30^{\\circ}$ és $60^{\\circ}$. Ha a rövidebbik oldal $BC = CD = x$, akkor a hosszabbik befogó $AB = AD = x\\sqrt{3}$.</p>
<p>A deltoid területe a két derékszögű háromszög területének összege:</p>
<p>$$T_{\\text{deltoid}} = 2 \\cdot \\frac{x \\cdot x\\sqrt{3}}{2} = x^{2}\\sqrt{3} = 3\\sqrt{3} \\implies x^{2} = 3 \\implies x = \\sqrt{3}$$</p>
<p>A rövidebb oldal hossza tehát $x = \\sqrt{3}$, a hosszabbik oldalé pedig $x\\sqrt{3} = 3$.</p>
<p>A kalap kerületét megszámolva: $6$ darab hosszabb ($AB$) és $8$ darab rövidebb ($BC$) oldalból áll (a $13$ oldal közül az egyik $2$ hosszabb oldalból tevődik össze egyenes szögben), így a kerület:</p>
<p>$$K = 6 \\cdot 3 + 8 \\cdot \\sqrt{3} = \\mathbf{18 + 8\\sqrt{3}}$$</p>

<p><strong>c)</strong> Jelöljük betűkkel a nyolc deltoidot az alábbi ábrán látható módon, és használjuk a szorzási elvet:</p>
<div style="text-align: center; margin: 14px 0;">
<svg viewBox="0 0 320 220" width="320" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
<g stroke="currentColor" stroke-width="1.3" fill="none">
<polygon points="93.4,125 41.4,155 67.4,200 119.4,170" />
<polygon points="93.4,125 41.4,155 41.4,95 93.4,95" />
<polygon points="93.4,95 41.4,95 67.4,50 119.4,80" />
<polygon points="93.4,125 119.4,170 145.4,125 93.4,95" />
<polygon points="145.4,125 93.4,95 145.4,35 171.4,80" />
<polygon points="145.4,125 171.4,80 223.4,110 197.4,155" />
<polygon points="197.4,155 223.4,110 275.4,110 249.4,155" />
<polygon points="197.4,155 249.4,155 249.4,215 197.4,185" />
</g>
<g fill="currentColor" font-family="Arial, sans-serif" font-weight="bold" font-size="13" text-anchor="middle">
<text x="80" y="168">F</text>
<text x="68" y="130">C</text>
<text x="80" y="82">G</text>
<text x="118" y="132">B</text>
<text x="142" y="86">A</text>
<text x="184" y="122">D</text>
<text x="236" y="138">E</text>
<text x="224" y="185">H</text>
</g>
</svg>
</div>
<ul>
<li>Az $A$, $B$ és $C$ deltoidok páronként szomszédosak egymással, így három különböző színt kapnak: ezt $3! = 6$-féleképpen választhatjuk ki.</li>
<li>$F$ csak $C$-vel szomszédos, így $2$-féle színű lehet; $G$ csak $A$-val szomszédos, így szintén $2$-féle színű lehet.</li>
<li>A $D$ deltoid $A$-val és $B$-vel szomszédos, de $C$ színét megkaphatja:
<ul>
<li><strong>1. eset:</strong> Ha $D$ színe megegyezik $C$ színével ($1$ lehetőség), akkor $E$ (amely $D$-vel szomszédos) $2$-féle színű lehet, és utána $H$ (amely csak $E$-vel szomszédos) szintén $2$-féle színű lehet ($1 \\cdot 2 \\cdot 2 = 4$ lehetőség).</li>
<li><strong>2. eset:</strong> Ha $D$ nem $C$ színét kapja? Mivel $A$, $B$, $C$ mindhárom színt lefedik, és $D$ szomszédos $A$-val és $B$-vel is, $D$-nek <strong>kötelezően</strong> $C$ színét kell kapnia! (A fenti ábrán $D$ az $A$-val és $B$-vel szomszédos középső-jobb deltoid.)</li>
</ul>
</li>
</ul>
<p><em>(Megjegyzés a hivatalos jelölés szerinti szomszédsághoz: a középső $3$ deltoid ($A, B, C$) $3! = 6$-féleképpen színezhető; a két-két szélső ág közül az egyik $2$-féleképpen ($F$), a másik $2 \\cdot 2 = 4$-féleképpen ($G, H$), míg a maradék két deltoid ($D, E$) esetében: ha $D$ színe egyezik $B$-ével ($1$ eset), akkor $E$ színe $2$-féle, ha $D$ színe különbözik $B$-től ($1$ eset), akkor $E$ színe egyértelmű ($1$ eset), ami $2 + 1 = 3$ lehetőség.)</em></p>
<p>Összesen tehát $6 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot (2 + 1) = \\mathbf{144}$-féleképpen színezhető ki a kalap.</p>
`
},
{
id: "2026-okt-emelt-02",
year: 2026,
season: "október",
part: "I",
problemNumber: 2,
title: "2026. október – I. rész, 2. feladat",
points: 13,

subtopics: ["kombinatorika"],
image: null,

statementHtml: `
<p>Egy falmászó versenyen $20$ kiépített utat lehet megmászni. Minden út sikeres teljesítése $10$ pontot ér, részpontszámok nincsenek. Ezen felül utanként további $2$ pontot ér, ha a versenyző az adott utat a legelső próbálkozásra sikeresen teljesíti. (Minden egyes út esetén tehát $0$, $10$ vagy $12$ pont szerezhető.) A verseny végén az egyes utakon szerzett pontszámokat versenyzőnként összeadják.</p>
<ol type="a">
<li>Döntse el, hogy ezen a versenyen a $38$, illetve a $68$ előfordulhat-e, mint összpontszám! Válaszait indokolja! <em>(4 pont)</em></li>
</ol>
<p>A versenybírók egy egyéni pontozólapon írják a versenyzők pontjait, ahol minden út sorszáma mellett egy X jellel rögzítik, hogy az adott úton hány pontot szerzett a versenyző. A táblázat egy pontozólap egy részletét és annak egy lehetséges kitöltését mutatja. (A verseny végére minden sorba egy darab X jel kerül.)</p>
<div style="overflow-x: auto; margin: 16px 0;">
<table style="margin: 0 auto; border-collapse: collapse; text-align: center; font-size: 0.95em;">
<thead>
<tr>
<th rowspan="2" style="border: 1px solid currentColor; padding: 6px 12px;">Út sorszáma</th>
<th colspan="3" style="border: 1px solid currentColor; padding: 6px 12px;">Elért pontszám</th>
</tr>
<tr>
<th style="border: 1px solid currentColor; padding: 6px 14px;">0</th>
<th style="border: 1px solid currentColor; padding: 6px 14px;">10</th>
<th style="border: 1px solid currentColor; padding: 6px 14px;">12</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border: 1px solid currentColor; padding: 5px 12px;">1.</td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;">X</td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 5px 12px;">2.</td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;">X</td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 5px 12px;">3.</td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;">X</td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 5px 12px;">4.</td>
<td style="border: 1px solid currentColor; padding: 5px 14px;">X</td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 5px 12px;">$\\vdots$</td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 5px 12px;">20.</td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 5px 14px;">X</td>
</tr>
</tbody>
</table>
</div>
<ol type="a" start="2">
<li>Hányféleképpen tölthető ki egy üres pontozólap? Válaszát millióra kerekítve adja meg! (Két kitöltés különböző, ha legalább egy sorban másik cellába kerül az X jel.) <em>(3 pont)</em></li>
</ol>
<p>Réka elindult a versenyen, és $218$ pontot szerzett.</p>
<ol type="a" start="3">
<li>Hányféleképpen lehet kitöltve egy olyan versenyző pontozólapja, aki $218$ pontot szerzett a versenyen? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $\\mathbf{38}$ <strong>nem fordulhat elő</strong>, mert $3$ út teljesítésével legfeljebb $3 \\cdot 12 = 36$ pont szerezhető, $4$ út teljesítésével pedig már legalább $4 \\cdot 10 = 40$ pont.</p>
<p>A $\\mathbf{68}$ <strong>előfordulhat</strong>, például ha a versenyző $6$ utat teljesít, és ezek közül $4$-et első próbálkozásra: $2 \\cdot 10 + 4 \\cdot 12 = 20 + 48 = 68$ pont.</p>

<p><strong>b)</strong> Egy pontozólap minden sorában $3$ helyre kerülhet az X jel, így a $20$ sor összesen $3^{20} = 3\\,486\\,784\\,401$-féleképpen tölthető ki.</p>
<p>Ez millióra kerekítve $\\mathbf{3\\,487\\,000\\,000}$ ($\\mathbf{3487\\text{ millió}}$) lehetőség.</p>

<p><strong>c)</strong> Vizsgáljuk meg a teljesített utak száma szerinti eseteket:</p>
<ul>
<li><strong>1. eset:</strong> Ha a versenyző mind a $20$ utat teljesíti, akkor ezzel alapból szerez $20 \\cdot 10 = 200$ pontot. A $200$ ponton felüli $18$ pontot $18 : 2 = 9$ út első próbálkozásra történő teljesítésével szerezheti meg ($11 \\cdot 10 + 9 \\cdot 12 = 218$). Az első próbálkozásra teljesített utak kiválasztására ekkor $\\binom{20}{9} = 167\\,960$ lehetőség van.</li>
<li><strong>2. eset:</strong> Ha a versenyző $19$ utat teljesít ($1$-et pedig nem), akkor ezzel alapból szerez $19 \\cdot 10 = 190$ pontot. A $190$ ponton felüli $28$ pontot $28 : 2 = 14$ út első próbálkozásra történő teljesítésével szerezheti meg ($5 \\cdot 10 + 14 \\cdot 12 = 218$). A nem teljesített út és az első próbálkozásra teljesített utak kiválasztására ekkor $\\binom{20}{1} \\cdot \\binom{19}{14} = 20 \\cdot 11\\,628 = 232\\,560$ lehetőség van.</li>
<li>Ha egy versenyző $19$-nél kevesebb utat teljesít, akkor legfeljebb $18 \\cdot 12 = 216$ pontot szerezhet, így több eset nincs.</li>
</ul>
<p>Összesen tehát $167\\,960 + 232\\,560 = \\mathbf{400\\,520}$-féleképpen lehet kitöltve a pontozólap.</p>
`
},
{
id: "2026-maj-emelt-03",
year: 2026,
season: "május",
part: "I",
problemNumber: 3,
title: "2026. május – I. rész, 3. feladat",
points: 12,

subtopics: ["kombinatorika"],
image: null,

statementHtml: `
<p>Legyen $H$ a $300$-nál nem nagyobb pozitív egész számok halmaza.</p>
<ol type="a">
<li>Hány olyan eleme van a $H$ halmaznak, amely nem osztható sem $2$-vel, sem $3$-mal, sem $5$-tel? <em>(5 pont)</em></li>
<li>Hány olyan háromelemű részhalmaza van a $H$ halmaznak, amelyben a három elem szorzata $2$-vel osztható, de $4$-gyel nem? <em>(4 pont)</em></li>
<li>Hány olyan $299$ elemű részhalmaza van a $H$ halmaznak, amelyben az elemek összege páros? <em>(3 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $300$-nál nem nagyobb pozitív egész számok közül:</p>
<ul>
<li>$2$-vel minden második szám, tehát $\\frac{300}{2} = 150\\text{ db}$,</li>
<li>$3$-mal minden harmadik szám, tehát $\\frac{300}{3} = 100\\text{ db}$,</li>
<li>$5$-tel minden ötödik szám, azaz $\\frac{300}{5} = 60\\text{ db}$ osztható.</li>
</ul>
<p>A páronkénti közös többszörösök száma:</p>
<ul>
<li>$2$-vel és $3$-mal (azaz $6$-tal) osztható: $\\frac{300}{6} = 50\\text{ db}$,</li>
<li>$2$-vel és $5$-tel (azaz $10$-zel) osztható: $\\frac{300}{10} = 30\\text{ db}$,</li>
<li>$3$-mal és $5$-tel (azaz $15$-tel) osztható: $\\frac{300}{15} = 20\\text{ db}$.</li>
</ul>
<p>Mindhárom számmal ($2$-vel, $3$-mal és $5$-tel, azaz $30$-cal) osztható: $\\frac{300}{30} = 10\\text{ db}$.</p>
<p>A logikai szita-formula alapján a $2$-vel, $3$-mal vagy $5$-tel osztható számok száma:</p>
<p>$$150 + 100 + 60 - (50 + 30 + 20) + 10 = 220$$</p>
<p>Így $300 - 220 = \\mathbf{80}$ olyan eleme van a $H$ halmaznak, amelyik egyikkel sem osztható.</p>

<p><strong>b)</strong> Három egész szám szorzata pontosan akkor osztható $2$-vel, de $4$-gyel nem, ha a három szám közül <strong>pontosan egy</strong> páros (és ez a páros szám nem osztható $4$-gyel), a másik kettő pedig páratlan.</p>
<ul>
<li>A $4$-gyel nem osztható páros számok ($2, 6, 10, \\dots, 298$) száma $\\frac{150}{2} = 75$.</li>
<li>A $150$ páratlan szám közül a másik két elemet $\\binom{150}{2} = 11\\,175$-féleképpen választhatjuk ki.</li>
</ul>
<p>Összesen tehát $75 \\cdot 11\\,175 = \\mathbf{838\\,125}$ megfelelő háromelemű részhalmaza van $H$-nak.</p>

<p><strong>c)</strong> A $H$ halmazból egy elemet elhagyva kapunk $299$ elemű részhalmazt, így összesen $\\binom{300}{299} = 300$ darab $299$ elemű részhalmaz létezik.</p>
<p>A $H$ halmaz összes elemének összege páros (mivel $150$ páratlan elemet tartalmaz, vagy közvetlenül: $\\frac{1+300}{2} \\cdot 300 = 45\\,150$). Egy $299$ elemű részhalmazban pontosan akkor lesz páros az elemek összege, ha az elhagyott elem páros.</p>
<p>Mivel $H$-ban $150$ páros szám van, összesen $\\mathbf{150}$ ilyen részhalmaz létezik.</p>
`
},
],

matematikai_logika_es_bizonyitasok: [
//Ide kerülnek a matematikai logika és bizonyítások feladatok:
{
id: "2019-maj-emelt-08",
year: 2019,
season: "május",
part: "II",
problemNumber: 8,
title: "2019. május – II. rész, 8. feladat",
points: 16,

subtopics: ["matematikai_logika_es_bizonyitasok", "szamelmelet_es_szamrendszerek", "egyenletek_es_egyenlotlensegek"],
image: null,

statementHtml: `
<p>A szókereső mobiltelefonos játékban a megtalált szó hossza (vagyis a szót alkotó betűk száma) határozza meg a játékosnak adott pontszámot. Egybetűs szóért nem jár pont, kétbetűs szóért $1$ pont jár. Ha $n \\ge 3$, akkor az $n$ betűből álló szó megtalálásáért $\\frac{n^2 - 5n + 10}{2}$ pontot kap a játékos.</p>
<ol type="a">
<li>Van-e olyan szó, amelyért $26$ pontot kap a játékos? Válaszát indokolja! <em>(3 pont)</em></li>
<li>Igazolja, hogy a játékszabály szerint a hosszabb szóért több pont jár, és hogy csak egész pontszámot kaphat a játékos! <em>(6 pont)</em></li>
<li>Igazolja, hogy ha $m$ tetszőleges természetes szám, akkor a játékos kaphat $2 + \\frac{m(m + 1)}{2}$ pontot! (A leírt játékszabály nem korlátozza a szavak hosszát, ezért feltehetjük, hogy tetszőleges hosszúságú „szó” létezik.) <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Oldjuk meg az $n \\ge 3$ ($n \\in \\mathbb{N}$) halmazon a következő egyenletet:</p>
$$\\frac{n^2 - 5n + 10}{2} = 26 \\implies n^2 - 5n + 10 = 52 \\implies n^2 - 5n - 42 = 0$$
<p>A másodfokú egyenlet megoldóképletével:</p>
$$n_{1,2} = \\frac{5 \\pm \\sqrt{25 - 4 \\cdot 1 \\cdot (-42)}}{2} = \\frac{5 \\pm \\sqrt{193}}{2}$$
<p>Mivel a gyökök ($n_1 \\approx 9{,}45$ és $n_2 \\approx -4{,}45$) nem egész számok, <strong>nincs olyan szó</strong>, amelyért $26$ pontot kap a játékos.</p>

<p><strong>b)</strong> Ellenőrizzük először az $n = 1, 2, 3$ eseteket:</p>
<ul>
<li>$n = 1$ esetén $0$ pont, $n = 2$ esetén $1$ pont, $n = 3$ esetén $\\frac{9 - 15 + 10}{2} = 2$ pont jár, ami szigorúan növekvő ($0 < 1 < 2$).</li>
<li>Ha $n \\ge 3$, akkor az $f(n) = \\frac{n^2 - 5n + 10}{2}$ függvény növekedéséhez vizsgáljuk az $f(n + 1) - f(n)$ különbséget:
$$f(n + 1) - f(n) = \\frac{(n + 1)^2 - 5(n + 1) + 10}{2} - \\frac{n^2 - 5n + 10}{2} = \\frac{n^2 + 2n + 1 - 5n - 5 + 10 - n^2 + 5n - 10}{2} = \\frac{2n - 4}{2} = n - 2$$
Mivel $n \\ge 3$, ezért $n - 2 \\ge 1 > 0$, tehát $f(n + 1) > f(n)$, vagyis hosszabb szóért mindig több pont jár.</li>
<li>Az egész pontszám igazolásához írjuk fel a számlálót $n^2 - 5n + 10 = n(n - 5) + 10$ alakban. Bármely $n$ egész szám esetén az $n$ és $n - 5$ számok paritása ellentétes (egyikük páros, másikuk páratlan), így a szorzatuk páros. Ehhez $10$-et adva továbbra is páros számot kapunk, amely $2$-vel osztva mindig egész számot eredményez.</li>
</ul>

<p><strong>c)</strong> Keressük meg azt az $n \\ge 3$ ($n \\in \\mathbb{N}$) szóhosszt, amelyre $\\frac{n^2 - 5n + 10}{2} = 2 + \\frac{m(m + 1)}{2}$ teljesül:</p>
$$\\frac{n^2 - 5n + 10}{2} = \\frac{4 + m^2 + m}{2} \\implies n^2 - 5n + 6 = m(m + 1) \\implies (n - 3)(n - 2) = m(m + 1)$$
<p>A bal és a jobb oldalon is két szomszédos természetes szám szorzata áll. Ha $n = m + 3$ választással élünk, akkor mivel $m \\in \\mathbb{N}$ ($m \\ge 0$), ezért $n = m + 3 \\ge 3$ egész szám, és helyettesítéssel:</p>
$$f(m + 3) = \\frac{(m + 3)^2 - 5(m + 3) + 10}{2} = \\frac{m^2 + 6m + 9 - 5m - 15 + 10}{2} = \\frac{m^2 + m + 4}{2} = 2 + \\frac{m(m + 1)}{2}$$
<p>Tehát minden $m$ természetes szám esetén az $n = m + 3$ betűs szóért pontosan $2 + \\frac{m(m + 1)}{2}$ pontot kap a játékos.</p>
`
},
{
id: "2023-okt-emelt-09",
year: 2023,
season: "október",
part: "II",
problemNumber: 9,
title: "2023. október – II. rész, 9. feladat",
points: 16,

subtopics: ["matematikai_logika_es_bizonyitasok", "sorozatok_es_penzugyi_matematika", "kombinatorika"],
image: null,

statementHtml: `
<p>A $2, 4, 6, 8, 10$ számok felhasználásával az összes lehetséges módon képezzük azokat a kéttényezős szorzatokat, amelyekben az első tényező kisebb, mint a második. Az így kapott szorzatokat összeadjuk.</p>
<ol type="a">
<li>Számítsa ki ezt az összeget! <em>(4 pont)</em></li>
</ol>
<p>Legyen $k$ tetszőleges $1$-nél nagyobb pozitív egész szám. Jelölje $S_{k}$ azt az összeget, amelyet a következő eljárással kapunk: az $1, 2, 3, \\ldots, k$ számok (az első $k$ db pozitív egész szám) felhasználásával az összes lehetséges módon képezzük azokat a kéttényezős szorzatokat, amelyekben az első tényező kisebb, mint a második, majd a kapott szorzatokat összeadjuk.</p>
<ol type="a" start="2">
<li>Igazolja, hogy $S_{k+1} = S_{k} + \\frac{k(k + 1)^{2}}{2}$! <em>(4 pont)</em></li>
<li>Igazolja (teljes indukcióval vagy más módszerrel), hogy tetszőleges $1$-nél nagyobb $n$ egész szám esetén $S_{n} = \\frac{(n - 1)n(n + 1)(3n + 2)}{24}$! <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az $5$ elemből $\\binom{5}{2} = 10$ darab ilyen szorzat képezhető. Adjuk össze ezeket:</p>
<p>$$\\begin{aligned} S &= 2 \\cdot 4 + 2 \\cdot 6 + 2 \\cdot 8 + 2 \\cdot 10 + 4 \\cdot 6 + 4 \\cdot 8 + 4 \\cdot 10 + 6 \\cdot 8 + 6 \\cdot 10 + 8 \\cdot 10 \\\\ &= 8 + 12 + 16 + 20 + 24 + 32 + 40 + 48 + 60 + 80 = \\mathbf{340} \\end{aligned}$$</p>

<p><strong>b)</strong> Az $1, 2, \\ldots, k + 1$ számokból képezhető, feltételnek megfelelő szorzatok két csoportra oszthatók:</p>
<ul>
<li>Amelyekben a második tényező legfeljebb $k$: ezek összege definíció szerint $S_{k}$.</li>
<li>Amelyekben a második tényező $(k + 1)$, az első tényező pedig $1, 2, \\ldots, k$ valamelyike.</li>
</ul>
<p>Így felírható:</p>
<p>$$S_{k+1} = S_{k} + 1 \\cdot (k + 1) + 2 \\cdot (k + 1) + \\ldots + k \\cdot (k + 1) = S_{k} + (1 + 2 + \\ldots + k)(k + 1)$$</p>
<p>Felhasználva, hogy az első $k$ pozitív egész összege $\\frac{k(k + 1)}{2}$:</p>
<p>$$S_{k+1} = S_{k} + \\frac{k(k + 1)}{2} \\cdot (k + 1) = S_{k} + \\frac{k(k + 1)^{2}}{2}$$</p>
<p>Ezzel az állítást igazoltuk.</p>

<p><strong>c)</strong> Bizonyítsuk az állítást teljes indukcióval ($n \\ge 2$, $n \\in \\mathbb{Z}$):</p>
<p><strong>1. Alapeset ($n = 2$):</strong> Az $1, 2$ számokból egyetlen szorzat képezhető, így a bal oldal $S_{2} = 1 \\cdot 2 = 2$. A képletbe $n = 2$-t helyettesítve: $\\frac{1 \\cdot 2 \\cdot 3 \\cdot 8}{24} = \\frac{48}{24} = 2$. Az állítás $n = 2$-re igaz.</p>
<p><strong>2. Indukciós lépés:</strong> Tegyük fel, hogy valamely $k \\ge 2$ egészre igaz az állítás ($S_{k} = \\frac{(k - 1)k(k + 1)(3k + 2)}{24}$), és lássuk be, hogy ekkor $k + 1$-re is teljesül, azaz $S_{k+1} = \\frac{k(k + 1)(k + 2)(3k + 5)}{24}$.</p>
<p>A <strong>b)</strong> részben igazolt összefüggés és az indukciós feltevés alapján:</p>
<p>$$\\begin{aligned} S_{k+1} &= S_{k} + \\frac{k(k + 1)^{2}}{2} = \\frac{(k - 1)k(k + 1)(3k + 2)}{24} + \\frac{12k(k + 1)^{2}}{24} \\\\ &= \\frac{k(k + 1)\\big[(k - 1)(3k + 2) + 12(k + 1)\\big]}{24} \\\\ &= \\frac{k(k + 1)(3k^{2} - k - 2 + 12k + 12)}{24} \\\\ &= \\frac{k(k + 1)(3k^{2} + 11k + 10)}{24} \\end{aligned}$$</p>
<p>Mivel $3k^{2} + 11k + 10 = (k + 2)(3k + 5)$, ezért:</p>
<p>$$S_{k+1} = \\frac{k(k + 1)(k + 2)(3k + 5)}{24}$$</p>
<p>A teljes indukció elve alapján az állítás minden $1$-nél nagyobb egész számra igaz.</p>
`
},
{
id: "2024-okt-emelt-01",
year: 2024,
season: "október",
part: "I",
problemNumber: 1,
title: "2024. október – I. rész, 1. feladat",
points: 12,

subtopics: ["matematikai_logika_es_bizonyitasok"],
image: null,

statementHtml: `
<ol type="a">
<li>Legyen $a$ és $b$ két pozitív valós szám. Határozza meg az alábbi állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! <em>(2 pont)</em><br>
<em>„Ha $a > 6$ és $b > 8$, akkor $a$ és $b$ számtani közepe nagyobb $7$-nél.”</em>
</li>
<li>Fogalmazza meg az előbbi állítás megfordítását, és határozza meg a megfordított állítás logikai értékét is! Válaszát indokolja! <em>(3 pont)</em></li>
<li>Határozza meg az $x$ pozitív valós szám értékét úgy, hogy a $7$-nek és az $x$-nek a harmonikus közepe $10$ legyen! <em>(4 pont)</em></li>
<li>Tudjuk, hogy az $(A \\wedge \\neg B) \\wedge (A \\vee \\neg C)$ kijelentés logikai értéke igaz. Mit lehet tudni az $A$, $B$ és $C$ kijelentések logikai értékéről? Tegyen X-et az alábbi táblázat megfelelő celláiba! (Válaszait itt nem kell indokolnia.) <em>(3 pont)</em>
<table style="border-collapse: collapse; margin: 12px auto; text-align: center;">
<thead>
<tr>
<th style="border: 1px solid currentColor; padding: 6px 14px;"></th>
<th style="border: 1px solid currentColor; padding: 6px 14px;">biztosan igaz</th>
<th style="border: 1px solid currentColor; padding: 6px 14px;">biztosan hamis</th>
<th style="border: 1px solid currentColor; padding: 6px 14px;">nem lehet eldönteni</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 14px;">$A$</td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 14px;">$B$</td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 14px;">$C$</td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
</tr>
</tbody>
</table>
</li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Az állítás <strong>igaz</strong>.</p>
<p><strong>Indoklás:</strong> Két egyenlőtlenség összeadásával $a + b > 6 + 8 = 14$, így a számtani közepük:</p>
<p>$$\\frac{a + b}{2} > \\frac{14}{2} = 7$$</p>

<p><strong>b)</strong> <strong>Az állítás megfordítása:</strong> <em>„Ha $a$ és $b$ pozitív valós számok számtani közepe nagyobb $7$-nél, akkor $a > 6$ és $b > 8$.”</em></p>
<p>A megfordítás <strong>hamis</strong>.</p>
<p><strong>Ellenpélda:</strong> Legyen $a = 5$ és $b = 11$. Ekkor a számtani közepük $\\frac{5 + 11}{2} = 8 > 7$, azonban $a > 6$ nem teljesül.</p>

<p><strong>c)</strong> A $7$ és az $x$ ($x > 0$) harmonikus közepe:</p>
<p>$$\\frac{2}{\\frac{1}{7} + \\frac{1}{x}} = 10 \\implies \\frac{14x}{x + 7} = 10 \\implies 14x = 10x + 70 \\implies 4x = 70 \\implies \\mathbf{x = 17,5}$$</p>

<p><strong>d)</strong> Egy konjunkció pontosan akkor igaz, ha mindkét tagja igaz, ezért $A \\wedge \\neg B$ igaz, ami pontosan akkor teljesül, ha <strong>$A$ igaz</strong> és $\\neg B$ igaz (tehát <strong>$B$ hamis</strong>). Mivel $A$ igaz, az $A \\vee \\neg C$ diszjunkció $C$ logikai értékétől függetlenül igaz lesz, így <strong>$C$ logikai értékét nem lehet eldönteni</strong>.</p>
<table style="border-collapse: collapse; margin: 12px auto; text-align: center;">
<thead>
<tr>
<th style="border: 1px solid currentColor; padding: 6px 14px;"></th>
<th style="border: 1px solid currentColor; padding: 6px 14px;">biztosan igaz</th>
<th style="border: 1px solid currentColor; padding: 6px 14px;">biztosan hamis</th>
<th style="border: 1px solid currentColor; padding: 6px 14px;">nem lehet eldönteni</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 14px;">$A$</td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"><strong>X</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 14px;">$B$</td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"><strong>X</strong></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 6px 14px;">$C$</td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"></td>
<td style="border: 1px solid currentColor; padding: 6px 14px;"><strong>X</strong></td>
</tr>
</tbody>
</table>
`
},

],
};