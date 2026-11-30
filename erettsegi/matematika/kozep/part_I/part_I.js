const TOPIC_PROBLEMS ={

    ketezerot_ketezertizenhat: [
        //Ide jönnek a 2005-2016 közötti feladatok:
    ],

    ketezertizenhet_ketezerhuszonharom: [
        //Ide jönnek a 2017-2023 közötti feladatok:
    ],

    ketezerhuszonnegy_: [
        //Ide jönnek a 2024- utáni feladatok:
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