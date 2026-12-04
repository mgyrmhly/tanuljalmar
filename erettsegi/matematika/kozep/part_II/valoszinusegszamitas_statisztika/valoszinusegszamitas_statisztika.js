const TOPIC_PROBLEMS = {

leiro_statisztika: [
//Ide jönnek a leíró statisztika feladatok:
{
            id: "2026-maj-kozep-17",
            year: 2026,
            season: "május",
            part: "II/B",
            problemNumber: 17,
            title: "2026. május – II/B rész, 17. feladat",
            points: 17,

            subtopics: ["leiro_statisztika", "sorozatok_es_penzugyi_matematika", "kombinatorika"],
            image: null,

            statementHtml: `
                <p>A 2000-es években Magyarországon csökkent a nagypályás, felnőtt korosztályú férfi futballcsapatok száma. A falusi futball megerősítéséért indult 2022-ben egy civil kezdeményezés. A táblázat a nagypályás országos bajnokságokban szereplő felnőtt korosztályú férfi futballcsapatok számát mutatja 2000 és 2025 között (év végi adatok).</p>
                <table style="margin: 14px auto; border-collapse: collapse; text-align: center;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid currentColor; padding: 6px 14px;">Év</th>
                            <th style="border: 1px solid currentColor; padding: 6px 14px;">Csapatok száma</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 14px;">2000</td><td style="border: 1px solid currentColor; padding: 5px 14px;">2272</td></tr>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 14px;">2005</td><td style="border: 1px solid currentColor; padding: 5px 14px;">2135</td></tr>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 14px;">2010</td><td style="border: 1px solid currentColor; padding: 5px 14px;">2009</td></tr>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 14px;">2015</td><td style="border: 1px solid currentColor; padding: 5px 14px;">1960</td></tr>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 14px;">2020</td><td style="border: 1px solid currentColor; padding: 5px 14px;">1774</td></tr>
                        <tr><td style="border: 1px solid currentColor; padding: 5px 14px;">2025</td><td style="border: 1px solid currentColor; padding: 5px 14px;">1554</td></tr>
                    </tbody>
                </table>
                <ol type="a">
                    <li>A kezdeményezők egy diagramon szeretnék szemléltetni a csapatok számának időbeli változását, hogy felhívják a figyelmet a jelenségre. Az alábbi diagramtípusok közül melyik a legalkalmasabb erre a célra? <em>(2 pont)</em>
                        <p>A) kördiagram &nbsp;&nbsp;&nbsp; B) oszlopdiagram &nbsp;&nbsp;&nbsp; C) dobozdiagram</p>
                    </li>
                    <li>A 2000-es adathoz viszonyítva hány százalékkal csökkent a csapatok száma 2025-re? <em>(2 pont)</em></li>
                </ol>
                <p>Ha a civil kezdeményezés erőfeszítései eredményt hoznak, akkor a jövőben a futballcsapatok száma újra növekedésnek indulhat.</p>
                <ol type="a" start="3">
                    <li>Azt feltételezve, hogy 2025-öt követően évről évre $2\\%$-kal nő majd a csapatok száma, melyik évben éri el a csapatok száma ismét az $1800$-at? <em>(5 pont)</em></li>
                </ol>
                <p>Egy szabványos futballkapu szélessége $7,32$ méter, magassága $2,44$ méter. A futballkapukra felül, hátul és a két oldalon hálót rögzítenek az ábrának megfelelően.</p>
                <div style="text-align: center; margin: 16px 0;">
                    <svg viewBox="0 0 340 190" width="320" height="179" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <polygon points="35,45 255,45 255,155 35,155" fill="none" stroke="currentColor" stroke-width="2.4" />
                        <polyline points="255,45 305,28 305,138 255,155" fill="var(--bg-surface)" fill-opacity="0.5" stroke="currentColor" stroke-width="1.8" />
                        <polyline points="35,45 85,28 305,28" fill="none" stroke="currentColor" stroke-width="1.8" />
                        <line x1="85" y1="28" x2="85" y2="138" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
                        <line x1="35" y1="155" x2="85" y2="138" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
                        <line x1="85" y1="138" x2="305" y2="138" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
                        <g stroke="currentColor" stroke-width="0.6" stroke-opacity="0.45">
                            <line x1="125" y1="28" x2="125" y2="138" />
                            <line x1="165" y1="28" x2="165" y2="138" />
                            <line x1="205" y1="28" x2="205" y2="138" />
                            <line x1="245" y1="28" x2="245" y2="138" />
                            <line x1="285" y1="28" x2="285" y2="138" />
                            <line x1="85" y1="55" x2="305" y2="55" />
                            <line x1="85" y1="83" x2="305" y2="83" />
                            <line x1="85" y1="110" x2="305" y2="110" />
                            <line x1="272" y1="39" x2="272" y2="149" />
                            <line x1="289" y1="34" x2="289" y2="144" />
                            <line x1="255" y1="72" x2="305" y2="55" />
                            <line x1="255" y1="100" x2="305" y2="83" />
                            <line x1="255" y1="128" x2="305" y2="110" />
                        </g>
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="12">
                            <text x="145" y="173" text-anchor="middle">7,32 m</text>
                            <text x="27" y="103" text-anchor="end">2,44 m</text>
                            <text x="288" y="158" text-anchor="start">1,5 m</text>
                        </g>
                    </svg>
                </div>
                <ol type="a" start="4">
                    <li>Hány négyzetméter területű háló szükséges egy szabványos futballkapuhoz, ha a kaput egy olyan téglatestnek tekintjük, amelynek harmadik éle $1,5$ méter hosszú? <em>(3 pont)</em></li>
                </ol>
                <p>Egy labdarúgó-mérkőzésen egy csapatban $11$ kezdőjátékos van, és mérkőzés közben legfeljebb $5$ játékost lehet közülük lecserélni. (A lecserélt játékosok száma tehát $0$, $1$, $2$, $3$, $4$ vagy $5$ lehet.)</p>
                <ol type="a" start="5">
                    <li>Hányféleképpen választhatók ki a $11$ kezdőjátékos közül a lecserélt játékosok? (Két kiválasztás különböző, ha az egyikben van olyan lecserélt játékos, aki a másikban nem szerepel.) <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Az időbeli változás szemléltetésére a helyes válasz: <strong>B) oszlopdiagram</strong>.</p>

                <p><strong>b)</strong> A 2025-ös adat aránya a 2000-eshez képest:</p>
                <p>$$\\frac{1554}{2272} \\approx 0,684 \\Rightarrow 100\\% - 68,4\\% = \\mathbf{31,6\\%}$$</p>
                <p>Tehát a csapatok száma kb. $31,6\\%$-kal csökkent.</p>

                <p><strong>c)</strong> Ha $n$ év telik el 2025 után, a csapatok száma $1554 \\cdot 1,02^n$. Megoldandó az egyenlőtlenség:</p>
                <p>$$1554 \\cdot 1,02^n \\ge 1800 \\Rightarrow 1,02^n \\ge \\frac{1800}{1554} \\approx 1,1583$$</p>
                <p>Tízes alapú logaritmust véve:</p>
                <p>$$n \\ge \\frac{\\lg 1,1583}{\\lg 1,02} \\approx 7,42$$</p>
                <p>A $8.$ évben, azaz $2025 + 8 = \\mathbf{2033}$-ban éri el a csapatok száma az $1800$-at.</p>

                <p><strong>d)</strong> A háló a téglatest négy lapját (a hátsó lapot, a felső lapot és a két oldallapot) fedi le:</p>
                <p>$$A_{\\text{háló}} = 7,32 \\cdot 2,44 + 7,32 \\cdot 1,5 + 2 \\cdot (2,44 \\cdot 1,5) = 17,8608 + 10,98 + 7,32 = 36,1608 \\approx \\mathbf{36,2\\text{ m}^2}$$</p>

                <p><strong>e)</strong> A $11$ kezdőjátékosból legfeljebb $5$ játékost választhatunk ki a sorrend figyelmen kívül hagyásával, így az összes lehetőség száma:</p>
                <p>$$\\binom{11}{0} + \\binom{11}{1} + \\binom{11}{2} + \\binom{11}{3} + \\binom{11}{4} + \\binom{11}{5} = 1 + 11 + 55 + 165 + 330 + 462 = \\mathbf{1024}$$</p>
            `
        },
        {
            id: "2025-okt-kozep-15",
            year: 2025,
            season: "október",
            part: "II/A",
            problemNumber: 15,
            title: "2025. október – II/A rész, 15. feladat",
            points: 13,

            subtopics: ["leiro_statisztika", "valoszinusegszamitas"],
            image: null,

            statementHtml: `
                <p>A 11.b osztályba $14$ lány jár, magasságuk centiméterben mérve és nagyság szerint sorba rendezve: $153$, $156$, $160$, $162$, $162$, $164$, $167$, $169$, $169$, $172$, $174$, $174$, $175$, $177$.</p>
                <ol type="a">
                    <li>Töltse ki a táblázatot az adatoknak megfelelően, és ábrázolja a lányok magasságának eloszlását dobozdiagramon! <em>(5 pont)</em>
                        <table style="margin: 12px auto; border-collapse: collapse; text-align: center;">
                            <tbody>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">minimum</td><td style="border: 1px solid currentColor; padding: 5px 24px;">cm</td></tr>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">alsó kvartilis</td><td style="border: 1px solid currentColor; padding: 5px 24px;">cm</td></tr>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">medián</td><td style="border: 1px solid currentColor; padding: 5px 24px;">cm</td></tr>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">felső kvartilis</td><td style="border: 1px solid currentColor; padding: 5px 24px;">cm</td></tr>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">maximum</td><td style="border: 1px solid currentColor; padding: 5px 24px;">cm</td></tr>
                            </tbody>
                        </table>
                        <div style="text-align: center; margin: 12px 0;">
                            <svg viewBox="0 0 420 110" width="400" height="105" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <rect x="20" y="15" width="380" height="65" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.2" />
                                <g stroke="currentColor" stroke-width="0.6" stroke-opacity="0.35">
                                    <line x1="67.5" y1="15" x2="67.5" y2="80" />
                                    <line x1="115" y1="15" x2="115" y2="80" />
                                    <line x1="162.5" y1="15" x2="162.5" y2="80" />
                                    <line x1="210" y1="15" x2="210" y2="80" />
                                    <line x1="257.5" y1="15" x2="257.5" y2="80" />
                                    <line x1="305" y1="15" x2="305" y2="80" />
                                    <line x1="352.5" y1="15" x2="352.5" y2="80" />
                                    <line x1="20" y1="47.5" x2="400" y2="47.5" />
                                </g>
                                <g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
                                    <text x="67.5" y="98">150</text>
                                    <text x="162.5" y="98">160</text>
                                    <text x="257.5" y="98">170</text>
                                    <text x="352.5" y="98">180</text>
                                </g>
                            </svg>
                        </div>
                    </li>
                    <li>A 11.b osztályba járó lányok közül véletlenszerűen kiválasztunk kettőt. Határozza meg annak a valószínűségét, hogy az egyik kiválasztott lány magasabb, a másik pedig alacsonyabb $170\\text{ cm}$-nél! <em>(4 pont)</em></li>
                </ol>
                <p>A 11.b osztályba összesen $28$-an járnak, a tanulók átlagmagassága $172,75\\text{ cm}$. Érkezik az osztályba egy új tanuló, aki $180\\text{ cm}$ magas.</p>
                <ol type="a" start="3">
                    <li>Hány centiméter az osztály tanulóinak átlagmagassága az új tanuló megérkezése után? <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A $14$ elemű rendezett adatsor jellemzői:</p>
                <ul>
                    <li>minimum: $\\mathbf{153\\text{ cm}}$</li>
                    <li>alsó kvartilis (az alsó $7$ adat mediánja, a $4.$ elem): $\\mathbf{162\\text{ cm}}$</li>
                    <li>medián (a $7.$ és $8.$ elem átlaga: $\\frac{167 + 169}{2}$): $\\mathbf{168\\text{ cm}}$</li>
                    <li>felső kvartilis (a felső $7$ adat mediánja, a $11.$ elem): $\\mathbf{174\\text{ cm}}$</li>
                    <li>maximum: $\\mathbf{177\\text{ cm}}$</li>
                </ul>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 420 110" width="400" height="105" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <rect x="20" y="15" width="380" height="65" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.2" />
                        <g stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3">
                            <line x1="67.5" y1="15" x2="67.5" y2="80" />
                            <line x1="115" y1="15" x2="115" y2="80" />
                            <line x1="162.5" y1="15" x2="162.5" y2="80" />
                            <line x1="210" y1="15" x2="210" y2="80" />
                            <line x1="257.5" y1="15" x2="257.5" y2="80" />
                            <line x1="305" y1="15" x2="305" y2="80" />
                            <line x1="352.5" y1="15" x2="352.5" y2="80" />
                        </g>
                        <line x1="96" y1="36" x2="96" y2="59" stroke="currentColor" stroke-width="2" />
                        <line x1="96" y1="47.5" x2="181.5" y2="47.5" stroke="currentColor" stroke-width="1.8" />
                        <rect x="181.5" y="30" width="114" height="35" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2" />
                        <line x1="238.5" y1="30" x2="238.5" y2="65" stroke="currentColor" stroke-width="2.4" />
                        <line x1="295.5" y1="47.5" x2="324" y2="47.5" stroke="currentColor" stroke-width="1.8" />
                        <line x1="324" y1="36" x2="324" y2="59" stroke="currentColor" stroke-width="2" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
                            <text x="67.5" y="98">150</text>
                            <text x="162.5" y="98">160</text>
                            <text x="257.5" y="98">170</text>
                            <text x="352.5" y="98">180</text>
                        </g>
                    </svg>
                </div>

                <p><strong>b)</strong> A $14$ lány közül $5$ magasabb, és $9$ alacsonyabb $170\\text{ cm}$-nél. Összesen $\\binom{14}{2} = 91$-féleképpen választhatunk ki két lányt. A kedvező esetek száma $5 \\cdot 9 = 45$, így a keresett valószínűség:</p>
                <p>$$P = \\mathbf{\\frac{45}{91}} \\approx \\mathbf{0,495}$$</p>

                <p><strong>c)</strong> A $28$ tanuló magasságának összege $28 \\cdot 172,75 = 4837\\text{ cm}$. Az új tanulóval együtt a $29$ tanuló magasságának összege $4837 + 180 = 5017\\text{ cm}$, így az új átlagmagasság:</p>
                <p>$$\\frac{5017}{29} = \\mathbf{173\\text{ cm}}$$</p>
            `
        },
        {
            id: "2026-okt-kozep-15",
            year: 2026,
            season: "október",
            part: "II/A",
            problemNumber: 15,
            title: "2026. október – II/A rész, 15. feladat",
            points: 13,

            subtopics: ["leiro_statisztika"],
            image: null,

            statementHtml: `
                <p>A 12.a osztályban $25$ fő, a 12.b osztályban pedig $15$ fő írt középszintű történelem-próbaérettségit. A 12.a osztályban $74$ pont, a 12.b osztályban pedig $66$ pont lett a diákok eredményének az átlaga.</p>
                <ol type="a">
                    <li>Hány pont lett a két osztály $40$ diákjának átlageredménye? <em>(3 pont)</em></li>
                </ol>
                <p>A 12.b osztályban $18$ fő írt középszintű matematika-próbaérettségit. Az elért pontszámokat nagyság szerint sorba rendezve gyorsan leírtuk egy papírlapra. Később észrevettük, hogy a nagy sietségben három pontszámot kihagytunk a felsorolásból. A leírt pontszámok és a kihagyott pontszámok helyei az alábbi felsorolásban láthatók.</p>
                <p style="text-align: center; font-weight: 500;">$38$, $41$, $45$, $49$, $56$, $60$, $60$, $67$, ____, $77$, $81$, $81$, ____, $84$, $86$, $88$, $92$, ____</p>
                <p>Tudjuk, hogy a $18$ darab pontszám terjedelme $58$, mediánja $74$, egyetlen módusza $81$.</p>
                <ol type="a" start="2">
                    <li>Adja meg a hiányzó pontszámokat, töltse ki az alábbi táblázat üres celláit, és szemléltesse a $18$ adatot dobozdiagramon! <em>(7 pont)</em>
                        <table style="margin: 12px auto; border-collapse: collapse; text-align: center;">
                            <tbody>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">minimum</td><td style="border: 1px solid currentColor; padding: 5px 24px;">38</td></tr>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">alsó kvartilis</td><td style="border: 1px solid currentColor; padding: 5px 24px;"></td></tr>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">medián</td><td style="border: 1px solid currentColor; padding: 5px 24px;">74</td></tr>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">felső kvartilis</td><td style="border: 1px solid currentColor; padding: 5px 24px;"></td></tr>
                                <tr><td style="border: 1px solid currentColor; padding: 5px 14px; text-align: left;">maximum</td><td style="border: 1px solid currentColor; padding: 5px 24px;"></td></tr>
                            </tbody>
                        </table>
                        <div style="text-align: center; margin: 12px 0;">
                            <svg viewBox="0 0 420 105" width="400" height="100" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <line x1="25" y1="70" x2="395" y2="70" stroke="currentColor" stroke-width="1.5" />
                                <g stroke="currentColor" stroke-width="1.3">
                                    <line x1="35" y1="65" x2="35" y2="75" />
                                    <line x1="85" y1="65" x2="85" y2="75" />
                                    <line x1="135" y1="65" x2="135" y2="75" />
                                    <line x1="185" y1="65" x2="185" y2="75" />
                                    <line x1="235" y1="65" x2="235" y2="75" />
                                    <line x1="285" y1="65" x2="285" y2="75" />
                                    <line x1="335" y1="65" x2="335" y2="75" />
                                    <line x1="385" y1="65" x2="385" y2="75" />
                                </g>
                                <g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
                                    <text x="35" y="92">30</text>
                                    <text x="85" y="92">40</text>
                                    <text x="135" y="92">50</text>
                                    <text x="185" y="92">60</text>
                                    <text x="235" y="92">70</text>
                                    <text x="285" y="92">80</text>
                                    <text x="335" y="92">90</text>
                                    <text x="385" y="92">100</text>
                                </g>
                            </svg>
                        </div>
                    </li>
                </ol>
                <p>A $18$ matematika-próbaérettségi dolgozat közül véletlenszerűen kiválasztunk kettőt.</p>
                <ol type="a" start="3">
                    <li>Mennyi a valószínűsége annak, hogy mindkét kiválasztott dolgozat eredménye legalább $80$ pont? <em>(3 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A $40$ diák összpontszáma $25 \\cdot 74 + 15 \\cdot 66 = 1850 + 990 = 2840$ pont, így az átlageredményük:</p>
                <p>$$\\frac{2840}{40} = \\mathbf{71\\text{ pont}}$$</p>

                <p><strong>b)</strong> A hiányzó három adat meghatározása a megadott statisztikai mutatókból:</p>
                <ul>
                    <li>A terjedelem $58$, így a legnagyobb pontszám ($18.$ adat): $38 + 58 = \\mathbf{96}$.</li>
                    <li>A medián $74$, ami a $18$ adatnál a $9.$ és a $10.$ adat átlaga. Mivel a $10.$ adat $77$, ezért a $9.$ adat: $2 \\cdot 74 - 77 = \\mathbf{71}$.</li>
                    <li>Mivel az egyetlen módusz $81$, és a $60$ már kétszer szerepel, a $81$-nek legalább háromszor kell előfordulnia, így a $13.$ adat: $\\mathbf{81}$.</li>
                </ul>
                <p>A kvartilisek és a táblázat értékei:</p>
                <ul>
                    <li>minimum: $\\mathbf{38}$</li>
                    <li>alsó kvartilis (az alsó $9$ adat mediánja, az $5.$ adat): $\\mathbf{56}$</li>
                    <li>medián: $\\mathbf{74}$</li>
                    <li>felső kvartilis (a felső $9$ adat mediánja, a $14.$ adat): $\\mathbf{84}$</li>
                    <li>maximum: $\\mathbf{96}$</li>
                </ul>
                <div style="text-align: center; margin: 14px 0;">
                    <svg viewBox="0 0 420 105" width="400" height="100" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <line x1="25" y1="70" x2="395" y2="70" stroke="currentColor" stroke-width="1.5" />
                        <g stroke="currentColor" stroke-width="1.3">
                            <line x1="35" y1="65" x2="35" y2="75" />
                            <line x1="85" y1="65" x2="85" y2="75" />
                            <line x1="135" y1="65" x2="135" y2="75" />
                            <line x1="185" y1="65" x2="185" y2="75" />
                            <line x1="235" y1="65" x2="235" y2="75" />
                            <line x1="285" y1="65" x2="285" y2="75" />
                            <line x1="335" y1="65" x2="335" y2="75" />
                            <line x1="385" y1="65" x2="385" y2="75" />
                        </g>
                        <line x1="75" y1="26" x2="75" y2="48" stroke="currentColor" stroke-width="2" />
                        <line x1="75" y1="37" x2="165" y2="37" stroke="currentColor" stroke-width="1.8" />
                        <rect x="165" y="20" width="140" height="34" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2" />
                        <line x1="255" y1="20" x2="255" y2="54" stroke="currentColor" stroke-width="2.4" />
                        <line x1="305" y1="37" x2="365" y2="37" stroke="currentColor" stroke-width="1.8" />
                        <line x1="365" y1="26" x2="365" y2="48" stroke="currentColor" stroke-width="2" />
                        <g fill="currentColor" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">
                            <text x="35" y="92">30</text>
                            <text x="85" y="92">40</text>
                            <text x="135" y="92">50</text>
                            <text x="185" y="92">60</text>
                            <text x="235" y="92">70</text>
                            <text x="285" y="92">80</text>
                            <text x="335" y="92">90</text>
                            <text x="385" y="92">100</text>
                        </g>
                    </svg>
                </div>

                <p><strong>c)</strong> A $18$ dolgozat közül összesen $\\binom{18}{2} = 153$-féleképpen választhatunk ki kettőt. Legalább $80$ pontos dolgozatból $8$ darab van ($81, 81, 81, 84, 86, 88, 92, 96$), ezek közül $\\binom{8}{2} = 28$-féleképpen választhatunk ki kettőt. A keresett valószínűség:</p>
                <p>$$P = \\mathbf{\\frac{28}{153}} \\approx \\mathbf{0,183}$$</p>
            `
        },
],

valoszinusegszamitas: [
//Ide jönnek a valószínűségszámítás feladatok:
],

};