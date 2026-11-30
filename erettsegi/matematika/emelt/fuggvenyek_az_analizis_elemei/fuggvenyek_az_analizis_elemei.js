const TOPIC_PROBLEMS = {
    
    analizis_elemei: [
        //Ide jönnek az analízis elemei feladatok:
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
    ],

    fuggvenytan: [
        //Ide jönnek a függvénytan feladatok:
    ],

    sorozatok_es_penzugyi_matematika: [
        //Ide jönnek a sorozatok és pénzügyi matematika feladatok:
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