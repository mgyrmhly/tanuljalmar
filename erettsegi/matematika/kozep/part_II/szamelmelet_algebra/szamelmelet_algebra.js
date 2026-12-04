const TOPIC_PROBLEMS = {

szamelmelet_es_szamrendszerek: [
//Ide jönnek a Számelmélet és számrendszerek feladatok:
],

valos_szamok_hatvany_gyok_logaritmus: [
//Ide jönnek a Valós számok hatvány gyök logaritmus feladatok:
],

algebrai_kifejezesek_aranyossag_szazalekszamitas: [
//Ide jönnek az Algebrai kifejezések arányosság százalékszámítás feladatok:
{
            id: "2025-okt-kozep-17",
            year: 2025,
            season: "október",
            part: "II/B",
            problemNumber: 17,
            title: "2025. október – II/B rész, 17. feladat",
            points: 17,

            subtopics: ["algebrai_kifejezesek_aranyossag_szazalekszamitas", "halmazok"],
            image: null,

            statementHtml: `
                <p>Egy szemüvegeket árusító bolt egy akció során a szemüvegkeretek árából annyi százalék kedvezményt ad, ahány éves a vásárló.</p>
                <ol type="a">
                    <li>Mennyit fizet egy $30\\,000\\text{ Ft}$-os szemüvegkeretért egy $37$ éves vásárló az akció során? <em>(2 pont)</em></li>
                    <li>Hány éves az a vásárló, aki az akció során egy $30\\,000\\text{ Ft}$-os szemüvegkeretért $16\\,500\\text{ Ft}$-ot fizet? <em>(3 pont)</em></li>
                </ol>
                <p>Péter nagymamája háromszor annyi éves, mint Péter. Ha mindketten egy-egy $30\\,000\\text{ Ft}$-os szemüvegkeretet vásárolnának meg az akció során, akkor Péter háromszor annyit fizetne a keretért, mint a nagymamája.</p>
                <ol type="a" start="3">
                    <li>Hány éves Péter, és hány éves a nagymamája? <em>(7 pont)</em></li>
                </ol>
                <p>Egy $32$ fős végzős osztályba járó fiúk és lányok számának aránya $5 : 3$. Az osztály tanulói közül $11$-en szemüvegesek, köztük $7$ fiú. A matematikaérettségi napján az összes tanuló között $3$ olyan van, aki nem töltötte be a $18.$ életévét, mindhárman lányok, egyikük szemüveges.</p>
                <ol type="a" start="4">
                    <li>Hány olyan lány jár az osztályba, aki nem szemüveges és betöltötte a $18.$ életévét? <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A $37$ éves vásárló $37\\%$-os kedvezményt kap, így az eredeti ár $100\\% - 37\\% = 63\\%$-át fizeti ki:</p>
                <p>$$30\\,000 \\cdot 0,63 = \\mathbf{18\\,900\\text{ Ft}}$$</p>

                <p><strong>b)</strong> A vásárló által fizetett összeg az eredeti ár hány százaléka:</p>
                <p>$$\\frac{16\\,500}{30\\,000} \\cdot 100\\% = 55\\%$$</p>
                <p>A kedvezmény mértéke $100\\% - 55\\% = 45\\%$, tehát a vásárló $\\mathbf{45\\text{ éves}}$.</p>

                <p><strong>c)</strong> Jelölje Péter életkorát $p$, ekkor a nagymamája életkora $3p$. A szöveg alapján felírható egyenlet:</p>
                <p>$$30\\,000 \\cdot \\left(1 - \\frac{p}{100}\\right) = 3 \\cdot 30\\,000 \\cdot \\left(1 - \\frac{3p}{100}\\right)$$</p>
                <p>Egyszerűsítve $30\\,000$-rel és szorozva $100$-zal:</p>
                <p>$$100 - p = 300 - 9p \\Rightarrow 8p = 200 \\Rightarrow \\mathbf{p = 25}$$</p>
                <p>Tehát Péter $\\mathbf{25\\text{ éves}}$, a nagymamája pedig $3 \\cdot 25 = \\mathbf{75\\text{ éves}}$. (Ellenőrzés: Péter $30\\,000 \\cdot 0,75 = 22\\,500\\text{ Ft}$-ot, a nagymamája $30\\,000 \\cdot 0,25 = 7500\\text{ Ft}$-ot fizet, ami valóban harmada Péter kiadásának.)</p>

                <p><strong>d)</strong> Az osztály $32$ tanulója $5 : 3$ arányban oszlik meg fiúkra és lányokra, így egy egység $32 : (5 + 3) = 4$ fő. Tehát az osztályban $5 \\cdot 4 = 20$ fiú és $3 \\cdot 4 = 12$ lány van.</p>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 380 175" width="360" height="166" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <rect x="10" y="10" width="360" height="155" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" />
                        <line x1="10" y1="45" x2="370" y2="45" stroke="currentColor" stroke-width="1.3" />
                        <line x1="10" y1="85" x2="370" y2="85" stroke="currentColor" stroke-width="1.3" />
                        <line x1="10" y1="125" x2="370" y2="125" stroke="currentColor" stroke-width="1.3" />
                        <line x1="150" y1="10" x2="150" y2="165" stroke="currentColor" stroke-width="1.3" />
                        <line x1="260" y1="10" x2="260" y2="165" stroke="currentColor" stroke-width="1.3" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
                            <text x="80" y="32" font-weight="bold">Lányok (12 fő)</text>
                            <text x="205" y="32" font-weight="bold">Szemüveges</text>
                            <text x="315" y="32" font-weight="bold">Nem szemüveges</text>
                            <text x="80" y="70">18 év alatti (3)</text>
                            <text x="205" y="70">1</text>
                            <text x="315" y="70">2</text>
                            <text x="80" y="110">18 év feletti (9)</text>
                            <text x="205" y="110">3</text>
                            <text x="315" y="110" font-weight="bold">6</text>
                            <text x="80" y="150" font-weight="bold">Összesen</text>
                            <text x="205" y="150">4</text>
                            <text x="315" y="150">8</text>
                        </g>
                    </svg>
                </div>
                <p>A $11$ szemüveges tanulóból $7$ fiú, így $11 - 7 = 4$ lány szemüveges, és $12 - 4 = 8$ lány nem szemüveges. A $3$ darab $18$ év alatti lány közül $1$ szemüveges, tehát $3 - 1 = 2$ lány nem szemüveges és $18$ év alatti. Így a nem szemüveges, $18.$ életévüket betöltött lányok száma: $8 - 2 = \\mathbf{6}$.</p>
            `
        },
],

egyenletek_es_egyenlotlensegek: [
//Ide jönnek az Egyenletek és egyenlőtlenségek feladatok:
{
            id: "2025-maj-kozep-13",
            year: 2025,
            season: "május",
            part: "II/A",
            problemNumber: 13,
            title: "2025. május – II/A rész, 13. feladat",
            points: 11,

            subtopics: ["egyenletek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(5 pont)</em>
                        <p>$$\\frac{x+8}{20} + \\frac{x-5}{25} = 2$$</p>
                    </li>
                    <li>Egy téglalap egyik oldala $48\\text{ cm}$-rel hosszabb, mint a másik oldala. A téglalap területe $2025\\text{ cm}^2$. Számítsa ki a téglalap kerületét! <em>(6 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Szorozzuk meg az egyenlet mindkét oldalát a nevezők legkisebb közös többszörösével, $100$-zal:</p>
                <p>$$5(x + 8) + 4(x - 5) = 200$$</p>
                <p>A zárójelek felbontása és összevonás után:</p>
                <p>$$5x + 40 + 4x - 20 = 200 \\Rightarrow 9x + 20 = 200 \\Rightarrow 9x = 180 \\Rightarrow \\mathbf{x = 20}$$</p>
                <p>Ellenőrzés: $\\frac{20+8}{20} + \\frac{20-5}{25} = \\frac{28}{20} + \\frac{15}{25} = 1,4 + 0,6 = 2$, tehát $x = 20$ megoldás.</p>

                <p><strong>b)</strong> Jelölje a téglalap rövidebb oldalának hosszát $a$ ($a > 0$), ekkor a hosszabbik oldal $a + 48$. A területre felírható egyenlet:</p>
                <p>$$a(a + 48) = 2025 \\Rightarrow a^2 + 48a - 2025 = 0$$</p>
                <p>A másodfokú egyenlet megoldóképletével:</p>
                <p>$$a_{1,2} = \\frac{-48 \\pm \\sqrt{48^2 - 4 \\cdot 1 \\cdot (-2025)}}{2} = \\frac{-48 \\pm \\sqrt{2304 + 8100}}{2} = \\frac{-48 \\pm 102}{2}$$</p>
                <p>Innen $a_1 = 27$ és $a_2 = -75$ (ez utóbbi negatív, így nem megoldása a geometriai feladatnak). A téglalap oldalai $27\\text{ cm}$ és $27 + 48 = 75\\text{ cm}$, kerülete pedig:</p>
                <p>$$K = 2 \\cdot (27 + 75) = \\mathbf{204\\text{ cm}}$$</p>
            `
        },
{
            id: "2026-okt-kozep-13",
            year: 2026,
            season: "október",
            part: "II/A",
            problemNumber: 13,
            title: "2026. október – II/A rész, 13. feladat",
            points: 12,

            subtopics: ["egyenletek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <p>Oldja meg az alábbi egyenleteket a valós számok halmazán!</p>
                <ol type="a">
                    <li>$\\frac{3x+4}{5} - \\frac{x+5}{6} = 3$ <em>(5 pont)</em></li>
                    <li>$\\sqrt{2x+7} = x - 4$ <em>(7 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Szorozzuk meg az egyenlet mindkét oldalát a közös nevezővel, $30$-cal:</p>
                <p>$$6(3x + 4) - 5(x + 5) = 90$$</p>
                <p>A zárójelek felbontása és összevonás után:</p>
                <p>$$18x + 24 - 5x - 25 = 90 \\Rightarrow 13x - 1 = 90 \\Rightarrow 13x = 91 \\Rightarrow \\mathbf{x = 7}$$</p>
                <p>Ellenőrzés: $\\frac{3 \\cdot 7 + 4}{5} - \\frac{7 + 5}{6} = \\frac{25}{5} - \\frac{12}{6} = 5 - 2 = 3$, tehát $x = 7$ megoldás.</p>

                <p><strong>b)</strong> A négyzetgyök értelmezési tartománya miatt $2x + 7 \\ge 0$ ($x \\ge -3,5$), a négyzetgyök nemnegatív értéke miatt pedig $x - 4 \\ge 0$, azaz $x \\ge 4$. Ezen a feltételen belül négyzetre emelve:</p>
                <p>$$2x + 7 = (x - 4)^2 \\Rightarrow 2x + 7 = x^2 - 8x + 16$$</p>
                <p>Nullára rendezve:</p>
                <p>$$x^2 - 10x + 9 = 0$$</p>
                <p>A másodfokú egyenlet gyökei $x_1 = 9$ és $x_2 = 1$. Mivel $x \\ge 4$ feltételnek csak az $x = 9$ felel meg (behelyettesítéssel is ellenőrizve: $\\sqrt{25} = 5 = 9 - 4$, míg $x = 1$-re $\\sqrt{9} = 3 \\neq -3$), az egyenlet egyetlen valós megoldása: $\\mathbf{x = 9}$.</p>
            `
        },
{
            id: "2026-maj-kozep-13",
            year: 2026,
            season: "május",
            part: "II/A",
            problemNumber: 13,
            title: "2026. május – II/A rész, 13. feladat",
            points: 11,

            subtopics: ["egyenletek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(5 pont)</em>
                        <p>$$(x+3)^2 + 2(x+3) = 80$$</p>
                    </li>
                    <li>Két pozitív szám összege $15$. Ha a kisebb szám háromszorosához hozzáadjuk a nagyobb szám kétszeresét, akkor ugyanazt az értéket kapjuk, mintha a nagyobb szám háromszorosából kivonjuk a kisebb szám kétszeresét. Határozza meg ezt a két számot! <em>(6 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Vezessük be az $a = x + 3$ új ismeretlent (vagy bontsuk fel a zárójeleket: $x^2 + 8x - 65 = 0$). Az új ismeretlennel az egyenlet:</p>
                <p>$$a^2 + 2a - 80 = 0$$</p>
                <p>A másodfokú egyenlet megoldóképletével $a_1 = 8$ és $a_2 = -10$. Ebből vissz helyettesítve:</p>
                <ul>
                    <li>$x_1 + 3 = 8 \\Rightarrow \\mathbf{x_1 = 5}$</li>
                    <li>$x_2 + 3 = -10 \\Rightarrow \\mathbf{x_2 = -13}$</li>
                </ul>
                <p>Behelyettesítéssel ellenőrizve mindkét valós szám megoldása az eredeti egyenletnek.</p>

                <p><strong>b)</strong> Jelölje a kisebb számot $x$, a nagyobb számot $y$ ($0 < x < y$). A feltételek alapján az alábbi egyenletrendszert írhatjuk fel:</p>
                <p>$$\\begin{cases} x + y = 15 \\\\ 3x + 2y = 3y - 2x \\end{cases}$$</p>
                <p>A második egyenletet rendezve $5x = y$ adódik. Ezt az első egyenletbe helyettesítve:</p>
                <p>$$x + 5x = 15 \\Rightarrow 6x = 15 \\Rightarrow \\mathbf{x = 2,5}$$</p>
                <p>Ebből a nagyobb szám: $y = 5 \\cdot 2,5 = \\mathbf{12,5}$. Ellenőrzés: $2,5 + 12,5 = 15$, valamint $3 \\cdot 2,5 + 2 \\cdot 12,5 = 32,5$ és $3 \\cdot 12,5 - 2 \\cdot 2,5 = 32,5$. A két keresett szám a $\\mathbf{2,5}$ és a $\\mathbf{12,5}$.</p>
            `
        },
],

kozepertekek_es_egyenlotlensegek: [
//Ide jönnek a Középérték és egyenlőtlenségek feladatok:
],

};