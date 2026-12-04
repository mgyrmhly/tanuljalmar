const TOPIC_PROBLEMS = {

grafok: [
//Ide kerülnek a gráf feladatok:
],

halmazok: [
//Ide kerülnek a halmaz feladatok:
{
            id: "2025-maj-kozep-16",
            year: 2025,
            season: "május",
            part: "II/B",
            problemNumber: 16,
            title: "2025. május – II/B rész, 16. feladat",
            points: 17,

            subtopics: ["halmazok"],
            image: null,

            statementHtml: `
                <p>Az alábbi, hiányosan kitöltött táblázatban a magyarországi mobiltelefon-hívások száma, ezek összidőtartama és az ebből számított (két tizedesjegyre kerekített) átlagos hívásidő látható az adott években.</p>
                <table style="margin: 12px auto; border-collapse: collapse; text-align: center;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;"></th>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;">2002</th>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;">2007</th>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;">2012</th>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;">2017</th>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;">2022</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">hívások száma (millió db)</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">4399</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">7173</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">8045</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">8577</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">hívások időtartama (millió perc)</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">5080</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">13 653</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">18 001</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">22 377</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">hívások átlagos ideje (perc)</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">1,15</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">1,90</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;"></td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">2,83</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">3,31</td>
                        </tr>
                    </tbody>
                </table>
                <ol type="a">
                    <li>Számítsa ki a táblázat három hiányzó adatát! <em>(3 pont)</em></li>
                </ol>
                <p>Egy telefonos játékban $12$ szintet lehet teljesíteni. Az egyre nehezedő szintek teljesítéséért egyre több pont jár a játékosnak. Az egymást követő szintek teljesítéséért kapható pontszámok között mindig ugyanannyi a különbség. A negyedik szint teljesítéséért $630$ pont, a hetedik szintért $990$ pont jár. A játék végén a játékos összpontszámát a teljesített szintekért járó pontszámok összege adja.</p>
                <ol type="a" start="2">
                    <li>Mennyi az összpontszáma annak a játékosnak, aki teljesítette mind a $12$ szintet? <em>(6 pont)</em></li>
                </ol>
                <p>Egy $32$ fős munkahelyen mindenkitől megkérdezték, hogy az Alfa, a Béta és a Gamma mobiltelefon-szolgáltatók közül kinek melyiknél volt már előfizetése. A válaszok alapján $5$ főnek az Alfánál és a Bétánál is, $6$ főnek a Bétánál és a Gammánál is, $7$ főnek pedig az Alfánál és a Gammánál is volt már előfizetése, közülük $4$ főnek pedig mindhárom szolgáltatónál volt már előfizetése. A válaszokból az is kiderült, hogy $1$ főnek egyik szolgáltatónál sem volt még előfizetése. Akiknek csak az Alfánál volt már előfizetésük, azok kétszer annyian vannak, mint akiknek csak a Bétánál, és feleannyian, mint akiknek csak a Gammánál.</p>
                <ol type="a" start="3">
                    <li>Számítsa ki, hogy a megkérdezettek közül hány főnek volt már előfizetése a Bétánál! <em>(8 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A táblázat hiányzó adatai:</p>
                <ul>
                    <li>A hívások átlagos ideje 2012-ben: $\\frac{18\\,001}{8045} \\approx \\mathbf{2,24\\text{ perc}}$.</li>
                    <li>A hívások száma 2017-ben: $\\frac{22\\,377}{2,83} \\approx \\mathbf{7907\\text{ millió db}}$.</li>
                    <li>A hívások időtartama 2022-ben: $8577 \\cdot 3,31 \\approx \\mathbf{28\\,390\\text{ millió perc}}$.</li>
                </ul>

                <p><strong>b)</strong> A szintekért kapható pontszámok egy számtani sorozat tagjai, ahol $a_4 = 630$ és $a_7 = 990$. A különbség:</p>
                <p>$$a_7 - a_4 = 3d \\Rightarrow 990 - 630 = 3d \\Rightarrow 360 = 3d \\Rightarrow d = 120$$</p>
                <p>Az első szint pontszáma $a_1 = a_4 - 3d = 630 - 360 = 270$. A $12$ szint összpontszáma:</p>
                <p>$$S_{12} = \\frac{2a_1 + 11d}{2} \\cdot 12 = \\frac{2 \\cdot 270 + 11 \\cdot 120}{2} \\cdot 12 = 930 \\cdot 12 = \\mathbf{11\\,160}$$</p>

                <p><strong>c)</strong> Készítsünk Venn-diagramot a három szolgáltató előfizetőiről! A metszetekbe írható létszámok:</p>
                <ul>
                    <li>Mindhárom szolgáltató: $4$ fő.</li>
                    <li>Csak Alfa és Béta: $5 - 4 = 1$ fő.</li>
                    <li>Csak Béta és Gamma: $6 - 4 = 2$ fő.</li>
                    <li>Csak Alfa és Gamma: $7 - 4 = 3$ fő.</li>
                </ul>
                <p>Legalább egy szolgáltatónál $32 - 1 = 31$ főnek volt előfizetése, így pontosan egy szolgáltatónál $31 - (4 + 1 + 2 + 3) = 21$ főnek volt előfizetése. Jelölje $x$ azok számát, akiknek csak a Bétánál volt előfizetésük; ekkor csak az Alfánál $2x$, csak a Gammánál $4x$ fő volt:</p>
                <p>$$x + 2x + 4x = 21 \\Rightarrow 7x = 21 \\Rightarrow x = 3$$</p>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 260 225" width="240" height="208" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <rect x="10" y="15" width="240" height="195" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                        <circle cx="102" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <circle cx="158" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <circle cx="130" cy="134" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
                            <text x="64" y="32" font-weight="bold">Alfa</text>
                            <text x="196" y="32" font-weight="bold">Béta</text>
                            <text x="130" y="201" font-weight="bold">Gamma</text>
                            <text x="82" y="76">6</text>
                            <text x="178" y="76">3</text>
                            <text x="130" y="156">12</text>
                            <text x="130" y="72">1</text>
                            <text x="104" y="114">3</text>
                            <text x="156" y="114">2</text>
                            <text x="130" y="102" font-weight="bold">4</text>
                            <text x="228" y="196">1</text>
                        </g>
                    </svg>
                </div>
                <p>A Bétánál tehát összesen $3 + 1 + 4 + 2 = \\mathbf{10\\text{ főnek}}$ volt már előfizetése.</p>
            `
        },
        {
            id: "2026-okt-kozep-14",
            year: 2026,
            season: "október",
            part: "II/A",
            problemNumber: 14,
            title: "2026. október – II/A rész, 14. feladat",
            points: 11,

            subtopics: ["halmazok"],
            image: null,

            statementHtml: `
                <p>Legyen a $H$ alaphalmaz a pozitív egész számok halmaza, $A$, $B$ és $C$ pedig a $H$ alábbi részhalmazai:</p>
                <p>$A = \\{\\text{2-vel osztható számok}\\}$<br>
                $B = \\{\\text{3-mal osztható számok}\\}$<br>
                $C = \\{\\text{4-gyel osztható számok}\\}$</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 260 220" width="240" height="203" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <rect x="10" y="20" width="240" height="185" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                        <circle cx="102" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <circle cx="158" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <circle cx="130" cy="134" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="15" font-style="italic">
                            <text x="12" y="15">H</text>
                            <text x="48" y="46">A</text>
                            <text x="204" y="46">B</text>
                            <text x="125" y="201">C</text>
                        </g>
                    </svg>
                </div>
                <ol type="a">
                    <li>Írja be a következő három számot a halmazábra megfelelő helyére: $1001$, $1848$, $2026$. <em>(3 pont)</em></li>
                    <li>Halmazműveletek segítségével adja meg azt a halmazt, amely azokat a pozitív egész számokat tartalmazza, amelyek $4$-gyel oszthatók, de $3$-mal nem! <em>(2 pont)</em></li>
                    <li>Satírozza be a fenti ábrán azt a részhalmazt, amely üres halmaz! <em>(2 pont)</em></li>
                </ol>
                <p>Egy ötpontú gráf pontjaihoz a $2$; $3$; $4$; $5$; $6$ számokat írjuk. Két pontot pontosan akkor köt össze él, ha a két pontnál feltüntetett számok relatív prímek.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 220 205" width="200" height="186" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <circle cx="110" cy="30" r="4" fill="currentColor" />
                        <circle cx="186" cy="85" r="4" fill="currentColor" />
                        <circle cx="157" cy="175" r="4" fill="currentColor" />
                        <circle cx="63" cy="175" r="4" fill="currentColor" />
                        <circle cx="34" cy="85" r="4" fill="currentColor" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="15">
                            <text x="110" y="18" text-anchor="middle">2</text>
                            <text x="198" y="89" text-anchor="start">3</text>
                            <text x="167" y="191" text-anchor="start">4</text>
                            <text x="53" y="191" text-anchor="end">5</text>
                            <text x="22" y="89" text-anchor="end">6</text>
                        </g>
                    </svg>
                </div>
                <ol type="a" start="4">
                    <li>Mennyi ebben a gráfban a fokszámok összege? <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Megvizsgáljuk a három szám oszthatóságát $2$-vel, $3$-mal és $4$-gyel:</p>
                <ul>
                    <li>$1001$: páratlan és számjegyeinek összege $2$, így sem $2$-vel, sem $3$-mal, sem $4$-gyel nem osztható ($H \\setminus (A \\cup B \\cup C)$).</li>
                    <li>$1848$: páros, számjegyeinek összege $21$ (osztható $3$-mal), és az utolsó két számjegyből álló $48$ osztható $4$-gyel, így mindhárom halmaznak eleme ($A \\cap B \\cap C$).</li>
                    <li>$2026$: páros, számjegyeinek összege $10$ (nem osztható $3$-mal), és $26$ nem osztható $4$-gyel, így csak az $A$ halmazba tartozik ($A \\setminus (B \\cup C)$).</li>
                </ul>

                <p><strong>b)</strong> A $4$-gyel osztható, de $3$-mal nem osztható számok halmaza: $\\mathbf{C \\setminus B}$ (vagy $(A \\cap C) \\setminus B$).</p>

                <p><strong>c)</strong> Minden $4$-gyel osztható szám egyúttal $2$-vel is osztható ($C \\subset A$), ezért a $C$ halmaznak az $A$-n kívül eső része ($C \\setminus A$) üres halmaz:</p>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 260 220" width="230" height="195" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <rect x="10" y="20" width="240" height="185" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                        <path d="M 83.3 111.3 A 52 52 0 0 0 153.3 87.3 A 52 52 0 1 1 83.3 111.3 Z" fill="currentColor" fill-opacity="0.35" />
                        <circle cx="102" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <circle cx="158" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <circle cx="130" cy="134" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="14">
                            <text x="12" y="15" font-style="italic">H</text>
                            <text x="48" y="46" font-style="italic">A</text>
                            <text x="204" y="46" font-style="italic">B</text>
                            <text x="125" y="201" font-style="italic">C</text>
                            <text x="68" y="84" text-anchor="middle" font-size="12">2026</text>
                            <text x="130" y="106" text-anchor="middle" font-size="11">1848</text>
                            <text x="38" y="185" text-anchor="middle" font-size="12">1001</text>
                        </g>
                    </svg>
                </div>

                <p><strong>d)</strong> Két szám akkor relatív prím, ha legnagyobb közös osztójuk $1$. A megfelelő számpárok (a gráf élei): $(2; 3)$, $(2; 5)$, $(3; 4)$, $(3; 5)$, $(4; 5)$ és $(5; 6)$.</p>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 220 205" width="200" height="186" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <g stroke="currentColor" stroke-width="1.6">
                            <line x1="110" y1="30" x2="186" y2="85" />
                            <line x1="110" y1="30" x2="63" y2="175" />
                            <line x1="186" y1="85" x2="157" y2="175" />
                            <line x1="186" y1="85" x2="63" y2="175" />
                            <line x1="157" y1="175" x2="63" y2="175" />
                            <line x1="63" y1="175" x2="34" y2="85" />
                        </g>
                        <circle cx="110" cy="30" r="4" fill="currentColor" />
                        <circle cx="186" cy="85" r="4" fill="currentColor" />
                        <circle cx="157" cy="175" r="4" fill="currentColor" />
                        <circle cx="63" cy="175" r="4" fill="currentColor" />
                        <circle cx="34" cy="85" r="4" fill="currentColor" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="15">
                            <text x="110" y="18" text-anchor="middle">2</text>
                            <text x="198" y="89" text-anchor="start">3</text>
                            <text x="167" y="191" text-anchor="start">4</text>
                            <text x="53" y="191" text-anchor="end">5</text>
                            <text x="22" y="89" text-anchor="end">6</text>
                        </g>
                    </svg>
                </div>
                <p>A gráfnak $6$ éle van (a fokszámok sorrendben $2, 3, 2, 4, 1$), így a fokszámok összege $2 \\cdot 6 = \\mathbf{12}$.</p>
            `
        },
{
            id: "2026-maj-kozep-14",
            year: 2026,
            season: "május",
            part: "II/A",
            problemNumber: 14,
            title: "2026. május – II/A rész, 14. feladat",
            points: 13,

            subtopics: ["halmazok", "valoszinusegszamitas", "szamelmelet_es_szamrendszerek"],
            image: null,

            statementHtml: `
                <p>Legyen a $H$ alaphalmaz az $50$-nél kisebb pozitív egész számok halmaza. Legyenek $A$, $B$ és $C$ a $H$ alábbi részhalmazai:</p>
                <p>$A = \\{\text{2-vel osztható számok}\\}$,<br>
                $B = \\{\text{3-mal osztható számok}\\}$,<br>
                $C = \\{\text{5-tel osztható számok}\\}$.</p>
                <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; margin: 16px 0;">
                    <div style="text-align: center;">
                        <svg viewBox="0 0 260 220" width="240" height="203" style="max-width: 100%; height: auto; color: var(--text-main);">
                            <rect x="10" y="20" width="240" height="185" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                            <circle cx="102" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                            <circle cx="158" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                            <circle cx="130" cy="134" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                            <g fill="currentColor" font-family="Arial, sans-serif" font-size="15" font-style="italic">
                                <text x="12" y="15">H</text>
                                <text x="48" y="46">A</text>
                                <text x="204" y="46">B</text>
                                <text x="125" y="201">C</text>
                            </g>
                        </svg>
                        <div style="font-size: 0.9em; margin-top: 4px;">1. ábra</div>
                    </div>
                    <div style="text-align: center;">
                        <svg viewBox="0 0 260 220" width="240" height="203" style="max-width: 100%; height: auto; color: var(--text-main);">
                            <rect x="10" y="20" width="240" height="185" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                            <path d="M 130 42 A 52 52 0 0 1 153.3 87.3 A 52 52 0 0 0 106.7 87.3 A 52 52 0 0 1 130 42 Z" fill="currentColor" fill-opacity="0.35" />
                            <circle cx="102" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                            <circle cx="158" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                            <circle cx="130" cy="134" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                            <g fill="currentColor" font-family="Arial, sans-serif" font-size="15" font-style="italic">
                                <text x="12" y="15">H</text>
                                <text x="48" y="46">A</text>
                                <text x="204" y="46">B</text>
                                <text x="125" y="201">C</text>
                            </g>
                        </svg>
                        <div style="font-size: 0.9em; margin-top: 4px;">2. ábra</div>
                    </div>
                </div>
                <ol type="a">
                    <li>Jelölje az 1. ábrán satírozással a $C \\setminus (A \\cup B)$ halmazt, és sorolja fel az elemeit! <em>(4 pont)</em></li>
                    <li>Írja fel halmazműveletek segítségével a 2. ábrán satírozással jelölt halmazt! <em>(2 pont)</em></li>
                    <li>A $H$ elemei közül véletlenszerűen kiválasztunk egyet. Határozza meg annak a valószínűségét, hogy a kiválasztott szám $2$-vel osztható lesz, de $3$-mal nem! <em>(4 pont)</em></li>
                    <li>Van-e olyan háromjegyű pozitív egész szám, amelyik csupa azonos számjegyből áll, és $2$-vel, $3$-mal és $5$-tel is osztható? Ha van ilyen szám, akkor adjon meg egyet, ha nincs ilyen, akkor pedig bizonyítsa be, hogy nincs! <em>(3 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A $C \\setminus (A \\cup B)$ halmazba az $50$-nél kisebb pozitív egész számok közül azok tartoznak, amelyek oszthatók $5$-tel, de sem $2$-vel, sem $3$-mal nem oszthatók:</p>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 260 220" width="230" height="195" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <rect x="10" y="20" width="240" height="185" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                        <path d="M 83.3 111.3 A 52 52 0 0 0 130 138 A 52 52 0 0 0 176.7 111.3 A 52 52 0 1 1 83.3 111.3 Z" fill="currentColor" fill-opacity="0.35" />
                        <circle cx="102" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <circle cx="158" cy="86" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <circle cx="130" cy="134" r="52" fill="none" stroke="currentColor" stroke-width="1.5" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="15" font-style="italic">
                            <text x="12" y="15">H</text>
                            <text x="48" y="46">A</text>
                            <text x="204" y="46">B</text>
                            <text x="125" y="201">C</text>
                        </g>
                    </svg>
                </div>
                <p>A keresett halmaz elemei: $\\mathbf{C \\setminus (A \\cup B) = \\{5; 25; 35\\}}$.</p>

                <p><strong>b)</strong> A satírozott rész az $A$ és a $B$ halmaz közös részéből a $C$ halmazba nem tartozó elemeket jelöli, azaz: $\\mathbf{(A \\cap B) \\setminus C}$.</p>

                <p><strong>c)</strong> Az $50$-nél kisebb pozitív egész számok száma $49$, ennyi az összes eset. Ezek között $24$ darab $2$-vel osztható szám van ($2, 4, \\dots, 48$). Közülük azok oszthatók $3$-mal is, amelyek $6$-tal oszthatók ($6, 12, \\dots, 48$), ezekből $8$ darab van. Így a kedvező esetek száma $24 - 8 = 16$.</p>
                <p>A keresett valószínűség: $P = \\mathbf{\\frac{16}{49}} \\approx \\mathbf{0,327}$.</p>

                <p><strong>d)</strong> <strong>Nincs ilyen szám.</strong> Ha egy szám $5$-tel osztható, akkor $0$-ra vagy $5$-re végződik. Mivel csupa azonos számjegyből álló háromjegyű pozitív egész számról van szó, a $000$ nem felel meg, így csak az $555$ jöhetne szóba. Az $555$ azonban páratlan, ezért nem osztható $2$-vel.</p>
            `
        },
],

kombinatorika: [
//Ide kerülnek a kombinatorika feladatok:
],

matematikai_logika_es_bizonyitasok: [
//Ide kerülnek a matematikai logika és bizonyítások feladatok:
],

};