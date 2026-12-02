const TOPIC_PROBLEMS = {

analizis_elemei: [
//Ide jönnek az analízis elemei feladatok:
{
            id: "2025-maj-kozep-18",
            year: 2025,
            season: "május",
            part: "II/B",
            problemNumber: 18,
            title: "2025. május – II/B rész, 18. feladat",
            points: 17,

            subtopics: ["analizis_elemei"],
            image: null,

            statementHtml: `
                <p>A tengerszint felett $h$ kilométer magasságban mérhető $p(h)$ légnyomás jól közelíthető a következő képlettel: $p(h) = p(0) \\cdot 10^{-0,054 \\cdot h}$. A képletben $p(0)$ jelöli a tengerszinten mérhető légnyomást, ami $101\\,325\\text{ Pa}$. (A $\\text{Pa}$ – azaz pascal – a légnyomás mértékegysége.)</p>
                <ol type="a">
                    <li>A Föld legmagasabb hegycsúcsa, a Mount Everest $8848$ méter magas. Számítsa ki a megadott képlettel, hogy mekkora a Mount Everest csúcsán mérhető légnyomás! <em>(3 pont)</em></li>
                    <li>A képlet alapján hány méter magasságban lesz a légnyomás $60\\,000\\text{ Pa}$? Válaszát $100$ méterre kerekítve adja meg! <em>(5 pont)</em></li>
                </ol>
                <p>A Mount Everest meghódítását évtizedek óta kiemelt figyelemmel kíséri a közvélemény. Az alábbi táblázat azoknak a hegymászóknak a számát mutatja (születési hely alapján), akik 2024. szeptemberig legalább kétszer sikeresen feljutottak a csúcsra.</p>
                <table style="margin: 12px auto; border-collapse: collapse; text-align: center;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid currentColor; padding: 6px 16px;">Kontinens</th>
                            <th style="border: 1px solid currentColor; padding: 6px 16px;">Hegymászók száma</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 16px; text-align: left;">Ázsia</td><td style="border: 1px solid currentColor; padding: 5px 16px;">125</td></tr>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 16px; text-align: left;">Amerika</td><td style="border: 1px solid currentColor; padding: 5px 16px;">70</td></tr>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 16px; text-align: left;">Európa</td><td style="border: 1px solid currentColor; padding: 5px 16px;">50</td></tr>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 16px; text-align: left;">Többi kontinens</td><td style="border: 1px solid currentColor; padding: 5px 16px;">23</td></tr>
                    </tbody>
                </table>
                <ol type="a" start="3">
                    <li>Ábrázolja kördiagramon a táblázatban szereplő hegymászók számának kontinensek szerinti megoszlását! <em>(5 pont)</em></li>
                </ol>
                <p>Egy ötfős hegymászócsapat indul a csúcs felé. A csapat tagjai között van Ágnes és László.</p>
                <ol type="a" start="4">
                    <li>Hányféle sorrendben haladhatnak öten egymás után, ha Ágnes és László (valamilyen sorrendben) közvetlenül egymás után haladnak? <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A magasság kilométerben $h = 8,848\\text{ km}$. Behelyettesítve a képletbe:</p>
                <p>$$p(8,848) = 101\\,325 \\cdot 10^{-0,054 \\cdot 8,848} \\approx \\mathbf{33\\,723\\text{ Pa}}$$</p>

                <p><strong>b)</strong> Megoldjuk a $60\\,000 = 101\\,325 \\cdot 10^{-0,054h}$ egyenletet:</p>
                <p>$$10^{-0,054h} = \\frac{60\\,000}{101\\,325} \\approx 0,59215$$</p>
                <p>Mindkét oldal tízes alapú logaritmusát véve:</p>
                <p>$$-0,054h = \\lg 0,59215 \\approx -0,22757 \\Rightarrow h \\approx 4,214\\text{ km} = 4214\\text{ m}$$</p>
                <p>$100$ méterre kerekítve tehát kb. $\\mathbf{4200\\text{ méter}}$ magasságban lesz a légnyomás $60\\,000\\text{ Pa}$.</p>

                <p><strong>c)</strong> A táblázatban összesen $125 + 70 + 50 + 23 = 268$ hegymászó szerepel. Az egyes kontinensekhez tartozó körcikkek középponti szögei:</p>
                <ul>
                    <li>Ázsia: $\\frac{125}{268} \\cdot 360^\\circ \\approx 168^\\circ$</li>
                    <li>Amerika: $\\frac{70}{268} \\cdot 360^\\circ \\approx 94^\\circ$</li>
                    <li>Európa: $\\frac{50}{268} \\cdot 360^\\circ \\approx 67^\\circ$</li>
                    <li>Többi kontinens: $\\frac{23}{268} \\cdot 360^\\circ \\approx 31^\\circ$</li>
                </ul>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 340 220" width="320" height="207" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <circle cx="110" cy="110" r="85" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                        <path d="M 110 110 L 195 110 A 85 85 0 0 0 26.9 92.3 Z" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="1.4" />
                        <path d="M 110 110 L 26.9 92.3 A 85 85 0 0 0 98.2 194.2 Z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.4" />
                        <path d="M 110 110 L 98.2 194.2 A 85 85 0 0 0 182.9 153.8 Z" fill="currentColor" fill-opacity="0.50" stroke="currentColor" stroke-width="1.4" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="12">
                            <text x="115" y="65" text-anchor="middle" font-weight="bold">Ázsia (168°)</text>
                            <text x="65" y="135" text-anchor="middle">Amerika (94°)</text>
                            <text x="135" y="168" text-anchor="middle">Európa (67°)</text>
                            <text x="210" y="138" text-anchor="start">Többi (31°)</text>
                        </g>
                    </svg>
                </div>

                <p><strong>d)</strong> Ágnest és Lászlót egyetlen egységnek tekintve a $4$ egység $4! = 24$-féle sorrendben követheti egymást. Mivel Ágnes és László egymáshoz képest $2$-féle sorrendben haladhat (Ágnes–László vagy László–Ágnes), a lehetőségek száma:</p>
                <p>$$2 \\cdot 4! = 2 \\cdot 24 = \\mathbf{48}$$</p>
            `
        },
],

egyvaltozos_valos_fuggvenyek_es_transzformaciok: [
//Ide jönnek az egyváltozós valós függvények és transzformációk feladatok:
{
            id: "2025-maj-kozep-15",
            year: 2025,
            season: "május",
            part: "II/A",
            problemNumber: 15,
            title: "2025. május – II/A rész, 15. feladat",
            points: 12,

            subtopics: ["egyvaltozos_valos_fuggvenyek_es_transzformaciok"],
            image: null,

            statementHtml: `
                <p>Adott három, a valós számok halmazán értelmezett függvény:</p>
                <p>$f: x \\mapsto 2x - 3$<br>
                $g: x \\mapsto -x^2$<br>
                $h: x \\mapsto 2^x + 1$</p>
                <ol type="a">
                    <li>Határozza meg mindhárom függvény esetén a megadott állítások logikai értékét! Írja az alábbi táblázat celláiba az IGAZ, illetve a HAMIS szavak közül a megfelelőt! <em>(5 pont)</em>
                        <table style="margin: 12px auto; border-collapse: collapse; text-align: center;">
                            <thead>
                                <tr>
                                    <th style="border: 1px solid currentColor; padding: 6px 12px;"></th>
                                    <th style="border: 1px solid currentColor; padding: 6px 18px;">$f$</th>
                                    <th style="border: 1px solid currentColor; padding: 6px 18px;">$g$</th>
                                    <th style="border: 1px solid currentColor; padding: 6px 18px;">$h$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">A függvénynek van zérushelye.</td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                </tr>
                                <tr>
                                    <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">A függvénynek van maximuma.</td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                </tr>
                                <tr>
                                    <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">Szigorúan monoton növekvő függvény.</td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                    <td style="border: 1px solid currentColor; padding: 6px 18px;"></td>
                                </tr>
                            </tbody>
                        </table>
                    </li>
                    <li>Adja meg a $h$ függvény értelmezési tartományának azt az elemét, amelyhez a függvény $1,25$-öt rendel! <em>(3 pont)</em></li>
                </ol>
                <p>Adott a valós számok halmazán értelmezett $j: x \\mapsto (x - 1)^2 - 2$ függvény.</p>
                <ol type="a" start="3">
                    <li>Ábrázolja a $j$ függvényt a $[-1; 4]$ intervallumon! <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A függvények tulajdonságai alapján a kitöltött táblázat:</p>
                <table style="margin: 12px auto; border-collapse: collapse; text-align: center;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid currentColor; padding: 6px 12px;"></th>
                            <th style="border: 1px solid currentColor; padding: 6px 16px;">$f$</th>
                            <th style="border: 1px solid currentColor; padding: 6px 16px;">$g$</th>
                            <th style="border: 1px solid currentColor; padding: 6px 16px;">$h$</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">A függvénynek van zérushelye.</td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>IGAZ</strong> ($x=1,5$)</td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>IGAZ</strong> ($x=0$)</td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>HAMIS</strong> ($2^x+1 > 1$)</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">A függvénynek van maximuma.</td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>HAMIS</strong></td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>IGAZ</strong> ($x=0$-ban $0$)</td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>HAMIS</strong></td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid currentColor; padding: 6px 12px; text-align: left;">Szigorúan monoton növekvő függvény.</td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>IGAZ</strong></td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>HAMIS</strong></td>
                            <td style="border: 1px solid currentColor; padding: 6px 16px;"><strong>IGAZ</strong></td>
                        </tr>
                    </tbody>
                </table>

                <p><strong>b)</strong> Megoldjuk a $2^x + 1 = 1,25$ egyenletet:</p>
                <p>$$2^x = 0,25 = \\frac{1}{4} = 2^{-2} \\Rightarrow \\mathbf{x = -2}$$</p>

                <p><strong>c)</strong> A $j(x) = (x - 1)^2 - 2$ másodfokú függvény grafikonja egy felfelé nyíló normálparabola, amelynek tengelypontja (minimuma) az $(1; -2)$ pontban van. A $[-1; 4]$ intervallum végpontjaiban felvett értékek: $j(-1) = (-2)^2 - 2 = 2$ és $j(4) = 3^2 - 2 = 7$.</p>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 280 340" width="260" height="315" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <g stroke="currentColor" stroke-width="0.6" stroke-opacity="0.25">
                            <line x1="40" y1="30" x2="40" y2="310" />
                            <line x1="70" y1="30" x2="70" y2="310" />
                            <line x1="130" y1="30" x2="130" y2="310" />
                            <line x1="160" y1="30" x2="160" y2="310" />
                            <line x1="190" y1="30" x2="190" y2="310" />
                            <line x1="220" y1="30" x2="220" y2="310" />
                            <line x1="250" y1="30" x2="250" y2="310" />
                            <line x1="30" y1="40" x2="255" y2="40" />
                            <line x1="30" y1="70" x2="255" y2="70" />
                            <line x1="30" y1="100" x2="255" y2="100" />
                            <line x1="30" y1="130" x2="255" y2="130" />
                            <line x1="30" y1="160" x2="255" y2="160" />
                            <line x1="30" y1="190" x2="255" y2="190" />
                            <line x1="30" y1="220" x2="255" y2="220" />
                            <line x1="30" y1="280" x2="255" y2="280" />
                            <line x1="30" y1="310" x2="255" y2="310" />
                        </g>
                        <line x1="25" y1="250" x2="260" y2="250" stroke="currentColor" stroke-width="1.5" />
                        <line x1="100" y1="320" x2="100" y2="20" stroke="currentColor" stroke-width="1.5" />
                        <path d="M 70 190 Q 130 430 220 40" fill="none" stroke="currentColor" stroke-width="2.2" />
                        <circle cx="70" cy="190" r="3.5" fill="currentColor" />
                        <circle cx="100" cy="280" r="3" fill="currentColor" />
                        <circle cx="130" cy="310" r="3.5" fill="currentColor" />
                        <circle cx="160" cy="280" r="3" fill="currentColor" />
                        <circle cx="190" cy="190" r="3" fill="currentColor" />
                        <circle cx="220" cy="40" r="3.5" fill="currentColor" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="12">
                            <text x="130" y="266" text-anchor="middle">1</text>
                            <text x="90" y="224" text-anchor="end">1</text>
                            <text x="255" y="265" font-style="italic">x</text>
                            <text x="88" y="28" font-style="italic">y</text>
                        </g>
                    </svg>
                </div>
            `
        },
{
            id: "2025-okt-kozep-18",
            year: 2025,
            season: "október",
            part: "II/B",
            problemNumber: 18,
            title: "2025. október – II/B rész, 18. feladat",
            points: 17,

            subtopics: ["egyvaltozos_valos_fuggvenyek_es_transzformaciok", "algebrai_kifejezesek_aranyossag_szazalekszamitas", "vektorok_es_koordinatageometria"],
            image: null,

            statementHtml: `
                <p>Anna a globális napelem-kapacitás alakulásával kapcsolatos projektmunkájában a 2008 és 2023 közötti időszakot tanulmányozta. Az erre az időszakra vonatkozó adatokat beírta egy táblázatkezelő programba, amely az adatokra exponenciális függvénygörbét (úgynevezett trendvonalat) is illesztett, melynek egyenlete: $y = 7,67 \\cdot 1,27^x$.</p>
                <p>Ebben a képletben $x$ a 2007 óta eltelt évek számát, $y$ pedig a gigawattban (GW) megadott globális napelem-kapacitást jelöli. (A globális napelem-kapacitás a Földön üzemben lévő napelemek összteljesítményét jelenti.) Az Anna által talált éves adatokat és az azokra illesztett exponenciális görbét (trendvonalat) mutatja az alábbi ábra.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 600 280" width="580" height="270" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <line x1="65" y1="230" x2="585" y2="230" stroke="currentColor" stroke-width="1.5" />
                        <g stroke="currentColor" stroke-width="0.6" stroke-opacity="0.35">
                            <line x1="65" y1="208" x2="585" y2="208" />
                            <line x1="65" y1="186" x2="585" y2="186" />
                            <line x1="65" y1="163" x2="585" y2="163" />
                            <line x1="65" y1="141" x2="585" y2="141" />
                            <line x1="65" y1="119" x2="585" y2="119" />
                            <line x1="65" y1="97" x2="585" y2="97" />
                            <line x1="65" y1="74" x2="585" y2="74" />
                            <line x1="65" y1="52" x2="585" y2="52" />
                            <line x1="65" y1="30" x2="585" y2="30" />
                        </g>
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="11" text-anchor="end">
                            <text x="58" y="234">0</text>
                            <text x="58" y="212">50</text>
                            <text x="58" y="190">100</text>
                            <text x="58" y="167">150</text>
                            <text x="58" y="145">200</text>
                            <text x="58" y="123">250</text>
                            <text x="58" y="101">300</text>
                            <text x="58" y="78">350</text>
                            <text x="58" y="56">400</text>
                            <text x="58" y="34">450</text>
                        </g>
                        <text x="18" y="130" transform="rotate(-90 18,130)" fill="currentColor" font-family="Arial, sans-serif" font-size="12" text-anchor="middle">Globális napelem-kapacitás (GW)</text>
                        <g fill="currentColor" fill-opacity="0.45">
                            <rect x="75" y="226.9" width="16" height="3.1" />
                            <rect x="107" y="226.4" width="16" height="3.6" />
                            <rect x="139" y="222.4" width="16" height="7.6" />
                            <rect x="171" y="215.8" width="16" height="14.2" />
                            <rect x="203" y="216.7" width="16" height="13.3" />
                            <rect x="235" y="213.1" width="16" height="16.9" />
                            <rect x="267" y="212.2" width="16" height="17.8" />
                            <rect x="299" y="207.3" width="16" height="22.7" />
                            <rect x="331" y="195.8" width="16" height="34.2" />
                            <rect x="363" y="184.2" width="16" height="45.8" />
                            <rect x="395" y="183.3" width="16" height="46.7" />
                            <rect x="427" y="179.8" width="16" height="50.2" />
                            <rect x="459" y="165.1" width="16" height="64.9" />
                            <rect x="491" y="152.7" width="16" height="77.3" />
                            <rect x="523" y="125.1" width="16" height="104.9" />
                            <rect x="555" y="49.1" width="16" height="180.9" />
                        </g>
                        <path d="M 83 225.7 Q 250 220 371 193 T 563 75.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="6 4" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="10.5" text-anchor="middle">
                            <text x="83" y="218">7</text>
                            <text x="115" y="217">8</text>
                            <text x="147" y="213">17</text>
                            <text x="179" y="207">32</text>
                            <text x="211" y="208">30</text>
                            <text x="243" y="204">38</text>
                            <text x="275" y="203">40</text>
                            <text x="307" y="198">51</text>
                            <text x="339" y="186">77</text>
                            <text x="371" y="174">103</text>
                            <text x="403" y="173">105</text>
                            <text x="435" y="155">113</text>
                            <text x="467" y="140">146</text>
                            <text x="499" y="125">174</text>
                            <text x="531" y="96">236</text>
                            <text x="563" y="38">407</text>
                            <text x="83" y="248" transform="rotate(-40 83,248)">2008</text>
                            <text x="115" y="248" transform="rotate(-40 115,248)">2009</text>
                            <text x="147" y="248" transform="rotate(-40 147,248)">2010</text>
                            <text x="179" y="248" transform="rotate(-40 179,248)">2011</text>
                            <text x="211" y="248" transform="rotate(-40 211,248)">2012</text>
                            <text x="243" y="248" transform="rotate(-40 243,248)">2013</text>
                            <text x="275" y="248" transform="rotate(-40 275,248)">2014</text>
                            <text x="307" y="248" transform="rotate(-40 307,248)">2015</text>
                            <text x="339" y="248" transform="rotate(-40 339,248)">2016</text>
                            <text x="371" y="248" transform="rotate(-40 371,248)">2017</text>
                            <text x="403" y="248" transform="rotate(-40 403,248)">2018</text>
                            <text x="435" y="248" transform="rotate(-40 435,248)">2019</text>
                            <text x="467" y="248" transform="rotate(-40 467,248)">2020</text>
                            <text x="499" y="248" transform="rotate(-40 499,248)">2021</text>
                            <text x="531" y="248" transform="rotate(-40 531,248)">2022</text>
                            <text x="563" y="248" transform="rotate(-40 563,248)">2023</text>
                        </g>
                    </svg>
                </div>
                <ol type="a">
                    <li>Számítsa ki, hogy az adatokra illesztett görbe megadott egyenletéből kiszámítható 2020-as érték mennyivel tér el a grafikonon megadott 2020-as adattól! <em>(3 pont)</em></li>
                    <li>A görbe egyenletéből számítva évente hány százalékkal nőtt 2008 és 2023 között a globális napelem-kapacitás? <em>(2 pont)</em></li>
                    <li>A görbe egyenlete alapján melyik évben érné el a globális napelem-kapacitás a $3000$ gigawattot? <em>(4 pont)</em></li>
                </ol>
                <p>2008 és 2016 között a kapacitás növekedése még mérsékeltebb volt. Ebben az időszakban az adatokra a táblázatkezelő program által illesztett közelítő lineáris összefüggés: $y = 7,7x - 5$, ahol $x$ a 2007 óta eltelt évek számát, $y$ pedig a gigawattban (GW) megadott globális napelem-kapacitást jelöli. Az adatokat és az azokra illesztett lineáris trendvonalat mutatja az alábbi ábra.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 560 220" width="540" height="212" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <line x1="65" y1="185" x2="540" y2="185" stroke="currentColor" stroke-width="1.5" />
                        <g stroke="currentColor" stroke-width="0.6" stroke-opacity="0.35">
                            <line x1="65" y1="153" x2="540" y2="153" />
                            <line x1="65" y1="121" x2="540" y2="121" />
                            <line x1="65" y1="89" x2="540" y2="89" />
                            <line x1="65" y1="57" x2="540" y2="57" />
                            <line x1="65" y1="25" x2="540" y2="25" />
                        </g>
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="11" text-anchor="end">
                            <text x="58" y="189">0</text>
                            <text x="58" y="157">20</text>
                            <text x="58" y="125">40</text>
                            <text x="58" y="93">60</text>
                            <text x="58" y="61">80</text>
                            <text x="58" y="29">100</text>
                        </g>
                        <text x="18" y="105" transform="rotate(-90 18,105)" fill="currentColor" font-family="Arial, sans-serif" font-size="11.5" text-anchor="middle">Globális napelem-kapacitás (GW)</text>
                        <g fill="currentColor" fill-opacity="0.45">
                            <rect x="85" y="173.8" width="22" height="11.2" />
                            <rect x="137" y="172.2" width="22" height="12.8" />
                            <rect x="189" y="157.8" width="22" height="27.2" />
                            <rect x="241" y="133.8" width="22" height="51.2" />
                            <rect x="293" y="137.0" width="22" height="48.0" />
                            <rect x="345" y="124.2" width="22" height="60.8" />
                            <rect x="397" y="121.0" width="22" height="64.0" />
                            <rect x="449" y="103.4" width="22" height="81.6" />
                            <rect x="501" y="61.8" width="22" height="123.2" />
                        </g>
                        <line x1="96" y1="180.7" x2="512" y2="82.1" stroke="currentColor" stroke-width="2.4" stroke-dasharray="6 4" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="11" text-anchor="middle">
                            <text x="96" y="167">7</text>
                            <text x="148" y="165">8</text>
                            <text x="200" y="150">17</text>
                            <text x="252" y="126">32</text>
                            <text x="304" y="129">30</text>
                            <text x="356" y="116">38</text>
                            <text x="408" y="113">40</text>
                            <text x="460" y="95">51</text>
                            <text x="512" y="54">77</text>
                            <text x="96" y="203">2008</text>
                            <text x="148" y="203">2009</text>
                            <text x="200" y="203">2010</text>
                            <text x="252" y="203">2011</text>
                            <text x="304" y="203">2012</text>
                            <text x="356" y="203">2013</text>
                            <text x="408" y="203">2014</text>
                            <text x="460" y="203">2015</text>
                            <text x="512" y="203">2016</text>
                        </g>
                    </svg>
                </div>
                <ol type="a" start="4">
                    <li>Hány százalékkal kevesebb a lineáris összefüggés alapján kiszámítható 2016-os érték a grafikonon megadott 2016-os adatnál? <em>(4 pont)</em></li>
                </ol>
                <p>Anna szeretné tudni, hogy az első (2008) és a kilencedik (2016) év adataira illeszthető egyenes egyenlete mennyire hasonlít a program által megadott lineáris összefüggésre.</p>
                <ol type="a" start="5">
                    <li>Írja fel annak az egyenesnek az egyenletét, amely illeszkedik az $(1; 7)$ és $(9; 77)$ pontokra! <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A 2020-as évhez a $2020 - 2007 = 13$, vagyis az $x = 13$ érték tartozik. A modell szerinti érték:</p>
                <p>$$y = 7,67 \\cdot 1,27^{13} \\approx 171,5\\text{ GW}$$</p>
                <p>A grafikonról leolvasható 2020-as adat $146\\text{ GW}$, így az eltérés $171,5 - 146 = \\mathbf{25,5\\text{ GW}}$.</p>

                <p><strong>b)</strong> A képletben szereplő $1,27$-es alap miatt a kapacitás évről évre $1,27$-szeresére nőtt, ami évente $\\mathbf{27\\%}$-os növekedést jelent.</p>

                <p><strong>c)</strong> Megoldandó a $3000 = 7,67 \\cdot 1,27^x$ egyenlet:</p>
                <p>$$1,27^x = \\frac{3000}{7,67} \\approx 391,13 \\Rightarrow x = \\frac{\\lg 391,13}{\\lg 1,27} \\approx 24,97$$</p>
                <p>Tehát $2007 + 25 = \\mathbf{2032}$-ben érné el a kapacitás a $3000\\text{ GW}$-ot.</p>

                <p><strong>d)</strong> A 2016-os évhez $x = 2016 - 2007 = 9$ tartozik, így a lineáris összefüggés alapján:</p>
                <p>$$y = 7,7 \\cdot 9 - 5 = 64,3\\text{ GW}$$</p>
                <p>A grafikonon szereplő adat $77\\text{ GW}$, arányuk $\\frac{64,3}{77} \\approx 0,835$, így a számított érték kb. $100\\% - 83,5\\% = \\mathbf{16,5\\%}$-kal kevesebb.</p>

                <p><strong>e)</strong> A két pontra illeszkedő egyenes meredeksége:</p>
                <p>$$m = \\frac{77 - 7}{9 - 1} = \\frac{70}{8} = 8,75$$</p>
                <p>Az $(1; 7)$ pontot behelyettesítve az $y = mx + b$ egyenletbe: $7 = 8,75 \\cdot 1 + b \\Rightarrow b = -1,75$. Az egyenes egyenlete tehát:</p>
                <p>$$\\mathbf{y = 8,75x - 1,75} \\quad (\\text{vagy } 35x - 4y = 7)$$</p>
            `
        },
{
            id: "2026-maj-kozep-15",
            year: 2026,
            season: "május",
            part: "II/A",
            problemNumber: 15,
            title: "2026. május – II/A rész, 15. feladat",
            points: 12,

            subtopics: ["egyvaltozos_valos_fuggvenyek_es_transzformaciok", "vektorok_es_koordinatageometria"],
            image: null,

            statementHtml: `
                <p>Adott az $f: \\mathbb{R} \\rightarrow \\mathbb{R}$, $f(x) = (x-1)^2 - 4$ függvény.</p>
                <ol type="a">
                    <li>Határozza meg az alábbi állítások logikai értékét (igaz vagy hamis)! Válaszait itt nem kell indokolnia. <em>(2 pont)</em>
                        <p>I. Az $f$ függvény minimumhelye az $1$.<br>
                        II. Az $f$ függvény szigorúan monoton nő.<br>
                        III. Az $f$ függvény egy kölcsönösen egyértelmű megfeleltetés.</p>
                    </li>
                    <li>Határozza meg az $f$ zérushelyeit! <em>(4 pont)</em></li>
                    <li>Válassza ki az alábbi lehetőségek közül az $f$ értékkészletét! <em>(2 pont)</em>
                        <p>A) $[1; \\infty[$ &nbsp;&nbsp;&nbsp; B) $[4; \\infty[$ &nbsp;&nbsp;&nbsp; C) $[-4; \\infty[$ &nbsp;&nbsp;&nbsp; D) $\\mathbb{R}$</p>
                    </li>
                    <li>Határozza meg annak a két pontnak a távolságát, amelyek az $f$ grafikonján helyezkednek el, és első koordinátájuk $x = 0$, illetve $x = 4$. <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A függvény grafikonja egy felfelé nyíló parabola, amelynek tengelypontja $(1; -4)$:</p>
                <ul>
                    <li>I. <strong>igaz</strong></li>
                    <li>II. <strong>hamis</strong> (a $]-\\infty; 1]$ intervallumon szigorúan monoton csökken)</li>
                    <li>III. <strong>hamis</strong> (például $f(0) = f(2) = -3$, tehát van olyan függvényérték, amelyet több helyen is felvesz)</li>
                </ul>

                <p><strong>b)</strong> A zérushelyek meghatározásához megoldjuk az $f(x) = 0$ egyenletet:</p>
                <p>$$(x-1)^2 - 4 = 0 \\Rightarrow (x-1)^2 = 4$$</p>
                <p>Ebből $x - 1 = 2$ vagy $x - 1 = -2$, így a függvény zérushelyei: $\\mathbf{x_1 = 3}$ és $\\mathbf{x_2 = -1}$.</p>

                <p><strong>c)</strong> A függvény legkisebb értéke a minimumhelyén felvett $f(1) = -4$, és minden ennél nagyobb valós értéket felvesz, így a helyes válasz: <strong>C) $[-4; \\infty[$</strong>.</p>

                <p><strong>d)</strong> Kiszámítjuk a két pont második koordinátáját:</p>
                <ul>
                    <li>$f(0) = (0-1)^2 - 4 = -3$, így az első pont $A(0; -3)$.</li>
                    <li>$f(4) = (4-1)^2 - 4 = 5$, így a második pont $B(4; 5)$.</li>
                </ul>
                <p>A két pont távolsága a távolságképlettel:</p>
                <p>$$d(A; B) = \\sqrt{(4 - 0)^2 + (5 - (-3))^2} = \\sqrt{4^2 + 8^2} = \\mathbf{\\sqrt{80}} \\approx \\mathbf{8,94}\\text{ egység.}$$</p>
            `
        },
],

fuggvenytan: [
//Ide jönnek a függvénytan feladatok:
],

sorozatok_es_penzugyi_matematika: [
//Ide jönnek a sorozatok és pénzügyi matematika feladatok:
{
            id: "2026-okt-kozep-17",
            year: 2026,
            season: "október",
            part: "II/B",
            problemNumber: 17,
            title: "2026. október – II/B rész, 17. feladat",
            points: 17,

            subtopics: ["sorozatok_es_penzugyi_matematika"],
            image: null,

            statementHtml: `
                <p>Egy népszerű influenszer követőinek száma 2025. május végén $1,51$ millió volt, ami 2025. november végére $2,05$ millióra emelkedett. Az influenszer egy üzleti terv elkészítéséhez szeretné megbecsülni a követők számának jövőbeli alakulását.</p>
                <p>A lineáris becslési modell szerint a követők száma minden hónapban ugyanannyival emelkedett ebben az időszakban, és az elkövetkező időszakban is ugyanilyen növekedési ütem várható.</p>
                <ol type="a">
                    <li>Határozza meg, hogy a modell szerint melyik év melyik hónapjában éri el a követők száma a $4$ milliót! <em>(5 pont)</em></li>
                </ol>
                <p>Az exponenciális becslési modell szerint a követők száma minden hónapban ugyanannyiszorosára emelkedett ebben az időszakban, és az elkövetkező időszakban is ugyanilyen növekedési ütem várható.</p>
                <ol type="a" start="2">
                    <li>Határozza meg, hogy e modell szerint melyik év melyik hónapjában éri el a követők száma a $4$ milliót! <em>(6 pont)</em></li>
                </ol>
                <p>Egy most induló videóblog készítői azt tűzték ki célul, hogy hónapról hónapra egyre többen tekintsék meg az általuk készített tartalmakat. Terveik szerint az első hónapban $10\\,000$ megtekintést érnek el, majd a második hónaptól kezdve minden hónapban $5000$-rel több lesz a havi megtekintéseik száma, mint az előző hónapban (tehát a terveik szerint az első két hónapban összesen $25\\,000$ megtekintésük lesz).</p>
                <ol type="a" start="3">
                    <li>Ha a megtekintések száma a terveiknek megfelelően alakul, akkor hányadik hónapban éri el az addigi összes megtekintéseik száma az $500$ ezret? <em>(6 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> 2025. május végétől 2025. november végéig $6$ hónap telt el. Millió főben számolva a havi növekedés $d$:</p>
                <p>$$1,51 + 6d = 2,05 \\Rightarrow 6d = 0,54 \\Rightarrow d = 0,09$$</p>
                <p>A 2025. május vége után eltelt hónapok számát $n$-nel jelölve:</p>
                <p>$$1,51 + 0,09n \\ge 4 \\Rightarrow 0,09n \\ge 2,49 \\Rightarrow n \\ge \\frac{2,49}{0,09} = 27,\\dot{6}$$</p>
                <p>A $28.$ hónapban ($2$ év és $4$ hónap múlva), azaz $\\mathbf{2027\\text{ szeptemberében}}$ éri el a követők száma a $4$ milliót.</p>

                <p><strong>b)</strong> A havi szorzótényezőt $q$-val jelölve:</p>
                <p>$$1,51 \\cdot q^6 = 2,05 \\Rightarrow q = \\sqrt[6]{\\frac{2,05}{1,51}} \\approx 1,0523$$</p>
                <p>A 2025. május vége után eltelt hónapok számát $n$-nel jelölve megoldjuk az $1,51 \\cdot 1,0523^n \\ge 4$ egyenlőtlenséget:</p>
                <p>$$1,0523^n \\ge \\frac{4}{1,51} \\approx 2,649 \\Rightarrow n \\ge \\frac{\\lg 2,649}{\\lg 1,0523} \\approx 19,1$$</p>
                <p>A $20.$ hónapban ($1$ év és $8$ hónap múlva), azaz $\\mathbf{2027\\text{ januárjában}}$ éri el a követők száma a $4$ milliót.</p>

                <p><strong>c)</strong> A havi megtekintések száma egy számtani sorozatot alkot, amelynek első tagja $a_1 = 10$ (ezer), differenciája $d = 5$ (ezer). Az első $n$ hónap összes megtekintése ezerben számolva:</p>
                <p>$$S_n = \\frac{2 \\cdot 10 + (n - 1) \\cdot 5}{2} \\cdot n \\ge 500$$</p>
                <p>Rendezve: $5n^2 + 15n - 1000 \\ge 0 \\Rightarrow n^2 + 3n - 200 \\ge 0$. A megfelelő egyenlet pozitív gyöke:</p>
                <p>$$n = \\frac{-3 + \\sqrt{9 + 800}}{2} = \\frac{-3 + \\sqrt{809}}{2} \\approx 12,72$$</p>
                <p>Tehát a $\\mathbf{13.\\text{ hónapban}}$ éri el az összes megtekintések száma az $500$ ezret.</p>
            `
        },
{
            id: "2025-okt-kozep-13",
            year: 2025,
            season: "október",
            part: "II/A",
            problemNumber: 13,
            title: "2025. október – II/A rész, 13. feladat",
            points: 12,

            subtopics: ["sorozatok_es_penzugyi_matematika"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Egy számtani sorozat második tagja $7$, negyedik tagja $13$. Határozza meg a sorozat tizedik tagját és a sorozat első tíz tagjának az összegét! <em>(6 pont)</em></li>
                    <li>Egy mértani sorozat második tagja $6$, ötödik tagja $-162$. Határozza meg a sorozat tizedik tagját és a sorozat első tíz tagjának az összegét! <em>(6 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A számtani sorozat differenciáját $d$-vel jelölve:</p>
                <p>$$a_4 - a_2 = 2d \\Rightarrow 13 - 7 = 2d \\Rightarrow d = 3$$</p>
                <p>A sorozat első tagja $a_1 = a_2 - d = 7 - 3 = 4$. A tizedik tag:</p>
                <p>$$a_{10} = a_1 + 9d = 4 + 9 \\cdot 3 = \\mathbf{31}$$</p>
                <p>Az első tíz tag összege:</p>
                <p>$$S_{10} = \\frac{a_1 + a_{10}}{2} \\cdot 10 = \\frac{4 + 31}{2} \\cdot 10 = \\mathbf{175}$$</p>

                <p><strong>b)</strong> A mértani sorozat hányadosát $q$-val jelölve:</p>
                <p>$$\\frac{b_5}{b_2} = q^3 \\Rightarrow \\frac{-162}{6} = q^3 \\Rightarrow q^3 = -27 \\Rightarrow q = -3$$</p>
                <p>A sorozat első tagja $b_1 = \\frac{b_2}{q} = \\frac{6}{-3} = -2$. A tizedik tag:</p>
                <p>$$b_{10} = b_1 \\cdot q^9 = (-2) \\cdot (-3)^9 = (-2) \\cdot (-19\\,683) = \\mathbf{39\\,366}$$</p>
                <p>Az első tíz tag összege:</p>
                <p>$$S_{10} = b_1 \\cdot \\frac{q^{10} - 1}{q - 1} = (-2) \\cdot \\frac{(-3)^{10} - 1}{-3 - 1} = (-2) \\cdot \\frac{59\\,049 - 1}{-4} = \\mathbf{29\\,524}$$</p>
            `
        },
{
            id: "2026-maj-kozep-18",
            year: 2026,
            season: "május",
            part: "II/B",
            problemNumber: 18,
            title: "2026. május – II/B rész, 18. feladat",
            points: 17,

            subtopics: ["sorozatok_es_penzugyi_matematika", "kerulet_terulet_felszin_terfogat", "valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>Egy légitársaságnál a (téglatest alakú) szabványos kézipoggyász méretei: $55\\text{ cm} \\times 40\\text{ cm} \\times 23\\text{ cm}$.</p>
                <ol type="a">
                    <li>Hány literesnek tekinti ezt a kézipoggyászt a légitársaság, ha tíz literre kerekítve adják meg az értéket? <em>(2 pont)</em></li>
                    <li>Igazolja, hogy egy $75\\text{ cm}$ hosszú esernyő még átlósan sem fér el egy ilyen szabványos kézipoggyászban! <em>(3 pont)</em></li>
                </ol>
                <p>2025-ben a Liszt Ferenc Nemzetközi Repülőtér éves utasforgalma $19,6$ millió fő volt. Egy év végén készült becslés szerint a repülőtér éves utasforgalma a következő évben $900$ ezerrel nőhet. Az utasszám folyamatos növekedése miatt szükség van egy harmadik terminál megépítésére, amelynek elkészülte után a repülőtér akár évi $30$ millió utas fogadására is képes lesz.</p>
                <ol type="a" start="3">
                    <li>Tegyük fel, hogy a következő évtől kezdve minden évben $900$ ezerrel nő az éves utasforgalom. Határozza meg, hogy ezzel a feltételezéssel élve 2025-öt követően hányadik évben éri el a repülőtér éves utasforgalma a $30$ millió főt? <em>(4 pont)</em></li>
                    <li>Évi $900$ ezres növekedést feltételezve a 2025. január 1. és 2040. december 31. közötti $16$ évben hány utas fordul meg összesen a repülőtéren? <em>(3 pont)</em></li>
                </ol>
                <p>Egy repülőjáraton $70$ ülőhely van, ezek közül $36$ ablak melletti. Az ülőhelyeket sorsolják az utasok között. Ezen a járaton fog utazni egy $3$ fős baráti társaság is.</p>
                <ol type="a" start="5">
                    <li>Határozza meg annak a valószínűségét, hogy a baráti társaság $3$ tagja közül legfeljebb az egyikük kap ablak melletti ülőhelyet! <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A kézipoggyász térfogata deciméterben számolva:</p>
                <p>$$V = 5,5 \\cdot 4 \\cdot 2,3 = 50,6\\text{ dm}^3 = 50,6\\text{ liter}$$</p>
                <p>Ez tíz literre kerekítve $\\mathbf{50\\text{ liter}}$.</p>

                <p><strong>b)</strong> A téglatest belsejében elhelyezhető leghosszabb egyenes szakasz a téglatest testátlója, amelynek hossza a Pitagorasz-tétel kétszeri alkalmazásával:</p>
                <p>$$d = \\sqrt{55^2 + 40^2 + 23^2} = \\sqrt{3025 + 1600 + 529} = \\sqrt{5154} \\approx 71,79\\text{ cm}$$</p>
                <p>Mivel $71,79\\text{ cm} < 75\\text{ cm}$, ezért a $75\\text{ cm}$ hosszú esernyő <strong>átlósan sem fér el</strong> a kézipoggyászban.</p>

                <p><strong>c)</strong> Millió főben számolva 2025-öt követően $n$ év múlva az éves utasforgalom $19,6 + 0,9n$ lesz. Megoldandó a következő egyenlőtlenség:</p>
                <p>$$19,6 + 0,9n \\ge 30 \\Rightarrow 0,9n \\ge 10,4 \\Rightarrow n \\ge \\frac{10,4}{0,9} \\approx 11,56$$</p>
                <p>Tehát 2025-öt követően a $\\mathbf{12.\\text{ évben}}$ (2037-ben) éri el az éves utasforgalom a $30$ millió főt.</p>

                <p><strong>d)</strong> Az éves utasforgalmi adatok egy számtani sorozat első $16$ tagját alkotják, ahol $a_1 = 19,6$ (millió fő) és $d = 0,9$ (millió fő). A $16$ év összes utasforgalma:</p>
                <p>$$S_{16} = \\frac{2 \\cdot 19,6 + 15 \\cdot 0,9}{2} \\cdot 16 = (39,2 + 13,5) \\cdot 8 = 52,7 \\cdot 8 = \\mathbf{421,6\\text{ millió fő}}$$</p>

                <p><strong>e)</strong> A $70$ ülőhelyből $36$ ablak melletti és $34$ nem ablak melletti. A $3$ kiválasztott ülőhely összes lehetséges kiválasztásának száma $\\binom{70}{3} = 54\\,740$. A kedvező esetek száma két részből áll:</p>
                <ul>
                    <li>Egyikük sem kap ablak melletti helyet ($0$ ablak melletti, $3$ nem ablak melletti): $\\binom{34}{3} = 5984$ lehetőség.</li>
                    <li>Pontosan egyikük kap ablak melletti helyet ($1$ ablak melletti, $2$ nem ablak melletti): $\\binom{36}{1} \\cdot \\binom{34}{2} = 36 \\cdot 561 = 20\\,196$ lehetőség.</li>
                </ul>
                <p>A kedvező esetek száma összesen $5984 + 20\\,196 = 26\\,180$. A keresett valószínűség:</p>
                <p>$$P = \\frac{26\\,180}{54\\,740} = \\mathbf{\\frac{11}{23}} \\approx \\mathbf{0,478}$$</p>
            `
        },
],

};