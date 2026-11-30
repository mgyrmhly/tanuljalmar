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