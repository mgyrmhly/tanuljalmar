const TOPIC_PROBLEMS ={

    ketezerot_ketezertizenhat: [
        //Ide jönnek a 2005-2016 közötti feladatok:
        {
            id: "2015-maj-kozep-part1",
            year: 2015,
            season: "május",
            part: "I",
            title: "2015. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egyszerűsítse az $\\frac{a^3 + a^2}{a + 1}$ törtet, ha $a \\neq -1$! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Emeljünk ki $a^2$-et a számlálóból, majd egyszerűsítsünk az $(a + 1)$ kifejezéssel (mivel $a \\neq -1$, így $a + 1 \\neq 0$):</p>
                            <p>$$\\frac{a^3 + a^2}{a + 1} = \\frac{a^2(a + 1)}{a + 1} = \\mathbf{a^2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Milyen számjegy állhat az $X$ helyén, ha a négyjegyű $\\overline{361X}$ szám $6$-tal osztható? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy szám pontosan akkor osztható $6$-tal, ha osztható $2$-vel és $3$-mal is:</p>
                            <ul>
                                <li>A $2$-vel való oszthatósághoz $X$ páros számjegy: $X \\in \\{0; 2; 4; 6; 8\\}$.</li>
                                <li>A $3$-mal való oszthatósághoz a számjegyek összegének ($3 + 6 + 1 + X = 10 + X$) oszthatónak kell lennie $3$-mal, ami $X \\in \\{2; 5; 8\\}$ esetén teljesül.</li>
                            </ul>
                            <p>A két feltétel együttesen akkor teljesül, ha $X = \\mathbf{2}$ vagy $X = \\mathbf{8}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> „Minden szekrény barna.” Válassza ki az alábbiak közül annak a mondatnak a betűjelét, amelyik tagadása a fenti kijelentésnek! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Van olyan szekrény, amelyik nem barna.</li>
                        <li>Nincs barna szekrény.</li>
                        <li>Van olyan szekrény, amelyik barna.</li>
                        <li>Pontosan egy szekrény barna.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az univerzális („minden...”) állítás tagadása az, hogy létezik legalább egy olyan szekrény, amelyikre nem teljesül az állítás.</p>
                            <p>Az állítás tagadásának betűjele: $\\mathbf{A}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Az $x^2 + bx - 10 = 0$ másodfokú egyenlet diszkriminánsa $49$. Számítsa ki $b$ értékét! Számítását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A másodfokú egyenlet diszkriminánsának képlete alapján ($a = 1$, $c = -10$):</p>
                            <p>$$D = b^2 - 4 \\cdot 1 \\cdot (-10) = b^2 + 40 = 49$$</p>
                            <p>Ebből $b^2 = 9$, tehát két megoldás adódik: $b = \\mathbf{3}$ vagy $b = \\mathbf{-3}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Minden paralelogramma tengelyesen szimmetrikus négyszög.</li>
                        <li>A kocka testátlója $45^\\circ$-os szöget zár be az alaplappal.</li>
                        <li>A szabályos tizenhétszögben az egyik csúcsból kiinduló összes átló a tizenhétszöget $15$ háromszögre bontja.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A) hamis</strong> — Az általános paralelogrammának nincs szimmetriatengelye (csak középpontosan szimmetrikus).</li>
                                <li><strong>B) hamis</strong> — Egy $a$ élű kocka lapátlója $a\\sqrt{2}$, testátlója pedig $a\\sqrt{3}$, így a hajlásszög tangense $\\frac{a}{a\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\neq 1$ (a szög kb. $35,26^\\circ$).</li>
                                <li><strong>C) igaz</strong> — Egy $n$ oldalú konvex sokszögben egy csúcsból kiinduló átlók $(n - 2)$ darab háromszögre bontják a sokszöget: $17 - 2 = 15$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adja meg a valós számok halmazán értelmezett $x \\mapsto (x - 2)^2$ függvény minimumának helyét és értékét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel egy valós szám négyzete mindig nemnegatív, $(x - 2)^2 \\ge 0$, és az egyenlőség pontosan $x - 2 = 0$ esetén áll fenn:</p>
                            <p>A minimum helye: $\\mathbf{2}$.<br>A minimum értéke: $\\mathbf{0}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy mérőállomáson az egyik év júliusának tizenhárom egymást követő napján az alábbi csapadékértékeket mérték (milliméterben): $2; \\; 26; \\; 8; \\; 1; \\; 6; \\; 1; \\; 21; \\; 10; \\; 22; \\; 49; \\; 5; \\; 25; \\; 9$. Adja meg az adatsor terjedelmét és mediánját! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Rendezzük az adatokat növekvő sorrendbe:</p>
                            <p>$$1; \\; 1; \\; 2; \\; 5; \\; 6; \\; 8; \\; \\mathbf{9}; \\; 10; \\; 21; \\; 22; \\; 25; \\; 26; \\; 49$$</p>
                            <p><strong>Terjedelem:</strong> a legnagyobb és a legkisebb elem különbsége: $49 - 1 = \\mathbf{48\\text{ mm}}$.</p>
                            <p><strong>Medián:</strong> a $13$ elemű rendezett sor középső, $7.$ eleme: $\\mathbf{9\\text{ mm}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Rajzoljon olyan hatpontú gráfot, amelyben a pontok fokszáma: $0; \\; 1; \\; 2; \\; 2; \\; 3; \\; 4$. <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <circle cx="80" cy="30" r="4" fill="currentColor" />
                            <circle cx="140" cy="30" r="4" fill="currentColor" />
                            <circle cx="175" cy="95" r="4" fill="currentColor" />
                            <circle cx="140" cy="160" r="4" fill="currentColor" />
                            <circle cx="80" cy="160" r="4" fill="currentColor" />
                            <circle cx="45" cy="95" r="4" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $0$-adfokú pont izolált marad. A $4$-edfokú csúcsot összekötjük a másik négy nem izolált csúccsal, majd a $3$-adfokú csúcsot a két $2$-edfokú csúccsal (egyszerű gráfként egyetlen megoldás létezik izomorfiától eltekintve):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 240 205" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                                    <g stroke="currentColor" stroke-width="1.6">
                                        <line x1="85" y1="35" x2="155" y2="35" />
                                        <line x1="85" y1="35" x2="190" y2="100" />
                                        <line x1="85" y1="35" x2="155" y2="165" />
                                        <line x1="85" y1="35" x2="85" y2="165" />
                                        <line x1="155" y1="35" x2="190" y2="100" />
                                        <line x1="155" y1="35" x2="155" y2="165" />
                                    </g>
                                    <circle cx="85" cy="35" r="4" fill="currentColor" />
                                    <circle cx="155" cy="35" r="4" fill="currentColor" />
                                    <circle cx="190" cy="100" r="4" fill="currentColor" />
                                    <circle cx="155" cy="165" r="4" fill="currentColor" />
                                    <circle cx="85" cy="165" r="4" fill="currentColor" />
                                    <circle cx="50" cy="100" r="4" fill="currentColor" />
                                    <text x="85" y="21" font-size="12" fill="currentColor" text-anchor="middle">(4)</text>
                                    <text x="155" y="21" font-size="12" fill="currentColor" text-anchor="middle">(3)</text>
                                    <text x="203" y="104" font-size="12" fill="currentColor" text-anchor="start">(2)</text>
                                    <text x="155" y="185" font-size="12" fill="currentColor" text-anchor="middle">(2)</text>
                                    <text x="85" y="185" font-size="12" fill="currentColor" text-anchor="middle">(1)</text>
                                    <text x="37" y="104" font-size="12" fill="currentColor" text-anchor="end">(0)</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy bomlási folyamatban a radioaktív részecskék száma kezdetben $6 \\cdot 10^{23}$, amely érték percenként az előző érték századrészére csökken. Számítsa ki a radioaktív részecskék számát $10$ perc elteltével! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Minden percben $10^{-2}$-szeresére csökken a részecskék száma, így $10$ perc elteltével:</p>
                            <p>$$6 \\cdot 10^{23} \\cdot \\left(10^{-2}\\right)^{10} = 6 \\cdot 10^{23} \\cdot 10^{-20} = 6 \\cdot 10^3 = \\mathbf{6000}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy kör egyenlete: $(x + 3)^2 + (y - 4)^2 = 25$. Adja meg a kör középpontjának koordinátáit és a kör átmérőjének hosszát! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kör egyenletének $(x - u)^2 + (y - v)^2 = r^2$ alakjából leolvasható a középpont: $K\\mathbf{(-3; 4)}$, valamint a sugár négyzete: $r^2 = 25 \\implies r = 5$.</p>
                            <p>A kör átmérője a sugár kétszerese: $d = 2r = \\mathbf{10}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Az ábrán látható kocka $A$ csúcsából kiinduló élvektorai $\\vec{AB} = \\mathbf{p}$; $\\vec{AD} = \\mathbf{q}$ és $\\vec{AE} = \\mathbf{r}$. Fejezze ki $\\mathbf{p}$, $\\mathbf{q}$ és $\\mathbf{r}$ segítségével a $\\vec{GC}$, az $\\vec{AG}$ és az $\\vec{FH}$ vektorokat! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 260 230" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                            <defs>
                                <marker id="arrow-2015maj-11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4">
                                <line x1="95" y1="155" x2="225" y2="155" />
                                <line x1="95" y1="155" x2="95" y2="25" />
                            </g>
                            <g stroke="currentColor" stroke-width="1.4" fill="none">
                                <polyline points="170,200 225,155 225,25 170,70 170,200" />
                                <polyline points="40,70 95,25 225,25" />
                                <line x1="40" y1="70" x2="170" y2="70" />
                            </g>
                            <g stroke="currentColor" stroke-width="2.1" marker-end="url(#arrow-2015maj-11)">
                                <line x1="40" y1="200" x2="168" y2="200" />
                                <line x1="40" y1="200" x2="93" y2="156" />
                                <line x1="40" y1="200" x2="40" y2="72" />
                            </g>
                            <text x="30" y="212" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">A</text>
                            <text x="176" y="212" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">B</text>
                            <text x="232" y="160" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">C</text>
                            <text x="102" y="149" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">D</text>
                            <text x="30" y="73" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">E</text>
                            <text x="177" y="76" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">F</text>
                            <text x="232" y="27" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">G</text>
                            <text x="95" y="17" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">H</text>
                            <text x="105" y="216" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">p</text>
                            <text x="64" y="170" font-size="14" font-weight="bold" fill="currentColor" text-anchor="end">q</text>
                            <text x="29" y="138" font-size="14" font-weight="bold" fill="currentColor" text-anchor="end">r</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li>$\\vec{GC} = -\\vec{CG} = -\\vec{AE} = \\mathbf{-r}$</li>
                                <li>$\\vec{AG} = \\vec{AB} + \\vec{BC} + \\vec{CG} = \\mathbf{p + q + r}$</li>
                                <li>$\\vec{FH} = \\vec{FG} + \\vec{GH} = \\vec{AD} - \\vec{AB} = \\mathbf{q - p}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Két különböző színű szabályos dobókockával egyszerre dobunk. Adja meg annak a valószínűségét, hogy a dobott számok szorzata prímszám lesz! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Két különböző kockával összesen $6 \\cdot 6 = 36$ egyenlő valószínűségű elemi esemény (számpár) lehetséges.</p>
                            <p>Két pozitív egész szám szorzata pontosan akkor prímszám, ha az egyik tényező $1$, a másik pedig prímszám ($2$, $3$ vagy $5$). Így $2 \\cdot 3 = 6$ kedvező dobáspár van: $(1; 2)$, $(1; 3)$, $(1; 5)$, $(2; 1)$, $(3; 1)$ és $(5; 1)$.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{6}{36} = \\mathbf{\\frac{1}{6}} \\; (\\approx \\mathbf{0,167})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2014-okt-kozep-part1",
            year: 2014,
            season: "október",
            part: "I",
            title: "2014. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Írja fel annak az egyenesnek az egyenletét, amely áthalad az $(1; -3)$ ponton, és egyik normálvektora a $(8; 1)$ vektor! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $\\mathbf{n}(A; B)$ normálvektorú és $P_0(x_0; y_0)$ ponton átmenő egyenes egyenlete $Ax + By = Ax_0 + By_0$:</p>
                            <p>$$8x + 1y = 8 \\cdot 1 + 1 \\cdot (-3)$$</p>
                            <p>Az egyenes egyenlete: $\\mathbf{8x + y = 5}$ (vagy $y = -8x + 5$).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Végezze el a következő műveleteket, és vonja össze az egynemű kifejezéseket! A számítás menetét részletezze! <em>(3 pont)</em></p>
                    <p>$$(x - 3)^2 + (x - 4) \\cdot (x + 4) - 2x^2 + 7x$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A nevezetes szorzatok alkalmazásával bontsuk fel a zárójeleket, majd vonjuk össze az egynemű tagokat:</p>
                            <p>$$(x^2 - 6x + 9) + (x^2 - 16) - 2x^2 + 7x = 2x^2 - 2x^2 - 6x + 7x + 9 - 16 = \\mathbf{x - 7}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Adott a valós számok halmazán értelmezett $x \\mapsto -(x - 5)^2 + 4$ függvény. Melyik ábrán látható e függvény grafikonjának egy részlete? <em>(2 pont)</em></p>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 1rem; margin: 0.75rem 0;">
                        <div style="text-align: center;">
                            <svg viewBox="0 0 210 175" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <defs>
                                    <marker id="arrow-2014okt-3a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                                        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                    </marker>
                                </defs>
                                <rect x="10" y="10" width="190" height="140" fill="none" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.25" stroke-width="0.8" stroke-dasharray="2,2">
                                    <line x1="10" y1="26" x2="200" y2="26" />
                                    <line x1="10" y1="42" x2="200" y2="42" />
                                    <line x1="10" y1="74" x2="200" y2="74" />
                                    <line x1="10" y1="90" x2="200" y2="90" />
                                    <line x1="10" y1="106" x2="200" y2="106" />
                                    <line x1="10" y1="122" x2="200" y2="122" />
                                    <line x1="10" y1="138" x2="200" y2="138" />
                                    <line x1="20" y1="10" x2="20" y2="150" />
                                    <line x1="54" y1="10" x2="54" y2="150" />
                                    <line x1="71" y1="10" x2="71" y2="150" />
                                    <line x1="88" y1="10" x2="88" y2="150" />
                                    <line x1="105" y1="10" x2="105" y2="150" />
                                    <line x1="122" y1="10" x2="122" y2="150" />
                                    <line x1="139" y1="10" x2="139" y2="150" />
                                    <line x1="156" y1="10" x2="156" y2="150" />
                                    <line x1="173" y1="10" x2="173" y2="150" />
                                    <line x1="190" y1="10" x2="190" y2="150" />
                                </g>
                                <line x1="10" y1="58" x2="198" y2="58" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow-2014okt-3a)" />
                                <line x1="37" y1="150" x2="37" y2="12" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow-2014okt-3a)" />
                                <text x="54" y="69" font-size="9" fill="currentColor" text-anchor="middle">1</text>
                                <text x="122" y="69" font-size="9" fill="currentColor" text-anchor="middle">5</text>
                                <text x="33" y="45" font-size="9" fill="currentColor" text-anchor="end">1</text>
                                <text x="33" y="125" font-size="9" fill="currentColor" text-anchor="end">-4</text>
                                <text x="194" y="52" font-size="10" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                                <text x="45" y="21" font-size="10" font-style="italic" fill="currentColor">y</text>
                                <path d="M 76.9 10 Q 122 234 167.1 10" fill="none" stroke="currentColor" stroke-width="1.6" />
                                <text x="105" y="168" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">A</text>
                            </svg>
                        </div>
                        <div style="text-align: center;">
                            <svg viewBox="0 0 210 175" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <defs>
                                    <marker id="arrow-2014okt-3b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                                        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                    </marker>
                                </defs>
                                <rect x="10" y="10" width="190" height="140" fill="none" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.25" stroke-width="0.8" stroke-dasharray="2,2">
                                    <line x1="10" y1="22" x2="200" y2="22" />
                                    <line x1="10" y1="38" x2="200" y2="38" />
                                    <line x1="10" y1="54" x2="200" y2="54" />
                                    <line x1="10" y1="70" x2="200" y2="70" />
                                    <line x1="10" y1="86" x2="200" y2="86" />
                                    <line x1="10" y1="102" x2="200" y2="102" />
                                    <line x1="10" y1="134" x2="200" y2="134" />
                                    <line x1="25" y1="10" x2="25" y2="150" />
                                    <line x1="42" y1="10" x2="42" y2="150" />
                                    <line x1="59" y1="10" x2="59" y2="150" />
                                    <line x1="76" y1="10" x2="76" y2="150" />
                                    <line x1="93" y1="10" x2="93" y2="150" />
                                    <line x1="110" y1="10" x2="110" y2="150" />
                                    <line x1="127" y1="10" x2="127" y2="150" />
                                    <line x1="144" y1="10" x2="144" y2="150" />
                                    <line x1="178" y1="10" x2="178" y2="150" />
                                    <line x1="195" y1="10" x2="195" y2="150" />
                                </g>
                                <line x1="10" y1="118" x2="198" y2="118" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow-2014okt-3b)" />
                                <line x1="161" y1="150" x2="161" y2="12" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow-2014okt-3b)" />
                                <text x="76" y="129" font-size="9" fill="currentColor" text-anchor="middle">-5</text>
                                <text x="178" y="129" font-size="9" fill="currentColor" text-anchor="middle">1</text>
                                <text x="157" y="105" font-size="9" fill="currentColor" text-anchor="end">1</text>
                                <text x="157" y="57" font-size="9" fill="currentColor" text-anchor="end">4</text>
                                <text x="194" y="112" font-size="10" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                                <text x="169" y="21" font-size="10" font-style="italic" fill="currentColor">y</text>
                                <path d="M 34.4 150 Q 76 -42 117.6 150" fill="none" stroke="currentColor" stroke-width="1.6" />
                                <text x="105" y="168" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">B</text>
                            </svg>
                        </div>
                        <div style="text-align: center;">
                            <svg viewBox="0 0 210 175" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <defs>
                                    <marker id="arrow-2014okt-3c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                                        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                    </marker>
                                </defs>
                                <rect x="10" y="10" width="190" height="140" fill="none" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.25" stroke-width="0.8" stroke-dasharray="2,2">
                                    <line x1="10" y1="22" x2="200" y2="22" />
                                    <line x1="10" y1="38" x2="200" y2="38" />
                                    <line x1="10" y1="54" x2="200" y2="54" />
                                    <line x1="10" y1="70" x2="200" y2="70" />
                                    <line x1="10" y1="86" x2="200" y2="86" />
                                    <line x1="10" y1="102" x2="200" y2="102" />
                                    <line x1="10" y1="134" x2="200" y2="134" />
                                    <line x1="17" y1="10" x2="17" y2="150" />
                                    <line x1="34" y1="10" x2="34" y2="150" />
                                    <line x1="68" y1="10" x2="68" y2="150" />
                                    <line x1="85" y1="10" x2="85" y2="150" />
                                    <line x1="102" y1="10" x2="102" y2="150" />
                                    <line x1="119" y1="10" x2="119" y2="150" />
                                    <line x1="136" y1="10" x2="136" y2="150" />
                                    <line x1="153" y1="10" x2="153" y2="150" />
                                    <line x1="170" y1="10" x2="170" y2="150" />
                                    <line x1="187" y1="10" x2="187" y2="150" />
                                </g>
                                <line x1="10" y1="118" x2="198" y2="118" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow-2014okt-3c)" />
                                <line x1="51" y1="150" x2="51" y2="12" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow-2014okt-3c)" />
                                <text x="68" y="129" font-size="9" fill="currentColor" text-anchor="middle">1</text>
                                <text x="136" y="129" font-size="9" fill="currentColor" text-anchor="middle">5</text>
                                <text x="47" y="105" font-size="9" fill="currentColor" text-anchor="end">1</text>
                                <text x="47" y="57" font-size="9" fill="currentColor" text-anchor="end">4</text>
                                <text x="194" y="112" font-size="10" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                                <text x="59" y="21" font-size="10" font-style="italic" fill="currentColor">y</text>
                                <path d="M 94.4 150 Q 136 -42 177.6 150" fill="none" stroke="currentColor" stroke-width="1.6" />
                                <text x="105" y="168" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">C</text>
                            </svg>
                        </div>
                        <div style="text-align: center;">
                            <svg viewBox="0 0 210 175" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <defs>
                                    <marker id="arrow-2014okt-3d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                                        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                    </marker>
                                </defs>
                                <rect x="10" y="10" width="190" height="140" fill="none" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.25" stroke-width="0.8" stroke-dasharray="2,2">
                                    <line x1="10" y1="22" x2="200" y2="22" />
                                    <line x1="10" y1="38" x2="200" y2="38" />
                                    <line x1="10" y1="54" x2="200" y2="54" />
                                    <line x1="10" y1="70" x2="200" y2="70" />
                                    <line x1="10" y1="86" x2="200" y2="86" />
                                    <line x1="10" y1="102" x2="200" y2="102" />
                                    <line x1="10" y1="118" x2="200" y2="118" />
                                    <line x1="20" y1="10" x2="20" y2="150" />
                                    <line x1="54" y1="10" x2="54" y2="150" />
                                    <line x1="71" y1="10" x2="71" y2="150" />
                                    <line x1="88" y1="10" x2="88" y2="150" />
                                    <line x1="105" y1="10" x2="105" y2="150" />
                                    <line x1="122" y1="10" x2="122" y2="150" />
                                    <line x1="139" y1="10" x2="139" y2="150" />
                                    <line x1="156" y1="10" x2="156" y2="150" />
                                    <line x1="173" y1="10" x2="173" y2="150" />
                                    <line x1="190" y1="10" x2="190" y2="150" />
                                </g>
                                <line x1="10" y1="134" x2="198" y2="134" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow-2014okt-3d)" />
                                <line x1="37" y1="150" x2="37" y2="12" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow-2014okt-3d)" />
                                <text x="54" y="145" font-size="9" fill="currentColor" text-anchor="middle">1</text>
                                <text x="122" y="145" font-size="9" fill="currentColor" text-anchor="middle">5</text>
                                <text x="33" y="121" font-size="9" fill="currentColor" text-anchor="end">1</text>
                                <text x="33" y="73" font-size="9" fill="currentColor" text-anchor="end">4</text>
                                <text x="194" y="128" font-size="10" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                                <text x="45" y="21" font-size="10" font-style="italic" fill="currentColor">y</text>
                                <path d="M 85.9 10 Q 122 130 158.1 10" fill="none" stroke="currentColor" stroke-width="1.6" />
                                <text x="105" y="168" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">D</text>
                            </svg>
                        </div>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A négyzetes tag előtti negatív előjel miatt a parabola lefelé nyitott, tengelypontja (maximuma) pedig az $(5; 4)$ pontban van (zérushelyei $x_1 = 3$ és $x_2 = 7$). Ez a <strong>C</strong> ábrán látható.</p>
                            <p>A megadott függvény grafikonjának betűjele: $\\mathbf{C}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Adja meg az alábbi egyenlet megoldásait a valós számok halmazán! <em>(3 pont)</em></p>
                    <p>$$|x^2 - 8| = 8$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az abszolútérték definíciója alapján két eset lehetséges:</p>
                            <ul>
                                <li>$x^2 - 8 = 8 \\implies x^2 = 16 \\implies x_2 = \\mathbf{4}$ vagy $x_3 = \\mathbf{-4}$</li>
                                <li>$x^2 - 8 = -8 \\implies x^2 = 0 \\implies x_1 = \\mathbf{0}$</li>
                            </ul>
                            <p>Az egyenlet valós megoldásai: $\\mathbf{-4; \\; 0; \\; 4}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> <em>(3 pont)</em></p>
                    <ol type="a">
                        <li>Mely valós számokra értelmezhető a $\\log_2(3 - x)$ kifejezés?</li>
                        <li>Oldja meg a valós számok halmazán az alábbi egyenletet!<br>$$\\log_2(3 - x) = 0$$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p><strong>a)</strong> A logaritmus argumentuma csak pozitív valós szám lehet, ezért $3 - x > 0$, amiből az értelmezési tartomány: $\\mathbf{x < 3}$ (vagy $x \\in \\; ]-\\infty; 3[$).</p>
                            <p><strong>b)</strong> A logaritmus definíciója szerint $3 - x = 2^0 = 1$, ahonnan $x = \\mathbf{2}$ (ami eleme az értelmezési tartománynak).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Az első $100$ pozitív egész szám közül véletlenszerűen kiválasztunk egyet. Adja meg annak a valószínűségét, hogy a kiválasztott szám osztható $5$-tel! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az első $100$ pozitív egész szám között $\\frac{100}{5} = 20$ darab $5$-tel osztható szám van, így a keresett valószínűség:</p>
                            <p>$$P = \\frac{20}{100} = \\mathbf{0,2} \\; (\\mathbf{20\\%})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg a következő egyenlet $[0; 2\\pi]$ intervallumba eső megoldásának pontos értékét! <em>(2 pont)</em></p>
                    <p>$$\\sin x = -1$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $[0; 2\\pi]$ intervallumon a szinuszfüggvény a $\\frac{3\\pi}{2}$ helyen veszi fel a $-1$ értéket:</p>
                            <p>$$x = \\mathbf{\\frac{3\\pi}{2}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Határozza meg a valós számok halmazán értelmezett $x \\mapsto 1 + \\cos x$ függvény értékkészletét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel minden $x \\in \\mathbb{R}$ esetén $-1 \\le \\cos x \\le 1$, ezért minden oldalhoz $1$-et adva $0 \\le 1 + \\cos x \\le 2$ adódik.</p>
                            <p>A függvény értékkészlete a $\\mathbf{[0; 2]}$ zárt intervallum.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy kör érinti az $y$ tengelyt. A kör középpontja a $K(-2; 3)$ pont. Adja meg a kör sugarát, és írja fel az egyenletét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a kör érinti az $y$ tengelyt, a középpontjának az $y$ tengelytől mért távolsága egyenlő a kör sugarával: $r = |-2| = \\mathbf{2}$.</p>
                            <p>A kör egyenlete a $(x - u)^2 + (y - v)^2 = r^2$ képlet alapján:</p>
                            <p>$$\\mathbf{(x + 2)^2 + (y - 3)^2 = 4}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Az ábrán látható függvény értelmezési tartománya a $[-2; 3]$ intervallum, két zérushelye $-1$ és $2$. Az értelmezési tartományának mely részhalmazán vesz fel a függvény pozitív értéket? <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 280 230" style="max-width: 100%; height: auto; color: var(--text-main); width: 260px;">
                            <defs>
                                <marker id="arrow-2014okt-10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="20" y1="30" x2="260" y2="30" />
                                <line x1="20" y1="70" x2="260" y2="70" />
                                <line x1="20" y1="150" x2="260" y2="150" />
                                <line x1="20" y1="190" x2="260" y2="190" />
                                <line x1="35" y1="15" x2="35" y2="215" />
                                <line x1="75" y1="15" x2="75" y2="215" />
                                <line x1="155" y1="15" x2="155" y2="215" />
                                <line x1="195" y1="15" x2="195" y2="215" />
                                <line x1="235" y1="15" x2="235" y2="215" />
                            </g>
                            <line x1="15" y1="110" x2="268" y2="110" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2014okt-10)" />
                            <line x1="115" y1="220" x2="115" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2014okt-10)" />
                            <text x="35" y="125" font-size="12" fill="currentColor" text-anchor="middle">-2</text>
                            <text x="75" y="125" font-size="12" fill="currentColor" text-anchor="middle">-1</text>
                            <text x="123" y="125" font-size="12" fill="currentColor" text-anchor="start">0</text>
                            <text x="155" y="125" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                            <text x="195" y="125" font-size="12" fill="currentColor" text-anchor="middle">2</text>
                            <text x="235" y="125" font-size="12" fill="currentColor" text-anchor="middle">3</text>
                            <text x="107" y="34" font-size="12" fill="currentColor" text-anchor="end">2</text>
                            <text x="107" y="74" font-size="12" fill="currentColor" text-anchor="end">1</text>
                            <text x="107" y="154" font-size="12" fill="currentColor" text-anchor="end">-1</text>
                            <text x="107" y="194" font-size="12" fill="currentColor" text-anchor="end">-2</text>
                            <text x="265" y="102" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="125" y="22" font-size="14" font-style="italic" fill="currentColor">y</text>
                            <path d="M 35 190 Q 135 -10 235 190" fill="none" stroke="currentColor" stroke-width="2" />
                            <circle cx="35" cy="190" r="3.5" fill="currentColor" />
                            <circle cx="235" cy="190" r="3.5" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikon a két zérushely között helyezkedik el szigorúan az $x$ tengely felett, a zérushelyeken pedig a függvényérték $0$, így azok nem tartoznak bele a megoldásba.</p>
                            <p>A kérdéses nyílt intervallum: $\\mathbf{]-1; 2[}$ (vagy $\\mathbf{(-1; 2)}$).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Oldja meg az alábbi egyenletrendszert a valós számpárok halmazán! Válaszát indokolja! <em>(4 pont)</em></p>
                    <p>$$\\begin{cases} 5x + y = 3 \\\\ x + y = 7 \\end{cases}$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Vonjuk ki az első egyenletből a másodikat (egyenlő együtthatók módszere):</p>
                            <p>$$(5x + y) - (x + y) = 3 - 7 \\implies 4x = -4 \\implies x = \\mathbf{-1}$$</p>
                            <p>Visszahelyettesítve a második egyenletbe: $-1 + y = 7 \\implies y = \\mathbf{8}$ (ellenőrizve az első egyenletet is: $5 \\cdot (-1) + 8 = 3$, teljesül).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Minden valós szám abszolút értéke pozitív.</li>
                        <li>$16^{\\frac{1}{4}} = 2$</li>
                        <li>Ha egy szám osztható $6$-tal és $9$-cel, akkor biztosan osztható $54$-gyel is.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: hamis</strong> — A $0$ abszolút értéke $0$, ami nem pozitív (hanem nemnegatív).</li>
                                <li><strong>B: igaz</strong> — $16^{\\frac{1}{4}} = \\sqrt[4]{16} = 2$.</li>
                                <li><strong>C: hamis</strong> — Ellenpélda a $18$, amely osztható $6$-tal és $9$-cel is, de nem osztható $54$-gyel ($\\text{lkkt}(6; 9) = 18$).</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2014-maj-kozep-part1",
            year: 2014,
            season: "május",
            part: "I",
            title: "2014. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Legyen $A$ halmaz a $8$-nál nem nagyobb pozitív egész számok halmaza, $B$ pedig a $3$-mal osztható egyjegyű pozitív egész számok halmaza. Elemeinek felsorolásával adja meg az $A$, a $B$, az $A \\cap B$ és az $A \\setminus B$ halmazt! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz elemei felsorolva, valamint a közös elemek (metszet) és az $A$ halmaz $B$-ben nem szereplő elemei (különbség):</p>
                            <ul>
                                <li>$A = \\mathbf{\\{1; 2; 3; 4; 5; 6; 7; 8\\}}$</li>
                                <li>$B = \\mathbf{\\{3; 6; 9\\}}$</li>
                                <li>$A \\cap B = \\mathbf{\\{3; 6\\}}$</li>
                                <li>$A \\setminus B = \\mathbf{\\{1; 2; 4; 5; 7; 8\\}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy konzerv tömege a konzervdobozzal együtt $750\\text{ gramm}$. A konzervdoboz tömege a teljes tömeg $12\\%$-a. Hány gramm a konzerv tartalma? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A konzerv tartalma a teljes tömeg $100\\% - 12\\% = 88\\%$-a:</p>
                            <p>$$750 \\cdot 0,88 = \\mathbf{660\\text{ gramm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Oldja meg a következő egyenletet a valós számok halmazán: $(x - 3)^2 + 2x = 14$. Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Bontsuk fel a zárójelet és rendezzük nullára az egyenletet:</p>
                            <p>$$x^2 - 6x + 9 + 2x = 14 \\implies x^2 - 4x - 5 = 0$$</p>
                            <p>A másodfokú egyenlet megoldóképletével (vagy szorzattá alakítással: $(x - 5)(x + 1) = 0$) a két valós megoldás: $x_1 = \\mathbf{5}$ és $x_2 = \\mathbf{-1}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Válassza ki az $f$ függvény hozzárendelési szabályát az A, B, C, D lehetőségek közül úgy, hogy az megfeleljen az alábbi értéktáblázatnak: <em>(2 pont)</em></p>
                    <div style="overflow-x: auto; margin: 0.75rem 0;">
                        <table style="border-collapse: collapse; margin: 0 auto; text-align: center;">
                            <tr>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.9rem;">$x$</th>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.9rem;">$-2$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.9rem;">$0$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.9rem;">$2$</td>
                            </tr>
                            <tr>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.9rem;">$f(x)$</th>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.9rem;">$-4$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.9rem;">$0$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.9rem;">$-4$</td>
                            </tr>
                        </table>
                    </div>
                    <ol type="A">
                        <li>$f(x) = 2x$</li>
                        <li>$f(x) = x^2$</li>
                        <li>$f(x) = -2x$</li>
                        <li>$f(x) = -x^2$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Behelyettesítéssel ellenőrizve: $f(-2) = -(-2)^2 = -4$, $f(0) = -0^2 = 0$, és $f(2) = -2^2 = -4$, tehát a <strong>D</strong> hozzárendelési szabály adja meg a táblázat értékeit.</p>
                            <p>A helyes válasz betűjele: $\\mathbf{D}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy osztályban $25$-en tanulnak angolul, $17$-en tanulnak németül. E két nyelv közül legalább az egyiket mindenki tanulja. Hányan tanulják mindkét nyelvet, ha az osztály létszáma $30$? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A szitaformula alapján $|A \\cup N| = |A| + |N| - |A \\cap N|$, ahonnan:</p>
                            <p>$$|A \\cap N| = 25 + 17 - 30 = \\mathbf{12\\text{ fő}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy termék árát az egyik hónapban $20\\%$-kal, majd a következő hónapban újabb $20\\%$-kal megemelték. A két áremelés együttesen hány százalékos áremelésnek felel meg? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $20\\%$-os áremelés az eredeti ár $1,2$-szeresére változtatja az árat, így a két egymást követő áremelés után az ár az eredeti ár:</p>
                            <p>$$1,2 \\cdot 1,2 = 1,44\\text{-szerese } (144\\%\\text{-a})$$</p>
                            <p>Ez összesen $\\mathbf{44\\%}$-os áremelésnek felel meg.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Melyik számjegy állhat a $\\overline{2582X}$ ötjegyű számban az $X$ helyén, ha a szám osztható $3$-mal? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy egész szám pontosan akkor osztható $3$-mal, ha a számjegyeinek összege osztható $3$-mal. A számjegyek összege $2 + 5 + 8 + 2 + X = 17 + X$, amely $X \\in \\{0; 1; \\dots; 9\\}$ esetén akkor osztható $3$-mal, ha $17 + X \\in \\{18; 21; 24\\}$.</p>
                            <p>Így $X$ lehetséges értékei: $\\mathbf{1; \\; 4; \\; 7}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az ábrán a $[-1; 5]$ intervallumon értelmezett függvény grafikonja látható. Válassza ki a felsoroltakból a függvény hozzárendelési szabályát! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 330 280" style="max-width: 100%; height: auto; color: var(--text-main); width: 300px;">
                            <defs>
                                <marker id="arrow-2014maj-8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="20" y1="30" x2="310" y2="30" />
                                <line x1="20" y1="60" x2="310" y2="60" />
                                <line x1="20" y1="90" x2="310" y2="90" />
                                <line x1="20" y1="150" x2="310" y2="150" />
                                <line x1="20" y1="180" x2="310" y2="180" />
                                <line x1="20" y1="210" x2="310" y2="210" />
                                <line x1="20" y1="240" x2="310" y2="240" />
                                <line x1="40" y1="15" x2="40" y2="265" />
                                <line x1="70" y1="15" x2="70" y2="265" />
                                <line x1="130" y1="15" x2="130" y2="265" />
                                <line x1="160" y1="15" x2="160" y2="265" />
                                <line x1="190" y1="15" x2="190" y2="265" />
                                <line x1="220" y1="15" x2="220" y2="265" />
                                <line x1="250" y1="15" x2="250" y2="265" />
                                <line x1="280" y1="15" x2="280" y2="265" />
                            </g>
                            <line x1="15" y1="120" x2="318" y2="120" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2014maj-8)" />
                            <line x1="100" y1="270" x2="100" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2014maj-8)" />
                            <text x="40" y="135" font-size="11" fill="currentColor" text-anchor="middle">-2</text>
                            <text x="70" y="135" font-size="11" fill="currentColor" text-anchor="middle">-1</text>
                            <text x="108" y="135" font-size="11" fill="currentColor" text-anchor="start">0</text>
                            <text x="130" y="135" font-size="11" fill="currentColor" text-anchor="middle">1</text>
                            <text x="160" y="135" font-size="11" fill="currentColor" text-anchor="middle">2</text>
                            <text x="190" y="135" font-size="11" fill="currentColor" text-anchor="middle">3</text>
                            <text x="220" y="135" font-size="11" fill="currentColor" text-anchor="middle">4</text>
                            <text x="250" y="135" font-size="11" fill="currentColor" text-anchor="middle">5</text>
                            <text x="280" y="135" font-size="11" fill="currentColor" text-anchor="middle">6</text>
                            <text x="92" y="34" font-size="11" fill="currentColor" text-anchor="end">3</text>
                            <text x="92" y="64" font-size="11" fill="currentColor" text-anchor="end">2</text>
                            <text x="92" y="94" font-size="11" fill="currentColor" text-anchor="end">1</text>
                            <text x="92" y="154" font-size="11" fill="currentColor" text-anchor="end">-1</text>
                            <text x="92" y="184" font-size="11" fill="currentColor" text-anchor="end">-2</text>
                            <text x="92" y="214" font-size="11" fill="currentColor" text-anchor="end">-3</text>
                            <text x="92" y="244" font-size="11" fill="currentColor" text-anchor="end">-4</text>
                            <text x="315" y="112" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="110" y="22" font-size="13" font-style="italic" fill="currentColor">y</text>
                            <polyline points="70,210 190,90 250,150" fill="none" stroke="currentColor" stroke-width="2" />
                            <circle cx="70" cy="210" r="3.5" fill="currentColor" />
                            <circle cx="250" cy="150" r="3.5" fill="currentColor" />
                        </svg>
                    </div>
                    <ol type="A">
                        <li>$x \\mapsto |x - 3| + 1$</li>
                        <li>$x \\mapsto -|x + 3| + 1$</li>
                        <li>$x \\mapsto -|x - 3| + 1$</li>
                        <li>$x \\mapsto -|x + 3| - 1$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikon az $x \\mapsto -|x|$ lefelé nyíló V-alakú grafikonjának az $x$ tengely pozitív irányába $3$ egységgel, az $y$ tengely pozitív irányába pedig $1$ egységgel történő eltolásával adódik (csúcsa a $(3; 1)$ pontban van), így hozzárendelési szabálya $x \\mapsto -|x - 3| + 1$.</p>
                            <p>A helyes válasz betűjele: $\\mathbf{C}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Adja meg az $x$ értékét, ha $\\log_2(x + 1) = 5$! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logaritmus definíciója szerint:</p>
                            <p>$$x + 1 = 2^5 = 32 \\implies x = \\mathbf{31}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy irodai számítógép-hálózat hat gépből áll. Mindegyik gép ezek közül három másikkal van közvetlenül összekötve. Rajzoljon egy olyan gráfot, amely ezt a hálózatot szemlélteti! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Olyan $6$ csúcsú gráfot kell rajzolnunk, amelyben minden csúcs fokszáma $3$ (például egy szabályos hatszög oldalai és a három főátlója):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 220 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                                    <g stroke="currentColor" stroke-width="1.6" fill="none">
                                        <polygon points="80,30 140,30 175,95 140,160 80,160 45,95" />
                                        <line x1="80" y1="30" x2="140" y2="160" />
                                        <line x1="140" y1="30" x2="80" y2="160" />
                                        <line x1="45" y1="95" x2="175" y2="95" />
                                    </g>
                                    <circle cx="80" cy="30" r="4" fill="currentColor" />
                                    <circle cx="140" cy="30" r="4" fill="currentColor" />
                                    <circle cx="175" cy="95" r="4" fill="currentColor" />
                                    <circle cx="140" cy="160" r="4" fill="currentColor" />
                                    <circle cx="80" cy="160" r="4" fill="currentColor" />
                                    <circle cx="45" cy="95" r="4" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy téglalap szomszédos oldalainak hossza $4,2\\text{ cm}$ és $5,6\\text{ cm}$. Mekkora a téglalap körülírt körének sugara? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A téglalap körülírt körének átmérője egyenlő a téglalap átlójának hosszával, amelyet a Pitagorasz-tétellel számíthatunk ki:</p>
                            <p>$$d = \\sqrt{4,2^2 + 5,6^2} = \\sqrt{17,64 + 31,36} = \\sqrt{49} = 7\\text{ cm}$$</p>
                            <p>A körülírt kör sugara az átmérő fele: $r = \\frac{7}{2} = \\mathbf{3,5\\text{ cm}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy kalapban $3$ piros, $4$ kék és $5$ zöld golyó van. Találomra kihúzunk a kalapból egy golyót. Adja meg annak valószínűségét, hogy a kihúzott golyó nem piros! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kalapban összesen $3 + 4 + 5 = 12$ golyó van, ebből $4 + 5 = 9$ nem piros, így a keresett valószínűség:</p>
                            <p>$$P = \\frac{9}{12} = \\frac{3}{4} = \\mathbf{0,75} \\; (\\mathbf{75\\%})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2013-okt-kozep-part1",
            year: 2013,
            season: "október",
            part: "I",
            title: "2013. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Az $A$ halmaz elemei a $(-5)$-nél nagyobb, de $2$-nél kisebb egész számok. $B$ a pozitív egész számok halmaza. Elemeinek felsorolásával adja meg az $A \\setminus B$ halmazt! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $A = \\{-4; -3; -2; -1; 0; 1\\}$ halmazból elhagyva a $B = \\mathbb{Z}^+$ pozitív egész számok halmazának elemeit (az $1$-et):</p>
                            <p>$$A \\setminus B = \\mathbf{\\{-4; -3; -2; -1; 0\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Adott a valós számok halmazán értelmezett $f(x) = |x - 4|$ függvény. Mely $x$ értékek esetén lesz $f(x) = 6$? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $|x - 4| = 6$ egyenlet két esetre bontható:</p>
                            <ul>
                                <li>$x - 4 = -6 \\implies x_1 = \\mathbf{-2}$</li>
                                <li>$x - 4 = 6 \\implies x_2 = \\mathbf{10}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Oldja meg a $[-\\pi; \\pi]$ zárt intervallumon a $\\cos x = \\frac{1}{2}$ egyenletet! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A koszinuszfüggvény a $[-\\pi; \\pi]$ intervallumon két helyen veszi fel az $\\frac{1}{2}$ értéket:</p>
                            <p>$$x_1 = \\mathbf{\\frac{\\pi}{3}}, \\quad x_2 = \\mathbf{-\\frac{\\pi}{3}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Két különböző pozitív egész szám legnagyobb közös osztója mindig kisebb mindkét számnál.</li>
                        <li>Két különböző pozitív egész szám legnagyobb közös osztója mindig osztója a két szám összegének.</li>
                        <li>Két különböző pozitív egész szám legnagyobb közös osztója nem lehet $1$.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: hamis</strong> — Ha az egyik szám osztója a másiknak (például $2$ és $6$), akkor $\\text{lnko}(2; 6) = 2$, ami egyenlő a kisebb számmal.</li>
                                <li><strong>B: igaz</strong> — Ha $d$ osztója $a$-nak és $b$-nek is, akkor az $(a + b)$ összegnek is osztója.</li>
                                <li><strong>C: hamis</strong> — Relatív prímek (például $2$ és $3$) legnagyobb közös osztója $1$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy országban egy választáson a szavazókorú népesség $63,5\\%$-a vett részt. A győztes pártra a résztvevők $43,6\\%$-a szavazott. Hány fős a szavazókorú népesség, ha a győztes pártra $4\\,152\\,900$ fő szavazott? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje $x$ a szavazókorú népesség létszámát! Ekkor a résztvevők száma $0,635x$, a győztes pártra szavazók száma pedig ennek $43,6\\%$-a:</p>
                            <p>$$x \\cdot 0,635 \\cdot 0,436 = 4\\,152\\,900 \\implies x \\cdot 0,27686 = 4\\,152\\,900$$</p>
                            <p>A szavazókorú népesség létszáma: $x = \\frac{4\\,152\\,900}{0,27686} = \\mathbf{15\\,000\\,000\\text{ fő}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Az ábrán az $x \\mapsto m \\cdot x + b$ lineáris függvény grafikonjának egy részlete látható. Határozza meg $m$ és $b$ értékét! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 360 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 340px;">
                            <defs>
                                <marker id="arrow-2013okt-6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="15" y1="20" x2="345" y2="20" />
                                <line x1="15" y1="37" x2="345" y2="37" />
                                <line x1="15" y1="54" x2="345" y2="54" />
                                <line x1="15" y1="71" x2="345" y2="71" />
                                <line x1="15" y1="88" x2="345" y2="88" />
                                <line x1="15" y1="105" x2="345" y2="105" />
                                <line x1="15" y1="122" x2="345" y2="122" />
                                <line x1="15" y1="139" x2="345" y2="139" />
                                <line x1="20" y1="10" x2="20" y2="175" />
                                <line x1="90" y1="10" x2="90" y2="175" />
                                <line x1="125" y1="10" x2="125" y2="175" />
                                <line x1="160" y1="10" x2="160" y2="175" />
                                <line x1="195" y1="10" x2="195" y2="175" />
                                <line x1="230" y1="10" x2="230" y2="175" />
                                <line x1="265" y1="10" x2="265" y2="175" />
                                <line x1="300" y1="10" x2="300" y2="175" />
                                <line x1="335" y1="10" x2="335" y2="175" />
                            </g>
                            <line x1="15" y1="156" x2="352" y2="156" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2013okt-6)" />
                            <line x1="55" y1="178" x2="55" y2="8" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2013okt-6)" />
                            <text x="61" y="169" font-size="11" fill="currentColor" text-anchor="start">0</text>
                            <text x="90" y="169" font-size="11" fill="currentColor" text-anchor="middle">1</text>
                            <text x="125" y="169" font-size="11" fill="currentColor" text-anchor="middle">2</text>
                            <text x="160" y="169" font-size="11" fill="currentColor" text-anchor="middle">3</text>
                            <text x="195" y="169" font-size="11" fill="currentColor" text-anchor="middle">4</text>
                            <text x="230" y="169" font-size="11" fill="currentColor" text-anchor="middle">5</text>
                            <text x="265" y="169" font-size="11" fill="currentColor" text-anchor="middle">6</text>
                            <text x="300" y="169" font-size="11" fill="currentColor" text-anchor="middle">7</text>
                            <text x="335" y="169" font-size="11" fill="currentColor" text-anchor="middle">8</text>
                            <text x="49" y="153" font-size="11" fill="currentColor" text-anchor="end">0</text>
                            <text x="49" y="143" font-size="11" fill="currentColor" text-anchor="end">20</text>
                            <text x="49" y="75" font-size="11" fill="currentColor" text-anchor="end">100</text>
                            <text x="348" y="149" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="64" y="17" font-size="13" font-style="italic" fill="currentColor">y</text>
                            <line x1="20" y1="20" x2="335" y2="173" stroke="currentColor" stroke-width="2" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A beosztásból leolvasható, hogy az $y$ tengelyen egy egység $20$-nak felel meg. Az egyenes az $y$ tengelyt a $(0; 140)$ pontban metszi, így $b = \\mathbf{140}$. Az $x$ tengelyt a $(7; 0)$ pontban metszi, ezért a meredeksége:</p>
                            <p>$$m = \\frac{0 - 140}{7 - 0} = \\mathbf{-20}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg, hogy az alábbi geometriai transzformációk közül melyek viszik át önmagába az ábrán látható, háromszög alakú (sugárveszélyt jelző) táblát! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 200 180" style="max-width: 100%; height: auto; color: var(--text-main); width: 175px;">
                            <polygon points="100,15 185,162 15,162" fill="var(--bg-surface)" stroke="currentColor" stroke-width="8" stroke-linejoin="round" />
                            <g transform="translate(100, 112)" fill="currentColor">
                                <circle cx="0" cy="0" r="8.5" />
                                <path d="M -7,-12.1 L -22,-38.1 A 44,44 0 0,1 22,-38.1 L 7,-12.1 A 14,14 0 0,0 -7,-12.1 Z" />
                                <path d="M 14,0 L 44,0 A 44,44 0 0,1 22,38.1 L 7,12.1 A 14,14 0 0,0 14,0 Z" />
                                <path d="M -7,12.1 L -22,38.1 A 44,44 0 0,1 -44,0 L -14,0 A 14,14 0 0,0 -7,12.1 Z" />
                            </g>
                        </svg>
                    </div>
                    <ol type="A">
                        <li>$60^\\circ$-os elforgatás a tábla középpontja körül.</li>
                        <li>$120^\\circ$-os elforgatás a tábla középpontja körül.</li>
                        <li>Középpontos tükrözés a tábla középpontjára.</li>
                        <li>Tengelyes tükrözés a tábla középpontján és a tábla egyik csúcsán átmenő tengelyre.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A szabályos háromszög alakú tábla forgásszimmetrikus $120^\\circ$-os szöggel (<strong>B</strong>), valamint szimmetrikus a három szimmetriatengelyére (<strong>D</strong>). A $60^\\circ$-os elforgatás és a középpontos tükrözés ($180^\\circ$-os forgatás) fejre állítaná a háromszöget.</p>
                            <p>A jó válaszok betűjele: $\\mathbf{B}$ és $\\mathbf{D}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy számtani sorozat hatodik tagja $15$, kilencedik tagja $0$. Számítsa ki a sorozat első tagját! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számtani sorozat differenciáját $d$-vel jelölve $a_9 - a_6 = 3d$, tehát:</p>
                            <p>$$3d = 0 - 15 = -15 \\implies d = -5$$</p>
                            <p>Mivel $a_6 = a_1 + 5d$, ezért $15 = a_1 + 5 \\cdot (-5)$, ahonnan a sorozat első tagja $a_1 = \\mathbf{40}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Rajzoljon egy olyan $5$ csúcsú gráfot, melyben a csúcsok fokszámának összege $12$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A fokszámok összege az élek számának kétszerese, így egy $5$ csúcsú és $6$ élű gráfot kell rajzolnunk (például egy $5$ csúcsú kör és egy átlója):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 220 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                                    <g stroke="currentColor" stroke-width="1.6" fill="none">
                                        <polygon points="110,25 180,76 153,160 67,160 40,76" />
                                        <line x1="40" y1="76" x2="180" y2="76" />
                                    </g>
                                    <circle cx="110" cy="25" r="4" fill="currentColor" />
                                    <circle cx="180" cy="76" r="4" fill="currentColor" />
                                    <circle cx="153" cy="160" r="4" fill="currentColor" />
                                    <circle cx="67" cy="160" r="4" fill="currentColor" />
                                    <circle cx="40" cy="76" r="4" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Az ábrán az $f: [-2; 1] \\to \\mathbb{R}$; $f(x) = a^x$ függvény grafikonja látható. <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 310 270" style="max-width: 100%; height: auto; color: var(--text-main); width: 290px;">
                            <defs>
                                <marker id="arrow-2013okt-10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="20" y1="30" x2="290" y2="30" />
                                <line x1="20" y1="55" x2="290" y2="55" />
                                <line x1="20" y1="80" x2="290" y2="80" />
                                <line x1="20" y1="105" x2="290" y2="105" />
                                <line x1="20" y1="130" x2="290" y2="130" />
                                <line x1="20" y1="155" x2="290" y2="155" />
                                <line x1="20" y1="180" x2="290" y2="180" />
                                <line x1="20" y1="205" x2="290" y2="205" />
                                <line x1="25" y1="15" x2="25" y2="245" />
                                <line x1="55" y1="15" x2="55" y2="245" />
                                <line x1="85" y1="15" x2="85" y2="245" />
                                <line x1="115" y1="15" x2="115" y2="245" />
                                <line x1="145" y1="15" x2="145" y2="245" />
                                <line x1="205" y1="15" x2="205" y2="245" />
                                <line x1="235" y1="15" x2="235" y2="245" />
                                <line x1="265" y1="15" x2="265" y2="245" />
                                <line x1="295" y1="15" x2="295" y2="245" />
                            </g>
                            <line x1="15" y1="230" x2="302" y2="230" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2013okt-10)" />
                            <line x1="175" y1="250" x2="175" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2013okt-10)" />
                            <text x="25" y="244" font-size="10" fill="currentColor" text-anchor="middle">-2,5</text>
                            <text x="55" y="244" font-size="10" fill="currentColor" text-anchor="middle">-2</text>
                            <text x="85" y="244" font-size="10" fill="currentColor" text-anchor="middle">-1,5</text>
                            <text x="115" y="244" font-size="10" fill="currentColor" text-anchor="middle">-1</text>
                            <text x="145" y="244" font-size="10" fill="currentColor" text-anchor="middle">-0,5</text>
                            <text x="181" y="244" font-size="10" fill="currentColor" text-anchor="start">0</text>
                            <text x="205" y="244" font-size="10" fill="currentColor" text-anchor="middle">0,5</text>
                            <text x="235" y="244" font-size="10" fill="currentColor" text-anchor="middle">1</text>
                            <text x="265" y="244" font-size="10" fill="currentColor" text-anchor="middle">1,5</text>
                            <text x="295" y="244" font-size="10" fill="currentColor" text-anchor="middle">2</text>
                            <text x="169" y="227" font-size="10" fill="currentColor" text-anchor="end">0</text>
                            <text x="169" y="209" font-size="10" fill="currentColor" text-anchor="end">0,5</text>
                            <text x="169" y="184" font-size="10" fill="currentColor" text-anchor="end">1</text>
                            <text x="169" y="159" font-size="10" fill="currentColor" text-anchor="end">1,5</text>
                            <text x="169" y="134" font-size="10" fill="currentColor" text-anchor="end">2</text>
                            <text x="169" y="109" font-size="10" fill="currentColor" text-anchor="end">2,5</text>
                            <text x="169" y="84" font-size="10" fill="currentColor" text-anchor="end">3</text>
                            <text x="169" y="59" font-size="10" fill="currentColor" text-anchor="end">3,5</text>
                            <text x="169" y="34" font-size="10" fill="currentColor" text-anchor="end">4</text>
                            <text x="298" y="222" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="184" y="21" font-size="13" font-style="italic" fill="currentColor">y</text>
                            <path d="M 55 30 C 85 95, 115 130, 115 130 C 145 162, 175 180, 175 180 C 205 196, 235 205, 235 205" fill="none" stroke="currentColor" stroke-width="2" />
                            <circle cx="55" cy="30" r="3.5" fill="currentColor" />
                            <circle cx="235" cy="205" r="3.5" fill="currentColor" />
                        </svg>
                    </div>
                    <ol type="a">
                        <li>Adja meg az $f$ függvény értékkészletét!</li>
                        <li>Határozza meg az $a$ szám értékét!</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p><strong>a)</strong> A grafikonról leolvasható, hogy a függvény értékkészlete a $\\mathbf{[0,5; 4]}$ zárt intervallum.</p>
                            <p><strong>b)</strong> A grafikon áthalad az $(1; 0,5)$ ponton, így $f(1) = a^1 = 0,5$, ahonnan $a = \\mathbf{0,5}$ (vagy $\\mathbf{\\frac{1}{2}}$).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Adja meg annak az eseménynek a valószínűségét, hogy egy szabályos dobókockával egyszer dobva a dobott szám osztója a $60$-nak! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A dobókockán szereplő számok ($1, 2, 3, 4, 5, 6$) mindegyike osztója a $60$-nak, ezért ez biztos esemény.</p>
                            <p>A keresett valószínűség: $\\frac{6}{6} = \\mathbf{1}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy gyümölcsárus háromféle almát kínál a piacon. A teljes készletről kördiagramot készítettünk. Írja a táblázat megfelelő mezőibe a hiányzó adatokat! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 310 180" style="max-width: 100%; height: auto; color: var(--text-main); width: 290px;">
                            <defs>
                                <pattern id="hatch-2013okt-12" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                                    <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="2" />
                                </pattern>
                            </defs>
                            <path d="M 90,90 L 90,15 A 75,75 0 0,1 155,127.5 Z" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" />
                            <path d="M 90,90 L 155,127.5 A 75,75 0 0,1 52.5,155 Z" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.5" />
                            <path d="M 90,90 L 52.5,155 A 75,75 0 0,1 90,15 Z" fill="url(#hatch-2013okt-12)" stroke="currentColor" stroke-width="1.5" />
                            <text x="116" y="76" font-size="12" fill="currentColor" text-anchor="middle">120°</text>
                            <text x="98" y="130" font-size="12" fill="currentColor" text-anchor="middle">90°</text>
                            <rect x="190" y="32" width="32" height="22" fill="url(#hatch-2013okt-12)" stroke="currentColor" stroke-width="1.2" />
                            <text x="230" y="48" font-size="13" fill="currentColor">idared</text>
                            <rect x="190" y="76" width="32" height="22" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1.2" />
                            <text x="230" y="92" font-size="13" fill="currentColor">jonatán</text>
                            <rect x="190" y="120" width="32" height="22" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.2" />
                            <text x="230" y="136" font-size="13" fill="currentColor">starking</text>
                        </svg>
                    </div>
                    <div style="overflow-x: auto; margin: 0.75rem 0;">
                        <table style="border-collapse: collapse; margin: 0 auto; text-align: center;">
                            <tr>
                                <th style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">Alma fajtája</th>
                                <th style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">A körcikk középponti szöge (fok)</th>
                                <th style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">Mennyiség (kg)</th>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">jonatán</td>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">$90$</td>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;"></td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">idared</td>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;"></td>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;"></td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">starking</td>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">$120$</td>
                                <td style="border: 1px solid currentColor; padding: 0.4rem 0.8rem;">$48$</td>
                            </tr>
                        </table>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A starking $120^\\circ$-os körcikkéhez $48\\text{ kg}$ tartozik, tehát $1^\\circ$-hoz $\\frac{48}{120} = 0,4\\text{ kg}$ alma tartozik. Az idared középponti szöge $360^\\circ - (90^\\circ + 120^\\circ) = 150^\\circ$.</p>
                            <ul>
                                <li><strong>jonatán mennyisége:</strong> $90 \\cdot 0,4 = \\mathbf{36\\text{ kg}}$</li>
                                <li><strong>idared középponti szöge:</strong> $\\mathbf{150^\\circ}$</li>
                                <li><strong>idared mennyisége:</strong> $150 \\cdot 0,4 = \\mathbf{60\\text{ kg}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2013-maj-kozep-part1",
            year: 2013,
            season: "május",
            part: "I",
            title: "2013. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Az $A$ és $B$ halmazokról tudjuk, hogy $A \\cup B = \\{1; 2; 3; 4; 5; 6; 7; 8; 9\\}$ és $B \\setminus A = \\{1; 2; 4; 7\\}$. Elemeinek felsorolásával adja meg az $A$ halmazt! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $A \\cup B$ egyesítésből elhagyva a csak $B$-hez tartozó $B \\setminus A$ elemeket, pontosan az $A$ halmaz elemeit kapjuk meg:</p>
                            <p>$$A = (A \\cup B) \\setminus (B \\setminus A) = \\mathbf{\\{3; 5; 6; 8; 9\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy kis cégnél nyolcan dolgoznak: hat beosztott és két főnök. A főnökök átlagos havi jövedelme $190\\,000\\text{ Ft}$, a beosztottaké $150\\,000\\text{ Ft}$. Hány forint a cég nyolc dolgozójának átlagos havi jövedelme? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Súlyozott számtani közép alkalmazásával:</p>
                            <p>$$\\frac{2 \\cdot 190\\,000 + 6 \\cdot 150\\,000}{8} = \\frac{380\\,000 + 900\\,000}{8} = \\frac{1\\,280\\,000}{8} = \\mathbf{160\\,000\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Az ábra egy sütemény alapanyagköltségeinek megoszlását mutatja. Számítsa ki a „vaj” feliratú körcikk középponti szögének nagyságát fokban! Válaszát indokolja! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 260 260" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                            <circle cx="130" cy="130" r="115" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                            <line x1="130" y1="130" x2="245" y2="130" stroke="currentColor" stroke-width="1.5" />
                            <line x1="130" y1="130" x2="195.8" y2="224.2" stroke="currentColor" stroke-width="1.5" />
                            <line x1="130" y1="130" x2="15.7" y2="143" stroke="currentColor" stroke-width="1.5" />
                            <line x1="130" y1="130" x2="94.5" y2="20.6" stroke="currentColor" stroke-width="1.5" />
                            <line x1="130" y1="130" x2="191.2" y2="32.6" stroke="currentColor" stroke-width="1.5" />
                            <text x="142" y="54" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">tojás</text>
                            <text x="142" y="72" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">90 Ft</text>
                            <text x="196" y="96" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">liszt</text>
                            <text x="196" y="114" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">100 Ft</text>
                            <text x="195" y="152" font-size="12" font-weight="bold" fill="currentColor" text-anchor="middle">egyebek</text>
                            <text x="200" y="170" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">70 Ft</text>
                            <text x="108" y="185" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">vaj</text>
                            <text x="108" y="205" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">240 Ft</text>
                            <text x="68" y="88" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">cukor</text>
                            <text x="68" y="106" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">140 Ft</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A sütemény összköltsége: $240 + 140 + 90 + 100 + 70 = 640\\text{ Ft}$. Ebből a vaj költsége $\\frac{240}{640} = \\frac{3}{8}$ rész, így a hozzátartozó körcikk középponti szöge:</p>
                            <p>$$\\frac{3}{8} \\cdot 360^\\circ = \\mathbf{135^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Az alábbi hozzárendelési utasítással megadott, a valós számok halmazán értelmezett függvények közül kettőnek egy-egy részletét ábrázoltuk. Adja meg a grafikonokhoz tartozó hozzárendelési utasítások betűjelét! <em>(2 pont)</em></p>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin: 0.75rem 0;">
                        <div style="text-align: center;">
                            <svg viewBox="0 0 280 225" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <defs>
                                    <marker id="arrow-2013maj-4a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                    </marker>
                                </defs>
                                <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                    <line x1="15" y1="25" x2="265" y2="25" />
                                    <line x1="15" y1="50" x2="265" y2="50" />
                                    <line x1="15" y1="75" x2="265" y2="75" />
                                    <line x1="15" y1="100" x2="265" y2="100" />
                                    <line x1="15" y1="150" x2="265" y2="150" />
                                    <line x1="15" y1="175" x2="265" y2="175" />
                                    <line x1="40" y1="12" x2="40" y2="195" />
                                    <line x1="65" y1="12" x2="65" y2="195" />
                                    <line x1="90" y1="12" x2="90" y2="195" />
                                    <line x1="115" y1="12" x2="115" y2="195" />
                                    <line x1="165" y1="12" x2="165" y2="195" />
                                    <line x1="190" y1="12" x2="190" y2="195" />
                                    <line x1="215" y1="12" x2="215" y2="195" />
                                    <line x1="240" y1="12" x2="240" y2="195" />
                                </g>
                                <line x1="15" y1="125" x2="270" y2="125" stroke="currentColor" stroke-width="1.4" marker-end="url(#arrow-2013maj-4a)" />
                                <line x1="140" y1="195" x2="140" y2="10" stroke="currentColor" stroke-width="1.4" marker-end="url(#arrow-2013maj-4a)" />
                                <text x="40" y="138" font-size="10" fill="currentColor" text-anchor="middle">-4</text>
                                <text x="65" y="138" font-size="10" fill="currentColor" text-anchor="middle">-3</text>
                                <text x="90" y="138" font-size="10" fill="currentColor" text-anchor="middle">-2</text>
                                <text x="115" y="138" font-size="10" fill="currentColor" text-anchor="middle">-1</text>
                                <text x="134" y="121" font-size="10" fill="currentColor" text-anchor="end">0</text>
                                <text x="165" y="138" font-size="10" fill="currentColor" text-anchor="middle">1</text>
                                <text x="190" y="138" font-size="10" fill="currentColor" text-anchor="middle">2</text>
                                <text x="215" y="138" font-size="10" fill="currentColor" text-anchor="middle">3</text>
                                <text x="240" y="138" font-size="10" fill="currentColor" text-anchor="middle">4</text>
                                <text x="133" y="29" font-size="10" fill="currentColor" text-anchor="end">4</text>
                                <text x="133" y="54" font-size="10" fill="currentColor" text-anchor="end">3</text>
                                <text x="133" y="79" font-size="10" fill="currentColor" text-anchor="end">2</text>
                                <text x="133" y="104" font-size="10" fill="currentColor" text-anchor="end">1</text>
                                <text x="133" y="154" font-size="10" fill="currentColor" text-anchor="end">-1</text>
                                <text x="133" y="179" font-size="10" fill="currentColor" text-anchor="end">-2</text>
                                <text x="266" y="138" font-size="12" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                                <text x="148" y="20" font-size="12" font-style="italic" fill="currentColor">y</text>
                                <polyline points="15,50 140,175 252.5,62.5" fill="none" stroke="currentColor" stroke-width="1.8" />
                                <text x="140" y="216" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">1)</text>
                            </svg>
                        </div>
                        <div style="text-align: center;">
                            <svg viewBox="0 0 280 225" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <defs>
                                    <marker id="arrow-2013maj-4b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                    </marker>
                                </defs>
                                <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                    <line x1="15" y1="35" x2="265" y2="35" />
                                    <line x1="15" y1="60" x2="265" y2="60" />
                                    <line x1="15" y1="85" x2="265" y2="85" />
                                    <line x1="15" y1="110" x2="265" y2="110" />
                                    <line x1="15" y1="160" x2="265" y2="160" />
                                    <line x1="45" y1="12" x2="45" y2="185" />
                                    <line x1="70" y1="12" x2="70" y2="185" />
                                    <line x1="95" y1="12" x2="95" y2="185" />
                                    <line x1="120" y1="12" x2="120" y2="185" />
                                    <line x1="170" y1="12" x2="170" y2="185" />
                                    <line x1="195" y1="12" x2="195" y2="185" />
                                    <line x1="220" y1="12" x2="220" y2="185" />
                                    <line x1="245" y1="12" x2="245" y2="185" />
                                </g>
                                <line x1="15" y1="135" x2="270" y2="135" stroke="currentColor" stroke-width="1.4" marker-end="url(#arrow-2013maj-4b)" />
                                <line x1="145" y1="185" x2="145" y2="10" stroke="currentColor" stroke-width="1.4" marker-end="url(#arrow-2013maj-4b)" />
                                <text x="45" y="148" font-size="10" fill="currentColor" text-anchor="middle">-4</text>
                                <text x="70" y="148" font-size="10" fill="currentColor" text-anchor="middle">-3</text>
                                <text x="95" y="148" font-size="10" fill="currentColor" text-anchor="middle">-2</text>
                                <text x="120" y="148" font-size="10" fill="currentColor" text-anchor="middle">-1</text>
                                <text x="139" y="131" font-size="10" fill="currentColor" text-anchor="end">0</text>
                                <text x="170" y="148" font-size="10" fill="currentColor" text-anchor="middle">1</text>
                                <text x="195" y="148" font-size="10" fill="currentColor" text-anchor="middle">2</text>
                                <text x="220" y="148" font-size="10" fill="currentColor" text-anchor="middle">3</text>
                                <text x="245" y="148" font-size="10" fill="currentColor" text-anchor="middle">4</text>
                                <text x="138" y="39" font-size="10" fill="currentColor" text-anchor="end">4</text>
                                <text x="138" y="64" font-size="10" fill="currentColor" text-anchor="end">3</text>
                                <text x="138" y="89" font-size="10" fill="currentColor" text-anchor="end">2</text>
                                <text x="138" y="114" font-size="10" fill="currentColor" text-anchor="end">1</text>
                                <text x="138" y="164" font-size="10" fill="currentColor" text-anchor="end">-1</text>
                                <text x="266" y="148" font-size="12" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                                <text x="153" y="20" font-size="12" font-style="italic" fill="currentColor">y</text>
                                <polyline points="27.5,67.5 95,135 220,10" fill="none" stroke="currentColor" stroke-width="1.8" />
                                <text x="140" y="216" font-size="13" font-weight="bold" fill="currentColor" text-anchor="middle">2)</text>
                            </svg>
                        </div>
                    </div>
                    <ol type="A">
                        <li>$x \\mapsto |x + 2|$</li>
                        <li>$x \\mapsto |x - 2|$</li>
                        <li>$x \\mapsto |x| - 2$</li>
                        <li>$x \\mapsto |x| + 2$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az <strong>1)</strong> grafikon az $x \\mapsto |x|$ grafikonjának $2$ egységgel lefelé történő eltolásával adódik (csúcsa a $(0; -2)$ pontban van), így a párja a <strong>C</strong>. A <strong>2)</strong> grafikon az $x \\mapsto |x|$ grafikonjának balra $2$ egységgel történő eltolásával adódik (csúcsa a $(-2; 0)$ pontban van), így a párja az <strong>A</strong>.</p>
                            <ul>
                                <li><strong>1)</strong> párja: $\\mathbf{C}$</li>
                                <li><strong>2)</strong> párja: $\\mathbf{A}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> A vízszintessel $6,5^\\circ$-ot bezáró egyenes út végpontja $124\\text{ méterrel}$ magasabban van, mint a kiindulópontja. Hány méter hosszú az út? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az út hossza ($x$), a magasságkülönbség ($124\\text{ m}$) és a vízszintes vetület egy derékszögű háromszöget alkotnak, amelyben a $6,5^\\circ$-os szöggel szemközti befogó $124\\text{ m}$, az átfogó pedig $x$:</p>
                            <p>$$\\sin 6,5^\\circ = \\frac{124}{x} \\implies x = \\frac{124}{\\sin 6,5^\\circ} \\approx \\mathbf{1095\\text{ méter}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adja meg a $2x + y = 4$ egyenletű egyenes és az $x$ tengely $M$ metszéspontjának a koordinátáit, valamint az egyenes meredekségét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $x$ tengelyen $y = 0$, így $2x + 0 = 4 \\implies x = 2$, tehát a metszéspont koordinátái: $M(\\mathbf{2; 0})$.</p>
                            <p>Az egyenes egyenletét $y$-ra rendezve: $y = -2x + 4$, amiből az egyenes meredeksége: $\\mathbf{-2}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg az $x \\mapsto x^2 + 10x + 21$ ($x \\in \\mathbb{R}$) másodfokú függvény minimumhelyét és minimumának értékét! Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Teljes négyzetté alakítva a függvény hozzárendelési szabályát:</p>
                            <p>$$x^2 + 10x + 21 = (x + 5)^2 - 25 + 21 = (x + 5)^2 - 4$$</p>
                            <p>Mivel $(x + 5)^2 \\ge 0$ minden valós $x$-re, a legkisebb értéket akkor veszi fel, ha $x + 5 = 0$:</p>
                            <ul>
                                <li><strong>A minimumhely:</strong> $\\mathbf{-5}$</li>
                                <li><strong>A minimum értéke:</strong> $\\mathbf{-4}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Adja meg a következő állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>A $\\{0; 1; 2; 3; 4\\}$ adathalmaz szórása $4$.</li>
                        <li>Ha egy sokszög minden oldala egyenlő hosszú, akkor a sokszög szabályos.</li>
                        <li>A $4$ és a $9$ mértani közepe $6$.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: hamis</strong> — Az átlag $2$, a szórás $\\sqrt{\\frac{(-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2}{5}} = \\sqrt{2} \\neq 4$.</li>
                                <li><strong>B: hamis</strong> — Ellenpélda a nem négyzet rombusz, amelynek minden oldala egyenlő hosszú, de a szögei nem egyenlők, így nem szabályos.</li>
                                <li><strong>C: igaz</strong> — A két pozitív szám mértani közepe $\\sqrt{4 \\cdot 9} = \\sqrt{36} = 6$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Két gömb sugarának aránya $2 : 1$. A nagyobb gömb térfogata $k$-szorosa a kisebb gömb térfogatának. Adja meg $k$ értékét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Hasonló testek térfogatának aránya a hasonlóság arányának köbével egyenlő:</p>
                            <p>$$k = 2^3 = \\mathbf{8}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy futóverseny döntőjébe hat versenyző jutott, jelöljük őket A, B, C, D, E és F betűvel. A cél előtt pár méterrel már látható, hogy C biztosan utolsó lesz, továbbá az is biztos, hogy B és D osztozik majd az első két helyen. Hányféleképpen alakulhat a hat versenyző sorrendje a célban, ha nincs holtverseny? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az első két helyen B és D $2! = 2$-féleképpen végezhet (BD vagy DB), a $6.$ helyen biztosan C ér célba ($1$ lehetőség), a köztes $3., 4., 5.$ helyeken pedig A, E és F sorrendje $3! = 6$-féle lehet.</p>
                            <p>Összesen $2 \\cdot 6 \\cdot 1 = \\mathbf{12}$-féleképpen alakulhat a befutási sorrend.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Réka év végi bizonyítványában a következő osztályzatok szerepelnek: $4; \\; 2; \\; 3; \\; 5; \\; 5; \\; 4; \\; 5; \\; 5; \\; 4$. Adja meg Réka osztályzatainak móduszát és mediánját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Rendezzük az $9$ darab osztályzatot növekvő sorrendbe: $2; \\; 3; \\; 4; \\; 4; \\; 4; \\; 5; \\; 5; \\; 5; \\; 5$.</p>
                            <ul>
                                <li><strong>A módusz</strong> (a leggyakoribb elem, négy darab van belőle): $\\mathbf{5}$</li>
                                <li><strong>A medián</strong> (a középső, $5.$ elem): $\\mathbf{4}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Adja meg annak valószínűségét, hogy a $7, \\; 8, \\; 9, \\; 10, \\; 11, \\; 12, \\; 13, \\; 14$ számok közül egyet véletlenszerűen kiválasztva a kiválasztott szám prím! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A megadott $8$ darab szám közül $3$ prímszám van ($7$, $11$ és $13$), így a keresett valószínűség:</p>
                            <p>$$P = \\frac{3}{8} = \\mathbf{0,375} \\; (\\mathbf{37,5\\%})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2012-okt-kozep-part1",
            year: 2012,
            season: "október",
            part: "I",
            title: "2012. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Az $\\{a_n\\}$ számtani sorozat első tagja és differenciája is $4$. Adja meg a sorozat $26.$ tagját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számtani sorozat $n$-edik tagjának képlete alapján ($a_n = a_1 + (n - 1)d$):</p>
                            <p>$$a_{26} = 4 + 25 \\cdot 4 = \\mathbf{104}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Az $A$ és $B$ halmazokról tudjuk, hogy $A \\cup B = \\{1; 2; 3; 4; 5; 6\\}$, $A \\setminus B = \\{1; 4\\}$ és $A \\cap B = \\{2; 5\\}$. Sorolja fel az $A$ és a $B$ halmaz elemeit! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $A$ halmaz a csak $A$-hoz tartozó és a közös elemekből áll, a $B$ halmaz pedig az $A \\cup B$ egyesítés többi eleméből és a közös elemekből:</p>
                            <ul>
                                <li>$A = \\mathbf{\\{1; 2; 4; 5\\}}$</li>
                                <li>$B = \\mathbf{\\{2; 3; 5; 6\\}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Adja meg azt az $x$ valós számot, melyre a következő egyenlőség teljesül! <em>(2 pont)</em></p>
                    <p>$$\\frac{1}{2} \\cdot \\sqrt{x} = 2$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mindkét oldalt megszorozva $2$-vel $\\sqrt{x} = 4$ adódik, négyzetre emelve pedig:</p>
                            <p>$$x = \\mathbf{16}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy középiskolának $480$ tanulója van. A diákok egy része kollégiumban lakik, a többiek bejárók. A bejárók és a kollégisták nemek szerinti eloszlását mutatja a kördiagram. Adja meg a kollégista fiúk számát! Válaszát indokolja! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 380 240" style="max-width: 100%; height: auto; color: var(--text-main); width: 350px;">
                            <defs>
                                <pattern id="hatch-2012okt-4" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                                    <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1.8" />
                                </pattern>
                            </defs>
                            <path d="M 190,120 L 190,30 A 90,90 0 0,1 280,120 Z" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" />
                            <path d="M 190,120 L 280,120 A 90,90 0 0,1 145,197.9 Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.5" />
                            <path d="M 190,120 L 145,197.9 A 90,90 0 0,1 126.4,56.4 Z" fill="url(#hatch-2012okt-4)" stroke="currentColor" stroke-width="1.5" />
                            <path d="M 190,120 L 126.4,56.4 A 90,90 0 0,1 190,30 Z" fill="currentColor" fill-opacity="0.55" stroke="currentColor" stroke-width="1.5" />
                            <text x="220" y="96" font-size="12" fill="currentColor" text-anchor="middle">90°</text>
                            <text x="216" y="156" font-size="12" fill="currentColor" text-anchor="middle">120°</text>
                            <text x="148" y="128" font-size="12" fill="currentColor" text-anchor="middle">105°</text>
                            <text x="108" y="26" font-size="13" fill="currentColor" text-anchor="middle">kollégista fiúk</text>
                            <line x1="138" y1="32" x2="165" y2="54" stroke="currentColor" stroke-width="1" />
                            <text x="315" y="56" font-size="13" fill="currentColor" text-anchor="middle">bejáró lányok</text>
                            <text x="315" y="190" font-size="13" fill="currentColor" text-anchor="middle">bejáró fiúk</text>
                            <text x="72" y="198" font-size="13" fill="currentColor" text-anchor="middle">kollégista lányok</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kollégista fiúk körcikkének középponti szöge $360^\\circ - (90^\\circ + 120^\\circ + 105^\\circ) = 45^\\circ$, ami a teljes kör $\\frac{45^\\circ}{360^\\circ} = \\frac{1}{8}$ része.</p>
                            <p>A kollégista fiúk száma: $480 \\cdot \\frac{1}{8} = \\mathbf{60\\text{ fő}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy érettségiző osztály félévi matematika osztályzatai között elégtelen nem volt, de az összes többi jegy előfordult. Legkevesebb hány tanulót kell kiválasztani közülük, hogy a kiválasztottak között biztosan legyen legalább kettő, akinek azonos volt félévkor a matematika osztályzata? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A skatulyaelv alapján: mivel négyféle jegy ($2, 3, 4, 5$) fordult elő, ha $4$ tanulót választunk, mindegyiküknek lehet különböző jegye, de az $5.$ tanuló jegye már biztosan megegyezik valamelyik korábbiéval.</p>
                            <p>A kiválasztandó tanulók legkisebb száma: $\\mathbf{5}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy szám $\\frac{5}{6}$ részének a $20\\%$-a $31$. Melyik ez a szám? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje $x$ a keresett számot! A szöveg alapján felírható egyenlet:</p>
                            <p>$$\\frac{5}{6}x \\cdot 0,2 = 31 \\implies \\frac{1}{6}x = 31 \\implies x = \\mathbf{186}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Döntse el, melyik állítás igaz, melyik hamis! <em>(4 pont)</em></p>
                    <ol type="A">
                        <li>A valós számok halmazán értelmezett $f(x) = 4$ hozzárendelési szabállyal megadott függvény grafikonja az $x$ tengellyel párhuzamos egyenes.</li>
                        <li>Nincs két olyan prímszám, amelyek különbsége prímszám.</li>
                        <li>Az $1\\text{ cm}$ sugarú kör kerületének $\\text{cm}$-ben mért számértéke kétszer akkora, mint területének $\\text{cm}^2$-ben mért számértéke.</li>
                        <li>Ha egy adathalmaz átlaga $0$, akkor a szórása is $0$.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: igaz</strong> — A konstans függvény grafikonja az $y = 4$ egyenletű, $x$ tengellyel párhuzamos egyenes.</li>
                                <li><strong>B: hamis</strong> — Ellenpélda: $5 - 2 = 3$ (mindhárom szám prímszám).</li>
                                <li><strong>C: igaz</strong> — A kerület $K = 2 \\cdot 1 \\cdot \\pi = 2\\pi\\text{ cm}$, a terület $T = 1^2 \\cdot \\pi = \\pi\\text{ cm}^2$, és $2\\pi = 2 \\cdot \\pi$.</li>
                                <li><strong>D: hamis</strong> — Ellenpélda: a $\\{-1; 1\\}$ adathalmaz átlaga $0$, de a szórása $1$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Rajzoljon egy gráfot, melynek $5$ csúcsa és $5$ éle van, továbbá legalább az egyik csúcsának a fokszáma $3$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Például egy $4$ csúcsú körhöz csatlakoztatunk egy $5.$ csúcsot egyetlen éllel (ekkor a csatlakozási csúcs fokszáma $3$, a csúcsok száma $5$, az élek száma pedig $4 + 1 = 5$):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 240 160" style="max-width: 100%; height: auto; color: var(--text-main); width: 210px;">
                                    <g stroke="currentColor" stroke-width="1.6" fill="none">
                                        <rect x="40" y="35" width="90" height="90" />
                                        <line x1="130" y1="80" x2="205" y2="80" />
                                    </g>
                                    <circle cx="40" cy="35" r="4" fill="currentColor" />
                                    <circle cx="130" cy="35" r="4" fill="currentColor" />
                                    <circle cx="130" cy="125" r="4" fill="currentColor" />
                                    <circle cx="40" cy="125" r="4" fill="currentColor" />
                                    <circle cx="130" cy="80" r="4" fill="currentColor" />
                                    <circle cx="205" cy="80" r="4" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Adja meg az alábbi hozzárendelési szabályokkal megadott, a valós számok halmazán értelmezett függvények értékkészletét! <em>(2 pont)</em></p>
                    <p>$$f(x) = 2 \\sin x \\qquad \\qquad g(x) = \\cos 2x$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a szinusz- és koszinuszfüggvény értékkészlete egyaránt a $[-1; 1]$ intervallum, a $2$-vel való szorzás megduplázza az értékeket, míg a belső $2$-es szorzó az értékkészletet nem változtatja meg:</p>
                            <ul>
                                <li><strong>$f$ értékkészlete:</strong> $\\mathbf{[-2; 2]}$</li>
                                <li><strong>$g$ értékkészlete:</strong> $\\mathbf{[-1; 1]}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Az $\\mathbf{a}$ és $\\mathbf{b}$ vektorok $120^\\circ$-os szöget zárnak be egymással, mindkét vektor hossza $4\\text{ cm}$. Határozza meg az $\\mathbf{a} + \\mathbf{b}$ vektor hosszát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Közös kezdőpontból felmérve az $\\mathbf{a}$ és $\\mathbf{b}$ vektorokat, a vektorösszeadás paralelogrammaszabálya szerint egy $4\\text{ cm}$ oldalú rombuszt kapunk, amelynek egyik szöge $120^\\circ$, a másik szöge pedig $60^\\circ$. Az $\\mathbf{a} + \\mathbf{b}$ összegvektor a $120^\\circ$-os szöget felező rövidebb átló, amely a rombuszt két szabályos háromszögre bontja, így hossza megegyezik az oldalak hosszával:</p>
                            <p>$$|\\mathbf{a} + \\mathbf{b}| = \\mathbf{4\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Számítsa ki a szabályos tizenkétszög egy belső szögének nagyságát! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $n$ oldalú konvex sokszög belső szögeinek összege $(n - 2) \\cdot 180^\\circ$, így a szabályos tizenkétszög egy belső szöge:</p>
                            <p>$$\\frac{(12 - 2) \\cdot 180^\\circ}{12} = \\frac{1800^\\circ}{12} = \\mathbf{150^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> A $\\{b_n\\}$ mértani sorozat hányadosa $2$, első hat tagjának összege $94,5$. Számítsa ki a sorozat első tagját! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat első $n$ tagjának összegképlete alapján ($S_n = b_1 \\cdot \\frac{q^n - 1}{q - 1}$):</p>
                            <p>$$94,5 = b_1 \\cdot \\frac{2^6 - 1}{2 - 1} = b_1 \\cdot 63 \\implies b_1 = \\frac{94,5}{63} = \\mathbf{1,5}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2012-maj-kozep-part1",
            year: 2012,
            season: "május",
            part: "I",
            title: "2012. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy mértani sorozat első tagja $3$, hányadosa $(-2)$. Adja meg a sorozat első hat tagjának összegét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat első $n$ tagjának összegképlete alapján ($S_n = a_1 \\cdot \\frac{q^n - 1}{q - 1}$):</p>
                            <p>$$S_6 = 3 \\cdot \\frac{(-2)^6 - 1}{-2 - 1} = 3 \\cdot \\frac{63}{-3} = \\mathbf{-63}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Írja fel annak az $e$ egyenesnek az egyenletét, amelyik párhuzamos a $2x - y = 5$ egyenletű $f$ egyenessel és áthalad a $P(3; -2)$ ponton! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A párhuzamosság miatt az $f$ egyenes $\\mathbf{n}(2; -1)$ normálvektora az $e$ egyenesnek is normálvektora, így a pont-normálvektoros egyenlet:</p>
                            <p>$$2x - y = 2 \\cdot 3 + (-1) \\cdot (-2) \\implies \\mathbf{2x - y = 8} \\quad (\\text{vagy } \\mathbf{y = 2x - 8})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Adott a valós számok halmazán értelmezett $f(x) = (x + 2)^2 + 4$ függvény. Adja meg az $f$ függvény minimumának helyét és értékét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $(x + 2)^2 \\ge 0$ minden valós $x$-re, a függvény akkor veszi fel a legkisebb értékét, ha $x + 2 = 0$:</p>
                            <ul>
                                <li><strong>A minimum helye:</strong> $\\mathbf{-2}$</li>
                                <li><strong>A minimum értéke:</strong> $\\mathbf{4}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Döntse el, melyik állítás igaz, melyik hamis! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Hét tanulóból négyet ugyanannyiféleképpen lehet kiválasztani, mint hármat, ha a kiválasztás sorrendjétől mindkét esetben eltekintünk.</li>
                        <li>Van olyan $x$ valós szám, amelyre igaz, hogy $\\sqrt{x^2} = -x$.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: igaz</strong> — A binomiális együtthatók szimmetriája miatt $\\binom{7}{4} = \\binom{7}{3} = 35$.</li>
                                <li><strong>B: igaz</strong> — Mivel $\\sqrt{x^2} = |x|$, minden $x \\le 0$ valós számra teljesül az egyenlőség (például $x = 0$ vagy $x = -1$ esetén).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> András $140\\,000\\text{ forintos}$ fizetését megemelték $12\\%$-kal. Mennyi lett András fizetése az emelés után? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $12\\%$-os emelés után András az eredeti fizetésének $112\\%$-át kapja:</p>
                            <p>$$140\\,000 \\cdot 1,12 = \\mathbf{156\\,800\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Határozza meg a radiánban megadott $\\alpha = \\frac{\\pi}{4}$ szög nagyságát fokban! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $\\pi\\text{ rad} = 180^\\circ$, ezért:</p>
                            <p>$$\\alpha = \\frac{180^\\circ}{4} = \\mathbf{45^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg az $(x + 2)^2 + y^2 = 9$ egyenletű kör $K$ középpontjának koordinátáit és sugarának hosszát! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kör egyenletét $(x - (-2))^2 + (y - 0)^2 = 3^2$ alakra hozva leolvashatók a keresett adatok:</p>
                            <ul>
                                <li><strong>A kör középpontja:</strong> $K(\\mathbf{-2; 0})$</li>
                                <li><strong>A kör sugara:</strong> $r = \\mathbf{3}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> A testtömegindex kiszámítása során a vizsgált személy kilogrammban megadott tömegét osztják a méterben mért testmagasságának négyzetével. Számítsa ki Károly testtömegindexét, ha magassága $185\\text{ cm}$, tömege pedig $87\\text{ kg}$! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A testmagasság méterben: $185\\text{ cm} = 1,85\\text{ m}$. A definíció szerint:</p>
                            <p>$$\\text{TTI} = \\frac{87}{1,85^2} = \\frac{87}{3,4225} \\approx \\mathbf{25,42\\text{ kg/m}^2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy piros és egy sárga szabályos dobókockát egyszerre feldobunk. Mennyi a valószínűsége annak, hogy a dobott számok összege pontosan $4$ lesz? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két kockával összesen $6 \\cdot 6 = 36$ egyenlő valószínűségű kimenetel dobható. Ezek közül $3$ kedvező eset van, amikor az összeg $4$: $(1; 3)$, $(2; 2)$ és $(3; 1)$.</p>
                            <p>A keresett valószínűség: $P = \\frac{3}{36} = \\frac{1}{12} \\approx \\mathbf{0,083}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adja meg azokat az $x$ valós számokat, melyekre teljesül: $\\log_2 x^2 = 4$. Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Értelmezési tartomány: $x^2 > 0 \\implies x \\neq 0$. A logaritmus definíciója alapján:</p>
                            <p>$$x^2 = 2^4 = 16 \\implies x_1 = \\mathbf{4}, \\quad x_2 = \\mathbf{-4}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egyszerűsítse a következő törtet: $\\frac{x^2 - 6x + 9}{x^2 - 9}$, ahol $x \\neq 3$ és $x \\neq -3$. <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Alakítsuk szorzattá a számlálót és a nevezőt a nevezetes azonosságok segítségével, majd egyszerűsítsünk $(x - 3)$-mal:</p>
                            <p>$$\\frac{x^2 - 6x + 9}{x^2 - 9} = \\frac{(x - 3)^2}{(x - 3)(x + 3)} = \\mathbf{\\frac{x - 3}{x + 3}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Az alább felsorolt, a valós számok halmazán értelmezett függvényeket közös koordinátarendszerben ábrázoljuk. A három függvény közül kettőnek a grafikonja megegyezik, a harmadik eltér tőlük. Melyik függvény grafikonja tér el a másik két függvény grafikonjától? <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>$x \\mapsto \\frac{1}{2} \\sin(2x)$</li>
                        <li>$x \\mapsto \\sin x$</li>
                        <li>$x \\mapsto \\cos\\left(x - \\frac{\\pi}{2}\\right)$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A trigonometrikus azonosságok alapján $\\cos\\left(x - \\frac{\\pi}{2}\\right) = \\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin x$, így a <strong>B</strong> és <strong>C</strong> függvények grafikonja megegyezik, míg az <strong>A</strong> függvény amplitúdója $\\frac{1}{2}$, periódusa pedig $\\pi$, tehát ez tér el tőlük.</p>
                            <p>A helyes válasz betűjele: $\\mathbf{A}$.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2011-okt-kozep-part1",
            year: 2011,
            season: "október",
            part: "I",
            title: "2011. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Írja fel prímszámok szorzataként a $420$-at! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $420$ prímtényezős felbontása:</p>
                            <p>$$420 = 2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 7 = \\mathbf{2^2 \\cdot 3 \\cdot 5 \\cdot 7}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Bontsa fel a $36\\,000$-et két részre úgy, hogy a részek aránya $5 : 4$ legyen! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Összesen $5 + 4 = 9$ egyenlő részre osztjuk a $36\\,000$-et, így egy egység $\\frac{36\\,000}{9} = 4\\,000$.</p>
                            <p>A két keresett rész: $5 \\cdot 4\\,000 = \\mathbf{20\\,000}$ és $4 \\cdot 4\\,000 = \\mathbf{16\\,000}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy sejttenyészetben $2$ naponta kétszereződik meg a sejtek száma. Az első nap kezdetén $5000$ sejtből állt a tenyészet. Hány sejt lesz a tenyészetben $8$ nap elteltével? Számításait részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $8$ nap alatt $\\frac{8}{2} = 4$-szer kétszereződik meg a sejtek száma, így:</p>
                            <p>$$5000 \\cdot 2^4 = 5000 \\cdot 16 = \\mathbf{80\\,000}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Jelölje $\\mathbb{N}$ a természetes számok halmazát, $\\mathbb{Z}$ az egész számok halmazát és $\\emptyset$ az üres halmazt! Adja meg az alábbi halmazműveletek eredményét! <em>(3 pont)</em></p>
                    <ol type="a">
                        <li>$\\mathbb{N} \\cap \\mathbb{Z}$</li>
                        <li>$\\mathbb{Z} \\cup \\emptyset$</li>
                        <li>$\\emptyset \\setminus \\mathbb{N}$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $\\mathbb{N} \\subset \\mathbb{Z}$, a halmazműveletek eredményei:</p>
                            <ol type="a">
                                <li>$\\mathbb{N} \\cap \\mathbb{Z} = \\mathbf{\\mathbb{N}}$</li>
                                <li>$\\mathbb{Z} \\cup \\emptyset = \\mathbf{\\mathbb{Z}}$</li>
                                <li>$\\emptyset \\setminus \\mathbb{N} = \\mathbf{\\emptyset}$</li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Az ábrán a valós számok halmazán értelmezett $f(x) = |x + a| + b$ függvény grafikonjának egy részlete látható. Adja meg $a$ és $b$ értékét! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 360 225" style="max-width: 100%; height: auto; color: var(--text-main); width: 340px;">
                            <defs>
                                <marker id="arrow-2011okt-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="15" y1="35" x2="345" y2="35" />
                                <line x1="15" y1="105" x2="345" y2="105" />
                                <line x1="15" y1="140" x2="345" y2="140" />
                                <line x1="15" y1="175" x2="345" y2="175" />
                                <line x1="45" y1="12" x2="45" y2="205" />
                                <line x1="85" y1="12" x2="85" y2="205" />
                                <line x1="125" y1="12" x2="125" y2="205" />
                                <line x1="165" y1="12" x2="165" y2="205" />
                                <line x1="205" y1="12" x2="205" y2="205" />
                                <line x1="285" y1="12" x2="285" y2="205" />
                                <line x1="325" y1="12" x2="325" y2="205" />
                            </g>
                            <line x1="15" y1="70" x2="350" y2="70" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2011okt-5)" />
                            <line x1="245" y1="205" x2="245" y2="10" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2011okt-5)" />
                            <text x="45" y="84" font-size="11" fill="currentColor" text-anchor="middle">-5</text>
                            <text x="85" y="84" font-size="11" fill="currentColor" text-anchor="middle">-4</text>
                            <text x="125" y="84" font-size="11" fill="currentColor" text-anchor="middle">-3</text>
                            <text x="165" y="84" font-size="11" fill="currentColor" text-anchor="middle">-2</text>
                            <text x="205" y="84" font-size="11" fill="currentColor" text-anchor="middle">-1</text>
                            <text x="252" y="84" font-size="11" fill="currentColor" text-anchor="start">0</text>
                            <text x="285" y="84" font-size="11" fill="currentColor" text-anchor="middle">1</text>
                            <text x="325" y="84" font-size="11" fill="currentColor" text-anchor="middle">2</text>
                            <text x="238" y="39" font-size="11" fill="currentColor" text-anchor="end">1</text>
                            <text x="238" y="109" font-size="11" fill="currentColor" text-anchor="end">-1</text>
                            <text x="238" y="144" font-size="11" fill="currentColor" text-anchor="end">-2</text>
                            <text x="238" y="179" font-size="11" fill="currentColor" text-anchor="end">-3</text>
                            <text x="346" y="84" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="233" y="20" font-size="13" font-style="italic" fill="currentColor">y</text>
                            <polyline points="25,52.5 165,175 345,17.5" fill="none" stroke="currentColor" stroke-width="2" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikon töréspontja (minimumhelye és minimumértéke) a $(-2; -3)$ pontban található, ami az alapfüggvény balra $2$ és lefelé $3$ egységgel való eltolásával adódik: $f(x) = |x + 2| - 3$.</p>
                            <ul>
                                <li>$a = \\mathbf{2}$</li>
                                <li>$b = \\mathbf{-3}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adja meg a $2; \\; 11; \\; 7; \\; 3; \\; 17; \\; 5; \\; 13$ számok mediánját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Rendezzük a $7$ számot növekvő sorrendbe: $2; \\; 3; \\; 5; \\; 7; \\; 11; \\; 13; \\; 17$.</p>
                            <p>A középső (negyedik) elem a medián, amely: $\\mathbf{7}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Rajzoljon le egy $4$ pontú egyszerű gráfot, amelyben a pontok fokszáma rendre $3, \\; 2, \\; 2, \\; 1$! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy lehetséges $4$ pontú, $4$ élű egyszerű gráf (egy háromszög, amelynek egyik csúcsához egy negyedik pont kapcsolódik):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 240 160" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                                    <g stroke="currentColor" stroke-width="1.6" fill="none">
                                        <polygon points="45,35 45,125 125,80" />
                                        <line x1="125" y1="80" x2="200" y2="80" />
                                    </g>
                                    <circle cx="45" cy="35" r="4" fill="currentColor" />
                                    <circle cx="45" cy="125" r="4" fill="currentColor" />
                                    <circle cx="125" cy="80" r="4" fill="currentColor" />
                                    <circle cx="200" cy="80" r="4" fill="currentColor" />
                                    <text x="32" y="39" font-size="12" fill="currentColor" text-anchor="end">2</text>
                                    <text x="32" y="129" font-size="12" fill="currentColor" text-anchor="end">2</text>
                                    <text x="125" y="68" font-size="12" fill="currentColor" text-anchor="middle">3</text>
                                    <text x="200" y="68" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy számtani sorozat ötvenedik tagja $29$, az ötvenegyedik tagja $26$. Számítsa ki a sorozat első tagját! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A sorozat differenciája $d = a_{51} - a_{50} = 26 - 29 = -3$. Mivel $a_{50} = a_1 + 49d$, ezért:</p>
                            <p>$$29 = a_1 + 49 \\cdot (-3) = a_1 - 147 \\implies a_1 = \\mathbf{176}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Ha $a \\neq 1$, akkor az alábbi egyenletek közül melyik azonosság? <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>$\\frac{a^2 - a}{a - 1} = a - 1$</li>
                        <li>$\\frac{a^2 - a}{a - 1} = a$</li>
                        <li>$\\frac{a^2 - a}{a - 1} = a + 1$</li>
                        <li>$\\frac{a^2 - a}{a - 1} = 0$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számlálóból $a$-t kiemelve és $(a - 1)$-gyel egyszerűsítve ($a \\neq 1$ miatt):</p>
                            <p>$$\\frac{a^2 - a}{a - 1} = \\frac{a(a - 1)}{a - 1} = a$$</p>
                            <p>Az azonosság a $\\mathbf{B}$ jelű.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> István az $x \\mapsto \\log_{\\frac{1}{2}} x$ ($x > 0$) függvény grafikonját akarta felvázolni, de ez nem sikerült neki, több hibát is elkövetett (a hibás vázlat látható a mellékelt ábrán). Döntse el, hogy melyik igaz az alábbi állítások közül! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 260 220" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                            <defs>
                                <marker id="arrow-2011okt-10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <line x1="20" y1="125" x2="245" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2011okt-10)" />
                            <line x1="115" y1="205" x2="115" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2011okt-10)" />
                            <line x1="65" y1="121" x2="65" y2="129" stroke="currentColor" stroke-width="1.3" />
                            <line x1="165" y1="121" x2="165" y2="129" stroke="currentColor" stroke-width="1.3" />
                            <line x1="215" y1="121" x2="215" y2="129" stroke="currentColor" stroke-width="1.3" />
                            <line x1="111" y1="35" x2="119" y2="35" stroke="currentColor" stroke-width="1.3" />
                            <line x1="111" y1="65" x2="119" y2="65" stroke="currentColor" stroke-width="1.3" />
                            <line x1="111" y1="95" x2="119" y2="95" stroke="currentColor" stroke-width="1.3" />
                            <line x1="111" y1="155" x2="119" y2="155" stroke="currentColor" stroke-width="1.3" />
                            <line x1="111" y1="185" x2="119" y2="185" stroke="currentColor" stroke-width="1.3" />
                            <text x="65" y="141" font-size="11" fill="currentColor" text-anchor="middle">-1</text>
                            <text x="108" y="139" font-size="11" fill="currentColor" text-anchor="end">0</text>
                            <text x="165" y="141" font-size="11" fill="currentColor" text-anchor="middle">1</text>
                            <text x="215" y="141" font-size="11" fill="currentColor" text-anchor="middle">2</text>
                            <text x="107" y="39" font-size="11" fill="currentColor" text-anchor="end">3</text>
                            <text x="107" y="69" font-size="11" fill="currentColor" text-anchor="end">2</text>
                            <text x="107" y="99" font-size="11" fill="currentColor" text-anchor="end">1</text>
                            <text x="107" y="189" font-size="11" fill="currentColor" text-anchor="end">-2</text>
                            <text x="242" y="139" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="123" y="21" font-size="13" font-style="italic" fill="currentColor">y</text>
                            <path d="M 65 25 C 88 68, 125 102, 165 125 C 185 142, 202 162, 215 185" fill="none" stroke="currentColor" stroke-width="2" />
                        </svg>
                    </div>
                    <ol type="A">
                        <li>István rajzában hiba az, hogy a vázolt függvény szigorúan monoton csökkenő.</li>
                        <li>István rajzában hiba az, hogy a vázolt függvény $2$-höz $-2$-t rendel.</li>
                        <li>István rajzában hiba az, hogy a vázolt függvény zérushelye $1$.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $\\log_{\\frac{1}{2}} x$ függvény valóban szigorúan monoton csökkenő és zérushelye $x = 1$ (tehát <strong>A</strong> és <strong>C</strong> nem hibák), viszont $x = 2$ esetén $\\log_{\\frac{1}{2}} 2 = -1$ (nem pedig $-2$, ahogy a rajzon szerepel).</p>
                            <p>Az igaz állítás a $\\mathbf{B}$ jelű.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> A $2000\\text{ eurós}$ tőke évi $6\\%$-os kamatos kamat mellett hány teljes év elteltével nőne $4024\\text{ euróra}$? Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kamatos kamat képlete alapján ($T_n = T_0 \\cdot q^n$, ahol $q = 1,06$):</p>
                            <p>$$2000 \\cdot 1,06^x = 4024 \\implies 1,06^x = 2,012$$</p>
                            <p>Mindkét oldal tízes alapú logaritmusát véve:</p>
                            <p>$$x = \\frac{\\lg 2,012}{\\lg 1,06} \\approx 11,998 \\approx \\mathbf{12\\text{ teljes év}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Az ábrán látható kockának berajzoltuk az egyik lapátlóját. Rajzoljon ebbe az ábrába egy olyan másik lapátlót, amelynek van közös végpontja a berajzolt lapátlóval! Hány fokos szöget zár be ez a két lapátló? Válaszát indokolja! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 200" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <g stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round">
                                <rect x="25" y="65" width="115" height="115" />
                                <polyline points="25,65 80,20 195,20 195,135 140,180" />
                                <line x1="140" y1="65" x2="195" y2="20" />
                                <line x1="25" y1="65" x2="195" y2="20" stroke-width="2" />
                            </g>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Bármely két, egy csúcsból kiinduló lapátló a másik két végpontjukat összekötő harmadik lapátlóval együtt egy olyan háromszöget határoz meg, amelynek mindhárom oldala a kocka egy-egy lapátlója (hosszuk $a\\sqrt{2}$), tehát szabályos háromszöget alkotnak.</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 220 200" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                                    <g stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round">
                                        <rect x="25" y="65" width="115" height="115" />
                                        <polyline points="25,65 80,20 195,20 195,135 140,180" />
                                        <line x1="140" y1="65" x2="195" y2="20" />
                                        <line x1="25" y1="65" x2="195" y2="20" stroke-width="2" />
                                        <line x1="140" y1="180" x2="195" y2="20" stroke-width="2" stroke-dasharray="5,3" />
                                    </g>
                                </svg>
                            </div>
                            <p>A két lapátló által bezárt szög nagysága: $\\mathbf{60^\\circ}$.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2010-okt-kozep-part1",
            year: 2010,
            season: "október",
            part: "I",
            title: "2010. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adott az $A$ és $B$ halmaz: $A = \\{a; b; c; d\\}$, $B = \\{a; b; d; e; f\\}$. Adja meg elemeik felsorolásával az $A \\cap B$ és $A \\cup B$ halmazokat! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz metszetébe a közös elemek, egyesítésébe pedig a legalább az egyikben szereplő elemek tartoznak:</p>
                            <ul>
                                <li>$A \\cap B = \\mathbf{\\{a; b; d\\}}$</li>
                                <li>$A \\cup B = \\mathbf{\\{a; b; c; d; e; f\\}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy baráti társaság minden tagja írt egy-egy SMS üzenetet a társaság minden további tagjának. Így mindenki $11$ üzenetet írt. Hány SMS-t írtak egymásnak összesen a társaság tagjai? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha mindenki $11$ további tagnak írt üzenetet, akkor a társaság $11 + 1 = 12$ tagú.</p>
                            <p>Az összes elküldött SMS száma: $12 \\cdot 11 = \\mathbf{132}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Három egyenes egyenlete a következő ($a$ és $b$ valós számokat jelölnek):</p>
                    <ul>
                        <li>$e: y = -2x + 3$</li>
                        <li>$f: y = ax - 1$</li>
                        <li>$g: y = bx - 4$</li>
                    </ul>
                    <p>Milyen számot írjunk az $a$ helyére, hogy az $e$ és $f$ egyenesek párhuzamosak legyenek? Melyik számot jelöli $b$, ha a $g$ egyenes merőleges az $e$ egyenesre? <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Két egyenes akkor párhuzamos, ha meredekségük megegyezik, és akkor merőlegesek egymásra, ha meredekségeik szorzata $-1$:</p>
                            <ul>
                                <li><strong>Párhuzamosság esetén:</strong> $a = \\mathbf{-2}$</li>
                                <li><strong>Merőlegesség esetén:</strong> $-2 \\cdot b = -1 \\implies b = \\mathbf{\\frac{1}{2}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Mely valós számokra értelmezhető a $\\sqrt{\\frac{1}{2x + 7}}$ kifejezés? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A négyzetgyök alatti tört kifejezés akkor értelmezhető és pozitív (mivel a számláló $1 > 0$, nulla pedig nem lehet a tört értéke), ha a nevező szigorúan pozitív:</p>
                            <p>$$2x + 7 > 0 \\implies 2x > -7 \\implies \\mathbf{x > -3,5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Milyen valós számokat jelöl az $a$, ha tudjuk, hogy a valós számok halmazán értelmezett $x \\mapsto a^x$ függvény szigorúan monoton növekvő? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $a > 0$ alapú exponenciális függvény pontosan akkor szigorúan monoton növekvő, ha az alap $1$-nél nagyobb:</p>
                            <p>$$\\mathbf{a > 1}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Válassza ki az $A$ halmaz elemei közül azokat a számokat, amelyek megoldásai a $\\sqrt{x^2} = -x$ egyenletnek! <em>(2 pont)</em></p>
                    <p>$$A = \\{-1; 0; 1; 2; 3\\}$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $\\sqrt{x^2} = |x|$, a $|x| = -x$ egyenlőség pontosan a nempozitív ($x \\le 0$) valós számokra teljesül. Az $A$ halmaz elemei közül ezek a következők:</p>
                            <p>$$\\mathbf{-1 \\text{ és } 0}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Tekintsük azt a derékszögű háromszöget, amelyben az átfogó hossza $1$, az $\\alpha$ hegyesszög melletti befogó hossza pedig $\\sin \\alpha$. Mekkora az $\\alpha$ szög? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A koszinusz definíciója alapján az $1$ egység átfogójú derékszögű háromszögben az $\\alpha$ hegyesszög melletti befogó hossza $\\cos \\alpha$.</p>
                            <p>Így $\\cos \\alpha = \\sin \\alpha$, amiből ($0^\\circ < \\alpha < 90^\\circ$ miatt) $\\operatorname{tg} \\alpha = 1$, tehát:</p>
                            <p>$$\\alpha = \\mathbf{45^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Döntse el, hogy az alábbi állítások közül melyik igaz és melyik hamis! <em>(4 pont)</em></p>
                    <ol type="I">
                        <li>Minden prímszám páratlan.</li>
                        <li>Létezik páratlan prímszám.</li>
                        <li>Minden egész szám racionális szám.</li>
                        <li>Van olyan irracionális szám, amelyik felírható két egész szám hányadosaként.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>I.: hamis</strong> — A $2$ prímszám, és páros.</li>
                                <li><strong>II.: igaz</strong> — Például a $3$ (vagy az $5$, $7$ stb.) páratlan prímszám.</li>
                                <li><strong>III.: igaz</strong> — Minden $k$ egész szám felírható $\\frac{k}{1}$ alakban.</li>
                                <li><strong>IV.: hamis</strong> — Definíció szerint éppen azokat a valós számokat nevezzük irracionálisnak, amelyek nem írhatók fel két egész szám hányadosaként.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> A $b$, $c$ és $d$ pozitív számokat jelölnek. Tudjuk, hogy $\\lg b = \\frac{\\lg c - \\lg d}{3}$. Fejezze ki az egyenlőségből $b$-t úgy, hogy abban $c$ és $d$ logaritmusa ne szerepeljen! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logaritmus azonosságait alkalmazva ($\\lg c - \\lg d = \\lg \\frac{c}{d}$ és $\\frac{1}{3} \\lg x = \\lg x^{\\frac{1}{3}}$):</p>
                            <p>$$\\lg b = \\frac{1}{3} \\lg \\frac{c}{d} = \\lg \\sqrt[3]{\\frac{c}{d}} \\implies b = \\mathbf{\\sqrt[3]{\\frac{c}{d}}} \\quad \\left(\\text{vagy } \\mathbf{\\left(\\frac{c}{d}\\right)^{\\frac{1}{3}}}\\right)$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adja meg képlettel egy olyan, a valós számok halmazán értelmezett függvény hozzárendelési utasítását, amelynek (abszolút) maximuma van! A megadott függvénynek állapítsa meg a maximumhelyét is! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Például egy lefelé nyíló parabola (vagy abszolútérték-függvény) egyenlete:</p>
                            <ul>
                                <li><strong>Hozzárendelési utasítás:</strong> $\\mathbf{x \\mapsto -x^2}$ (vagy pl. $x \\mapsto -|x|$)</li>
                                <li><strong>A maximumhely:</strong> $\\mathbf{x = 0}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> A diákönkormányzat újonnan választott négytagú vezetősége: Kata, Mari, Réka és Bence. Közülük Kata három, Réka és Bence pedig két-két vezetőségi tagot ismert korábbról. Mari a négyes csoportnak csak egy tagját ismerte. (Az ismeretségek kölcsönösek.) Rajzolja fel a négytagú vezetőség választás előtti ismeretségi gráfját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Kata fokszáma $3$, így ő mindenkit (Marit, Rékát és Bencét is) ismert. Mivel Mari fokszáma $1$, ő kizárólag Katát ismerte. Rékának és Bencének $2$-$2$ ismerőse van, így Katán kívül egymást is ismerték:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 260 160" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                                    <g stroke="currentColor" stroke-width="1.6" fill="none">
                                        <polygon points="115,80 195,35 195,125" />
                                        <line x1="45" y1="80" x2="115" y2="80" />
                                    </g>
                                    <circle cx="45" cy="80" r="4" fill="currentColor" />
                                    <circle cx="115" cy="80" r="4" fill="currentColor" />
                                    <circle cx="195" cy="35" r="4" fill="currentColor" />
                                    <circle cx="195" cy="125" r="4" fill="currentColor" />
                                    <text x="45" y="68" font-size="12" fill="currentColor" text-anchor="middle">Mari</text>
                                    <text x="115" y="66" font-size="12" fill="currentColor" text-anchor="middle">Kata</text>
                                    <text x="205" y="39" font-size="12" fill="currentColor" text-anchor="start">Réka</text>
                                    <text x="205" y="129" font-size="12" fill="currentColor" text-anchor="start">Bence</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy kör az $(1; 0)$ és $(7; 0)$ pontokban metszi az $x$ tengelyt. Tudjuk, hogy a kör középpontja az $y = x$ egyenletű egyenesre illeszkedik. Írja fel a kör középpontjának koordinátáit! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kör két pontját összekötő húr felezőmerőlegese átmegy a kör középpontján. Az $(1; 0)$ és $(7; 0)$ pontok felezőpontja a $(4; 0)$ pont, az erre állított merőleges (az $x$ tengelyre merőleges egyenes) egyenlete pedig $x = 4$, így a középpont első koordinátája $4$.</p>
                            <p>Mivel a középpont illeszkedik az $y = x$ egyenesre is, a második koordinátája szintén $4$, tehát a középpont koordinátái:</p>
                            <p>$$\\mathbf{O(4; 4)}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2010-maj-kozep-part1",
            year: 2010,
            season: "május",
            part: "I",
            title: "2010. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Sorolja fel a $2010$-nek mindazokat a pozitív osztóit, amelyek prímszámok! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $2010$ prímtényezős felbontása: $2010 = 2 \\cdot 3 \\cdot 5 \\cdot 67$.</p>
                            <p>A keresett prímszám osztók: $\\mathbf{2, \\; 3, \\; 5 \\text{ és } 67}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Oldja meg az egyenletet a valós számok halmazán! <em>(2 pont)</em></p>
                    <p>$$x^2 - 25 = 0$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Rendezés és négyzetgyökvonás után ($x^2 = 25$):</p>
                            <p>$$x_1 = \\mathbf{5}, \\qquad x_2 = \\mathbf{-5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Az alábbi táblázat egy $7$ fős csoport tagjainak $\\text{cm}$-ben mért magasságait tartalmazza. Mekkora a csoport átlagmagassága? A csoport melyik tagjának a magassága van legközelebb az átlagmagassághoz? <em>(3 pont)</em></p>
                    <table style="width: 100%; border-collapse: collapse; text-align: center; margin: 0.75rem 0;">
                        <thead>
                            <tr>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">Anna</th>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">Bea</th>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">Marci</th>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">Karcsi</th>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">Ede</th>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">Fanni</th>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">Gábor</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">$155$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">$158$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">$168$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">$170$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">$170$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">$174$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.35rem;">$183$</td>
                            </tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A magasságok összege $155 + 158 + 168 + 170 + 170 + 174 + 183 = 1178\\text{ cm}$, így az átlagmagasság:</p>
                            <p>$$\\bar{x} = \\frac{1178}{7} \\approx \\mathbf{168,3\\text{ cm}}$$</p>
                            <p>Az átlagmagassághoz legközelebb <strong>Marci</strong> ($168\\text{ cm}$) magassága van.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Az $\\mathbb{R}^+ \\to \\mathbb{R}$, $x \\mapsto 3 + \\log_2 x$ függvény az alább megadott függvények közül melyikkel azonos? <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>$\\mathbb{R}^+ \\to \\mathbb{R}$, $x \\mapsto 3 \\log_2 x$</li>
                        <li>$\\mathbb{R}^+ \\to \\mathbb{R}$, $x \\mapsto \\log_2(8x)$</li>
                        <li>$\\mathbb{R}^+ \\to \\mathbb{R}$, $x \\mapsto \\log_2(3x)$</li>
                        <li>$\\mathbb{R}^+ \\to \\mathbb{R}$, $x \\mapsto \\log_2(x^3)$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $3 = \\log_2 8$, a szorzat logaritmusára vonatkozó azonosság szerint $3 + \\log_2 x = \\log_2 8 + \\log_2 x = \\log_2(8x)$.</p>
                            <p>A helyes válasz betűjele: $\\mathbf{B}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Annának kedden $5$ órája van, mégpedig matematika (M), német (N), testnevelés (T), angol (A) és biológia (B). Tudjuk, hogy a matematikaórát testnevelés követi, és az utolsó óra német. Írja le Anna keddi órarendjének összes lehetőségét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $5.$ óra rögzítetten N, az első négy óra pedig az (MT) blokk, az A és a B sorrendbe állításával ($3! = 6$-féleképpen) alakulhat ki:</p>
                            <p>$$\\mathbf{\\text{MTABN}, \\quad \\text{MTBAN}, \\quad \\text{AMTBN}, \\quad \\text{BMTAN}, \\quad \\text{ABMTN}, \\quad \\text{BAMTN}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy egyenlő szárú háromszög alapja $5\\text{ cm}$, a szára $6\\text{ cm}$ hosszú. Hány fokosak a háromszög alapon fekvő szögei? A szögek nagyságát egész fokra kerekítve adja meg! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az alaphoz tartozó magasság felezi az alapot, így két egybevágó derékszögű háromszögre bontja az egyenlő szárú háromszöget, amelyekben az átfogó $6\\text{ cm}$, az $\\alpha$ alapon fekvő szög melletti befogó pedig $2,5\\text{ cm}$:</p>
                            <p>$$\\cos \\alpha = \\frac{2,5}{6} \\approx 0,4167 \\implies \\alpha \\approx \\mathbf{65^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Az ábrán látható hatpontú gráfba rajzoljon be $2$ élt úgy, hogy a kapott gráf minden csúcsából $2$ él induljon ki! A berajzolt éleket két végpontjukkal adja meg! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 280 180" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                            <g stroke="currentColor" stroke-width="2.2" fill="none">
                                <line x1="35" y1="40" x2="140" y2="105" />
                                <line x1="140" y1="105" x2="250" y2="130" />
                                <line x1="250" y1="130" x2="135" y2="32" />
                                <line x1="135" y1="32" x2="35" y2="120" />
                            </g>
                            <circle cx="35" cy="40" r="4.5" fill="currentColor" />
                            <circle cx="135" cy="32" r="4.5" fill="currentColor" />
                            <circle cx="35" cy="120" r="4.5" fill="currentColor" />
                            <circle cx="140" cy="105" r="4.5" fill="currentColor" />
                            <circle cx="250" cy="130" r="4.5" fill="currentColor" />
                            <circle cx="90" cy="162" r="4.5" fill="currentColor" />
                            <text x="24" y="34" font-size="13" fill="currentColor">F</text>
                            <text x="132" y="21" font-size="13" fill="currentColor">E</text>
                            <text x="18" y="122" font-size="13" fill="currentColor">A</text>
                            <text x="137" y="93" font-size="13" fill="currentColor">B</text>
                            <text x="256" y="123" font-size="13" fill="currentColor">C</text>
                            <text x="86" y="149" font-size="13" fill="currentColor">D</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kiindulási gráfban a csúcsok fokszámai: $d(B) = d(C) = d(E) = 2$, $d(A) = d(F) = 1$, valamint $d(D) = 0$. Ahhoz, hogy minden csúcs fokszáma $2$ legyen, az $A$ és $F$ csúcsokat össze kell kötni a $D$ csúccsal (vagy az $A$-t $F$-fel, $D$-re pedig egy hurokélt kell rajzolni):</p>
                            <p><strong>A berajzolt élek:</strong> $\\mathbf{A\\text{–}D \\text{ és } D\\text{–}F}$ (vagy $A\\text{–}F$ és $D\\text{–}D$ hurokél)</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az alábbi kilenc szám közül egyet véletlenszerűen kiválasztva, mekkora annak a valószínűsége, hogy a kiválasztott szám nem negatív? <em>(2 pont)</em></p>
                    <p>$$-3,5; \\quad -5; \\quad 6; \\quad 8,4; \\quad 0; \\quad -2,5; \\quad 4; \\quad 12; \\quad -11$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $9$ szám közül a nem negatív (azaz a nullánál nagyobb vagy azzal egyenlő) számok a következők: $6$; $8,4$; $0$; $4$; $12$ — összesen $5$ darab.</p>
                            <p>A keresett valószínűség: $P = \\mathbf{\\frac{5}{9}} \\; (\\approx 0,56)$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Oldja meg a valós számok halmazán a $\\sin x = 0$ egyenletet, ha $-2\\pi \\le x \\le 2\\pi$! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A szinuszfüggvény zérushelyei az $x = k \\cdot \\pi$ ($k \\in \\mathbb{Z}$) számok. A $[-2\\pi; 2\\pi]$ intervallumba eső megoldások:</p>
                            <p>$$\\mathbf{-2\\pi; \\quad -\\pi; \\quad 0; \\quad \\pi; \\quad 2\\pi}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Döntse el az alábbi négy állításról, hogy melyik igaz, illetve hamis! <em>(4 pont)</em></p>
                    <ol type="A">
                        <li>Van olyan derékszögű háromszög, amelyben az egyik hegyesszög szinusza $\\frac{1}{2}$.</li>
                        <li>Ha egy háromszög egyik hegyesszögének szinusza $\\frac{1}{2}$, akkor a háromszög derékszögű.</li>
                        <li>A derékszögű háromszögnek van olyan szöge, amelynek nincs tangense.</li>
                        <li>A derékszögű háromszögek bármelyik szögének értelmezzük a koszinuszát.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: igaz</strong> — A $30^\\circ$-os, $60^\\circ$-os, $90^\\circ$-os szögekkel rendelkező derékszögű háromszögben $\\sin 30^\\circ = \\frac{1}{2}$.</li>
                                <li><strong>B: hamis</strong> — Bármely $30^\\circ$-os szöggel rendelkező (pl. $30^\\circ$, $40^\\circ$, $110^\\circ$-os) háromszögre teljesül, hogy $\\sin 30^\\circ = \\frac{1}{2}$, mégsem derékszögű.</li>
                                <li><strong>C: igaz</strong> — A $90^\\circ$-os szögnek nincs tangense.</li>
                                <li><strong>D: igaz</strong> — A koszinuszfüggvény minden valós szögre értelmezve van (a hegyesszögekre pozitív, a $90^\\circ$-os szögre $0$).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> A héten az ötös lottón a következő számokat húzták ki: $10$, $21$, $22$, $53$ és $87$. Kata elújságolta Sárának, hogy a héten egy két találatos szelvénye volt. Sára nem ismeri Kata szelvényét, és arra tippel, hogy Kata a $10$-est és az $53$-ast találta el. Mekkora annak a valószínűsége, hogy Sára tippje helyes? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kihúzott $5$ számból összesen $\\binom{5}{2} = 10$-féle számpár választható ki egyenlő valószínűséggel, és ezek közül pontosan $1$ a $\\{10; 53\\}$ számpár.</p>
                            <p>A keresett valószínűség: $P = \\mathbf{\\frac{1}{10}} \\; (= 0,1 = 10\\%)$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy $17$ fős csoport matematika témazáró dolgozatának értékelésekor a tanár a következő információkat közölte: Mind a $17$ dolgozatot az $1$-es, a $2$-es, a $3$-as, a $4$-es és az $5$-ös jegyek valamelyikével osztályozta. A jegyek mediánja $4$, módusza $4$, terjedelme $4$ és az átlaga (két tizedes jegyre kerekítve) $3,41$. Döntse el, hogy az alábbi állítások közül melyik igaz, illetve hamis! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>A dolgozatoknak több mint a fele jobb hármasnál.</li>
                        <li>Nincs hármasnál rosszabb dolgozat.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: igaz</strong> — A $17$ sorba rendezett jegy középső ($9$-edik) eleme a medián, amely $4$, így a $9$-edik és az utána következő összes jegy legalább $4$-es (vagyis legalább $9$ dolgozat jobb hármasnál, ami több mint a $17$ fős csoport fele).</li>
                                <li><strong>B: hamis</strong> — Mivel a jegyek terjedelme $4$, és a legnagyobb jegy legfeljebb $5$ lehet, a legkisebb jegy csak $5 - 4 = 1$ lehet, tehát biztosan született $1$-es dolgozat.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2009-okt-kozep-part1",
            year: 2009,
            season: "október",
            part: "I",
            title: "2009. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Számítsa ki $25$ és $121$ számtani és mértani közepét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A számtani közép értéke:</strong> $\\frac{25 + 121}{2} = \\frac{146}{2} = \\mathbf{73}$</li>
                                <li><strong>A mértani közép értéke:</strong> $\\sqrt{25 \\cdot 121} = 5 \\cdot 11 = \\mathbf{55}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Legyen az $A$ halmaz a $10$-nél kisebb pozitív prímszámok halmaza, $B$ pedig a hattal osztható, harmincnál nem nagyobb pozitív egészek halmaza. Sorolja fel az $A$, a $B$ és az $A \\cup B$ halmazok elemeit! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>Az $A$ halmaz elemei:</strong> $\\mathbf{\\{2; \\; 3; \\; 5; \\; 7\\}}$</li>
                                <li><strong>A $B$ halmaz elemei:</strong> $\\mathbf{\\{6; \\; 12; \\; 18; \\; 24; \\; 30\\}}$</li>
                                <li><strong>Az $A \\cup B$ halmaz elemei:</strong> $\\mathbf{\\{2; \\; 3; \\; 5; \\; 6; \\; 7; \\; 12; \\; 18; \\; 24; \\; 30\\}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy zsákban nyolc fehér golyó van. Hány fekete golyót kell a zsákba tenni, hogy véletlenszerűen kiválasztva egy golyót, fehér golyó kiválasztásának $0,4$ legyen a valószínűsége, ha bármelyik golyót ugyanakkora valószínűséggel választjuk? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje $x$ a betett fekete golyók számát! Ekkor összesen $8 + x$ golyó van a zsákban, és a fehér golyó kihúzásának valószínűsége:</p>
                            <p>$$\\frac{8}{8 + x} = 0,4 \\implies 8 = 3,2 + 0,4x \\implies 0,4x = 4,8 \\implies x = \\mathbf{12}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Mennyi az $\\left(\\frac{1}{5}\\right)^{2x}$ kifejezés értéke, ha $x = -1$? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Behelyettesítés és a negatív kitevős hatvány definíciójának alkalmazása után:</p>
                            <p>$$\\left(\\frac{1}{5}\\right)^{2 \\cdot (-1)} = \\left(\\frac{1}{5}\\right)^{-2} = 5^2 = \\mathbf{25}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy torony árnyéka a vízszintes talajon kétszer olyan hosszú, mint a torony magassága. Hány fokos szöget zár be ekkor a Nap sugara a vízszintes talajjal? A keresett szöget fokban, egészre kerekítve adja meg! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 300 130" style="max-width: 100%; height: auto; color: var(--text-main); width: 270px;">
                            <g stroke="currentColor" stroke-width="1.6" fill="none">
                                <line x1="25" y1="110" x2="175" y2="110" />
                                <line x1="175" y1="110" x2="175" y2="45" />
                                <line x1="25" y1="110" x2="255" y2="12" stroke-dasharray="2,3" />
                                <path d="M 65 110 A 40 40 0 0 0 61.8 94" />
                                <circle cx="265" cy="8" r="5" />
                                <line x1="265" y1="0" x2="265" y2="3" />
                                <line x1="265" y1="13" x2="265" y2="16" />
                                <line x1="257" y1="8" x2="260" y2="8" />
                                <line x1="270" y1="8" x2="273" y2="8" />
                                <line x1="259" y1="2" x2="261" y2="4" />
                                <line x1="269" y1="12" x2="271" y2="14" />
                                <line x1="271" y1="2" x2="269" y2="4" />
                                <line x1="261" y1="12" x2="259" y2="14" />
                            </g>
                            <polygon points="175,45 171,53 179,53" fill="currentColor" />
                            <text x="72" y="105" font-size="13" font-style="italic" fill="currentColor">α</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha a torony magassága $m$, akkor az árnyéka $2m$ hosszú. A keletkező derékszögű háromszögben az $\\alpha$ szög tangense:</p>
                            <p>$$\\operatorname{tg} \\alpha = \\frac{m}{2m} = 0,5 \\implies \\alpha \\approx \\mathbf{27^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy mértani sorozat első tagja $-5$, hányadosa $-2$. Számítsa ki a sorozat tizenegyedik tagját! Indokolja a válaszát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat $n$-edik tagjára vonatkozó $a_n = a_1 \\cdot q^{n-1}$ képlet alapján:</p>
                            <p>$$a_{11} = (-5) \\cdot (-2)^{10} = (-5) \\cdot 1024 = \\mathbf{-5120}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> A valós számok halmazán értelmezett $x \\mapsto |x|$ függvényt transzformáltuk. Az alábbi ábra az így kapott $f$ függvény grafikonjának egy részletét mutatja. Adja meg $f$ hozzárendelési utasítását képlettel! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 280 260" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                            <g stroke="currentColor" stroke-width="0.6" opacity="0.35">
                                <line x1="20" y1="20" x2="20" y2="240" /><line x1="40" y1="20" x2="40" y2="240" /><line x1="60" y1="20" x2="60" y2="240" /><line x1="80" y1="20" x2="80" y2="240" /><line x1="100" y1="20" x2="100" y2="240" /><line x1="140" y1="20" x2="140" y2="240" /><line x1="160" y1="20" x2="160" y2="240" /><line x1="180" y1="20" x2="180" y2="240" /><line x1="200" y1="20" x2="200" y2="240" /><line x1="220" y1="20" x2="220" y2="240" /><line x1="240" y1="20" x2="240" y2="240" /><line x1="260" y1="20" x2="260" y2="240" />
                                <line x1="10" y1="20" x2="270" y2="20" /><line x1="10" y1="40" x2="270" y2="40" /><line x1="10" y1="60" x2="270" y2="60" /><line x1="10" y1="80" x2="270" y2="80" /><line x1="10" y1="100" x2="270" y2="100" /><line x1="10" y1="120" x2="270" y2="120" /><line x1="10" y1="160" x2="270" y2="160" /><line x1="10" y1="180" x2="270" y2="180" /><line x1="10" y1="200" x2="270" y2="200" /><line x1="10" y1="220" x2="270" y2="220" />
                            </g>
                            <g stroke="currentColor" stroke-width="1.6" fill="none">
                                <line x1="10" y1="140" x2="272" y2="140" />
                                <polygon points="275,140 267,136 267,144" fill="currentColor" />
                                <line x1="120" y1="240" x2="120" y2="12" />
                                <polygon points="120,8 116,16 124,16" fill="currentColor" />
                            </g>
                            <polyline points="15,165 140,40 265,165" stroke="currentColor" stroke-width="2.6" fill="none" />
                            <text x="266" y="154" font-size="13" font-style="italic" fill="currentColor">x</text>
                            <text x="108" y="18" font-size="13" font-style="italic" fill="currentColor">y</text>
                            <text x="137" y="153" font-size="12" fill="currentColor">1</text>
                            <text x="108" y="124" font-size="12" fill="currentColor">1</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikon úgy keletkezett az $x \\mapsto |x|$ függvényből, hogy tükröztük az $x$ tengelyre, majd eltoltuk az $(1; 5)$ vektorral (így a csúcspontja az $(1; 5)$ pontba került):</p>
                            <p>$$\\mathbf{x \\mapsto -|x - 1| + 5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az $a$, $b$ és $c$ tetszőleges pozitív valós számokat jelölnek. Tudjuk, hogy $\\lg x = 3 \\cdot \\lg a - \\lg b + \\frac{1}{2} \\cdot \\lg c$. Válassza ki, hogy melyik kifejezés adja meg helyesen $x$ értékét! <em>(3 pont)</em></p>
                    <ol type="A">
                        <li>$x = \\frac{3a}{b} + \\frac{1}{2}c$</li>
                        <li>$x = a^3 - b + \\sqrt{c}$</li>
                        <li>$x = \\frac{a^3}{b \\cdot \\sqrt{c}}$</li>
                        <li>$x = \\frac{a^3 \\cdot c^{-1}}{b}$</li>
                        <li>$x = a^3 - b \\cdot \\sqrt{c}$</li>
                        <li>$x = \\frac{a^3 \\cdot \\sqrt{c}}{b}$</li>
                        <li>$x = \\frac{a^3 \\cdot \\frac{1}{c}}{b}$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logaritmus azonosságait alkalmazva: $\\lg x = \\lg a^3 - \\lg b + \\lg \\sqrt{c} = \\lg \\frac{a^3 \\cdot \\sqrt{c}}{b}$.</p>
                            <p>A helyes kifejezés betűjele: $\\mathbf{F}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Melyik az a legnagyobb szám az alábbi $12$ szám közül, amelynek elhagyásával a megmaradt $11$ szám mediánja $6$? <em>(2 pont)</em></p>
                    <p>$$6; \\quad 4; \\quad 5; \\quad 5; \\quad 1; \\quad 10; \\quad 7; \\quad 6; \\quad 11; \\quad 2; \\quad 6; \\quad 5$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $12$ szám növekvő sorrendben: $1; \\; 2; \\; 4; \\; 5; \\; 5; \\; 5; \\; 6; \\; 6; \\; 6; \\; 7; \\; 10; \\; 11$. A megmaradt $11$ elemű sorozat mediánja a középső ($6$-odik) elem, amely akkor lesz $6$, ha az első hat elem közül valamelyiket elhagyjuk. Ezek közül a legnagyobb szám:</p>
                            <p>$$\\mathbf{5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Számítsa ki a következő vektorok skaláris szorzatát! Határozza meg a két vektor által bezárt szöget! <em>(3 pont)</em></p>
                    <p>$$\\mathbf{a}(5; 8) \\qquad \\qquad \\mathbf{b}(-40; 25)$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két vektor skaláris szorzatát koordinátáik segítségével számítjuk ki:</p>
                            <p>$$\\mathbf{a} \\cdot \\mathbf{b} = 5 \\cdot (-40) + 8 \\cdot 25 = -200 + 200 = \\mathbf{0}$$</p>
                            <p>Mivel két nemnulla vektor skaláris szorzata $0$, a két vektor által bezárt szög <strong>derékszög ($90^\\circ$)</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Belefér-e egy $1600\\text{ cm}^2$ felszínű (gömb alakú) vasgolyó egy $20\\text{ cm}$ élű kocka alakú dobozba? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $20\\text{ cm}$ élű kockába tehető legnagyobb gömb átmérője $20\\text{ cm}$, sugara $r = 10\\text{ cm}$, felszíne pedig $A_{\\text{max}} = 4 \\cdot 10^2 \\cdot \\pi = 400\\pi \\approx 1256,6\\text{ cm}^2$.</p>
                            <p>Mivel $1600\\text{ cm}^2 > 1256,6\\text{ cm}^2$ (a vasgolyó sugara $r = \\sqrt{\\frac{1600}{4\\pi}} \\approx 11,28\\text{ cm}$, átmérője pedig kb. $22,57\\text{ cm} > 20\\text{ cm}$), a válasz: <strong>nem fér bele a gömb a dobozba</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Legyen $f$ a valós számok halmazán értelmezett függvény, $f(x) = 2 \\sin\\left(x - \\frac{\\pi}{2}\\right)$. Mennyi az $f$ függvény helyettesítési értéke, ha $x = \\frac{\\pi}{3}$? Írja le a számolás menetét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Behelyettesítés után a szinuszfüggvény páratlanságát ($\\sin(-\\alpha) = -\\sin \\alpha$) felhasználva:</p>
                            <p>$$f\\left(\\frac{\\pi}{3}\\right) = 2 \\cdot \\sin\\left(\\frac{\\pi}{3} - \\frac{\\pi}{2}\\right) = 2 \\cdot \\sin\\left(-\\frac{\\pi}{6}\\right) = -2 \\cdot \\frac{1}{2} = \\mathbf{-1}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2009-maj-kozep-part1",
            year: 2009,
            season: "május",
            part: "I",
            title: "2009. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Oldja meg a valós számok halmazán az alábbi egyenletet! <em>(2 pont)</em></p>
                    <p>$$-2x^2 + 13x + 24 = 0$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A másodfokú egyenlet megoldóképletét alkalmazva ($a = -2$, $b = 13$, $c = 24$):</p>
                            <p>$$x_{1,2} = \\frac{-13 \\pm \\sqrt{13^2 - 4 \\cdot (-2) \\cdot 24}}{2 \\cdot (-2)} = \\frac{-13 \\pm \\sqrt{361}}{-4} = \\frac{-13 \\pm 19}{-4}$$</p>
                            <p>Az egyenlet gyökei: $x_1 = \\mathbf{-1,5}$ és $x_2 = \\mathbf{8}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Számítsa ki a $12$ és $75$ számok mértani közepét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Két pozitív szám mértani közepe a szorzatuk négyzetgyöke:</p>
                            <p>$$\\sqrt{12 \\cdot 75} = \\sqrt{900} = \\mathbf{30}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy négytagú csoportban minden tagnak pontosan két ismerőse van a csoport tagjai között. Szemléltessen gráffal egy ilyen ismeretségi rendszert! (Az ismeretség kölcsönös.) <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $4$ csúcsú, $2$-reguláris egyszerű gráf egy körgráf ($C_4$), azaz egy négyszög:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 180 150" style="max-width: 100%; height: auto; color: var(--text-main); width: 170px;">
                                    <rect x="40" y="25" width="100" height="100" stroke="currentColor" stroke-width="2" fill="none" />
                                    <circle cx="40" cy="25" r="4.5" fill="currentColor" />
                                    <circle cx="140" cy="25" r="4.5" fill="currentColor" />
                                    <circle cx="140" cy="125" r="4.5" fill="currentColor" />
                                    <circle cx="40" cy="125" r="4.5" fill="currentColor" />
                                    <text x="27" y="22" font-size="12" fill="currentColor">A</text>
                                    <text x="147" y="22" font-size="12" fill="currentColor">B</text>
                                    <text x="147" y="135" font-size="12" fill="currentColor">C</text>
                                    <text x="27" y="135" font-size="12" fill="currentColor">D</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Döntse el az alábbi két állítás mindegyikéről, hogy igaz vagy hamis! <em>(2 pont)</em></p>
                    <ol type="a">
                        <li>Az $x \\mapsto \\sin x$ ($x \\in \\mathbb{R}$) függvény periódusa $2\\pi$.</li>
                        <li>Az $x \\mapsto \\sin(2x)$ ($x \\in \\mathbb{R}$) függvény periódusa $2\\pi$.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ol type="a">
                                <li><strong>igaz</strong> — A szinuszfüggvény legkisebb pozitív periódusa $2\\pi$.</li>
                                <li><strong>hamis</strong> — Az $x \\mapsto \\sin(2x)$ függvény legkisebb pozitív periódusa $\\frac{2\\pi}{2} = \\pi$ (megjegyzés: amennyiben nem csak a legkisebb periódust tekintjük periódusnak, a $2\\pi$ is periódusa).</li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> A $9.\\text{ B}$ osztály létszáma $32$ fő. Közülük először egy osztálytitkárt, majd egy titkárhelyettest választanak. Hányféleképpen alakulhat a választás kimenetele? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Osztálytitkárt $32$-féleképpen választhatnak, majd a megmaradt $31$ tanuló közül $31$-féleképpen választhatnak titkárhelyettest:</p>
                            <p>$$32 \\cdot 31 = \\mathbf{992\\text{-féleképpen}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adja meg a $\\log_3 81$ kifejezés pontos értékét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $3^4 = 81$, a logaritmus definíciója alapján:</p>
                            <p>$$\\log_3 81 = \\mathbf{4}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy mértani sorozat első tagja $-3$, a hányadosa $-2$. Adja meg a sorozat ötödik tagját! Írja le a megoldás menetét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat $n$-edik tagjára vonatkozó $a_n = a_1 \\cdot q^{n-1}$ képlet alapján ($a_1 = -3$, $q = -2$, $n = 5$):</p>
                            <p>$$a_5 = (-3) \\cdot (-2)^4 = (-3) \\cdot 16 = \\mathbf{-48}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Írja fel $24$ és $80$ legkisebb közös többszörösét! Számítását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két szám prímtényezős felbontása: $24 = 2^3 \\cdot 3$ és $80 = 2^4 \\cdot 5$.</p>
                            <p>A legkisebb közös többszöröshöz minden prímtényezőt a nagyobbik kitevővel veszünk figyelembe:</p>
                            <p>$$[24; 80] = 2^4 \\cdot 3 \\cdot 5 = \\mathbf{240}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Az $A$ és a $B$ halmazok a számegyenes intervallumai: $A = [-1,5; 12]$, $B = [3; 20]$. Adja meg az $A \\cup B$ és a $B \\cap A$ halmazokat! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li>$A \\cup B = \\mathbf{[-1,5; \\; 20]}$</li>
                                <li>$B \\cap A = \\mathbf{[3; \\; 12]}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adja meg a $3x + 2y = 18$ egyenletű egyenes és az $y$ tengely metszéspontjának koordinátáit! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $y$ tengely minden pontjának első koordinátája $x = 0$. Ezt behelyettesítve az egyenes egyenletébe: $3 \\cdot 0 + 2y = 18 \\implies 2y = 18 \\implies y = 9$.</p>
                            <p>A metszéspont koordinátái: $\\mathbf{(0; \\; 9)}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy kisüzem $6$ egyforma teljesítményű gépe $12$ nap alatt gyártaná le a megrendelt csavarmennyiséget. Hány ugyanilyen teljesítményű gépnek kellene dolgoznia ahhoz, hogy ugyanennyi csavart $4$ nap alatt készítsenek el? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A gépek száma és a munkavégzéshez szükséges napok száma fordítottan arányos egymással ($6 \\cdot 12 = 72$ gépnapnyi munka szükséges):</p>
                            <p>$$\\frac{6 \\cdot 12}{4} = \\mathbf{18\\text{ gépnek}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy gömb alakú gáztároló térfogata $5000\\text{ m}^3$. Hány méter a gömb sugara? A választ egy tizedesjegyre kerekítve adja meg! Írja le a számítás menetét! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A gömb térfogatképletéből ($V = \\frac{4r^3\\pi}{3}$) kifejezzük az $r$ sugarat:</p>
                            <p>$$\\frac{4r^3\\pi}{3} = 5000 \\implies r^3 = \\frac{15\\,000}{4\\pi} \\approx 1193,66 \\implies r = \\sqrt[3]{\\frac{15\\,000}{4\\pi}} \\approx \\mathbf{10,6\\text{ méter}}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2008-okt-kozep-part1",
            year: 2008,
            season: "október",
            part: "I",
            title: "2008. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adja meg a $24$ egyjegyű pozitív osztóinak halmazát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $24$ összes pozitív osztója: $1; \\; 2; \\; 3; \\; 4; \\; 6; \\; 8; \\; 12; \\; 24$. Ezek közül az egyjegyűek halmaza:</p>
                            <p>$$\\mathbf{\\{1; \\; 2; \\; 3; \\; 4; \\; 6; \\; 8\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Hányszorosára nő egy $2\\text{ cm}$ sugarú kör területe, ha a sugarát háromszorosára növeljük? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kör területe egyenesen arányos a sugár négyzetével ($T = r^2\\pi$), így a sugár $3$-szorosára növelésekor a terület $3^2$-szeresére nő:</p>
                            <p>$$3^2 = \\mathbf{9\\text{-szeresére}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Sorolja fel az $A = \\{1; \\; 10; \\; 100\\}$ halmaz összes kételemű részhalmazát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A három elem közül $\\binom{3}{2} = 3$-féleképpen választhatunk ki kettőt. A keresett részhalmazok:</p>
                            <p>$$\\mathbf{\\{1; \\; 10\\}}, \\quad \\mathbf{\\{1; \\; 100\\}}, \\quad \\mathbf{\\{10; \\; 100\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Az $A(-7; 12)$ pontot egy $\\mathbf{r}$ vektorral eltolva a $B(5; 8)$ pontot kapjuk. Adja meg az $\\mathbf{r}$ vektor koordinátáit! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az eltolás $\\mathbf{r} = \\overrightarrow{AB}$ vektorának koordinátáit a végpont és a kezdőpont megfelelő koordinátáinak különbsége adja:</p>
                            <p>$$\\mathbf{r}(5 - (-7); \\; 8 - 12) = \\mathbf{r(12; \\; -4)}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy derékszögű háromszög egyik befogója $5\\text{ cm}$, az átfogója $13\\text{ cm}$ hosszú. Mekkorák a háromszög hegyesszögei? (Válaszát egész fokra kerekítve adja meg!) <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $5\\text{ cm}$-es befogóval szemközti $\\alpha$ hegyesszög szinusza $\\sin \\alpha = \\frac{5}{13} \\approx 0,3846$, amiből $\\alpha \\approx 22,62^\\circ$.</p>
                            <p>A másik hegyesszög $\\beta = 90^\\circ - \\alpha \\approx 67,38^\\circ$.</p>
                            <p>A hegyesszögek egész fokra kerekítve: $\\mathbf{23^\\circ}$ és $\\mathbf{67^\\circ}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Rozi irodalomból a tanév során a következő jegyeket kapta: $2; \\; 4; \\; 3; \\; 5; \\; 2; \\; 4; \\; 5; \\; 3; \\; 5$. Mi lenne az év végi osztályzata, ha az a kapott jegyek mediánja lenne? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $9$ jegy növekvő sorrendben: $2; \\; 2; \\; 3; \\; 3; \\; 4; \\; 4; \\; 5; \\; 5; \\; 5$. A középső ($5$-ödik) elem a medián, tehát az év végi osztályzat:</p>
                            <p>$$\\mathbf{4}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg az alábbi állítások logikai értékét! <em>(4 pont)</em></p>
                    <ul>
                        <li><strong>A állítás:</strong> Minden rombusznak pontosan két szimmetriatengelye van.</li>
                        <li><strong>B állítás:</strong> Minden rombusznak van két szimmetriatengelye.</li>
                        <li><strong>C állítás:</strong> Van olyan rombusz, amelynek pontosan két szimmetriatengelye van.</li>
                        <li><strong>D állítás:</strong> Nincs olyan rombusz, amelynek négy szimmetriatengelye van.</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A állítás: hamis</strong> — A négyzet is rombusz, és annak $4$ szimmetriatengelye van.</li>
                                <li><strong>B állítás: igaz</strong> — Minden rombusz szimmetrikus mindkét átlójának egyenesére.</li>
                                <li><strong>C állítás: igaz</strong> — Minden nem négyzet rombusznak pontosan $2$ szimmetriatengelye van.</li>
                                <li><strong>D állítás: hamis</strong> — A négyzet olyan rombusz, amelynek $4$ szimmetriatengelye van.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Adja meg az összes olyan forgásszöget fokokban mérve, amelyre a $k(x) = \\frac{5}{\\cos x}$ kifejezés nem értelmezhető! Indokolja a válaszát! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A tört pontosan akkor nem értelmezhető, ha a nevezője nulla, azaz $\\cos x = 0$. A koszinuszfüggvény zérushelyei fokokban:</p>
                            <p>$$x = \\mathbf{90^\\circ + n \\cdot 180^\\circ} \\quad (n \\in \\mathbb{Z})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> A kézilabda edzéseken $16$ tanuló vesz részt, átlagmagasságuk $172\\text{ cm}$. Mennyi a magasságaik összege? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A magasságok összege a létszám és az átlagmagasság szorzata:</p>
                            <p>$$16 \\cdot 172 = \\mathbf{2752\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Az ábrán látható térképvázlat öt falu elhelyezkedését mutatja. Az öt falu között négy olyan út megépítésére van lehetőség, amelyek mindegyike pontosan két falut köt össze. Ezekből két út már elkészült. Rajzolja be a további két út egy lehetséges elhelyezkedését úgy, hogy bármelyik faluból bármelyik faluba eljuthassunk a megépült négy úton! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 140" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <g stroke="currentColor" stroke-width="2" fill="none">
                                <line x1="65" y1="115" x2="95" y2="25" />
                                <line x1="65" y1="115" x2="155" y2="50" />
                            </g>
                            <g fill="currentColor">
                                <circle cx="55" cy="58" r="4" />
                                <circle cx="95" cy="25" r="4" />
                                <circle cx="155" cy="50" r="4" />
                                <circle cx="65" cy="115" r="4" />
                                <circle cx="128" cy="105" r="4" />
                            </g>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $5$ csúcsú összefüggő gráfot (fát) kell kapnunk $4$ éllel, a két elszigetelt pontot be kell kötnünk a már meglévő komponensbe (például az alábbi szaggatott szakaszokkal jelölt utakkal):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 220 140" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                                    <g stroke="currentColor" stroke-width="2" fill="none">
                                        <line x1="65" y1="115" x2="95" y2="25" />
                                        <line x1="65" y1="115" x2="155" y2="50" />
                                        <line x1="55" y1="58" x2="95" y2="25" stroke-dasharray="4,3" />
                                        <line x1="128" y1="105" x2="155" y2="50" stroke-dasharray="4,3" />
                                    </g>
                                    <g fill="currentColor">
                                        <circle cx="55" cy="58" r="4" />
                                        <circle cx="95" cy="25" r="4" />
                                        <circle cx="155" cy="50" r="4" />
                                        <circle cx="65" cy="115" r="4" />
                                        <circle cx="128" cy="105" r="4" />
                                    </g>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Döntse el az alábbi koordináta-párok mindegyikéről, hogy megadják-e a $300^\\circ$-os irányszögű egységvektor koordinátáit! <em>(4 pont)</em></p>
                    <ol type="a">
                        <li>$\\mathbf{e}\\left(\\frac{1}{2}; \\; \\frac{\\sqrt{3}}{2}\\right)$</li>
                        <li>$\\mathbf{e}\\left(-\\frac{\\sqrt{3}}{2}; \\; \\frac{1}{2}\\right)$</li>
                        <li>$\\mathbf{e}\\left(\\frac{1}{2}; \\; -\\frac{\\sqrt{3}}{2}\\right)$</li>
                        <li>$\\mathbf{e}(\\sin 30^\\circ; \\; -\\cos 30^\\circ)$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $300^\\circ$-os irányszögű egységvektor koordinátái: $\\mathbf{e}(\\cos 300^\\circ; \\; \\sin 300^\\circ) = \\mathbf{e}\\left(\\frac{1}{2}; \\; -\\frac{\\sqrt{3}}{2}\\right)$.</p>
                            <ol type="a">
                                <li><strong>NEM</strong> (ez a $60^\\circ$-os irányszögű egységvektor)</li>
                                <li><strong>NEM</strong> (ez a $150^\\circ$-os irányszögű egységvektor)</li>
                                <li><strong>IGEN</strong></li>
                                <li><strong>IGEN</strong> (mivel $\\sin 30^\\circ = \\frac{1}{2}$ és $-\\cos 30^\\circ = -\\frac{\\sqrt{3}}{2}$)</li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy iskolában $120$ tanuló érettségizett matematikából. Nem volt sem elégtelen, sem elégséges dolgozat. Az eredmények eloszlását az alábbi kördiagram szemlélteti. Hányan kaptak jeles, jó, illetve közepes osztályzatot? <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 210" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <g stroke="currentColor" stroke-width="2" fill="none">
                                <circle cx="110" cy="105" r="85" />
                                <line x1="110" y1="105" x2="110" y2="20" />
                                <line x1="110" y1="105" x2="195" y2="105" />
                                <line x1="110" y1="105" x2="67.5" y2="178.6" />
                            </g>
                            <g stroke="currentColor" stroke-width="1" fill="none">
                                <path d="M 110 83 A 22 22 0 0 1 132 105" />
                                <path d="M 138 105 A 28 28 0 0 1 96 129.2" />
                            </g>
                            <text x="52" y="103" font-size="13" fill="currentColor">jó</text>
                            <text x="128" y="68" font-size="13" fill="currentColor">jeles</text>
                            <text x="115" y="162" font-size="13" fill="currentColor">közepes</text>
                            <text x="114" y="99" font-size="11" fill="currentColor">90°</text>
                            <text x="108" y="123" font-size="11" fill="currentColor">120°</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A teljes kör $360^\\circ$-os középponti szögéhez $120$ tanuló tartozik, így minden $3^\\circ$-ra $1$ tanuló jut (a jó osztályzathoz tartozó középponti szög $360^\\circ - 90^\\circ - 120^\\circ = 150^\\circ$):</p>
                            <ul>
                                <li><strong>A jeles osztályzatok száma:</strong> $\\frac{90^\\circ}{360^\\circ} \\cdot 120 = \\mathbf{30}$</li>
                                <li><strong>A jó osztályzatok száma:</strong> $\\frac{150^\\circ}{360^\\circ} \\cdot 120 = \\mathbf{50}$</li>
                                <li><strong>A közepes osztályzatok száma:</strong> $\\frac{120^\\circ}{360^\\circ} \\cdot 120 = \\mathbf{40}$</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2008-maj-kozep-part1",
            year: 2008,
            season: "május",
            part: "I",
            title: "2008. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adja meg a $\\left]-\\frac{3}{8}; \\; -\\frac{1}{8}\\right[$ nyílt intervallum két különböző elemét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $-0,375$ és $-0,125$ közötti intervallumban végtelen sok valós szám található, például:</p>
                            <p>$$\\mathbf{-\\frac{2}{8} = -0,25} \\quad \\text{és} \\quad \\mathbf{-0,2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy $7$-tagú társaságban mindenki mindenkivel egyszer kezet fogott. Hány kézfogás történt? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $7$ ember közül bármelyik kettő között egy kézfogás történt, így a kézfogások száma:</p>
                            <p>$$\\binom{7}{2} = \\frac{7 \\cdot 6}{2} = \\mathbf{21}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Péter egy $100$-nál nem nagyobb pozitív egész számra gondolt. Ezen kívül azt is megmondta Pálnak, hogy a gondolt szám $20$-szal osztható. Mekkora valószínűséggel találja ki Pál elsőre a gondolt számot, ha jól tudja a matematikát? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $100$-nál nem nagyobb, $20$-szal osztható pozitív egész számok: $20; \\; 40; \\; 60; \\; 80; \\; 100$ (összesen $5$ lehetőség). Így a keresett valószínűség:</p>
                            <p>$$\\mathbf{\\frac{1}{5}} \\; (= 0,2)$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Ha fél kilogramm narancs $75\\text{ Ft}$-ba kerül, akkor hány kilogramm narancsot kapunk $300\\text{ Ft}$-ért? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A narancs tömege és ára egyenesen arányos ($1\\text{ kg}$ narancs $150\\text{ Ft}$-ba kerül):</p>
                            <p>$$\\frac{300}{75} \\cdot 0,5 = 4 \\cdot 0,5 = \\mathbf{2\\text{ kilogrammot}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Adja meg a valós számok halmazán értelmezett $x \\mapsto x^2 - 5x$ másodfokú függvény zérushelyeit! Számítsa ki a függvény helyettesítési értékét az $1,2$ helyen! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>Zérushelyek:</strong> $x^2 - 5x = x(x - 5) = 0 \\implies x_1 = \\mathbf{0}$ és $x_2 = \\mathbf{5}$.</li>
                                <li><strong>Helyettesítési érték az $1,2$ helyen:</strong> $1,2^2 - 5 \\cdot 1,2 = 1,44 - 6 = \\mathbf{-4,56}$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Az $ABCD$ négyzet középpontja $K$, az $AB$ oldal felezőpontja $F$. Legyen $\\mathbf{a} = \\overrightarrow{KA}$ és $\\mathbf{b} = \\overrightarrow{KB}$. Fejezze ki az $\\mathbf{a}$ és $\\mathbf{b}$ vektorok segítségével a $\\overrightarrow{KF}$ vektort! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $F$ az $AB$ szakasz felezőpontja, a $K$-ból az $F$-be mutató vektor a $K$-ból a végpontokba mutató vektorok számtani közepe:</p>
                            <p>$$\\overrightarrow{KF} = \\mathbf{\\frac{\\mathbf{a} + \\mathbf{b}}{2}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg az alábbi állítások igazságértékét (igaz vagy hamis), majd döntse el, hogy a b) és a c) jelű állítások közül melyik az a) jelű állítás megfordítása! <em>(4 pont)</em></p>
                    <ol type="a">
                        <li>Ha az $ABCD$ négyszög téglalap, akkor átlói felezik egymást.</li>
                        <li>Ha az $ABCD$ négyszög átlói felezik egymást, akkor ez a négyszög téglalap.</li>
                        <li>Ha az $ABCD$ négyszög nem téglalap, akkor átlói nem felezik egymást.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>a) igaz</strong> — Minden téglalap paralelogramma, így átlói felezik egymást.</li>
                                <li><strong>b) hamis</strong> — Ha egy négyszög átlói felezik egymást, akkor az paralelogramma (de nem feltétlenül téglalap).</li>
                                <li><strong>c) hamis</strong> — Egy általános paralelogramma nem téglalap, mégis felezik egymást az átlói.</li>
                            </ul>
                            <p>Az a) jelű állítás megfordítása a <strong>b)</strong> jelű állítás (a javítási útmutató szerint a vele logikailag ekvivalens c) állítás is elfogadható).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Írja fel két egész szám hányadosaként a $2 + \\frac{2}{3}$ szám reciprokának értékét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Először közös nevezőre hozzuk a számot: $2 + \\frac{2}{3} = \\frac{8}{3}$. Ennek reciproka:</p>
                            <p>$$\\frac{1}{\\frac{8}{3}} = \\mathbf{\\frac{3}{8}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Mennyi az $f(x) = -|x| + 10$ ($x \\in \\mathbb{R}$) függvény legnagyobb értéke, és hol veszi fel ezt az értéket? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel minden valós $x$-re $|x| \\ge 0$, ezért $-|x| \\le 0$, vagyis $f(x) = -|x| + 10 \\le 10$.</p>
                            <ul>
                                <li><strong>A legnagyobb érték:</strong> $\\mathbf{10}$</li>
                                <li><strong>A maximumhely:</strong> $x = \\mathbf{0}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy számtani sorozat első tagja $3$, differenciája $-17$. Számítsa ki a sorozat $100$-adik tagját! Számítását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számtani sorozat $n$-edik tagjára vonatkozó $a_n = a_1 + (n - 1) \\cdot d$ képlet alapján ($a_1 = 3$, $d = -17$, $n = 100$):</p>
                            <p>$$a_{100} = 3 + 99 \\cdot (-17) = 3 - 1683 = \\mathbf{-1680}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egyszerűsítse az $\\frac{x + 8}{x^2 + 8x}$ algebrai törtet! Tudjuk, hogy $x \\notin \\{-8; \\; 0\\}$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A nevezőből $x$-et kiemelve szorzattá alakítunk, majd egyszerűsítünk a nemnulla $(x + 8)$ tényezővel:</p>
                            <p>$$\\frac{x + 8}{x(x + 8)} = \\mathbf{\\frac{1}{x}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy fordítóiroda angol és német fordítást vállal. Az irodában $50$ fordító dolgozik, akiknek $70\\%$-a angol nyelven, $50\\%$-a német nyelven fordít. Hány fordító dolgozik mindkét nyelven? Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Angol nyelven $50 \\cdot 0,7 = 35$ fő, német nyelven pedig $50 \\cdot 0,5 = 25$ fő fordít. A két részhalmaz elemszámának összege $35 + 25 = 60$, ami $10$-zel több az összes dolgozó számánál ($50$ főnél), így a metszet elemszáma:</p>
                            <p>$$35 + 25 - 50 = \\mathbf{10}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2007-okt-kozep-part1",
            year: 2007,
            season: "október",
            part: "I",
            title: "2007. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Az $A$ halmaz elemei a háromnál nagyobb egyjegyű számok, a $B$ halmaz elemei pedig a húsznál kisebb pozitív páratlan számok. Sorolja fel az $A \\cap B$ halmaz elemeit! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz elemei: $A = \\{4; \\; 5; \\; 6; \\; 7; \\; 8; \\; 9\\}$ és $B = \\{1; \\; 3; \\; 5; \\; 7; \\; 9; \\; 11; \\; 13; \\; 15; \\; 17; \\; 19\\}$. A közös elemeik halmaza:</p>
                            <p>$$A \\cap B = \\mathbf{\\{5; \\; 7; \\; 9\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Az $a = 2$ és $b = -1$ esetén számítsa ki $C$ értékét, ha $\\frac{1}{C} = \\frac{1}{a} + \\frac{1}{b}$! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A megadott értékek behelyettesítésével:</p>
                            <p>$$\\frac{1}{C} = \\frac{1}{2} + \\frac{1}{-1} = \\frac{1}{2} - 1 = -\\frac{1}{2} \\implies C = \\mathbf{-2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Melyik a nagyobb: $A = \\sin \\frac{7\\pi}{2}$ vagy $B = \\log_2 \\frac{1}{4}$? Válaszát indokolja! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Számítsuk ki a két kifejezés pontos értékét:</p>
                            <ul>
                                <li>$A = \\sin \\frac{7\\pi}{2} = \\sin\\left(2\\pi + \\frac{3\\pi}{2}\\right) = \\sin \\frac{3\\pi}{2} = -1$</li>
                                <li>$B = \\log_2 \\frac{1}{4} = \\log_2 2^{-2} = -2$</li>
                            </ul>
                            <p>Mivel $-1 > -2$, ezért $\\mathbf{A > B}$ (az $A$ a nagyobb).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy dobozban húsz golyó van, aminek $45$ százaléka kék, a többi piros. Mekkora annak a valószínűsége, hogy ha találomra egy golyót kihúzunk, akkor az piros lesz? <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $20$ golyóból $20 \\cdot 0,45 = 9$ kék, így a piros golyók száma $20 - 9 = 11$. A keresett valószínűség:</p>
                            <p>$$P = \\frac{11}{20} = \\mathbf{0,55}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Döntse el, hogy az alábbi állítások közül melyik igaz és melyik hamis! <em>(3 pont)</em></p>
                    <ol type="a">
                        <li>Ha egy természetes szám osztható hattal és tízzel, akkor osztható hatvannal.</li>
                        <li>A $20$-nál kisebb pozitív prímszámok összege páratlan.</li>
                        <li>A deltoid átlói felezik a belső szögeket.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ol type="a">
                                <li><strong>hamis</strong> — Például a $30$ osztható $6$-tal és $10$-zel is, de nem osztható $60$-nal ($[6; 10] = 30$).</li>
                                <li><strong>igaz</strong> — A $20$-nál kisebb prímszámok között egyetlen páros szám van (a $2$) és hét páratlan ($3; \\; 5; \\; 7; \\; 11; \\; 13; \\; 17; \\; 19$), így összegük ($77$) páratlan.</li>
                                <li><strong>hamis</strong> — Általános deltoid esetén csak a szimmetriatengelyre illeszkedő átló felezi a belső szögeket.</li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adja meg a $\\lg x^2 = 2 \\lg x$ egyenlet megoldáshalmazát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A jobb oldalon szereplő $\\lg x$ kifejezés pontosan akkor értelmezhető, ha $x > 0$, amely tartományon a logaritmus azonossága miatt az egyenlőség minden valós számra teljesül. A megoldáshalmaz tehát <strong>a pozitív valós számok halmaza ($x > 0$)</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy számtani sorozat első és ötödik tagjának összege $60$. Mennyi a sorozat első öt tagjának összege? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számtani sorozat első $n$ tagjának összegképletét ($S_n = \\frac{a_1 + a_n}{2} \\cdot n$) alkalmazva $n = 5$-re:</p>
                            <p>$$S_5 = \\frac{a_1 + a_5}{2} \\cdot 5 = \\frac{60}{2} \\cdot 5 = 30 \\cdot 5 = \\mathbf{150}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Hány olyan háromjegyű szám képezhető az $1, \\; 2, \\; 3, \\; 4, \\; 5$ számjegyekből, amelyikben csupa különböző számjegyek szerepelnek? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A százasok helyére $5$, a tízesek helyére a maradék $4$, az egyesek helyére pedig a maradék $3$ számjegy közül választhatunk:</p>
                            <p>$$5 \\cdot 4 \\cdot 3 = \\mathbf{60}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Mely valós számokra teljesül a $[0; \\; 2\\pi]$ intervallumon a $\\sin x = \\frac{1}{2}$ egyenlőség? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $[0; \\; 2\\pi]$ intervallumon két szög szinusza egyenlő $\\frac{1}{2}$-del (az első és a második síknegyedben):</p>
                            <p>$$x_1 = \\mathbf{\\frac{\\pi}{6}} \\quad \\text{és} \\quad x_2 = \\mathbf{\\frac{5\\pi}{6}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Fejezze ki az $\\mathbf{i}$ és a $\\mathbf{j}$ vektorok segítségével a $\\mathbf{c} = 2\\mathbf{a} - \\mathbf{b}$ vektort, ha $\\mathbf{a} = 3\\mathbf{i} - 2\\mathbf{j}$ és $\\mathbf{b} = -\\mathbf{i} + 5\\mathbf{j}$! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A vektorok helyettesítése és a műveletek elvégzése után:</p>
                            <p>$$\\mathbf{c} = 2(3\\mathbf{i} - 2\\mathbf{j}) - (-\\mathbf{i} + 5\\mathbf{j}) = 6\\mathbf{i} - 4\\mathbf{j} + \\mathbf{i} - 5\\mathbf{j} = \\mathbf{7\\mathbf{i} - 9\\mathbf{j}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Öt szám átlaga $7$. Az öt szám közül négyet ismerünk, ezek az $1$, a $8$, a $9$ és a $12$. Határozza meg a hiányzó számot! Válaszát számítással indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje $x$ az ötödik számot! Az átlag definíciója alapján:</p>
                            <p>$$\\frac{1 + 8 + 9 + 12 + x}{5} = 7 \\implies 30 + x = 35 \\implies x = \\mathbf{5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Adja meg a $[-2; \\; 3]$ intervallumon értelmezett $f(x) = x^2 + 1$ függvény értékkészletét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A felfelé nyíló parabola tengelypontja a $[-2; \\; 3]$ intervallumba eső $x = 0$ helyen van, ahol a legkisebb értéke $f(0) = 0^2 + 1 = 1$. Az intervallum végpontjaiban: $f(-2) = (-2)^2 + 1 = 5$ és $f(3) = 3^2 + 1 = 10$.</p>
                            <p>A függvény értékkészlete tehát a $\\mathbf{[1; \\; 10]}$ zárt intervallum.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2007-maj-kozep-part1",
            year: 2007,
            season: "május",
            part: "I",
            title: "2007. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egyszerűsítse a következő törtet! ($a; \\; b$ valós szám, $a \\cdot b \\ne 0$) <em>(2 pont)</em></p>
                    <p>$$\\frac{a^2b - 2ab}{ab}$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számlálóból kiemeljük az $ab$ közös szorzótényezőt, majd egyszerűsítünk vele ($ab \\ne 0$):</p>
                            <p>$$\\frac{ab(a - 2)}{ab} = \\mathbf{a - 2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy mértani sorozat második eleme $32$, hatodik eleme $2$. Mekkora a sorozat hányadosa? Írja le a megoldás menetét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat $n$-edik tagjára vonatkozó képlet alapján $a_6 = a_2 \\cdot q^4$, így:</p>
                            <p>$$32 \\cdot q^4 = 2 \\implies q^4 = \\frac{2}{32} = \\frac{1}{16} \\implies q_1 = \\mathbf{\\frac{1}{2}} \\quad \\text{vagy} \\quad q_2 = \\mathbf{-\\frac{1}{2}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy háromszög oldalhosszúságai egész számok. Két oldala $3\\text{ cm}$ és $7\\text{ cm}$. Döntse el a következő állításokról, hogy igaz vagy hamis! <em>(2 pont)</em></p>
                    <ul>
                        <li><strong>1. állítás:</strong> A háromszög harmadik oldala lehet $9\\text{ cm}$.</li>
                        <li><strong>2. állítás:</strong> A háromszög harmadik oldala lehet $10\\text{ cm}$.</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A háromszög-egyenlőtlenség szerint a harmadik $c$ oldalra $7 - 3 < c < 7 + 3$, azaz $4 < c < 10$ teljesül.</p>
                            <ul>
                                <li><strong>1. állítás: igaz</strong> — Mivel $4 < 9 < 10$, a $9\\text{ cm}$ megfelelő oldalhossz.</li>
                                <li><strong>2. állítás: hamis</strong> — Mivel $3 + 7 = 10$, a harmadik oldal nem lehet $10\\text{ cm}$ (elfajuló szakaszt kapnánk).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Bea édesapja két és félszer olyan idős most, mint Bea. $5$ év múlva az édesapa $50$ éves lesz. Hány éves most Bea? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha Bea most $x$ éves, akkor az édesapja jelenleg $2,5x$ éves, $5$ év múlva pedig $2,5x + 5 = 50$:</p>
                            <p>$$2,5x = 45 \\implies x = \\mathbf{18}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> A valós számok halmazán értelmezett $x \\mapsto -(x - 1)^2 + 4$ függvénynek minimuma vagy maximuma van? Adja meg a szélsőérték helyét és értékét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $(x - 1)^2 \\ge 0$ minden valós $x$-re, ezért $-(x - 1)^2 \\le 0$, tehát $-(x - 1)^2 + 4 \\le 4$.</p>
                            <ul>
                                <li>A függvénynek <strong>maximuma</strong> van.</li>
                                <li><strong>Szélsőérték helye:</strong> $x = \\mathbf{1}$</li>
                                <li><strong>Szélsőérték értéke:</strong> $\\mathbf{4}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adjon meg egy olyan zárt intervallumot, ahol a grafikonjával megadott alábbi függvény csökkenő! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 440 240" style="max-width: 100%; height: auto; color: var(--text-main); width: 420px;">
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="1">
                                <line x1="15" y1="20" x2="425" y2="20" />
                                <line x1="15" y1="35" x2="425" y2="35" />
                                <line x1="15" y1="50" x2="425" y2="50" />
                                <line x1="15" y1="65" x2="425" y2="65" />
                                <line x1="15" y1="80" x2="425" y2="80" />
                                <line x1="15" y1="95" x2="425" y2="95" />
                                <line x1="15" y1="110" x2="425" y2="110" />
                                <line x1="15" y1="125" x2="425" y2="125" />
                                <line x1="15" y1="155" x2="425" y2="155" />
                                <line x1="15" y1="170" x2="425" y2="170" />
                                <line x1="15" y1="185" x2="425" y2="185" />
                                <line x1="15" y1="200" x2="425" y2="200" />
                                <line x1="15" y1="215" x2="425" y2="215" />

                                <line x1="20" y1="10" x2="20" y2="225" />
                                <line x1="35" y1="10" x2="35" y2="225" />
                                <line x1="50" y1="10" x2="50" y2="225" />
                                <line x1="65" y1="10" x2="65" y2="225" />
                                <line x1="80" y1="10" x2="80" y2="225" />
                                <line x1="95" y1="10" x2="95" y2="225" />
                                <line x1="110" y1="10" x2="110" y2="225" />
                                <line x1="125" y1="10" x2="125" y2="225" />
                                <line x1="140" y1="10" x2="140" y2="225" />
                                <line x1="155" y1="10" x2="155" y2="225" />
                                <line x1="170" y1="10" x2="170" y2="225" />
                                <line x1="185" y1="10" x2="185" y2="225" />
                                <line x1="200" y1="10" x2="200" y2="225" />
                                <line x1="230" y1="10" x2="230" y2="225" />
                                <line x1="245" y1="10" x2="245" y2="225" />
                                <line x1="260" y1="10" x2="260" y2="225" />
                                <line x1="275" y1="10" x2="275" y2="225" />
                                <line x1="290" y1="10" x2="290" y2="225" />
                                <line x1="305" y1="10" x2="305" y2="225" />
                                <line x1="320" y1="10" x2="320" y2="225" />
                                <line x1="335" y1="10" x2="335" y2="225" />
                                <line x1="350" y1="10" x2="350" y2="225" />
                                <line x1="365" y1="10" x2="365" y2="225" />
                                <line x1="380" y1="10" x2="380" y2="225" />
                                <line x1="395" y1="10" x2="395" y2="225" />
                                <line x1="410" y1="10" x2="410" y2="225" />
                            </g>
                            <g stroke="currentColor" stroke-width="1.5" fill="none">
                                <line x1="12" y1="140" x2="428" y2="140" />
                                <polyline points="421,136 428,140 421,144" />
                                <line x1="215" y1="228" x2="215" y2="12" />
                                <polyline points="211,19 215,12 219,19" />
                                <line x1="20" y1="134" x2="20" y2="146" />
                                <line x1="230" y1="134" x2="230" y2="146" />
                                <line x1="410" y1="134" x2="410" y2="146" />
                                <line x1="209" y1="125" x2="221" y2="125" />
                            </g>
                            <text x="10" y="160" font-size="12" fill="currentColor">−13</text>
                            <text x="227" y="160" font-size="12" fill="currentColor">1</text>
                            <text x="403" y="160" font-size="12" fill="currentColor">13</text>
                            <text x="424" y="156" font-size="12" font-style="italic" fill="currentColor">x</text>
                            <text x="198" y="129" font-size="12" fill="currentColor">1</text>
                            <text x="200" y="20" font-size="12" font-style="italic" fill="currentColor">y</text>
                            <path d="M 20 35 C 50 110, 75 185, 95 185 C 125 185, 180 65, 215 65 C 230 65, 240 125, 245 185 L 410 65" stroke="currentColor" stroke-width="2.2" fill="none" />
                            <circle cx="20" cy="35" r="3.5" fill="currentColor" />
                            <circle cx="410" cy="65" r="3.5" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikonról leolvasható, hogy a függvény például a $[-13; \\; -8]$ és a $[0; \\; 2]$ zárt intervallumokon szigorúan csökkenő (bármely ezeken belüli zárt részintervallum is helyes), így például:</p>
                            <p>$$x \\in \\mathbf{[-13; \\; -8]} \\quad \\text{(vagy például } \\mathbf{[0; \\; 2]}\\text{)}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> A valós számok halmazának mely legbővebb részhalmazán értelmezhető az $\\frac{1}{|x| - 2}$ kifejezés? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A tört akkor értelmezhető, ha a nevezője nem nulla: $|x| - 2 \\ne 0 \\iff |x| \\ne 2 \\iff x \\ne \\pm 2$.</p>
                            <p>Az értelmezési tartomány: <strong>minden valós szám, kivéve $2$ és $-2$</strong> ($\\mathbb{R} \\setminus \\{-2; \\; 2\\}$).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az ábrán látható háromszögben hány $\\text{cm}$ hosszú az $56^\\circ$-os szöggel szemközti oldal? (Az eredményt egy tizedes jegy pontossággal adja meg!) Írja le a számítás menetét! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 280 155" style="max-width: 100%; height: auto; color: var(--text-main); width: 260px;">
                            <polygon points="20,135 250,135 165,20" stroke="currentColor" stroke-width="2" fill="none" />
                            <path d="M 55 135 A 35 35 0 0 0 46 112" stroke="currentColor" stroke-width="1.2" fill="none" />
                            <path d="M 232 111 A 30 30 0 0 0 220 135" stroke="currentColor" stroke-width="1.2" fill="none" />
                            <text x="54" y="128" font-size="12" fill="currentColor">41°</text>
                            <text x="196" y="128" font-size="12" fill="currentColor">56°</text>
                            <text x="215" y="72" font-size="13" fill="currentColor">4,8 cm</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje $x$ az $56^\\circ$-os szöggel szemközti oldal hosszát! A szinusztétel alapján:</p>
                            <p>$$\\frac{x}{4,8} = \\frac{\\sin 56^\\circ}{\\sin 41^\\circ} \\implies x = 4,8 \\cdot \\frac{\\sin 56^\\circ}{\\sin 41^\\circ} \\approx 6,065\\text{ cm} \\approx \\mathbf{6,1\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Adott az $f : \\mathbb{R}^- \\cup \\{0\\} \\to \\mathbb{R}$, $f(x) = \\sqrt{-x}$ függvény. Határozza meg az értelmezési tartománynak azt az elemét, amelyhez tartozó függvényérték $4$! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Oldjuk meg a $\\sqrt{-x} = 4$ egyenletet ($x \\le 0$):</p>
                            <p>$$\\sqrt{-x} = 4 \\implies -x = 16 \\implies x = \\mathbf{-16}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Máté a tanév során $13$ érdemjegyet kapott matematikából. Ezek időrendben: $4, \\; 4, \\; 3, \\; 4, \\; 4, \\; 2, \\; 5, \\; 4, \\; 3, \\; 1, \\; 3, \\; 3, \\; 2$. Adja meg a jegyek móduszát és mediánját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Rendezzük a $13$ érdemjegyet növekvő sorrendbe: $1; \\; 2; \\; 2; \\; 3; \\; 3; \\; 3; \\; 3; \\; 4; \\; 4; \\; 4; \\; 4; \\; 4; \\; 5$.</p>
                            <ul>
                                <li><strong>Módusz (leggyakoribb elem):</strong> $\\mathbf{4}$ (összesen $5$-ször fordul elő)</li>
                                <li><strong>Medián (a középső, $7$-edik elem):</strong> $\\mathbf{3}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Oldja meg a pozitív valós számok halmazán a $\\log_{16} x = -\\frac{1}{2}$ egyenletet! Jelölje a megadott számegyenesen az egyenlet megoldását! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 380 55" style="max-width: 100%; height: auto; color: var(--text-main); width: 360px;">
                            <g stroke="currentColor" stroke-width="1.4" fill="none">
                                <line x1="10" y1="22" x2="365" y2="22" />
                                <polyline points="358,18 365,22 358,26" />
                                <line x1="20" y1="16" x2="20" y2="28" />
                                <line x1="42" y1="16" x2="42" y2="28" />
                                <line x1="64" y1="12" x2="64" y2="32" />
                                <line x1="86" y1="16" x2="86" y2="28" />
                                <line x1="108" y1="16" x2="108" y2="28" />
                                <line x1="130" y1="16" x2="130" y2="28" />
                                <line x1="152" y1="12" x2="152" y2="32" />
                                <line x1="174" y1="16" x2="174" y2="28" />
                                <line x1="196" y1="16" x2="196" y2="28" />
                                <line x1="218" y1="16" x2="218" y2="28" />
                                <line x1="240" y1="12" x2="240" y2="32" />
                                <line x1="262" y1="16" x2="262" y2="28" />
                                <line x1="284" y1="16" x2="284" y2="28" />
                                <line x1="306" y1="16" x2="306" y2="28" />
                                <line x1="328" y1="12" x2="328" y2="32" />
                            </g>
                            <text x="60" y="46" font-size="12" fill="currentColor">0</text>
                            <text x="148" y="46" font-size="12" fill="currentColor">1</text>
                            <text x="236" y="46" font-size="12" fill="currentColor">2</text>
                            <text x="324" y="46" font-size="12" fill="currentColor">3</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logaritmus definíciója alapján ($x > 0$):</p>
                            <p>$$x = 16^{-\\frac{1}{2}} = \\frac{1}{\\sqrt{16}} = \\mathbf{\\frac{1}{4}} \\; (= 0,25)$$</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 380 65" style="max-width: 100%; height: auto; color: var(--text-main); width: 360px;">
                                    <g stroke="currentColor" stroke-width="1.4" fill="none">
                                        <line x1="10" y1="30" x2="365" y2="30" />
                                        <polyline points="358,26 365,30 358,34" />
                                        <line x1="20" y1="24" x2="20" y2="36" />
                                        <line x1="42" y1="24" x2="42" y2="36" />
                                        <line x1="64" y1="20" x2="64" y2="40" />
                                        <line x1="86" y1="24" x2="86" y2="36" />
                                        <line x1="108" y1="24" x2="108" y2="36" />
                                        <line x1="130" y1="24" x2="130" y2="36" />
                                        <line x1="152" y1="20" x2="152" y2="40" />
                                        <line x1="174" y1="24" x2="174" y2="36" />
                                        <line x1="196" y1="24" x2="196" y2="36" />
                                        <line x1="218" y1="24" x2="218" y2="36" />
                                        <line x1="240" y1="20" x2="240" y2="40" />
                                        <line x1="262" y1="24" x2="262" y2="36" />
                                        <line x1="284" y1="24" x2="284" y2="36" />
                                        <line x1="306" y1="24" x2="306" y2="36" />
                                        <line x1="328" y1="20" x2="328" y2="40" />
                                    </g>
                                    <circle cx="86" cy="30" r="4.5" fill="currentColor" />
                                    <text x="78" y="16" font-size="11" font-weight="bold" fill="currentColor">1/4</text>
                                    <text x="60" y="54" font-size="12" fill="currentColor">0</text>
                                    <text x="148" y="54" font-size="12" fill="currentColor">1</text>
                                    <text x="236" y="54" font-size="12" fill="currentColor">2</text>
                                    <text x="324" y="54" font-size="12" fill="currentColor">3</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> A $100$-nál kisebb és hattal osztható pozitív egész számok közül véletlenszerűen választunk egyet. Mekkora valószínűséggel lesz ez a szám $8$-cal osztható? Írja le a megoldás menetét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $100$-nál kisebb, $6$-tal osztható pozitív egész számok ($6 \\cdot 1, \\; 6 \\cdot 2, \\; \\dots, \\; 6 \\cdot 16$) száma $16$.</p>
                            <p>Egy szám pontosan akkor osztható $6$-tal és $8$-cal is, ha osztható a legkisebb közös többszörösükkel, vagyis $[6; 8] = 24$-gyel. Ilyen szám $4$ darab van ($24; \\; 48; \\; 72; \\; 96$).</p>
                            <p>A keresett valószínűség: $\\frac{4}{16} = \\mathbf{\\frac{1}{4}} \\; (= 0,25)$.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2006-okt-kozep-part1",
            year: 2006,
            season: "október",
            part: "I",
            title: "2006. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Sorolja fel a $H$ halmaz elemeit, ha $H = \\{\\text{kétjegyű négyzetszámok}\\}$! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kétjegyű négyzetszámok $4^2$-től $9^2$-ig terjednek:</p>
                            <p>$$H = \\mathbf{\\{16; \\; 25; \\; 36; \\; 49; \\; 64; \\; 81\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Adja meg az $5x - 3y = 2$ egyenletű egyenes és az $y$ tengely metszéspontjának koordinátáit! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $y$ tengely minden pontjának első koordinátája $x = 0$. Ezt behelyettesítve az egyenes egyenletébe:</p>
                            <p>$$5 \\cdot 0 - 3y = 2 \\implies -3y = 2 \\implies y = -\\frac{2}{3}$$</p>
                            <p>A metszéspont koordinátái: $\\mathbf{\\left(0; \\; -\\frac{2}{3}\\right)}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Októberben az iskolában hat osztály nevezett be a focibajnokságra egy-egy csapattal. Hány mérkőzést kell lejátszani, ha mindenki mindenkivel játszik, és szerveznek visszavágókat is? <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mind a $6$ csapat a többi $5$ csapat mindegyikével játszik hazai pályán és idegenben is (oda-vissza), így a mérkőzések száma:</p>
                            <p>$$6 \\cdot 5 = \\mathbf{30}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy márciusi napon öt alkalommal mérték meg a külső hőmérsékletet. A kapott adatok átlaga $1\\,^\\circ\\text{C}$, mediánja $0\\,^\\circ\\text{C}$. Adjon meg öt ilyen lehetséges hőmérséklet értéket! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az öt szám összege $5 \\cdot 1 = 5$, nagyság szerint rendezve pedig a középső ($3$-adik) elem $0$. Egy lehetséges adatsor ($^\\circ\\text{C}$-ban):</p>
                            <p>$$\\mathbf{-2; \\; -1; \\; 0; \\; 1; \\; 7}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Mekkora az egységsugarú kör $270^\\circ$-os középponti szögéhez tartozó ívének hossza? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $r = 1$ sugarú kör kerülete $2r\\pi = 2\\pi$, a $270^\\circ$-os középponti szög pedig a teljes kör $\\frac{270^\\circ}{360^\\circ} = \\frac{3}{4}$-e:</p>
                            <p>$$i = \\frac{3}{4} \\cdot 2\\pi = \\mathbf{\\frac{3\\pi}{2}} \\; (\\approx 4,712)$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Háromjegyű számokat írtunk fel a $0$; $5$ és $7$ számjegyekkel. Írja fel ezek közül azokat, amelyek öttel oszthatók, és különböző számjegyekből állnak! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $5$-tel oszthatóság miatt az utolsó számjegy $0$ vagy $5$ lehet, az első pedig nem lehet $0$. Így a keresett számok:</p>
                            <p>$$\\mathbf{570; \\; 750; \\; 705}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy négyzetes oszlop egy csúcsból kiinduló három élének hossza: $a$, $a$ és $b$. Fejezze ki ezekkel az adatokkal az ebből a csúcsból kiinduló testátló hosszát! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A téglatest (négyzetes oszlop) testátlójának négyzete az egy csúcsból induló három él négyzetének összegével egyenlő ($d^2 = a^2 + a^2 + b^2$), így a testátló hossza:</p>
                            <p>$$d = \\mathbf{\\sqrt{2a^2 + b^2}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy kétforintos érmét kétszer egymás után feldobunk, és feljegyezzük az eredményt. Háromféle esemény következhet be:<br>
                    $A$ esemény: két fejet dobunk.<br>
                    $B$ esemény: az egyik dobás fej, a másik írás.<br>
                    $C$ esemény: két írást dobunk.<br>
                    Mekkora a $B$ esemény bekövetkezésének valószínűsége? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A négy egyenlő valószínűségű elemi esemény: FF, FI, IF, II. Ezek közül a $B$ eseménynek kettő kedvez (FI és IF), így a keresett valószínűség:</p>
                            <p>$$P(B) = \\frac{2}{4} = \\mathbf{\\frac{1}{2}} \\; (= 0,5)$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy iskola teljes tanulói létszáma $518$ fő. Ők alkotják az $A$ halmazt. Az iskola $12.\\text{ c}$ osztályának $27$ tanulója alkotja a $B$ halmazt. Mennyi az $A \\cap B$ halmaz számossága? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a $12.\\text{ c}$ osztály minden tanulója az iskola tanulója ($B \\subset A$), ezért a két halmaz metszete maga a $B$ halmaz ($A \\cap B = B$). Így a számossága:</p>
                            <p>$$|A \\cap B| = \\mathbf{27}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy rombusz átlóinak hossza $12$ és $20$. Számítsa ki az átlóvektorok skalárszorzatát! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A rombusz átlói merőlegesek egymásra (hajlásszögük $\\varphi = 90^\\circ$, $\\cos 90^\\circ = 0$), két merőleges vektor skalárszorzata pedig nulla:</p>
                            <p>$$\\mathbf{e} \\cdot \\mathbf{f} = 12 \\cdot 20 \\cdot \\cos 90^\\circ = \\mathbf{0}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Döntse el, hogy az alábbi $B$ állítás igaz vagy hamis!<br>
                    $B$: Ha egy négyszög két szemközti szöge derékszög, akkor az téglalap.<br>
                    Írja le az állítás megfordítását ($C$). Igaz vagy hamis a $C$ állítás? <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>$B$ logikai értéke: HAMIS</strong> — Például egy olyan deltoidnak, amelynek a szimmetriatengelyen kívül eső két szemközti szöge derékszög, a másik két szöge lehet különböző (pl. $60^\\circ$ és $120^\\circ$), így nem téglalap.</li>
                                <li><strong>$C$ állítás (megfordítás):</strong> Ha egy négyszög téglalap, akkor két szemközti szöge derékszög.</li>
                                <li><strong>$C$ logikai értéke: IGAZ</strong> — A téglalap minden szöge derékszög, így bármely két szemközti szöge is az.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> A piacon az egyik zöldségespultnál hétféle gyümölcs kapható. Kati ezekből háromfélét vesz, mindegyikből $1\\text{-}1$ kilót. Hányféle összeállításban választhat Kati? (A választ egyetlen számmal adja meg!) <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $7$ gyümölcsből sorrend nélkül kell kiválasztani $3$-at (ismétlés nélküli kombináció):</p>
                            <p>$$\\binom{7}{3} = \\frac{7 \\cdot 6 \\cdot 5}{3 \\cdot 2 \\cdot 1} = \\mathbf{35}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2006-maj-kozep-part1",
            year: 2006,
            season: "május",
            part: "I",
            title: "2006. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy háromszög belső szögeinek aránya $2 : 5 : 11$. Hány fokos a legkisebb szög? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A háromszög belső szögeinek összege $180^\\circ$, a részek száma $2 + 5 + 11 = 18$, így egy rész $\\frac{180^\\circ}{18} = 10^\\circ$-nak felel meg. A legkisebb szög:</p>
                            <p>$$2 \\cdot 10^\\circ = \\mathbf{20^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy számtani sorozat első eleme $8$, differenciája $-\\frac{2}{3}$. Mekkora a sorozat negyedik eleme? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számtani sorozat $n$-edik tagjára vonatkozó képlet alapján ($a_4 = a_1 + 3d$):</p>
                            <p>$$a_4 = 8 + 3 \\cdot \\left(-\\frac{2}{3}\\right) = 8 - 2 = \\mathbf{6}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> A pozitív egészeket növekvő sorrendbe állítjuk. Melyik szám nagyobb: a hetedik $13$-mal osztható pozitív egész, vagy a tizenharmadik $7$-tel osztható pozitív egész? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hetedik $13$-mal osztható pozitív egész $7 \\cdot 13 = 91$, a tizenharmadik $7$-tel osztható pozitív egész pedig $13 \\cdot 7 = 91$.</p>
                            <p><strong>A két szám egyenlő</strong> ($91$).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Az alábbi adatok március első hetében mért napi hőmérsékleti maximumok (az adatokat $^\\circ\\text{C}$-ban mérték): <em>(2 pont)</em></p>
                    <table style="border-collapse: collapse; margin: 0.75rem 0; text-align: center;">
                        <thead>
                            <tr>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">hétfő</th>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">kedd</th>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">szerda</th>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">csütörtök</th>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">péntek</th>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">szombat</th>
                                <th style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">vasárnap</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">$5,2$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">$1,6$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">$3,1$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">$-0,6$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">$-1,1$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">$1,6$</td>
                                <td style="border: 1px solid currentColor; padding: 0.35rem 0.6rem;">$0$</td>
                            </tr>
                        </tbody>
                    </table>
                    <p>Mennyi volt ezen a héten a hőmérsékleti maximumok átlaga?</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hét adat számtani közepe:</p>
                            <p>$$\\frac{5,2 + 1,6 + 3,1 - 0,6 - 1,1 + 1,6 + 0}{7} = \\frac{9,8}{7} = \\mathbf{1,4\\,^\\circ\\text{C}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Az $a$ és $b$ valós számokról tudjuk, hogy $\\frac{a^2 - b^2}{a - b} = 20$. Mekkora $a + b$ értéke? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a tört értelmezett, $a - b \\ne 0$. A számlálót szorzattá alakítva és egyszerűsítve ($a - b$)-vel:</p>
                            <p>$$\\frac{(a + b)(a - b)}{a - b} = a + b = \\mathbf{20}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy téglatest alakú akvárium belső méretei (egy csúcsból kiinduló éleinek hossza): $42\\text{ cm}$, $25\\text{ cm}$ és $3\\text{ dm}$. Megtelik-e az akvárium, ha beletöltünk $20\\text{ liter}$ vizet? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Váltsuk át a méreteket deciméterbe ($4,2\\text{ dm}$, $2,5\\text{ dm}$ és $3\\text{ dm}$), így az akvárium térfogata:</p>
                            <p>$$V = 4,2 \\cdot 2,5 \\cdot 3 = 31,5\\text{ dm}^3 = 31,5\\text{ liter}$$</p>
                            <p>Mivel $31,5\\text{ liter} > 20\\text{ liter}$, <strong>az akvárium nem telik meg</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Válassza ki azokat az egyenlőségeket, amelyek nem igazak minden valós számra: <em>(2 pont)</em></p>
                    <ol type="a">
                        <li>$\\sqrt{(x - 2)^4} = (x - 2)^2$</li>
                        <li>$\\sqrt{(x - 2)^2} = x - 2$</li>
                        <li>$\\sqrt{(x - 2)^2} = 2 - x$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A négyzetgyök definíciója miatt $\\sqrt{A^2} = |A|$:</p>
                            <ul>
                                <li>Az <strong>a)</strong> egyenlőség minden valós $x$-re teljesül, hiszen $(x - 2)^2 \\ge 0$.</li>
                                <li>A <strong>b)</strong> egyenlőség $\\sqrt{(x - 2)^2} = |x - 2| = x - 2$ csak $x \\ge 2$ esetén igaz (pl. $x = 0$-ra $2 \\ne -2$).</li>
                                <li>A <strong>c)</strong> egyenlőség $\\sqrt{(x - 2)^2} = |x - 2| = 2 - x$ csak $x \\le 2$ esetén igaz (pl. $x = 4$-re $2 \\ne -2$).</li>
                            </ul>
                            <p>Nem minden valós számra igaz: <strong>b) és c)</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Péter lekötött egy bankban $150\\,000\\text{ forintot}$ egy évre, évi $4\\%$-os kamatra. Mennyi pénzt vehet fel egy év elteltével, ha év közben nem változtatott a lekötésen? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $4\\%$-os kamat $150\\,000 \\cdot 0,04 = 6\\,000\\text{ Ft}$, így egy év elteltével felvehető összeg:</p>
                            <p>$$150\\,000 \\cdot 1,04 = \\mathbf{156\\,000\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy négytagú társaság e-mail kapcsolatban van egymással. Bármelyikük egy-egy társának legfeljebb egy levelet ír hetente. Válassza ki a felsorolt lehetőségek közül, hogy maximum hány levelet írhatott összesen egymásnak a társaság $4$ tagja $1$ hét alatt! Válaszát indokolja! <em>(3 pont)</em></p>
                    <ol type="a">
                        <li>$4 \\cdot 4 = 16$</li>
                        <li>$4 \\cdot 3 = 12$</li>
                        <li>$\\frac{4 \\cdot 3}{2} = 6$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A társaság mind a $4$ tagja a többi $3$ társának írhat egy-egy levelet (önmagának nem), így a levelek maximális száma $4 \\cdot 3 = 12$.</p>
                            <p>A helyes válasz: <strong>b)</strong> ($\mathbf{12}$).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Írja fel annak az egyenesnek az egyenletét, amely átmegy a $P_0(3; \\; -5)$ ponton és párhuzamos a $4x + 5y = 0$ egyenletű egyenessel! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a keresett egyenes párhuzamos a $4x + 5y = 0$ egyenessel, egy normálvektora megegyezik annak normálvektorával: $\\mathbf{n}(4; \\; 5)$. A $P_0(3; \\; -5)$ pont koordinátáit behelyettesítve:</p>
                            <p>$$4x + 5y = 4 \\cdot 3 + 5 \\cdot (-5) = 12 - 25 = -13$$</p>
                            <p>Az egyenes egyenlete: $\\mathbf{4x + 5y = -13}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy $10$ tagú csoportban mindenki beszéli az angol és a német nyelv valamelyikét. Hatan beszélnek közülük németül, nyolcan angolul. Hányan beszélik mindkét nyelvet? Válaszát indokolja számítással, vagy szemléltesse Venn-diagrammal! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logikai szitaformula alapján $|A \\cup N| = |A| + |N| - |A \\cap N|$, ahonnan:</p>
                            <p>$$|A \\cap N| = 8 + 6 - 10 = 4$$</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 260 130" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                                    <rect x="8" y="8" width="244" height="114" rx="8" stroke="currentColor" stroke-width="1.4" fill="none" />
                                    <circle cx="102" cy="68" r="42" stroke="currentColor" stroke-width="1.6" fill="none" />
                                    <circle cx="158" cy="68" r="42" stroke="currentColor" stroke-width="1.6" fill="none" />
                                    <text x="64" y="26" font-size="11" fill="currentColor">Német (6)</text>
                                    <text x="150" y="26" font-size="11" fill="currentColor">Angol (8)</text>
                                    <text x="82" y="72" font-size="13" fill="currentColor">2</text>
                                    <text x="126" y="72" font-size="13" font-weight="bold" fill="currentColor">4</text>
                                    <text x="172" y="72" font-size="13" fill="currentColor">4</text>
                                </svg>
                            </div>
                            <p>Mindkét nyelvet $\\mathbf{4}$ fő beszéli.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Az $f$ függvényt a $[-2; \\; 6]$ intervallumon a grafikonjával értelmeztük. Mekkora $f$ legkisebb, illetve legnagyobb értéke? Milyen $x$ értékekhez tartoznak ezek a szélsőértékek? <em>(4 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 260 255" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="1">
                                <line x1="15" y1="15" x2="245" y2="15" />
                                <line x1="15" y1="35" x2="245" y2="35" />
                                <line x1="15" y1="55" x2="245" y2="55" />
                                <line x1="15" y1="75" x2="245" y2="75" />
                                <line x1="15" y1="95" x2="245" y2="95" />
                                <line x1="15" y1="115" x2="245" y2="115" />
                                <line x1="15" y1="135" x2="245" y2="135" />
                                <line x1="15" y1="155" x2="245" y2="155" />
                                <line x1="15" y1="195" x2="245" y2="195" />
                                <line x1="15" y1="215" x2="245" y2="215" />
                                <line x1="15" y1="235" x2="245" y2="235" />

                                <line x1="25" y1="10" x2="25" y2="245" />
                                <line x1="45" y1="10" x2="45" y2="245" />
                                <line x1="65" y1="10" x2="65" y2="245" />
                                <line x1="105" y1="10" x2="105" y2="245" />
                                <line x1="125" y1="10" x2="125" y2="245" />
                                <line x1="145" y1="10" x2="145" y2="245" />
                                <line x1="165" y1="10" x2="165" y2="245" />
                                <line x1="185" y1="10" x2="185" y2="245" />
                                <line x1="205" y1="10" x2="205" y2="245" />
                                <line x1="225" y1="10" x2="225" y2="245" />
                            </g>
                            <g stroke="currentColor" stroke-width="1.5" fill="none">
                                <line x1="12" y1="175" x2="248" y2="175" />
                                <polyline points="241,171 248,175 241,179" />
                                <line x1="85" y1="248" x2="85" y2="12" />
                                <polyline points="81,19 85,12 89,19" />
                                <line x1="105" y1="170" x2="105" y2="180" />
                                <line x1="80" y1="155" x2="90" y2="155" />
                            </g>
                            <text x="102" y="192" font-size="11" fill="currentColor">1</text>
                            <text x="240" y="190" font-size="11" font-style="italic" fill="currentColor">x</text>
                            <text x="72" y="159" font-size="11" fill="currentColor">1</text>
                            <text x="72" y="20" font-size="11" font-style="italic" fill="currentColor">y</text>
                            <path d="M 45 75 C 50 115, 53 125, 58 125 C 63 125, 68 115, 73 115 C 78 115, 82 125, 85 135 C 90 165, 95 162, 100 165 C 108 170, 118 235, 125 235 C 133 235, 145 175, 155 175 C 162 175, 168 188, 173 188 C 185 188, 185 55, 205 35" stroke="currentColor" stroke-width="2" fill="none" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikon legmélyebb és legmagasabb pontjának koordinátáit leolvasva:</p>
                            <ul>
                                <li>$f$ legkisebb értéke: $\\mathbf{-3}$, ez az $x = \\mathbf{2}$ értékhez tartozik.</li>
                                <li>$f$ legnagyobb értéke: $\\mathbf{7}$, ez az $x = \\mathbf{6}$ értékhez tartozik.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2005-okt-kozep-part1",
            year: 2005,
            season: "október",
            part: "I",
            title: "2005. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egyszerűsítse a következő törtet! ($x$ valós szám, $x \\ne 0$) <em>(2 pont)</em></p>
                    <p>$$\\frac{x^2 - 3x}{x}$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számlálóból kiemeljük az $x$-et, majd egyszerűsítünk vele ($x \\ne 0$):</p>
                            <p>$$\\frac{x(x - 3)}{x} = \\mathbf{x - 3}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Peti felírt egy hárommal osztható hétjegyű telefonszámot egy cédulára, de az utolsó jegy elmosódott. A barátja úgy emlékszik, hogy az utolsó jegy nulla volt. A kiolvasható szám: $314726$. Igaza lehetett-e Peti barátjának? Válaszát indokolja! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha az utolsó számjegy $0$ volt, akkor a teljes hétjegyű szám a $3\\,147\\,260$. Ennek számjegyeinek összege:</p>
                            <p>$$3 + 1 + 4 + 7 + 2 + 6 + 0 = 23$$</p>
                            <p>Mivel a $23$ nem osztható $3$-mal, a szám sem osztható $3$-mal. Így <strong>nem lehetett igaza</strong> Peti barátjának.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy derékszögű háromszög átfogója $4,7\\text{ cm}$ hosszú, az egyik hegyesszöge $52,5^\\circ$. Hány $\\text{cm}$ hosszú a szög melletti befogó? Készítsen vázlatot az adatok feltüntetésével! Válaszát számítással indokolja, és egy tizedes jegyre kerekítve adja meg! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 260 150" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                                    <polygon points="35,120 205,120 205,25" stroke="currentColor" stroke-width="2" fill="none" />
                                    <polyline points="191,120 191,106 205,106" stroke="currentColor" stroke-width="1.2" fill="none" />
                                    <circle cx="198" cy="113" r="1.5" fill="currentColor" />
                                    <path d="M 70 120 A 35 35 0 0 0 65 103" stroke="currentColor" stroke-width="1.2" fill="none" />
                                    <text x="72" y="114" font-size="11" fill="currentColor">52,5°</text>
                                    <text x="95" y="64" font-size="12" fill="currentColor">4,7 cm</text>
                                    <text x="118" y="137" font-size="13" font-style="italic" fill="currentColor">x</text>
                                </svg>
                            </div>
                            <p>Jelölje $x$ az $52,5^\\circ$-os szög melletti befogó hosszát! A koszinusz definíciója alapján:</p>
                            <p>$$\\cos 52,5^\\circ = \\frac{x}{4,7} \\implies x = 4,7 \\cdot \\cos 52,5^\\circ \\approx 2,861\\text{ cm} \\approx \\mathbf{2,9\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> A $d$ és az $e$ tetszőleges valós számot jelöl. Adja meg annak az egyenlőségnek a betűjelét, amelyik biztosan igaz (azonosság)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>$d^2 + e^2 = (d + e)^2$</li>
                        <li>$d^2 + 2de + e^2 = (d + e)^2$</li>
                        <li>$d^2 + de + e^2 = (d + e)^2$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kéttagú összeg négyzetére vonatkozó nevezetes azonosság szerint $(d + e)^2 = d^2 + 2de + e^2$, így a biztosan igaz egyenlőség betűjele: <strong>B</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Írja fel a $(-2; \\; 7)$ ponton átmenő $\\underline{n}(5; \\; 8)$ normálvektorú egyenes egyenletét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $\\underline{n}(A; \\; B)$ normálvektorú, $P(x_0; \\; y_0)$ ponton átmenő egyenes egyenlete $Ax + By = Ax_0 + By_0$:</p>
                            <p>$$5x + 8y = 5 \\cdot (-2) + 8 \\cdot 7 = -10 + 56 = 46$$</p>
                            <p>Az egyenes egyenlete: $\\mathbf{5x + 8y = 46}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Írja fel az $\\left(\\frac{x}{y}\\right)^{-2}$ kifejezést (ahol $x \\ne 0$ és $y \\ne 0$) úgy, hogy ne szerepeljen benne negatív kitevő! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A negatív kitevőjű hatvány definíciója alapján ($a^{-n} = \\left(\\frac{1}{a}\\right)^n$):</p>
                            <p>$$\\left(\\frac{x}{y}\\right)^{-2} = \\mathbf{\\left(\\frac{y}{x}\\right)^2} \\; \\left(= \\mathbf{\\frac{y^2}{x^2}}\\right)$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adottak az $\\underline{a} = (6; \\; 4)$ és az $\\underline{a} - \\underline{b} = (11; \\; 5)$ vektorok. Adja meg a $\\underline{b}$ vektort a koordinátáival! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két vektor különbségéből kifejezzük $\\underline{b}$-t: $\\underline{b} = \\underline{a} - (\\underline{a} - \\underline{b})$, azaz koordinátánként:</p>
                            <p>$$6 - b_1 = 11 \\implies b_1 = -5 \\qquad \\text{és} \\qquad 4 - b_2 = 5 \\implies b_2 = -1$$</p>
                            <p>A keresett vektor: $\\mathbf{\\underline{b}(-5; \\; -1)}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Mely valós számokra teljesül a következő egyenlőtlenség: $\\frac{-3}{\\sqrt{10 - x}} < 0$? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A tört számlálója negatív ($-3 < 0$), nevezője pedig az értelmezési tartományon mindig pozitív négyzetgyök, így a tört pontosan ott negatív, ahol értelmezve van:</p>
                            <p>$$10 - x > 0 \\implies \\mathbf{x < 10}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy sakkverseny döntőjébe $5$ versenyző jutott be. Közülük $1$ versenyző mindegyik társát ismeri, a többiek pedig egyenként $2\\text{-}2$ személyt ismernek a döntő résztvevői közül. Szemléltesse rajzzal (gráf alkalmazásával) az ismeretségeket, ha az ismeretségek kölcsönösek! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $5$ csúcsú gráfban egy csúcs fokszáma $4$ (mindenki mással össze van kötve), a másik négy csúcs mindegyikének fokszáma pedig $2$ (a központi csúcson kívül egymással páronként vannak összekötve):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 240 160" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                                    <g stroke="currentColor" stroke-width="1.6">
                                        <line x1="120" y1="80" x2="50" y2="35" />
                                        <line x1="120" y1="80" x2="190" y2="35" />
                                        <line x1="120" y1="80" x2="50" y2="125" />
                                        <line x1="120" y1="80" x2="190" y2="125" />
                                        <line x1="50" y1="35" x2="50" y2="125" />
                                        <line x1="190" y1="35" x2="190" y2="125" />
                                    </g>
                                    <circle cx="120" cy="80" r="4.5" fill="currentColor" />
                                    <circle cx="50" cy="35" r="4.5" fill="currentColor" />
                                    <circle cx="190" cy="35" r="4.5" fill="currentColor" />
                                    <circle cx="50" cy="125" r="4.5" fill="currentColor" />
                                    <circle cx="190" cy="125" r="4.5" fill="currentColor" />
                                    <text x="115" y="66" font-size="12" font-weight="bold" fill="currentColor">A</text>
                                    <text x="34" y="34" font-size="12" fill="currentColor">B</text>
                                    <text x="198" y="34" font-size="12" fill="currentColor">C</text>
                                    <text x="34" y="132" font-size="12" fill="currentColor">D</text>
                                    <text x="198" y="132" font-size="12" fill="currentColor">E</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Döntse el, hogy a következő állítások közül melyik igaz, melyik hamis! <em>(3 pont)</em></p>
                    <ol type="A">
                        <li>A szabályos ötszög középpontosan szimmetrikus.</li>
                        <li>Van olyan háromszög, amelynek a súlypontja és a magasságpontja egybeesik.</li>
                        <li>Minden paralelogramma tengelyesen szimmetrikus.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: hamis</strong> — Páratlan oldalszámú szabályos sokszög nem középpontosan szimmetrikus.</li>
                                <li><strong>B: igaz</strong> — A szabályos háromszögben a nevezetes pontok (így a súlypont és a magasságpont is) egybeesnek.</li>
                                <li><strong>C: hamis</strong> — Az általános paralelogrammának nincs szimmetriatengelye.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy iskolának mind az öt érettségiző osztálya $1\\text{-}1$ táncot mutat be a szalagavató bálon. Az A osztály palotást táncol, ezzel indul a műsor. A többi tánc sorrendjét sorsolással döntik el. Hányféle sorrend alakulhat ki? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az első helyre az A osztály tánca rögzített, a fennmaradó $4$ osztály táncainak sorrendje pedig $4$ elem ismétlés nélküli permutációinak száma:</p>
                            <p>$$4! = 4 \\cdot 3 \\cdot 2 \\cdot 1 = \\mathbf{24}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Az $[-1; \\; 6]$-on értelmezett $f(x)$ függvény hozzárendelési szabályát a grafikonjával adtuk meg. <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 280 195" style="max-width: 100%; height: auto; color: var(--text-main); width: 270px;">
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="1">
                                <line x1="15" y1="20" x2="265" y2="20" />
                                <line x1="15" y1="45" x2="265" y2="45" />
                                <line x1="15" y1="70" x2="265" y2="70" />
                                <line x1="15" y1="95" x2="265" y2="95" />
                                <line x1="15" y1="120" x2="265" y2="120" />
                                <line x1="15" y1="170" x2="265" y2="170" />

                                <line x1="20" y1="10" x2="20" y2="185" />
                                <line x1="45" y1="10" x2="45" y2="185" />
                                <line x1="95" y1="10" x2="95" y2="185" />
                                <line x1="120" y1="10" x2="120" y2="185" />
                                <line x1="145" y1="10" x2="145" y2="185" />
                                <line x1="170" y1="10" x2="170" y2="185" />
                                <line x1="195" y1="10" x2="195" y2="185" />
                                <line x1="220" y1="10" x2="220" y2="185" />
                                <line x1="245" y1="10" x2="245" y2="185" />
                            </g>
                            <g stroke="currentColor" stroke-width="1.5" fill="none">
                                <line x1="12" y1="145" x2="268" y2="145" />
                                <polyline points="261,141 268,145 261,149" />
                                <line x1="70" y1="188" x2="70" y2="12" />
                                <polyline points="66,19 70,12 74,19" />
                            </g>
                            <text x="61" y="159" font-size="11" fill="currentColor">0</text>
                            <text x="92" y="160" font-size="11" fill="currentColor">1</text>
                            <text x="260" y="160" font-size="11" fill="currentColor">x</text>
                            <text x="58" y="124" font-size="11" fill="currentColor">1</text>
                            <text x="58" y="20" font-size="11" fill="currentColor">y</text>
                            <text x="150" y="92" font-size="12" fill="currentColor">f</text>
                            <path d="M 45 162 C 47 170, 50 173, 55 170 C 60 166, 66 160, 70 160 C 75 160, 81 176, 87 176 C 95 176, 112 155, 120 145 C 127 136, 134 123, 139 123 C 143 123, 146 135, 149 135 C 154 135, 158 70, 165 70 C 172 70, 184 113, 190 113 C 194 113, 196 105, 199 105 C 204 105, 214 130, 220 145" stroke="currentColor" stroke-width="2" fill="none" />
                        </svg>
                    </div>
                    <ol type="a">
                        <li>Határozza meg az $f(x) \\ge 0$ egyenlőtlenség megoldását!</li>
                        <li>Adja meg $f(x)$ legnagyobb értékét!</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ol type="a">
                                <li>A függvény grafikonja az $x$-tengelyen vagy fölötte van a $\\mathbf{2 \\le x \\le 6}$ ($x \\in \\mathbf{[2; \\; 6]}$) intervallumon.</li>
                                <li>Az $f(x)$ függvény legnagyobb értéke (a grafikon legmagasabb pontjának ordinátája): $\\mathbf{3}$ (amelyet $x = 3,8$ körül vesz fel).</li>
                            </ol>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2005-maj-kozep-part1",
            year: 2005,
            season: "május",
            part: "I",
            title: "2005. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adott két pont: $A\\left(-4; \\; \\frac{1}{2}\\right)$ és $B\\left(1; \\; \\frac{3}{2}\\right)$. Írja fel az $AB$ szakasz felezőpontjának koordinátáit! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A felezőpont koordinátái a végpontok megfelelő koordinátáinak számtani közepei:</p>
                            <p>$$F\\left(\\frac{-4 + 1}{2}; \\; \\frac{\\frac{1}{2} + \\frac{3}{2}}{2}\\right) = \\mathbf{F\\left(-\\frac{3}{2}; \\; 1\\right)}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Az ábrán egy $[-2; \\; 2]$ intervallumon értelmezett függvény grafikonja látható. Válassza ki a felsoroltakból a függvény hozzárendelési szabályát! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 210 245" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="15" y1="25" x2="195" y2="25" />
                                <line x1="15" y1="53" x2="195" y2="53" />
                                <line x1="15" y1="81" x2="195" y2="81" />
                                <line x1="15" y1="109" x2="195" y2="109" />
                                <line x1="15" y1="137" x2="195" y2="137" />
                                <line x1="15" y1="165" x2="195" y2="165" />
                                <line x1="15" y1="221" x2="195" y2="221" />

                                <line x1="21" y1="15" x2="21" y2="235" />
                                <line x1="49" y1="15" x2="49" y2="235" />
                                <line x1="77" y1="15" x2="77" y2="235" />
                                <line x1="133" y1="15" x2="133" y2="235" />
                                <line x1="161" y1="15" x2="161" y2="235" />
                                <line x1="189" y1="15" x2="189" y2="235" />
                            </g>
                            <g stroke="currentColor" stroke-width="1.5" fill="none">
                                <line x1="12" y1="193" x2="198" y2="193" />
                                <polyline points="191,189 198,193 191,197" />
                                <line x1="105" y1="238" x2="105" y2="12" />
                                <polyline points="101,19 105,12 109,19" />
                                <line x1="49" y1="189" x2="49" y2="197" />
                                <line x1="77" y1="189" x2="77" y2="197" />
                                <line x1="133" y1="189" x2="133" y2="197" />
                                <line x1="161" y1="189" x2="161" y2="197" />
                                <line x1="101" y1="165" x2="109" y2="165" />
                                <line x1="101" y1="137" x2="109" y2="137" />
                                <line x1="101" y1="109" x2="109" y2="109" />
                                <line x1="101" y1="81" x2="109" y2="81" />
                                <line x1="101" y1="53" x2="109" y2="53" />
                                <line x1="101" y1="25" x2="109" y2="25" />
                                <line x1="101" y1="221" x2="109" y2="221" />
                            </g>
                            <text x="41" y="210" font-size="11" fill="currentColor">-2</text>
                            <text x="69" y="210" font-size="11" fill="currentColor">-1</text>
                            <text x="130" y="210" font-size="11" fill="currentColor">1</text>
                            <text x="158" y="210" font-size="11" fill="currentColor">2</text>
                            <text x="188" y="185" font-size="12" font-style="italic" fill="currentColor">x</text>
                            <text x="90" y="169" font-size="11" fill="currentColor">1</text>
                            <text x="90" y="141" font-size="11" fill="currentColor">2</text>
                            <text x="90" y="113" font-size="11" fill="currentColor">3</text>
                            <text x="90" y="85" font-size="11" fill="currentColor">4</text>
                            <text x="90" y="57" font-size="11" fill="currentColor">5</text>
                            <text x="90" y="29" font-size="11" fill="currentColor">6</text>
                            <text x="112" y="20" font-size="12" font-style="italic" fill="currentColor">y</text>
                            <path d="M 49 25 Q 105 249 161 25" stroke="currentColor" stroke-width="2.4" fill="none" />
                        </svg>
                    </div>
                    <ol type="A">
                        <li>$x \\mapsto x^2 - 2$</li>
                        <li>$x \\mapsto x^2 + 2$</li>
                        <li>$x \\mapsto (x + 2)^2$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A parabola tengelypontja a $(0; \\; 2)$ pontban van (vagyis az $x \\mapsto x^2$ függvény grafikonját $2$ egységgel toltuk el felfelé az $y$ tengely mentén).</p>
                            <p>A helyes válasz betűjele: <strong>B</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Határozza meg a $2.$ feladatban megadott, $[-2; \\; 2]$ intervallumon értelmezett függvény értékkészletét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikonról leolvasható, hogy a függvény legkisebb értéke $y = 2$ (az $x = 0$ helyen), legnagyobb értéke pedig $y = 6$ (az $x = -2$ és $x = 2$ helyeken), és a kettő között minden értéket felvesz.</p>
                            <p>Az értékkészlet: $\\mathbf{[2; \\; 6]}$ (vagy $\\mathbf{2 \\le y \\le 6}$).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Döntse el, hogy a következő állítások közül melyik igaz és melyik hamis! <em>(3 pont)</em></p>
                    <ol type="A">
                        <li>A háromszög köré írható kör középpontja mindig valamelyik súlyvonalra esik.</li>
                        <li>Egy négyszögnek lehet $180^\\circ$-nál nagyobb belső szöge is.</li>
                        <li>Minden trapéz paralelogramma.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: hamis</strong> — Általános háromszögben a körülírt kör középpontja (az oldalfelező merőlegesek metszéspontja) nem esik egyik súlyvonalra sem (csak egyenlő szárú vagy szabályos háromszög esetén).</li>
                                <li><strong>B: igaz</strong> — Egy konkáv négyszögnek van $180^\\circ$-nál nagyobb belső szöge (a belső szögek összege $360^\\circ$).</li>
                                <li><strong>C: hamis</strong> — A trapéznak csak egy párhuzamos oldalpárja van, a paralelogrammának pedig két párhuzamos oldalpárja kell legyen.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy kör sugarának hossza $4$, középpontja a $(-3; \\; 5)$ pont. Írja fel a kör egyenletét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $K(u; \\; v)$ középpontú, $r$ sugarú kör egyenlete $(x - u)^2 + (y - v)^2 = r^2$:</p>
                            <p>$$\\mathbf{(x + 3)^2 + (y - 5)^2 = 16} \\quad \\text{(vagy } \\mathbf{x^2 + y^2 + 6x - 10y + 18 = 0}\\text{)}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy rendezvényen $150$ tombolajegyet adtak el. Ági $21$-et vásárolt. Mekkora annak a valószínűsége, hogy Ági nyer, ha egy nyereményt sorsolnak ki? (A jegyek nyerési esélye egyenlő.) <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A klasszikus valószínűségi modell szerint az összes eset száma $150$, a kedvező esetek száma $21$, így a nyerés valószínűsége:</p>
                            <p>$$P = \\frac{21}{150} = \\mathbf{\\frac{7}{50}} \\; (= \\mathbf{0,14} = \\mathbf{14\\%})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy derékszögű háromszög egyik befogójának hossza $3\\text{ cm}$, a vele szemközti szög $18,5^\\circ$. Mekkora a másik befogó? Készítsen vázlatot, és válaszát számítással indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 280 125" style="max-width: 100%; height: auto; color: var(--text-main); width: 260px;">
                                    <polygon points="30,100 225,100 225,35" stroke="currentColor" stroke-width="2" fill="none" />
                                    <polyline points="212,100 212,87 225,87" stroke="currentColor" stroke-width="1.2" fill="none" />
                                    <circle cx="218.5" cy="93.5" r="1.5" fill="currentColor" />
                                    <path d="M 75 100 A 45 45 0 0 0 73 86" stroke="currentColor" stroke-width="1.2" fill="none" />
                                    <text x="79" y="95" font-size="11" fill="currentColor">18,5°</text>
                                    <text x="233" y="72" font-size="12" fill="currentColor">3 cm</text>
                                    <text x="125" y="117" font-size="13" font-style="italic" fill="currentColor">x</text>
                                </svg>
                            </div>
                            <p>Jelölje $x$ a másik befogó hosszát! A tangens definíciója alapján:</p>
                            <p>$$\\operatorname{tg} 18,5^\\circ = \\frac{3}{x} \\implies x = \\frac{3}{\\operatorname{tg} 18,5^\\circ} \\approx 8,966\\text{ cm} \\approx \\mathbf{9\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy mértani sorozat első tagja $8$, hányadosa $\\frac{1}{2}$. Számítsa ki a sorozat ötödik tagját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat $n$-edik tagjára vonatkozó képlet alapján ($a_5 = a_1 \\cdot q^4$):</p>
                            <p>$$a_5 = 8 \\cdot \\left(\\frac{1}{2}\\right)^4 = 8 \\cdot \\frac{1}{16} = \\mathbf{\\frac{1}{2}} \\; (= 0,5)$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy gráfban $4$ csúcs van. Az egyes csúcsokból $3; \\; 2; \\; 2; \\; 1$ él indul. Hány éle van a gráfnak? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A csúcsok fokszámainak összege az élek számának kétszerese:</p>
                            <p>$$e = \\frac{3 + 2 + 2 + 1}{2} = \\frac{8}{2} = \\mathbf{4}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Ábrázolja az $f(x) = \\frac{1}{2}x - 4$ függvényt a $[-2; \\; 10]$ intervallumon! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 320 215" style="max-width: 100%; height: auto; color: var(--text-main); width: 310px;">
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="15" y1="25" x2="305" y2="25" />
                                <line x1="15" y1="43" x2="305" y2="43" />
                                <line x1="15" y1="61" x2="305" y2="61" />
                                <line x1="15" y1="97" x2="305" y2="97" />
                                <line x1="15" y1="115" x2="305" y2="115" />
                                <line x1="15" y1="133" x2="305" y2="133" />
                                <line x1="15" y1="151" x2="305" y2="151" />
                                <line x1="15" y1="169" x2="305" y2="169" />
                                <line x1="15" y1="187" x2="305" y2="187" />

                                <line x1="25" y1="15" x2="25" y2="200" />
                                <line x1="43" y1="15" x2="43" y2="200" />
                                <line x1="61" y1="15" x2="61" y2="200" />
                                <line x1="79" y1="15" x2="79" y2="200" />
                                <line x1="115" y1="15" x2="115" y2="200" />
                                <line x1="133" y1="15" x2="133" y2="200" />
                                <line x1="151" y1="15" x2="151" y2="200" />
                                <line x1="169" y1="15" x2="169" y2="200" />
                                <line x1="187" y1="15" x2="187" y2="200" />
                                <line x1="205" y1="15" x2="205" y2="200" />
                                <line x1="223" y1="15" x2="223" y2="200" />
                                <line x1="241" y1="15" x2="241" y2="200" />
                                <line x1="259" y1="15" x2="259" y2="200" />
                                <line x1="277" y1="15" x2="277" y2="200" />
                                <line x1="295" y1="15" x2="295" y2="200" />
                            </g>
                            <g stroke="currentColor" stroke-width="1.5" fill="none">
                                <line x1="12" y1="79" x2="308" y2="79" />
                                <polyline points="301,75 308,79 301,83" />
                                <line x1="97" y1="203" x2="97" y2="12" />
                                <polyline points="93,19 97,12 101,19" />
                                <line x1="115" y1="75" x2="115" y2="83" />
                                <line x1="93" y1="61" x2="101" y2="61" />
                            </g>
                            <text x="112" y="96" font-size="11" fill="currentColor">1</text>
                            <text x="298" y="72" font-size="12" font-style="italic" fill="currentColor">x</text>
                            <text x="84" y="65" font-size="11" fill="currentColor">1</text>
                            <text x="103" y="20" font-size="12" font-style="italic" fill="currentColor">y</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A lineáris függvény grafikonja egy szakasz, amelynek végpontjai $f(-2) = \\frac{1}{2} \\cdot (-2) - 4 = -5$ és $f(10) = \\frac{1}{2} \\cdot 10 - 4 = 1$, tengelymetszetei pedig $(0; \\; -4)$ és $(8; \\; 0)$:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 320 215" style="max-width: 100%; height: auto; color: var(--text-main); width: 310px;">
                                    <g stroke="currentColor" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="3,3">
                                        <line x1="15" y1="25" x2="305" y2="25" />
                                        <line x1="15" y1="43" x2="305" y2="43" />
                                        <line x1="15" y1="61" x2="305" y2="61" />
                                        <line x1="15" y1="97" x2="305" y2="97" />
                                        <line x1="15" y1="115" x2="305" y2="115" />
                                        <line x1="15" y1="133" x2="305" y2="133" />
                                        <line x1="15" y1="151" x2="305" y2="151" />
                                        <line x1="15" y1="169" x2="305" y2="169" />
                                        <line x1="15" y1="187" x2="305" y2="187" />

                                        <line x1="25" y1="15" x2="25" y2="200" />
                                        <line x1="43" y1="15" x2="43" y2="200" />
                                        <line x1="61" y1="15" x2="61" y2="200" />
                                        <line x1="79" y1="15" x2="79" y2="200" />
                                        <line x1="115" y1="15" x2="115" y2="200" />
                                        <line x1="133" y1="15" x2="133" y2="200" />
                                        <line x1="151" y1="15" x2="151" y2="200" />
                                        <line x1="169" y1="15" x2="169" y2="200" />
                                        <line x1="187" y1="15" x2="187" y2="200" />
                                        <line x1="205" y1="15" x2="205" y2="200" />
                                        <line x1="223" y1="15" x2="223" y2="200" />
                                        <line x1="241" y1="15" x2="241" y2="200" />
                                        <line x1="259" y1="15" x2="259" y2="200" />
                                        <line x1="277" y1="15" x2="277" y2="200" />
                                        <line x1="295" y1="15" x2="295" y2="200" />
                                    </g>
                                    <g stroke="currentColor" stroke-width="1.5" fill="none">
                                        <line x1="12" y1="79" x2="308" y2="79" />
                                        <polyline points="301,75 308,79 301,83" />
                                        <line x1="97" y1="203" x2="97" y2="12" />
                                        <polyline points="93,19 97,12 101,19" />
                                    </g>
                                    <text x="53" y="95" font-size="11" fill="currentColor">-2</text>
                                    <text x="112" y="95" font-size="11" fill="currentColor">1</text>
                                    <text x="238" y="95" font-size="11" fill="currentColor">8</text>
                                    <text x="271" y="95" font-size="11" fill="currentColor">10</text>
                                    <text x="298" y="72" font-size="12" font-style="italic" fill="currentColor">x</text>
                                    <text x="84" y="65" font-size="11" fill="currentColor">1</text>
                                    <text x="80" y="155" font-size="11" fill="currentColor">-4</text>
                                    <text x="103" y="20" font-size="12" font-style="italic" fill="currentColor">y</text>
                                    <line x1="61" y1="169" x2="277" y2="61" stroke="currentColor" stroke-width="2.4" />
                                    <circle cx="61" cy="169" r="3.5" fill="currentColor" />
                                    <circle cx="277" cy="61" r="3.5" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> A szóbeli érettségi vizsgán az osztály $22$ tanulója közül az első csoportba öten kerülnek. <em>(4 pont)</em></p>
                    <ol type="a">
                        <li>Hányféleképpen lehet a $22$ tanulóból véletlenszerűen kiválasztani az első csoportba tartozókat?</li>
                    </ol>
                    <p>Először mindenki történelemből felel.</p>
                    <ol type="a" start="2">
                        <li>Hányféle sorrendben felelhet történelemből az $5$ kiválasztott diák?</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ol type="a">
                                <li>A $22$ tanulóból sorrend nélkül választunk ki $5$-öt (ismétlés nélküli kombináció): $\\binom{22}{5} = \\mathbf{26\\,334}$.</li>
                                <li>Az $5$ diák összes lehetséges sorrendjének száma (ismétlés nélküli permutáció): $5! = \\mathbf{120}$.</li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy gömb alakú labda belső sugara $13\\text{ cm}$. Hány liter levegő van benne? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A gömb térfogatképlete alapján ($r = 13\\text{ cm}$):</p>
                            <p>$$V = \\frac{4r^3\\pi}{3} = \\frac{4 \\cdot 13^3 \\cdot \\pi}{3} \\approx 9202,8\\text{ cm}^3 = 9,2028\\text{ dm}^3 \\approx \\mathbf{9,2\\text{ liter}}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2011-maj-kozep-part1",
            year: 2011,
            season: "május",
            part: "I",
            title: "2011. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egyszerűsítse a következő törtet, ahol $b \\neq 6$! <em>(2 pont)</em></p>
                    <p>$$\\frac{b^2 - 36}{b - 6}$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számlálót a két négyzet különbségére vonatkozó azonosság segítségével szorzattá alakítjuk, majd egyszerűsítünk $(b - 6)$-tal:</p>
                            <p>$$\\frac{b^2 - 36}{b - 6} = \\frac{(b - 6)(b + 6)}{b - 6} = \\mathbf{b + 6}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> A $2$, $4$ és $5$ számjegyek mindegyikének felhasználásával elkészítjük az összes, különböző számjegyekből álló háromjegyű számot. Ezek közül véletlenszerűen kiválasztunk egyet. Mennyi annak a valószínűsége, hogy az így kiválasztott szám páratlan? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az összes elkészíthető háromjegyű szám darabszáma $3! = 6$. Ezek közül pontosan $2$ páratlan (amelyek $5$-re végződnek: a $245$ és a $425$).</p>
                            <p>A keresett valószínűség: $P = \\frac{2}{6} = \\mathbf{\\frac{1}{3}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Hányszorosára nő egy kocka térfogata, ha minden élét háromszorosára növeljük? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az eredeti $a$ élű kocka térfogata $V_1 = a^3$, a háromszorosára növelt $3a$ élű kocka térfogata pedig $V_2 = (3a)^3 = 27a^3$.</p>
                            <p>A kocka térfogata $\\mathbf{27}$-szeresére nő.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Adottak a következő számok: $a = 2^3 \\cdot 5 \\cdot 7^2 \\cdot 11^4$ és $b = 2 \\cdot 5^2 \\cdot 11^3 \\cdot 13$. Írja fel $a$ és $b$ legnagyobb közös osztóját és legkisebb közös többszörösét! A kért számokat elegendő prímtényezős alakban megadni. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A legnagyobb közös osztóhoz a közös prímtényezők kisebbik, a legkisebb közös többszöröshöz pedig az összes előforduló prímtényező nagyobbik kitevős hatványát szorozzuk össze:</p>
                            <ul>
                                <li><strong>A legnagyobb közös osztó:</strong> $\\mathbf{2 \\cdot 5 \\cdot 11^3} \\; (= 13\\,310)$</li>
                                <li><strong>A legkisebb közös többszörös:</strong> $\\mathbf{2^3 \\cdot 5^2 \\cdot 7^2 \\cdot 11^4 \\cdot 13} \\; (= 1\\,865\\,263\\,400)$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> A következő két függvény mindegyikét a valós számok halmazán értelmezzük: $f(x) = 3 \\sin x$; $g(x) = \\sin 3x$. Adja meg mindkét függvény értékkészletét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a szinuszfüggvény értékkészlete a $[-1; 1]$ intervallum, a $3$-mal való szorzás megháromszorozza az értékeket, míg a belső $3$-as szorzó nem változtatja meg az értékkészletet:</p>
                            <ul>
                                <li><strong>$f$ értékkészlete:</strong> $\\mathbf{[-3; 3]}$</li>
                                <li><strong>$g$ értékkészlete:</strong> $\\mathbf{[-1; 1]}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Mekkora az $x^2 - 6,5x - 3,5 = 0$ egyenlet valós gyökeinek összege, illetve szorzata? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A diszkrimináns pozitív ($D = (-6,5)^2 - 4 \\cdot 1 \\cdot (-3,5) = 56,25 > 0$), így az egyenletnek két különböző valós gyöke van ($x_1 = 7$ és $x_2 = -0,5$). A Viète-formulák alapján:</p>
                            <ul>
                                <li><strong>A gyökök összege:</strong> $x_1 + x_2 = \\mathbf{6,5}$</li>
                                <li><strong>A gyökök szorzata:</strong> $x_1 \\cdot x_2 = \\mathbf{-3,5}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Az $A$ halmaz az $5$-re végződő kétjegyű pozitív egészek halmaza, a $B$ halmaz pedig a kilenccel osztható kétjegyű pozitív egészek halmaza. Adja meg elemeik felsorolásával az alábbi halmazokat: $A$; $B$; $A \\cap B$; $A \\setminus B$! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz elemei és a belőlük képzett műveletek eredményei:</p>
                            <ul>
                                <li>$A = \\mathbf{\\{15; \\; 25; \\; 35; \\; 45; \\; 55; \\; 65; \\; 75; \\; 85; \\; 95\\}}$</li>
                                <li>$B = \\mathbf{\\{18; \\; 27; \\; 36; \\; 45; \\; 54; \\; 63; \\; 72; \\; 81; \\; 90; \\; 99\\}}$</li>
                                <li>$A \\cap B = \\mathbf{\\{45\\}}$</li>
                                <li>$A \\setminus B = \\mathbf{\\{15; \\; 25; \\; 35; \\; 55; \\; 65; \\; 75; \\; 85; \\; 95\\}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Adja meg az alábbi két egyenlet valós gyökeit! <em>(2 pont)</em></p>
                    <ol type="a">
                        <li>$5^{2x} = 625$</li>
                        <li>$2^y = \\frac{1}{32}$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az exponenciális függvény szigorú monotonitását felhasználva közös alapra hozzuk az oldalakat:</p>
                            <ol type="a">
                                <li>$5^{2x} = 5^4 \\implies 2x = 4 \\implies x = \\mathbf{2}$</li>
                                <li>$2^y = 2^{-5} \\implies y = \\mathbf{-5}$</li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Melyik szám nagyobb? <em>(2 pont)</em></p>
                    <p>$$A = \\lg \\frac{1}{10} \\qquad \\text{vagy} \\qquad B = \\cos 8\\pi$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Számoljuk ki mindkét kifejezés pontos értékét: $A = \\lg 10^{-1} = -1$, míg $B = \\cos(4 \\cdot 2\\pi) = \\cos 0 = 1$.</p>
                            <p>Mivel $1 > -1$, a nagyobb szám betűjele: $\\mathbf{B}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Oldja meg a valós számok halmazán a következő egyenletet! <em>(2 pont)</em></p>
                    <p>$$|x - 2| = 7$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az abszolút érték definíciója szerint $x - 2 = 7$ vagy $x - 2 = -7$:</p>
                            <p>$$x_1 = \\mathbf{9}, \\qquad x_2 = \\mathbf{-5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Melyik a $201$-edik pozitív páros szám? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A pozitív páros számok egy olyan számtani sorozatot alkotnak, amelynek első tagja $a_1 = 2$ és differenciája $d = 2$ (azaz az $n$-edik tag $a_n = 2n$):</p>
                            <p>$$a_{201} = 2 + 200 \\cdot 2 = \\mathbf{402}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Döntse el az alábbi állítások mindegyikéről, hogy igaz-e vagy hamis! <em>(3 pont)</em></p>
                    <ol type="A">
                        <li>Ha két szám négyzete egyenlő, akkor a számok is egyenlők.</li>
                        <li>A kettes számrendszerben felírt $10100$ szám a tízes számrendszerben $20$.</li>
                        <li>Egy hat oldalú konvex sokszögnek $6$ átlója van.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A állítás: hamis</strong> — Ellenpélda: $2^2 = (-2)^2 = 4$, de $2 \\neq -2$.</li>
                                <li><strong>B állítás: igaz</strong> — $10100_2 = 1 \\cdot 2^4 + 0 \\cdot 2^3 + 1 \\cdot 2^2 + 0 \\cdot 2^1 + 0 \\cdot 2^0 = 16 + 4 = 20$.</li>
                                <li><strong>C állítás: hamis</strong> — Egy $6$ oldalú konvex sokszög átlóinak száma $\\frac{6 \\cdot (6 - 3)}{2} = 9$.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2016-okt-kozep-part1",
            year: 2016,
            season: "október",
            part: "I",
            title: "2016. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Az ábrán látható ötpontú gráfot egészítse ki további élekkel úgy, hogy mindegyik pont fokszáma $2$ legyen! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 200" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <g stroke="currentColor" stroke-width="1.6">
                                <line x1="110" y1="25" x2="62" y2="175" />
                                <line x1="30" y1="85" x2="190" y2="85" />
                            </g>
                            <circle cx="110" cy="25" r="4" fill="currentColor" />
                            <circle cx="190" cy="85" r="4" fill="currentColor" />
                            <circle cx="158" cy="175" r="4" fill="currentColor" />
                            <circle cx="62" cy="175" r="4" fill="currentColor" />
                            <circle cx="30" cy="85" r="4" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két meglévő él végpontjainak fokszáma jelenleg $1$, míg a jobb alsó pont fokszáma $0$. Ha ezt a pontot összekötjük két $1$-edfokú csúccsal, a fennmaradó két $1$-edfokú csúcsot pedig egymással, egyetlen $5$ hosszúságú kört (vagy két diszjunkt kört) kapunk, ahol minden csúcs fokszáma $\\mathbf{2}$:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 220 200" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                                    <g stroke="currentColor" stroke-width="1.6">
                                        <line x1="110" y1="25" x2="62" y2="175" />
                                        <line x1="30" y1="85" x2="190" y2="85" />
                                        <line x1="110" y1="25" x2="30" y2="85" />
                                        <line x1="190" y1="85" x2="158" y2="175" />
                                        <line x1="158" y1="175" x2="62" y2="175" />
                                    </g>
                                    <circle cx="110" cy="25" r="4" fill="currentColor" />
                                    <circle cx="190" cy="85" r="4" fill="currentColor" />
                                    <circle cx="158" cy="175" r="4" fill="currentColor" />
                                    <circle cx="62" cy="175" r="4" fill="currentColor" />
                                    <circle cx="30" cy="85" r="4" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Melyik számot rendeli az $x \\mapsto \\sqrt[3]{4x - 1}$ ($x \\in \\mathbb{R}$) függvény a $7$-hez? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Helyettesítsük be az $x = 7$ értéket a hozzárendelési szabályba:</p>
                            <p>$$\\sqrt[3]{4 \\cdot 7 - 1} = \\sqrt[3]{27} = \\mathbf{3}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Írja fel a $38$-at két különböző prímszám összegeként! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $38$-nál kisebb prímszámok vizsgálatával két különböző prímszám összegeként felírható (például $7 + 31$ vagy $19$ helyett $38 - 7 = 31$):</p>
                            <p>$$38 = \\mathbf{7 + 31}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Hány olyan négyjegyű pozitív egész szám van a tízes számrendszerben, amelynek négy különböző páratlan számjegye van? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Összesen öt páratlan számjegy létezik ($1, 3, 5, 7, 9$). Az ezresek helyére $5$-féle, a százasok helyére $4$-féle, a tízesek helyére $3$-féle, az egyesek helyére pedig $2$-féle számjegy kerülhet:</p>
                            <p>$$5 \\cdot 4 \\cdot 3 \\cdot 2 = \\mathbf{120}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Az $(1; -1)$ pont rajta van az $5x - 3y = 2$ egyenletű egyenesen.</li>
                        <li>Ha $A(-2; 5)$ és $B(2; -3)$, akkor az $AB$ szakasz felezőpontja a $(0; 2)$ pont.</li>
                        <li>Az $x + 2y = 7$ és a $2x + 4y = 7$ egyenletű egyenesek párhuzamosak.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A) hamis</strong> — Behelyettesítve: $5 \\cdot 1 - 3 \\cdot (-1) = 8 \\neq 2$.</li>
                                <li><strong>B) hamis</strong> — A felezőpont koordinátái: $F\\left(\\frac{-2+2}{2}; \\frac{5+(-3)}{2}\\right) = (0; 1) \\neq (0; 2)$.</li>
                                <li><strong>C) igaz</strong> — A két egyenes normálvektora párhuzamos ($(2; 4) = 2 \\cdot (1; 2)$), és a két egyenes nem esik egybe.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> A diákok az egyik kémiaórán két mérőhengert használnak. Az egyik henger magassága és alapkörének átmérője is feleakkora, mint a másiké. Hányszorosa a nagyobb mérőhenger térfogata a kisebb mérőhenger térfogatának? Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje a kisebb henger alapkörének sugarát $r$, magasságát pedig $m$. Ekkor a nagyobb henger alapkörének sugara $2r$, magassága pedig $2m$.</p>
                            <p>A két henger térfogata:</p>
                            <p>$$V_{\\text{kicsi}} = r^2 \\pi \\cdot m, \\qquad V_{\\text{nagy}} = (2r)^2 \\pi \\cdot 2m = 4r^2 \\pi \\cdot 2m = 8r^2 \\pi \\cdot m$$</p>
                            <p><em>(Másrészt a két henger hasonló, a hasonlóság aránya $2 : 1$, így térfogatuk aránya $2^3 : 1^3 = 8 : 1$.)</em></p>
                            <p>A nagyobb mérőhenger térfogata $\\mathbf{8\\text{-szorosa}}$ a kisebb mérőhenger térfogatának.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg az alábbi ábrán látható, a $[-2; 1]$ intervallumon értelmezett $x \\mapsto -x^2 + 3$ függvény értékkészletét! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 230" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <defs>
                                <marker id="arrow-2016okt-7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="25" y1="30" x2="195" y2="30" />
                                <line x1="25" y1="60" x2="195" y2="60" />
                                <line x1="25" y1="90" x2="195" y2="90" />
                                <line x1="25" y1="120" x2="195" y2="120" />
                                <line x1="25" y1="180" x2="195" y2="180" />
                                <line x1="25" y1="210" x2="195" y2="210" />
                                <line x1="30" y1="15" x2="30" y2="215" />
                                <line x1="60" y1="15" x2="60" y2="215" />
                                <line x1="90" y1="15" x2="90" y2="215" />
                                <line x1="150" y1="15" x2="150" y2="215" />
                                <line x1="180" y1="15" x2="180" y2="215" />
                            </g>
                            <line x1="20" y1="150" x2="205" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2016okt-7)" />
                            <line x1="120" y1="218" x2="120" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2016okt-7)" />
                            <g stroke="currentColor" stroke-width="1.3">
                                <line x1="60" y1="147" x2="60" y2="153" />
                                <line x1="90" y1="147" x2="90" y2="153" />
                                <line x1="150" y1="147" x2="150" y2="153" />
                                <line x1="180" y1="147" x2="180" y2="153" />
                                <line x1="117" y1="120" x2="123" y2="120" />
                                <line x1="117" y1="90" x2="123" y2="90" />
                                <line x1="117" y1="60" x2="123" y2="60" />
                                <line x1="117" y1="30" x2="123" y2="30" />
                                <line x1="117" y1="180" x2="123" y2="180" />
                            </g>
                            <text x="150" y="165" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                            <text x="112" y="124" font-size="12" fill="currentColor" text-anchor="end">1</text>
                            <text x="203" y="164" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="112" y="21" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">y</text>
                            <path d="M 60 180 Q 105 0 150 90" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <circle cx="60" cy="180" r="3.5" fill="currentColor" />
                            <circle cx="150" cy="90" r="3.5" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikonról leolvasható (és helyettesítéssel is ellenőrizhető), hogy a függvény legkisebb értéke $x = -2$-nél $-(-2)^2 + 3 = -1$, legnagyobb értéke pedig $x = 0$-nál $3$, és minden köztes értéket felvesz.</p>
                            <p>A függvény értékkészlete a $\\mathbf{[-1; 3]}$ zárt intervallum.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Adja meg a $\\sin x = \\frac{1}{2}$ egyenlet $\\pi$-nél kisebb, pozitív valós megoldásait! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $]0; \\pi[$ nyílt intervallumon a $\\sin x = \\frac{1}{2}$ egyenlet két megoldása:</p>
                            <p>$$x_1 = \\mathbf{\\frac{\\pi}{6}} \\quad \\text{és} \\quad x_2 = \\pi - \\frac{\\pi}{6} = \\mathbf{\\frac{5\\pi}{6}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy kirándulócsoport $8\\text{ km}$-es túrára indult. Már megtették a $8\\text{ km}$ $40\\%$-át és még $1200\\text{ métert}$. A tervezett út hány százaléka van még hátra? Számításait részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $8\\text{ km}$ ($8000\\text{ méter}$) $40\\%$-a $8 \\cdot 0,4 = 3,2\\text{ km}$, ehhez jön még $1200\\text{ m} = 1,2\\text{ km}$, így összesen $3,2 + 1,2 = 4,4\\text{ km}$-t tettek meg.</p>
                            <p>A még hátralévő út hossza $8 - 4,4 = 3,6\\text{ km}$, ami a teljes táv:</p>
                            <p>$$\\frac{3,6}{8} = 0,45 = \\mathbf{45\\%\\text{-a}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adja meg a következő összeg értékét: $\\log_6 2 + \\log_6 3$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az azonos alapú logaritmusok összegére vonatkozó azonosság szerint:</p>
                            <p>$$\\log_6 2 + \\log_6 3 = \\log_6 (2 \\cdot 3) = \\log_6 6 = \\mathbf{1}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Adja meg a valós számok halmazán értelmezett $f$ függvény zérushelyeit, ha $f(x) = |x - 1| - 3$! Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A függvény zérushelyeinek meghatározásához az $f(x) = 0$ egyenletet oldjuk meg:</p>
                            <p>$$|x - 1| - 3 = 0 \\implies |x - 1| = 3$$</p>
                            <p>Ebből két eset adódik: $x - 1 = 3 \\implies x_1 = 4$, illetve $x - 1 = -3 \\implies x_2 = -2$.</p>
                            <p>A zérushelyek: $\\mathbf{4}$ és $\\mathbf{-2}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Szabályos dobókockával négyszer dobunk egymás után. A dobott számokat sorban egymás mellé írjuk. Tekintsük az alábbi dobássorozatokat: <em>(2 pont)</em></p>
                    <ol type="a">
                        <li>$5, 1, 2, 5$;</li>
                        <li>$1, 2, 3, 4$;</li>
                        <li>$6, 6, 6, 6$.</li>
                    </ol>
                    <p>Válassza ki az alábbi állítások közül azt, amelyik igaz:</p>
                    <ol type="A">
                        <li>Az a) dobássorozat bekövetkezése a legvalószínűbb a három közül.</li>
                        <li>A b) dobássorozat bekövetkezése a legvalószínűbb a három közül.</li>
                        <li>A c) dobássorozat bekövetkezése a legvalószínűbb a három közül.</li>
                        <li>Mindhárom dobássorozat bekövetkezésének ugyanannyi a valószínűsége.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a dobások egymástól függetlenek, és egy szabályos kockán mindegyik szám dobásának valószínűsége $\\frac{1}{6}$, ezért bármely konkrét négyes dobássorozat bekövetkezésének valószínűsége pontosan $\\left(\\frac{1}{6}\\right)^4 = \\frac{1}{1296}$.</p>
                            <p>Az igaz állítás betűjele: $\\mathbf{D}$.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2016-maj-kozep-part1",
            year: 2016,
            season: "május",
            part: "I",
            title: "2016. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Tekintsük a következő két halmazt: $G = \\{1; 2; 3; 4; 6; 12\\}$ és $H = \\{1; 2; 4; 8; 16\\}$. Elemeik felsorolásával adja meg a $G \\cap H$ és a $H \\setminus G$ halmazokat! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz közös elemei (metszete), illetve a $H$ halmaz $G$-ben nem szereplő elemei (különbsége):</p>
                            <p>$$G \\cap H = \\mathbf{\\{1; 2; 4\\}}, \\qquad H \\setminus G = \\mathbf{\\{8; 16\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Ha $1\\text{ kg}$ szalámi ára $2800\\text{ Ft}$, akkor hány forintba kerül $35\\text{ dkg}$ szalámi? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $1\\text{ kg} = 100\\text{ dkg}$, ezért $35\\text{ dkg} = 0,35\\text{ kg}$. A szalámi ára:</p>
                            <p>$$2800 \\cdot 0,35 = \\mathbf{980\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Oldja meg az alábbi egyenletet a nemnegatív valós számok halmazán! <em>(2 pont)</em></p>
                    <p>$$\\sqrt{x} = 4^3$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Emeljük négyzetre mindkét oldalt (mivel mindkét oldal nemnegatív, ez ekvivalens átalakítás):</p>
                            <p>$$x = (4^3)^2 = 4^6 = 64^2 = \\mathbf{4096}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Hány olyan háromjegyű pozitív egész szám van, amelynek minden számjegye különböző? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A százasok helyére $9$-féle számjegy kerülhet ($1$–$9$, a $0$ nem), a tízesek helyére a megmaradt $9$-féle, az egyesek helyére pedig $8$-féle számjegy választható:</p>
                            <p>$$9 \\cdot 9 \\cdot 8 = \\mathbf{648}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy hatfős társaságban mindenkit megkérdeztek, hány ismerőse van a többiek között (az ismeretségek kölcsönösek). Az első öt megkérdezett személy válasza: $5, 4, 3, 2, 1$. <em>(3 pont)</em></p>
                    <ol type="a">
                        <li>Ábrázolja gráffal a hatfős társaság ismeretségi viszonyait!</li>
                        <li>Hány ismerőse van a hatodik személynek a társaságban?</li>
                    </ol>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <circle cx="80" cy="30" r="4" fill="currentColor" />
                            <circle cx="140" cy="30" r="4" fill="currentColor" />
                            <circle cx="175" cy="95" r="4" fill="currentColor" />
                            <circle cx="140" cy="160" r="4" fill="currentColor" />
                            <circle cx="80" cy="160" r="4" fill="currentColor" />
                            <circle cx="45" cy="95" r="4" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p><strong>a)</strong> Az $5$ ismerőssel rendelkező személy ($A$) mindenki mást ismer, így a vele szomszédos $1$-edfokú csúcsnak ($E$) már nincs több ismerőse. A $4$-edfokú csúcs ($B$) $E$-n kívül mindenki mást ismer, így a $2$-edfokú csúcsnak ($D$) is megvan mindkét ismerőse ($A$ és $B$). A megmaradt két csúcs ($C$ és $F$) pedig még nincs összekötve, ezért őket is él köti össze:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 240 205" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                                    <g stroke="currentColor" stroke-width="1.6">
                                        <line x1="85" y1="35" x2="155" y2="35" />
                                        <line x1="85" y1="35" x2="190" y2="100" />
                                        <line x1="85" y1="35" x2="155" y2="165" />
                                        <line x1="85" y1="35" x2="85" y2="165" />
                                        <line x1="85" y1="35" x2="50" y2="100" />
                                        <line x1="155" y1="35" x2="190" y2="100" />
                                        <line x1="155" y1="35" x2="155" y2="165" />
                                        <line x1="155" y1="35" x2="50" y2="100" />
                                        <line x1="190" y1="100" x2="50" y2="100" />
                                    </g>
                                    <circle cx="85" cy="35" r="4" fill="currentColor" />
                                    <circle cx="155" cy="35" r="4" fill="currentColor" />
                                    <circle cx="190" cy="100" r="4" fill="currentColor" />
                                    <circle cx="155" cy="165" r="4" fill="currentColor" />
                                    <circle cx="85" cy="165" r="4" fill="currentColor" />
                                    <circle cx="50" cy="100" r="4" fill="currentColor" />
                                    <text x="85" y="21" font-size="12" fill="currentColor" text-anchor="middle">(5)</text>
                                    <text x="155" y="21" font-size="12" fill="currentColor" text-anchor="middle">(4)</text>
                                    <text x="203" y="104" font-size="12" fill="currentColor" text-anchor="start">(3)</text>
                                    <text x="155" y="185" font-size="12" fill="currentColor" text-anchor="middle">(2)</text>
                                    <text x="85" y="185" font-size="12" fill="currentColor" text-anchor="middle">(1)</text>
                                    <text x="37" y="104" font-size="12" fill="currentColor" text-anchor="end">(3)</text>
                                </svg>
                            </div>
                            <p><strong>b)</strong> A gráfról leolvasható, hogy a hatodik személynek $\\mathbf{3}$ ismerőse van a társaságban.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Oldja meg a következő egyenletet a valós számok halmazán! Válaszát három tizedesjegyre kerekítve adja meg! <em>(2 pont)</em></p>
                    <p>$$2^x = 10$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logaritmus definíciója alapján:</p>
                            <p>$$x = \\log_2 10 = \\frac{\\lg 10}{\\lg 2} = \\frac{1}{\\lg 2} \\approx \\mathbf{3,322}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Ha egy szám osztható $6$-tal és $8$-cal, akkor osztható $48$-cal is.</li>
                        <li>Ha egy pozitív egész szám minden számjegye osztható $3$-mal, akkor a szám is osztható $3$-mal.</li>
                        <li>A $48$ és a $120$ legnagyobb közös osztója a $12$.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: hamis</strong> — Ellenpélda a $24$, amely osztható $6$-tal és $8$-cal is, de nem osztható $48$-cal ($\\text{lkkt}(6; 8) = 24$).</li>
                                <li><strong>B: igaz</strong> — Ha minden számjegy osztható $3$-mal, akkor a számjegyek összege is osztható $3$-mal, így maga a szám is.</li>
                                <li><strong>C: hamis</strong> — Mivel $48 = 2 \\cdot 24$ és $120 = 5 \\cdot 24$, ezért $(48; 120) = 24 \\neq 12$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy számtani sorozat negyedik tagja $7$, ötödik tagja $-5$. Határozza meg a sorozat első tagját! Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számtani sorozat differenciája:</p>
                            <p>$$d = a_5 - a_4 = -5 - 7 = -12$$</p>
                            <p>Ebből a sorozat első tagja:</p>
                            <p>$$a_1 = a_4 - 3d = 7 - 3 \\cdot (-12) = 7 + 36 = \\mathbf{43}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy fiókban néhány sapka van. Tekintsük a következő állítást: „A fiókban minden sapka fekete.” Válassza ki az alábbiak közül az összes állítást, amely tagadása a fentinek! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>A fiókban minden sapka fehér.</li>
                        <li>A fiókban nincs fekete sapka.</li>
                        <li>A fiókban van olyan sapka, amely nem fekete.</li>
                        <li>A fiókban nem minden sapka fekete.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az univerzális („minden...”) kijelentés tagadása az, hogy nem minden elemre igaz az állítás, vagyis létezik legalább egy olyan elem, amelyre nem teljesül — ezt fejezi ki a <strong>C</strong> és a <strong>D</strong> állítás is.</p>
                            <p>A helyes válaszok betűjele: $\\mathbf{C \\text{ és } D}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Ábrázolja a $[-3; 6]$ intervallumon értelmezett $x \\mapsto |x - 2| - 3$ függvényt! <em>(4 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 360 250" style="max-width: 100%; height: auto; color: var(--text-main); width: 320px;">
                            <defs>
                                <marker id="arrow-2016maj-10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="20" y1="25" x2="340" y2="25" />
                                <line x1="20" y1="50" x2="340" y2="50" />
                                <line x1="20" y1="75" x2="340" y2="75" />
                                <line x1="20" y1="100" x2="340" y2="100" />
                                <line x1="20" y1="125" x2="340" y2="125" />
                                <line x1="20" y1="175" x2="340" y2="175" />
                                <line x1="20" y1="200" x2="340" y2="200" />
                                <line x1="20" y1="225" x2="340" y2="225" />
                                <line x1="30" y1="15" x2="30" y2="240" />
                                <line x1="55" y1="15" x2="55" y2="240" />
                                <line x1="80" y1="15" x2="80" y2="240" />
                                <line x1="105" y1="15" x2="105" y2="240" />
                                <line x1="130" y1="15" x2="130" y2="240" />
                                <line x1="155" y1="15" x2="155" y2="240" />
                                <line x1="205" y1="15" x2="205" y2="240" />
                                <line x1="230" y1="15" x2="230" y2="240" />
                                <line x1="255" y1="15" x2="255" y2="240" />
                                <line x1="280" y1="15" x2="280" y2="240" />
                                <line x1="305" y1="15" x2="305" y2="240" />
                                <line x1="330" y1="15" x2="330" y2="240" />
                            </g>
                            <line x1="15" y1="150" x2="348" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2016maj-10)" />
                            <line x1="180" y1="242" x2="180" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2016maj-10)" />
                            <g stroke="currentColor" stroke-width="1.3">
                                <line x1="30" y1="147" x2="30" y2="153" />
                                <line x1="55" y1="147" x2="55" y2="153" />
                                <line x1="80" y1="147" x2="80" y2="153" />
                                <line x1="105" y1="147" x2="105" y2="153" />
                                <line x1="130" y1="147" x2="130" y2="153" />
                                <line x1="155" y1="147" x2="155" y2="153" />
                                <line x1="205" y1="147" x2="205" y2="153" />
                                <line x1="230" y1="147" x2="230" y2="153" />
                                <line x1="255" y1="147" x2="255" y2="153" />
                                <line x1="280" y1="147" x2="280" y2="153" />
                                <line x1="305" y1="147" x2="305" y2="153" />
                                <line x1="330" y1="147" x2="330" y2="153" />
                                <line x1="177" y1="125" x2="183" y2="125" />
                                <line x1="177" y1="100" x2="183" y2="100" />
                                <line x1="177" y1="75" x2="183" y2="75" />
                                <line x1="177" y1="50" x2="183" y2="50" />
                                <line x1="177" y1="25" x2="183" y2="25" />
                                <line x1="177" y1="175" x2="183" y2="175" />
                                <line x1="177" y1="200" x2="183" y2="200" />
                                <line x1="177" y1="225" x2="183" y2="225" />
                            </g>
                            <text x="205" y="165" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                            <text x="172" y="129" font-size="12" fill="currentColor" text-anchor="end">1</text>
                            <text x="346" y="164" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="172" y="21" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">y</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikon az $x \\mapsto |x|$ alapfüggvény grafikonjának az $x$ tengely pozitív irányába $2$ egységgel, az $y$ tengely negatív irányába pedig $3$ egységgel történő eltolásával adódik. Minimuma a $(2; -3)$ pontban van, végpontjai pedig a $(-3; 2)$ és a $(6; 1)$ pontok:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 360 250" style="max-width: 100%; height: auto; color: var(--text-main); width: 320px;">
                                    <defs>
                                        <marker id="arrow-2016maj-10-sol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                        </marker>
                                    </defs>
                                    <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                        <line x1="20" y1="25" x2="340" y2="25" />
                                        <line x1="20" y1="50" x2="340" y2="50" />
                                        <line x1="20" y1="75" x2="340" y2="75" />
                                        <line x1="20" y1="100" x2="340" y2="100" />
                                        <line x1="20" y1="125" x2="340" y2="125" />
                                        <line x1="20" y1="175" x2="340" y2="175" />
                                        <line x1="20" y1="200" x2="340" y2="200" />
                                        <line x1="20" y1="225" x2="340" y2="225" />
                                        <line x1="30" y1="15" x2="30" y2="240" />
                                        <line x1="55" y1="15" x2="55" y2="240" />
                                        <line x1="80" y1="15" x2="80" y2="240" />
                                        <line x1="105" y1="15" x2="105" y2="240" />
                                        <line x1="130" y1="15" x2="130" y2="240" />
                                        <line x1="155" y1="15" x2="155" y2="240" />
                                        <line x1="205" y1="15" x2="205" y2="240" />
                                        <line x1="230" y1="15" x2="230" y2="240" />
                                        <line x1="255" y1="15" x2="255" y2="240" />
                                        <line x1="280" y1="15" x2="280" y2="240" />
                                        <line x1="305" y1="15" x2="305" y2="240" />
                                        <line x1="330" y1="15" x2="330" y2="240" />
                                    </g>
                                    <line x1="15" y1="150" x2="348" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2016maj-10-sol)" />
                                    <line x1="180" y1="242" x2="180" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2016maj-10-sol)" />
                                    <g stroke="currentColor" stroke-width="1.3">
                                        <line x1="105" y1="147" x2="105" y2="153" />
                                        <line x1="205" y1="147" x2="205" y2="153" />
                                        <line x1="230" y1="147" x2="230" y2="153" />
                                        <line x1="330" y1="147" x2="330" y2="153" />
                                        <line x1="177" y1="125" x2="183" y2="125" />
                                        <line x1="177" y1="100" x2="183" y2="100" />
                                        <line x1="177" y1="225" x2="183" y2="225" />
                                    </g>
                                    <text x="105" y="165" font-size="11" fill="currentColor" text-anchor="middle">-3</text>
                                    <text x="205" y="165" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                                    <text x="230" y="165" font-size="11" fill="currentColor" text-anchor="middle">2</text>
                                    <text x="330" y="165" font-size="11" fill="currentColor" text-anchor="middle">6</text>
                                    <text x="172" y="129" font-size="12" fill="currentColor" text-anchor="end">1</text>
                                    <text x="172" y="104" font-size="11" fill="currentColor" text-anchor="end">2</text>
                                    <text x="172" y="229" font-size="11" fill="currentColor" text-anchor="end">-3</text>
                                    <text x="346" y="164" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                                    <text x="172" y="21" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">y</text>
                                    <polyline points="105,100 230,225 330,125" fill="none" stroke="currentColor" stroke-width="1.8" />
                                    <circle cx="105" cy="100" r="3.5" fill="currentColor" />
                                    <circle cx="330" cy="125" r="3.5" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Oldja meg a $\\sin x = 1$ egyenletet a valós számok halmazán! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A szinuszfüggvény periódusa $2\\pi$, és a $[0; 2\\pi[$ intervallumon kizárólag a $\\frac{\\pi}{2}$ helyen veszi fel az $1$ értéket, így az összes valós megoldás:</p>
                            <p>$$x = \\mathbf{\\frac{\\pi}{2} + k \\cdot 2\\pi} \\quad (k \\in \\mathbb{Z})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Az osztály lottót szervez, melyben az $1, 2, 3, 4, 5$ számok közül húznak ki hármat. Tamás a $2, 3, 5$ számokat jelöli be a szelvényen. Számítsa ki annak a valószínűségét, hogy Tamásnak telitalálata lesz! Számítását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az összes lehetséges egyenlő valószínűségű kihúzott számhármas száma (a húzás sorrendjétől eltekintve):</p>
                            <p>$$\\binom{5}{3} = 10$$</p>
                            <p>Ezek közül pontosan $1$ kedvező eset van (amikor a kihúzott számok a $2, 3, 5$), így a telitalálat valószínűsége:</p>
                            <p>$$P = \\mathbf{\\frac{1}{10}} = \\mathbf{0,1}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2015-okt-kozep-part1",
            year: 2015,
            season: "október",
            part: "I",
            title: "2015. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Oldja meg az $x^2 - 4x - 21 = 0$ egyenletet a valós számok halmazán! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A másodfokú egyenlet megoldóképletével (vagy szorzattá alakítással: $(x + 3)(x - 7) = 0$):</p>
                            <p>$$x_{1,2} = \\frac{4 \\pm \\sqrt{(-4)^2 - 4 \\cdot 1 \\cdot (-21)}}{2} = \\frac{4 \\pm \\sqrt{100}}{2} = \\frac{4 \\pm 10}{2}$$</p>
                            <p>A két valós gyök: $x_1 = \\mathbf{-3}$ és $x_2 = \\mathbf{7}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy $ABC$ háromszög $A$ csúcsnál lévő külső szöge $104^\\circ$-os, $B$ csúcsnál lévő belső szöge $74^\\circ$-os. Hány fokos a háromszög $C$ csúcsnál lévő külső szöge? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $A$ csúcsnál lévő $104^\\circ$-os külső szög melletti belső szög $\\alpha = 180^\\circ - 104^\\circ = 76^\\circ$.</p>
                            <p>A háromszög belső szögeinek összege $180^\\circ$, így a $C$ csúcsnál lévő belső szög $\\gamma = 180^\\circ - (76^\\circ + 74^\\circ) = 30^\\circ$ (illetve a külső szög a két nem mellette fekvő belső szög összege: $76^\\circ + 74^\\circ$).</p>
                            <p>A $C$ csúcsnál lévő külső szög nagysága: $180^\\circ - 30^\\circ = \\mathbf{150^\\circ}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Adja meg a valós számok halmazán értelmezett $f(x) = 1 + \\sin x$ függvény értékkészletét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel minden $x \\in \\mathbb{R}$ esetén $-1 \\le \\sin x \\le 1$, ezért minden oldalhoz $1$-et adva $0 \\le 1 + \\sin x \\le 2$ teljesül.</p>
                            <p>A függvény értékkészlete a $\\mathbf{[0; 2]}$ zárt intervallum.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Az alábbi függvények a pozitív számok halmazán értelmezettek: <em>(2 pont)</em></p>
                    <ul>
                        <li>$f(x) = -5x$</li>
                        <li>$g(x) = 5\\sqrt{x}$</li>
                        <li>$h(x) = \\frac{5}{x}$</li>
                        <li>$i(x) = 5 - x$</li>
                    </ul>
                    <p>Adja meg annak a függvénynek a betűjelét, amelyik fordított arányosságot ír le!</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A fordított arányosság általános képlete $x \\mapsto \\frac{c}{x}$ ($c \\neq 0$), amelynek a $h(x) = \\frac{5}{x}$ felel meg.</p>
                            <p>A helyes válasz betűjele: $\\mathbf{h}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Az $A$ halmaz elemei a $28$ pozitív osztói, a $B$ halmaz elemei a $49$ pozitív osztói. Adja meg az $A \\cap B$ és a $B \\setminus A$ halmazokat elemeik felsorolásával! Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz elemei felsorolva:</p>
                            <p>$$A = \\{1; 2; 4; 7; 14; 28\\}, \\qquad B = \\{1; 7; 49\\}$$</p>
                            <p>A közös elemek (metszet), illetve a $B$ halmaz $A$-ban nem szereplő elemei (különbség):</p>
                            <p>$$A \\cap B = \\mathbf{\\{1; 7\\}}, \\qquad B \\setminus A = \\mathbf{\\{49\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Hány kételemű részhalmaza van a $\\{2; 3; 5; 7; 11\\}$ halmaznak? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $5$-elemű halmaz kételemű részhalmazainak száma:</p>
                            <p>$$\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = \\mathbf{10}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Minden $x \\in \\mathbb{R}$ esetén $\\sqrt{x^2} = x$.</li>
                        <li>$\\sqrt{(-5)^2} = 5$</li>
                        <li>$2^{\\frac{5}{2}} = \\sqrt{32}$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A) hamis</strong> — Negatív valós számokra nem teljesül, hiszen $\\sqrt{x^2} = |x|$.</li>
                                <li><strong>B) igaz</strong> — $\\sqrt{(-5)^2} = \\sqrt{25} = 5$.</li>
                                <li><strong>C) igaz</strong> — $2^{\\frac{5}{2}} = \\sqrt{2^5} = \\sqrt{32}$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az $x$-nél $2$-vel nagyobb számnak az abszolútértéke $6$. Adja meg $x$ lehetséges értékeit! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A feladat szövege alapján $|x + 2| = 6$, amiből $x + 2 = 6$ vagy $x + 2 = -6$.</p>
                            <p>A két megoldás: $x_1 = \\mathbf{4}$ és $x_2 = \\mathbf{-8}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Határozza meg az alábbi adatsor terjedelmét, átlagát és szórását! <em>(4 pont)</em></p>
                    <p>$$1; \\; 1; \\; 1; \\; 1; \\; 3; \\; 3; \\; 3; \\; 5; \\; 5; \\; 7$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p><strong>Terjedelem:</strong> a legnagyobb és a legkisebb elem különbsége: $7 - 1 = \\mathbf{6}$.</p>
                            <p><strong>Átlag:</strong></p>
                            <p>$$\\bar{x} = \\frac{4 \\cdot 1 + 3 \\cdot 3 + 2 \\cdot 5 + 1 \\cdot 7}{10} = \\frac{30}{10} = \\mathbf{3}$$</p>
                            <p><strong>Szórás:</strong></p>
                            <p>$$\\sigma = \\sqrt{\\frac{4 \\cdot (1 - 3)^2 + 3 \\cdot (3 - 3)^2 + 2 \\cdot (5 - 3)^2 + 1 \\cdot (7 - 3)^2}{10}} = \\sqrt{\\frac{16 + 0 + 8 + 16}{10}} = \\sqrt{4} = \\mathbf{2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Az $50$-nél nem nagyobb pozitív páros számok közül egyet véletlenszerűen kiválasztunk. Mennyi a valószínűsége annak, hogy néggyel osztható számot választunk? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $50$-nél nem nagyobb pozitív páros számok ($2, 4, 6, \\dots, 50$) száma $25$ (összes egyenlő valószínűségű eset).</p>
                            <p>Ezek között a $4$-gyel osztható számok ($4, 8, 12, \\dots, 48$) száma $12$ (kedvező esetek).</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\mathbf{\\frac{12}{25}} = \\mathbf{0,48}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> A ruházati cikkek nettó árát $27\\%$-kal növeli meg az áfa (általános forgalmi adó). A nettó ár és az áfa összege a bruttó ár, amelyet a vásárló fizet a termék vásárlásakor. Egy nadrágért $6350\\text{ Ft}$-ot fizetünk. Hány forint áfát tartalmaz a nadrág ára? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A bruttó ár a nettó ár $1,27$-szerese ($127\\%$-a), így a nadrág nettó ára:</p>
                            <p>$$\\frac{6350}{1,27} = 5000\\text{ Ft}$$</p>
                            <p>Az áfa összege a bruttó és a nettó ár különbsége:</p>
                            <p>$$6350 - 5000 = \\mathbf{1350\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Az iskolai asztaliteniszbajnokságon heten indulnak. Mindenki mindenkivel egyszer játszik. Mostanáig Anita már mind a $6$ mérkőzését lejátszotta, Zsuzsa $2$, Gabi, Szilvi, Kati és Orsi pedig $1\\text{-}1$ mérkőzésen vannak túl. Hány mérkőzését játszotta le mostanáig a bajnokság hetedik résztvevője, Flóra? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel Anita már mind a $6$ mérkőzését lejátszotta, ő mindenki mással játszott már (így Gabival, Szilvivel, Katival, Orsival, Zsuzsával és Flórával is).</p>
                            <p>Gabi, Szilvi, Kati és Orsi csak $1\\text{-}1$ meccsen vannak túl, ami az Anita elleni mérkőzésük volt, így más ellenféllel még nem játszottak.</p>
                            <p>Zsuzsa $2$ meccset játszott: az egyiket Anitával, a másikat pedig már csak Flórával játszhatta (mivel a többi négy lánynak nincs több meccse). Így Flóra Anitával és Zsuzsával játszott eddig, tehát $\\mathbf{2}$ mérkőzését játszotta le.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
    ],

    ketezertizenhet_ketezerhuszonharom: [
        //Ide jönnek a 2017-2023 közötti feladatok:
        {
            id: "2017-maj-kozep-part1",
            year: 2017,
            season: "május",
            part: "I",
            title: "2017. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy $27$ fős osztályban mindenki tesz érettségi vizsgát angolból vagy németből. $23$ diák vizsgázik angolból, $12$ diák pedig németből. Hány olyan diák van az osztályban, aki angolból és németből is tesz érettségi vizsgát? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logikai szitaformula alapján a mindkét nyelvből vizsgázók száma:</p>
                            <p>$$(23 + 12) - 27 = \\mathbf{8}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy mértani sorozat második tagja $6$, harmadik tagja $-18$. Adja meg a sorozat ötödik tagját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat hányadosa $q = \\frac{a_3}{a_2} = \\frac{-18}{6} = -3$.</p>
                            <p>Így az ötödik tag:</p>
                            <p>$$a_5 = a_3 \\cdot q^2 = -18 \\cdot (-3)^2 = -18 \\cdot 9 = \\mathbf{-162}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy hatfős asztaltársaság tagjai: Anna, Balázs, Cili, Dezső, Egon és Fruzsina. Mindegyikük pontosan három másik személyt ismer a társaságban. Cili ismeri Dezsőt és Egont, Anna pedig nem ismeri sem Balázst, sem Dezsőt. Szemléltesse gráffal a társaság ismeretségi viszonyait! (Minden ismeretség kölcsönös.) <em>(4 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 240 200" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                            <circle cx="85" cy="35" r="4" fill="currentColor" />
                            <circle cx="155" cy="35" r="4" fill="currentColor" />
                            <circle cx="195" cy="100" r="4" fill="currentColor" />
                            <circle cx="155" cy="165" r="4" fill="currentColor" />
                            <circle cx="85" cy="165" r="4" fill="currentColor" />
                            <circle cx="45" cy="100" r="4" fill="currentColor" />
                            <text x="85" y="22" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">A</text>
                            <text x="155" y="22" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">B</text>
                            <text x="208" y="105" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">C</text>
                            <text x="155" y="185" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">D</text>
                            <text x="85" y="185" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">E</text>
                            <text x="32" y="105" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">F</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel Anna ($A$) nem ismeri sem Balázst ($B$), sem Dezsőt ($D$), a $3$ ismerőse csak Cili ($C$), Egon ($E$) és Fruzsina ($F$) lehet (tehát behúzzuk az $AC, AE, AF$ éleket).</p>
                            <p>Cili ($C$) már ismeri Annát ($A$), Dezsőt ($D$) és Egont ($E$), így megvan mindhárom ismerőse ($AC, CD, CE$). Egon ($E$) szintén ismeri Annát és Cilit, a harmadik ismerőse csak Balázs ($B$) lehet ($BE$), mert Fruzsinának ($F$) is kell $3$ ismerős, aki így Balázst és Dezsőt ismeri ($BF, DF$), míg Balázs harmadik ismerőse Dezső ($BD$).</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 240 200" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                                    <g stroke="currentColor" stroke-width="1.6">
                                        <line x1="85" y1="35" x2="195" y2="100" />
                                        <line x1="85" y1="35" x2="85" y2="165" />
                                        <line x1="85" y1="35" x2="45" y2="100" />
                                        <line x1="155" y1="35" x2="155" y2="165" />
                                        <line x1="155" y1="35" x2="85" y2="165" />
                                        <line x1="155" y1="35" x2="45" y2="100" />
                                        <line x1="195" y1="100" x2="155" y2="165" />
                                        <line x1="195" y1="100" x2="85" y2="165" />
                                        <line x1="155" y1="165" x2="45" y2="100" />
                                    </g>
                                    <circle cx="85" cy="35" r="4" fill="currentColor" />
                                    <circle cx="155" cy="35" r="4" fill="currentColor" />
                                    <circle cx="195" cy="100" r="4" fill="currentColor" />
                                    <circle cx="155" cy="165" r="4" fill="currentColor" />
                                    <circle cx="85" cy="165" r="4" fill="currentColor" />
                                    <circle cx="45" cy="100" r="4" fill="currentColor" />
                                    <text x="85" y="22" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">A</text>
                                    <text x="155" y="22" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">B</text>
                                    <text x="208" y="105" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">C</text>
                                    <text x="155" y="185" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">D</text>
                                    <text x="85" y="185" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">E</text>
                                    <text x="32" y="105" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">F</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Adja meg azt az $x$ valós számot, amelyre $\\log_2 x = -3$! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logaritmus definíciója alapján:</p>
                            <p>$$x = 2^{-3} = \\frac{1}{2^3} = \\mathbf{\\frac{1}{8}} \\; (= \\mathbf{0,125})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Az alábbi hozzárendelési utasítások közül adja meg annak a betűjelét, amely a $0$-hoz $4$-et, a $2$-höz pedig $0$-t rendel! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>$x \\mapsto 2x + 4$</li>
                        <li>$x \\mapsto 2x - 4$</li>
                        <li>$x \\mapsto -2x + 4$</li>
                        <li>$x \\mapsto -2x - 4$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A <strong>C</strong> hozzárendelés esetén $x = 0$-ra $-2 \\cdot 0 + 4 = 4$, valamint $x = 2$-re $-2 \\cdot 2 + 4 = 0$ adódik.</p>
                            <p>A helyes válasz betűjele: $\\mathbf{C}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy háromszög $3\\text{ cm}$ és $5\\text{ cm}$ hosszú oldalai $60^\\circ$-os szöget zárnak be egymással. Hány centiméter hosszú a háromszög harmadik oldala? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A harmadik oldal hosszát $c$-vel jelölve a koszinusztétel szerint:</p>
                            <p>$$c^2 = 3^2 + 5^2 - 2 \\cdot 3 \\cdot 5 \\cdot \\cos 60^\\circ = 9 + 25 - 30 \\cdot 0,5 = 19$$</p>
                            <p>Mivel $c > 0$, a harmadik oldal hossza:</p>
                            <p>$$c = \\mathbf{\\sqrt{19}\\text{ cm}} \\approx \\mathbf{4,36\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy dobozban lévő színes golyókról szól az alábbi állítás: „A dobozban van olyan golyó, amelyik kék színű.” Válassza ki az alábbiak közül az összes állítást, amely tagadása a fentinek! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>A dobozban van olyan golyó, amelyik nem kék színű.</li>
                        <li>A dobozban minden golyó kék színű.</li>
                        <li>A dobozban egyik golyó sem kék színű.</li>
                        <li>A dobozban nincs olyan golyó, amelyik kék színű.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az egzisztenciális („van olyan...”) kijelentés tagadása az, hogy egyetlen elemre sem teljesül az adott tulajdonság, ami pontosan a <strong>C</strong> és a <strong>D</strong> állítás tartalma.</p>
                            <p>A helyes válaszok betűjele: $\\mathbf{C \\text{ és } D}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az alábbi ábrán a $[-3; 2]$ intervallumon értelmezett $x \\mapsto -2 \\cdot |x - 1| + 3$ függvény grafikonja látható. Adja meg a függvény értékkészletét! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 230 270" style="max-width: 100%; height: auto; color: var(--text-main); width: 210px;">
                            <defs>
                                <marker id="arrow-2017maj-8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="25" y1="30" x2="205" y2="30" />
                                <line x1="25" y1="55" x2="205" y2="55" />
                                <line x1="25" y1="80" x2="205" y2="80" />
                                <line x1="25" y1="130" x2="205" y2="130" />
                                <line x1="25" y1="155" x2="205" y2="155" />
                                <line x1="25" y1="180" x2="205" y2="180" />
                                <line x1="25" y1="205" x2="205" y2="205" />
                                <line x1="25" y1="230" x2="205" y2="230" />
                                <line x1="25" y1="255" x2="205" y2="255" />
                                <line x1="30" y1="15" x2="30" y2="260" />
                                <line x1="55" y1="15" x2="55" y2="260" />
                                <line x1="80" y1="15" x2="80" y2="260" />
                                <line x1="105" y1="15" x2="105" y2="260" />
                                <line x1="155" y1="15" x2="155" y2="260" />
                                <line x1="180" y1="15" x2="180" y2="260" />
                                <line x1="205" y1="15" x2="205" y2="260" />
                            </g>
                            <line x1="20" y1="105" x2="215" y2="105" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2017maj-8)" />
                            <line x1="130" y1="262" x2="130" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2017maj-8)" />
                            <g stroke="currentColor" stroke-width="1.3">
                                <line x1="30" y1="102" x2="30" y2="108" />
                                <line x1="55" y1="102" x2="55" y2="108" />
                                <line x1="80" y1="102" x2="80" y2="108" />
                                <line x1="105" y1="102" x2="105" y2="108" />
                                <line x1="155" y1="102" x2="155" y2="108" />
                                <line x1="180" y1="102" x2="180" y2="108" />
                                <line x1="127" y1="80" x2="133" y2="80" />
                                <line x1="127" y1="55" x2="133" y2="55" />
                                <line x1="127" y1="30" x2="133" y2="30" />
                                <line x1="127" y1="130" x2="133" y2="130" />
                                <line x1="127" y1="155" x2="133" y2="155" />
                                <line x1="127" y1="180" x2="133" y2="180" />
                                <line x1="127" y1="205" x2="133" y2="205" />
                                <line x1="127" y1="230" x2="133" y2="230" />
                            </g>
                            <text x="155" y="120" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                            <text x="122" y="84" font-size="12" fill="currentColor" text-anchor="end">1</text>
                            <text x="213" y="119" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="122" y="21" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">y</text>
                            <polyline points="55,230 155,30 180,80" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <circle cx="55" cy="230" r="3.5" fill="currentColor" />
                            <circle cx="180" cy="80" r="3.5" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikonról leolvasható (és helyettesítéssel is ellenőrizhető), hogy a függvény legkisebb értéke $x = -3$-nál $-5$, legnagyobb értéke pedig $x = 1$-nél $3$, és minden köztes értéket felvesz.</p>
                            <p>A függvény értékkészlete a $\\mathbf{[-5; 3]}$ zárt intervallum.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> A Bocitej Kft. $1\\text{ literes}$ tejesdobozának alakja négyzet alapú egyenes hasáb. A dobozt színültig töltik tejjel. Hány $\\text{cm}$ magas a doboz, ha az alapnégyzet oldala $7\\text{ cm}$? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hasáb térfogata $V = 1\\text{ liter} = 1000\\text{ cm}^3$. A magasságot $m$-mel jelölve:</p>
                            <p>$$7 \\cdot 7 \\cdot m = 1000 \\implies 49m = 1000 \\implies m = \\frac{1000}{49} \\approx \\mathbf{20,4\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Oldja meg az alábbi egyenletet a $[0; 2\\pi]$ intervallumon! <em>(2 pont)</em></p>
                    <p>$$\\cos x = 0,5$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $[0; 2\\pi]$ intervallumon a $\\cos x = 0,5$ egyenlet két megoldása:</p>
                            <p>$$x_1 = \\mathbf{\\frac{\\pi}{3}} \\quad \\text{és} \\quad x_2 = 2\\pi - \\frac{\\pi}{3} = \\mathbf{\\frac{5\\pi}{3}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Ábrázolja az alábbi számegyenesen az $|x| < 3$ egyenlőtlenség valós megoldásait! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 280 55" style="max-width: 100%; height: auto; color: var(--text-main); width: 260px;">
                            <defs>
                                <marker id="arrow-2017maj-11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <line x1="15" y1="28" x2="265" y2="28" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2017maj-11)" />
                            <g stroke="currentColor" stroke-width="1.3">
                                <line x1="40" y1="23" x2="40" y2="33" />
                                <line x1="65" y1="23" x2="65" y2="33" />
                                <line x1="90" y1="23" x2="90" y2="33" />
                                <line x1="115" y1="23" x2="115" y2="33" />
                                <line x1="140" y1="23" x2="140" y2="33" />
                                <line x1="165" y1="23" x2="165" y2="33" />
                                <line x1="190" y1="23" x2="190" y2="33" />
                                <line x1="215" y1="23" x2="215" y2="33" />
                                <line x1="240" y1="23" x2="240" y2="33" />
                            </g>
                            <text x="140" y="48" font-size="13" fill="currentColor" text-anchor="middle">0</text>
                            <text x="165" y="48" font-size="13" fill="currentColor" text-anchor="middle">1</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $|x| < 3$ egyenlőtlenség megoldáshalmaza a $\\mathbf{]-3; 3[}$ nyílt intervallum (a $-3$ és $3$ végpontok nem tartoznak bele, ezért üres karikával jelöljük őket):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 280 55" style="max-width: 100%; height: auto; color: var(--text-main); width: 260px;">
                                    <defs>
                                        <marker id="arrow-2017maj-11-sol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                        </marker>
                                    </defs>
                                    <line x1="15" y1="28" x2="265" y2="28" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2017maj-11-sol)" />
                                    <g stroke="currentColor" stroke-width="1.3">
                                        <line x1="40" y1="23" x2="40" y2="33" />
                                        <line x1="65" y1="23" x2="65" y2="33" />
                                        <line x1="90" y1="23" x2="90" y2="33" />
                                        <line x1="115" y1="23" x2="115" y2="33" />
                                        <line x1="140" y1="23" x2="140" y2="33" />
                                        <line x1="165" y1="23" x2="165" y2="33" />
                                        <line x1="190" y1="23" x2="190" y2="33" />
                                        <line x1="215" y1="23" x2="215" y2="33" />
                                        <line x1="240" y1="23" x2="240" y2="33" />
                                    </g>
                                    <line x1="65" y1="28" x2="215" y2="28" stroke="currentColor" stroke-width="4" />
                                    <circle cx="65" cy="28" r="4.5" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                                    <circle cx="215" cy="28" r="4.5" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                                    <text x="65" y="48" font-size="12" fill="currentColor" text-anchor="middle">-3</text>
                                    <text x="140" y="48" font-size="13" fill="currentColor" text-anchor="middle">0</text>
                                    <text x="165" y="48" font-size="13" fill="currentColor" text-anchor="middle">1</text>
                                    <text x="215" y="48" font-size="12" fill="currentColor" text-anchor="middle">3</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy kockával kétszer egymás után dobunk. Adja meg annak a valószínűségét, hogy a két dobott szám összege $7$ lesz! Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Két kockadobásnál összesen $6 \\cdot 6 = 36$ egyenlő valószínűségű elemi esemény (számpár) lehetséges.</p>
                            <p>Ezek közül $6$ olyan dobáspár van, amelyben a számok összege $7$: $(1; 6)$, $(2; 5)$, $(3; 4)$, $(4; 3)$, $(5; 2)$ és $(6; 1)$.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{6}{36} = \\mathbf{\\frac{1}{6}} \\; (\\approx \\mathbf{0,167})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2021-maj-kozep-part1",
            year: 2021,
            season: "május",
            part: "I",
            title: "2021. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy számtani sorozat második tagja $8$, negyedik tagja $18$. Határozza meg a sorozat első tagját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számtani sorozat differenciája ($a_2 = 8$, $a_4 = 18$):</p>
                            <p>$$d = \\frac{a_4 - a_2}{2} = \\frac{18 - 8}{2} = 5$$</p>
                            <p>A sorozat első tagja:</p>
                            <p>$$a_1 = a_2 - d = 8 - 5 = \\mathbf{3}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Hányadik hatványra kell emelni a $2$-t, hogy $512$-t kapjunk? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $2^9 = 512$, a $2$-t a $\\mathbf{9.}$ hatványra kell emelni.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Legyen $A$ a pozitív, kétjegyű páros számok halmaza, és $B$ pedig a $40$-nél kisebb, $3$-mal osztható pozitív számok halmaza. Elemei felsorolásával adja meg az $A \\cap B$ halmazt! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $A \\cap B$ metszetbe azok a kétjegyű, $40$-nél kisebb pozitív egész számok tartoznak, amelyek $2$-vel és $3$-mal is oszthatók (vagyis $6$-nak a többszörösei):</p>
                            <p>$$\\mathbf{A \\cap B = \\{12; 18; 24; 30; 36\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy négyszög belső szögeinek aránya $1 : 2 : 3 : 4$. Hány fokos a négyszög legnagyobb szöge? Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje a négyszög legkisebb belső szögét $\\alpha$. Mivel egy négyszög belső szögeinek összege $360^\\circ$:</p>
                            <p>$$\\alpha + 2\\alpha + 3\\alpha + 4\\alpha = 360^\\circ \\implies 10\\alpha = 360^\\circ \\implies \\alpha = 36^\\circ$$</p>
                            <p>A négyszög legnagyobb szöge:</p>
                            <p>$$4\\alpha = 4 \\cdot 36^\\circ = \\mathbf{144^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Válassza ki az alábbiak közül az összes állítást, amely tagadása a következőnek! <em>(2 pont)</em></p>
                    <p>„Volt olyan nap a múlt héten, amikor esett az eső.”</p>
                    <ul style="list-style: none; padding-left: 1rem;">
                        <li><strong>A:</strong> A múlt héten minden nap esett az eső.</li>
                        <li><strong>B:</strong> A múlt héten egyik nap sem esett az eső.</li>
                        <li><strong>C:</strong> Nem volt olyan nap a múlt héten, amikor esett az eső.</li>
                        <li><strong>D:</strong> Volt olyan nap a múlt héten, amikor nem esett az eső.</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy egzisztenciális („volt olyan...”) állítás tagadása azt jelenti, hogy egyetlen napon sem teljesült a feltétel, amit a <strong>B</strong> és a <strong>C</strong> állítás egyaránt pontosan kifejez.</p>
                            <p>Helyes válasz: $\\mathbf{B \\text{ és } C}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy diákmunka-közvetítéssel foglalkozó cég $25$ állást hirdetett meg. Az állások órabérét és ezek gyakoriságát az alábbi táblázat tartalmazza. Adja meg a hirdetésekben szereplő órabérek terjedelmét, móduszát, mediánját és átlagát! <em>(4 pont)</em></p>
                    <div style="overflow-x: auto; margin: 0.75rem 0;">
                        <table style="border-collapse: collapse; text-align: center; width: 100%; max-width: 440px; margin: 0 auto;">
                            <tr>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">Órabér (Ft)</th>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">$1000$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">$1200$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">$1500$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">$1600$</td>
                            </tr>
                            <tr>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">Állások száma (db)</th>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">$9$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">$4$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">$5$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 10px;">$7$</td>
                            </tr>
                        </table>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>Terjedelem</strong> (a legnagyobb és a legkisebb érték különbsége): $1600 - 1000 = \\mathbf{600\\text{ Ft}}$</li>
                                <li><strong>Módusz</strong> (a leggyakoribb érték, $9$ előfordulással): $\\mathbf{1000\\text{ Ft}}$</li>
                                <li><strong>Medián</strong> (a $25$ sorba rendezett adat középső, $13.$ eleme): $\\mathbf{1200\\text{ Ft}}$</li>
                                <li><strong>Átlag</strong>: $\\frac{9 \\cdot 1000 + 4 \\cdot 1200 + 5 \\cdot 1500 + 7 \\cdot 1600}{25} = \\frac{32\\,500}{25} = \\mathbf{1300\\text{ Ft}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Ha egy egészségpénztári számlára befizetünk egy összeget, akkor abból először levonnak $6\\%$ működési költséget, és a fennmaradó összeget írják jóvá a számlán. Hány forintot írnak jóvá a számlán $150\\,000\\text{ Ft}$ befizetése esetén? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $6\\%$ működési költség levonása után a befizetett összeg $94\\%$-át ($0,94$-szeresét) írják jóvá:</p>
                            <p>$$150\\,000 \\cdot 0,94 = \\mathbf{141\\,000\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> A derékszögű koordinátarendszerben ábrázoltuk a valós számok halmazán értelmezett $f: x \\mapsto \\frac{2}{5}x + \\frac{8}{5}$ függvényt. Adjon meg egy olyan pontot a koordinátáival, amely illeszkedik a függvény grafikonjára! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Például $x = 1$ választásával a függvényérték $f(1) = \\frac{2}{5} \\cdot 1 + \\frac{8}{5} = \\frac{10}{5} = 2$, így a grafikonra illeszkedő egyik egész koordinátájú pont:</p>
                            <p>$$\\mathbf{(1; 2)} \\quad \\text{(vagy például } \\mathbf{(-4; 0)}, \\; \\mathbf{(6; 4)}\\text{)}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy szabályos sokszög egyik csúcsából behúztunk két átlót, így a sokszöget egy háromszögre, egy négyszögre és egy ötszögre bontottuk. Hány oldalú a szabályos sokszög? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két behúzott átló egyaránt kétszer szerepel a keletkező részek oldalai között, míg az eredeti sokszög oldalai egyszer. A részek oldalainak összege $3 + 4 + 5 = 12$, ebből levonva a két átló dupla számolását ($2 \\cdot 2 = 4$):</p>
                            <p>$$12 - 4 = \\mathbf{8}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(2 pont)</em></p>
                    <p>$$|x - 4| = 1$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az abszolút érték definíciója alapján két eset lehetséges:</p>
                            <p>$$x - 4 = 1 \\implies \\mathbf{x_1 = 5} \\qquad \\text{vagy} \\qquad x - 4 = -1 \\implies \\mathbf{x_2 = 3}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Adja meg a valós számok halmazán értelmezett $f(x) = 2 \\cdot \\sin(x + \\pi)$ függvény helyettesítési értékét, ha $x = \\frac{\\pi}{2}$! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Behelyettesítve az $x = \\frac{\\pi}{2}$ értéket:</p>
                            <p>$$f\\left(\\frac{\\pi}{2}\\right) = 2 \\cdot \\sin\\left(\\frac{\\pi}{2} + \\pi\\right) = 2 \\cdot \\sin\\left(\\frac{3\\pi}{2}\\right) = 2 \\cdot (-1) = \\mathbf{-2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> A háromjegyű pozitív egész számok közül véletlenszerűen kiválasztunk egyet. Mennyi annak a valószínűsége, hogy a kiválasztott szám számjegyei különbözők? Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A háromjegyű pozitív egész számoknál az első számjegy $9$-féle ($1\\text{–}9$), a második és harmadik számjegy egyaránt $10$-féle ($0\\text{–}9$) lehet. Az összes egyenlő valószínűségű eset száma:</p>
                            <p>$$9 \\cdot 10 \\cdot 10 = 900$$</p>
                            <p>Kedvező esetben mindhárom számjegy különböző: az első helyiértékre $9$ számjegy kerülhet, a másodikra a maradék $9$ (már a $0$ is), a harmadikra pedig a maradék $8$ számjegy választható. A kedvező esetek száma:</p>
                            <p>$$9 \\cdot 9 \\cdot 8 = 648$$</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{648}{900} = \\mathbf{\\frac{18}{25}} \\; (= \\mathbf{0,72})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2020-okt-kozep-part1",
            year: 2020,
            season: "október",
            part: "I",
            title: "2020. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adottak a következő halmazok: $A = \\{1; 3; 6; 10; 15\\}$; $B = \\{1; 4; 10; 20\\}$. Elemei felsorolásával adja meg az $A \\cap B$ és az $A \\setminus B$ halmazt! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz közös elemei (metszete), illetve az $A$-nak azon elemei, amelyek nincsenek benne $B$-ben (különbsége):</p>
                            <ul>
                                <li>$\\mathbf{A \\cap B = \\{1; 10\\}}$</li>
                                <li>$\\mathbf{A \\setminus B = \\{3; 6; 15\\}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Anna öt napon át egy $200\\text{ méter}$ hosszú futókörre jár futni. Az első nap $5$ kört fut, majd a második naptól kezdve minden nap $1$ körrel többet fut, mint az előző napon. Hány métert fut Anna összesen az öt nap alatt? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A futott körök száma az egyes napokon: $5 + 6 + 7 + 8 + 9 = 35\\text{ kör}$.</p>
                            <p>Mivel egy kör $200\\text{ m}$ hosszú, Anna összesen:</p>
                            <p>$$35 \\cdot 200 = \\mathbf{7000\\text{ métert}} \\text{ fut.}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Milyen számjegyet írjunk az $x$ helyére, hogy a $\\overline{202x}$ négyjegyű szám osztható legyen $12$-vel? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy szám pontosan akkor osztható $12$-vel, ha $3$-mal és $4$-gyel is osztható:</p>
                            <ul>
                                <li>A $4$-gyel való oszthatósághoz az utolsó két jegyből álló $\\overline{2x}$ számnak oszthatónak kell lennie $4$-gyel, így $x \\in \\{0; 4; 8\\}$.</li>
                                <li>A $3$-mal való oszthatósághoz a számjegyek összegének ($2 + 0 + 2 + x = 4 + x$) oszthatónak kell lennie $3$-mal, ami ezek közül csak $x = 8$ esetén teljesül ($4 + 8 = 12$).</li>
                            </ul>
                            <p>Megoldás: $\\mathbf{x = 8}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Az alábbi számok közül melyik az, amelyik $2^{100}$ kétszeresével egyenlő? <em>(2 pont)</em></p>
                    <p>$$2^{200} \\qquad 2^{101} \\qquad 2^{102} \\qquad 4^{100}$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Azonos alapú hatványok szorzásakor a kitevők összeadódnak:</p>
                            <p>$$2 \\cdot 2^{100} = 2^1 \\cdot 2^{100} = 2^{1 + 100} = \\mathbf{2^{101}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Az egyik héten a következő számokat húzták ki az ötös lottón: $16$, $24$, $36$, $54$, $81$. Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ul style="list-style: none; padding-left: 1rem;">
                        <li><strong>A:</strong> A héten kihúzott öt lottószám mindegyike osztható $3$-mal.</li>
                        <li><strong>B:</strong> A héten kihúzott öt lottószám közül három négyzetszám.</li>
                        <li><strong>C:</strong> A héten kihúzott öt lottószám tekinthető egy mértani sorozat első öt tagjának.</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: hamis</strong> (a $16$ nem osztható $3$-mal).</li>
                                <li><strong>B: igaz</strong> (a $16 = 4^2$, a $36 = 6^2$ és a $81 = 9^2$ négyzetszámok).</li>
                                <li><strong>C: igaz</strong> (a sorozat hányadosa $q = \\frac{24}{16} = \\frac{36}{24} = \\frac{54}{36} = \\frac{81}{54} = 1,5$).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adott a valós számok halmazán értelmezett $f$ függvény: $f(x) = 10^{\\frac{x}{4}}$. <em>(3 pont)</em></p>
                    <ol type="a">
                        <li>Határozza meg $f(12)$ értékét!</li>
                        <li>Adja meg azt az $x$ valós számot, amelyre $f(x) = 100$!</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ol type="a">
                                <li>Behelyettesítve az $x = 12$ értéket: $f(12) = 10^{\\frac{12}{4}} = 10^3 = \\mathbf{1000}$.</li>
                                <li>Mivel $100 = 10^2$, így $10^{\\frac{x}{4}} = 10^2 \\implies \\frac{x}{4} = 2 \\implies \\mathbf{x = 8}$.</li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy $15\\,000\\text{ Ft}$-os termék árát a kereskedő október végén $25\\%$-kal felemelte. Hány százalékos „kedvezménnyel” adja a terméket a november végi leárazáskor, ha ekkor újra $15\\,000\\text{ Ft}$-os áron hirdeti? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $25\\%$-os emelés után a termék ára:</p>
                            <p>$$15\\,000 \\cdot 1,25 = 18\\,750\\text{ Ft}$$</p>
                            <p>A leárazott $15\\,000\\text{ Ft}$-os ár a megemelt árnak</p>
                            <p>$$\\frac{15\\,000}{18\\,750} = 0,8 = 80\\%\\text{-a,}$$</p>
                            <p>tehát $\\mathbf{20\\%}$-os kedvezménnyel adja a terméket a kereskedő november végén.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy $b$ élhosszúságú kocka felszíne $13,5\\text{ cm}^2$. Mekkora a felszíne egy $2b$ élhosszúságú kockának? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két kocka hasonló, a hasonlóság aránya $\\lambda = 2$. Mivel hasonló testek felszínének aránya a hasonlóság arányának négyzetével ($\lambda^2 = 4$) egyenlő, a kétszeres élhosszúságú kocka felszíne:</p>
                            <p>$$A = 4 \\cdot 13,5 = \\mathbf{54\\text{ cm}^2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Hány különböző hatjegyű szám készíthető két darab $2$-es és négy darab $4$-es számjegy felhasználásával? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hat helyiérték közül ki kell választani azt a kettőt, ahová a $2$-es számjegyek kerülnek (a többi négy helyre automatikusan $4$-es kerül):</p>
                            <p>$$\\binom{6}{2} = \\frac{6!}{2! \\cdot 4!} = \\frac{6 \\cdot 5}{2} = \\mathbf{15}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adott a $[-2; 2]$ zárt intervallumon értelmezett $x \\mapsto x^2 - 1$ függvény. <em>(4 pont)</em></p>
                    <ol type="a">
                        <li>Határozza meg a függvény értékkészletét!</li>
                        <li>Adja meg a függvény zérushelyeit!</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ol type="a">
                                <li>A $[-2; 2]$ intervallumon a függvény minimumát az $x = 0$ helyen veszi fel ($f(0) = -1$), maximumát pedig az intervallum végpontjaiban ($f(-2) = f(2) = 3$). A folytonosság miatt az értékkészlet: $\\mathbf{[-1; 3]}$.</li>
                                <li>Az $x^2 - 1 = 0$ egyenlet megoldásai a $[-2; 2]$ értelmezési tartományban: $\\mathbf{-1 \\text{ és } 1}$.</li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Négy osztálytárs megmérte, hogy hány perc alatt érnek be kedden reggel az iskolába. A kapott adatok: $38$, $30$, $26$, $26$. Számítsa ki az időtartamok átlagát és szórását! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az adatok átlaga:</p>
                            <p>$$\\bar{x} = \\frac{38 + 30 + 26 + 26}{4} = \\frac{120}{4} = \\mathbf{30\\text{ perc}}$$</p>
                            <p>Az adatok szórása:</p>
                            <p>$$\\sigma = \\sqrt{\\frac{(38 - 30)^2 + (30 - 30)^2 + 2 \\cdot (26 - 30)^2}{4}} = \\sqrt{\\frac{64 + 0 + 32}{4}} = \\sqrt{24} \\approx \\mathbf{4,9\\text{ perc}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Két szabályos dobókockával egyszerre dobva mennyi annak a valószínűsége, hogy két különböző számot dobunk? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az összes egyenlő valószínűségű eset száma $6 \\cdot 6 = 36$. Ebből $6$ esetben dobunk két egyforma számot, így a kedvező esetek száma $36 - 6 = 30$.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{30}{36} = \\mathbf{\\frac{5}{6}} \\; (\\approx \\mathbf{0,833})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2020-maj-kozep-part1",
            year: 2020,
            season: "május",
            part: "I",
            title: "2020. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy téglatest egy csúcsból kiinduló három élének hossza: $3\\text{ dm}$, $2\\text{ dm}$ és $2,5\\text{ dm}$. Hány négyzetdeciméter a test felszíne? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A téglatest felszíne ($a = 3$, $b = 2$, $c = 2,5$):</p>
                            <p>$$A = 2(ab + ac + bc) = 2 \\cdot (3 \\cdot 2 + 3 \\cdot 2,5 + 2 \\cdot 2,5) = 2 \\cdot (6 + 7,5 + 5) = 2 \\cdot 18,5 = \\mathbf{37\\text{ dm}^2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Az alábbi ábra egy érettségiző évfolyam diákjainak a halmazát szemlélteti. $A$ jelöli az angol nyelvből, $B$ a biológiából, $F$ pedig a fizikából érettségiző diákok halmazát. Színezze be az ábrának azt a részét, amely azon diákok halmazát jelöli, akik angol nyelvből és biológiából érettségiznek, de fizikából nem! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 240 205" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                            <rect x="10" y="10" width="220" height="185" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                            <circle cx="95" cy="78" r="46" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <circle cx="145" cy="78" r="46" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <circle cx="120" cy="122" r="46" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <text x="46" y="42" font-size="16" font-style="italic" fill="currentColor" text-anchor="end">A</text>
                            <text x="194" y="42" font-size="16" font-style="italic" fill="currentColor" text-anchor="start">F</text>
                            <text x="120" y="185" font-size="16" font-style="italic" fill="currentColor" text-anchor="middle">B</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A keresett halmaz $(A \\cap B) \\setminus F$, azaz az $A$ és $B$ körök közös részének $F$-en kívül eső tartománya:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 240 205" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                                    <defs>
                                        <clipPath id="clip-A-2020maj">
                                            <circle cx="95" cy="78" r="46" />
                                        </clipPath>
                                        <mask id="mask-not-F-2020maj">
                                            <rect x="0" y="0" width="240" height="205" fill="white" />
                                            <circle cx="145" cy="78" r="46" fill="black" />
                                        </mask>
                                    </defs>
                                    <rect x="10" y="10" width="220" height="185" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                                    <g clip-path="url(#clip-A-2020maj)" mask="url(#mask-not-F-2020maj)">
                                        <circle cx="120" cy="122" r="46" fill="currentColor" fill-opacity="0.35" />
                                    </g>
                                    <circle cx="95" cy="78" r="46" fill="none" stroke="currentColor" stroke-width="1.8" />
                                    <circle cx="145" cy="78" r="46" fill="none" stroke="currentColor" stroke-width="1.8" />
                                    <circle cx="120" cy="122" r="46" fill="none" stroke="currentColor" stroke-width="1.8" />
                                    <text x="46" y="42" font-size="16" font-style="italic" fill="currentColor" text-anchor="end">A</text>
                                    <text x="194" y="42" font-size="16" font-style="italic" fill="currentColor" text-anchor="start">F</text>
                                    <text x="120" y="185" font-size="16" font-style="italic" fill="currentColor" text-anchor="middle">B</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> A $2$ hányadik hatványával egyenlő az alábbi kifejezés? <em>(2 pont)</em></p>
                    <p>$$\\frac{2^7 \\cdot (2^3)^4}{2^5}$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hatványozás azonosságait alkalmazva:</p>
                            <p>$$\\frac{2^7 \\cdot (2^3)^4}{2^5} = \\frac{2^7 \\cdot 2^{12}}{2^5} = \\frac{2^{19}}{2^5} = 2^{14}$$</p>
                            <p>A $2$-nek a $\\mathbf{14.}$ hatványával egyenlő.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy nemzetközi konferencia $5$ résztvevője áll egy asztal körül a kávészünetben (jelölje őket $A$, $B$, $C$, $D$, illetve $E$). Tudjuk, hogy $A$ ismer mindenkit az asztalnál. $B$ nem ismeri $E$-t, de a többieket ismeri. $C$ két résztvevőt ismer, $D$ pedig hármat. Ábrázolja az ötfős társaság tagjai közötti ismeretségeket egy gráffal, és adja meg, hogy kiket ismer az asztalnál az $E$-vel jelölt személy! (Minden ismeretség kölcsönös.) <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 205" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <circle cx="72" cy="162" r="3.5" fill="currentColor" />
                            <circle cx="148" cy="162" r="3.5" fill="currentColor" />
                            <circle cx="172" cy="88" r="3.5" fill="currentColor" />
                            <circle cx="110" cy="40" r="3.5" fill="currentColor" />
                            <circle cx="48" cy="88" r="3.5" fill="currentColor" />
                            <text x="62" y="178" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">A</text>
                            <text x="158" y="178" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">B</text>
                            <text x="183" y="92" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">C</text>
                            <text x="110" y="27" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">D</text>
                            <text x="37" y="92" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">E</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>$A$ mindenkit ismer ($AB$, $AC$, $AD$, $AE$ élek). $B$ a többieket ismeri $E$ kivételével ($BA$, $BC$, $BD$ élek). Ezzel $C$-nek már megvan mindkét ismerőse ($A$ és $B$), így $C$ nem ismeri sem $D$-t, sem $E$-t. Mivel $D$-nek három ismerőse van, $A$ és $B$ mellett a harmadik ismerőse csak $E$ lehet ($DE$ él).</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 220 205" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                                    <g stroke="currentColor" stroke-width="1.6">
                                        <line x1="72" y1="162" x2="148" y2="162" />
                                        <line x1="72" y1="162" x2="172" y2="88" />
                                        <line x1="72" y1="162" x2="110" y2="40" />
                                        <line x1="72" y1="162" x2="48" y2="88" />
                                        <line x1="148" y1="162" x2="172" y2="88" />
                                        <line x1="148" y1="162" x2="110" y2="40" />
                                        <line x1="110" y1="40" x2="48" y2="88" />
                                    </g>
                                    <circle cx="72" cy="162" r="4" fill="currentColor" />
                                    <circle cx="148" cy="162" r="4" fill="currentColor" />
                                    <circle cx="172" cy="88" r="4" fill="currentColor" />
                                    <circle cx="110" cy="40" r="4" fill="currentColor" />
                                    <circle cx="48" cy="88" r="4" fill="currentColor" />
                                    <text x="62" y="178" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">A</text>
                                    <text x="158" y="178" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">B</text>
                                    <text x="183" y="92" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">C</text>
                                    <text x="110" y="27" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">D</text>
                                    <text x="37" y="92" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">E</text>
                                </svg>
                            </div>
                            <p>$E$ ismerősei: $\\mathbf{A \\text{ és } D}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ul style="list-style: none; padding-left: 1rem;">
                        <li><strong>A:</strong> Ha egy pozitív egész szám osztója $24$-nek, akkor osztója $12$-nek is.</li>
                        <li><strong>B:</strong> Ha egy pozitív egész szám osztható $12$-vel, akkor osztható $6$-tal is.</li>
                        <li><strong>C:</strong> Ha egy pozitív egész szám osztható $2$-vel és $4$-gyel, akkor osztható $8$-cal is.</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: hamis</strong> (például a $8$ osztója $24$-nek, de nem osztója $12$-nek).</li>
                                <li><strong>B: igaz</strong> (mivel $6$ osztója $12$-nek, minden $12$-vel osztható szám $6$-tal is osztható).</li>
                                <li><strong>C: hamis</strong> (például a $4$ osztható $2$-vel és $4$-gyel is, de nem osztható $8$-cal).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Ábrázolja a $[-1; 2]$ intervallumon értelmezett $x \\mapsto (x - 1)^2$ függvényt! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 280 260" style="max-width: 100%; height: auto; color: var(--text-main); width: 260px;">
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.9" stroke-dasharray="3,2">
                                <line x1="20" y1="30" x2="250" y2="30" />
                                <line x1="20" y1="56" x2="250" y2="56" />
                                <line x1="20" y1="82" x2="250" y2="82" />
                                <line x1="20" y1="108" x2="250" y2="108" />
                                <line x1="20" y1="160" x2="250" y2="160" />
                                <line x1="20" y1="186" x2="250" y2="186" />
                                <line x1="20" y1="212" x2="250" y2="212" />
                                <line x1="20" y1="238" x2="250" y2="238" />
                                <line x1="34" y1="20" x2="34" y2="245" />
                                <line x1="60" y1="20" x2="60" y2="245" />
                                <line x1="86" y1="20" x2="86" y2="245" />
                                <line x1="138" y1="20" x2="138" y2="245" />
                                <line x1="164" y1="20" x2="164" y2="245" />
                                <line x1="190" y1="20" x2="190" y2="245" />
                                <line x1="216" y1="20" x2="216" y2="245" />
                                <line x1="242" y1="20" x2="242" y2="245" />
                            </g>
                            <line x1="20" y1="134" x2="254" y2="134" stroke="currentColor" stroke-width="1.5" />
                            <line x1="112" y1="245" x2="112" y2="18" stroke="currentColor" stroke-width="1.5" />
                            <polygon points="258,134 250,130.5 250,137.5" fill="currentColor" />
                            <polygon points="112,14 108.5,22 115.5,22" fill="currentColor" />
                            <line x1="138" y1="130" x2="138" y2="138" stroke="currentColor" stroke-width="1.3" />
                            <line x1="108" y1="108" x2="116" y2="108" stroke="currentColor" stroke-width="1.3" />
                            <text x="138" y="150" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                            <text x="103" y="112" font-size="12" fill="currentColor" text-anchor="end">1</text>
                            <text x="252" y="149" font-size="13" font-style="italic" fill="currentColor">x</text>
                            <text x="102" y="22" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">y</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikon az $x \\mapsto x^2$ normálparabola $1$ egységgel jobbra tolt képének $[-1; 2]$ intervallumra eső íve, tengelypontja $(1; 0)$, végpontjai $(-1; 4)$ és $(2; 1)$:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 280 260" style="max-width: 100%; height: auto; color: var(--text-main); width: 260px;">
                                    <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.9" stroke-dasharray="3,2">
                                        <line x1="20" y1="30" x2="250" y2="30" />
                                        <line x1="20" y1="56" x2="250" y2="56" />
                                        <line x1="20" y1="82" x2="250" y2="82" />
                                        <line x1="20" y1="108" x2="250" y2="108" />
                                        <line x1="20" y1="160" x2="250" y2="160" />
                                        <line x1="20" y1="186" x2="250" y2="186" />
                                        <line x1="20" y1="212" x2="250" y2="212" />
                                        <line x1="20" y1="238" x2="250" y2="238" />
                                        <line x1="34" y1="20" x2="34" y2="245" />
                                        <line x1="60" y1="20" x2="60" y2="245" />
                                        <line x1="86" y1="20" x2="86" y2="245" />
                                        <line x1="138" y1="20" x2="138" y2="245" />
                                        <line x1="164" y1="20" x2="164" y2="245" />
                                        <line x1="190" y1="20" x2="190" y2="245" />
                                        <line x1="216" y1="20" x2="216" y2="245" />
                                        <line x1="242" y1="20" x2="242" y2="245" />
                                    </g>
                                    <line x1="20" y1="134" x2="254" y2="134" stroke="currentColor" stroke-width="1.5" />
                                    <line x1="112" y1="245" x2="112" y2="18" stroke="currentColor" stroke-width="1.5" />
                                    <polygon points="258,134 250,130.5 250,137.5" fill="currentColor" />
                                    <polygon points="112,14 108.5,22 115.5,22" fill="currentColor" />
                                    <line x1="138" y1="130" x2="138" y2="138" stroke="currentColor" stroke-width="1.3" />
                                    <line x1="108" y1="108" x2="116" y2="108" stroke="currentColor" stroke-width="1.3" />
                                    <text x="138" y="150" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                                    <text x="103" y="112" font-size="12" fill="currentColor" text-anchor="end">1</text>
                                    <text x="252" y="149" font-size="13" font-style="italic" fill="currentColor">x</text>
                                    <text x="102" y="22" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">y</text>
                                    <path d="M 86 30 Q 138 238 164 108" fill="none" stroke="currentColor" stroke-width="2.4" />
                                    <circle cx="86" cy="30" r="3.5" fill="currentColor" />
                                    <circle cx="112" cy="108" r="3" fill="currentColor" />
                                    <circle cx="138" cy="134" r="3" fill="currentColor" />
                                    <circle cx="164" cy="108" r="3.5" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy több száz fős gimnázium diákjai életkorának eloszlását mutatja az alábbi kördiagram. Állapítsa meg a diákok életkorának terjedelmét, móduszát és mediánját! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 320 265" style="max-width: 100%; height: auto; color: var(--text-main); width: 290px;">
                            <circle cx="160" cy="135" r="85" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                            <g stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2">
                                <line x1="160" y1="135" x2="160" y2="50" />
                                <line x1="160" y1="135" x2="225.5" y2="80.9" />
                                <line x1="160" y1="135" x2="236.9" y2="171.2" />
                                <line x1="160" y1="135" x2="144.0" y2="218.5" />
                                <line x1="160" y1="135" x2="75.3" y2="129.7" />
                                <line x1="160" y1="135" x2="94.5" y2="80.9" />
                                <line x1="160" y1="135" x2="128.7" y2="56.0" />
                            </g>
                            <circle cx="160" cy="135" r="2.2" fill="currentColor" />
                            <g font-size="12.5" fill="currentColor" text-anchor="middle">
                                <text x="184" y="92">14%</text>
                                <text x="208" y="132">18%</text>
                                <text x="182" y="182">21%</text>
                                <text x="122" y="168">23%</text>
                                <text x="108" y="116">10%</text>
                                <text x="125" y="90">8%</text>
                                <text x="148" y="78">6%</text>
                            </g>
                            <g font-size="12.5" fill="currentColor">
                                <text x="208" y="42" text-anchor="start">14 év</text>
                                <text x="255" y="128" text-anchor="start">15 év</text>
                                <text x="205" y="242" text-anchor="start">16 év</text>
                                <text x="95" y="226" text-anchor="end">17 év</text>
                                <text x="68" y="102" text-anchor="end">18 év</text>
                                <text x="98" y="56" text-anchor="end">19 év</text>
                                <text x="142" y="34" text-anchor="middle">20 év</text>
                            </g>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>Terjedelem</strong> (a legidősebb és legfiatalabb életkor különbsége): $20 - 14 = \\mathbf{6\\text{ év}}$</li>
                                <li><strong>Módusz</strong> (a legnagyobb relatív gyakoriságú, $23\\%$-os életkor): $\\mathbf{17\\text{ év}}$</li>
                                <li><strong>Medián</strong> (a növekvő sorrendben $50\\%$-os határnál lévő adat, mivel $14\\% + 18\\% = 32\\% < 50\\%$, de $32\\% + 21\\% = 53\\% > 50\\%$): $\\mathbf{16\\text{ év}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Hány olyan egész szám van, amelynek az abszolút értéke kisebb $6$-nál? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A feltételnek megfelelő egész számok: $-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5$. Ezek darabszáma: $\\mathbf{11}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Tudjuk, hogy az $\\frac{5}{7} = 0,\\dot{7}1428\\dot{5}$ végtelen szakaszos tizedes tört. Adja meg a tizedesvessző utáni századik számjegyet! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A szakasz hossza $6$ számjegy ($714285$). A $100$-at $6$-tal elosztva ($100 = 16 \\cdot 6 + 4$) a maradék $4$, így a $96.$ számjegy az $5$, a $100.$ számjegy pedig a szakasz negyedik számjegye.</p>
                            <p>A kérdezett számjegy: $\\mathbf{2}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy háromszög $11\\text{ cm}$ hosszú oldalával szemközti szöge $45^\\circ$-os. Ennek a háromszögnek van egy $122^\\circ$-os szöge is. Hány $\\text{cm}$ hosszú a háromszög $122^\\circ$-os szögével szemközti oldala? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje a keresett oldal hosszát $a$. A szinusztételt felírva a háromszögre:</p>
                            <p>$$\\frac{a}{11} = \\frac{\\sin 122^\\circ}{\\sin 45^\\circ} \\implies a = 11 \\cdot \\frac{\\sin 122^\\circ}{\\sin 45^\\circ} \\approx \\mathbf{13,2\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy mértani sorozat első tagja $\\frac{1}{2}$, második tagja $3$. Határozza meg a sorozat harmadik tagját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat hányadosa $q = \\frac{a_2}{a_1} = \\frac{3}{0,5} = 6$, így a harmadik tag:</p>
                            <p>$$a_3 = a_2 \\cdot q = 3 \\cdot 6 = \\mathbf{18}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy szabályos dobókockával háromszor dobunk, majd a dobott számokat (a dobások sorrendjében) balról jobbra egymás mellé írjuk. Így egy háromjegyű számot kapunk. Mennyi a valószínűsége annak, hogy a kapott háromjegyű szám $500$-nál nagyobb lesz? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az összes egyenlő valószínűségű eset száma $6^3 = 216$.</p>
                            <p>A kapott háromjegyű szám akkor lesz $500$-nál nagyobb, ha az első dobás $5$ vagy $6$ ($2$ lehetőség), míg a második és harmadik dobás tetszőleges ($6\\text{–}6$ lehetőség), így a kedvező esetek száma $2 \\cdot 6 \\cdot 6 = 72$.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{72}{216} = \\mathbf{\\frac{1}{3}} \\; (\\approx \\mathbf{0,333})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2019-okt-kozep-part1",
            year: 2019,
            season: "október",
            part: "I",
            title: "2019. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Rajzoljon egy olyan hatpontú gráfot, amelyben a pontok fokszámának összege $14$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kézfogás-tétel alapján a fokszámok összege az élek számának kétszerese, így egy $6$ csúcsú, $\\frac{14}{2} = 7$ élű gráfot kell rajzolnunk (például egy $6$ csúcsú kör és egy átló):</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 220 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                                    <g stroke="currentColor" stroke-width="1.6">
                                        <line x1="110" y1="25" x2="175" y2="62" />
                                        <line x1="175" y1="62" x2="175" y2="128" />
                                        <line x1="175" y1="128" x2="110" y2="165" />
                                        <line x1="110" y1="165" x2="45" y2="128" />
                                        <line x1="45" y1="128" x2="45" y2="62" />
                                        <line x1="45" y1="62" x2="110" y2="25" />
                                        <line x1="110" y1="25" x2="110" y2="165" />
                                    </g>
                                    <circle cx="110" cy="25" r="4" fill="currentColor" />
                                    <circle cx="175" cy="62" r="4" fill="currentColor" />
                                    <circle cx="175" cy="128" r="4" fill="currentColor" />
                                    <circle cx="110" cy="165" r="4" fill="currentColor" />
                                    <circle cx="45" cy="128" r="4" fill="currentColor" />
                                    <circle cx="45" cy="62" r="4" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Sorolja fel az $A = \\{x, y, z\\}$ halmaz összes részhalmazát! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A három elemű halmaznak $2^3 = 8$ részhalmaza van:</p>
                            <p>$$\\mathbf{\\emptyset, \\; \\{x\\}, \\; \\{y\\}, \\; \\{z\\}, \\; \\{x, y\\}, \\; \\{x, z\\}, \\; \\{y, z\\}, \\; \\{x, y, z\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> A $b$-nek hányadik hatványával egyenlő a következő műveletsor eredménye? <em>(2 pont)</em></p>
                    <p>$$\\frac{(b^2)^5 \\cdot b^3}{b} \\qquad (b \\neq 0)$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hatványozás azonosságait alkalmazva:</p>
                            <p>$$\\frac{(b^2)^5 \\cdot b^3}{b} = \\frac{b^{10} \\cdot b^3}{b^1} = \\frac{b^{13}}{b^1} = b^{12}$$</p>
                            <p>A $b$-nek a $\\mathbf{12.}$ hatványával egyenlő.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy $15\\,000\\text{ Ft}$-os cipő ára egy árleszállítás során $9750\\text{ Ft}$-ra csökkent. Hány százalékkal csökkentették az eredeti árat? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az árcsökkenés mértéke $15\\,000 - 9750 = 5250\\text{ Ft}$, az eredeti árhoz viszonyítva:</p>
                            <p>$$\\frac{5250}{15\\,000} = 0,35 = \\mathbf{35\\%}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Adjon meg egy olyan összetett számot, amely relatív prím a $6$-hoz! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $6 = 2 \\cdot 3$, olyan összetett számot keresünk, amelynek prímtényezői között nem szerepel sem a $2$, sem a $3$ (legnagyobb közös osztójuk $1$).</p>
                            <p>Ilyen szám például a $\\mathbf{25}$ (vagy a $35$, $49$, $55$ stb.).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Válassza ki az alább felsorolt, a valós számok halmazán értelmezett függvények közül a páros függvényeket! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>$a(x) = 3x^2$</li>
                        <li>$b(x) = x^3$</li>
                        <li>$c(x) = |x|$</li>
                        <li>$d(x) = 4x + 2$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy valós számokon értelmezett $f$ függvény páros, ha minden $x \\in \\mathbb{R}$-re $f(-x) = f(x)$ teljesül:</p>
                            <ul>
                                <li>$a(-x) = 3(-x)^2 = 3x^2 = a(x)$ — páros</li>
                                <li>$b(-x) = (-x)^3 = -x^3 \\neq b(x)$ — nem páros (páratlan)</li>
                                <li>$c(-x) = |-x| = |x| = c(x)$ — páros</li>
                                <li>$d(-x) = -4x + 2 \\neq d(x)$ — nem páros</li>
                            </ul>
                            <p>A páros függvények betűjele: $\\mathbf{A, \\; C}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy mértani sorozat első tagja $6$, negyedik tagja $48$. Adja meg a sorozat harmadik tagját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat negyedik tagja $a_4 = a_1 \\cdot q^3$, ahonnan:</p>
                            <p>$$48 = 6 \\cdot q^3 \\implies q^3 = 8 \\implies q = 2$$</p>
                            <p>A sorozat harmadik tagja:</p>
                            <p>$$a_3 = a_1 \\cdot q^2 = 6 \\cdot 2^2 = \\mathbf{24}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az $ABC$ háromszög $AB$ oldala $2$ egység, $BC$ oldala $3$ egység hosszú. Ez a két oldal $120^\\circ$-os szöget zár be egymással. Számítsa ki a háromszög $AC$ oldalának hosszát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A koszinusztételt alkalmazva az $AC$ oldalra:</p>
                            <p>$$AC = \\sqrt{2^2 + 3^2 - 2 \\cdot 2 \\cdot 3 \\cdot \\cos 120^\\circ} = \\sqrt{4 + 9 - 12 \\cdot (-0,5)} = \\sqrt{19} \\approx \\mathbf{4,36\\text{ egység}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy egyenes egyenlete: $2x + 5y = 18$. Adja meg az egyenes meredekségét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az egyenes egyenletét $y$-ra rendezve ($y = mx + b$ alakba hozva):</p>
                            <p>$$5y = -2x + 18 \\implies y = -\\frac{2}{5}x + \\frac{18}{5}$$</p>
                            <p>Az egyenes meredeksége: $\\mathbf{-\\frac{2}{5}} = \\mathbf{-0,4}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy téglatest alakú akvárium belső méretei: hosszúsága $50\\text{ cm}$, szélessége $20\\text{ cm}$, magassága $25\\text{ cm}$. Hány centiméterre lesz a víz szintje az akvárium felső szélétől, ha beletöltenek $19\\text{ liter}$ vizet? Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A betöltött víz térfogata $V = 19\\text{ liter} = 19\\,000\\text{ cm}^3$, az akvárium alapterülete pedig $T_a = 50 \\cdot 20 = 1000\\text{ cm}^2$.</p>
                            <p>A víz magassága az akváriumban:</p>
                            <p>$$m = \\frac{V}{T_a} = \\frac{19\\,000}{1000} = 19\\text{ cm}$$</p>
                            <p>A víz szintje az akvárium felső szélétől $25 - 19 = \\mathbf{6\\text{ cm}}$-re lesz.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Az $A = \\{-13; -5; 29\\}$ és a $B = \\{-17; 0; 1; 4\\}$ halmazokból véletlenszerűen kiválasztunk egy-egy számot. Határozza meg annak a valószínűségét, hogy a két kiválasztott szám szorzata negatív lesz! Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az összes egyenlő valószínűségű kiválasztás száma $3 \\cdot 4 = 12$.</p>
                            <p>A szorzat akkor negatív, ha az egyik halmazból negatív, a másikból pozitív számot választunk. A kedvező számpárok: $(-13; 1)$, $(-13; 4)$, $(-5; 1)$, $(-5; 4)$ és $(29; -17)$, összesen $5$ eset.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\mathbf{\\frac{5}{12}} \\; (\\approx \\mathbf{0,417})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Samunak ebben az évben egy $2$-es, két $3$-as, egy $4$-es és négy $5$-ös osztályzata volt matematikából. Adja meg Samu matematika jegyeinek átlagát és szórását! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $8$ darab osztályzat átlaga:</p>
                            <p>$$\\bar{x} = \\frac{1 \\cdot 2 + 2 \\cdot 3 + 1 \\cdot 4 + 4 \\cdot 5}{8} = \\frac{32}{8} = \\mathbf{4}$$</p>
                            <p>A jegyek szórása:</p>
                            <p>$$s = \\sqrt{\\frac{1 \\cdot (2 - 4)^2 + 2 \\cdot (3 - 4)^2 + 1 \\cdot (4 - 4)^2 + 4 \\cdot (5 - 4)^2}{8}} = \\sqrt{\\frac{4 + 2 + 0 + 4}{8}} = \\sqrt{1,25} \\approx \\mathbf{1,12}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2019-maj-kozep-part1",
            year: 2019,
            season: "május",
            part: "I",
            title: "2019. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(2 pont)</em></p>
                    <p>$$x^2 - 2x - 8 = 0$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A másodfokú egyenlet megoldóképletét alkalmazva (vagy szorzattá alakítva: $(x - 4)(x + 2) = 0$):</p>
                            <p>$$x_{1,2} = \\frac{2 \\pm \\sqrt{(-2)^2 - 4 \\cdot 1 \\cdot (-8)}}{2} = \\frac{2 \\pm \\sqrt{36}}{2} = \\frac{2 \\pm 6}{2}$$</p>
                            <p>Az egyenlet megoldásai: $\\mathbf{x_1 = -2}$ és $\\mathbf{x_2 = 4}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy háromszög belső szögeinek aránya $2 : 3 : 7$. Hány fokos a háromszög legkisebb szöge? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A háromszög belső szögeinek összege $180^\\circ$, így $2x + 3x + 7x = 180^\\circ$, azaz $12x = 180^\\circ \\implies x = 15^\\circ$.</p>
                            <p>A legkisebb szög nagysága: $2 \\cdot 15^\\circ = \\mathbf{30^\\circ}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy üdítőital címkéjén az olvasható, hogy egy pohár ($250\\text{ ml}$) üdítő elfogyasztásával $12\\text{ g}$ cukrot viszünk a szervezetünkbe, és ez a mennyiség az ajánlott napi maximális cukorbevitel $30\\%$-a. Hány gramm az ajánlott napi maximális cukorbevitel? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha az ajánlott napi maximális cukorbevitel $x$ gramm, akkor $0,3x = 12$, ahonnan:</p>
                            <p>$$x = \\frac{12}{0,3} = \\mathbf{40\\text{ g}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Adottak a következő halmazok:</p>
                    <p>$$A = \\{2; 3; 5; 7; 11; 13; 17; 19\\}, \\quad B = \\{1; 4; 7; 10; 13; 16; 19\\}, \\quad C = \\{1; 2; 3; 5; 8; 13\\}.$$</p>
                    <p>Elemei felsorolásával adja meg a $C \\setminus A$ és az $(A \\cup B) \\cap C$ halmazt! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $C \\setminus A$ halmazba a $C$-nek azok az elemei tartoznak, amelyek nincsenek benne $A$-ban:</p>
                            <p>$$C \\setminus A = \\mathbf{\\{1; 8\\}}$$</p>
                            <p>Az $A \\cup B = \\{1; 2; 3; 4; 5; 7; 10; 11; 13; 16; 17; 19\\}$ és a $C$ halmaz közös elemei:</p>
                            <p>$$(A \\cup B) \\cap C = \\mathbf{\\{1; 2; 3; 5; 13\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy ötpontú gráfnak $7$ éle van. Mennyi a gráfban a csúcsok fokszámának összege? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Minden él két végpontjában $1\\text{–}1$-gyel növeli a fokszámot, így a csúcsok fokszámának összege az élek számának kétszerese:</p>
                            <p>$$2 \\cdot 7 = \\mathbf{14}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Négy gombóc fagylaltot vásárolunk tölcsérbe: egy csokoládét, egy vaníliát, egy puncsot és egy eperízűt. Hányféle olyan sorrendje lehetséges ennek a négy gombócnak, amelynél nem a csokoládé a legalsó? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A legalsó helyre a csokoládé kivételével $3$ íz közül választhatunk, a maradék három helyre pedig a többi íz $3! = 6$-féle sorrendben kerülhet:</p>
                            <p>$$3 \\cdot 3! = 3 \\cdot 6 = \\mathbf{18}$$</p>
                            <p><em>(Másképpen: az összes $4! = 24$ sorrendből kivonjuk azt a $3! = 6$ esetet, amikor a csokoládé van alul: $24 - 6 = 18$.)</em></p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Az $ABCDEF$ szabályos hatszögben $\\mathbf{b} = \\overrightarrow{AB}$ és $\\mathbf{f} = \\overrightarrow{AF}$. Fejezze ki a $\\mathbf{b}$ és $\\mathbf{f}$ vektorok segítségével az $\\overrightarrow{AD}$ vektort! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 240 205" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                            <defs>
                                <marker id="arrow-2019maj-7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <polygon points="82,36 158,36 196,102 158,168 82,168 44,102" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                            <line x1="44" y1="102" x2="82" y2="36" stroke="currentColor" stroke-width="2.4" marker-end="url(#arrow-2019maj-7)" />
                            <line x1="44" y1="102" x2="82" y2="168" stroke="currentColor" stroke-width="2.4" marker-end="url(#arrow-2019maj-7)" />
                            <text x="32" y="106" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">A</text>
                            <text x="78" y="185" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">B</text>
                            <text x="162" y="185" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">C</text>
                            <text x="206" y="106" font-size="14" font-style="italic" fill="currentColor" text-anchor="start">D</text>
                            <text x="162" y="27" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">E</text>
                            <text x="78" y="27" font-size="14" font-style="italic" fill="currentColor" text-anchor="middle">F</text>
                            <text x="53" y="64" font-size="14" font-weight="bold" fill="currentColor" text-anchor="end">f</text>
                            <text x="53" y="148" font-size="14" font-weight="bold" fill="currentColor" text-anchor="end">b</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A szabályos hatszögben az $AD$ átló hossza az oldalhossz kétszerese, iránya pedig megegyezik a $\\overrightarrow{BC}$ és $\\overrightarrow{FE}$ oldalvektorok irányával, vagyis $\\overrightarrow{BC} = \\mathbf{f}$ és $\\overrightarrow{CD} = \\mathbf{b}$. Így:</p>
                            <p>$$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD} = \\mathbf{b} + \\mathbf{f} + \\mathbf{b} = \\mathbf{2b + 2f}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az alábbi hat szám közül válassza ki az összes olyan számot, amely osztható $3$-mal, de nem osztható $5$-tel! <em>(2 pont)</em></p>
                    <p>$$895, \\quad 1222, \\quad 1458, \\quad 1526, \\quad 1848, \\quad 1990$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $5$-tel való oszthatóság kizárásával a $895$ és az $1990$ kiesik. A megmaradó számok számjegyeinek összege:</p>
                            <ul>
                                <li>$1222 \\rightarrow 1 + 2 + 2 + 2 = 7$ (nem osztható $3$-mal)</li>
                                <li>$1458 \\rightarrow 1 + 4 + 5 + 8 = 18$ (osztható $3$-mal)</li>
                                <li>$1526 \\rightarrow 1 + 5 + 2 + 6 = 14$ (nem osztható $3$-mal)</li>
                                <li>$1848 \\rightarrow 1 + 8 + 4 + 8 = 21$ (osztható $3$-mal)</li>
                            </ul>
                            <p>A megfelelő számok: $\\mathbf{1458, \\; 1848}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy középület akadálymentesítésekor a bejárathoz egyenletesen emelkedő rámpát építenek, hogy kerekesszékkel és babakocsival is be lehessen jutni az épületbe. A rámpa hossza $3\\text{ méter}$, és a járda szintjétől $60\\text{ centiméter}$ magasra visz. Hány fokos a rámpa emelkedési szöge? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A rámpa hossza $3\\text{ m}$, a magasságkülönbség $60\\text{ cm} = 0,6\\text{ m}$. A keletkező derékszögű háromszögben az $\\alpha$ emelkedési szög szinusza:</p>
                            <p>$$\\sin \\alpha = \\frac{0,6}{3} = 0,2 \\implies \\alpha \\approx \\mathbf{11,5^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Az $f$ egyenes egyenlete $2x - y = 5$. <em>(3 pont)</em></p>
                    <ol type="a">
                        <li>Adja meg az $f$ egy normálvektorát!</li>
                        <li>Írja fel annak az egyenesnek az egyenletét, amely párhuzamos az $f$ egyenessel, és átmegy a $(2; 1)$ ponton!</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ol type="a">
                                <li>Az $Ax + By = C$ alakú egyenes normálvektora $\\mathbf{n}(A; B)$, így $f$ egy normálvektora például $\\mathbf{n(2; -1)}$.</li>
                                <li>A párhuzamos egyenes normálvektora is $\\mathbf{n}(2; -1)$, és átmegy a $(2; 1)$ ponton, ezért egyenlete:
                                    $$2x - y = 2 \\cdot 2 - 1 \\cdot 1 \\implies \\mathbf{2x - y = 3}$$
                                </li>
                            </ol>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy mértani sorozat második tagja $6$, harmadik tagja $-12$. Számítsa ki a sorozat első tíz tagjának összegét! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A sorozat hányadosa $q = \\frac{a_3}{a_2} = \\frac{-12}{6} = -2$, első tagja pedig $a_1 = \\frac{a_2}{q} = \\frac{6}{-2} = -3$.</p>
                            <p>Az első tíz tag összege:</p>
                            <p>$$S_{10} = a_1 \\cdot \\frac{q^{10} - 1}{q - 1} = (-3) \\cdot \\frac{(-2)^{10} - 1}{-2 - 1} = (-3) \\cdot \\frac{1024 - 1}{-3} = \\mathbf{1023}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Az alábbi táblázat egy biológiadolgozat eredményeit mutatja. Adja meg az adathalmaz móduszát és mediánját! <em>(3 pont)</em></p>
                    <table style="width: 100%; border-collapse: collapse; margin: 0.75rem 0; text-align: center;">
                        <tr>
                            <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">érdemjegy</th>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$1$ (elégtelen)</td>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$2$ (elégséges)</td>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$3$ (közepes)</td>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$4$ (jó)</td>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$5$ (jeles)</td>
                        </tr>
                        <tr>
                            <th style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">dolgozatok száma</th>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$0$</td>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$1$</td>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$3$</td>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$5$</td>
                            <td style="border: 1px solid rgba(128,128,128,0.4); padding: 0.4rem;">$6$</td>
                        </tr>
                    </table>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>Módusz</strong> (a leggyakrabban előforduló érdemjegy, $6$ dolgozattal): $\\mathbf{5\\text{ (jeles)}}$</li>
                                <li><strong>Medián:</strong> Összesen $0 + 1 + 3 + 5 + 6 = 15$ dolgozat született. Növekvő sorrendben a középső ($8.$) adat a medián; mivel az első $1 + 3 = 4$ jegy $2$-es vagy $3$-as, az $5\\text{–}9.$ jegy pedig $4$-es, a medián: $\\mathbf{4\\text{ (jó)}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2018-okt-kozep-part1",
            year: 2018,
            season: "október",
            part: "I",
            title: "2018. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy $25$ fős osztály minden tanulója tesz érettségi vizsgát angol nyelvből vagy informatikából. $21$ tanuló választotta az angol nyelvet, $8$ diák választotta az informatikát. Hány olyan tanuló van, aki angolból érettségizik, de informatikából nem? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két tantárgyból egyaránt érettségizők száma a szitaformula alapján $(21 + 8) - 25 = 4$.</p>
                            <p>Csak angolból érettségizik: $21 - 4 = \\mathbf{17}$ tanuló (vagy másképpen: az összes tanulóból kivonjuk az informatikát választókat: $25 - 8 = \\mathbf{17}$).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Mennyi annak a valószínűsége, hogy két szabályos pénzérmét egyszerre feldobva mindkét dobás fej lesz? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az összes egyenlő valószínűségű eset száma $2 \\cdot 2 = 4$ (FF, FI, IF, II), ebből egyetlen eset kedvező (FF).</p>
                            <p>A keresett valószínűség: $\\mathbf{\\frac{1}{4}} = \\mathbf{0,25}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Hét csapat körmérkőzést játszik, azaz minden csapat minden másik csapattal egyszer mérkőzik meg. Eddig összesen $9$ mérkőzést játszottak le. Hány mérkőzés van hátra? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $7$ csapat összesen $\\binom{7}{2} = \\frac{7 \\cdot 6}{2} = 21$ mérkőzést játszik egymással.</p>
                            <p>A hátralévő mérkőzések száma: $21 - 9 = \\mathbf{12}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Hol metszi a koordinátatengelyeket az $x \\mapsto -2x + 6$ ($x \\in \\mathbb{R}$) függvény grafikonja? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li>Az $x$ tengelyt ott metszi, ahol $y = 0$: $-2x + 6 = 0 \\implies x = 3$, tehát a $\\mathbf{(3; 0)}$ pontban ($3$-nál).</li>
                                <li>Az $y$ tengelyt ott metszi, ahol $x = 0$: $y = -2 \\cdot 0 + 6 = 6$, tehát a $\\mathbf{(0; 6)}$ pontban ($6$-nál).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Határozza meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Van olyan ötpontú gráf, amelyben a csúcsok fokszáma $0$; $1$; $2$; $4$; $2$.</li>
                        <li>Van olyan téglalap, amely deltoid.</li>
                        <li>A $\\frac{4,17}{3}$ racionális szám.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A) hamis</strong> — A fokszámok összege $0 + 1 + 2 + 4 + 2 = 9$ páratlan szám, ami ellentmond a kézfogás-tételnek (emellett egy ötpontú egyszerű gráfban egy $4$-edfokú csúcs az összes többivel össze van kötve, így nem lehet $0$-fokú izolált pont).</li>
                                <li><strong>B) igaz</strong> — A négyzet egyszerre téglalap és deltoid is.</li>
                                <li><strong>C) igaz</strong> — Két egész szám hányadosaként felírható: $\\frac{4,17}{3} = \\frac{417}{300} = \\frac{139}{100}$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy cukrászdában nyitáskor háromféle sütemény várja a vendégeket: $32$ szelet rétes, $100$ szelet torta és $12$ minyon. Ábrázolja kördiagramon a cukrászda nyitó süteménykészletének eloszlását! Megoldását részletezze! <em>(4 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 260 240" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                            <circle cx="130" cy="120" r="85" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                            <circle cx="130" cy="120" r="2.2" fill="currentColor" />
                            <g stroke="currentColor" stroke-width="1.2">
                                <line x1="215.0" y1="120.0" x2="220.0" y2="120.0" />
                                <line x1="213.7" y1="105.2" x2="218.6" y2="104.4" />
                                <line x1="209.9" y1="90.9" x2="214.6" y2="89.2" />
                                <line x1="203.6" y1="77.5" x2="207.9" y2="75.0" />
                                <line x1="195.1" y1="65.4" x2="198.9" y2="62.1" />
                                <line x1="184.6" y1="54.9" x2="187.9" y2="51.1" />
                                <line x1="172.5" y1="46.4" x2="175.0" y2="42.1" />
                                <line x1="159.1" y1="40.1" x2="160.8" y2="35.4" />
                                <line x1="144.8" y1="36.3" x2="145.6" y2="31.4" />
                                <line x1="130.0" y1="35.0" x2="130.0" y2="30.0" />
                                <line x1="115.2" y1="36.3" x2="114.4" y2="31.4" />
                                <line x1="100.9" y1="40.1" x2="99.2" y2="35.4" />
                                <line x1="87.5" y1="46.4" x2="85.0" y2="42.1" />
                                <line x1="75.4" y1="54.9" x2="72.1" y2="51.1" />
                                <line x1="64.9" y1="65.4" x2="61.1" y2="62.1" />
                                <line x1="56.4" y1="77.5" x2="52.1" y2="75.0" />
                                <line x1="50.1" y1="90.9" x2="45.4" y2="89.2" />
                                <line x1="46.3" y1="105.2" x2="41.4" y2="104.4" />
                                <line x1="45.0" y1="120.0" x2="40.0" y2="120.0" />
                                <line x1="46.3" y1="134.8" x2="41.4" y2="135.6" />
                                <line x1="50.1" y1="149.1" x2="45.4" y2="150.8" />
                                <line x1="56.4" y1="162.5" x2="52.1" y2="165.0" />
                                <line x1="64.9" y1="174.6" x2="61.1" y2="177.9" />
                                <line x1="75.4" y1="185.1" x2="72.1" y2="188.9" />
                                <line x1="87.5" y1="193.6" x2="85.0" y2="197.9" />
                                <line x1="100.9" y1="199.9" x2="99.2" y2="204.6" />
                                <line x1="115.2" y1="203.7" x2="114.4" y2="208.6" />
                                <line x1="130.0" y1="205.0" x2="130.0" y2="210.0" />
                                <line x1="144.8" y1="203.7" x2="145.6" y2="208.6" />
                                <line x1="159.1" y1="199.9" x2="160.8" y2="204.6" />
                                <line x1="172.5" y1="193.6" x2="175.0" y2="197.9" />
                                <line x1="184.6" y1="185.1" x2="187.9" y2="188.9" />
                                <line x1="195.1" y1="174.6" x2="198.9" y2="177.9" />
                                <line x1="203.6" y1="162.5" x2="207.9" y2="165.0" />
                                <line x1="209.9" y1="149.1" x2="214.6" y2="150.8" />
                                <line x1="213.7" y1="134.8" x2="218.6" y2="135.6" />
                            </g>
                            <text x="225" y="124" font-size="12" fill="currentColor" text-anchor="start">$0^\\circ$</text>
                            <text x="130" y="22" font-size="12" fill="currentColor" text-anchor="middle">$90^\\circ$</text>
                            <text x="35" y="124" font-size="12" fill="currentColor" text-anchor="end">$180^\\circ$</text>
                            <text x="130" y="226" font-size="12" fill="currentColor" text-anchor="middle">$270^\\circ$</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Összesen $32 + 100 + 12 = 144$ sütemény van nyitáskor, így $1$ süteményhez $\\frac{360^\\circ}{144} = 2,5^\\circ$-os középponti szög tartozik:</p>
                            <ul>
                                <li><strong>Rétes:</strong> $32 \\cdot 2,5^\\circ = \\mathbf{80^\\circ}$</li>
                                <li><strong>Torta:</strong> $100 \\cdot 2,5^\\circ = \\mathbf{250^\\circ}$</li>
                                <li><strong>Minyon:</strong> $12 \\cdot 2,5^\\circ = \\mathbf{30^\\circ}$</li>
                            </ul>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 260 240" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                                    <circle cx="130" cy="120" r="85" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                                    <line x1="130" y1="120" x2="215.0" y2="120.0" stroke="currentColor" stroke-width="1.6" />
                                    <line x1="130" y1="120" x2="144.8" y2="36.3" stroke="currentColor" stroke-width="1.6" />
                                    <line x1="130" y1="120" x2="203.6" y2="162.5" stroke="currentColor" stroke-width="1.6" />
                                    <text x="168" y="88" font-size="12" font-weight="bold" fill="currentColor" text-anchor="middle">rétes</text>
                                    <text x="95" y="135" font-size="12" font-weight="bold" fill="currentColor" text-anchor="middle">torta</text>
                                    <text x="172" y="138" font-size="11" font-weight="bold" fill="currentColor" text-anchor="middle">minyon</text>
                                    <text x="223" y="124" font-size="12" fill="currentColor" text-anchor="start">$0^\\circ$</text>
                                    <text x="130" y="25" font-size="12" fill="currentColor" text-anchor="middle">$90^\\circ$</text>
                                    <text x="37" y="124" font-size="12" fill="currentColor" text-anchor="end">$180^\\circ$</text>
                                    <text x="130" y="223" font-size="12" fill="currentColor" text-anchor="middle">$270^\\circ$</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Legyen az $A$ halmaz a $[-7; 8]$ zárt intervallum, a $B$ halmaz a $[2; 12]$ zárt intervallum. Határozza meg az $A \\cap B$ halmazt! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két zárt intervallum közös része (metszete) az a számhalmaz, amelynek elemei mindkét intervallumba beletartoznak:</p>
                            <p>$$A \\cap B = \\mathbf{[2; 8]}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> „Minden egér szereti a sajtot.” Válassza ki az alábbiak közül annak az állításnak a betűjelét, amelyik tagadása a fenti kijelentésnek! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Minden egér szereti a diót.</li>
                        <li>Egyik egér sem szereti a sajtot.</li>
                        <li>Van olyan egér, amelyik nem szereti a sajtot.</li>
                        <li>Van olyan egér, amelyik szereti a sajtot.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az univerzális („minden...”) kijelentés tagadása az, hogy létezik legalább egy ellenpélda, amelyre az állítás nem teljesül.</p>
                            <p>A helyes válasz betűjele: $\\mathbf{C}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Határozza meg a valós számok halmazán értelmezett $x \\mapsto 3 + \\sin x$ függvény értékkészletét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel minden valós $x$-re $-1 \\le \\sin x \\le 1$, ezért mindegyik oldalhoz $3$-at adva:</p>
                            <p>$$2 \\le 3 + \\sin x \\le 4$$</p>
                            <p>A függvény értékkészlete a $\\mathbf{[2; 4]}$ zárt intervallum.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> A $32$ lapos magyar kártyában négy szín (piros, zöld, tök, makk), és minden színből nyolcféle lap van (VII, VIII, IX, X, alsó, felső, király, ász). Hányféleképpen tudunk a $32$ kártyából egyszerre $3$ lapot kihúzni úgy, hogy a piros ász köztük legyen? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A piros ászt biztosan kihúzzuk ($1$ lehetőség), a maradék $31$ lap közül pedig még $2$ lapot kell kiválasztanunk:</p>
                            <p>$$\\binom{31}{2} = \\frac{31 \\cdot 30}{2} = \\mathbf{465}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy számtani sorozat negyedik tagja $8$, ötödik tagja $11$. Számítsa ki a sorozat első tíz tagjának összegét! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A sorozat differenciája $d = a_5 - a_4 = 11 - 8 = 3$, első tagja pedig $a_1 = a_4 - 3d = 8 - 3 \\cdot 3 = -1$.</p>
                            <p>Az első tíz tag összege:</p>
                            <p>$$S_{10} = \\frac{2a_1 + (10 - 1)d}{2} \\cdot 10 = \\frac{2 \\cdot (-1) + 9 \\cdot 3}{2} \\cdot 10 = \\frac{25}{2} \\cdot 10 = \\mathbf{125}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy desszertes dobozban hat darab csoki van, melyek tömege grammban mérve: $15$; $14,7$; $15,3$; $14,9$; $15,2$; $14,9$. Hány gramm a csokik tömegének terjedelme, átlaga és szórása? <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>Terjedelem:</strong> A legnagyobb és a legkisebb érték különbsége: $15,3 - 14,7 = \\mathbf{0,6\\text{ gramm}}$.</li>
                                <li><strong>Átlag:</strong> $\\bar{x} = \\frac{15 + 14,7 + 15,3 + 14,9 + 15,2 + 14,9}{6} = \\frac{90}{6} = \\mathbf{15\\text{ gramm}}$.</li>
                                <li><strong>Szórás:</strong>
                                    $$s = \\sqrt{\\frac{0^2 + (-0,3)^2 + 0,3^2 + (-0,1)^2 + 0,2^2 + (-0,1)^2}{6}} = \\sqrt{\\frac{0,24}{6}} = \\sqrt{0,04} = \\mathbf{0,2\\text{ gramm}}$$
                                </li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2018-maj-kozep-part1",
            year: 2018,
            season: "május",
            part: "I",
            title: "2018. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy $80\\text{ grammos}$ csokoládé tömegének $35\\text{ százaléka}$ kakaó. Hány gramm kakaó van ebben a csokoládéban? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $80\\text{ gramm}$ $35\\%$-a:</p>
                            <p>$$80 \\cdot 0,35 = \\mathbf{28\\text{ gramm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Írja fel a $\\{2; 3; 4\\}$ halmaznak azokat a részhalmazait, melyeknek a $2$ eleme és a $4$ nem eleme! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $2$-t kötelezően tartalmazó, a $4$-et pedig elhagyó részhalmazok csupán abban különbözhetnek, hogy a $3$ eleme-e a részhalmaznak vagy sem:</p>
                            <p>$$\\mathbf{\\{2\\}, \\; \\{2; 3\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Ma kedd van. A hét melyik napja lesz $100$ nap múlva? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $7$ naponta ugyanaz a nap ismétlődik, elosztjuk a $100$-at $7$-tel:</p>
                            <p>$$100 = 14 \\cdot 7 + 2$$</p>
                            <p>$14$ teljes hét ($98$ nap) múlva ismét kedd lesz, így $100$ nap múlva $2$ nappal későbbi nap, azaz $\\mathbf{\\text{csütörtök}}$ lesz.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy $100\\text{ cm} \\times 50\\text{ cm} \\times 50\\text{ cm}$ belső méretű (téglatest alakú) akváriumot vízzel töltünk fel. Mennyibe kerül a feltöltéshez szükséges víz, ha $1\\text{ köbméter}$ víz ára $220\\text{ Ft}$? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az akvárium belső méretei méterben $1\\text{ m} \\times 0,5\\text{ m} \\times 0,5\\text{ m}$, így a térfogata:</p>
                            <p>$$V = 1 \\cdot 0,5 \\cdot 0,5 = 0,25\\text{ m}^3$$</p>
                            <p>A szükséges víz ára:</p>
                            <p>$$220 \\cdot 0,25 = \\mathbf{55\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy héttagú társaság hat tagjáról tudjuk, hogy hány ismerőse van a társaságban: $1, 2, 3, 4, 4, 5$. Rajzoljon erről a társaságról egy lehetséges ismeretségi gráfot, és adja meg a hetedik ember ($G$) ismerőseinek számát ebben az esetben! (Az ismeretségek kölcsönösek.) <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 220 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <circle cx="110" cy="25" r="4" fill="currentColor" />
                            <circle cx="168" cy="53" r="4" fill="currentColor" />
                            <circle cx="183" cy="116" r="4" fill="currentColor" />
                            <circle cx="142" cy="167" r="4" fill="currentColor" />
                            <circle cx="78" cy="167" r="4" fill="currentColor" />
                            <circle cx="37" cy="116" r="4" fill="currentColor" />
                            <circle cx="52" cy="53" r="4.5" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                            <text x="41" y="45" font-size="14" font-style="italic" fill="currentColor" text-anchor="end">G</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kézfogás-tétel alapján a fokszámok összege páros kell legyen. Mivel $1 + 2 + 3 + 4 + 4 + 5 = 19$ páratlan, ezért $G$ ismerőseinek száma csak páratlan ($1, 3$ vagy $5$) lehet. Például egy lehetséges gráfban $G$ fokszáma $\\mathbf{3}$:</p>
                            <div style="text-align: center; margin: 0.75rem 0;">
                                <svg viewBox="0 0 240 205" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                                    <g stroke="currentColor" stroke-width="1.6">
                                        <line x1="120" y1="32" x2="178" y2="60" />
                                        <line x1="120" y1="32" x2="193" y2="123" />
                                        <line x1="120" y1="32" x2="152" y2="174" />
                                        <line x1="120" y1="32" x2="88" y2="174" />
                                        <line x1="120" y1="32" x2="62" y2="60" />
                                        <line x1="178" y1="60" x2="193" y2="123" />
                                        <line x1="178" y1="60" x2="152" y2="174" />
                                        <line x1="193" y1="123" x2="152" y2="174" />
                                        <line x1="193" y1="123" x2="62" y2="60" />
                                        <line x1="152" y1="174" x2="88" y2="174" />
                                        <line x1="88" y1="174" x2="62" y2="60" />
                                    </g>
                                    <circle cx="120" cy="32" r="4" fill="currentColor" />
                                    <circle cx="178" cy="60" r="4" fill="currentColor" />
                                    <circle cx="193" cy="123" r="4" fill="currentColor" />
                                    <circle cx="152" cy="174" r="4" fill="currentColor" />
                                    <circle cx="88" cy="174" r="4" fill="currentColor" />
                                    <circle cx="47" cy="123" r="4" fill="currentColor" />
                                    <circle cx="62" cy="60" r="4.5" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6" />
                                    <text x="120" y="21" font-size="12" fill="currentColor" text-anchor="middle">5</text>
                                    <text x="190" y="56" font-size="12" fill="currentColor" text-anchor="start">3</text>
                                    <text x="205" y="127" font-size="12" fill="currentColor" text-anchor="start">4</text>
                                    <text x="158" y="191" font-size="12" fill="currentColor" text-anchor="start">4</text>
                                    <text x="82" y="191" font-size="12" fill="currentColor" text-anchor="end">3</text>
                                    <text x="35" y="127" font-size="12" fill="currentColor" text-anchor="end">2</text>
                                    <text x="50" y="53" font-size="12" font-style="italic" fill="currentColor" text-anchor="end">G (3)</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Oldja meg az alábbi egyenletet a valós számok halmazán! Válaszát tizedes tört alakban adja meg! <em>(2 pont)</em></p>
                    <p>$$4^x = 8$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mindkét oldalt $2$-es alapú hatványként felírva:</p>
                            <p>$$(2^2)^x = 2^3 \\implies 2^{2x} = 2^3$$</p>
                            <p>A $2$-es alapú exponenciális függvény szigorú monotonitása miatt a kitevők egyenlők: $2x = 3$, ahonnan $\\mathbf{x = 1,5}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg a $[-3; 1]$ zárt intervallumon értelmezett $x \\mapsto |x|$ függvény értékkészletét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $[-3; 1]$ intervallumon az abszolútérték-függvény legkisebb értéke $x = 0$-nál $0$, legnagyobb értéke pedig $x = -3$-nál $|-3| = 3$, és minden köztes értéket is felvesz.</p>
                            <p>A függvény értékkészlete a $\\mathbf{[0; 3]}$ zárt intervallum.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Máté ebben a tanévben hat dolgozatot írt matematikából. A dolgozataira kapott osztályzatok mindegyike egész szám ($1, 2, 3, 4$ vagy $5$). A hat osztályzat között csak egy $3$-as van, az osztályzatok átlaga pedig $4,5$. Adja meg ezt a hat osztályzatot! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hat osztályzat összege $6 \\cdot 4,5 = 27$. Mivel az egyik jegy $3$-as, a többi öt jegy összege $27 - 3 = 24$.</p>
                            <p>Mivel nincs több $3$-as (és $1$-es vagy $2$-es sem lehet, mert akkor az öt jegy összege legfeljebb $2 + 5 + 5 + 5 + 5 = 22$ lenne), a maradék öt jegy csak $4$-es vagy $5$-ös lehet, így négy darab $5$-öst és egy darab $4$-est kapott:</p>
                            <p>$$\\mathbf{3, \\; 4, \\; 5, \\; 5, \\; 5, \\; 5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Az ábrán egy, a $[0; 4]$ zárt intervallumon értelmezett függvény grafikonja látható. Válassza ki a felsoroltak közül a függvény hozzárendelési szabályát! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 0.75rem 0;">
                        <svg viewBox="0 0 240 230" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                            <defs>
                                <marker id="arrow-2018maj-9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <g stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3,3">
                                <line x1="40" y1="25" x2="215" y2="25" />
                                <line x1="40" y1="55" x2="215" y2="55" />
                                <line x1="40" y1="85" x2="215" y2="85" />
                                <line x1="40" y1="115" x2="215" y2="115" />
                                <line x1="40" y1="175" x2="215" y2="175" />
                                <line x1="40" y1="205" x2="215" y2="205" />
                                <line x1="45" y1="15" x2="45" y2="215" />
                                <line x1="105" y1="15" x2="105" y2="215" />
                                <line x1="135" y1="15" x2="135" y2="215" />
                                <line x1="165" y1="15" x2="165" y2="215" />
                                <line x1="195" y1="15" x2="195" y2="215" />
                            </g>
                            <line x1="35" y1="145" x2="220" y2="145" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2018maj-9)" />
                            <line x1="75" y1="215" x2="75" y2="12" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-2018maj-9)" />
                            <g stroke="currentColor" stroke-width="1.3">
                                <line x1="45" y1="142" x2="45" y2="148" />
                                <line x1="105" y1="142" x2="105" y2="148" />
                                <line x1="135" y1="142" x2="135" y2="148" />
                                <line x1="165" y1="142" x2="165" y2="148" />
                                <line x1="195" y1="142" x2="195" y2="148" />
                                <line x1="72" y1="115" x2="78" y2="115" />
                                <line x1="72" y1="85" x2="78" y2="85" />
                                <line x1="72" y1="55" x2="78" y2="55" />
                                <line x1="72" y1="25" x2="78" y2="25" />
                                <line x1="72" y1="175" x2="78" y2="175" />
                                <line x1="72" y1="205" x2="78" y2="205" />
                            </g>
                            <text x="105" y="160" font-size="12" fill="currentColor" text-anchor="middle">1</text>
                            <text x="67" y="119" font-size="12" fill="currentColor" text-anchor="end">1</text>
                            <text x="218" y="159" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">x</text>
                            <text x="67" y="21" font-size="13" font-style="italic" fill="currentColor" text-anchor="end">y</text>
                            <path d="M 75 55 Q 135 295 195 55" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <circle cx="75" cy="55" r="3.5" fill="currentColor" />
                            <circle cx="195" cy="55" r="3.5" fill="currentColor" />
                        </svg>
                    </div>
                    <ol type="A">
                        <li>$x \\mapsto (x - 2)^2 + 1$</li>
                        <li>$x \\mapsto (x - 2)^2 - 1$</li>
                        <li>$x \\mapsto (x + 2)^2 + 1$</li>
                        <li>$x \\mapsto (x + 2)^2 - 1$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A parabola tengelypontja (minimumhelye és -értéke) a $(2; -1)$ pontban van, amelyet az $x \\mapsto x^2$ alapfüggvény grafikonjának $2$ egységgel jobbra és $1$ egységgel lefelé történő eltolásával kapunk: $x \\mapsto (x - 2)^2 - 1$.</p>
                            <p>A helyes válasz betűjele: $\\mathbf{B}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adja meg az alábbi adathalmaz móduszát, mediánját és terjedelmét! <em>(4 pont)</em></p>
                    <p>$$2; \\; 6; \\; 6; \\; 6; \\; 6; \\; 6; \\; 3; \\; 3; \\; 4; \\; 4; \\; 4; \\; 5; \\; 5; \\; 5; \\; 5$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Rendezzük az $15$ adatot növekvő sorrendbe: $2; \\; 3; \\; 3; \\; 4; \\; 4; \\; 4; \\; 5; \\; 5; \\; 5; \\; 5; \\; 6; \\; 6; \\; 6; \\; 6; \\; 6$.</p>
                            <ul>
                                <li><strong>A módusz</strong> (a leggyakrabban, $5$-ször előforduló elem): $\\mathbf{6}$</li>
                                <li><strong>A medián</strong> (a $15$ elemből álló rendezett adatsor középső, $8.$ eleme): $\\mathbf{5}$</li>
                                <li><strong>A terjedelem</strong> (a legnagyobb és a legkisebb elem különbsége, $6 - 2$): $\\mathbf{4}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Adja meg azt a tompaszöget, amelynek a szinusza $0,5$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $\\sin 30^\\circ = 0,5$ és $\\sin(180^\\circ - \\alpha) = \\sin \\alpha$, ezért a keresett tompaszög:</p>
                            <p>$$180^\\circ - 30^\\circ = \\mathbf{150^\\circ} \\; \\left(= \\mathbf{\\frac{5\\pi}{6}}\\right)$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy mértani sorozat második tagja $5$, ötödik tagja $40$. Határozza meg a sorozat első tagját! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat $n$-edik tagjának képlete alapján $a_2 = a_1 \\cdot q = 5$ és $a_5 = a_1 \\cdot q^4 = 40$. A két egyenlet hányadosából:</p>
                            <p>$$q^3 = \\frac{40}{5} = 8 \\implies q = 2$$</p>
                            <p>Ebből a sorozat első tagja:</p>
                            <p>$$a_1 = \\frac{a_2}{q} = \\frac{5}{2} = \\mathbf{2,5}$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2017-okt-kozep-part1",
            year: 2017,
            season: "október",
            part: "I",
            title: "2017. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy forgáskúp alapkörének sugara $5\\text{ cm}$, magassága $9\\text{ cm}$ hosszú. Számítsa ki a kúp térfogatát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A forgáskúp térfogata $V = \\frac{r^2 \\pi m}{3}$:</p>
                            <p>$$V = \\frac{5^2 \\pi \\cdot 9}{3} = \\mathbf{75\\pi\\text{ cm}^3} \\approx \\mathbf{235,6\\text{ cm}^3}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Az $A$ halmaz elemei a $12$ pozitív osztói. A $B$ halmaz elemei a $15$-nél kisebb (pozitív) prímszámok. Adja meg elemei felsorolásával az $A$, a $B$ és az $A \\setminus B$ halmazt! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A halmazok elemei felsorolással:</p>
                            <ul>
                                <li>$A = \\mathbf{\\{1; 2; 3; 4; 6; 12\\}}$</li>
                                <li>$B = \\mathbf{\\{2; 3; 5; 7; 11; 13\\}}$</li>
                                <li>$A \\setminus B = \\mathbf{\\{1; 4; 6; 12\\}}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Adja meg $x$ értékét, ha $5^x = (5^2 \\cdot 5 \\cdot 5^4)^3$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hatványozás azonosságait alkalmazva:</p>
                            <p>$$5^x = (5^{2 + 1 + 4})^3 = (5^7)^3 = 5^{21} \\implies \\mathbf{x = 21}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> A $8$-nak és egy másik pozitív számnak a mértani közepe $12$. Melyik ez a másik szám? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A keresett pozitív számot $x$-szel jelölve:</p>
                            <p>$$\\sqrt{8 \\cdot x} = 12 \\implies 8x = 144 \\implies x = \\frac{144}{8} = \\mathbf{18}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Milyen számjegyeket írhatunk a $c$ helyére, hogy a $64c39c$ hatjegyű szám osztható legyen $3$-mal? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy szám pontosan akkor osztható $3$-mal, ha a számjegyeinek összege osztható $3$-mal:</p>
                            <p>$$6 + 4 + c + 3 + 9 + c = 22 + 2c$$</p>
                            <p>A $c \\in \\{0; 1; 2; 3; 4; 5; 6; 7; 8; 9\\}$ számjegyek közül a $22 + 2c$ összeg $c = 1$ ($24$), $c = 4$ ($30$) és $c = 7$ ($36$) esetén lesz $3$-mal osztható.</p>
                            <p>A $c$ lehetséges értékei: $\\mathbf{1; \\; 4; \\; 7}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Hány éle van egy $8$ pontú teljes gráfnak? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $8$ pontú teljes gráfban minden csúcs minden másik csúccsal össze van kötve, így az élek száma:</p>
                            <p>$$\\binom{8}{2} = \\frac{8 \\cdot 7}{2} = \\mathbf{28}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>Egy szabályos dobókockával egyszer dobva $\\frac{2}{6}$ annak a valószínűsége, hogy négyzetszámot dobunk.</li>
                        <li>Két szabályos pénzérmét feldobva $\\frac{1}{3}$ annak a valószínűsége, hogy mindkettővel írást dobunk.</li>
                        <li>Az egyjegyű pozitív egész számok közül egyet véletlenszerűen választva $\\frac{4}{9}$ annak a valószínűsége, hogy páros számot választunk.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li><strong>A: igaz</strong> — Az $1, 2, 3, 4, 5, 6$ számok közül kettő négyzetszám ($1$ és $4$), így a valószínűség $\\frac{2}{6}$.</li>
                                <li><strong>B: hamis</strong> — A négy egyenlő valószínűségű kimenetel (FF, FI, IF, II) közül egy kedvező (II), így a valószínűség $\\frac{1}{4}$.</li>
                                <li><strong>C: igaz</strong> — A kilenc egyjegyű pozitív egész szám ($1\\text{–}9$) közül négy páros ($2, 4, 6, 8$), így a valószínűség $\\frac{4}{9}$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy születésnapi összejövetelen egy $7$ fős társaság tagjai közül néhányan koccintottak egymással. Lehetséges-e, hogy az egyes résztvevők $1; 2; 2; 3; 3; 6; 6$ másik résztvevővel koccintottak az összejövetel során? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Tekintsük a résztvevőket egy egyszerű gráf csúcsainak, a koccintásokat pedig az éleinek. A kézfogás-tétel szerint bármely gráfban a fokszámok összege páros, itt azonban:</p>
                            <p>$$1 + 2 + 2 + 3 + 3 + 6 + 6 = 23$$</p>
                            <p><em>(Másképpen: ha két személy is mind a $6$ másikkal koccintott, akkor mindenki legalább $2$ fővel koccintott, így nem lehet olyan, aki csak $1$ másikkal koccintott.)</em></p>
                            <p>A válasz: $\\mathbf{\\text{nem lehetséges}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Határozza meg a $]-2; 2[$ (nyílt) intervallumon értelmezett $x \\mapsto x^2 - 1$ függvény értékkészletét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $]-2; 2[$ nyílt intervallumon az $x^2$ kifejezés legkisebb értéke $x = 0$-nál $0$, és szigorúan kisebb mint $2^2 = 4$, így $0 \\le x^2 < 4$.</p>
                            <p>Minden oldalából $1$-et kivonva $-1 \\le x^2 - 1 < 3$, tehát a függvény értékkészlete a $\\mathbf{[-1; 3[}$ balról zárt, jobbról nyílt intervallum.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy adathalmazban öt adat van: $0; 1; 2; 3; 4$. Számítsa ki az adathalmaz szórását! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az adatok átlaga $\\bar{x} = \\frac{0 + 1 + 2 + 3 + 4}{5} = 2$, így a szórás:</p>
                            <p>$$s = \\sqrt{\\frac{(0 - 2)^2 + (1 - 2)^2 + (2 - 2)^2 + (3 - 2)^2 + (4 - 2)^2}{5}} = \\sqrt{\\frac{4 + 1 + 0 + 1 + 4}{5}} = \\mathbf{\\sqrt{2}} \\approx \\mathbf{1,41}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Mely $x$-ekhez rendel a $[0; 2\\pi]$ intervallumon értelmezett $x \\mapsto \\cos x$ függvény $\\frac{1}{2}$-et? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $\\cos x = \\frac{1}{2}$ egyenlet megoldásai a $[0; 2\\pi]$ intervallumon:</p>
                            <p>$$x_1 = \\mathbf{\\frac{\\pi}{3}} \\quad \\text{és} \\quad x_2 = 2\\pi - \\frac{\\pi}{3} = \\mathbf{\\frac{5\\pi}{3}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Anna, Bence, Cili és Dénes véletlenszerűen leülnek egymás mellé egy padra. Számítsa ki annak a valószínűségét, hogy sem két fiú, sem két lány nem ül egymás mellé! Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A négy fiatal összesen $4! = 24$-féle sorrendben ülhet le a padra.</p>
                            <p>Ahhoz, hogy sem két fiú, sem két lány ne üljön egymás mellett, felváltva kell ülniük: vagy <strong>L–F–L–F</strong>, vagy <strong>F–L–F–L</strong> elrendezésben ($2$ lehetőség). Mindkét nemi elrendezésen belül a két lány $2! = 2$-féleképpen, a két fiú szintén $2! = 2$-féleképpen cserélhet helyet, így a kedvező esetek száma $2 \\cdot 2 \\cdot 2 = 8$.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{8}{24} = \\mathbf{\\frac{1}{3}} \\; (\\approx \\mathbf{0,333})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2023-okt-kozep-part1",
            year: 2023,
            season: "október",
            part: "I",
            title: "2023. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adja meg az $1848$ prímtényezős felbontását! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számot prímtényezőire bontva ($1848 = 8 \\cdot 231 = 2^3 \\cdot 3 \\cdot 77$):</p>
                            <p>$$1848 = \\mathbf{2^3 \\cdot 3 \\cdot 7 \\cdot 11}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy építkezésre teherautókkal szállítják a homokot. Öt egyforma teherautó mindegyikének nyolcszor kellene fordulnia, hogy az összes homokot odaszállítsák. Hány fordulóval tudná odaszállítani ugyanezt a mennyiségű homokot négy ugyanekkora teherautó? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az összes homok elszállításához összesen $5 \\cdot 8 = 40$ forduló szükséges. Négy ugyanekkora teherautó esetén a szükséges fordulók száma autónként:</p>
                            <p>$$\\frac{5 \\cdot 8}{4} = \\mathbf{10}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy derékszögű háromszög két befogója $10$ és $24\\text{ cm}$ hosszú. Számítsa ki az átfogó hosszát, és a $10\\text{ cm}$-es befogóval szemközti szög nagyságát! Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A Pitagorasz-tétel alapján az átfogó ($c$) hossza:</p>
                            <p>$$c = \\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = \\mathbf{26\\text{ cm}}$$</p>
                            <p>A $10\\text{ cm}$-es befogóval szemközti szöget $\\alpha$-val jelölve:</p>
                            <p>$$\\operatorname{tg} \\alpha = \\frac{10}{24} \\approx 0,4167 \\implies \\mathbf{\\alpha \\approx 22,62^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Válassza ki az alábbi, a valós számok halmazán értelmezett függvények közül azt, amelyik nem vesz fel negatív értéket! <em>(2 pont)</em></p>
                    <ul style="list-style: none; padding-left: 1rem;">
                        <li><strong>A)</strong> $x \\mapsto x + 3$</li>
                        <li><strong>B)</strong> $x \\mapsto x^2 - 3$</li>
                        <li><strong>C)</strong> $x \\mapsto |x - 3|$</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az A) függvény például $x = -4$ esetén $-1$-et, a B) függvény pedig például $x = 0$ esetén $-3$-at vesz fel (mindkettő negatív). Egy valós szám abszolút értéke azonban minden $x \\in \\mathbb{R}$ esetén nemnegatív ($|x - 3| \\ge 0$).</p>
                            <p>Helyes válasz: $\\mathbf{C}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy autók bérbeadásával foglalkozó cég honlapja szerint ha legfeljebb $5$ napra bérlünk egy bizonyos típust, akkor a bérlés díja $7500\\text{ Ft/nap}$. Ha legalább $6$ napra béreljük ugyanezt a típust, akkor a bérlés díja csak $6300\\text{ Ft/nap}$. Mennyivel magasabb a teljes bérleti díj, ha $5$ nap helyett $6$ napra béreljük ezt a típust? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $5$ napos bérlés díja $5 \\cdot 7500 = 37\\,500\\text{ Ft}$, míg a $6$ napos bérlés díja $6 \\cdot 6300 = 37\\,800\\text{ Ft}$. A kettő különbsége:</p>
                            <p>$$37\\,800 - 37\\,500 = \\mathbf{300\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy meteorológiai állomáson november első hetében az alábbi napi hőmérsékleti maximumokat mérték ($^\\circ\\text{C}$-ban): $9, 5, 6, 9, 6, 6, 8$. Adja meg az adatok átlagát, terjedelmét és mediánját! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az adatok számtani átlaga:</p>
                            <p>$$\\bar{x} = \\frac{9 + 5 + 6 + 9 + 6 + 6 + 8}{7} = \\frac{49}{7} = \\mathbf{7^\\circ\\text{C}}$$</p>
                            <p>A terjedelem a legnagyobb és a legkisebb érték különbsége: $9 - 5 = \\mathbf{4^\\circ\\text{C}}$.</p>
                            <p>Az adatok növekvő sorrendben: $5, 6, 6, 6, 8, 9, 9$. A középső ($4.$) adat a medián: $\\mathbf{6^\\circ\\text{C}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy dobozban $10$ piros és néhány zöld golyó van. Tudjuk, hogy ha egy golyót kihúzunk véletlenszerűen a dobozból, akkor $\\frac{2}{3}$ annak a valószínűsége, hogy a golyó piros. Hány zöld golyó van a dobozban? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha a zöld golyók száma $z$, akkor a klasszikus valószínűségi modell szerint:</p>
                            <p>$$\\frac{10}{10 + z} = \\frac{2}{3} \\implies 30 = 20 + 2z \\implies 2z = 10 \\implies z = \\mathbf{5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Bontsa fel a zárójeleket az alábbi kifejezésben, és végezze el a lehetséges összevonásokat! Megoldását részletezze! <em>(3 pont)</em></p>
                    <p>$$(a + 1)(a - 1) + (a + 4)^2$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A nevezetes szorzatok azonosságait alkalmazva:</p>
                            <p>$$(a + 1)(a - 1) + (a + 4)^2 = (a^2 - 1) + (a^2 + 8a + 16) = \\mathbf{2a^2 + 8a + 15}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy vasúti tartálykocsi tömege üres tartállyal $23,8\\text{ tonna}$. Ebben a tartálykocsiban maximum $60\\,000\\text{ liter}$ üzemanyagot szállíthatnak. Egy liter üzemanyag tömege $0,85\\text{ kg}$. Hány tonna a tartálykocsi tömege tele tartállyal? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $60\\,000\\text{ liter}$ üzemanyag tömege:</p>
                            <p>$$60\\,000 \\cdot 0,85 = 51\\,000\\text{ kg} = 51\\text{ tonna}$$</p>
                            <p>A tartálykocsi teljes tömege tele tartállyal:</p>
                            <p>$$23,8 + 51 = \\mathbf{74,8\\text{ tonna}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy kör egyenlete: $(x - 2)^2 + (y - 4)^2 = 25$. Adja meg a kör középpontjának koordinátáit és a kör sugarát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $(x - u)^2 + (y - v)^2 = r^2$ középponti egyenletből leolvasható, hogy a kör középpontja $\\mathbf{(2; 4)}$, sugara pedig $r = \\sqrt{25} = \\mathbf{5}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Adja meg a nemnegatív valós számok halmazán értelmezett $x \\mapsto \\sqrt{x} - 3$ függvény zérushelyét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A zérushely meghatározásához a hozzárendelési szabályt egyenlővé tesszük nullával ($x \\ge 0$):</p>
                            <p>$$\\sqrt{x} - 3 = 0 \\implies \\sqrt{x} = 3 \\implies x = \\mathbf{9}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy szabályos pénzérmét háromszor feldobunk. Határozza meg annak a valószínűségét, hogy a három dobás közül pontosan egy lesz fej! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A három dobás lehetséges kimeneteleinek (összes egyenlő valószínűségű esetnek) száma: $2^3 = 8$.</p>
                            <p>A kedvező esetek, amikor pontosan egyszer dobunk fejet: $\\text{FII}, \\; \\text{IFI}, \\; \\text{IIF}$ — ezek száma $\\binom{3}{1} = 3$.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\mathbf{\\frac{3}{8}} \\; (= \\mathbf{0,375})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2023-maj-kozep-part1",
            year: 2023,
            season: "május",
            part: "I",
            title: "2023. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy akció során az eredetileg $21\\,000\\text{ Ft}$-os cipő árát $20\\%$-kal csökkentették. Mennyi a cipő csökkentett ára? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $20\\%$-os árcsökkentés után a cipő az eredeti ár $80\\%$-ába kerül:</p>
                            <p>$$21\\,000 \\cdot 0,8 = \\mathbf{16\\,800\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Hány éle van egy hétpontú teljes gráfnak? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $n$ csúcsú teljes gráfban minden csúcsot minden másikkal él köt össze, így az élek száma $\\frac{n(n-1)}{2}$:</p>
                            <p>$$\\frac{7 \\cdot 6}{2} = \\mathbf{21}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Az alaphalmaz legyen az egyjegyű pozitív egész számok halmaza. Az alaphalmaz részhalmazai közül az $A$ halmaz legyen a prímszámok halmaza, a $B$ halmaz pedig legyen a $3$-mal osztható számok halmaza. Elemei felsorolásával adja meg a $\\overline{B}$ és az $A \\setminus B$ halmazt! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az alaphalmaz elemei: $H = \\{1; 2; 3; 4; 5; 6; 7; 8; 9\\}$. Ezen belül $A = \\{2; 3; 5; 7\\}$ és $B = \\{3; 6; 9\\}$.</p>
                            <p>A $B$ komplementerébe az alaphalmaz azon elemei tartoznak, amelyek nem oszthatók $3$-mal:</p>
                            <p>$$\\mathbf{\\overline{B} = \\{1; 2; 4; 5; 7; 8\\}}$$</p>
                            <p>Az $A \\setminus B$ különbséghalmazba azok az egyjegyű prímszámok tartoznak, amelyek nem oszthatók $3$-mal:</p>
                            <p>$$\\mathbf{A \\setminus B = \\{2; 5; 7\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Ábrázolja a nemnegatív valós számok halmazán értelmezett $x \\mapsto \\sqrt{x} - 1$ függvényt! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 380 230" style="max-width: 100%; height: auto; color: var(--text-main); width: 360px;">
                            <!-- Rácsvonalak (1 egység = 25px, origó: (165, 95)) -->
                            <g stroke="currentColor" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="3,2">
                                <line x1="15" y1="20" x2="15" y2="195" /><line x1="40" y1="20" x2="40" y2="195" />
                                <line x1="65" y1="20" x2="65" y2="195" /><line x1="90" y1="20" x2="90" y2="195" />
                                <line x1="115" y1="20" x2="115" y2="195" /><line x1="140" y1="20" x2="140" y2="195" />
                                <line x1="190" y1="20" x2="190" y2="195" /><line x1="215" y1="20" x2="215" y2="195" />
                                <line x1="240" y1="20" x2="240" y2="195" /><line x1="265" y1="20" x2="265" y2="195" />
                                <line x1="290" y1="20" x2="290" y2="195" /><line x1="315" y1="20" x2="315" y2="195" />
                                <line x1="340" y1="20" x2="340" y2="195" />
                                <line x1="15" y1="20" x2="340" y2="20" /><line x1="15" y1="45" x2="340" y2="45" />
                                <line x1="15" y1="70" x2="340" y2="70" /><line x1="15" y1="120" x2="340" y2="120" />
                                <line x1="15" y1="145" x2="340" y2="145" /><line x1="15" y1="170" x2="340" y2="170" />
                                <line x1="15" y1="195" x2="340" y2="195" />
                            </g>
                            <!-- Tengelyek -->
                            <line x1="15" y1="95" x2="352" y2="95" stroke="currentColor" stroke-width="1.5" />
                            <line x1="165" y1="195" x2="165" y2="12" stroke="currentColor" stroke-width="1.5" />
                            <polygon points="356,95 348,91.5 348,98.5" fill="currentColor" />
                            <polygon points="165,8 161.5,16 168.5,16" fill="currentColor" />
                            <!-- Osztásjelek -->
                            <g stroke="currentColor" stroke-width="1.2">
                                <line x1="40" y1="91" x2="40" y2="99" /><line x1="65" y1="91" x2="65" y2="99" />
                                <line x1="90" y1="91" x2="90" y2="99" /><line x1="115" y1="91" x2="115" y2="99" />
                                <line x1="140" y1="91" x2="140" y2="99" /><line x1="190" y1="91" x2="190" y2="99" />
                                <line x1="215" y1="91" x2="215" y2="99" /><line x1="240" y1="91" x2="240" y2="99" />
                                <line x1="265" y1="91" x2="265" y2="99" /><line x1="290" y1="91" x2="290" y2="99" />
                                <line x1="315" y1="91" x2="315" y2="99" /><line x1="340" y1="91" x2="340" y2="99" />
                                <line x1="161" y1="20" x2="169" y2="20" /><line x1="161" y1="45" x2="169" y2="45" />
                                <line x1="161" y1="70" x2="169" y2="70" /><line x1="161" y1="120" x2="169" y2="120" />
                                <line x1="161" y1="145" x2="169" y2="145" /><line x1="161" y1="170" x2="169" y2="170" />
                                <line x1="161" y1="195" x2="169" y2="195" />
                            </g>
                            <text x="348" y="110" font-size="13" font-style="italic" fill="currentColor">x</text>
                            <text x="172" y="19" font-size="13" font-style="italic" fill="currentColor">y</text>
                            <text x="190" y="112" text-anchor="middle" font-size="12" fill="currentColor">1</text>
                            <text x="174" y="74" font-size="12" fill="currentColor">1</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A függvény grafikonját úgy kapjuk meg, hogy az $x \\mapsto \\sqrt{x}$ ($x \\ge 0$) függvény grafikonját az $y$ tengely mentén $1$ egységgel negatív irányba eltoljuk. Fontosabb pontjai: $(0; -1)$, $(1; 0)$, $(4; 1)$.</p>
                            <div style="text-align: center; margin: 1rem 0;">
                                <svg viewBox="0 0 380 230" style="max-width: 100%; height: auto; color: var(--text-main); width: 360px;">
                                    <!-- Rácsvonalak (1 egység = 25px, origó: (165, 95)) -->
                                    <g stroke="currentColor" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="3,2">
                                        <line x1="15" y1="20" x2="15" y2="195" /><line x1="40" y1="20" x2="40" y2="195" />
                                        <line x1="65" y1="20" x2="65" y2="195" /><line x1="90" y1="20" x2="90" y2="195" />
                                        <line x1="115" y1="20" x2="115" y2="195" /><line x1="140" y1="20" x2="140" y2="195" />
                                        <line x1="190" y1="20" x2="190" y2="195" /><line x1="215" y1="20" x2="215" y2="195" />
                                        <line x1="240" y1="20" x2="240" y2="195" /><line x1="265" y1="20" x2="265" y2="195" />
                                        <line x1="290" y1="20" x2="290" y2="195" /><line x1="315" y1="20" x2="315" y2="195" />
                                        <line x1="340" y1="20" x2="340" y2="195" />
                                        <line x1="15" y1="20" x2="340" y2="20" /><line x1="15" y1="45" x2="340" y2="45" />
                                        <line x1="15" y1="70" x2="340" y2="70" /><line x1="15" y1="120" x2="340" y2="120" />
                                        <line x1="15" y1="145" x2="340" y2="145" /><line x1="15" y1="170" x2="340" y2="170" />
                                        <line x1="15" y1="195" x2="340" y2="195" />
                                    </g>
                                    <!-- Tengelyek -->
                                    <line x1="15" y1="95" x2="352" y2="95" stroke="currentColor" stroke-width="1.5" />
                                    <line x1="165" y1="195" x2="165" y2="12" stroke="currentColor" stroke-width="1.5" />
                                    <polygon points="356,95 348,91.5 348,98.5" fill="currentColor" />
                                    <polygon points="165,8 161.5,16 168.5,16" fill="currentColor" />
                                    <!-- Osztásjelek -->
                                    <g stroke="currentColor" stroke-width="1.2">
                                        <line x1="40" y1="91" x2="40" y2="99" /><line x1="65" y1="91" x2="65" y2="99" />
                                        <line x1="90" y1="91" x2="90" y2="99" /><line x1="115" y1="91" x2="115" y2="99" />
                                        <line x1="140" y1="91" x2="140" y2="99" /><line x1="190" y1="91" x2="190" y2="99" />
                                        <line x1="215" y1="91" x2="215" y2="99" /><line x1="240" y1="91" x2="240" y2="99" />
                                        <line x1="265" y1="91" x2="265" y2="99" /><line x1="290" y1="91" x2="290" y2="99" />
                                        <line x1="315" y1="91" x2="315" y2="99" /><line x1="340" y1="91" x2="340" y2="99" />
                                        <line x1="161" y1="20" x2="169" y2="20" /><line x1="161" y1="45" x2="169" y2="45" />
                                        <line x1="161" y1="70" x2="169" y2="70" /><line x1="161" y1="120" x2="169" y2="120" />
                                        <line x1="161" y1="145" x2="169" y2="145" /><line x1="161" y1="170" x2="169" y2="170" />
                                        <line x1="161" y1="195" x2="169" y2="195" />
                                    </g>
                                    <text x="348" y="110" font-size="13" font-style="italic" fill="currentColor">x</text>
                                    <text x="172" y="19" font-size="13" font-style="italic" fill="currentColor">y</text>
                                    <text x="190" y="112" text-anchor="middle" font-size="12" fill="currentColor">1</text>
                                    <text x="174" y="74" font-size="12" fill="currentColor">1</text>
                                    <!-- y = sqrt(x) - 1 görbe -->
                                    <path d="M 165 120 L 166 115 L 169 110 L 174 105 L 181 100 L 190 95 L 201 90 L 214 85 L 229 80 L 246 75 L 265 70 L 286 65 L 309 60 L 334 55 L 340 53.9" fill="none" stroke="currentColor" stroke-width="2.4" />
                                    <!-- Kiemelt pontok: (0;-1), (1;0), (4;1) -->
                                    <circle cx="165" cy="120" r="3.8" fill="currentColor" />
                                    <circle cx="190" cy="95" r="3.8" fill="currentColor" />
                                    <circle cx="265" cy="70" r="3.8" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Adja meg a $420$ és az $504$ legnagyobb közös osztóját! Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két szám prímtényezős felbontása:</p>
                            <p>$$420 = 2^2 \\cdot 3 \\cdot 5 \\cdot 7$$</p>
                            <p>$$504 = 2^3 \\cdot 3^2 \\cdot 7$$</p>
                            <p>A közös prímtényezők legkisebb hatványainak szorzata a legnagyobb közös osztó:</p>
                            <p>$$(420; 504) = 2^2 \\cdot 3 \\cdot 7 = \\mathbf{84}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adott az $A(2; 4)$ és a $B(3; -1)$ pont a koordináta-rendszerben. Írja fel az $\\overrightarrow{AB}$ vektort a koordinátáival! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A vektor koordinátáit a végpont és a kezdőpont megfelelő koordinátáinak különbsége adja:</p>
                            <p>$$\\overrightarrow{AB} = (3 - 2; \\; -1 - 4) = \\mathbf{(1; -5)}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy mértani sorozat második tagja $6$, harmadik tagja $9$. Számítsa ki a sorozat első hat tagjának az összegét! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat hányadosa (kvóciense):</p>
                            <p>$$q = \\frac{a_3}{a_2} = \\frac{9}{6} = 1,5$$</p>
                            <p>A sorozat első tagja:</p>
                            <p>$$a_1 = \\frac{a_2}{q} = \\frac{6}{1,5} = 4$$</p>
                            <p>Az első hat tag összege a mértani sorozat összegképletével:</p>
                            <p>$$S_6 = a_1 \\cdot \\frac{q^6 - 1}{q - 1} = 4 \\cdot \\frac{1,5^6 - 1}{1,5 - 1} = 4 \\cdot \\frac{11,390625 - 1}{0,5} = \\mathbf{83,125}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Hány olyan háromjegyű pozitív egész szám van, amelynek számjegyei különböző páratlan számok? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Összesen $5$ páratlan számjegy van ($1, 3, 5, 7, 9$). A százasok helyére ezek közül $5$-féle, a tízesek helyére a megmaradt $4$-féle, az egyesek helyére pedig a maradék $3$-féle számjegy írható:</p>
                            <p>$$5 \\cdot 4 \\cdot 3 = \\mathbf{60}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Tekintsük a következő állítást: <em>Minden út Rómába vezet.</em> Az alábbi állítások közül válassza ki azokat, amelyek tagadásai ennek az állításnak! <em>(2 pont)</em></p>
                    <ul style="list-style: none; padding-left: 1rem;">
                        <li><strong>A:</strong> Nincs olyan út, ami Rómába vezet.</li>
                        <li><strong>B:</strong> Van olyan út, amelyik nem Rómába vezet.</li>
                        <li><strong>C:</strong> Semelyik út nem vezet Rómába.</li>
                        <li><strong>D:</strong> Nem minden út vezet Rómába.</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy univerzális (<em>„Minden...”</em>) állítás tagadása egy egzisztenciális (<em>„Van olyan..., amelyik nem...”</em>, azaz <em>„Nem minden...”</em>) állítás.</p>
                            <p>Helyes válasz: $\\mathbf{B, D}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adott a $2x + 5y = 19$ egyenletű $f$ egyenes. Adja meg az $f$ egyenes és az $y = 5$ egyenletű egyenes metszéspontjának koordinátáit! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Helyettesítsük be az $y = 5$ értéket az $f$ egyenes egyenletébe:</p>
                            <p>$$2x + 5 \\cdot 5 = 19 \\implies 2x + 25 = 19 \\implies 2x = -6 \\implies x = -3$$</p>
                            <p>A metszéspont koordinátái: $\\mathbf{(-3; 5)}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Számítsa ki az $1989\\text{ cm}^3$ térfogatú gömb sugarának hosszát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A gömb térfogatképletéből ($V = \\frac{4 \\cdot r^3 \\cdot \\pi}{3}$):</p>
                            <p>$$\\frac{4 \\cdot r^3 \\cdot \\pi}{3} = 1989 \\implies r^3 = \\frac{3 \\cdot 1989}{4\\pi} \\approx 474,84 \\implies r = \\sqrt[3]{\\frac{5967}{4\\pi}} \\approx \\mathbf{7,8\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy kék és egy piros szabályos dobókockával dobva mennyi a valószínűsége annak, hogy a kék kockával nagyobb számot dobunk, mint a pirossal? Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két kockával dobható összes egyenlő valószínűségű eset száma: $6 \\cdot 6 = 36$.</p>
                            <p>A kedvező (kék; piros) számpárok: $(6; 1), (6; 2), (6; 3), (6; 4), (6; 5), (5; 1), (5; 2), (5; 3), (5; 4), (4; 1), (4; 2), (4; 3), (3; 1), (3; 2), (2; 1)$, ami összesen $15$ eset (szimmetria alapján is: a $36$ esetből $6$-szor egyformát dobunk, a maradék $30$ eset felében, azaz $15$ esetben nagyobb a kék kockán lévő szám).</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{15}{36} = \\mathbf{\\frac{5}{12}} \\; (\\approx \\mathbf{0,417})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2022-okt-kozep-part1",
            year: 2022,
            season: "október",
            part: "I",
            title: "2022. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adott a pozitív egész számok halmazának két részhalmaza:</p>
                    <ul style="list-style: none; padding-left: 1rem;">
                        <li>$A = \\{\\text{12-nél kisebb prímszámok}\\}$,</li>
                        <li>$B = \\{\\text{3-mal nem osztható egyjegyű számok}\\}$.</li>
                    </ul>
                    <p>Elemei felsorolásával adja meg az $A$, a $B$, az $A \\cap B$ és a $B \\setminus A$ halmazokat! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>$$\\mathbf{A = \\{2; 3; 5; 7; 11\\}}$$</p>
                            <p>$$\\mathbf{B = \\{1; 2; 4; 5; 7; 8\\}}$$</p>
                            <p>A két halmaz közös elemei (metszete):</p>
                            <p>$$\\mathbf{A \\cap B = \\{2; 5; 7\\}}$$</p>
                            <p>A $B$ halmaz azon elemei, amelyek nincsenek benne az $A$ halmazban:</p>
                            <p>$$\\mathbf{B \\setminus A = \\{1; 4; 8\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Hány olyan háromjegyű pozitív egész szám van, melynek mindhárom számjegye nagyobb $5$-nél? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $5$-nél nagyobb számjegyek a $6, 7, 8, 9$ ($4$ darab számjegy). Mindhárom helyiértékre ezen $4$ számjegy bármelyike kerülhet:</p>
                            <p>$$4^3 = 4 \\cdot 4 \\cdot 4 = \\mathbf{64}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Adja meg $n$ értékét úgy, hogy az alábbi egyenlőség igaz legyen! <em>(2 pont)</em></p>
                    <p>$$\\frac{2^7 \\cdot 2^6}{2^3} = 2^n$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Azonos alapú hatványok szorzásakor és osztásakor a kitevőkkel végzett műveletek alapján:</p>
                            <p>$$\\frac{2^{7+6}}{2^3} = \\frac{2^{13}}{2^3} = 2^{13-3} = 2^{10} \\implies n = \\mathbf{10}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy $35\\text{ g}$ tömegű csokoládészelet csomagolásán az olvasható, hogy $100\\text{ g}$ termék $520\\text{ kcal}$ energiát tartalmaz. Hány $\\text{kcal}$ energiát tartalmaz ez a csokoládészelet? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egyenes arányossággal ($35\\text{ g} = 0,35 \\cdot 100\\text{ g}$):</p>
                            <p>$$0,35 \\cdot 520 = \\mathbf{182\\text{ kcal}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Az alábbi ábrán a $[-3; 2]$ zárt intervallumon értelmezett $x \\mapsto -(x + 1)^2 + 5$ függvény grafikonja látható. Adja meg a függvény értékkészletét és maximumának helyét! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 260 280" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                            <!-- Rácsvonalak (1 egység = 26px, origó: (116, 152)) -->
                            <g stroke="currentColor" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="3,2">
                                <line x1="12" y1="12" x2="12" y2="268" /><line x1="38" y1="12" x2="38" y2="268" />
                                <line x1="64" y1="12" x2="64" y2="268" /><line x1="90" y1="12" x2="90" y2="268" />
                                <line x1="142" y1="12" x2="142" y2="268" /><line x1="168" y1="12" x2="168" y2="268" />
                                <line x1="194" y1="12" x2="194" y2="268" /><line x1="220" y1="12" x2="220" y2="268" />
                                <line x1="12" y1="22" x2="232" y2="22" /><line x1="12" y1="48" x2="232" y2="48" />
                                <line x1="12" y1="74" x2="232" y2="74" /><line x1="12" y1="100" x2="232" y2="100" />
                                <line x1="12" y1="126" x2="232" y2="126" /><line x1="12" y1="178" x2="232" y2="178" />
                                <line x1="12" y1="204" x2="232" y2="204" /><line x1="12" y1="230" x2="232" y2="230" />
                                <line x1="12" y1="256" x2="232" y2="256" />
                            </g>
                            <!-- Tengelyek -->
                            <line x1="12" y1="152" x2="244" y2="152" stroke="currentColor" stroke-width="1.5" />
                            <line x1="116" y1="268" x2="116" y2="10" stroke="currentColor" stroke-width="1.5" />
                            <polygon points="248,152 240,148.5 240,155.5" fill="currentColor" />
                            <polygon points="116,6 112.5,14 119.5,14" fill="currentColor" />
                            <!-- Osztásjelek -->
                            <g stroke="currentColor" stroke-width="1.2">
                                <line x1="38" y1="148" x2="38" y2="156" /><line x1="64" y1="148" x2="64" y2="156" />
                                <line x1="90" y1="148" x2="90" y2="156" /><line x1="142" y1="148" x2="142" y2="156" />
                                <line x1="168" y1="148" x2="168" y2="156" /><line x1="194" y1="148" x2="194" y2="156" />
                                <line x1="220" y1="148" x2="220" y2="156" />
                                <line x1="112" y1="22" x2="120" y2="22" /><line x1="112" y1="48" x2="120" y2="48" />
                                <line x1="112" y1="74" x2="120" y2="74" /><line x1="112" y1="100" x2="120" y2="100" />
                                <line x1="112" y1="126" x2="120" y2="126" /><line x1="112" y1="178" x2="120" y2="178" />
                                <line x1="112" y1="204" x2="120" y2="204" /><line x1="112" y1="230" x2="120" y2="230" />
                                <line x1="112" y1="256" x2="120" y2="256" />
                            </g>
                            <text x="242" y="168" font-size="13" font-style="italic" fill="currentColor">x</text>
                            <text x="103" y="18" font-size="13" font-style="italic" fill="currentColor">y</text>
                            <text x="142" y="168" text-anchor="middle" font-size="12" fill="currentColor">1</text>
                            <text x="105" y="130" text-anchor="end" font-size="12" fill="currentColor">1</text>
                            <!-- Parabola: y = -(x+1)^2 + 5, x in [-3, 2] -->
                            <path d="M 38 126 Q 90 -82 168 256" fill="none" stroke="currentColor" stroke-width="2.2" />
                            <!-- Végpontok: (-3; 1) -> (38, 126) és (2; -4) -> (168, 256) -->
                            <circle cx="38" cy="126" r="3.8" fill="currentColor" />
                            <circle cx="168" cy="256" r="3.8" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A grafikonról leolvasható (és helyettesítéssel ellenőrizhető), hogy a függvény legkisebb értéke az $x = 2$ helyen felvett $-(2+1)^2 + 5 = -4$, legnagyobb értéke pedig az $x = -1$ helyen felvett $5$.</p>
                            <ul>
                                <li>Értékkészlet: $\\mathbf{[-4; 5]}$ (azaz $-4 \\le y \\le 5$)</li>
                                <li>A maximum helye: $\\mathbf{-1}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Adja meg egy konvex nyolcszög átlóinak számát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $n$ oldalú konvex sokszög átlóinak száma $\\frac{n(n-3)}{2}$:</p>
                            <p>$$\\frac{8 \\cdot 5}{2} = \\mathbf{20}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adja meg $x$ értékét három tizedesjegyre kerekítve, ha $10^x = 30$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A tízes alapú logaritmus definíciója alapján:</p>
                            <p>$$x = \\lg 30 \\approx \\mathbf{1,477}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> A valós számok halmazán értelmezett $x \\mapsto 5x - 3$ függvény grafikonja a $P$ pontban metszi az $x$ tengelyt. Adja meg a $P$ pont első koordinátáját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $x$ tengelyen lévő pont második koordinátája $0$ (a függvény zérushelyét keressük):</p>
                            <p>$$5x - 3 = 0 \\implies 5x = 3 \\implies x = \\mathbf{\\frac{3}{5}} \\; (= \\mathbf{0,6})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Rajzoljon egy olyan hatpontú gráfot, melyben két pontnak egyenlő a fokszáma, a többi négy fokszám viszont ettől és egymástól is különbözik! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 220 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 200px;">
                            <circle cx="70" cy="25" r="4.5" fill="currentColor" />
                            <circle cx="150" cy="25" r="4.5" fill="currentColor" />
                            <circle cx="25" cy="95" r="4.5" fill="currentColor" />
                            <circle cx="195" cy="95" r="4.5" fill="currentColor" />
                            <circle cx="70" cy="165" r="4.5" fill="currentColor" />
                            <circle cx="150" cy="165" r="4.5" fill="currentColor" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy lehetséges megfelelő hatpontú gráf (amelyben a fokszámok: $0, 1, 2, 2, 3, 4$):</p>
                            <div style="text-align: center; margin: 1rem 0;">
                                <svg viewBox="0 0 240 200" style="max-width: 100%; height: auto; color: var(--text-main); width: 220px;">
                                    <!-- Élek: (70,30) fokszáma 4, (170,30) fokszáma 3, (170,170) fokszáma 2, (210,100) fokszáma 2, (70,170) fokszáma 1, (30,100) fokszáma 0 -->
                                    <g stroke="currentColor" stroke-width="1.8">
                                        <line x1="70" y1="30" x2="170" y2="30" />
                                        <line x1="70" y1="30" x2="210" y2="100" />
                                        <line x1="70" y1="30" x2="170" y2="170" />
                                        <line x1="70" y1="30" x2="70" y2="170" />
                                        <line x1="170" y1="30" x2="210" y2="100" />
                                        <line x1="170" y1="30" x2="170" y2="170" />
                                    </g>
                                    <!-- Csúcsok -->
                                    <circle cx="70" cy="30" r="4.5" fill="currentColor" />
                                    <circle cx="170" cy="30" r="4.5" fill="currentColor" />
                                    <circle cx="30" cy="100" r="4.5" fill="currentColor" />
                                    <circle cx="210" cy="100" r="4.5" fill="currentColor" />
                                    <circle cx="70" cy="170" r="4.5" fill="currentColor" />
                                    <circle cx="170" cy="170" r="4.5" fill="currentColor" />
                                    <!-- Fokszám feliratok -->
                                    <text x="56" y="24" font-size="11" fill="currentColor">(4)</text>
                                    <text x="176" y="24" font-size="11" fill="currentColor">(3)</text>
                                    <text x="12" y="104" font-size="11" fill="currentColor">(0)</text>
                                    <text x="217" y="104" font-size="11" fill="currentColor">(2)</text>
                                    <text x="54" y="182" font-size="11" fill="currentColor">(1)</text>
                                    <text x="176" y="182" font-size="11" fill="currentColor">(2)</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Számítsa ki az alábbi háromszögben a $30^\\circ$-os szöggel szemközti oldal hosszát! Megoldását részletezze! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 320 185" style="max-width: 100%; height: auto; color: var(--text-main); width: 300px;">
                            <!-- Háromszög csúcsok: A=(280,155), B=(40,155), C=(125,40) -->
                            <polygon points="280,155 40,155 125,40" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <!-- Szögívek -->
                            <path d="M 244 155 A 36 36 0 0 1 251 133" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <path d="M 70 155 A 30 30 0 0 0 58 131" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <path d="M 108 63 A 26 26 0 0 0 144 61" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <!-- Oldal- és szögfeliratok -->
                            <text x="160" y="173" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">c</text>
                            <text x="68" y="92" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">a</text>
                            <text x="218" y="88" text-anchor="start" font-size="13" fill="currentColor"><em>b</em> = 6 cm</text>
                            <text x="234" y="149" text-anchor="end" font-size="12" fill="currentColor">30°</text>
                            <text x="76" y="148" text-anchor="start" font-size="13" font-style="italic" fill="currentColor">β</text>
                            <text x="126" y="79" text-anchor="middle" font-size="12" fill="currentColor">100°</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A háromszög belső szögeinek összege $180^\\circ$, ezért a $b$ oldallal szemközti $\\beta$ szög nagysága:</p>
                            <p>$$\\beta = 180^\\circ - 30^\\circ - 100^\\circ = 50^\\circ$$</p>
                            <p>A szinusztétel alapján:</p>
                            <p>$$\\frac{a}{6} = \\frac{\\sin 30^\\circ}{\\sin 50^\\circ} \\implies a = \\frac{6 \\cdot \\sin 30^\\circ}{\\sin 50^\\circ} \\approx \\mathbf{3,92\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy minőségellenőr megszámolta hat gyufásdobozban a gyufaszálak számát. A kapott adatokat az alábbi táblázat tartalmazza. Számítsa ki az adatok átlagát és szórását! <em>(3 pont)</em></p>
                    <div style="overflow-x: auto; margin: 0.75rem 0;">
                        <table style="border-collapse: collapse; text-align: center; width: 100%; max-width: 520px; margin: 0 auto;">
                            <tr>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">doboz</th>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">első</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">második</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">harmadik</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">negyedik</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">ötödik</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">hatodik</td>
                            </tr>
                            <tr>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">szálak száma (db)</th>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">$43$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">$40$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">$42$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">$39$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">$40$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 8px;">$36$</td>
                            </tr>
                        </table>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az adatok számtani átlaga:</p>
                            <p>$$\\bar{x} = \\frac{43 + 40 + 42 + 39 + 40 + 36}{6} = \\frac{240}{6} = \\mathbf{40}$$</p>
                            <p>Az adatok szórása:</p>
                            <p>$$\\sigma = \\sqrt{\\frac{3^2 + 0^2 + 2^2 + (-1)^2 + 0^2 + (-4)^2}{6}} = \\sqrt{\\frac{9 + 0 + 4 + 1 + 0 + 16}{6}} = \\sqrt{\\frac{30}{6}} = \\mathbf{\\sqrt{5}} \\; (\\approx \\mathbf{2,24})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy szabályos dobókockával kétszer dobunk. Mennyi a valószínűsége annak, hogy a két dobott szám szorzata $6$ lesz? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Két kockadobásnál az összes egyenlő valószínűségű eset (rendezett számpár) száma: $6 \\cdot 6 = 36$.</p>
                            <p>Kedvező esetben a két dobott szám szorzata $6$: $(1; 6), \\; (6; 1), \\; (2; 3), \\; (3; 2)$ — ez összesen $4$ kedvező eset.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{4}{36} = \\mathbf{\\frac{1}{9}} \\; (\\approx \\mathbf{0,111})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2022-maj-kozep-part1",
            year: 2022,
            season: "május",
            part: "I",
            title: "2022. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Az $A$ és $B$ halmazokról tudjuk, hogy $A = \\{2; 3; 5\\}$, $A \\cap B = \\{2; 3\\}$, $A \\cup B = \\{1; 2; 3; 4; 5\\}$. Elemei felsorolásával adja meg a $B$ halmazt! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $B$ halmaz tartalmazza az $A \\cap B = \\{2; 3\\}$ közös elemeket, valamint az $A \\cup B$ unió $A$-n kívüli elemeit ($1$-et és $4$-et), de az $5$-öt nem:</p>
                            <p>$$\\mathbf{B = \\{1; 2; 3; 4\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Hány éle van egy tízpontú teljes gráfnak? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $n$ csúcsú teljes gráf éleinek száma $\\frac{n(n-1)}{2}$:</p>
                            <p>$$\\frac{10 \\cdot 9}{2} = \\mathbf{45}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Melyik az a szám, amely $10$-zel kisebb az ellentettjénél? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje a keresett számot $x$. A feladat szövege alapján:</p>
                            <p>$$x = -x - 10 \\implies 2x = -10 \\implies x = \\mathbf{-5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Válassza ki az alábbiak közül a valós számok halmazán értelmezett $x \\mapsto (x - 2)^2$ függvény grafikonját! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 440 440" style="max-width: 100%; height: auto; color: var(--text-main); width: 420px;">
                            <!-- Külső és osztó keret -->
                            <rect x="2" y="2" width="436" height="436" fill="none" stroke="currentColor" stroke-width="1" />
                            <line x1="220" y1="2" x2="220" y2="438" stroke="currentColor" stroke-width="1" />
                            <line x1="2" y1="220" x2="438" y2="220" stroke="currentColor" stroke-width="1" />

                            <!-- A) panel (bal felső, origó: (96, 128), 1 egység = 16px, y = x^2 + 2) -->
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.8" stroke-dasharray="2,2">
                                <line x1="32" y1="16" x2="32" y2="176" /><line x1="48" y1="16" x2="48" y2="176" />
                                <line x1="64" y1="16" x2="64" y2="176" /><line x1="80" y1="16" x2="80" y2="176" />
                                <line x1="112" y1="16" x2="112" y2="176" /><line x1="128" y1="16" x2="128" y2="176" />
                                <line x1="144" y1="16" x2="144" y2="176" /><line x1="160" y1="16" x2="160" y2="176" />
                                <line x1="176" y1="16" x2="176" y2="176" />
                                <line x1="24" y1="32" x2="184" y2="32" /><line x1="24" y1="48" x2="184" y2="48" />
                                <line x1="24" y1="64" x2="184" y2="64" /><line x1="24" y1="80" x2="184" y2="80" />
                                <line x1="24" y1="96" x2="184" y2="96" /><line x1="24" y1="112" x2="184" y2="112" />
                                <line x1="24" y1="144" x2="184" y2="144" /><line x1="24" y1="160" x2="184" y2="160" />
                            </g>
                            <line x1="24" y1="128" x2="192" y2="128" stroke="currentColor" stroke-width="1.3" />
                            <line x1="96" y1="178" x2="96" y2="12" stroke="currentColor" stroke-width="1.3" />
                            <polygon points="196,128 189,125 189,131" fill="currentColor" />
                            <polygon points="96,8 93,15 99,15" fill="currentColor" />
                            <g stroke="currentColor" stroke-width="1">
                                <line x1="32" y1="125" x2="32" y2="131" /><line x1="48" y1="125" x2="48" y2="131" />
                                <line x1="64" y1="125" x2="64" y2="131" /><line x1="80" y1="125" x2="80" y2="131" />
                                <line x1="112" y1="125" x2="112" y2="131" /><line x1="128" y1="125" x2="128" y2="131" />
                                <line x1="144" y1="125" x2="144" y2="131" /><line x1="160" y1="125" x2="160" y2="131" />
                                <line x1="176" y1="125" x2="176" y2="131" />
                                <line x1="93" y1="32" x2="99" y2="32" /><line x1="93" y1="48" x2="99" y2="48" />
                                <line x1="93" y1="64" x2="99" y2="64" /><line x1="93" y1="80" x2="99" y2="80" />
                                <line x1="93" y1="96" x2="99" y2="96" /><line x1="93" y1="112" x2="99" y2="112" />
                                <line x1="93" y1="144" x2="99" y2="144" /><line x1="93" y1="160" x2="99" y2="160" />
                            </g>
                            <text x="188" y="141" font-size="11" font-style="italic" fill="currentColor">x</text>
                            <text x="102" y="19" font-size="11" font-style="italic" fill="currentColor">y</text>
                            <text x="112" y="142" text-anchor="middle" font-size="10" fill="currentColor">1</text>
                            <text x="103" y="116" font-size="10" fill="currentColor">1</text>
                            <path d="M 60 15 Q 96 177 132 15" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <text x="110" y="206" text-anchor="middle" font-size="13" fill="currentColor">A)</text>

                            <!-- B) panel (jobb felső, origó: (316, 128), 1 egység = 16px, y = x^2 - 2) -->
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.8" stroke-dasharray="2,2">
                                <line x1="252" y1="16" x2="252" y2="176" /><line x1="268" y1="16" x2="268" y2="176" />
                                <line x1="284" y1="16" x2="284" y2="176" /><line x1="300" y1="16" x2="300" y2="176" />
                                <line x1="332" y1="16" x2="332" y2="176" /><line x1="348" y1="16" x2="348" y2="176" />
                                <line x1="364" y1="16" x2="364" y2="176" /><line x1="380" y1="16" x2="380" y2="176" />
                                <line x1="396" y1="16" x2="396" y2="176" />
                                <line x1="244" y1="32" x2="404" y2="32" /><line x1="244" y1="48" x2="404" y2="48" />
                                <line x1="244" y1="64" x2="404" y2="64" /><line x1="244" y1="80" x2="404" y2="80" />
                                <line x1="244" y1="96" x2="404" y2="96" /><line x1="244" y1="112" x2="404" y2="112" />
                                <line x1="244" y1="144" x2="404" y2="144" /><line x1="244" y1="160" x2="404" y2="160" />
                            </g>
                            <line x1="244" y1="128" x2="412" y2="128" stroke="currentColor" stroke-width="1.3" />
                            <line x1="316" y1="178" x2="316" y2="12" stroke="currentColor" stroke-width="1.3" />
                            <polygon points="416,128 409,125 409,131" fill="currentColor" />
                            <polygon points="316,8 313,15 319,15" fill="currentColor" />
                            <g stroke="currentColor" stroke-width="1">
                                <line x1="252" y1="125" x2="252" y2="131" /><line x1="268" y1="125" x2="268" y2="131" />
                                <line x1="284" y1="125" x2="284" y2="131" /><line x1="300" y1="125" x2="300" y2="131" />
                                <line x1="332" y1="125" x2="332" y2="131" /><line x1="348" y1="125" x2="348" y2="131" />
                                <line x1="364" y1="125" x2="364" y2="131" /><line x1="380" y1="125" x2="380" y2="131" />
                                <line x1="396" y1="125" x2="396" y2="131" />
                                <line x1="313" y1="32" x2="319" y2="32" /><line x1="313" y1="48" x2="319" y2="48" />
                                <line x1="313" y1="64" x2="319" y2="64" /><line x1="313" y1="80" x2="319" y2="80" />
                                <line x1="313" y1="96" x2="319" y2="96" /><line x1="313" y1="112" x2="319" y2="112" />
                                <line x1="313" y1="144" x2="319" y2="144" /><line x1="313" y1="160" x2="319" y2="160" />
                            </g>
                            <text x="408" y="141" font-size="11" font-style="italic" fill="currentColor">x</text>
                            <text x="322" y="19" font-size="11" font-style="italic" fill="currentColor">y</text>
                            <text x="332" y="142" text-anchor="middle" font-size="10" fill="currentColor">1</text>
                            <text x="323" y="116" font-size="10" fill="currentColor">1</text>
                            <path d="M 268 16 Q 316 304 364 16" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <text x="330" y="206" text-anchor="middle" font-size="13" fill="currentColor">B)</text>

                            <!-- C) panel (bal alsó, origó: (96, 348), 1 egység = 16px, y = (x - 2)^2) -->
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.8" stroke-dasharray="2,2">
                                <line x1="32" y1="236" x2="32" y2="396" /><line x1="48" y1="236" x2="48" y2="396" />
                                <line x1="64" y1="236" x2="64" y2="396" /><line x1="80" y1="236" x2="80" y2="396" />
                                <line x1="112" y1="236" x2="112" y2="396" /><line x1="128" y1="236" x2="128" y2="396" />
                                <line x1="144" y1="236" x2="144" y2="396" /><line x1="160" y1="236" x2="160" y2="396" />
                                <line x1="176" y1="236" x2="176" y2="396" />
                                <line x1="24" y1="252" x2="184" y2="252" /><line x1="24" y1="268" x2="184" y2="268" />
                                <line x1="24" y1="284" x2="184" y2="284" /><line x1="24" y1="300" x2="184" y2="300" />
                                <line x1="24" y1="316" x2="184" y2="316" /><line x1="24" y1="332" x2="184" y2="332" />
                                <line x1="24" y1="364" x2="184" y2="364" /><line x1="24" y1="380" x2="184" y2="380" />
                            </g>
                            <line x1="24" y1="348" x2="192" y2="348" stroke="currentColor" stroke-width="1.3" />
                            <line x1="96" y1="398" x2="96" y2="232" stroke="currentColor" stroke-width="1.3" />
                            <polygon points="196,348 189,345 189,351" fill="currentColor" />
                            <polygon points="96,228 93,235 99,235" fill="currentColor" />
                            <g stroke="currentColor" stroke-width="1">
                                <line x1="32" y1="345" x2="32" y2="351" /><line x1="48" y1="345" x2="48" y2="351" />
                                <line x1="64" y1="345" x2="64" y2="351" /><line x1="80" y1="345" x2="80" y2="351" />
                                <line x1="112" y1="345" x2="112" y2="351" /><line x1="128" y1="345" x2="128" y2="351" />
                                <line x1="144" y1="345" x2="144" y2="351" /><line x1="160" y1="345" x2="160" y2="351" />
                                <line x1="176" y1="345" x2="176" y2="351" />
                                <line x1="93" y1="252" x2="99" y2="252" /><line x1="93" y1="268" x2="99" y2="268" />
                                <line x1="93" y1="284" x2="99" y2="284" /><line x1="93" y1="300" x2="99" y2="300" />
                                <line x1="93" y1="316" x2="99" y2="316" /><line x1="93" y1="332" x2="99" y2="332" />
                                <line x1="93" y1="364" x2="99" y2="364" /><line x1="93" y1="380" x2="99" y2="380" />
                            </g>
                            <text x="188" y="361" font-size="11" font-style="italic" fill="currentColor">x</text>
                            <text x="102" y="239" font-size="11" font-style="italic" fill="currentColor">y</text>
                            <text x="112" y="362" text-anchor="middle" font-size="10" fill="currentColor">1</text>
                            <text x="103" y="336" font-size="10" fill="currentColor">1</text>
                            <path d="M 85 236 Q 128 460 171 236" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <text x="110" y="426" text-anchor="middle" font-size="13" fill="currentColor">C)</text>

                            <!-- D) panel (jobb alsó, origó: (316, 348), 1 egység = 16px, y = (x + 2)^2) -->
                            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.8" stroke-dasharray="2,2">
                                <line x1="252" y1="236" x2="252" y2="396" /><line x1="268" y1="236" x2="268" y2="396" />
                                <line x1="284" y1="236" x2="284" y2="396" /><line x1="300" y1="236" x2="300" y2="396" />
                                <line x1="332" y1="236" x2="332" y2="396" /><line x1="348" y1="236" x2="348" y2="396" />
                                <line x1="364" y1="236" x2="364" y2="396" /><line x1="380" y1="236" x2="380" y2="396" />
                                <line x1="396" y1="236" x2="396" y2="396" />
                                <line x1="244" y1="252" x2="404" y2="252" /><line x1="244" y1="268" x2="404" y2="268" />
                                <line x1="244" y1="284" x2="404" y2="284" /><line x1="244" y1="300" x2="404" y2="300" />
                                <line x1="244" y1="316" x2="404" y2="316" /><line x1="244" y1="332" x2="404" y2="332" />
                                <line x1="244" y1="364" x2="404" y2="364" /><line x1="244" y1="380" x2="404" y2="380" />
                            </g>
                            <line x1="244" y1="348" x2="412" y2="348" stroke="currentColor" stroke-width="1.3" />
                            <line x1="316" y1="398" x2="316" y2="232" stroke="currentColor" stroke-width="1.3" />
                            <polygon points="416,348 409,345 409,351" fill="currentColor" />
                            <polygon points="316,228 313,235 319,235" fill="currentColor" />
                            <g stroke="currentColor" stroke-width="1">
                                <line x1="252" y1="345" x2="252" y2="351" /><line x1="268" y1="345" x2="268" y2="351" />
                                <line x1="284" y1="345" x2="284" y2="351" /><line x1="300" y1="345" x2="300" y2="351" />
                                <line x1="332" y1="345" x2="332" y2="351" /><line x1="348" y1="345" x2="348" y2="351" />
                                <line x1="364" y1="345" x2="364" y2="351" /><line x1="380" y1="345" x2="380" y2="351" />
                                <line x1="396" y1="345" x2="396" y2="351" />
                                <line x1="313" y1="252" x2="319" y2="252" /><line x1="313" y1="268" x2="319" y2="268" />
                                <line x1="313" y1="284" x2="319" y2="284" /><line x1="313" y1="300" x2="319" y2="300" />
                                <line x1="313" y1="316" x2="319" y2="316" /><line x1="313" y1="332" x2="319" y2="332" />
                                <line x1="313" y1="364" x2="319" y2="364" /><line x1="313" y1="380" x2="319" y2="380" />
                            </g>
                            <text x="408" y="361" font-size="11" font-style="italic" fill="currentColor">x</text>
                            <text x="322" y="239" font-size="11" font-style="italic" fill="currentColor">y</text>
                            <text x="332" y="362" text-anchor="middle" font-size="10" fill="currentColor">1</text>
                            <text x="323" y="336" font-size="10" fill="currentColor">1</text>
                            <path d="M 241 236 Q 284 460 327 236" fill="none" stroke="currentColor" stroke-width="1.8" />
                            <text x="330" y="426" text-anchor="middle" font-size="13" fill="currentColor">D)</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $x \\mapsto (x - 2)^2$ függvény grafikonját úgy kapjuk, hogy az $x \\mapsto x^2$ alapfüggvény paraboláját az $x$ tengely mentén $2$ egységgel pozitív irányba eltoljuk. A parabola tengelypontja így a $(2; 0)$ pontban van, tengelymetszete pedig a $(0; 4)$ pont.</p>
                            <p>Helyes válasz: $\\mathbf{C}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy derékszögű háromszög egyik befogója $5\\text{ cm}$ hosszú, a háromszög ezzel szemközti szöge $32^\\circ$-os. Számítsa ki a másik befogó hosszát! Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje a másik befogó hosszát $a$. A derékszögű háromszögben a $32^\\circ$-os szög tangense a szemközti és a szomszédos befogó hányadosa:</p>
                            <p>$$\\operatorname{tg} 32^\\circ = \\frac{5}{a} \\implies a = \\frac{5}{\\operatorname{tg} 32^\\circ} \\approx \\mathbf{8\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy feleletválasztós teszt $5$ kérdésből áll, minden kérdésnél négy válaszlehetőség van. Hányféleképpen lehet az $5$ kérdésből álló tesztet kitölteni, ha minden kérdésnél egy választ kell megjelölni? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mind az $5$ kérdésnél egymástól függetlenül $4$-féle lehetőség közül választhatunk:</p>
                            <p>$$4^5 = \\mathbf{1024}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy mértani sorozat második tagja $1,5$, hányadosa $3$. Számítsa ki a sorozat hatodik tagját és az első tíz tagjának az összegét! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A sorozat hatodik tagja a második tagból kiindulva ($a_2 = 1,5$, $q = 3$):</p>
                            <p>$$a_6 = a_2 \\cdot q^4 = 1,5 \\cdot 3^4 = 1,5 \\cdot 81 = \\mathbf{121,5}$$</p>
                            <p>A sorozat első tagja $a_1 = \\frac{a_2}{q} = \\frac{1,5}{3} = 0,5$, így az első tíz tag összege:</p>
                            <p>$$S_{10} = a_1 \\cdot \\frac{q^{10} - 1}{q - 1} = 0,5 \\cdot \\frac{3^{10} - 1}{3 - 1} = 0,5 \\cdot \\frac{59\\,048}{2} = \\mathbf{14\\,762}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Számítsa ki az $A(5; -3)$ és $B(1; 0)$ pontok távolságát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két pont távolságképletével:</p>
                            <p>$$d_{AB} = \\sqrt{(5 - 1)^2 + (-3 - 0)^2} = \\sqrt{4^2 + (-3)^2} = \\sqrt{16 + 9} = \\sqrt{25} = \\mathbf{5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Az ábrán látható kocka $A$ csúcsából kiinduló élvektorai $\\mathbf{p}$, $\\mathbf{q}$ és $\\mathbf{r}$. Fejezze ki $\\mathbf{p}$, $\\mathbf{q}$ és $\\mathbf{r}$ segítségével a $\\overrightarrow{BH}$ vektort! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 260 220" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                            <defs>
                                <marker id="vec-arrow-22maj" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <!-- Kocka csúcsok: A=(36,184), B=(166,184), F=(166,54), E=(36,54), D=(96,144), C=(226,144), G=(226,14), H=(96,14) -->
                            <!-- Hátsó szaggatott élek -->
                            <g stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3">
                                <line x1="96" y1="14" x2="96" y2="144" />
                                <line x1="96" y1="144" x2="226" y2="144" />
                            </g>
                            <!-- Látható élek -->
                            <g stroke="currentColor" stroke-width="1.5" fill="none">
                                <line x1="36" y1="54" x2="166" y2="54" />
                                <line x1="166" y1="54" x2="166" y2="184" />
                                <line x1="36" y1="54" x2="96" y2="14" />
                                <line x1="166" y1="54" x2="226" y2="14" />
                                <line x1="96" y1="14" x2="226" y2="14" />
                                <line x1="226" y1="14" x2="226" y2="144" />
                                <line x1="166" y1="184" x2="226" y2="144" />
                            </g>
                            <!-- Élvektorok A-ból -->
                            <line x1="36" y1="184" x2="166" y2="184" stroke="currentColor" stroke-width="2" marker-end="url(#vec-arrow-22maj)" />
                            <line x1="36" y1="184" x2="96" y2="144" stroke="currentColor" stroke-width="2" marker-end="url(#vec-arrow-22maj)" />
                            <line x1="36" y1="184" x2="36" y2="54" stroke="currentColor" stroke-width="2" marker-end="url(#vec-arrow-22maj)" />
                            <!-- Csúcsfeliratok -->
                            <text x="22" y="196" font-size="13" font-style="italic" fill="currentColor">A</text>
                            <text x="171" y="196" font-size="13" font-style="italic" fill="currentColor">B</text>
                            <text x="233" y="148" font-size="13" font-style="italic" fill="currentColor">C</text>
                            <text x="103" y="138" font-size="13" font-style="italic" fill="currentColor">D</text>
                            <text x="20" y="56" font-size="13" font-style="italic" fill="currentColor">E</text>
                            <text x="173" y="61" font-size="13" font-style="italic" fill="currentColor">F</text>
                            <text x="233" y="18" font-size="13" font-style="italic" fill="currentColor">G</text>
                            <text x="82" y="14" font-size="13" font-style="italic" fill="currentColor">H</text>
                            <!-- Vektorfeliratok -->
                            <text x="101" y="201" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">p</text>
                            <text x="58" y="159" font-size="13" font-weight="bold" fill="currentColor">q</text>
                            <text x="21" y="122" font-size="13" font-weight="bold" fill="currentColor">r</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $B$ csúcsból a $H$ csúcsba eljuthatunk a $B \\to F \\to G \\to H$ éleken keresztül (vagy az $\\overrightarrow{AH} - \\overrightarrow{AB}$ különbségvektorral):</p>
                            <p>$$\\overrightarrow{BH} = \\overrightarrow{BF} + \\overrightarrow{FG} + \\overrightarrow{GH} = \\mathbf{r + q - p} \\; (= \\mathbf{-p + q + r})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adott a $[-8; 4]$ zárt intervallumon értelmezett $x \\mapsto \\frac{1}{2}x + 3$ függvény. Adja meg a függvény zérushelyét és értékkészletét! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A zérushely meghatározásához a függvényértéket egyenlővé tesszük nullával:</p>
                            <p>$$\\frac{1}{2}x + 3 = 0 \\implies \\frac{1}{2}x = -3 \\implies x = \\mathbf{-6}$$</p>
                            <p>Mivel a függvény szigorúan monoton növekvő a $[-8; 4]$ zárt intervallumon, a legkisebb értéket az intervallum bal végpontjában ($f(-8) = \\frac{1}{2} \\cdot (-8) + 3 = -1$), a legnagyobbat pedig a jobb végpontjában ($f(4) = \\frac{1}{2} \\cdot 4 + 3 = 5$) veszi fel:</p>
                            <p>Az értékkészlet: $\\mathbf{[-1; 5]}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> 2021. október közepén közvéleménykutató szavazást indított a Budapesti Közlekedési Központ (BKK), melyben arra voltak kíváncsiak, hogy az utasok $30$, $60$ vagy $90$ perces időalapú mobiljegyet szeretnének-e leginkább. A szavazásból kiderült, hogy a válaszadók fele $60$ perces jegyet szeretne, $30$ százalékuk választotta a $90$ perceset, $20$ százalékuk pedig a $30$ perceset. Készítsen kördiagramot a szavazás eredményéről! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 280 230" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                            <!-- Kör középpontja: (140, 115), sugár: 76 -->
                            <circle cx="140" cy="115" r="76" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" />
                            <circle cx="140" cy="115" r="2.5" fill="currentColor" />
                            <!-- Osztásjelek 10 fokonként -->
                            <g stroke="currentColor" stroke-width="1">
                                <line x1="212" y1="115" x2="220" y2="115" />
                                <line x1="210.9" y1="102.5" x2="218.8" y2="101.1" />
                                <line x1="207.7" y1="90.4" x2="215.2" y2="87.6" />
                                <line x1="202.4" y1="79" x2="209.3" y2="75" />
                                <line x1="195.2" y1="68.7" x2="201.3" y2="63.6" />
                                <line x1="186.3" y1="59.8" x2="191.4" y2="53.7" />
                                <line x1="176" y1="52.6" x2="180" y2="45.7" />
                                <line x1="164.6" y1="47.3" x2="167.4" y2="39.8" />
                                <line x1="152.5" y1="44.1" x2="153.9" y2="36.2" />
                                <line x1="140" y1="35" x2="140" y2="43" />
                                <line x1="127.5" y1="44.1" x2="126.1" y2="36.2" />
                                <line x1="115.4" y1="47.3" x2="112.6" y2="39.8" />
                                <line x1="104" y1="52.6" x2="100" y2="45.7" />
                                <line x1="93.7" y1="59.8" x2="88.6" y2="53.7" />
                                <line x1="84.8" y1="68.7" x2="78.7" y2="63.6" />
                                <line x1="77.6" y1="79" x2="70.7" y2="75" />
                                <line x1="72.3" y1="90.4" x2="64.8" y2="87.6" />
                                <line x1="69.1" y1="102.5" x2="61.2" y2="101.1" />
                                <line x1="60" y1="115" x2="68" y2="115" />
                                <line x1="69.1" y1="127.5" x2="61.2" y2="128.9" />
                                <line x1="72.3" y1="139.6" x2="64.8" y2="142.4" />
                                <line x1="77.6" y1="151" x2="70.7" y2="155" />
                                <line x1="84.8" y1="161.3" x2="78.7" y2="166.4" />
                                <line x1="93.7" y1="170.2" x2="88.6" y2="176.3" />
                                <line x1="104" y1="177.4" x2="100" y2="184.3" />
                                <line x1="115.4" y1="182.7" x2="112.6" y2="190.2" />
                                <line x1="127.5" y1="185.9" x2="126.1" y2="193.8" />
                                <line x1="140" y1="187" x2="140" y2="195" />
                                <line x1="152.5" y1="185.9" x2="153.9" y2="193.8" />
                                <line x1="164.6" y1="182.7" x2="167.4" y2="190.2" />
                                <line x1="176" y1="177.4" x2="180" y2="184.3" />
                                <line x1="186.3" y1="170.2" x2="191.4" y2="176.3" />
                                <line x1="195.2" y1="161.3" x2="201.3" y2="166.4" />
                                <line x1="202.4" y1="151" x2="209.3" y2="155" />
                                <line x1="207.7" y1="139.6" x2="215.2" y2="142.4" />
                                <line x1="210.9" y1="127.5" x2="218.8" y2="128.9" />
                            </g>
                            <text x="225" y="119" font-size="12" fill="currentColor">0°</text>
                            <text x="140" y="26" text-anchor="middle" font-size="12" fill="currentColor">90°</text>
                            <text x="55" y="119" text-anchor="end" font-size="12" fill="currentColor">180°</text>
                            <text x="140" y="212" text-anchor="middle" font-size="12" fill="currentColor">270°</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az egyes jegytípusokhoz tartozó körcikkek középponti szögei:</p>
                            <ul>
                                <li>$60$ perces jegy ($50\\%$): $0,5 \\cdot 360^\\circ = \\mathbf{180^\\circ}$</li>
                                <li>$90$ perces jegy ($30\\%$): $0,3 \\cdot 360^\\circ = \\mathbf{108^\\circ}$</li>
                                <li>$30$ perces jegy ($20\\%$): $0,2 \\cdot 360^\\circ = \\mathbf{72^\\circ}$</li>
                            </ul>
                            <div style="text-align: center; margin: 1rem 0;">
                                <svg viewBox="0 0 280 230" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                                    <!-- Körcikkek: 60 perces (0°–180°), 30 perces (180°–252°), 90 perces (252°–360°) -->
                                    <path d="M 140 115 L 216 115 A 76 76 0 0 0 64 115 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.5" />
                                    <path d="M 140 115 L 64 115 A 76 76 0 0 0 116.5 187.3 Z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.5" />
                                    <path d="M 140 115 L 116.5 187.3 A 76 76 0 0 0 216 115 Z" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" />
                                    <!-- Feliratok -->
                                    <text x="140" y="82" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">60 perces (50%)</text>
                                    <text x="103" y="143" text-anchor="middle" font-size="10" fill="currentColor">30 p.</text>
                                    <text x="103" y="155" text-anchor="middle" font-size="10" fill="currentColor">(20%)</text>
                                    <text x="167" y="148" text-anchor="middle" font-size="10.5" fill="currentColor">90 perces</text>
                                    <text x="167" y="160" text-anchor="middle" font-size="10.5" fill="currentColor">(30%)</text>
                                    <!-- Szögjelölések -->
                                    <text x="223" y="119" font-size="12" fill="currentColor">0°</text>
                                    <text x="140" y="28" text-anchor="middle" font-size="12" fill="currentColor">90°</text>
                                    <text x="57" y="119" text-anchor="end" font-size="12" fill="currentColor">180°</text>
                                    <text x="140" y="210" text-anchor="middle" font-size="12" fill="currentColor">270°</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Feldobunk három szabályos pénzérmét. Határozza meg annak a valószínűségét, hogy a három pénzérmével azonosat dobunk (mindhárommal fejet, vagy mindhárommal írást)! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A három érme feldobásakor összesen $2^3 = 8$ egyenlő valószínűségű eset lehetséges. Ebből $2$ eset kedvező ($\\text{FFF}$ és $\\text{III}$):</p>
                            <p>$$P = \\frac{2}{8} = \\mathbf{\\frac{1}{4}} \\; (= \\mathbf{0,25})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2021-okt-kozep-part1",
            year: 2021,
            season: "október",
            part: "I",
            title: "2021. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Az $A$ és $B$ halmazokról tudjuk, hogy $A \\cup B = \\{1; 2; 3; 4; 5; 6; 7; 8; 9\\}$, $A \\setminus B = \\{7; 8; 9\\}$, és $B \\setminus A = \\{1; 2\\}$. Adja meg az $A \\cap B$ halmazt elemei felsorolásával! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $A \\cup B$ unió elemei közül elhagyva az $A \\setminus B = \\{7; 8; 9\\}$ és a $B \\setminus A = \\{1; 2\\}$ különbséghalmazok elemeit, megkapjuk a két halmaz közös elemeit:</p>
                            <p>$$\\mathbf{A \\cap B = \\{3; 4; 5; 6\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Dorka és hat barátnője egymás mellé kapott jegyeket a moziba. Hányféle sorrendben ülhet a hét lány egymás mellett, ha Dorka ül a szélső, $1$-es számú széken? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Dorka helye rögzített az $1$-es széken, így a maradék $6$ lány a $2\\text{–}7.$ székeken tetszőleges sorrendben ülhet le:</p>
                            <p>$$6! = 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = \\mathbf{720}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> A háromszög alábbi nevezetes vonalai közül melyek azok, amelyek mindig illeszkednek a háromszög valamelyik oldalfelező pontjára? (Adja meg a megfelelő betűjeleket!) <em>(3 pont)</em></p>
                    <ul style="list-style: none; padding-left: 1rem;">
                        <li><strong>A:</strong> magasságvonal</li>
                        <li><strong>B:</strong> középvonal</li>
                        <li><strong>C:</strong> súlyvonal</li>
                        <li><strong>D:</strong> szögfelező</li>
                        <li><strong>E:</strong> oldalfelező merőleges</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A középvonal két oldalfelező pontot köt össze, a súlyvonal egy csúcsot és a szemközti oldal felezőpontját köti össze, az oldalfelező merőleges pedig az oldal felezőpontjában állított merőleges egyenes.</p>
                            <p>Helyes válasz: $\\mathbf{B, C, E}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy pulóver árát $15\\%$-kal csökkentették, így most $10\\,200\\text{ Ft}$-ba kerül. Hány $\\text{Ft}$ volt a pulóver ára az árcsökkentés előtt? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A csökkentett ár az eredeti ár $85\\%$-a ($0,85$-szöröse):</p>
                            <p>$$\\frac{10\\,200}{0,85} = \\mathbf{12\\,000\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Adott a valós számok halmazán értelmezett $f(x) = (x - 3)^2 - 1$ függvény. Adja meg az $f$ minimumának helyét és értékét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $(x - 3)^2 \\ge 0$ minden valós $x$-re, és egyenlőség pontosan $x = 3$ esetén teljesül:</p>
                            <ul>
                                <li>A minimum helye: $\\mathbf{3}$</li>
                                <li>A minimum értéke: $\\mathbf{-1}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy kocka alakú és egy téglatest alakú kőtömb térfogata egyenlő. A téglatest alakú kőtömb élei $45\\text{ cm}$, $120\\text{ cm}$ és $135\\text{ cm}$ hosszúak. Hány centiméter hosszú a kocka alakú kőtömb egy éle? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A téglatest térfogata $V = 45 \\cdot 120 \\cdot 135 = 729\\,000\\text{ cm}^3$, így a kocka élhossza:</p>
                            <p>$$a = \\sqrt[3]{729\\,000} = \\mathbf{90\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy középiskola végzős évfolyamának matematika-próbaérettségi eredményeit tartalmazza az alábbi táblázat. Készítsen az adatokat szemléltető oszlopdiagramot! <em>(3 pont)</em></p>
                    <div style="overflow-x: auto; margin: 0.75rem 0;">
                        <table style="border-collapse: collapse; text-align: center; width: 100%; max-width: 260px; margin: 0 auto;">
                            <tr>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 12px;">osztályzat</th>
                                <th style="border: 1px solid rgba(128,128,128,0.4); padding: 6px 12px;">darab</th>
                            </tr>
                            <tr>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$1$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$5$</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$2$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$15$</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$3$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$50$</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$4$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$25$</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$5$</td>
                                <td style="border: 1px solid rgba(128,128,128,0.4); padding: 5px 12px;">$10$</td>
                            </tr>
                        </table>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A táblázat adatainak megfelelő oszlopdiagram:</p>
                            <div style="text-align: center; margin: 1rem 0;">
                                <svg viewBox="0 0 360 245" style="max-width: 100%; height: auto; color: var(--text-main); width: 340px;">
                                    <!-- Vízszintes segédvonalak (0..60, 10-es lépték = 26px, y0 = 196) -->
                                    <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.9" stroke-dasharray="3,2">
                                        <line x1="52" y1="170" x2="292" y2="170" />
                                        <line x1="52" y1="144" x2="292" y2="144" />
                                        <line x1="52" y1="118" x2="292" y2="118" />
                                        <line x1="52" y1="92" x2="292" y2="92" />
                                        <line x1="52" y1="66" x2="292" y2="66" />
                                        <line x1="52" y1="40" x2="292" y2="40" />
                                    </g>
                                    <!-- Tengelyek -->
                                    <line x1="52" y1="196" x2="300" y2="196" stroke="currentColor" stroke-width="1.5" />
                                    <line x1="52" y1="196" x2="52" y2="24" stroke="currentColor" stroke-width="1.5" />
                                    <polygon points="304,196 296,192.5 296,199.5" fill="currentColor" />
                                    <polygon points="52,20 48.5,28 55.5,28" fill="currentColor" />
                                    <!-- Függőleges tengely feliratok -->
                                    <g font-size="11" fill="currentColor" text-anchor="end">
                                        <text x="45" y="200">0</text>
                                        <text x="45" y="174">10</text>
                                        <text x="45" y="148">20</text>
                                        <text x="45" y="122">30</text>
                                        <text x="45" y="96">40</text>
                                        <text x="45" y="70">50</text>
                                        <text x="45" y="44">60</text>
                                    </g>
                                    <text x="44" y="18" text-anchor="end" font-size="12" fill="currentColor">darab</text>
                                    <text x="302" y="213" text-anchor="start" font-size="12" fill="currentColor">osztályzat</text>
                                    <!-- Oszlopok: 1 -> 5 (13px), 2 -> 15 (39px), 3 -> 50 (130px), 4 -> 25 (65px), 5 -> 10 (26px) -->
                                    <rect x="70" y="183" width="24" height="13" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.3" />
                                    <rect x="114" y="157" width="24" height="39" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.3" />
                                    <rect x="158" y="66" width="24" height="130" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.3" />
                                    <rect x="202" y="131" width="24" height="65" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.3" />
                                    <rect x="246" y="170" width="24" height="26" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.3" />
                                    <!-- Vízszintes tengely feliratok -->
                                    <g font-size="12" fill="currentColor" text-anchor="middle">
                                        <text x="82" y="213">1</text>
                                        <text x="126" y="213">2</text>
                                        <text x="170" y="213">3</text>
                                        <text x="214" y="213">4</text>
                                        <text x="258" y="213">5</text>
                                    </g>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Adja meg $x$ értékét, ha $2^{x - 1} = 16$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A jobb oldalt $2$-hatványként felírva ($16 = 2^4$), az exponenciális függvény szigorú monotonitása miatt a kitevők egyenlők:</p>
                            <p>$$2^{x - 1} = 2^4 \\implies x - 1 = 4 \\implies x = \\mathbf{5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy biztonsági őr először $4$ egymás utáni napon dolgozik, utána $2$ napot pihen, majd újra $4$ nap munka és $2$ pihenőnap következik, és így tovább. Ha az őr január $1$-jén kezdett dolgozni, akkor az év $100.$ napján dolgozik vagy pihen? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A beosztás $4 + 2 = 6$ napos ciklusokban ismétlődik: minden ciklus $1\\text{–}4.$ napján dolgozik, az $5\\text{–}6.$ napján pedig pihen.</p>
                            <p>A $100$-at $6$-tal elosztva ($100 = 16 \\cdot 6 + 4$) a maradék $4$, tehát a $100.$ nap egy újabb hatnapos ciklus negyedik napja.</p>
                            <p>Válasz: Az őr az év $100.$ napján <strong>dolgozik</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy sorozat első tagja $5$. A második tagtól kezdve minden tag az előző tag $(-2)$-szeresénél $1$-gyel nagyobb szám. Adja meg a sorozat második és harmadik tagját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A rekurzív szabály ($a_n = a_{n-1} \\cdot (-2) + 1$) alapján:</p>
                            <ul>
                                <li>A második tag: $a_2 = 5 \\cdot (-2) + 1 = -10 + 1 = \\mathbf{-9}$</li>
                                <li>A harmadik tag: $a_3 = (-9) \\cdot (-2) + 1 = 18 + 1 = \\mathbf{19}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy kör középpontja a $K(3; 2)$ pont, a kör átmegy a $P(-1; 5)$ ponton. Adja meg a kör sugarának hosszát, és írja fel a kör egyenletét! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kör sugara a $K$ és $P$ pontok távolsága:</p>
                            <p>$$r = \\sqrt{(-1 - 3)^2 + (5 - 2)^2} = \\sqrt{(-4)^2 + 3^2} = \\sqrt{16 + 9} = \\sqrt{25} = \\mathbf{5}$$</p>
                            <p>A kör egyenlete a középpont koordinátái és a sugár alapján:</p>
                            <p>$$\\mathbf{(x - 3)^2 + (y - 2)^2 = 25}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy piros és egy kék szabályos dobókockát egyszerre feldobunk. Határozza meg annak a valószínűségét, hogy a két dobott szám összege legalább $11$ lesz! Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két kockával összesen $6 \\cdot 6 = 36$-féle egyenlő valószínűségű rendezett számpárt dobhatunk.</p>
                            <p>Kedvező esetben a két dobott szám összege $11$ vagy $12$: $(5; 6), \\; (6; 5), \\; (6; 6)$ — ez összesen $3$ kedvező eset.</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{3}{36} = \\mathbf{\\frac{1}{12}} \\; (\\approx \\mathbf{0,083})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
    ],

    ketezerhuszonnegy_: [
        //Ide jönnek a 2024- utáni feladatok:
        {
            id: "2026-maj-kozep-part1",
            year: 2026,
            season: "május",
            part: "I",
            title: "2026. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adott az $A = \\{2; 4\\}$ halmaz. Adjon meg egy olyan $B$ halmazt, amelyre teljesül, hogy $A \\cup B = \\{1; 2; 3; 4; 5\\}$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $B$ halmaznak biztosan tartalmaznia kell az $1$, $3$ és $5$ elemeket, ezen kívül a $2$ és a $4$ elemet tetszőlegesen tartalmazhatja (más elemet viszont nem).</p>
                            <p>Például: $\\mathbf{B = \\{1; 3; 5\\}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Rajzoljon egy olyan ötpontú gráfot, amelyben a pontok fokszámának összege $10$, és az egyik pontjának fokszáma $4$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a fokszámok összege $10$, a gráfnak $\\frac{10}{2} = 5$ éle van. Egyik csúcsának fokszáma $4$, így ez a csúcs össze van kötve az összes többi csúccsal, a maradék $1$ él pedig két másik csúcs között fut (fokszámok: $4, 2, 2, 1, 1$). Például:</p>
                            <div style="text-align: center; margin: 1rem 0;">
                                <svg viewBox="0 0 260 160" style="max-width: 100%; height: auto; color: var(--text-main); width: 260px;">
                                    <line x1="130" y1="30" x2="40" y2="120" stroke="currentColor" stroke-width="2" />
                                    <line x1="130" y1="30" x2="100" y2="120" stroke="currentColor" stroke-width="2" />
                                    <line x1="130" y1="30" x2="160" y2="120" stroke="currentColor" stroke-width="2" />
                                    <line x1="130" y1="30" x2="220" y2="120" stroke="currentColor" stroke-width="2" />
                                    <line x1="40" y1="120" x2="100" y2="120" stroke="currentColor" stroke-width="2" />
                                    <circle cx="130" cy="30" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="40" cy="120" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="100" cy="120" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="160" cy="120" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="220" cy="120" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <text x="130" y="18" text-anchor="middle" fill="currentColor" font-size="13">4</text>
                                    <text x="40" y="142" text-anchor="middle" fill="currentColor" font-size="13">2</text>
                                    <text x="100" y="142" text-anchor="middle" fill="currentColor" font-size="13">2</text>
                                    <text x="160" y="142" text-anchor="middle" fill="currentColor" font-size="13">1</text>
                                    <text x="220" y="142" text-anchor="middle" fill="currentColor" font-size="13">1</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy derékszögű háromszög átfogója $50\\text{ cm}$, az egyik befogója $14\\text{ cm}$ hosszú. Határozza meg a másik befogó hosszát! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A Pitagorasz-tétel alapján a másik befogó ($b$) hossza:</p>
                            <p>$$b = \\sqrt{50^2 - 14^2} = \\sqrt{2500 - 196} = \\sqrt{2304} = \\mathbf{48\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Hány átlója van egy konvex $11$-szögnek? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $n$ oldalú konvex sokszög átlóinak száma $\\frac{n(n-3)}{2}$:</p>
                            <p>$$\\frac{11 \\cdot (11 - 3)}{2} = \\frac{11 \\cdot 8}{2} = \\mathbf{44}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Válassza ki az alábbiak közül az $f \\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = 2^x$ függvény grafikonját! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 640 190" style="max-width: 100%; height: auto; color: var(--text-main);">
                            <!-- A -->
                            <g transform="translate(0,0)">
                                <rect x="5" y="5" width="150" height="150" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7">
                                    <line x1="30" y1="5" x2="30" y2="155" /><line x1="55" y1="5" x2="55" y2="155" /><line x1="105" y1="5" x2="105" y2="155" /><line x1="130" y1="5" x2="130" y2="155" />
                                    <line x1="5" y1="30" x2="155" y2="30" /><line x1="5" y1="55" x2="155" y2="55" /><line x1="5" y1="80" x2="155" y2="80" /><line x1="5" y1="105" x2="155" y2="105" />
                                </g>
                                <line x1="8" y1="130" x2="150" y2="130" stroke="currentColor" stroke-width="1.3" />
                                <line x1="80" y1="152" x2="80" y2="10" stroke="currentColor" stroke-width="1.3" />
                                <polygon points="152,130 146,127 146,133" fill="currentColor" />
                                <polygon points="80,8 77,14 83,14" fill="currentColor" />
                                <text x="145" y="143" font-size="11" fill="currentColor" font-style="italic">x</text>
                                <text x="68" y="18" font-size="11" fill="currentColor" font-style="italic">y</text>
                                <text x="102" y="143" font-size="11" fill="currentColor">1</text>
                                <text x="69" y="109" font-size="11" fill="currentColor">1</text>
                                <path d="M 5 127.6 Q 55 123, 80 105 T 136 5" fill="none" stroke="currentColor" stroke-width="2" />
                                <text x="80" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="currentColor">A</text>
                            </g>
                            <!-- B -->
                            <g transform="translate(160,0)">
                                <rect x="5" y="5" width="150" height="150" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7">
                                    <line x1="30" y1="5" x2="30" y2="155" /><line x1="55" y1="5" x2="55" y2="155" /><line x1="105" y1="5" x2="105" y2="155" /><line x1="130" y1="5" x2="130" y2="155" />
                                    <line x1="5" y1="30" x2="155" y2="30" /><line x1="5" y1="55" x2="155" y2="55" /><line x1="5" y1="80" x2="155" y2="80" /><line x1="5" y1="105" x2="155" y2="105" />
                                </g>
                                <line x1="8" y1="130" x2="150" y2="130" stroke="currentColor" stroke-width="1.3" />
                                <line x1="80" y1="152" x2="80" y2="10" stroke="currentColor" stroke-width="1.3" />
                                <polygon points="152,130 146,127 146,133" fill="currentColor" />
                                <polygon points="80,8 77,14 83,14" fill="currentColor" />
                                <text x="145" y="143" font-size="11" fill="currentColor" font-style="italic">x</text>
                                <text x="68" y="18" font-size="11" fill="currentColor" font-style="italic">y</text>
                                <text x="102" y="143" font-size="11" fill="currentColor">1</text>
                                <text x="69" y="109" font-size="11" fill="currentColor">1</text>
                                <path d="M 24 5 Q 80 255, 136 5" fill="none" stroke="currentColor" stroke-width="2" />
                                <text x="80" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="currentColor">B</text>
                            </g>
                            <!-- C -->
                            <g transform="translate(320,0)">
                                <rect x="5" y="5" width="150" height="150" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7">
                                    <line x1="30" y1="5" x2="30" y2="155" /><line x1="55" y1="5" x2="55" y2="155" /><line x1="105" y1="5" x2="105" y2="155" /><line x1="130" y1="5" x2="130" y2="155" />
                                    <line x1="5" y1="30" x2="155" y2="30" /><line x1="5" y1="55" x2="155" y2="55" /><line x1="5" y1="80" x2="155" y2="80" /><line x1="5" y1="105" x2="155" y2="105" />
                                </g>
                                <line x1="8" y1="130" x2="150" y2="130" stroke="currentColor" stroke-width="1.3" />
                                <line x1="80" y1="152" x2="80" y2="10" stroke="currentColor" stroke-width="1.3" />
                                <polygon points="152,130 146,127 146,133" fill="currentColor" />
                                <polygon points="80,8 77,14 83,14" fill="currentColor" />
                                <text x="145" y="143" font-size="11" fill="currentColor" font-style="italic">x</text>
                                <text x="68" y="18" font-size="11" fill="currentColor" font-style="italic">y</text>
                                <text x="102" y="143" font-size="11" fill="currentColor">1</text>
                                <text x="69" y="109" font-size="11" fill="currentColor">1</text>
                                <path d="M 24 5 Q 55 85, 80 105 T 155 127.6" fill="none" stroke="currentColor" stroke-width="2" />
                                <text x="80" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="currentColor">C</text>
                            </g>
                            <!-- D -->
                            <g transform="translate(480,0)">
                                <rect x="5" y="5" width="150" height="150" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7">
                                    <line x1="55" y1="5" x2="55" y2="155" /><line x1="80" y1="5" x2="80" y2="155" /><line x1="105" y1="5" x2="105" y2="155" /><line x1="130" y1="5" x2="130" y2="155" />
                                    <line x1="5" y1="30" x2="155" y2="30" /><line x1="5" y1="55" x2="155" y2="55" /><line x1="5" y1="80" x2="155" y2="80" /><line x1="5" y1="130" x2="155" y2="130" />
                                </g>
                                <line x1="8" y1="105" x2="150" y2="105" stroke="currentColor" stroke-width="1.3" />
                                <line x1="30" y1="152" x2="30" y2="10" stroke="currentColor" stroke-width="1.3" />
                                <polygon points="152,105 146,102 146,108" fill="currentColor" />
                                <polygon points="30,8 27,14 33,14" fill="currentColor" />
                                <text x="145" y="118" font-size="11" fill="currentColor" font-style="italic">x</text>
                                <text x="18" y="18" font-size="11" fill="currentColor" font-style="italic">y</text>
                                <text x="52" y="118" font-size="11" fill="currentColor">1</text>
                                <text x="19" y="84" font-size="11" fill="currentColor">1</text>
                                <path d="M 36.2 155 Q 43 118, 55 105 T 155 59" fill="none" stroke="currentColor" stroke-width="2" />
                                <text x="80" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="currentColor">D</text>
                            </g>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $f(x) = 2^x$ exponenciális függvény szigorúan monoton növekvő, értékkészlete a pozitív valós számok halmaza, és grafikonja áthalad a $(0; 1)$, $(1; 2)$ és $(2; 4)$ pontokon. Ez az <strong>A</strong> jelű ábra.</p>
                            <p>Helyes válasz: $\\mathbf{A}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy végzős osztály diákjainak matematikaérettségi eredményeiről készült az alábbi dobozdiagram. A diagram alapján adja meg a diákok eredményeinek maximumát, mediánját, alsó kvartilisét és terjedelmét! <em>(4 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 660 120" style="max-width: 100%; height: auto; color: var(--text-main);">
                            <!-- Rács és tengely -->
                            <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
                                <line x1="40" y1="15" x2="40" y2="85" />
                                <line x1="140" y1="15" x2="140" y2="85" />
                                <line x1="240" y1="15" x2="240" y2="85" />
                                <line x1="340" y1="15" x2="340" y2="85" />
                                <line x1="440" y1="15" x2="440" y2="85" />
                                <line x1="540" y1="15" x2="540" y2="85" />
                                <line x1="640" y1="15" x2="640" y2="85" />
                            </g>
                            <line x1="30" y1="85" x2="650" y2="85" stroke="currentColor" stroke-width="1.5" />
                            <!-- Osztásvonalak 2 egységenként (1 egység = 10px, 40-nél x=40) -->
                            <g stroke="currentColor" stroke-width="1.2">
                                <line x1="40" y1="81" x2="40" y2="89" /><line x1="60" y1="82" x2="60" y2="88" /><line x1="80" y1="82" x2="80" y2="88" /><line x1="100" y1="82" x2="100" y2="88" /><line x1="120" y1="82" x2="120" y2="88" />
                                <line x1="140" y1="81" x2="140" y2="89" /><line x1="160" y1="82" x2="160" y2="88" /><line x1="180" y1="82" x2="180" y2="88" /><line x1="200" y1="82" x2="200" y2="88" /><line x1="220" y1="82" x2="220" y2="88" />
                                <line x1="240" y1="81" x2="240" y2="89" /><line x1="260" y1="82" x2="260" y2="88" /><line x1="280" y1="82" x2="280" y2="88" /><line x1="300" y1="82" x2="300" y2="88" /><line x1="320" y1="82" x2="320" y2="88" />
                                <line x1="340" y1="81" x2="340" y2="89" /><line x1="360" y1="82" x2="360" y2="88" /><line x1="380" y1="82" x2="380" y2="88" /><line x1="400" y1="82" x2="400" y2="88" /><line x1="420" y1="82" x2="420" y2="88" />
                                <line x1="440" y1="81" x2="440" y2="89" /><line x1="460" y1="82" x2="460" y2="88" /><line x1="480" y1="82" x2="480" y2="88" /><line x1="500" y1="82" x2="500" y2="88" /><line x1="520" y1="82" x2="520" y2="88" />
                                <line x1="540" y1="81" x2="540" y2="89" /><line x1="560" y1="82" x2="560" y2="88" /><line x1="580" y1="82" x2="580" y2="88" /><line x1="600" y1="82" x2="600" y2="88" /><line x1="620" y1="82" x2="620" y2="88" />
                                <line x1="640" y1="81" x2="640" y2="89" />
                            </g>
                            <g font-size="13" fill="currentColor" text-anchor="middle">
                                <text x="40" y="106">40</text>
                                <text x="140" y="106">50</text>
                                <text x="240" y="106">60</text>
                                <text x="340" y="106">70</text>
                                <text x="440" y="106">80</text>
                                <text x="540" y="106">90</text>
                                <text x="640" y="106">100</text>
                            </g>
                            <!-- Dobozdiagram: min=42 (x=60), Q1=58 (x=220), med=70 (x=340), Q3=86 (x=500), max=96 (x=600) -->
                            <line x1="60" y1="35" x2="60" y2="65" stroke="currentColor" stroke-width="2" />
                            <line x1="60" y1="50" x2="220" y2="50" stroke="currentColor" stroke-width="2" />
                            <rect x="220" y="30" width="280" height="40" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                            <line x1="340" y1="30" x2="340" y2="70" stroke="currentColor" stroke-width="2.5" />
                            <line x1="500" y1="50" x2="600" y2="50" stroke="currentColor" stroke-width="2" />
                            <line x1="600" y1="35" x2="600" y2="65" stroke="currentColor" stroke-width="2" />
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számegyenesen egy beosztás $2$ egységnek felel meg. A dobozdiagramról leolvasható szélsőértékek és kvartilisek:</p>
                            <ul>
                                <li>Minimum $= 42$, maximum $= \\mathbf{96}$</li>
                                <li>Medián $= \\mathbf{70}$</li>
                                <li>Alsó kvartilis $= \\mathbf{58}$</li>
                                <li>Terjedelem $= \\text{maximum} - \\text{minimum} = 96 - 42 = \\mathbf{54}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Határozza meg az alábbi egyenletben az $n$ értékét! <em>(2 pont)</em></p>
                    <p>$$\\frac{(2^2)^4}{8} = 2^n$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Alkalmazzuk a hatványozás azonosságait, és írjuk fel a bal oldalt $2$-es alapú hatványként:</p>
                            <p>$$\\frac{(2^2)^4}{8} = \\frac{2^{2 \\cdot 4}}{2^3} = \\frac{2^8}{2^3} = 2^{8 - 3} = 2^5$$</p>
                            <p>Tehát $\\mathbf{n = 5}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Írja fel annak a körnek az egyenletét, melynek középpontja a $(-3; 0)$ pont, sugara pedig $4$ egység hosszú! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $K(u; v)$ középpontú, $r$ sugarú kör egyenlete $(x - u)^2 + (y - v)^2 = r^2$. Behelyettesítve $u = -3$, $v = 0$ és $r = 4$ értékeket:</p>
                            <p>$$\\mathbf{(x + 3)^2 + y^2 = 16}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy háromszög egyik oldala $6\\text{ cm}$ hosszú, az oldalon fekvő két szög $45^\\circ$-os, illetve $70^\\circ$-os. Határozza meg a $45^\\circ$-os szöggel szemközti oldal hosszát! Válaszát indokolja! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 260 175" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                            <polygon points="25,140 235,140 165,20" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                            <path d="M 55 140 A 30 30 0 0 0 46 118" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <path d="M 223 119 A 24 24 0 0 0 211 140" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <text x="64" y="133" font-size="13" fill="currentColor">45°</text>
                            <text x="192" y="133" font-size="13" fill="currentColor">70°</text>
                            <text x="130" y="162" text-anchor="middle" font-size="14" fill="currentColor">6 cm</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A háromszög belső szögeinek összege $180^\\circ$, ezért a $6\\text{ cm}$-es oldallal szemközti harmadik szög:</p>
                            <p>$$180^\\circ - 45^\\circ - 70^\\circ = 65^\\circ$$</p>
                            <p>Jelölje a $45^\\circ$-os szöggel szemközti oldal hosszát $b$. A szinusztétel alapján:</p>
                            <p>$$\\frac{b}{6} = \\frac{\\sin 45^\\circ}{\\sin 65^\\circ} \\implies b = 6 \\cdot \\frac{\\sin 45^\\circ}{\\sin 65^\\circ} \\approx \\mathbf{4,68\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adja meg azt a két egész számot, amelyeknek a különbsége $6$, az abszolútértékük pedig egyenlő! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha két különböző szám abszolútértéke egyenlő, akkor egymás ellentettjei, tehát felírhatók $x$ és $-x$ alakban ($x > 0$). Különbségük:</p>
                            <p>$$x - (-x) = 2x = 6 \\implies x = 3$$</p>
                            <p>A két keresett egész szám a $\\mathbf{3}$ és a $\\mathbf{-3}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Hány háromjegyű, különböző számjegyekből álló páratlan természetes szám alkotható az $1, 2, 3, 4$ számjegyekből? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel a számnak páratlannak kell lennie, az egyesek helyére csak az $1$ vagy a $3$ számjegy kerülhet, ami $2$ lehetőség.</p>
                            <p>Az utolsó számjegy kiválasztása után a maradék $3$ számjegyből a százasok helyére $3$-féleképpen, majd a tízesek helyére a fennmaradó $2$ számjegyből $2$-féleképpen választhatunk (mivel a számjegyeknek különbözőknek kell lenniük).</p>
                            <p>A feltételeknek megfelelő számok száma: $3 \\cdot 2 \\cdot 2 = \\mathbf{12}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Két szabályos dobókockával egyszerre dobunk. Határozza meg annak a valószínűségét, hogy a két dobott szám között legalább $4$ lesz a különbség! Válaszát indokolja! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két szabályos dobókockával dobott számpárok száma (összes eset): $6 \\cdot 6 = 36$.</p>
                            <p>A két szám különbsége akkor legalább $4$, ha az értékük $4$ vagy $5$. A kedvező rendezett számpárok:</p>
                            <p>$$(1; 5), \\; (5; 1), \\; (1; 6), \\; (6; 1), \\; (2; 6), \\; (6; 2)$$</p>
                            <p>Ez összesen $6$ kedvező eset. A keresett valószínűség:</p>
                            <p>$$P = \\frac{6}{36} = \\mathbf{\\frac{1}{6}} \\; (\\approx 0,167)$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025-okt-kozep-part1",
            year: 2025,
            season: "október",
            part: "I",
            title: "2025. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(2 pont)</em></p>
                    <p>$$x^2 - 5x + 6 = 0$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A másodfokú egyenlet megoldóképletével (vagy szorzattá alakítással: $(x - 2)(x - 3) = 0$):</p>
                            <p>$$x_{1,2} = \\frac{5 \\pm \\sqrt{(-5)^2 - 4 \\cdot 1 \\cdot 6}}{2} = \\frac{5 \\pm \\sqrt{1}}{2}$$</p>
                            <p>Az egyenlet gyökei: $\\mathbf{x = 2}$ vagy $\\mathbf{x = 3}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Az alábbi egyenletben $a = 11$, $b = 5$ és $c = 2$. Számítsa ki $t$ értékét! <em>(2 pont)</em></p>
                    <p>$$a = b + c \\cdot t$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Helyettesítsük be az ismert értékeket az egyenletbe:</p>
                            <p>$$11 = 5 + 2t \\implies 2t = 6 \\implies \\mathbf{t = 3}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="I">
                        <li>Ha két rombusz területe egyenlő, akkor a két rombusz egybevágó.</li>
                        <li>Ha egy paralelogramma átlói egyenlő hosszúak, akkor ez a paralelogramma egy téglalap.</li>
                        <li>Ha két vektor párhuzamos és egyenlő hosszú, akkor a két vektor egyenlő.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ol type="I">
                                <li><strong>Hamis</strong> (például egy $4\\text{ cm}$ oldalú négyzet és egy $8\\text{ cm}$ oldalú, $30^\\circ$-os szögű rombusz területe egyaránt $16\\text{ cm}^2$, de nem egybevágók).</li>
                                <li><strong>Igaz</strong> (a téglalap egyik jellemző tulajdonsága, hogy paralelogramma, és az átlói egyenlő hosszúak).</li>
                                <li><strong>Hamis</strong> (ha a két vektor ellentétes irányú, akkor ellentett vektorok, nem egyenlők).</li>
                            </ol>
                            <p>Összesítve: I. $\\mathbf{\\text{hamis}}$, II. $\\mathbf{\\text{igaz}}$, III. $\\mathbf{\\text{hamis}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Hány éle van annak a hétpontú gráfnak, amelyben minden pont fokszáma $4$? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A fokszámok összege kétszerese az élek számának:</p>
                            <p>$$\\frac{7 \\cdot 4}{2} = \\mathbf{14}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Az alábbi kifejezések közül válassza ki azt, amelyik minden pozitív $b$ érték esetén egyenlő a $b^{\\frac{2}{3}}$ kifejezéssel! <em>(2 pont)</em></p>
                    <ol type="A">
                        <li>$\\frac{2}{3}b$</li>
                        <li>$b^{-\\frac{3}{2}}$</li>
                        <li>$\\sqrt[3]{b^2}$</li>
                        <li>$\\frac{b^2}{b^3}$</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A törtkitevőjű hatvány definíciója alapján ($b > 0$ esetén):</p>
                            <p>$$b^{\\frac{2}{3}} = \\sqrt[3]{b^2}$$</p>
                            <p>Helyes válasz: $\\mathbf{C}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Négyen várnak az osztályterem előtt: az osztályfőnök és három diákja. Hányféle sorrendben léphetnek be egymás után a terembe, ha az osztályfőnök elsőként vagy utolsóként lép be? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az osztályfőnök belépési helyét $2$-féleképpen választhatjuk meg (első vagy utolsó), a három diák pedig egymás között $3! = 6$-féle sorrendben léphet be:</p>
                            <p>$$2 \\cdot 3! = 2 \\cdot 6 = \\mathbf{12}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Adottak a következő halmazok: $A = \\{1; 2; 3; 5; 7\\}$, $B = \\{1; 3; 5; 7; 9\\}$, $C = \\{1; 4; 9\\}$. Elemei felsorolásával adja meg az $A \\cup B$ és az $(A \\cap B) \\setminus C$ halmaz elemeit! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $A$ és $B$ halmaz uniójába azok az elemek tartoznak, amelyek legalább az egyikben benne vannak:</p>
                            <p>$$\\mathbf{A \\cup B = \\{1; 2; 3; 5; 7; 9\\}}$$</p>
                            <p>A két halmaz metszete $A \\cap B = \\{1; 3; 5; 7\\}$. Ebből elhagyva a $C$ halmaz elemeit ($1$-et):</p>
                            <p>$$\\mathbf{(A \\cap B) \\setminus C = \\{3; 5; 7\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy derékszögű háromszög befogóinak hossza $5\\text{ cm}$ és $12\\text{ cm}$. Mekkorák a háromszög hegyesszögei? Megoldását részletezze! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 280 145" style="max-width: 100%; height: auto; color: var(--text-main); width: 270px;">
                            <polygon points="35,20 35,120 255,120" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                            <path d="M 35 98 A 22 22 0 0 1 57 120" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <circle cx="43" cy="112" r="1.8" fill="currentColor" />
                            <path d="M 35 45 A 25 25 0 0 0 58 30" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <path d="M 225 120 A 30 30 0 0 1 228 108" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <text x="18" y="75" font-size="14" fill="currentColor">5</text>
                            <text x="145" y="138" text-anchor="middle" font-size="14" fill="currentColor">12</text>
                            <text x="41" y="38" font-size="13" fill="currentColor" font-style="italic">β</text>
                            <text x="208" y="114" font-size="13" fill="currentColor" font-style="italic">α</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $\\alpha$ hegyesszög tangense a szemközti és a szomszédos befogó hányadosa:</p>
                            <p>$$\\text{tg } \\alpha = \\frac{5}{12} \\implies \\mathbf{\\alpha \\approx 22,6^\\circ}$$</p>
                            <p>A derékszögű háromszög két hegyesszögének összege $90^\\circ$, így a másik hegyesszög:</p>
                            <p>$$\\beta = 90^\\circ - 22,6^\\circ = \\mathbf{67,4^\\circ}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy a valós számok halmazán értelmezett függvény minden számhoz hozzárendeli a szám kétszeresénél hárommal nagyobb számot. Melyik számot rendeli ez a függvény a $7$-hez? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A függvény hozzárendelési szabálya $f(x) = 2x + 3$. Behelyettesítve az $x = 7$ értéket:</p>
                            <p>$$f(7) = 2 \\cdot 7 + 3 = \\mathbf{17}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Egy forgáskúp alapkörének sugara $3\\text{ cm}$, magassága $4\\text{ cm}$. Számítsa ki a kúp felszínét! Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A kúp alkotójának ($a$) hosszát a Pitagorasz-tétellel számítjuk ki:</p>
                            <p>$$a = \\sqrt{r^2 + m^2} = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$$</p>
                            <p>A forgáskúp felszíne az alapkör és a palást területének összege:</p>
                            <p>$$A = r^2\\pi + r \\cdot a \\cdot \\pi = 3^2\\pi + 3 \\cdot 5 \\cdot \\pi = 9\\pi + 15\\pi = \\mathbf{24\\pi\\text{ cm}^2} \\; (\\approx \\mathbf{75,4\\text{ cm}^2})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Számítsa ki a $0, 1, 1, 2, 3, 5$ számok átlagát és szórását! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $6$ darab szám számtani átlaga:</p>
                            <p>$$\\bar{x} = \\frac{0 + 1 + 1 + 2 + 3 + 5}{6} = \\frac{12}{6} = \\mathbf{2}$$</p>
                            <p>Az adatok szórása:</p>
                            <p>$$\\sigma = \\sqrt{\\frac{(0-2)^2 + (1-2)^2 + (1-2)^2 + (2-2)^2 + (3-2)^2 + (5-2)^2}{6}} = \\sqrt{\\frac{4 + 1 + 1 + 0 + 1 + 9}{6}} = \\sqrt{\\frac{16}{6}} = \\mathbf{\\sqrt{\\frac{8}{3}}} \\; (\\approx \\mathbf{1,63})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Két szabályos dobókockával egyszerre dobunk. Számítsa ki annak a valószínűségét, hogy a két dobott szám összege osztható $6$-tal! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Két szabályos dobókockával dobva az összes lehetséges kimenetel száma: $6 \\cdot 6 = 36$.</p>
                            <p>A két dobott szám összege $2$ és $12$ közé esik, így akkor osztható $6$-tal, ha az összeg $6$ vagy $12$. A kedvező rendezett számpárok:</p>
                            <p>$$(1; 5), \\; (2; 4), \\; (3; 3), \\; (4; 2), \\; (5; 1), \\; (6; 6)$$</p>
                            <p>A kedvező esetek száma tehát $6$. A keresett valószínűség:</p>
                            <p>$$P = \\frac{6}{36} = \\mathbf{\\frac{1}{6}} \\; (\\approx \\mathbf{0,167})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025-maj-kozep-part1",
            year: 2025,
            season: "május",
            part: "I",
            title: "2025. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adottak a következő halmazok: $A = \\{1; 2; 3; 4; 5\\}$ és $B = \\{1; 3; 5; 7; 9\\}$. Elemei felsorolásával adja meg az $A \\cap B$ és az $A \\setminus B$ halmazt! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz metszetébe a közös elemek tartoznak:</p>
                            <p>$$\\mathbf{A \\cap B = \\{1; 3; 5\\}}$$</p>
                            <p>Az $A \\setminus B$ különbséghalmazba az $A$ azon elemei tartoznak, amelyek nincsenek benne a $B$ halmazban:</p>
                            <p>$$\\mathbf{A \\setminus B = \\{2; 4\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Adja meg a $12$ és a $20$ legkisebb közös többszörösét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két szám prímtényezős felbontása: $12 = 2^2 \\cdot 3$ és $20 = 2^2 \\cdot 5$. A legkisebb közös többszörösük:</p>
                            <p>$$[12; 20] = 2^2 \\cdot 3 \\cdot 5 = \\mathbf{60}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(2 pont)</em></p>
                    <p>$$\\frac{2 \\cdot (2^2)^3}{2^4} = 2^x$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hatványozás azonosságait alkalmazva a bal oldalon:</p>
                            <p>$$\\frac{2^1 \\cdot 2^{2 \\cdot 3}}{2^4} = \\frac{2^1 \\cdot 2^6}{2^4} = \\frac{2^7}{2^4} = 2^{7 - 4} = 2^3$$</p>
                            <p>Az exponenciális függvény szigorú monotonitása miatt $\\mathbf{x = 3}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Az alábbi táblázat egy kisbolt napi bevételeit mutatja az egyik héten hétfőtől péntekig (ezer forintban). Hány ezer forint volt ezen az öt napon a bolt átlagos napi bevétele? <em>(2 pont)</em></p>
                    <table style="border-collapse: collapse; margin: 1rem auto; text-align: center;">
                        <tr>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;">nap</th>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">hétfő</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">kedd</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">szerda</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">csütörtök</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">péntek</td>
                        </tr>
                        <tr>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;">bevétel (ezer forint)</th>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">$568$</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">$465$</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">$497$</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">$488$</td>
                            <td style="border: 1px solid currentColor; padding: 6px 12px;">$882$</td>
                        </tr>
                    </table>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az öt napi bevétel számtani átlaga:</p>
                            <p>$$\\frac{568 + 465 + 497 + 488 + 882}{5} = \\frac{2900}{5} = \\mathbf{580\\text{ ezer forint}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Az ábrán látható hegyesszögű háromszög $6\\text{ cm}$ hosszú oldalával szemközti szög $60^\\circ$-os. Mekkora a háromszög $5\\text{ cm}$ hosszú oldalával szemközti szög? Megoldását részletezze! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 260 190" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                            <polygon points="25,155 235,155 105,25" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                            <path d="M 86 44 A 27 27 0 0 0 124 44" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <text x="105" y="62" text-anchor="middle" font-size="13" fill="currentColor">60°</text>
                            <text x="52" y="88" text-anchor="end" font-size="14" fill="currentColor">5 cm</text>
                            <text x="130" y="177" text-anchor="middle" font-size="14" fill="currentColor">6 cm</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje az $5\\text{ cm}$ hosszú oldallal szemközti szöget $\\alpha$. A szinusztétel alapján:</p>
                            <p>$$\\frac{\\sin \\alpha}{\\sin 60^\\circ} = \\frac{5}{6} \\implies \\sin \\alpha = \\frac{5 \\cdot \\sin 60^\\circ}{6} \\approx 0,7217$$</p>
                            <p>Mivel a háromszög hegyesszögű, $\\alpha$ nem lehet tompaszög, így $\\mathbf{\\alpha \\approx 46,2^\\circ}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Rajzoljon egy olyan hatpontú gráfot, melyben a csúcsok fokszáma $5, 4, 3, 2, 2, 2$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A fokszámok összege $5 + 4 + 3 + 2 + 2 + 2 = 18$, tehát a gráfnak $\\frac{18}{2} = 9$ éle van. Egy lehetséges egyszerű gráf (a csúcsok mellett feltüntetve a fokszámukat):</p>
                            <div style="text-align: center; margin: 1rem 0;">
                                <svg viewBox="0 0 260 210" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                                    <!-- Élek: C0(5) mindenkihez (5 él), C1(4) -> C2, C3, C4 (3 él), C2(3) -> C5 (1 él) -->
                                    <line x1="130" y1="28" x2="55" y2="80" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="130" y1="28" x2="205" y2="80" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="130" y1="28" x2="55" y2="150" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="130" y1="28" x2="130" y2="180" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="130" y1="28" x2="205" y2="150" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="55" y1="80" x2="205" y2="80" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="55" y1="80" x2="55" y2="150" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="55" y1="80" x2="130" y2="180" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="205" y1="80" x2="205" y2="150" stroke="currentColor" stroke-width="1.8" />
                                    <!-- Csúcsok -->
                                    <circle cx="130" cy="28" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="55" cy="80" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="205" cy="80" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="55" cy="150" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="130" cy="180" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="205" cy="150" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <!-- Fokszámok -->
                                    <text x="130" y="16" text-anchor="middle" font-size="13" fill="currentColor">5</text>
                                    <text x="38" y="84" text-anchor="end" font-size="13" fill="currentColor">4</text>
                                    <text x="222" y="84" text-anchor="start" font-size="13" fill="currentColor">3</text>
                                    <text x="38" y="155" text-anchor="end" font-size="13" fill="currentColor">2</text>
                                    <text x="130" y="200" text-anchor="middle" font-size="13" fill="currentColor">2</text>
                                    <text x="222" y="155" text-anchor="start" font-size="13" fill="currentColor">2</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Hány köbcentiméter egy $3\\text{ cm}$ sugarú félgömb térfogata? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A félgömb térfogata az azonos sugarú gömb térfogatának fele:</p>
                            <p>$$V = \\frac{1}{2} \\cdot \\frac{4 \\cdot r^3 \\cdot \\pi}{3} = \\frac{1}{2} \\cdot \\frac{4 \\cdot 3^3 \\cdot \\pi}{3} = \\mathbf{18\\pi\\text{ cm}^3} \\; (\\approx \\mathbf{56,5\\text{ cm}^3})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy új építésű házban a megvehető $14$ lakás ára (millió forintban): $50, 50, 55, 55, 55, 70, 70, 80, 80, 90, 110, 115, 130, 145$. Ábrázolja sodrófadiagramon ezeket az adatokat! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A sorba rendezett $14$ elemű adatsor ötpontos összefoglalója:</p>
                            <ul>
                                <li>Minimum: $50\\text{ millió Ft}$</li>
                                <li>Alsó kvartilis (az alsó $7$ adat középső, $4.$ eleme): $55\\text{ millió Ft}$</li>
                                <li>Medián (a $7.$ és $8.$ adat átlaga): $\\frac{70 + 80}{2} = 75\\text{ millió Ft}$</li>
                                <li>Felső kvartilis (a felső $7$ adat középső, $11.$ eleme): $110\\text{ millió Ft}$</li>
                                <li>Maximum: $145\\text{ millió Ft}$</li>
                            </ul>
                            <div style="text-align: center; margin: 1rem 0;">
                                <svg viewBox="0 0 650 130" style="max-width: 100%; height: auto; color: var(--text-main);">
                                    <!-- Rács -->
                                    <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
                                        <line x1="35" y1="15" x2="35" y2="90" /><line x1="60" y1="15" x2="60" y2="90" />
                                        <line x1="85" y1="15" x2="85" y2="90" /><line x1="110" y1="15" x2="110" y2="90" />
                                        <line x1="135" y1="15" x2="135" y2="90" /><line x1="160" y1="15" x2="160" y2="90" />
                                        <line x1="185" y1="15" x2="185" y2="90" /><line x1="210" y1="15" x2="210" y2="90" />
                                        <line x1="235" y1="15" x2="235" y2="90" /><line x1="260" y1="15" x2="260" y2="90" />
                                        <line x1="285" y1="15" x2="285" y2="90" /><line x1="310" y1="15" x2="310" y2="90" />
                                        <line x1="335" y1="15" x2="335" y2="90" /><line x1="360" y1="15" x2="360" y2="90" />
                                        <line x1="385" y1="15" x2="385" y2="90" /><line x1="410" y1="15" x2="410" y2="90" />
                                        <line x1="435" y1="15" x2="435" y2="90" /><line x1="460" y1="15" x2="460" y2="90" />
                                        <line x1="485" y1="15" x2="485" y2="90" /><line x1="510" y1="15" x2="510" y2="90" />
                                        <line x1="535" y1="15" x2="535" y2="90" /><line x1="560" y1="15" x2="560" y2="90" />
                                        <line x1="585" y1="15" x2="585" y2="90" />
                                    </g>
                                    <!-- Tengely -->
                                    <line x1="25" y1="90" x2="595" y2="90" stroke="currentColor" stroke-width="1.5" />
                                    <g stroke="currentColor" stroke-width="1.2">
                                        <line x1="35" y1="86" x2="35" y2="94" /><line x1="60" y1="86" x2="60" y2="94" />
                                        <line x1="85" y1="86" x2="85" y2="94" /><line x1="110" y1="86" x2="110" y2="94" />
                                        <line x1="135" y1="86" x2="135" y2="94" /><line x1="160" y1="86" x2="160" y2="94" />
                                        <line x1="185" y1="86" x2="185" y2="94" /><line x1="210" y1="86" x2="210" y2="94" />
                                        <line x1="235" y1="86" x2="235" y2="94" /><line x1="260" y1="86" x2="260" y2="94" />
                                        <line x1="285" y1="86" x2="285" y2="94" /><line x1="310" y1="86" x2="310" y2="94" />
                                        <line x1="335" y1="86" x2="335" y2="94" /><line x1="360" y1="86" x2="360" y2="94" />
                                        <line x1="385" y1="86" x2="385" y2="94" /><line x1="410" y1="86" x2="410" y2="94" />
                                        <line x1="435" y1="86" x2="435" y2="94" /><line x1="460" y1="86" x2="460" y2="94" />
                                        <line x1="485" y1="86" x2="485" y2="94" /><line x1="510" y1="86" x2="510" y2="94" />
                                        <line x1="535" y1="86" x2="535" y2="94" /><line x1="560" y1="86" x2="560" y2="94" />
                                        <line x1="585" y1="86" x2="585" y2="94" />
                                    </g>
                                    <g font-size="12" fill="currentColor" text-anchor="middle">
                                        <text x="35" y="112">40</text>
                                        <text x="85" y="112">50</text>
                                        <text x="135" y="112">60</text>
                                        <text x="185" y="112">70</text>
                                        <text x="235" y="112">80</text>
                                        <text x="285" y="112">90</text>
                                        <text x="335" y="112">100</text>
                                        <text x="385" y="112">110</text>
                                        <text x="435" y="112">120</text>
                                        <text x="485" y="112">130</text>
                                        <text x="535" y="112">140</text>
                                        <text x="585" y="112">150</text>
                                    </g>
                                    <text x="602" y="112" font-size="11" fill="currentColor">millió Ft</text>
                                    <!-- Sodrófadiagram: min=50 (x=85), Q1=55 (x=110), med=75 (x=210), Q3=110 (x=385), max=145 (x=560) -->
                                    <line x1="85" y1="38" x2="85" y2="68" stroke="currentColor" stroke-width="2" />
                                    <line x1="85" y1="53" x2="110" y2="53" stroke="currentColor" stroke-width="2" />
                                    <rect x="110" y="33" width="275" height="40" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <line x1="210" y1="33" x2="210" y2="73" stroke="currentColor" stroke-width="2.5" />
                                    <line x1="385" y1="53" x2="560" y2="53" stroke="currentColor" stroke-width="2" />
                                    <line x1="560" y1="38" x2="560" y2="68" stroke="currentColor" stroke-width="2" />
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Az ábrán látható $ABCDEF$ szabályos hatszögben $\\mathbf{a} = \\overrightarrow{BA}$ és $\\mathbf{c} = \\overrightarrow{BC}$. Fejezze ki $\\mathbf{a}$ és $\\mathbf{c}$ vektorok segítségével a $\\overrightarrow{CA}$ és $\\overrightarrow{BE}$ vektorokat! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 260 220" style="max-width: 100%; height: auto; color: var(--text-main); width: 240px;">
                            <defs>
                                <marker id="arrow25maj" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
                                </marker>
                            </defs>
                            <!-- Hatszög csúcsai: B(45,110), A(87.5,36.4), F(172.5,36.4), E(215,110), D(172.5,183.6), C(87.5,183.6) -->
                            <polygon points="45,110 87.5,36.4 172.5,36.4 215,110 172.5,183.6 87.5,183.6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" />
                            <circle cx="130" cy="110" r="2" fill="currentColor" />
                            <!-- Vektorok -->
                            <line x1="45" y1="110" x2="86" y2="39" stroke="currentColor" stroke-width="2.6" marker-end="url(#arrow25maj)" />
                            <line x1="45" y1="110" x2="86" y2="181" stroke="currentColor" stroke-width="2.6" marker-end="url(#arrow25maj)" />
                            <!-- Feliratok -->
                            <text x="32" y="115" text-anchor="end" font-size="14" font-style="italic" fill="currentColor">B</text>
                            <text x="85" y="26" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">A</text>
                            <text x="175" y="26" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">F</text>
                            <text x="228" y="115" text-anchor="start" font-size="14" font-style="italic" fill="currentColor">E</text>
                            <text x="175" y="202" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">D</text>
                            <text x="85" y="202" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">C</text>
                            <text x="56" y="68" text-anchor="end" font-size="14" font-weight="bold" fill="currentColor">a</text>
                            <text x="56" y="158" text-anchor="end" font-size="14" font-weight="bold" fill="currentColor">c</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két vektor különbségének definíciója alapján:</p>
                            <p>$$\\overrightarrow{CA} = \\overrightarrow{BA} - \\overrightarrow{BC} = \\mathbf{a - c}$$</p>
                            <p>A szabályos hatszögben az $O$ középpontba mutató $\\overrightarrow{BO}$ vektor egyenlő a $\\overrightarrow{BA} + \\overrightarrow{BC} = \\mathbf{a} + \\mathbf{c}$ összegvektorral, a $\\overrightarrow{BE}$ átlóvektor pedig ennek kétszerese:</p>
                            <p>$$\\overrightarrow{BE} = 2 \\cdot \\overrightarrow{BO} = \\mathbf{2(a + c)} \\; (= \\mathbf{2a + 2c})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Írja fel annak a $(0; 1)$ ponton átmenő egyenesnek az egyenletét, amely párhuzamos az $y = 2x + 4$ egyenletű egyenessel! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A párhuzamos egyenesek meredeksége megegyezik, ezért a keresett egyenes meredeksége is $m = 2$. Mivel átmegy a $(0; 1)$ ponton, az $y$-tengelymetszete $b = 1$, tehát egyenlete:</p>
                            <p>$$\\mathbf{y = 2x + 1}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy mértani sorozat második tagja $24$, harmadik tagja $36$. Határozza meg a sorozat első hat tagjának összegét! Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat hányadosa:</p>
                            <p>$$q = \\frac{a_3}{a_2} = \\frac{36}{24} = 1,5$$</p>
                            <p>A sorozat első tagja:</p>
                            <p>$$a_1 = \\frac{a_2}{q} = \\frac{24}{1,5} = 16$$</p>
                            <p>Az első hat tag összege a mértani sorozat összegképletével:</p>
                            <p>$$S_6 = a_1 \\cdot \\frac{q^6 - 1}{q - 1} = 16 \\cdot \\frac{1,5^6 - 1}{1,5 - 1} = 16 \\cdot \\frac{11,390625 - 1}{0,5} = \\mathbf{332,5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy piros és egy kék színű szabályos dobókockával egyszerre dobunk. Mennyi a valószínűsége annak, hogy az egyik kockával $6$-ost, a másikkal pedig páratlan számot dobunk? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két kockával dobható összes egyenlő valószínűségű eset száma $6 \\cdot 6 = 36$.</p>
                            <p>Kedvező esetek, ha a piros kockán $6$-os és a kéken páratlan szám van, vagy fordítva. A kedvező (piros; kék) számpárok:</p>
                            <p>$$(6; 1), \\; (6; 3), \\; (6; 5), \\; (1; 6), \\; (3; 6), \\; (5; 6)$$</p>
                            <p>Ez összesen $6$ kedvező eset. A keresett valószínűség:</p>
                            <p>$$P = \\frac{6}{36} = \\mathbf{\\frac{1}{6}} \\; (\\approx 0,167)$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024-okt-kozep-part1",
            year: 2024,
            season: "október",
            part: "I",
            title: "2024. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Adott az $A = \\{1; 2; 3; 4\\}$ és a $B = \\{1; 2; 4; 8\\}$ halmaz. Elemei felsorolásával adja meg az $A \\cap B$, az $A \\cup B$ és az $A \\setminus B$ halmazokat! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két halmaz metszetébe a közös elemek tartoznak:</p>
                            <p>$$\\mathbf{A \\cap B = \\{1; 2; 4\\}}$$</p>
                            <p>A két halmaz uniójába az összes olyan elem tartozik, amely legalább az egyik halmazban benne van:</p>
                            <p>$$\\mathbf{A \\cup B = \\{1; 2; 3; 4; 8\\}}$$</p>
                            <p>Az $A \\setminus B$ különbséghalmazba az $A$ azon elemei tartoznak, amelyek nincsenek benne a $B$ halmazban:</p>
                            <p>$$\\mathbf{A \\setminus B = \\{3\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Rajzoljon egy olyan ötpontú gráfot, amelyben a pontok fokszáma $1, 2, 2, 3, 4$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A fokszámok összege $1 + 2 + 2 + 3 + 4 = 12$, így a gráfnak $\\frac{12}{2} = 6$ éle van. A $4$-es fokszámú csúcs az összes többi csúccsal össze van kötve, a maradék $2$ él pedig úgy köti össze a többi pontot, hogy fokszámaik $3, 2, 2, 1$ legyenek. Például:</p>
                            <div style="text-align: center; margin: 1rem 0;">
                                <svg viewBox="0 0 260 175" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                                    <!-- Élek: C4 (fent) mindenkihez (4 él), C3 (bal lent) -> C2a (közép bal) és C2b (közép jobb) (2 él) -->
                                    <line x1="130" y1="30" x2="40" y2="130" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="130" y1="30" x2="100" y2="130" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="130" y1="30" x2="160" y2="130" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="130" y1="30" x2="220" y2="130" stroke="currentColor" stroke-width="1.8" />
                                    <line x1="40" y1="130" x2="100" y2="130" stroke="currentColor" stroke-width="1.8" />
                                    <path d="M 40 130 Q 100 165, 160 130" fill="none" stroke="currentColor" stroke-width="1.8" />
                                    <!-- Csúcsok -->
                                    <circle cx="130" cy="30" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="40" cy="130" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="100" cy="130" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="160" cy="130" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <circle cx="220" cy="130" r="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2" />
                                    <!-- Fokszámok -->
                                    <text x="130" y="18" text-anchor="middle" font-size="13" fill="currentColor">4</text>
                                    <text x="26" y="135" text-anchor="end" font-size="13" fill="currentColor">3</text>
                                    <text x="100" y="117" text-anchor="middle" font-size="13" fill="currentColor">2</text>
                                    <text x="160" y="117" text-anchor="middle" font-size="13" fill="currentColor">2</text>
                                    <text x="234" y="135" text-anchor="start" font-size="13" fill="currentColor">1</text>
                                </svg>
                            </div>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy pékségben fehér kenyeret és rozskenyeret is árusítanak. Egyik reggel az első $30$ vevő közül $22$-en fehér kenyeret, $17$-en pedig rozskenyeret vásároltak. Hányan vásároltak mindkét fajta kenyérből, ha mind a $30$ vevő vett a két fajta kenyér valamelyikéből? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logikai szita elve alapján a mindkét fajta kenyérből vásárlók száma:</p>
                            <p>$$22 + 17 - 30 = \\mathbf{9}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy számtani sorozat első tagja $6$, hetedik tagja pedig $36$. Adja meg a sorozat negyedik tagját! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A számtani sorozatban a negyedik tag az első és a hetedik tag számtani közepe (vagy $a_7 - a_1 = 6d = 30 \\implies d = 5$, így $a_4 = 6 + 3 \\cdot 5 = 21$):</p>
                            <p>$$a_4 = \\frac{a_1 + a_7}{2} = \\frac{6 + 36}{2} = \\mathbf{21}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Válassza ki az alábbi ábrák közül a valós számok halmazán értelmezett $f(x) = \\frac{1}{2}x - 3$ függvény grafikonját! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 640 190" style="max-width: 100%; height: auto; color: var(--text-main);">
                            <!-- A: y = -0.5x - 2 -->
                            <g transform="translate(0,0)">
                                <rect x="5" y="5" width="150" height="150" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7">
                                    <line x1="20" y1="5" x2="20" y2="155" /><line x1="35" y1="5" x2="35" y2="155" /><line x1="50" y1="5" x2="50" y2="155" /><line x1="65" y1="5" x2="65" y2="155" />
                                    <line x1="95" y1="5" x2="95" y2="155" /><line x1="110" y1="5" x2="110" y2="155" /><line x1="125" y1="5" x2="125" y2="155" /><line x1="140" y1="5" x2="140" y2="155" />
                                    <line x1="5" y1="20" x2="155" y2="20" /><line x1="5" y1="35" x2="155" y2="35" /><line x1="5" y1="50" x2="155" y2="50" /><line x1="5" y1="65" x2="155" y2="65" />
                                    <line x1="5" y1="95" x2="155" y2="95" /><line x1="5" y1="110" x2="155" y2="110" /><line x1="5" y1="125" x2="155" y2="125" /><line x1="5" y1="140" x2="155" y2="140" />
                                </g>
                                <line x1="8" y1="80" x2="150" y2="80" stroke="currentColor" stroke-width="1.3" />
                                <line x1="80" y1="152" x2="80" y2="10" stroke="currentColor" stroke-width="1.3" />
                                <polygon points="152,80 146,77 146,83" fill="currentColor" />
                                <polygon points="80,8 77,14 83,14" fill="currentColor" />
                                <text x="145" y="74" font-size="11" fill="currentColor" font-style="italic">x</text>
                                <text x="85" y="18" font-size="11" fill="currentColor" font-style="italic">y</text>
                                <text x="92" y="75" font-size="10" fill="currentColor">1</text>
                                <text x="70" y="69" font-size="10" fill="currentColor">1</text>
                                <line x1="5" y1="72.5" x2="155" y2="147.5" stroke="currentColor" stroke-width="2" />
                                <text x="80" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="currentColor">A</text>
                            </g>
                            <!-- B: y = 0.5x + 1.5 -->
                            <g transform="translate(160,0)">
                                <rect x="5" y="5" width="150" height="150" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7">
                                    <line x1="20" y1="5" x2="20" y2="155" /><line x1="35" y1="5" x2="35" y2="155" /><line x1="50" y1="5" x2="50" y2="155" /><line x1="65" y1="5" x2="65" y2="155" />
                                    <line x1="95" y1="5" x2="95" y2="155" /><line x1="110" y1="5" x2="110" y2="155" /><line x1="125" y1="5" x2="125" y2="155" /><line x1="140" y1="5" x2="140" y2="155" />
                                    <line x1="5" y1="20" x2="155" y2="20" /><line x1="5" y1="35" x2="155" y2="35" /><line x1="5" y1="50" x2="155" y2="50" /><line x1="5" y1="65" x2="155" y2="65" />
                                    <line x1="5" y1="95" x2="155" y2="95" /><line x1="5" y1="110" x2="155" y2="110" /><line x1="5" y1="125" x2="155" y2="125" /><line x1="5" y1="140" x2="155" y2="140" />
                                </g>
                                <line x1="8" y1="80" x2="150" y2="80" stroke="currentColor" stroke-width="1.3" />
                                <line x1="80" y1="152" x2="80" y2="10" stroke="currentColor" stroke-width="1.3" />
                                <polygon points="152,80 146,77 146,83" fill="currentColor" />
                                <polygon points="80,8 77,14 83,14" fill="currentColor" />
                                <text x="145" y="74" font-size="11" fill="currentColor" font-style="italic">x</text>
                                <text x="85" y="18" font-size="11" fill="currentColor" font-style="italic">y</text>
                                <text x="92" y="91" font-size="10" fill="currentColor">1</text>
                                <text x="70" y="69" font-size="10" fill="currentColor">1</text>
                                <line x1="5" y1="95" x2="155" y2="20" stroke="currentColor" stroke-width="2" />
                                <text x="80" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="currentColor">B</text>
                            </g>
                            <!-- C: y = 2x - 3 -->
                            <g transform="translate(320,0)">
                                <rect x="5" y="5" width="150" height="150" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7">
                                    <line x1="20" y1="5" x2="20" y2="155" /><line x1="35" y1="5" x2="35" y2="155" /><line x1="50" y1="5" x2="50" y2="155" /><line x1="65" y1="5" x2="65" y2="155" />
                                    <line x1="95" y1="5" x2="95" y2="155" /><line x1="110" y1="5" x2="110" y2="155" /><line x1="125" y1="5" x2="125" y2="155" /><line x1="140" y1="5" x2="140" y2="155" />
                                    <line x1="5" y1="20" x2="155" y2="20" /><line x1="5" y1="35" x2="155" y2="35" /><line x1="5" y1="50" x2="155" y2="50" /><line x1="5" y1="65" x2="155" y2="65" />
                                    <line x1="5" y1="95" x2="155" y2="95" /><line x1="5" y1="110" x2="155" y2="110" /><line x1="5" y1="125" x2="155" y2="125" /><line x1="5" y1="140" x2="155" y2="140" />
                                </g>
                                <line x1="8" y1="80" x2="150" y2="80" stroke="currentColor" stroke-width="1.3" />
                                <line x1="80" y1="152" x2="80" y2="10" stroke="currentColor" stroke-width="1.3" />
                                <polygon points="152,80 146,77 146,83" fill="currentColor" />
                                <polygon points="80,8 77,14 83,14" fill="currentColor" />
                                <text x="145" y="74" font-size="11" fill="currentColor" font-style="italic">x</text>
                                <text x="85" y="18" font-size="11" fill="currentColor" font-style="italic">y</text>
                                <text x="92" y="75" font-size="10" fill="currentColor">1</text>
                                <text x="70" y="69" font-size="10" fill="currentColor">1</text>
                                <line x1="65" y1="155" x2="140" y2="5" stroke="currentColor" stroke-width="2" />
                                <text x="80" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="currentColor">C</text>
                            </g>
                            <!-- D: y = 0.5x - 3 -->
                            <g transform="translate(480,0)">
                                <rect x="5" y="5" width="150" height="150" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1" />
                                <g stroke="currentColor" stroke-opacity="0.2" stroke-width="0.7">
                                    <line x1="20" y1="5" x2="20" y2="155" /><line x1="35" y1="5" x2="35" y2="155" /><line x1="50" y1="5" x2="50" y2="155" /><line x1="65" y1="5" x2="65" y2="155" />
                                    <line x1="95" y1="5" x2="95" y2="155" /><line x1="110" y1="5" x2="110" y2="155" /><line x1="125" y1="5" x2="125" y2="155" /><line x1="140" y1="5" x2="140" y2="155" />
                                    <line x1="5" y1="20" x2="155" y2="20" /><line x1="5" y1="35" x2="155" y2="35" /><line x1="5" y1="50" x2="155" y2="50" /><line x1="5" y1="65" x2="155" y2="65" />
                                    <line x1="5" y1="95" x2="155" y2="95" /><line x1="5" y1="110" x2="110" y2="110" /><line x1="5" y1="125" x2="155" y2="125" /><line x1="5" y1="140" x2="155" y2="140" />
                                </g>
                                <line x1="8" y1="80" x2="150" y2="80" stroke="currentColor" stroke-width="1.3" />
                                <line x1="80" y1="152" x2="80" y2="10" stroke="currentColor" stroke-width="1.3" />
                                <polygon points="152,80 146,77 146,83" fill="currentColor" />
                                <polygon points="80,8 77,14 83,14" fill="currentColor" />
                                <text x="145" y="74" font-size="11" fill="currentColor" font-style="italic">x</text>
                                <text x="85" y="18" font-size="11" fill="currentColor" font-style="italic">y</text>
                                <text x="92" y="75" font-size="10" fill="currentColor">1</text>
                                <text x="70" y="69" font-size="10" fill="currentColor">1</text>
                                <line x1="20" y1="155" x2="155" y2="87.5" stroke="currentColor" stroke-width="2" />
                                <text x="80" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="currentColor">D</text>
                            </g>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $f(x) = \\frac{1}{2}x - 3$ lineáris függvény meredeksége $m = \\frac{1}{2}$ (tehát szigorúan monoton nő, és $2$ egységet jobbra lépve $1$ egységet emelkedik), $y$-tengelymetszete pedig $-3$, azaz áthalad a $(0; -3)$ és a $(2; -2)$ pontokon. Ez a <strong>D</strong> jelű grafikon.</p>
                            <p>Helyes válasz: $\\mathbf{D}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Hány átlója van egy konvex nyolcszögnek? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $n$ oldalú konvex sokszög átlóinak száma $\\frac{n(n-3)}{2}$:</p>
                            <p>$$\\frac{8 \\cdot (8 - 3)}{2} = \\frac{8 \\cdot 5}{2} = \\mathbf{20}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy derékszögű háromszögben az egyik befogó $5\\text{ cm}$, a másik befogó $6\\text{ cm}$ hosszú. Számítsa ki az $5\\text{ cm}$-es befogóhoz tartozó súlyvonal hosszát! Megoldását részletezze! <em>(3 pont)</em></p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 260 185" style="max-width: 100%; height: auto; color: var(--text-main); width: 250px;">
                            <polygon points="50,20 50,155 240,155" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                            <line x1="50" y1="87.5" x2="240" y2="155" stroke="currentColor" stroke-width="1.6" />
                            <path d="M 50 133 A 22 22 0 0 1 72 155" fill="none" stroke="currentColor" stroke-width="1.2" />
                            <circle cx="58" cy="147" r="1.8" fill="currentColor" />
                            <text x="40" y="92" text-anchor="end" font-size="14" fill="currentColor">5 cm</text>
                            <text x="145" y="175" text-anchor="middle" font-size="14" fill="currentColor">6 cm</text>
                            <text x="150" y="113" font-size="14" font-style="italic" fill="currentColor">s</text>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A súlyvonal felezi az $5\\text{ cm}$-es befogót, így egy olyan derékszögű háromszög átfogóját alkotja, amelynek befogói $\\frac{5}{2} = 2,5\\text{ cm}$ és $6\\text{ cm}$ hosszúak.</p>
                            <p>A Pitagorasz-tétel alapján a súlyvonal ($s$) hossza:</p>
                            <p>$$s = \\sqrt{2,5^2 + 6^2} = \\sqrt{6,25 + 36} = \\sqrt{42,25} = \\mathbf{6,5\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Hány különböző $4$-gyel osztható négyjegyű szám készíthető a $2, 3, 4, 5$ számjegyekből, ha egy-egy számhoz mindegyik számjegyet egyszer használjuk fel? Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy szám pontosan akkor osztható $4$-gyel, ha az utolsó két számjegyéből alkotott kétjegyű szám osztható $4$-gyel. A megadott $2, 3, 4, 5$ számjegyekből (ismétlés nélkül) alkotott, $4$-gyel osztható végződések a következők lehetnek: $24$, $32$ vagy $52$ ($3$ lehetőség).</p>
                            <p>Mindegyik végződés esetén az első két helyiértékre a megmaradt $2$ számjegy $2! = 2$-féle sorrendben írható (a számok: $3524, 5324, 4532, 5432, 3452, 4352$).</p>
                            <p>Így összesen $3 \\cdot 2 = \\mathbf{6}$ különböző megfelelő szám készíthető.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy számítógépes játékban Bélának $4$-szer annyi pontja van, mint Andrásnak. Hány pontja van Bélának, ha kettejüknek együtt $6500$ pontjuk van? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha Andrásnak $x$ pontja van, akkor Bélának $4x$ pontja van. Összesen:</p>
                            <p>$$x + 4x = 5x = 6500 \\implies x = 1300$$</p>
                            <p>Bélának tehát $4 \\cdot 1300 = \\mathbf{5200}$ pontja van.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Annának két $5$-öse, négy $4$-ese és két $3$-asa van biológiából. Adja meg Anna biológiajegyeinek szórását! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A $8$ jegy szimmetrikus eloszlású a $4$-es körül, így az átlaguk:</p>
                            <p>$$\\bar{x} = \\frac{2 \\cdot 5 + 4 \\cdot 4 + 2 \\cdot 3}{8} = \\frac{32}{8} = 4$$</p>
                            <p>A jegyek szórása:</p>
                            <p>$$\\sigma = \\sqrt{\\frac{2 \\cdot (5 - 4)^2 + 4 \\cdot (4 - 4)^2 + 2 \\cdot (3 - 4)^2}{8}} = \\sqrt{\\frac{2 + 0 + 2}{8}} = \\sqrt{\\frac{4}{8}} = \\mathbf{\\frac{\\sqrt{2}}{2}} \\; (\\approx \\mathbf{0,707})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Egy mértani sorozat nyolcadik tagja $10^{20}$, kilencedik tagja $10^{23}$. Adja meg a sorozat hányadosát és az első tagját! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A mértani sorozat hányadosa (kvóciense):</p>
                            <p>$$q = \\frac{a_9}{a_8} = \\frac{10^{23}}{10^{20}} = 10^{23 - 20} = \\mathbf{10^3} \\; (= \\mathbf{1000})$$</p>
                            <p>Mivel $a_8 = a_1 \\cdot q^7$, a sorozat első tagja:</p>
                            <p>$$a_1 = \\frac{a_8}{q^7} = \\frac{10^{20}}{(10^3)^7} = \\frac{10^{20}}{10^{21}} = \\mathbf{10^{-1}} \\; (= \\mathbf{0,1})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Két szabályos dobókockával egyszer dobunk. Mennyi annak a valószínűsége, hogy a dobott számok összege négyzetszám lesz? Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A két szabályos dobókockával dobható összes egyenlő valószínűségű eset száma: $6 \\cdot 6 = 36$.</p>
                            <p>A két dobott szám összege $2$ és $12$ közé esik, az ezen intervallumba eső négyzetszámok a $4$ és a $9$. A kedvező rendezett számpárok:</p>
                            <ul>
                                <li>Összeg $= 4$: $(1; 3), \\; (2; 2), \\; (3; 1)$ ($3$ eset)</li>
                                <li>Összeg $= 9$: $(3; 6), \\; (4; 5), \\; (5; 4), \\; (6; 3)$ ($4$ eset)</li>
                            </ul>
                            <p>A kedvező esetek száma összesen $3 + 4 = 7$. A keresett valószínűség:</p>
                            <p>$$P = \\mathbf{\\frac{7}{36}} \\; (\\approx \\mathbf{0,194})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024-maj-kozep-part1",
            year: 2024,
            season: "május",
            part: "I",
            title: "2024. május – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Az $A$ és $B$ halmazokról tudjuk, hogy $A \\cup B = \\{1; 2; 3; 4; 5; 6\\}$, $A \\cap B = \\{1; 2\\}$ és $A \\setminus B = \\{3; 4\\}$. Adja meg az $A$ és $B$ halmazokat elemeik felsorolásával! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $A$ halmaz a közös elemekből ($A \\cap B$) és a csak $A$-hoz tartozó elemekből ($A \\setminus B$) áll:</p>
                            <p>$$\\mathbf{A = \\{1; 2; 3; 4\\}}$$</p>
                            <p>A $B$ halmazba a metszet elemein kívül az unió $A$-n kívüli elemei ($5$ és $6$) tartoznak:</p>
                            <p>$$\\mathbf{B = \\{1; 2; 5; 6\\}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Egy derékszögű háromszög egyik befogója $24\\text{ cm}$, átfogója $25\\text{ cm}$ hosszú. Hány $\\text{cm}$ hosszú a másik befogó? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A Pitagorasz-tétel alapján a másik befogó ($b$) hossza:</p>
                            <p>$$b = \\sqrt{25^2 - 24^2} = \\sqrt{625 - 576} = \\sqrt{49} = \\mathbf{7\\text{ cm}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Hány darab négyjegyű, különböző számjegyekből álló (pozitív) páratlan szám alkotható az $1, 2, 3, 4$ számjegyekből? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ahhoz, hogy a szám páratlan legyen, az egyesek helyiértékére csak az $1$ vagy a $3$ kerülhet ($2$ lehetőség). Az első három helyiértékre a maradék $3$ számjegy $3! = 3 \\cdot 2 \\cdot 1 = 6$-féle sorrendben írható (a számok: $4321, 4231, 3421, 3241, 2431, 2341, 4213, 4123, 2413, 2143, 1423, 1243$).</p>
                            <p>Összesen $3 \\cdot 2 \\cdot 1 \\cdot 2 = \\mathbf{12}$ megfelelő szám alkotható.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy kozmetikai cég alkalmazottja az alábbi diagramot készítette a 2022-ben és 2023-ban általa értékesített termékek mennyiségéről:</p>
                    <div style="text-align: center; margin: 1rem 0;">
                        <svg viewBox="0 0 380 235" style="max-width: 100%; height: auto; color: var(--text-main); width: 350px;">
                            <!-- Rácsvonalak -->
                            <g stroke="currentColor" stroke-opacity="0.22" stroke-width="1">
                                <line x1="85" y1="20" x2="355" y2="20" />
                                <line x1="85" y1="44" x2="355" y2="44" />
                                <line x1="85" y1="68" x2="355" y2="68" />
                                <line x1="85" y1="92" x2="355" y2="92" />
                                <line x1="85" y1="116" x2="355" y2="116" />
                                <line x1="85" y1="140" x2="355" y2="140" />
                                <line x1="85" y1="164" x2="355" y2="164" />
                                <line x1="85" y1="188" x2="355" y2="188" />
                            </g>
                            <!-- Tengelyfeliratok -->
                            <g font-size="11" fill="currentColor" text-anchor="end">
                                <text x="77" y="24">1250</text>
                                <text x="77" y="48">1200</text>
                                <text x="77" y="72">1150</text>
                                <text x="77" y="96">1100</text>
                                <text x="77" y="120">1050</text>
                                <text x="77" y="144">1000</text>
                                <text x="77" y="168">950</text>
                                <text x="77" y="192">900</text>
                            </g>
                            <text x="24" y="104" text-anchor="middle" font-size="12" fill="currentColor" transform="rotate(-90, 24, 104)">Darab</text>
                            <!-- Oszlopok (900-as alapvonal: y=188; 50 egység = 24px) -->
                            <!-- 2022: 1000 db -> y=140, magasság=48 -->
                            <rect x="135" y="140" width="60" height="48" fill="currentColor" fill-opacity="0.78" />
                            <!-- 2023: 1200 db -> y=44, magasság=144 -->
                            <rect x="245" y="44" width="60" height="144" fill="currentColor" fill-opacity="0.35" />
                            <!-- Jelmagyarázat -->
                            <rect x="148" y="208" width="10" height="10" fill="currentColor" fill-opacity="0.78" />
                            <text x="163" y="217" font-size="12" fill="currentColor">2022</text>
                            <rect x="223" y="208" width="10" height="10" fill="currentColor" fill-opacity="0.35" />
                            <text x="238" y="217" font-size="12" fill="currentColor">2023</text>
                        </svg>
                    </div>
                    <p>A diagram alapján állapítsa meg, igaz-e az az állítás, hogy az alkalmazott 2023-ban háromszor annyi terméket értékesített, mint 2022-ben! Válaszát indokolja! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A függőleges tengely nem $0$-tól, hanem $900$-tól indul, ezért az oszlopok magassága megtévesztő.</p>
                            <p>A leolvasható adatok alapján $2022$-ben $1000$, míg $2023$-ban $1200$ terméket értékesített (ami csak $\\frac{1200}{1000} = 1,2$-szerese a korábbinak), tehát az állítás <strong>nem igaz</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Adja meg $a$ értékét, ha tudjuk, hogy $a^{\\frac{1}{2}} = 4$. <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Mivel $a^{\\frac{1}{2}} = \\sqrt{a}$ (ahol $a \\ge 0$), az egyenlet mindkét oldalát négyzetre emelve:</p>
                            <p>$$a = 4^2 = \\mathbf{16}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> Egy számtani sorozat nyolcadik tagja $6$-tal nagyobb, mint a negyedik tagja. A sorozat hatodik tagja $6$. Számítsa ki a sorozat első $6$ tagjának az összegét! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A sorozat differenciáját $d$-vel jelölve $a_8 - a_4 = 4d = 6$, amiből:</p>
                            <p>$$d = \\frac{6}{4} = 1,5$$</p>
                            <p>A sorozat hatodik tagja $a_6 = 6$, ebből az első tag:</p>
                            <p>$$a_1 = a_6 - 5d = 6 - 5 \\cdot 1,5 = -1,5$$</p>
                            <p>Az első $6$ tag összege a számtani sorozat összegképletével:</p>
                            <p>$$S_6 = \\frac{a_1 + a_6}{2} \\cdot 6 = \\frac{-1,5 + 6}{2} \\cdot 6 = \\mathbf{13,5}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Hány csúcsa, hány lapja és hány éle van egy hatszög alapú gúlának? <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <ul>
                                <li>A csúcsok száma (az alaplap $6$ csúcsa és a gúla csúcspontja): $\\mathbf{7}$</li>
                                <li>A lapok száma (az alaplap és a $6$ oldallap): $\\mathbf{7}$</li>
                                <li>Az élek száma (az alaplap $6$ éle és a $6$ oldalél): $\\mathbf{12}$</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Egy szám $2$-es alapú logaritmusa $6$. Mennyi a szám kétszeresének a $2$-es alapú logaritmusa? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Jelölje a keresett számot $x$. Tudjuk, hogy $\\log_2 x = 6$, ahonnan $x = 2^6 = 64$. A szám kétszerese $2x = 128$, ennek $2$-es alapú logaritmusa (a szorzat logaritmusára vonatkozó azonossággal is: $\\log_2(2x) = \\log_2 2 + \\log_2 x = 1 + 6$):</p>
                            <p>$$\\log_2 128 = \\mathbf{7}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Egy városban a polgármester-választáson a győztes jelöltre a szavazáson résztvevők $55\\%$-a szavazott, így $10\\,593$ szavazatot kapott. Hányan vettek részt ebben a városban a szavazáson? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Ha a szavazáson résztvevők számát $N$-nel jelöljük, akkor $0,55 \\cdot N = 10\\,593$, amiből:</p>
                            <p>$$N = \\frac{10\\,593}{0,55} = \\mathbf{19\\,260}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adott az alábbi (a valós számok halmazán értelmezett) öt függvény. Adja meg közülük azoknak a betűjelét, amelyeknek van zérushelye! <em>(3 pont)</em></p>
                    <ul style="list-style: none; padding-left: 1rem;">
                        <li>$f: x \\mapsto x^2$</li>
                        <li>$g: x \\mapsto 2^x$</li>
                        <li>$h: x \\mapsto 2x + 3$</li>
                        <li>$i: x \\mapsto |x|$</li>
                        <li>$j: x \\mapsto 5$</li>
                    </ul>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Vizsgáljuk meg, mely függvények vesznek fel $0$ értéket a valós számok halmazán:</p>
                            <ul>
                                <li>$f(x) = x^2 = 0 \\implies x = 0$ (van zérushelye)</li>
                                <li>$g(x) = 2^x > 0$ minden valós $x$-re (nincs zérushelye)</li>
                                <li>$h(x) = 2x + 3 = 0 \\implies x = -1,5$ (van zérushelye)</li>
                                <li>$i(x) = |x| = 0 \\implies x = 0$ (van zérushelye)</li>
                                <li>$j(x) = 5 \\neq 0$ konstans függvény (nincs zérushelye)</li>
                            </ul>
                            <p>A megfelelő függvények betűjele: $\\mathbf{f, h, i}$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Balázs magyar irodalomból a következő jegyeket szerezte az első félévben: $1, 5, 5, 5$. Számítsa ki Balázs jegyeinek átlagát és szórását! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A jegyek számtani átlaga:</p>
                            <p>$$\\bar{x} = \\frac{1 + 5 + 5 + 5}{4} = \\frac{16}{4} = \\mathbf{4}$$</p>
                            <p>A jegyek szórása:</p>
                            <p>$$\\sigma = \\sqrt{\\frac{(1 - 4)^2 + 3 \\cdot (5 - 4)^2}{4}} = \\sqrt{\\frac{9 + 3}{4}} = \\sqrt{\\frac{12}{4}} = \\mathbf{\\sqrt{3}} \\; (\\approx \\mathbf{1,73})$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy piros, egy fekete és egy fehér szabályos dobókockával egyszerre dobunk. Határozza meg annak a valószínűségét, hogy a dobás eredménye három különböző szám lesz! Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A három különböző színű szabályos dobókockával dobható összes egyenlő valószínűségű eset száma: $6^3 = 216$.</p>
                            <p>Kedvező esetben a piros kockával bármelyik számot dobhatjuk ($6$ lehetőség), a feketével a pirostól különböző számot ($5$ lehetőség), a fehérrel pedig az előző kettőtől különböző számot ($4$ lehetőség), így a kedvező esetek száma:</p>
                            <p>$$6 \\cdot 5 \\cdot 4 = 120$$</p>
                            <p>A keresett valószínűség:</p>
                            <p>$$P = \\frac{120}{216} = \\mathbf{\\frac{5}{9}} \\; (\\approx \\mathbf{0,556})$$</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2026-okt-kozep-part1",
            year: 2026,
            season: "október",
            part: "I",
            title: "2026. október – I. rész (1–12. feladat)",
            points: 30,
            image: null,

            statementHtml: `
                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>1.</strong> Egy $35\\,000\\text{ Ft}$-os cipőt leáraznak $30\\%$-kal. Mennyibe kerül a cipő a leárazás után? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A leárazás után a cipő az eredeti ár $70\\%$-ába kerül:</p>
                            <p>$$35\\,000 \\cdot 0,7 = \\mathbf{24\\,500\\text{ Ft}}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>2.</strong> Hány átlója van egy $13$ oldalú szabályos sokszögnek? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Egy $n$ oldalú konvex sokszög átlóinak száma $\\frac{n(n-3)}{2}$:</p>
                            <p>$$\\frac{13 \\cdot 10}{2} = \\mathbf{65}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>3.</strong> Egy kártyajáték minden lapján egy sárkány van. A sárkányokat a színük, a fejük száma és a méretük alapján különböztetjük meg. A sárkányok egyszínűek; színük piros, kék, sárga, lila vagy zöld lehet. Fejük száma lehet $1$, $3$ vagy $7$. Kétféle méretű sárkány van: kicsi és nagy. A játékban az összes lehetséges sárkány egyszer fordul elő. Hány lap van a kártyajátékban? <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A színt $5$-féleképpen, a fejek számát $3$-féleképpen, a méretet pedig $2$-féleképpen választhatjuk meg, így az összes lap száma:</p>
                            <p>$$5 \\cdot 3 \\cdot 2 = \\mathbf{30}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>4.</strong> Egy mértani sorozat első tagja $8$, hányadosa $0,5$. Számítsa ki a sorozat hetedik tagját és az első $7$ tag összegét! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A hetedik tag: $a_7 = a_1 \\cdot q^6 = 8 \\cdot 0,5^6 = \\mathbf{0,125}$ <em>(1 pont)</em></p>
                            <p>Az első $7$ tag összege: $S_7 = 8 \\cdot \\frac{0,5^7 - 1}{0,5 - 1} = \\frac{127}{8} = \\mathbf{15,875}$ <em>(2 pont)</em></p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>5.</strong> Egy $67$ fős évfolyam tanulói közül $40$-en sportolnak, $24$-en zenélnek, közöttük $10$-en vannak, akik sportolnak és zenélnek is. Hányan vannak az évfolyamon azok, akik se nem sportolnak, se nem zenélnek? Válaszát indokolja! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A logikai szita elve alapján $40 + 24 - 10 = 54$ olyan tanuló van, aki sportol vagy zenél.</p>
                            <p>Így $67 - 54 = \\mathbf{13}$ olyan tanuló van az évfolyamon, aki se nem sportol, se nem zenél.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>6.</strong> A zárójelek felbontásával és összevonással hozza egyszerűbb alakra az alábbi algebrai kifejezést! <em>(2 pont)</em></p>
                    <p>$$(a+b)(a-b)+(3b)^2$$</p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>$$(a+b)(a-b)+(3b)^2 = a^2 - b^2 + 9b^2 = \\mathbf{a^2 + 8b^2}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>7.</strong> Egy háromszög két oldala $5\\text{ cm}$, illetve $8\\text{ cm}$ hosszúságú, a két oldal által közbezárt szög $60^\\circ$-os. Számítsa ki a harmadik oldal hosszát! Megoldását részletezze! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>A harmadik oldal hosszát $c$-vel jelölve, a koszinusztétel alapján:</p>
                            <p>$$c^2 = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ = 25 + 64 - 80 \\cdot 0,5 = 49$$</p>
                            <p>Mivel a hossz pozitív, ebből $c = \\mathbf{7\\text{ cm}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>8.</strong> Az alábbi ábrák közül válassza ki az $x \\mapsto |x-1|$ függvény grafikonját! <em>(2 pont)</em></p>
                    <div style="text-align: center; margin: 14px 0;">
                        <svg viewBox="0 0 680 185" width="680" height="185" style="max-width: 100%; height: auto; color: var(--text-main);">
                            <!-- A ábra: y = |x - 1| -->
                            <g transform="translate(10, 10)">
                                <rect x="0" y="0" width="155" height="140" fill="none" stroke="currentColor" stroke-width="1.2" />
                                <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
                                    <line x1="25" y1="0" x2="25" y2="140" /><line x1="45" y1="0" x2="45" y2="140" /><line x1="65" y1="0" x2="65" y2="140" /><line x1="85" y1="0" x2="85" y2="140" /><line x1="105" y1="0" x2="105" y2="140" /><line x1="125" y1="0" x2="125" y2="140" /><line x1="145" y1="0" x2="145" y2="140" />
                                    <line x1="0" y1="20" x2="155" y2="20" /><line x1="0" y1="40" x2="155" y2="40" /><line x1="0" y1="60" x2="155" y2="60" /><line x1="0" y1="80" x2="155" y2="80" /><line x1="0" y1="100" x2="155" y2="100" /><line x1="0" y1="120" x2="155" y2="120" />
                                </g>
                                <line x1="5" y1="80" x2="150" y2="80" stroke="currentColor" stroke-width="1.4" />
                                <line x1="65" y1="135" x2="65" y2="6" stroke="currentColor" stroke-width="1.4" />
                                <polyline points="5,0 85,80 155,10" fill="none" stroke="currentColor" stroke-width="2.3" />
                                <g fill="currentColor" font-family="Arial, sans-serif" font-size="11">
                                    <text x="143" y="92" font-style="italic">x</text>
                                    <text x="55" y="15" font-style="italic">y</text>
                                    <text x="85" y="92" text-anchor="middle">1</text>
                                    <text x="57" y="64" text-anchor="end">1</text>
                                    <text x="77.5" y="162" font-size="15" font-weight="bold" text-anchor="middle">A</text>
                                </g>
                            </g>
                            <!-- B ábra: y = |x| -->
                            <g transform="translate(178, 10)">
                                <rect x="0" y="0" width="155" height="140" fill="none" stroke="currentColor" stroke-width="1.2" />
                                <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
                                    <line x1="25" y1="0" x2="25" y2="140" /><line x1="45" y1="0" x2="45" y2="140" /><line x1="65" y1="0" x2="65" y2="140" /><line x1="85" y1="0" x2="85" y2="140" /><line x1="105" y1="0" x2="105" y2="140" /><line x1="125" y1="0" x2="125" y2="140" /><line x1="145" y1="0" x2="145" y2="140" />
                                    <line x1="0" y1="20" x2="155" y2="20" /><line x1="0" y1="40" x2="155" y2="40" /><line x1="0" y1="60" x2="155" y2="60" /><line x1="0" y1="80" x2="155" y2="80" /><line x1="0" y1="100" x2="155" y2="100" /><line x1="0" y1="120" x2="155" y2="120" />
                                </g>
                                <line x1="5" y1="80" x2="150" y2="80" stroke="currentColor" stroke-width="1.4" />
                                <line x1="65" y1="135" x2="65" y2="6" stroke="currentColor" stroke-width="1.4" />
                                <polyline points="0,15 65,80 145,0" fill="none" stroke="currentColor" stroke-width="2.3" />
                                <g fill="currentColor" font-family="Arial, sans-serif" font-size="11">
                                    <text x="143" y="92" font-style="italic">x</text>
                                    <text x="55" y="15" font-style="italic">y</text>
                                    <text x="85" y="92" text-anchor="middle">1</text>
                                    <text x="57" y="64" text-anchor="end">1</text>
                                    <text x="77.5" y="162" font-size="15" font-weight="bold" text-anchor="middle">B</text>
                                </g>
                            </g>
                            <!-- C ábra: y = x + 1 -->
                            <g transform="translate(346, 10)">
                                <rect x="0" y="0" width="155" height="140" fill="none" stroke="currentColor" stroke-width="1.2" />
                                <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
                                    <line x1="25" y1="0" x2="25" y2="140" /><line x1="45" y1="0" x2="45" y2="140" /><line x1="65" y1="0" x2="65" y2="140" /><line x1="85" y1="0" x2="85" y2="140" /><line x1="105" y1="0" x2="105" y2="140" /><line x1="125" y1="0" x2="125" y2="140" /><line x1="145" y1="0" x2="145" y2="140" />
                                    <line x1="0" y1="20" x2="155" y2="20" /><line x1="0" y1="40" x2="155" y2="40" /><line x1="0" y1="60" x2="155" y2="60" /><line x1="0" y1="80" x2="155" y2="80" /><line x1="0" y1="100" x2="155" y2="100" /><line x1="0" y1="120" x2="155" y2="120" />
                                </g>
                                <line x1="5" y1="80" x2="150" y2="80" stroke="currentColor" stroke-width="1.4" />
                                <line x1="65" y1="135" x2="65" y2="6" stroke="currentColor" stroke-width="1.4" />
                                <line x1="0" y1="125" x2="125" y2="0" stroke="currentColor" stroke-width="2.3" />
                                <g fill="currentColor" font-family="Arial, sans-serif" font-size="11">
                                    <text x="143" y="92" font-style="italic">x</text>
                                    <text x="55" y="15" font-style="italic">y</text>
                                    <text x="85" y="92" text-anchor="middle">1</text>
                                    <text x="57" y="64" text-anchor="end">1</text>
                                    <text x="77.5" y="162" font-size="15" font-weight="bold" text-anchor="middle">C</text>
                                </g>
                            </g>
                            <!-- D ábra: y = x - 1 -->
                            <g transform="translate(514, 10)">
                                <rect x="0" y="0" width="155" height="140" fill="none" stroke="currentColor" stroke-width="1.2" />
                                <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
                                    <line x1="25" y1="0" x2="25" y2="140" /><line x1="45" y1="0" x2="45" y2="140" /><line x1="65" y1="0" x2="65" y2="140" /><line x1="85" y1="0" x2="85" y2="140" /><line x1="105" y1="0" x2="105" y2="140" /><line x1="125" y1="0" x2="125" y2="140" /><line x1="145" y1="0" x2="145" y2="140" />
                                    <line x1="0" y1="20" x2="155" y2="20" /><line x1="0" y1="40" x2="155" y2="40" /><line x1="0" y1="60" x2="155" y2="60" /><line x1="0" y1="80" x2="155" y2="80" /><line x1="0" y1="100" x2="155" y2="100" /><line x1="0" y1="120" x2="155" y2="120" />
                                </g>
                                <line x1="5" y1="80" x2="150" y2="80" stroke="currentColor" stroke-width="1.4" />
                                <line x1="65" y1="135" x2="65" y2="6" stroke="currentColor" stroke-width="1.4" />
                                <line x1="25" y1="140" x2="155" y2="10" stroke="currentColor" stroke-width="2.3" />
                                <g fill="currentColor" font-family="Arial, sans-serif" font-size="11">
                                    <text x="143" y="92" font-style="italic">x</text>
                                    <text x="55" y="15" font-style="italic">y</text>
                                    <text x="85" y="92" text-anchor="middle">1</text>
                                    <text x="57" y="64" text-anchor="end">1</text>
                                    <text x="77.5" y="162" font-size="15" font-weight="bold" text-anchor="middle">D</text>
                                </g>
                            </g>
                        </svg>
                    </div>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az $x \\mapsto |x-1|$ függvény grafikonja az $x \\mapsto |x|$ grafikonjának $1$ egységgel jobbra eltolt képe (zérushelye az $x = 1$ helyen van), ezért a megfelelő ábra: $\\mathbf{A}$.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>9.</strong> Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)! <em>(2 pont)</em></p>
                    <ol type="I">
                        <li>Minden rombusz trapéz.</li>
                        <li>Minden paralelogramma tengelyesen szimmetrikus.</li>
                        <li>Ha egy deltoidnak minden szöge egyenlő, akkor ez a deltoid egy négyzet.</li>
                    </ol>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p><strong>I. igaz</strong> (mivel a rombusznak van párhuzamos oldalpárja).</p>
                            <p><strong>II. hamis</strong> (az általános paralelogramma csak középpontosan szimmetrikus).</p>
                            <p><strong>III. igaz</strong> (ha egy négyszög minden szöge egyenlő, akkor téglalap, a téglalap és a deltoid közös halmaza pedig a négyzet).</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>10.</strong> Adja meg a valós számok halmazán értelmezett $x \\mapsto \\frac{1}{2}x + 3$ függvény zérushelyét! <em>(2 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>$$\\frac{1}{2}x + 3 = 0 \\implies \\frac{1}{2}x = -3 \\implies \\mathbf{x = -6}$$</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item" style="margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(128,128,128,0.25);">
                    <p><strong>11.</strong> Van-e olyan gráf, amelynek $5$ pontja van, és mindegyik pont fokszáma $3$? Ha van ilyen gráf, akkor rajzoljon egyet, ha nincs, akkor indokolja meg, hogy miért nincs! <em>(3 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p><strong>Ilyen gráf nincs.</strong></p>
                            <p>Ha lenne ilyen gráf, akkor abban a fokszámok összege $5 \\cdot 3 = 15$ lenne. Ez nem lehetséges, mert bármely gráfban a fokszámok összege az élek számának kétszerese, tehát páros szám.</p>
                        </div>
                    </details>
                </div>

                <div class="part1-item">
                    <p><strong>12.</strong> Egy $10\\text{ Ft}$-os, egy $20\\text{ Ft}$-os, egy $50\\text{ Ft}$-os és egy $100\\text{ Ft}$-os pénzérmét egyszerre feldobunk. Határozza meg annak a valószínűségét, hogy két fejet és két írást dobunk! Megoldását részletezze! <em>(4 pont)</em></p>
                    <details class="solution-details">
                        <summary>Megoldás megtekintése</summary>
                        <div class="solution-content">
                            <p>Az összes egyenlő valószínűségű eset száma $2^4 = 16$.</p>
                            <p>A kedvező esetek (két fej és két írás): FFII, FIFI, FIIF, IFFI, IFIF, IIFF — ezek száma $\\binom{4}{2} = 6$.</p>
                            <p>A keresett valószínűség: $\\frac{6}{16} = \\frac{3}{8} = \\mathbf{0,375}$.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
    ],

};