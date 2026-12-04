const TOPIC_PROBLEMS = {

elemi_geometria_es_geometriai_transzformaciok: [
//Ide jönnek az elemi geometriai és geometriai transzformációk feladatok:
],

sikbeli_es_terbeli_alakzatok: [
//Ide jönnek a síkbeli és térbeli alakzatok feladatok:
],

vektorok_es_koordinatageometria: [
//Ide jönnek a vektorok és koordinátageometria feladatok:
{
            id: "2026-okt-kozep-16",
            year: 2026,
            season: "október",
            part: "II/B",
            problemNumber: 16,
            title: "2026. október – II/B rész, 16. feladat",
            points: 17,

            subtopics: ["vektorok_es_koordinatageometria"],
            image: null,

            statementHtml: `
                <p>Az $ABO$ háromszög csúcsai a koordináta-rendszerben: $A(8; 0)$, $B(0; 6)$, az $O$ csúcs pedig az origó.</p>
                <ol type="a">
                    <li>Számítsa ki az $OAB$ háromszögben a $B$ csúcsnál lévő belső szög nagyságát! <em>(2 pont)</em></li>
                    <li>Írja fel az $A$ és $B$ pontokra illeszkedő egyenes egyenletét! <em>(3 pont)</em></li>
                    <li>Írja fel az $OAB$ háromszög köré írt kör egyenletét! <em>(6 pont)</em></li>
                </ol>
                <p>A $C(0; 3)$ ponton keresztül párhuzamost húzunk az $x$ tengellyel. Ez az egyenes az $AB$ szakaszt a $D$ pontban metszi. Az $OADC$ derékszögű trapézt megforgatjuk az $x$ tengely körül.</p>
                <ol type="a" start="4">
                    <li>Számítsa ki az így kapott forgástest térfogatát! <em>(6 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Az $OAB$ háromszög az $O$ csúcsnál derékszögű, befogói $OA = 8$ és $OB = 6$. A $B$ csúcsnál lévő $\\beta$ szögre:</p>
                <p>$$\\text{tg}\\,\\beta = \\frac{8}{6} = \\frac{4}{3} \\Rightarrow \\beta \\approx \\mathbf{53,1^\\circ}$$</p>

                <p><strong>b)</strong> Az egyenes az $y$ tengelyt a $B(0; 6)$ pontban metszi, így tengelymetszete $b = 6$, meredeksége pedig $m = \\frac{0 - 6}{8 - 0} = -\\frac{3}{4} = -0,75$. Az egyenes egyenlete:</p>
                <p>$$\\mathbf{y = -0,75x + 6} \\quad (\\text{vagy } 3x + 4y = 24)$$</p>

                <p><strong>c)</strong> Mivel az $OAB$ háromszög derékszögű, a Thalész-tétel megfordítása miatt a köré írt kör középpontja az $AB$ átfogó $F$ felezőpontja:</p>
                <p>$$F\\left(\\frac{8 + 0}{2}; \\frac{0 + 6}{2}\\right) = F(4; 3)$$</p>
                <p>Az átfogó hossza Pitagorasz-tétellel $AB = \\sqrt{8^2 + 6^2} = 10$, így a kör sugara $r = 5$. A köré írt kör egyenlete:</p>
                <p>$$\\mathbf{(x - 4)^2 + (y - 3)^2 = 25}$$</p>

                <p><strong>d)</strong> A $C(0; 3)$ az $OB$ befogó felezőpontja, így az $x$ tengellyel párhuzamos egyenes az $AB$ szakaszt a $D(4; 3)$ felezőpontjában metszi (középvonal). Az $OADC$ derékszögű trapéz $x$ tengely körüli megforgatásakor egy $r = 3$ sugarú, $m_1 = 4$ magasságú egyenes körhenger és egy $r = 3$ sugarú, $m_2 = 4$ magasságú egyenes körkúp egyesítése keletkezik:</p>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 320 190" width="300" height="178" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <line x1="20" y1="150" x2="300" y2="150" stroke="currentColor" stroke-width="1.3" />
                        <line x1="45" y1="175" x2="45" y2="15" stroke="currentColor" stroke-width="1.3" />
                        <polygon points="45,150 245,150 145,82.5 45,82.5" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8" />
                        <line x1="45" y1="15" x2="245" y2="150" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" />
                        <circle cx="45" cy="150" r="3" fill="currentColor" />
                        <circle cx="245" cy="150" r="3" fill="currentColor" />
                        <circle cx="45" cy="15" r="3" fill="currentColor" />
                        <circle cx="45" cy="82.5" r="3" fill="currentColor" />
                        <circle cx="145" cy="82.5" r="3" fill="currentColor" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
                            <text x="35" y="166" font-style="italic">O</text>
                            <text x="245" y="168" text-anchor="middle" font-style="italic">A(8; 0)</text>
                            <text x="53" y="22" font-style="italic">B(0; 6)</text>
                            <text x="37" y="86" text-anchor="end" font-style="italic">C</text>
                            <text x="153" y="79" font-style="italic">D(4; 3)</text>
                            <text x="292" y="165" font-style="italic">x</text>
                            <text x="32" y="24" font-style="italic">y</text>
                        </g>
                    </svg>
                </div>
                <p>A forgástest térfogata:</p>
                <p>$$V = V_{\\text{henger}} + V_{\\text{kúp}} = 3^2 \\cdot \\pi \\cdot 4 + \\frac{3^2 \\cdot \\pi \\cdot 4}{3} = 36\\pi + 12\\pi = \\mathbf{48\\pi} \\approx \\mathbf{150,8\\text{ térfogategység}}$$</p>
            `
        },
],

trigonometria: [
//Ide jönnek a trigonometria feladatok:
{
            id: "2025-maj-kozep-14",
            year: 2025,
            season: "május",
            part: "II/A",
            problemNumber: 14,
            title: "2025. május – II/A rész, 14. feladat",
            points: 13,

            subtopics: ["trigonometria"],
            image: null,

            statementHtml: `
                <p>Az $ABCD$ négyszögben $AB = 12\\text{ cm}$, $BC = 15\\text{ cm}$, $BD = 20\\text{ cm}$. Az $A$ csúcsnál lévő belső szög derékszög, továbbá $DBC\\sphericalangle = 63^\\circ$ (az ábrának megfelelően).</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 280 245" width="260" height="227" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <polygon points="40,210 175,210 245,75 40,35" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                        <line x1="40" y1="35" x2="175" y2="210" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4" />
                        <path d="M 40 190 L 60 190 L 60 210" fill="none" stroke="currentColor" stroke-width="1.4" />
                        <circle cx="50" cy="200" r="1.8" fill="currentColor" />
                        <path d="M 145 210 A 30 30 0 0 1 189 183" fill="none" stroke="currentColor" stroke-width="1.4" />
                        <path d="M 155 184 A 32 32 0 0 1 190 181" fill="none" stroke="currentColor" stroke-width="1.4" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="14">
                            <text x="28" y="222" font-style="italic">A</text>
                            <text x="180" y="222" font-style="italic">B</text>
                            <text x="252" y="75" font-style="italic">C</text>
                            <text x="28" y="32" font-style="italic">D</text>
                            <text x="107" y="228" text-anchor="middle">12 cm</text>
                            <text x="218" y="152" text-anchor="start">15 cm</text>
                            <text x="115" y="118" text-anchor="start">20 cm</text>
                            <text x="163" y="201" font-style="italic">β</text>
                            <text x="172" y="172">63°</text>
                        </g>
                    </svg>
                </div>
                <ol type="a">
                    <li>Számítsa ki a négyszög $B$ csúcsnál lévő belső szögének ($\\beta$) nagyságát! <em>(3 pont)</em></li>
                    <li>Számítsa ki a négyszög $AD$ és $CD$ oldalának hosszát, valamint a négyszög területét! <em>(8 pont)</em></li>
                    <li>Határozza meg az alábbi állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! <em>(2 pont)</em>
                        <p><em>Ha egy négyszög átlói felezik egymást, akkor a négyszög rombusz.</em></p>
                    </li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Az $ABD$ derékszögű háromszögben a $B$ csúcsnál lévő szög koszinusza:</p>
                <p>$$\\cos(ABD\\sphericalangle) = \\frac{12}{20} = 0,6 \\Rightarrow ABD\\sphericalangle \\approx 53,13^\\circ$$</p>
                <p>Így a négyszög $B$ csúcsnál lévő szöge:</p>
                <p>$$\\beta = 53,13^\\circ + 63^\\circ \\approx \\mathbf{116,1^\\circ}$$</p>

                <p><strong>b)</strong> Az $ABD$ derékszögű háromszögben Pitagorasz-tétellel:</p>
                <p>$$AD = \\sqrt{20^2 - 12^2} = \\sqrt{256} = \\mathbf{16\\text{ cm}}$$</p>
                <p>A $DBC$ háromszögben a koszinusztételt alkalmazva a $CD$ oldalra:</p>
                <p>$$CD^2 = 20^2 + 15^2 - 2 \\cdot 20 \\cdot 15 \\cdot \\cos 63^\\circ \\approx 625 - 272,39 = 352,61 \\Rightarrow CD \\approx \\mathbf{18,8\\text{ cm}}$$</p>
                <p>A négyszög területe a két rész-háromszög területének összege:</p>
                <p>$$T_{ABD} = \\frac{12 \\cdot 16}{2} = 96\\text{ cm}^2, \\qquad T_{DBC} = \\frac{20 \\cdot 15 \\cdot \\sin 63^\\circ}{2} \\approx 133,65\\text{ cm}^2$$</p>
                <p>$$T_{ABCD} = 96 + 133,65 \\approx \\mathbf{230\\text{ cm}^2}$$</p>

                <p><strong>c)</strong> Az állítás <strong>hamis</strong>. Ha egy négyszög átlói felezik egymást, akkor a négyszög paralelogramma, de nem feltétlenül rombusz (ellenpélda: bármely olyan téglalap vagy paralelogramma, amelynek szomszédos oldalai különböző hosszúságúak, illetve átlói nem merőlegesek egymásra).</p>
            `
        },
],

kerulet_terulet_felszin_terfogat: [
//Ide kerülnek a kerület terület felszín térfogat feladatok:
{
            id: "2025-maj-kozep-17",
            year: 2025,
            season: "május",
            part: "II/B",
            problemNumber: 17,
            title: "2025. május – II/B rész, 17. feladat",
            points: 17,

            subtopics: ["kerulet_terulet_felszin_terfogat"],
            image: null,

            statementHtml: `
                <p>Több mint $60$ éves Magyarország egyik kedvelt desszertje, a csokoládéval bevont túrórúd. Az egyik automatába $300\\text{ Ft}$-ot kell bedobni, ha egy ilyen terméket vásárolunk. A gép csak $100\\text{ Ft}$-os és $50\\text{ Ft}$-os érméket fogad el.</p>
                <ol type="a">
                    <li>Hányféleképpen lehet ilyen érmékből $300\\text{ Ft}$-ot bedobni az automatába, ha a bedobás sorrendje is számít? (Az azonos címletű érméket nem különböztetjük meg egymástól.) <em>(6 pont)</em></li>
                </ol>
                <p>Anna $2$ darab tejcsokoládé és $4$ darab étcsokoládé bevonatú desszertet vásárolt. A hat desszert közül Balázs véletlenszerűen kiválaszt hármat (visszatevés nélkül).</p>
                <ol type="a" start="2">
                    <li>Mennyi a valószínűsége annak, hogy egy darab tejcsokoládé és két darab étcsokoládé bevonatú desszertet választ ki Balázs? <em>(4 pont)</em></li>
                </ol>
                <p>A desszert készítésekor egy $18\\text{ mm}$ átmérőjű, $100\\text{ mm}$ hosszúságú lehűtött túróhenger köré csokoládébevonatot dermesztenek. A kész desszert alakja egy $20\\text{ mm} \\times 10\\text{ mm} \\times 102\\text{ mm}$ méretű téglatest és egy $20\\text{ mm}$ átmérőjű, $102\\text{ mm}$ hosszúságú félhenger egyesítésének tekinthető. (A jobb oldali ábrán a desszert keresztmetszeti rajza látható.)</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 430 165" width="410" height="157" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <path d="M 20 85 A 38 38 0 0 1 96 85 L 265 42 A 38 38 0 0 1 312 65 L 312 90 L 96 135 L 20 112 Z" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                        <line x1="96" y1="85" x2="96" y2="135" stroke="currentColor" stroke-width="1.6" />
                        <line x1="20" y1="85" x2="96" y2="85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
                        <line x1="96" y1="85" x2="312" y2="42" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
                        <line x1="20" y1="112" x2="236" y2="68" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
                        <line x1="236" y1="68" x2="312" y2="90" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
                        <path d="M 236 68 A 38 38 0 0 1 265 42" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
                        <path d="M 340 85 A 36 36 0 0 1 412 85 L 412 115 L 340 115 Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" />
                        <circle cx="376" cy="82" r="32" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="12">
                            <text x="58" y="148" text-anchor="middle">20 mm</text>
                            <text x="215" y="130" text-anchor="middle">102 mm</text>
                            <text x="318" y="84" text-anchor="start">10 mm</text>
                            <text x="376" y="86" text-anchor="middle">túró</text>
                            <text x="376" y="138" text-anchor="middle">csokoládé</text>
                        </g>
                    </svg>
                </div>
                <ol type="a" start="3">
                    <li>Hány $\\text{cm}^3$ csokoládé kerül egy desszertbe? <em>(7 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A $300\\text{ Ft}$ az alábbi érmeösszetételekkel állítható elő (figyelembe véve a sorrendek számát):</p>
                <ul>
                    <li>$3$ db $100\\text{ Ft}$-os: $1$ sorrend.</li>
                    <li>$2$ db $100\\text{ Ft}$-os és $2$ db $50\\text{ Ft}$-os: $\\binom{4}{2} = 6$ sorrend.</li>
                    <li>$1$ db $100\\text{ Ft}$-os és $4$ db $50\\text{ Ft}$-os: $\\binom{5}{1} = 5$ sorrend.</li>
                    <li>$6$ db $50\\text{ Ft}$-os: $1$ sorrend.</li>
                </ul>
                <p>Összesen $1 + 6 + 5 + 1 = \\mathbf{13}$-féleképpen dobhatjuk be a $300\\text{ Ft}$-ot.</p>

                <p><strong>b)</strong> A $6$ desszertből összesen $\\binom{6}{3} = 20$-féleképpen választhat ki hármat. Ebből $1$ tejcsokoládés és $2$ étcsokoládés desszertet $\\binom{2}{1} \\cdot \\binom{4}{2} = 2 \\cdot 6 = 12$-féleképpen választhat. A keresett valószínűség:</p>
                <p>$$P = \\frac{12}{20} = \\mathbf{0,6}$$</p>

                <p><strong>c)</strong> A teljes desszert térfogata a téglatest és a $r_1 = 10\\text{ mm}$ sugarú félhenger térfogatának összege:</p>
                <p>$$V_{\\text{téglatest}} = 20 \\cdot 10 \\cdot 102 = 20\\,400\\text{ mm}^3$$</p>
                <p>$$V_{\\text{félhenger}} = \\frac{10^2 \\cdot \\pi \\cdot 102}{2} = 5100\\pi \\approx 16\\,022\\text{ mm}^3$$</p>
                <p>$$V_{\\text{desszert}} = 20\\,400 + 16\\,022 = 36\\,422\\text{ mm}^3$$</p>
                <p>A belső túróhenger sugara $r_2 = 9\\text{ mm}$, magassága $100\\text{ mm}$, így térfogata:</p>
                <p>$$V_{\\text{túró}} = 9^2 \\cdot \\pi \\cdot 100 = 8100\\pi \\approx 25\\,447\\text{ mm}^3$$</p>
                <p>A csokoládébevonat térfogata a kettő különbsége ($1\\text{ cm}^3 = 1000\\text{ mm}^3$):</p>
                <p>$$V_{\\text{csokoládé}} = 36\\,422 - 25\\,447 = 10\\,975\\text{ mm}^3 \\approx \\mathbf{11\\text{ cm}^3}$$</p>
            `
        },
{
            id: "2026-okt-kozep-18",
            year: 2026,
            season: "október",
            part: "II/B",
            problemNumber: 18,
            title: "2026. október – II/B rész, 18. feladat",
            points: 17,

            subtopics: ["kerulet_terulet_felszin_terfogat"],
            image: null,

            statementHtml: `
                <p>Andrea vásárolt egy doboz bonbont, amelyben $15$ darab $2,5\\text{ cm}$ átmérőjű, gömb alakú csokigolyó van. A bonbonos doboz alakja hatszög alapú egyenes hasáb, melynek magassága $15\\text{ cm}$. A hasáb alaplapjának méretei az alábbi ábrán láthatók. A hatszög a $t$ tengelyre szimmetrikus.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 360 220" width="360" height="220" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <polygon points="100,45 260,45 310,115 260,185 100,185 50,115" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                        <line x1="50" y1="115" x2="310" y2="115" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.6" />
                        <line x1="180" y1="15" x2="180" y2="205" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
                            <text x="188" y="25" font-style="italic">t</text>
                            <text x="180" y="36" text-anchor="middle">6,6 cm</text>
                            <text x="180" y="203" text-anchor="middle">6,6 cm</text>
                            <text x="180" y="108" text-anchor="middle">9,8 cm</text>
                            <text x="64" y="75" text-anchor="end">3,4 cm</text>
                            <text x="296" y="75" text-anchor="start">3,4 cm</text>
                            <text x="64" y="160" text-anchor="end">3,4 cm</text>
                            <text x="296" y="160" text-anchor="start">3,4 cm</text>
                        </g>
                    </svg>
                </div>
                <ol type="a">
                    <li>A doboz térfogatának hány százalékát tölti ki a $15$ csokigolyó össztérfogata? <em>(9 pont)</em></li>
                    <li>Egy dobozba $15$ darab csokigolyót helyeznek el a gyárban. Mindegyik dobozba négyféle golyó kerül: étcsokis, tejcsokis, fehér csokis és mogyorós. Mind a négy fajtából legalább $3$ darab van egy dobozban. Hányféle különböző összeállításban kerülhet $15$ csokigolyó egy dobozba? (Két összeállítás különböző, ha legalább egy eltérés van a csokifajták eloszlása között.) <em>(5 pont)</em></li>
                    <li>A bonbonos dobozban néhány nap múlva már csak $6$ csokigolyó maradt: $2$ étcsokis, $2$ tejcsokis és $2$ fehér csokis. A $6$ csokigolyó közül Andrea véletlenszerűen kivesz kettőt. Mennyi a valószínűsége annak, hogy két ugyanolyan fajta csokigolyót vesz ki? <em>(3 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A csokigolyók sugara $r = 1,25\\text{ cm}$, így egy golyó térfogata:</p>
                <p>$$V_{\\text{golyó}} = \\frac{4 \\cdot 1,25^3 \\cdot \\pi}{3} \\approx 8,18\\text{ cm}^3$$</p>
                <p>A $15$ csokigolyó össztérfogata $15 \\cdot 8,18 \\approx 122,7\\text{ cm}^3$.</p>
                <p>Az alaplapot két egybevágó szimmetrikus trapézra osztjuk. A trapéz szárának vetülete $x = \\frac{9,8 - 6,6}{2} = 1,6\\text{ cm}$, magassága Pitagorasz-tétellel $m = \\sqrt{3,4^2 - 1,6^2} = 3\\text{ cm}$. Az alaplap területe:</p>
                <p>$$T_{\\text{alap}} = 2 \\cdot \\frac{9,8 + 6,6}{2} \\cdot 3 = 49,2\\text{ cm}^2$$</p>
                <p>A doboz térfogata $V_{\\text{doboz}} = 49,2 \\cdot 15 = 738\\text{ cm}^3$, így a kitöltöttség aránya $\\frac{122,7}{738} \\approx 0,166$, azaz kb. $\\mathbf{17\\%}$.</p>

                <p><strong>b)</strong> A négy fajtából $3$-$3$ darab (összesen $12$ golyó) kötött, a maradék $3$ golyót kell szétosztani a $4$ fajta között:</p>
                <ul>
                    <li>Ha a maradék $3$ golyó ugyanolyan fajtájú ($3$-$3$-$3$-$6$ eloszlás): $4$ lehetőség.</li>
                    <li>Ha az egyik fajtából $2$-t, egy másikból $1$-et választunk ($3$-$3$-$4$-$5$ eloszlás): $4 \\cdot 3 = 12$ lehetőség.</li>
                    <li>Ha három különböző fajtából választunk $1$-$1$-et ($3$-$4$-$4$-$4$ eloszlás): $4$ lehetőség.</li>
                </ul>
                <p>Összesen $4 + 12 + 4 = \\mathbf{20}$-féle különböző összeállítás létezik.</p>

                <p><strong>c)</strong> A $6$ csokigolyóból összesen $\\binom{6}{2} = 15$-féleképpen választhat ki kettőt. Mindhárom fajtából $1$-$1$ pár választható ki, így a kedvező esetek száma $3$. A keresett valószínűség $\\frac{3}{15} = \\mathbf{0,2}$.</p>
            `
        },
{
            id: "2025-okt-kozep-14",
            year: 2025,
            season: "október",
            part: "II/A",
            problemNumber: 14,
            title: "2025. október – II/A rész, 14. feladat",
            points: 11,

            subtopics: ["kerulet_terulet_felszin_terfogat", "kombinatorika"],
            image: null,

            statementHtml: `
                <p>Az $O$ középpontú, $5\\text{ cm}$ sugarú körbe olyan $AB$ húrt rajzoltunk, amelyhez tartozó középponti szög $100$ fokos.</p>
                <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 28px; margin: 16px 0;">
                    <svg viewBox="0 0 240 230" width="220" height="211" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <circle cx="120" cy="115" r="95" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                        <polygon points="120,115 47.2,176.1 192.8,176.1" fill="none" stroke="currentColor" stroke-width="1.6" />
                        <path d="M 97.0 134.3 A 30 30 0 0 0 143.0 134.3" fill="none" stroke="currentColor" stroke-width="1.3" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="14">
                            <text x="120" y="104" text-anchor="middle" font-style="italic">O</text>
                            <text x="35" y="186" text-anchor="end" font-style="italic">A</text>
                            <text x="205" y="186" text-anchor="start" font-style="italic">B</text>
                            <text x="120" y="156" text-anchor="middle" font-size="13">100°</text>
                            <text x="76" y="142" text-anchor="end">5</text>
                            <text x="164" y="142" text-anchor="start">5</text>
                        </g>
                    </svg>
                    <svg viewBox="0 0 240 230" width="220" height="211" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <circle cx="120" cy="115" r="95" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                        <polygon points="120,115 47.2,176.1 192.8,176.1" fill="none" stroke="currentColor" stroke-width="1.6" />
                    </svg>
                </div>
                <ol type="a">
                    <li>Számítsa ki az $AB$ húr hosszát! <em>(2 pont)</em></li>
                    <li>Számítsa ki az $OAB$ háromszög területét! <em>(2 pont)</em></li>
                    <li>Számítsa ki a $100$ fokos középponti szöghöz tartozó $AB$ körív hosszát! <em>(2 pont)</em></li>
                </ol>
                <p>A jobb oldali ábrán látható körlap három tartományát a piros, a sárga, illetve a zöld színekkel szeretnénk kiszínezni úgy, hogy két vagy három színt használunk fel a színezéshez. (Egy tartományt egy színnel színezünk ki, szomszédos tartományok azonos színűek is lehetnek.)</p>
                <ol type="a" start="4">
                    <li>Hányféleképpen színezhető ki a feltételeknek megfelelően az ábra? <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A húr hosszát $h$-val jelölve az $OAB$ háromszögre felírt koszinusztétellel:</p>
                <p>$$h^2 = 5^2 + 5^2 - 2 \\cdot 5 \\cdot 5 \\cdot \\cos 100^\\circ \\approx 58,68 \\Rightarrow h \\approx \\mathbf{7,66\\text{ cm}}$$</p>

                <p><strong>b)</strong> Az $OAB$ háromszög területe két oldal és a közbezárt szög segítségével:</p>
                <p>$$T = \\frac{5 \\cdot 5 \\cdot \\sin 100^\\circ}{2} \\approx \\mathbf{12,3\\text{ cm}^2}$$</p>

                <p><strong>c)</strong> A $100^\\circ$-os középponti szöghöz tartozó körív hossza:</p>
                <p>$$i = \\frac{100^\\circ}{360^\\circ} \\cdot 2 \\cdot 5 \\cdot \\pi \\approx \\mathbf{8,73\\text{ cm}}$$</p>

                <p><strong>d)</strong> Komplementer módszerrel: a három tartomány mindegyikét $3$-féle színnel színezhetjük ki, így összesen $3^3 = 27$ színezés létezik. Ebből pontosan $3$ esetben használtunk fel csupán egyetlen színt (ha minden tartomány piros, sárga vagy zöld). Így a feltételeknek megfelelő színezések száma:</p>
                <p>$$27 - 3 = \\mathbf{24}$$</p>
            `
        },
        {
            id: "2025-okt-kozep-16",
            year: 2025,
            season: "október",
            part: "II/B",
            problemNumber: 16,
            title: "2025. október – II/B rész, 16. feladat",
            points: 17,

            subtopics: ["kerulet_terulet_felszin_terfogat", "valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>Az emberiség évente körülbelül $56$ milliárd kávékapszulát használ el. Egy környezetvédelemmel foglalkozó honlapon az az állítás olvasható, hogy $56$ milliárd darab kapszulát egymás mellé sorba állítva a kapszulák lánca $57$-szer olyan hosszú lenne, mint az Egyenlítő.</p>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 280 85" width="260" height="79" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <g fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6">
                            <ellipse cx="45" cy="40" rx="18" ry="11" />
                            <ellipse cx="81" cy="40" rx="18" ry="11" />
                            <ellipse cx="117" cy="40" rx="18" ry="11" />
                            <ellipse cx="153" cy="40" rx="18" ry="11" />
                        </g>
                        <g fill="currentColor">
                            <circle cx="192" cy="40" r="2.2" />
                            <circle cx="204" cy="40" r="2.2" />
                            <circle cx="216" cy="40" r="2.2" />
                        </g>
                        <line x1="27" y1="56" x2="27" y2="68" stroke="currentColor" stroke-width="1.2" />
                        <line x1="63" y1="56" x2="63" y2="68" stroke="currentColor" stroke-width="1.2" />
                        <line x1="27" y1="62" x2="63" y2="62" stroke="currentColor" stroke-width="1.2" />
                        <text x="45" y="79" fill="currentColor" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">40 mm</text>
                    </svg>
                </div>
                <ol type="a">
                    <li>Tételezzük fel, hogy egy darab kávékapszula szélessége $40\\text{ mm}$. Számítással igazolja, hogy ekkor a honlapon olvasható állítás jó közelítéssel igaz! (A közelítést akkor tekintjük jónak, ha a kapott érték $55$ és $59$ közé esik. Az Egyenlítőt tekintsük egy $6370\\text{ km}$ sugarú körnek.) <em>(4 pont)</em></li>
                </ol>
                <p>Az egyik népszerű kávékapszula belseje jó közelítéssel tekinthető egy olyan csonkakúpnak, melynek méretei a következők: alapkörének átmérője $28\\text{ mm}$, fedőkörének átmérője $24\\text{ mm}$, alkotója pedig szintén $28\\text{ mm}$ hosszú.</p>
                <ol type="a" start="2">
                    <li>Mennyi kávé fér egy ilyen kapszulába? Válaszát köbcentiméterben, egészre kerekítve adja meg! <em>(6 pont)</em></li>
                </ol>
                <p>Egy másik kávékapszula belseje jó közelítéssel félgömb alakú, űrtartalma $10$ milliliter.</p>
                <ol type="a" start="3">
                    <li>Számítsa ki a félgömb sugarát! <em>(4 pont)</em></li>
                </ol>
                <p>Egy gépsoron az elkészült kapszuláknak körülbelül az ezredrésze selejtes. (Ezt tekintsük úgy, hogy $0,001$ annak a valószínűsége, hogy egy véletlenszerűen kiválasztott kapszula selejtes.)</p>
                <ol type="a" start="4">
                    <li>Határozza meg annak a valószínűségét, hogy $100$ véletlenszerűen kiválasztott kapszula között nem lesz selejtes! <em>(3 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A $56$ milliárd darab kapszulából álló lánc hossza:</p>
                <p>$$56 \\cdot 10^9 \\cdot 40\\text{ mm} = 2,24 \\cdot 10^{12}\\text{ mm} = 2\\,240\\,000\\text{ km}$$</p>
                <p>Az Egyenlítő hossza: $K = 2 \\cdot 6370 \\cdot \\pi \\approx 40\\,024\\text{ km}$. A két hossz aránya:</p>
                <p>$$\\frac{2\\,240\\,000}{40\\,024} \\approx \\mathbf{56}$$</p>
                <p>Mivel $56$ az $[55; 59]$ intervallumba esik, az állítás jó közelítéssel valóban igaz.</p>

                <p><strong>b)</strong> A csonkakúp alapkörének sugara $R = 14\\text{ mm}$, fedőkörének sugara $r = 12\\text{ mm}$, alkotója $a = 28\\text{ mm}$. A csonkakúp $m$ magasságát Pitagorasz-tétellel számítjuk ki:</p>
                <p>$$m = \\sqrt{a^2 - (R - r)^2} = \\sqrt{28^2 - (14 - 12)^2} = \\sqrt{780} \\approx 27,93\\text{ mm}$$</p>
                <p>A csonkakúp térfogata:</p>
                <p>$$V = \\frac{(R^2 + R \\cdot r + r^2) \\cdot \\pi \\cdot m}{3} = \\frac{(14^2 + 14 \\cdot 12 + 12^2) \\cdot \\pi \\cdot 27,93}{3} \\approx 14\\,856\\text{ mm}^3 \\approx 14,86\\text{ cm}^3$$</p>
                <p>Egészre kerekítve tehát $\\mathbf{15\\text{ cm}^3}$ kávé fér a kapszulába.</p>

                <p><strong>c)</strong> A félgömb térfogata $V = 10\\text{ ml} = 10\\text{ cm}^3$. Ha a sugara $r\\text{ cm}$, akkor:</p>
                <p>$$\\frac{1}{2} \\cdot \\frac{4}{3} r^3 \\pi = 10 \\Rightarrow \\frac{2}{3} r^3 \\pi = 10 \\Rightarrow r^3 = \\frac{15}{\\pi} \\approx 4,775 \\Rightarrow r \\approx \\mathbf{1,68\\text{ cm}} \\quad (\\text{kb. } 1,7\\text{ cm})$$</p>

                <p><strong>d)</strong> Annak a valószínűsége, hogy egy kapszula nem selejtes, $1 - 0,001 = 0,999$. Annak a valószínűsége, hogy $100$ függetlenül kiválasztott kapszula közül egyik sem selejtes:</p>
                <p>$$P = 0,999^{100} \\approx \\mathbf{0,905}$$</p>
            `
        },
{
            id: "2026-maj-kozep-16",
            year: 2026,
            season: "május",
            part: "II/B",
            problemNumber: 16,
            title: "2026. május – II/B rész, 16. feladat",
            points: 17,

            subtopics: ["kerulet_terulet_felszin_terfogat", "leiro_statisztika", "trigonometria"],
            image: null,

            statementHtml: `
                <p>Nagyobb hazai tavainkon a viharjelzési időszak április 1-én $0$ órától október 31-én $24$ óráig tart. A 2025-ös viharjelzési időszakban a statisztikák szerint a Balaton középső medencéjére $147$ alkalommal adtak ki elsőfokú viharjelzést, amelyek összesen $1319$ órán át voltak érvényben, míg $115$ alkalommal adtak ki másodfokú viharjelzést, amelyek összesen $668$ órán át voltak érvényben.</p>
                <ol type="a">
                    <li>A 2025-ös viharjelzési időszak teljes időtartamának hány százalékában volt érvényben valamilyen (első- vagy másodfokú) viharjelzés a Balaton középső medencéjében? (Az április, a június és a szeptember $30$, a másik négy érintett hónap $31$ napos.) <em>(4 pont)</em></li>
                    <li>Határozza meg, hogy átlagosan mennyi ideig volt érvényben egy másodfokú viharjelzés ebben az időszakban! Válaszát órában és percben (óra:perc alakban), egész percre kerekítve adja meg! <em>(3 pont)</em></li>
                </ol>
                <p>Egy világítótorony árnyéka $19$ méter hosszú, amikor a Nap sugarai $70^\\circ$-os szögben érik a Földet.</p>
                <ol type="a" start="3">
                    <li>Milyen magas a világítótorony? <em>(3 pont)</em></li>
                </ol>
                <p>Az Ír-tengerhez közeli Bidston Lighthouse nevű világítótorony a tengerparttól $3\\text{ km}$-re található a szárazföld belseje felé (a valaha működő világítótornyok közül ez található a legmesszebb a tengertől). A világítótorony fénye jó látási viszonyok között kb. $30\\text{ km}$-ig látható.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 340 280" width="330" height="272" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <path d="M 65.5 215.6 A 110 110 0 1 1 285.9 101.8 Z" fill="currentColor" fill-opacity="0.22" />
                        <circle cx="195" cy="155" r="110" fill="none" stroke="currentColor" stroke-width="1.8" />
                        <line x1="15" y1="244" x2="325" y2="80" stroke="currentColor" stroke-width="1.8" />
                        <line x1="195" y1="155" x2="94" y2="111" stroke="currentColor" stroke-width="1.4" />
                        <line x1="195" y1="155" x2="182" y2="130" stroke="currentColor" stroke-width="1.4" />
                        <polyline points="175,134 179,141 186,137" fill="none" stroke="currentColor" stroke-width="1.2" />
                        <circle cx="195" cy="155" r="3.5" fill="currentColor" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="13">
                            <text x="195" y="173" text-anchor="middle">világítótorony</text>
                            <text x="142" y="125" text-anchor="middle">30 km</text>
                            <text x="194" y="142" text-anchor="start">3 km</text>
                            <text x="38" y="224" transform="rotate(-28 38,224)">tengerpart</text>
                            <text x="160" y="34">~ ~</text>
                            <text x="115" y="75">~ ~</text>
                            <text x="205" y="75">~ ~</text>
                            <text x="45" y="95">~ ~</text>
                            <text x="285" y="65">~ ~</text>
                            <text x="90" y="155">~ ~</text>
                            <text x="25" y="175">~ ~</text>
                        </g>
                    </svg>
                </div>
                <ol type="a" start="4">
                    <li>Határozza meg annak a területnek a nagyságát a tengeren, ahonnan – jó látási viszonyok között – egy, a tengerparttól $3\\text{ km}$-re található világítótorony fénye látható! (A Föld görbületétől tekintsünk el. A tengerpartot – jó közelítéssel – tekinthetjük egyenesnek. Lásd az ábrát.) <em>(7 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A viharjelzési időszak hossza $3 \\cdot 30 + 4 \\cdot 31 = 214$ nap, ami $214 \\cdot 24 = 5136$ óra. Valamilyen viharjelzés összesen $1319 + 668 = 1987$ órán át volt érvényben, így a keresett arány:</p>
                <p>$$\\frac{1987}{5136} \\approx 0,3869 \\approx \\mathbf{38,7\\%}$$</p>

                <p><strong>b)</strong> Egy másodfokú viharjelzés átlagos időtartama:</p>
                <p>$$\\frac{668}{115} \\approx 5,8087\\text{ óra}$$</p>
                <p>Átváltva percekre: $0,8087 \\cdot 60 \\approx 48,52\\text{ perc}$, ami egész percre kerekítve $49$ perc. Tehát az átlagos időtartam $\\mathbf{5:49}$ ($5$ óra $49$ perc).</p>

                <p><strong>c)</strong> A világítótorony és az árnyéka által alkotott derékszögű háromszögben a torony $h$ magasságára:</p>
                <p>$$\\text{tg}\\,70^\\circ = \\frac{h}{19} \\Rightarrow h = 19 \\cdot \\text{tg}\\,70^\\circ \\approx \\mathbf{52,2\\text{ méter}}$$</p>

                <p><strong>d)</strong> A keresett terület egy $r = 30\\text{ km}$ sugarú kör olyan körszelete, amelynek a középponttól mért távolsága $d = 3\\text{ km}$. Jelölje a körcikk középponti szögének felét $\\alpha$:</p>
                <p>$$\\cos \\alpha = \\frac{3}{30} = 0,1 \\Rightarrow \\alpha \\approx 84,26^\\circ$$</p>
                <p>A körcikk középponti szöge $2\\alpha \\approx 168,52^\\circ$. A körcikk területe:</p>
                <p>$$T_{\\text{körcikk}} = \\frac{168,52^\\circ}{360^\\circ} \\cdot 30^2 \\cdot \\pi \\approx 1323,55\\text{ km}^2$$</p>
                <p>A kivonandó egyenlő szárú háromszög területe:</p>
                <p>$$T_{\\text{háromszög}} = \\frac{30^2 \\cdot \\sin 168,52^\\circ}{2} \\approx 89,55\\text{ km}^2$$</p>
                <p>A körszelet területe: $T = 1323,55 - 89,55 = \\mathbf{1234\\text{ km}^2}$ (a kerekítéstől függően kb. $1233,7\\text{ km}^2$).</p>
            `
        },
],

};