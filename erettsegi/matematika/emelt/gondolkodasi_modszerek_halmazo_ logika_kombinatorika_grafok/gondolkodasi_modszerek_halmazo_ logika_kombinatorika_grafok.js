const TOPIC_PROBLEMS = {
    grafok: [
        //Ide kerülnek a gráf feladatok:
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