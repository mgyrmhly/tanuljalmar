const TOPIC_PROBLEMS = {

    leiro_statisztika: [
        //Ide jönnek a leíró statisztika feladatok:
        {
            id: "2025-maj-emelt-05",
            year: 2025,
            season: "május",
            part: "II",
            problemNumber: 5,
            title: "2025. május – II. rész, 5. feladat",
            points: 16,

            subtopics: ["leiro_statisztika"],
            image: null,

            statementHtml: `
                <p>Egy iskolának $510$ tanulója van. Év végén a fiúk $p$ százaléka, a lányok $p + 3$ százaléka lett kitűnő, így $13$ fiú és $20$ lány kitűnő tanuló van.</p>
                <ol type="a">
                    <li>Határozza meg a fiúk és a lányok számát ebben az iskolában! <em>(9 pont)</em></li>
                </ol>
                <p>A $33$ kitűnő ($5,0$ átlagú) tanuló közül sorsolással kiválasztanak hármat, akik ingyenes nyári táborozást nyernek.</p>
                <ol type="a" start="2">
                    <li>Határozza meg annak a valószínűségét, hogy a kisorsolt tanulók között $1$ fiú és $2$ lány lesz! <em>(4 pont)</em></li>
                </ol>
                <p>Az $510$ tanuló év végi tanulmányi átlagairól (a kitűnők számán kívül) még a következő információkat tudjuk: az év végi átlagok terjedelme $2,4$; módusza $3,8$; mediánja $4,0$; átlaga $4,2$; szórása $0,9$; alsó kvartilise $3,3$; felső kvartilise $4,6$.</p>
                <ol type="a" start="3">
                    <li>Készítsen a tanulók év végi tanulmányi átlagairól sodrófadiagramot! <em>(3 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Jelölje a fiúk számát $n$, ekkor a lányok száma $510 - n$ ($0 < n < 510$). A szöveg alapján felírható az alábbi egyenletrendszer:</p>
                <p>$$\\begin{cases} n \\cdot \\frac{p}{100} = 13 \\\\ (510 - n) \\cdot \\frac{p + 3}{100} = 20 \\end{cases}$$</p>
                <p>Az első egyenletből $p = \\frac{1300}{n}$. Ezt a második egyenletbe helyettesítve és $100$-zal szorozva:</p>
                <p>$$(510 - n)\\left(\\frac{1300}{n} + 3\\right) = 2000$$</p>
                <p>Beszorozva $n$-nel és rendezve:</p>
                <p>$$(510 - n)(1300 + 3n) = 2000n \\implies 663\\,000 + 1530n - 1300n - 3n^{2} = 2000n$$</p>
                <p>$$3n^{2} + 1770n - 663\\,000 = 0 \\implies n^{2} + 590n - 221\\,000 = 0$$</p>
                <p>A másodfokú egyenlet megoldásai: $n_{1} = 260$ és $n_{2} = -850$. Mivel $n > 0$, a fiúk száma $\\mathbf{260}$, a lányok száma pedig $510 - 260 = \\mathbf{250}$.</p>
                <p><strong>Ellenőrzés:</strong> $\\frac{13}{260} = 0,05$ ($5\\%$) és $\\frac{20}{250} = 0,08$ ($8\\%$), ami valóban $3$ százalékponttal több.</p>

                <p><strong>b)</strong> A $33$ kitűnő tanuló közül $3$-at összesen $\\binom{33}{3} = 5456$-féleképpen választhatunk ki.</p>
                <p>A $13$ fiú és a $20$ lány közül $1$ fiút és $2$ lányt $\\binom{13}{1} \\cdot \\binom{20}{2} = 13 \\cdot 190 = 2470$-féleképpen sorsolhatunk ki.</p>
                <p>A keresett valószínűség:</p>
                <p>$$P = \\frac{2470}{5456} = \\frac{1235}{2728} \\approx \\mathbf{0,453}$$</p>

                <p><strong>c)</strong> A sodrófadiagram (dobozdiagram) elkészítéséhez szükséges öt mutatószám:</p>
                <ul>
                    <li><strong>Maximum:</strong> mivel vannak kitűnő tanulók, a legnagyobb átlag $\\mathbf{5,0}$.</li>
                    <li><strong>Minimum:</strong> a $2,4$-es terjedelem miatt a legkisebb átlag $5,0 - 2,4 = \\mathbf{2,6}$.</li>
                    <li><strong>Alsó kvartilis:</strong> $\\mathbf{3,3}$</li>
                    <li><strong>Medián:</strong> $\\mathbf{4,0}$</li>
                    <li><strong>Felső kvartilis:</strong> $\\mathbf{4,6}$</li>
                </ul>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 420 110" width="420" height="110" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <!-- Skála: 0 -> 30, 1 -> 102, 2 -> 174, 3 -> 246, 4 -> 318, 5 -> 390 (72px / egység) -->
                        <g stroke="currentColor" stroke-width="0.6" opacity="0.3">
                            <line x1="30" y1="15" x2="30" y2="75" />
                            <line x1="102" y1="15" x2="102" y2="75" />
                            <line x1="174" y1="15" x2="174" y2="75" />
                            <line x1="246" y1="15" x2="246" y2="75" />
                            <line x1="318" y1="15" x2="318" y2="75" />
                            <line x1="390" y1="15" x2="390" y2="75" />
                        </g>
                        <line x1="20" y1="75" x2="405" y2="75" stroke="currentColor" stroke-width="1.5" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">
                            <text x="30" y="94">0</text>
                            <text x="102" y="94">1</text>
                            <text x="174" y="94">2</text>
                            <text x="246" y="94">3</text>
                            <text x="318" y="94">4</text>
                            <text x="390" y="94">5</text>
                        </g>
                        <!-- Min=2.6 (217.2), Q1=3.3 (267.6), Med=4.0 (318), Q3=4.6 (361.2), Max=5.0 (390) -->
                        <g stroke="currentColor" stroke-width="2" fill="none">
                            <line x1="217.2" y1="45" x2="267.6" y2="45" />
                            <line x1="217.2" y1="35" x2="217.2" y2="55" />
                            <line x1="361.2" y1="45" x2="390" y2="45" />
                            <line x1="390" y1="35" x2="390" y2="55" />
                            <rect x="267.6" y="26" width="93.6" height="38" fill="currentColor" fill-opacity="0.15" />
                            <line x1="318" y1="26" x2="318" y2="64" stroke-width="2.5" />
                        </g>
                    </svg>
                </div>
            `
        },
        {
            id: "2026-okt-emelt-04",
            year: 2026,
            season: "október",
            part: "I",
            problemNumber: 4,
            title: "2026. október – I. rész, 4. feladat",
            points: 14,

            subtopics: ["leiro_statisztika"],
            image: null,

            statementHtml: `
                <p>Egy kutatás azt vizsgálta, hogy a tojások mikor repednek meg nagyobb valószínűséggel: ha valamelyik végükkel lefelé vagy ha oldalirányban ejtik le őket. A kísérlet során három különböző magasságból ($8$, $9$ és $10\\text{ mm}$ magasról) ejtettek le $60\\text{-}60$ tojást: magasságonként $20$ tojást a csúcsos végével lefelé, $20$ tojást a tompa végével lefelé, $20$-at pedig oldalirányban. Az alábbi diagram azt mutatja, hogy típusonként és magasságonként a leejtett $20\\text{-}20$ tojás hány százaléka repedt meg.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 540 260" width="540" height="260" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <defs>
                            <pattern id="hatch-2026-04" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                                <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-width="1.2" opacity="0.55" />
                            </pattern>
                        </defs>
                        <g stroke="currentColor" stroke-width="0.6" opacity="0.35">
                            <line x1="75" y1="191" x2="420" y2="191" />
                            <line x1="75" y1="172" x2="420" y2="172" />
                            <line x1="75" y1="153" x2="420" y2="153" />
                            <line x1="75" y1="134" x2="420" y2="134" />
                            <line x1="75" y1="115" x2="420" y2="115" />
                            <line x1="75" y1="96" x2="420" y2="96" />
                            <line x1="75" y1="77" x2="420" y2="77" />
                            <line x1="75" y1="58" x2="420" y2="58" />
                            <line x1="75" y1="39" x2="420" y2="39" />
                            <line x1="75" y1="20" x2="420" y2="20" />
                        </g>
                        <g stroke="currentColor" stroke-width="1.5">
                            <line x1="75" y1="20" x2="75" y2="210" />
                            <line x1="75" y1="210" x2="420" y2="210" />
                        </g>
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="11" text-anchor="end">
                            <text x="68" y="214">0</text>
                            <text x="68" y="195">10</text>
                            <text x="68" y="176">20</text>
                            <text x="68" y="157">30</text>
                            <text x="68" y="138">40</text>
                            <text x="68" y="119">50</text>
                            <text x="68" y="100">60</text>
                            <text x="68" y="81">70</text>
                            <text x="68" y="62">80</text>
                            <text x="68" y="43">90</text>
                            <text x="68" y="24">100</text>
                        </g>
                        <text x="22" y="115" fill="currentColor" font-family="serif" font-size="13" text-anchor="middle" transform="rotate(-90 22 115)">A 20 tojás hány százaléka repedt meg</text>
                        <text x="247" y="250" fill="currentColor" font-family="serif" font-size="14" text-anchor="middle">Ejtési magasság</text>
                        <rect x="92" y="191" width="24" height="19" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2" />
                        <rect x="116" y="105.5" width="24" height="104.5" fill="url(#hatch-2026-04)" stroke="currentColor" stroke-width="1.2" />
                        <rect x="140" y="105.5" width="24" height="104.5" fill="currentColor" fill-opacity="0.65" stroke="currentColor" stroke-width="1.2" />
                        <text x="128" y="228" fill="currentColor" font-family="serif" font-size="13" text-anchor="middle">8 mm</text>
                        <rect x="207" y="153" width="24" height="57" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2" />
                        <rect x="231" y="77" width="24" height="133" fill="url(#hatch-2026-04)" stroke="currentColor" stroke-width="1.2" />
                        <rect x="255" y="48.5" width="24" height="161.5" fill="currentColor" fill-opacity="0.65" stroke="currentColor" stroke-width="1.2" />
                        <text x="243" y="228" fill="currentColor" font-family="serif" font-size="13" text-anchor="middle">9 mm</text>
                        <rect x="322" y="124.5" width="24" height="85.5" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2" />
                        <rect x="346" y="58" width="24" height="152" fill="url(#hatch-2026-04)" stroke="currentColor" stroke-width="1.2" />
                        <rect x="370" y="58" width="24" height="152" fill="currentColor" fill-opacity="0.65" stroke="currentColor" stroke-width="1.2" />
                        <text x="358" y="228" fill="currentColor" font-family="serif" font-size="13" text-anchor="middle">10 mm</text>
                        <g font-family="serif" font-size="13" fill="currentColor">
                            <rect x="432" y="65" width="16" height="16" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2" />
                            <text x="454" y="78">oldalirány</text>
                            <rect x="432" y="95" width="16" height="16" fill="url(#hatch-2026-04)" stroke="currentColor" stroke-width="1.2" />
                            <text x="454" y="108">csúcsos vég</text>
                            <rect x="432" y="125" width="16" height="16" fill="currentColor" fill-opacity="0.65" stroke="currentColor" stroke-width="1.2" />
                            <text x="454" y="138">tompa vég</text>
                        </g>
                    </svg>
                </div>
                <ol type="a">
                    <li>A csúcsos végével lefelé leejtett $60$ tojásnak összesen hány százaléka repedt meg? <em>(3 pont)</em></li>
                </ol>
                <p>Az alábbi táblázat a kísérletben $10$ milliméterről leejtett $60$ tojás tömegét tartalmazza, grammban mérve, monoton növekedő sorrendben.</p>
                <div style="overflow-x: auto; margin: 14px 0;">
                    <table style="margin: 0 auto; border-collapse: collapse; text-align: center; font-size: 0.9em;">
                        <tbody>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">55,29</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">58,46</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,15</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">61,38</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">63,39</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">65,35</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">55,91</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">58,62</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,32</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">61,41</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">63,49</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">65,43</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">56,35</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">58,67</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,32</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">61,64</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">63,58</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">65,97</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">57,06</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">58,93</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,44</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">61,66</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">63,66</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">66,06</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">57,35</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">59,03</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,45</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">61,98</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">63,90</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">66,11</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">57,64</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">59,49</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,58</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">62,01</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">64,38</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">66,14</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">57,76</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">59,70</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,60</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">62,45</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">64,68</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">66,47</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">58,09</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">59,98</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,74</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">62,52</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">64,76</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">66,55</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">58,31</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,00</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,94</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">62,69</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">65,30</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">67,51</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">58,42</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">60,04</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">61,03</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">62,79</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">65,30</td>
                                <td style="border: 1px solid currentColor; padding: 4px 10px;">69,59</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <ol type="a" start="2">
                    <li>Töltse ki a táblázatot a megfelelő értékekkel, és ábrázolja a tojások tömegének eloszlását dobozdiagramon! (A táblázatba a pontos értékeket írja, de az ábrázolás során az adatokat kerekítheti egész grammra.) <em>(6 pont)</em></li>
                </ol>
                <p>Az eredmények alapján tekintsük $0,3$-nek annak a valószínűségét, hogy egy véletlenszerűen választott tojás oldalirányban, $9\\text{ mm}$ magasságból leejtve megreped.</p>
                <ol type="a" start="3">
                    <li>Határozza meg annak a valószínűségét, hogy $10$ véletlenszerűen választott tojást oldalirányban, $9\\text{ mm}$-es magasságból leejtve, legalább $2$ tojás meg fog repedni közülük! <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A diagramról leolvasható, hogy a csúcsos végükkel lefelé ejtett tojásoknak:</p>
                <ul>
                    <li>$8\\text{ mm}$ ejtési magasság esetén az $55\\%$-a ($20 \\cdot 0,55 = 11\\text{ db}$),</li>
                    <li>$9\\text{ mm}$ ejtési magasság esetén a $70\\%$-a ($20 \\cdot 0,70 = 14\\text{ db}$),</li>
                    <li>$10\\text{ mm}$ ejtési magasság esetén pedig a $80\\%$-a ($20 \\cdot 0,80 = 16\\text{ db}$) repedt meg.</li>
                </ul>
                <p>Ez összesen $11 + 14 + 16 = 41$ tojás, ami a $60$ tojásnak $\\frac{41}{60} \\approx \\mathbf{68,3\\%}$-a.</p>

                <p><strong>b)</strong> A $60$ elemű rendezett adatsor mutatószámai:</p>
                <ul>
                    <li><strong>Minimum (1. adat):</strong> $\\mathbf{55,29}$ (kerekítve $55$)</li>
                    <li><strong>Alsó kvartilis (a 15. és 16. adat átlaga):</strong> $\\frac{59,03 + 59,49}{2} = \\mathbf{59,26}$ (kerekítve $59$)</li>
                    <li><strong>Medián (a 30. és 31. adat átlaga):</strong> $\\frac{61,03 + 61,38}{2} = \\mathbf{61,205}$ (kerekítve $61$)</li>
                    <li><strong>Felső kvartilis (a 45. és 46. adat átlaga):</strong> $\\frac{63,90 + 64,38}{2} = \\mathbf{64,14}$ (kerekítve $64$)</li>
                    <li><strong>Maximum (60. adat):</strong> $\\mathbf{69,59}$ (kerekítve $70$)</li>
                </ul>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 420 110" width="420" height="110" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <g stroke="currentColor" stroke-width="0.6" opacity="0.3">
                            <line x1="35" y1="15" x2="35" y2="75" />
                            <line x1="105" y1="15" x2="105" y2="75" />
                            <line x1="175" y1="15" x2="175" y2="75" />
                            <line x1="245" y1="15" x2="245" y2="75" />
                            <line x1="315" y1="15" x2="315" y2="75" />
                            <line x1="385" y1="15" x2="385" y2="75" />
                        </g>
                        <line x1="20" y1="75" x2="400" y2="75" stroke="currentColor" stroke-width="1.5" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">
                            <text x="35" y="94">50</text>
                            <text x="105" y="94">55</text>
                            <text x="175" y="94">60</text>
                            <text x="245" y="94">65</text>
                            <text x="315" y="94">70</text>
                            <text x="385" y="94">75</text>
                        </g>
                        <g stroke="currentColor" stroke-width="2" fill="none">
                            <line x1="109" y1="45" x2="165" y2="45" />
                            <line x1="109" y1="35" x2="109" y2="55" />
                            <line x1="233" y1="45" x2="309" y2="45" />
                            <line x1="309" y1="35" x2="309" y2="55" />
                            <rect x="165" y="26" width="68" height="38" fill="currentColor" fill-opacity="0.15" />
                            <line x1="192" y1="26" x2="192" y2="64" stroke-width="2.5" />
                        </g>
                    </svg>
                </div>

                <p><strong>c)</strong> Számoljunk a komplementer esemény segítségével (annak valószínűsége, hogy egy tojás nem reped meg: $1 - 0,3 = 0,7$):</p>
                <ul>
                    <li>Annak a valószínűsége, hogy egyik leejtett tojás sem reped meg ($0$ megrepedt tojás):
                        $$P(X = 0) = 0,7^{10} \\approx 0,0282$$
                    </li>
                    <li>Annak a valószínűsége, hogy pontosan $1$ tojás reped meg:
                        $$P(X = 1) = \\binom{10}{1} \\cdot 0,3^{1} \\cdot 0,7^{9} \\approx 0,1211$$
                    </li>
                </ul>
                <p>Így annak a valószínűsége, hogy legalább $2$ tojás megreped:</p>
                <p>$$P(X \\ge 2) = 1 - 0,0282 - 0,1211 = \\mathbf{0,851}$$</p>
            `
        },
        {
            id: "2026-maj-emelt-05",
            year: 2026,
            season: "május",
            part: "II",
            problemNumber: 5,
            title: "2026. május – II. rész, 5. feladat",
            points: 16,

            subtopics: ["leiro_statisztika"],
            image: null,

            statementHtml: `
                <p>Egy számtani sorozat differenciája $6$.</p>
                <ol type="a">
                    <li>Igazolja, hogy ekkor a sorozat bármely három egymást követő tagjának a szórása $2\\sqrt{6}$! <em>(3 pont)</em></li>
                </ol>
                <p>Egy számtani sorozat első tagja $2$, differenciája $-0,2$. Az első $n$ tag összegének abszolútértéke éppen $n$.</p>
                <ol type="a" start="2">
                    <li>Határozza meg $n$ lehetséges értékeit! <em>(6 pont)</em></li>
                </ol>
                <p>Két pozitív szám számtani közepe $5$, a harmonikus közepük pedig $4,8$.</p>
                <ol type="a" start="3">
                    <li>Határozza meg a két szám négyzetes közepét! <em>(7 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Legyen a három egymást követő tag közül a középső $a$. Ekkor a három tag: $a - 6$, $a$ és $a + 6$.</p>
                <p>A három szám átlaga:</p>
                <p>$$\\overline{x} = \\frac{(a - 6) + a + (a + 6)}{3} = a$$</p>
                <p>A három tag szórása:</p>
                <p>$$\\sigma = \\sqrt{\\frac{(a - 6 - a)^{2} + (a - a)^{2} + (a + 6 - a)^{2}}{3}} = \\sqrt{\\frac{(-6)^{2} + 0^{2} + 6^{2}}{3}} = \\sqrt{\\frac{72}{3}} = \\sqrt{24} = \\mathbf{2\\sqrt{6}}$$</p>

                <p><strong>b)</strong> A feltétel alapján $|S_{n}| = n$ ($n \\in \\mathbb{Z}^{+}$), ahol $a_{1} = 2$ és $d = -0,2$:</p>
                <p>$$\\left| \\frac{2 \\cdot 2 + (n - 1) \\cdot (-0,2)}{2} \\cdot n \\right| = n$$</p>
                <p>Mivel $n > 0$, oszthatunk $n$-nel, majd két esetet vizsgálunk:</p>
                <ul>
                    <li><strong>1. eset:</strong> $\\frac{4 - 0,2(n - 1)}{2} = 1 \\implies 4 - 0,2n + 0,2 = 2 \\implies 0,2n = 2,2 \\implies n = 11$.</li>
                    <li><strong>2. eset:</strong> $\\frac{4 - 0,2(n - 1)}{2} = -1 \\implies 4 - 0,2n + 0,2 = -2 \\implies 0,2n = 6,2 \\implies n = 31$.</li>
                </ul>
                <p><strong>Ellenőrzés:</strong> $S_{11} = \\frac{4 + 10 \\cdot (-0,2)}{2} \\cdot 11 = 11$ és $S_{31} = \\frac{4 + 30 \\cdot (-0,2)}{2} \\cdot 31 = -31$, mindkettő abszolútértéke megegyezik $n$-nel. Tehát $\\mathbf{n = 11}$ vagy $\\mathbf{n = 31}$.</p>

                <p><strong>c)</strong> Jelölje a két pozitív számot $a$ és $b$. A számtani és a harmonikus közepükre felírható egyenletrendszer:</p>
                <p>$$\\begin{cases} \\frac{a + b}{2} = 5 \\implies a + b = 10 \\\\ \\frac{2ab}{a + b} = 4,8 \\implies \\frac{2ab}{10} = 4,8 \\implies ab = 24 \\end{cases}$$</p>
                <p>Az első egyenletből $b = 10 - a$, ezt a másodikba helyettesítve: $a(10 - a) = 24 \\implies a^{2} - 10a + 24 = 0$.</p>
                <p>A másodfokú egyenlet gyökei $a_{1} = 4$ (ekkor $b_{1} = 6$) és $a_{2} = 6$ (ekkor $b_{2} = 4$), így a két szám a $4$ és a $6$.</p>
                <p>A két szám négyzetes közepe:</p>
                <p>$$K_{N} = \\sqrt{\\frac{4^{2} + 6^{2}}{2}} = \\sqrt{\\frac{16 + 36}{2}} = \\mathbf{\\sqrt{26}} \\quad (\\approx 5,1)$$</p>
            `
        },
    ],

    valoszinusegszamitas: [
        //Ide jönnek a valószínűségszámítás feladatok:
        {
            id: "2024-maj-emelt-03",
            year: 2024,
            season: "május",
            part: "I",
            problemNumber: 3,
            title: "2024. május – I. rész, 3. feladat",
            points: 12,

            subtopics: ["valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>A kockapóker játékot öt szabályos dobókockával játsszák. A játék célja, hogy a játékosok bizonyos számkombinációkat dobjanak ki a kockákkal.<br>
                Részletek a játékszabályból:</p>
                <ul>
                    <li>A dobójátékos először mind az öt kockával dob.</li>
                    <li>Ha nem elégedett az első dobás eredményével, akkor ezután felvehet tetszőleges számú kockát a lent lévő öt kockából, és azokkal másodszor is dobhat.</li>
                    <li>A <em>Sor</em> számkombináció esetén az öt kockán öt különböző, egymást követő szám szerepel.</li>
                    <li>A <em>Royal</em> számkombináció esetén mind az öt kockán ugyanaz a szám szerepel.</li>
                    <li>A <em>Full House</em> számkombináció esetén az öt kocka közül három kockán ugyanaz a szám szerepel, a maradék két kockán pedig szintén azonos, de az előzőtől eltérő szám szerepel (pl. $1\\text{–}1\\text{–}1\\text{–}4\\text{–}4$).</li>
                </ul>
                <ol type="a">
                    <li>Számítsa ki annak a valószínűségét, hogy egy játékos első dobása <em>Sor</em> lesz! <em>(5 pont)</em></li>
                </ol>
                <p>Egy játékos az első dobásával a $3\\text{–}3\\text{–}3\\text{–}4\\text{–}5$ számokat dobta. A $3$-asokat lent hagyja, a másik két kockával pedig másodszor is dob.</p>
                <ol type="a" start="2">
                    <li>Számítsa ki annak a valószínűségét, hogy a játékos második dobása után kapott számkombináció <em>Full House</em> vagy <em>Royal</em> lesz! <em>(3 pont)</em></li>
                </ol>
                <p>Egy „cinkelt” (nem szabályos) dobókockával a $6$-os dobás valószínűsége $p$. Ezzel a kockával kétszer dobunk egymás után. Tudjuk, hogy $0,64$ annak a valószínűsége, hogy a két dobásból legalább az egyik $6$-os.</p>
                <ol type="a" start="3">
                    <li>Számítsa ki $p$ értékét! <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Az öt szabályos dobókockát megkülönböztetve az összes lehetséges, egyenlő valószínűségű dobáskimenetel száma $6^{5} = 7776$.</p>
                <p>A <em>Sor</em> kétféle számhalmazból állhat: $\\{1, 2, 3, 4, 5\\}$ vagy $\\{2, 3, 4, 5, 6\\}$. Mindkét esetben az öt különböző szám $5! = 120$-féle sorrendben jelenhet meg a kockákon, így a kedvező kimenetelek száma $2 \\cdot 5! = 2 \\cdot 120 = 240$.</p>
                <p>A keresett valószínűség:</p>
                <p>$$P = \\frac{240}{7776} = \\mathbf{\\frac{5}{162}} \\quad (\\approx \\mathbf{0,031})$$</p>

                <p><strong>b)</strong> A lent hagyott három darab $3$-as mellé a két újra dobott kockával akkor kap a játékos <em>Full House</em>-t vagy <em>Royal</em>-t, ha a két kockával <strong>két egyforma számot</strong> dob (ha két $3$-ast dob, akkor <em>Royal</em> lesz; ha két egyforma, $3$-astól különböző számot dob, akkor <em>Full House</em>).</p>
                <p>A két kockával összesen $6^{2} = 36$-féle kimenetel lehetséges, ebből $6$ esetben lesz a két dobott szám egyforma: $(1;1), (2;2), (3;3), (4;4), (5;5), (6;6)$.</p>
                <p>A keresett valószínűség:</p>
                <p>$$P = \\frac{6}{36} = \\mathbf{\\frac{1}{6}} \\quad (\\approx \\mathbf{0,167})$$</p>

                <p><strong>c)</strong> Egy dobásnál annak a valószínűsége, hogy <strong>nem</strong> $6$-ost dobunk, $1 - p$. A két független dobásnál annak a komplementer eseménynek a valószínűsége, hogy egyik dobás sem $6$-os, $(1 - p)^{2}$:</p>
                <p>$$1 - (1 - p)^{2} = 0,64 \\implies (1 - p)^{2} = 0,36$$</p>
                <p>Mivel $0 \\le p \\le 1$, ezért $1 - p \\ge 0$, így négyzetgyököt vonva:</p>
                <p>$$1 - p = 0,6 \\implies \\mathbf{p = 0,4}$$</p>
            `
        },
        {
            id: "2026-maj-emelt-08",
            year: 2026,
            season: "május",
            part: "II",
            problemNumber: 8,
            title: "2026. május – II. rész, 8. feladat",
            points: 16,

            subtopics: ["valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>Az ábrán látható körgyűrű alakú szerencsekerék egyszeri megforgatásával $1000$, $2000$, $3000$ vagy $4000\\text{ Ft}$-ot lehet nyerni. A szerencsekerék külső átmérőjének hossza $1$ méter, a körgyűrű $20\\text{ cm}$ széles.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 260 260" width="260" height="260" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <!-- Külső kör r=110, belső kör r=66 (arányos az 50 cm és 30 cm-hez) -->
                        <circle cx="130" cy="130" r="110" fill="none" stroke="currentColor" stroke-width="2" />
                        <circle cx="130" cy="130" r="66" fill="none" stroke="currentColor" stroke-width="2" />
                        <!-- Osztóvonalak: 180° (balra), 144° (36°-os cikk), 0° (jobbra), -72° (lent) -->
                        <g stroke="currentColor" stroke-width="1.6">
                            <line x1="20" y1="130" x2="64" y2="130" />
                            <line x1="41.0" y1="65.3" x2="76.6" y2="91.2" />
                            <line x1="196" y1="130" x2="240" y2="130" />
                            <line x1="150.4" y1="192.8" x2="164.0" y2="234.6" />
                        </g>
                        <!-- Feliratok a cikkek közepén (r = 88) -->
                        <g fill="currentColor" font-family="serif" font-size="18" text-anchor="middle" dominant-baseline="central">
                            <text x="157" y="46">1000</text>
                            <text x="46" y="103">2000</text>
                            <text x="78" y="201">3000</text>
                            <text x="201" y="182">4000</text>
                        </g>
                    </svg>
                </div>
                <ol type="a">
                    <li>Mekkora a $2000\\text{ Ft}$-os nyereményt tartalmazó, $36^{\\circ}$-os középponti szögű körgyűrűcikk területe? <em>(3 pont)</em></li>
                </ol>
                <p>Az alábbi táblázat mutatja az egyes nyeremények valószínűségét egy forgatás esetén.</p>
                <div style="overflow-x: auto; margin: 14px 0;">
                    <table style="margin: 0 auto; border-collapse: collapse; text-align: center; font-size: 0.95em;">
                        <tbody>
                            <tr>
                                <th style="border: 1px solid currentColor; padding: 6px 14px; text-align: left;">Nyeremény (Ft)</th>
                                <td style="border: 1px solid currentColor; padding: 6px 14px;">1000</td>
                                <td style="border: 1px solid currentColor; padding: 6px 14px;">2000</td>
                                <td style="border: 1px solid currentColor; padding: 6px 14px;">3000</td>
                                <td style="border: 1px solid currentColor; padding: 6px 14px;">4000</td>
                            </tr>
                            <tr>
                                <th style="border: 1px solid currentColor; padding: 6px 14px; text-align: left;">Valószínűség</th>
                                <td style="border: 1px solid currentColor; padding: 6px 14px;">0,4</td>
                                <td style="border: 1px solid currentColor; padding: 6px 14px;">0,1</td>
                                <td style="border: 1px solid currentColor; padding: 6px 14px;">0,3</td>
                                <td style="border: 1px solid currentColor; padding: 6px 14px;">0,2</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <ol type="a" start="2">
                    <li>Határozza meg a nyeremény várható értékét egy forgatás esetén! <em>(2 pont)</em></li>
                    <li>Mennyi a valószínűsége annak, hogy három forgatással pontosan $6000\\text{ Ft}$-ot nyer a játékos? (Az egyes forgatások kimenetelei függetlenek egymástól.) <em>(6 pont)</em></li>
                </ol>
                <p>Egy forgatáshoz a játékosnak $2500\\text{ Ft}$-ot kell befizetnie. Egy játékot igazságosnak nevezzük, ha a befizetett összeg megegyezik a nyeremény várható értékével.</p>
                <ol type="a" start="4">
                    <li>Hogyan kell módosítani az $1000$ és a $2000\\text{ Ft}$-os nyereményösszegekhez tartozó valószínűségeket úgy, hogy ez a játék igazságos legyen? (A másik két nyereményhez tartozó valószínűség ne változzon.) <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A körgyűrű külső sugara $R = \\frac{100}{2} = 50\\text{ cm}$, belső sugara pedig $r = 50 - 20 = 30\\text{ cm}$.</p>
                <p>A $36^{\\circ}$-os körgyűrűcikk területe a teljes körgyűrű területének $\\frac{36^{\\circ}}{360^{\\circ}} = \\frac{1}{10}$-ed része:</p>
                <p>$$T = (50^{2}\\pi - 30^{2}\\pi) \\cdot \\frac{36^{\\circ}}{360^{\\circ}} = 1600\\pi \\cdot \\frac{1}{10} = \\mathbf{160\\pi\\text{ cm}^{2}} \\quad (\\approx \\mathbf{503\\text{ cm}^{2}})$$</p>

                <p><strong>b)</strong> Egy forgatás esetén a nyeremény várható értéke:</p>
                <p>$$E(X) = 1000 \\cdot 0,4 + 2000 \\cdot 0,1 + 3000 \\cdot 0,3 + 4000 \\cdot 0,2 = 400 + 200 + 900 + 800 = \\mathbf{2300\\text{ Ft}}$$</p>

                <p><strong>c)</strong> Három forgatással pontosan $6000\\text{ Ft}$-ot a forgatások sorrendjétől eltekintve háromféleképpen nyerhetünk:</p>
                <ul>
                    <li><strong>$A$ eset ($2000 + 2000 + 2000$):</strong> ez $1$-féle sorrendben következhet be, valószínűsége $P(A) = 0,1^{3} = 0,001$.</li>
                    <li><strong>$B$ eset ($3000 + 2000 + 1000$):</strong> ez $3! = 6$-féle sorrendben következhet be, valószínűsége $P(B) = 6 \\cdot 0,3 \\cdot 0,1 \\cdot 0,4 = 0,072$.</li>
                    <li><strong>$C$ eset ($4000 + 1000 + 1000$):</strong> ez $3$-féle sorrendben következhet be, valószínűsége $P(C) = 3 \\cdot 0,2 \\cdot 0,4 \\cdot 0,4 = 0,096$.</li>
                </ul>
                <p>A keresett valószínűség ezen egymást kizáró események valószínűségének összege:</p>
                <p>$$P = 0,001 + 0,072 + 0,096 = \\mathbf{0,169}$$</p>

                <p><strong>d)</strong> Jelölje az $1000\\text{ Ft}$-os nyeremény új valószínűségét $p$. Mivel az összes valószínűség összege $1$, és a másik két nyeremény valószínűsége nem változik ($0,3 + 0,2 = 0,5$), a $2000\\text{ Ft}$-os nyeremény új valószínűsége $0,5 - p$ lesz.</p>
                <p>Az igazságos játék feltétele alapján a várható érték $2500\\text{ Ft}$:</p>
                <p>$$1000 \\cdot p + 2000 \\cdot (0,5 - p) + 3000 \\cdot 0,3 + 4000 \\cdot 0,2 = 2500$$</p>
                <p>$$1000p + 1000 - 2000p + 900 + 800 = 2500 \\implies 2700 - 1000p = 2500 \\implies p = 0,2$$</p>
                <p>Tehát az $1000\\text{ Ft}$-os nyeremény valószínűségét $\\mathbf{0,2}$-re, a $2000\\text{ Ft}$-os nyeremény valószínűségét pedig $0,5 - 0,2 = \\mathbf{0,3}$-ra kell módosítani.</p>
            `
        },
        {
            id: "2025-okt-emelt-02",
            year: 2025,
            season: "október",
            part: "I",
            problemNumber: 2,
            title: "2025. október – I. rész, 2. feladat",
            points: 14,

            subtopics: ["valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>Egy iskolai bálra kétféleképpen lehetett jegyet venni. Aki elővételben vette meg a jegyét, az $2500\\text{ Ft}$-ot fizetett érte, aki pedig a helyszínen vásárolta meg, annak $3000\\text{ Ft}$-ba került egy jegy. Összesen $917$ jegyet adtak el, amiből $2\\,380\\,000\\text{ Ft}$ bevételhez jutottak a szervezők.</p>
                <ol type="a">
                    <li>Hányan vettek jegyet a helyszínen, és hányan elővételben? <em>(6 pont)</em></li>
                </ol>
                <p>A bálon a résztvevők egy nyereményjátékban próbálhatják ki a szerencséjüket. Egy medencében $40$ játékhajó úszkál, amelyek közül $5$ nyerő. Petra $2$ hajót húz ki a medencéből visszatevés nélkül. (Hogy egy hajó nyerő vagy sem, az csak a kihúzás után derül ki.)</p>
                <ol type="a" start="2">
                    <li>Számítsa ki annak a valószínűségét, hogy a $2$ hajó közül pontosan az egyik nyerő! <em>(3 pont)</em></li>
                </ol>
                <p>A bálon megrendezett vetélkedő döntőjébe Andrea, Bálint és Csilla jutott.</p>
                <ol type="a" start="3">
                    <li>A döntő végén hányféle sorrendben végezhet a három versenyző, ha kettes vagy hármas holtverseny is lehetséges? <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Jelölje $x$ az elővételben, $y$ pedig a helyszínen vásárolt jegyek számát. A szöveg alapján felírható az alábbi egyenletrendszer:</p>
                <p>$$\\begin{cases} x + y = 917 \\\\ 2500x + 3000y = 2\\,380\\,000 \\end{cases}$$</p>
                <p>Az első egyenletből $x = 917 - y$, ezt a másodikba helyettesítve:</p>
                <p>$$2500(917 - y) + 3000y = 2\\,380\\,000 \\implies 2\\,292\\,500 + 500y = 2\\,380\\,000 \\implies 500y = 87\\,500 \\implies y = 175$$</p>
                <p>Innen $x = 917 - 175 = 742$.</p>
                <p><strong>Ellenőrzés:</strong> $742 + 175 = 917$ jegy és $742 \\cdot 2500 + 175 \\cdot 3000 = 1\\,855\\,000 + 525\\,000 = 2\\,380\\,000\\text{ Ft}$.</p>
                <p>Tehát $\\mathbf{175}$-en vettek jegyet a helyszínen, és $\\mathbf{742}$-en elővételben.</p>

                <p><strong>b)</strong> A $40$ hajó közül $5$ nyerő és $35$ nem nyerő. A $40$ hajó közül $2$-t $\\binom{40}{2} = 780$-féleképpen választhatunk ki.</p>
                <p>Egy nyerő és egy nem nyerő hajót $\\binom{5}{1} \\cdot \\binom{35}{1} = 5 \\cdot 35 = 175$-féleképpen húzhatunk ki.</p>
                <p>A keresett valószínűség:</p>
                <p>$$P = \\frac{175}{780} = \\frac{35}{156} \\approx \\mathbf{0,224}$$</p>

                <p><strong>c)</strong> Vizsgáljuk meg a lehetséges végkimeneteleket a holtversenyek száma szerint:</p>
                <ul>
                    <li><strong>Nincs holtverseny:</strong> a három versenyző $3! = 6$-féle sorrendben végezhet.</li>
                    <li><strong>Kettes holtverseny az 1–2. helyen:</strong> $3$-féleképpen választhatjuk ki, ki lesz a $3$. helyezett, a másik kettő holtversenyben az $1$. helyen végez ($3$ lehetőség).</li>
                    <li><strong>Kettes holtverseny a 2–3. helyen:</strong> $3$-féleképpen választhatjuk ki, ki lesz az $1$. helyezett, a másik kettő holtversenyben a $2$. helyen végez ($3$ lehetőség).</li>
                    <li><strong>Hármas holtverseny:</strong> mindhárman az $1$. helyen végeznek ($1$ lehetőség).</li>
                </ul>
                <p>Összesen tehát $6 + 3 + 3 + 1 = \\mathbf{13}$-féle sorrendben végezhet a három versenyző.</p>
            `
        },
        {
            id: "2025-okt-emelt-05",
            year: 2025,
            season: "október",
            part: "II",
            problemNumber: 5,
            title: "2025. október – II. rész, 5. feladat",
            points: 16,

            subtopics: ["valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>Egy dobókockával hatszor dobtunk, a dobások értéke $4, 5, 4, 3, 1, 4$.</p>
                <ol type="a">
                    <li>Határozza meg a hat dobás értékének az átlagát és a szórását! <em>(3 pont)</em></li>
                </ol>
                <p>Egy szabályos dobókockával négyszer dobunk, és a négy dobás eredményét egymás mellé írva négyjegyű számokat képezünk.</p>
                <ol type="a" start="2">
                    <li>Az összes így megkapható négyjegyű szám hány százalékában van legalább két egyforma számjegy? <em>(5 pont)</em></li>
                </ol>
                <p>Egy szabályos dobókockával többször dobunk.</p>
                <ol type="a" start="3">
                    <li>Határozza meg azt a legkisebb $n$ egész számot, amelyre igaz, hogy $n$ dobás között biztosan lesz legalább $3$ egyforma értékű! Válaszát itt nem kell indokolnia. <em>(2 pont)</em></li>
                </ol>
                <p>Egy szabályos dobókockával addig dobunk, amíg a dobások közt lesz $2$ egyforma értékű.</p>
                <ol type="a" start="4">
                    <li>Határozza meg a szükséges dobások számának várható értékét! <em>(6 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A hat dobás átlaga:</p>
                <p>$$\\overline{x} = \\frac{4 + 5 + 4 + 3 + 1 + 4}{6} = \\frac{21}{6} = \\mathbf{3,5}$$</p>
                <p>A hat dobás szórása:</p>
                <p>$$\\sigma = \\sqrt{\\frac{(4 - 3,5)^{2} + (5 - 3,5)^{2} + (4 - 3,5)^{2} + (3 - 3,5)^{2} + (1 - 3,5)^{2} + (4 - 3,5)^{2}}{6}} = \\sqrt{\\frac{4 \\cdot 0,5^{2} + 1,5^{2} + 2,5^{2}}{6}} = \\sqrt{\\frac{9,5}{6}} = \\sqrt{\\frac{19}{12}} \\approx \\mathbf{1,26}$$</p>

                <p><strong>b)</strong> Négy dobással összesen $6^{4} = 1296$ különböző négyjegyű szám képezhető.</p>
                <p>Számoljuk meg komplementer módszerrel azokat, amelyekben nincs két egyforma számjegy (mind a négy számjegy különböző): ezek száma $6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$.</p>
                <p>Így $1296 - 360 = 936$ olyan szám van, amelyben szerepel legalább két egyforma számjegy. Ez az összes szám $\\frac{936}{1296} \\approx \\mathbf{72,2\\%}$-a.</p>

                <p><strong>c)</strong> A skatulyaelv alapján: $6$ dobás esetén minden szám pontosan egyszer fordulhat elő, $12$ dobás esetén minden szám legfeljebb kétszer, így a legkisebb megfelelő dobásszám: $n = 6 \\cdot 2 + 1 = \\mathbf{13}$.</p>

                <p><strong>d)</strong> Jelölje $X$ a szükséges dobások számát. Legalább $2$, és a skatulyaelv miatt legfeljebb $7$ dobásra van szükség ($X \\in \\{2; 3; 4; 5; 6; 7\\}$). Az egyes értékek valószínűségei:</p>
                <ul>
                    <li>$P(X = 2) = 1 \\cdot \\frac{1}{6} = \\frac{1}{6} = \\frac{54}{324}$</li>
                    <li>$P(X = 3) = 1 \\cdot \\frac{5}{6} \\cdot \\frac{2}{6} = \\frac{10}{36} = \\frac{90}{324}$</li>
                    <li>$P(X = 4) = 1 \\cdot \\frac{5}{6} \\cdot \\frac{4}{6} \\cdot \\frac{3}{6} = \\frac{60}{216} = \\frac{90}{324}$</li>
                    <li>$P(X = 5) = 1 \\cdot \\frac{5}{6} \\cdot \\frac{4}{6} \\cdot \\frac{3}{6} \\cdot \\frac{4}{6} = \\frac{240}{1296} = \\frac{60}{324}$</li>
                    <li>$P(X = 6) = 1 \\cdot \\frac{5}{6} \\cdot \\frac{4}{6} \\cdot \\frac{3}{6} \\cdot \\frac{2}{6} \\cdot \\frac{5}{6} = \\frac{600}{7776} = \\frac{25}{324}$</li>
                    <li>$P(X = 7) = 1 \\cdot \\frac{5}{6} \\cdot \\frac{4}{6} \\cdot \\frac{3}{6} \\cdot \\frac{2}{6} \\cdot \\frac{1}{6} \\cdot 1 = \\frac{120}{7776} = \\frac{5}{324}$</li>
                </ul>
                <p>A szükséges dobások számának várható értéke:</p>
                <p>$$E(X) = 2 \\cdot \\frac{54}{324} + 3 \\cdot \\frac{90}{324} + 4 \\cdot \\frac{90}{324} + 5 \\cdot \\frac{60}{324} + 6 \\cdot \\frac{25}{324} + 7 \\cdot \\frac{5}{324} = \\frac{108 + 270 + 360 + 300 + 150 + 35}{324} = \\mathbf{\\frac{1223}{324}} \\quad (\\approx \\mathbf{3,775})$$</p>
            `
        },
        {
            id: "2024-okt-emelt-05",
            year: 2024,
            season: "október",
            part: "II",
            problemNumber: 5,
            title: "2024. október – II. rész, 5. feladat",
            points: 16,

            subtopics: ["valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>Egy szabályos dobókockával hatszor dobtunk. A dobott számok monoton növekvő sorrendben: $1, 2, 2, 3, 3, 3$.</p>
                <ol type="a">
                    <li>Határozza meg a dobott számok átlagát és szórását! <em>(3 pont)</em></li>
                    <li>Hány olyan különböző dobássorozat van, amely egy darab $1$-esből, két darab $2$-esből és három darab $3$-asból áll? <em>(3 pont)</em></li>
                </ol>
                <p>Egy szabályos dobókockával kétszer dobunk.</p>
                <ol type="a" start="3">
                    <li>Határozza meg annak a valószínűségét, hogy a két dobott szám szorzata $2$-vel osztható lesz, de $4$-gyel nem! <em>(5 pont)</em></li>
                </ol>
                <p>Egy kék és egy zöld dobókockával dobunk, a dobás kimenetele egy számpár. Jelölje $(k; z)$ a dobásnak azt a kimenetelét, amikor a kék kockával dobott szám $k$, a zöld kockával dobott szám pedig $z$. Legyen a $H$ alaphalmaz a dobás kimeneteleként megkapható összes lehetséges $(k; z)$ számpár halmaza. Az $A$, $B$ és $C$ részhalmazokat a következőképpen definiáljuk:</p>
                <ul>
                    <li>$A = \\{(k; z) \\mid \\text{a } k + z \\text{ összeg prím}\\}$</li>
                    <li>$B = \\{(k; z) \\mid \\text{a } k \\cdot z \\text{ szorzat prím}\\}$</li>
                    <li>$C = \\{(k; z) \\mid k = z\\}$</li>
                </ul>
                <ol type="a" start="4">
                    <li>Satírozással jelölje a Venn-diagramon a $H$-nak azt a részhalmazát, amelyik üres halmaz! A Venn-diagram minden egyes további tartományába írjon egy-egy megfelelő számpárt! Válaszát itt nem kell indokolnia. <em>(5 pont)</em>
                        <div style="text-align: center; margin: 16px 0;">
                            <svg viewBox="0 0 360 280" width="360" height="280" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <rect x="10" y="10" width="340" height="260" fill="none" stroke="currentColor" stroke-width="2" />
                                <g fill="none" stroke="currentColor" stroke-width="1.8">
                                    <circle cx="135" cy="110" r="75" />
                                    <circle cx="225" cy="110" r="75" />
                                    <circle cx="180" cy="180" r="75" />
                                </g>
                                <g fill="currentColor" font-family="serif" font-style="italic" font-size="18">
                                    <text x="52" y="65">A</text>
                                    <text x="296" y="65">B</text>
                                    <text x="174" y="268">C</text>
                                    <text x="325" y="255">H</text>
                                </g>
                            </svg>
                        </div>
                    </li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A hat dobás átlaga:</p>
                <p>$$\\overline{x} = \\frac{1 + 2 + 2 + 3 + 3 + 3}{6} = \\frac{14}{6} = \\mathbf{\\frac{7}{3}} \\quad (\\approx \\mathbf{2,33})$$</p>
                <p>A szórás:</p>
                <p>$$\\sigma = \\sqrt{\\frac{\\left(1 - \\frac{7}{3}\\right)^{2} + 2 \\cdot \\left(2 - \\frac{7}{3}\\right)^{2} + 3 \\cdot \\left(3 - \\frac{7}{3}\\right)^{2}}{6}} = \\sqrt{\\frac{\\frac{16}{9} + \\frac{2}{9} + \\frac{12}{9}}{6}} = \\sqrt{\\frac{30}{54}} = \\mathbf{\\frac{\\sqrt{5}}{3}} \\quad (\\approx \\mathbf{0,745})$$</p>

                <p><strong>b)</strong> Ismétléses permutációval a különböző dobássorozatok száma:</p>
                <p>$$\\frac{6!}{1! \\cdot 2! \\cdot 3!} = \\frac{720}{1 \\cdot 2 \\cdot 6} = \\mathbf{60}$$</p>

                <p><strong>c)</strong> Két kockával dobva $6 \\cdot 6 = 36$ egyenlő valószínűségű kimenetel van. Két egész szám szorzata pontosan akkor osztható $2$-vel, de $4$-gyel nem, ha az egyik tényező páratlan ($1, 3$ vagy $5$ — $3$ lehetőség), a másik tényező pedig páros, de $4$-gyel nem osztható ($2$ vagy $6$ — $2$ lehetőség).</p>
                <p>Mivel a sorrend számít (elsőre páratlan és másodikra $2$ vagy $6$, illetve fordítva), a kedvező esetek száma: $2 \\cdot (3 \\cdot 2) = 12$.</p>
                <p>A keresett valószínűség:</p>
                <p>$$P = \\frac{12}{36} = \\mathbf{\\frac{1}{3}} \\quad (\\approx \\mathbf{0,333})$$</p>

                <p><strong>d)</strong> Ha $(k; z) \\in B \\cap C$, akkor $k = z$ és $k \\cdot z = k^{2}$ prím, ami lehetetlen, mert egy négyzetszám nem lehet prímszám. Így a $B \\cap C$ halmaz (mindkét része: $(B \\cap C) \\setminus A$ és $A \\cap B \\cap C$) üres halmaz.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 360 280" width="360" height="280" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <defs>
                            <clipPath id="clip-B-2024-05">
                                <circle cx="225" cy="110" r="75" />
                            </clipPath>
                        </defs>
                        <rect x="10" y="10" width="340" height="260" fill="none" stroke="currentColor" stroke-width="2" />
                        <!-- B \cap C satírozása (üres halmaz) -->
                        <g clip-path="url(#clip-B-2024-05)">
                            <circle cx="180" cy="180" r="75" fill="currentColor" fill-opacity="0.25" />
                        </g>
                        <g fill="none" stroke="currentColor" stroke-width="1.8">
                            <circle cx="135" cy="110" r="75" />
                            <circle cx="225" cy="110" r="75" />
                            <circle cx="180" cy="180" r="75" />
                        </g>
                        <g fill="currentColor" font-family="serif" font-style="italic" font-size="18">
                            <text x="52" y="65">A</text>
                            <text x="296" y="65">B</text>
                            <text x="174" y="268">C</text>
                            <text x="325" y="255">H</text>
                        </g>
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">
                            <!-- Csak A: pl. (2; 3) -->
                            <text x="105" y="98">(2; 3)</text>
                            <!-- A \cap B: pl. (1; 2) -->
                            <text x="180" y="95">(1; 2)</text>
                            <!-- Csak B: pl. (1; 3) -->
                            <text x="255" y="98">(1; 3)</text>
                            <!-- A \cap C: (1; 1) -->
                            <text x="135" y="156">(1; 1)</text>
                            <!-- Csak C: pl. (2; 2) -->
                            <text x="180" y="220">(2; 2)</text>
                            <!-- Külső H: pl. (2; 4) -->
                            <text x="55" y="238">(2; 4)</text>
                        </g>
                    </svg>
                </div>
            `
        },
        {
            id: "2024-okt-emelt-07",
            year: 2024,
            season: "október",
            part: "II",
            problemNumber: 7,
            title: "2024. október – II. rész, 7. feladat",
            points: 16,

            subtopics: ["valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>Alízék osztálytermében az egyik fal mellett három sorban $12\\text{–}12$, összesen $36$ szekrény található a diákok számára, $1$-től $36$-ig megszámozva. Az osztályba $33$-an járnak. Tanév elején minden diák – sorsolás útján – egy-egy szekrényt kap. Három szekrény így a sorsolás után üresen marad.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 432 114" width="432" height="114" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <g fill="none" stroke="currentColor" stroke-width="1.5">
                            <rect x="6" y="6" width="420" height="102" />
                            <line x1="6" y1="40" x2="426" y2="40" />
                            <line x1="6" y1="74" x2="426" y2="74" />
                            <line x1="41" y1="6" x2="41" y2="108" />
                            <line x1="76" y1="6" x2="76" y2="108" />
                            <line x1="111" y1="6" x2="111" y2="108" />
                            <line x1="146" y1="6" x2="146" y2="108" />
                            <line x1="181" y1="6" x2="181" y2="108" />
                            <line x1="216" y1="6" x2="216" y2="108" />
                            <line x1="251" y1="6" x2="251" y2="108" />
                            <line x1="286" y1="6" x2="286" y2="108" />
                            <line x1="321" y1="6" x2="321" y2="108" />
                            <line x1="356" y1="6" x2="356" y2="108" />
                            <line x1="391" y1="6" x2="391" y2="108" />
                        </g>
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle" dominant-baseline="central">
                            <text x="23.5" y="23">1</text><text x="58.5" y="23">2</text><text x="93.5" y="23">3</text><text x="128.5" y="23">4</text><text x="163.5" y="23">5</text><text x="198.5" y="23">6</text><text x="233.5" y="23">7</text><text x="268.5" y="23">8</text><text x="303.5" y="23">9</text><text x="338.5" y="23">10</text><text x="373.5" y="23">11</text><text x="408.5" y="23">12</text>
                            <text x="23.5" y="57">13</text><text x="58.5" y="57">14</text><text x="93.5" y="57">15</text><text x="128.5" y="57">16</text><text x="163.5" y="57">17</text><text x="198.5" y="57">18</text><text x="233.5" y="57">19</text><text x="268.5" y="57">20</text><text x="303.5" y="57">21</text><text x="338.5" y="57">22</text><text x="373.5" y="57">23</text><text x="408.5" y="57">24</text>
                            <text x="23.5" y="91">25</text><text x="58.5" y="91">26</text><text x="93.5" y="91">27</text><text x="128.5" y="91">28</text><text x="163.5" y="91">29</text><text x="198.5" y="91">30</text><text x="233.5" y="91">31</text><text x="268.5" y="91">32</text><text x="303.5" y="91">33</text><text x="338.5" y="91">34</text><text x="373.5" y="91">35</text><text x="408.5" y="91">36</text>
                        </g>
                    </svg>
                </div>
                <ol type="a">
                    <li>Legyen az $A$ esemény az, hogy a három üresen maradó szekrény egy sorban található, a $B$ esemény pedig az, hogy a három üresen maradó szekrény három különböző sorban található. Melyik eseménynek nagyobb a valószínűsége? <em>(6 pont)</em></li>
                </ol>
                <p>A szekrények téglatest alakúak. Egy-egy szekrény belseje $20\\text{ cm}$ széles, $35\\text{ cm}$ magas és $30\\text{ cm}$ mély.</p>
                <ol type="a" start="2">
                    <li>Határozza meg a leghosszabb egyenes pálca hosszát, ami elhelyezhető a szekrényben! (A pálca vastagságától eltekinthetünk.) <em>(3 pont)</em></li>
                </ol>
                <p>Alíz, Boglárka, Csenge és Dorka szekrénykulcsai összekeveredtek, és a négy lány véletlenszerűen osztja el egymás közt a négy kulcsot.</p>
                <ol type="a" start="3">
                    <li>Határozza meg annak a valószínűségét, hogy legalább két lány a saját kulcsát kapja vissza! <em>(7 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A $36$ szekrény közül a $3$ üresen maradó szekrény $\\binom{36}{3} = 7140$-féleképpen választható ki.</p>
                <ul>
                    <li><strong>$A$ esemény:</strong> először kiválasztjuk, melyik sorban legyen a három üres szekrény ($3$ lehetőség), majd abból a $12$ szekrényből kiválasztunk hármat ($\\binom{12}{3} = 220$ lehetőség):
                        $$P(A) = \\frac{3 \\cdot \\binom{12}{3}}{\\binom{36}{3}} = \\frac{3 \\cdot 220}{7140} = \\frac{660}{7140} = \\frac{11}{119} \\approx 0,0924$$
                    </li>
                    <li><strong>$B$ esemény:</strong> mindhárom sorból $1\\text{–}1$ szekrényt választunk ki ($12 \\cdot 12 \\cdot 12 = 1728$ lehetőség):
                        $$P(B) = \\frac{12^{3}}{\\binom{36}{3}} = \\frac{1728}{7140} = \\frac{144}{595} \\approx 0,2420$$
                    </li>
                </ul>
                <p>Tehát a <strong>$B$ esemény</strong> valószínűsége nagyobb.</p>

                <p><strong>b)</strong> A téglatest belsejében elhelyezhető leghosszabb egyenes pálca hossza a téglatest testátlójának hosszával egyenlő:</p>
                <p>$$d = \\sqrt{20^{2} + 35^{2} + 30^{2}} = \\sqrt{400 + 1225 + 900} = \\sqrt{2525} = 5\\sqrt{101} \\approx \\mathbf{50,25\\text{ cm}}$$</p>

                <p><strong>c)</strong> A négy kulcsot összesen $4! = 24$-féleképpen oszthatják el egymás között.</p>
                <p>Vizsgáljuk meg a kedvező eseteket (amikor legalább $2$ lány a saját kulcsát kapja):</p>
                <ul>
                    <li><strong>Pontosan $4$ lány kapja a sajátját:</strong> ez $1$ lehetőség (mindenki a saját kulcsát kapja).</li>
                    <li><strong>Pontosan $3$ lány kapja a sajátját:</strong> ilyen eset nincs ($0$ lehetőség), mert ha hárman a sajátjukat kapják, a negyedik lánynak is a saját kulcsa marad.</li>
                    <li><strong>Pontosan $2$ lány kapja a sajátját:</strong> $\\binom{4}{2} = 6$-féleképpen választható ki az a két lány, aki a saját kulcsát kapja, a másik két lány pedig felcserélve kapja meg a kulcsokat ($1$ lehetőség). Ez $6 \\cdot 1 = 6$ lehetőség.</li>
                </ul>
                <p>A kedvező esetek száma összesen $1 + 0 + 6 = 7$, így a keresett valószínűség:</p>
                <p>$$P = \\mathbf{\\frac{7}{24}} \\quad (\\approx \\mathbf{0,292})$$</p>
            `
        },
    ],
    
};