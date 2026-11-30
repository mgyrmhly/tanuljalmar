const TOPIC_PROBLEMS = {
    szamelmelet_es_szamrendszerek: [
        //Ide jönnek a Számelmélet és számrendszerek feladatok:
        {
            id: "2025-maj-emelt-09",
            year: 2025,
            season: "május",
            part: "II",
            problemNumber: 9,
            title: "2025. május – II. rész, 9. feladat",
            points: 16,

            subtopics: ["szamelmelet_es_szamrendszerek"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Melyik az a legnagyobb természetes szám, amelyre az alábbi négy tulajdonságból pontosan három teljesül? <em>(4 pont)</em>
                        <ul>
                            <li>(1) Húszjegyű.</li>
                            <li>(2) $20$-szal osztható.</li>
                            <li>(3) Számjegyeinek összege $20$.</li>
                            <li>(4) Számjegyeinek szorzata $20$.</li>
                        </ul>
                    </li>
                </ol>
                <p>Legyen a $H$ alaphalmaz a húszjegyű pozitív egész számok halmaza, az $A$ halmaz pedig a $7$-es számjegyet tartalmazó húszjegyű pozitív egész számok halmaza.</p>
                <ol type="a" start="2">
                    <li>Melyik a nagyobb: $|A|$ vagy $|\\overline{A}|$? <em>(5 pont)</em></li>
                </ol>
                <p>Az $n$ jegyű pozitív egészek közül egyet véletlenszerűen kiválasztva $0,99$-nél nagyobb annak a valószínűsége, hogy a kiválasztott szám tartalmaz $7$-es számjegyet.</p>
                <ol type="a" start="3">
                    <li>Határozza meg $n$ lehetséges értékeit! <em>(7 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A (2) és a (4) tulajdonság egyszerre nem teljesülhet, mert minden $20$-szal osztható szám $0$-ra végződik, így a számjegyeinek szorzata $0$ (nem lehet $20$). Mivel pontosan három tulajdonságnak kell teljesülnie, az (1)-es és a (3)-as tulajdonság biztosan teljesül.</p>
                <p>A legnagyobb olyan húszjegyű szám, amelynek számjegyei összege $20$, úgy adódik, ha az első helyiértékekre a lehető legnagyobb számjegyeket ($9$-eseket) írjuk: ez a $9\\,920\\,000\\,000\\,000\\,000\\,000$ ($9, 9, 2$, majd $17$ darab $0$).</p>
                <p>Ez a szám $00$-ra végződik, így $20$-szal is osztható, tehát valóban pontosan három tulajdonság teljesül rá. A keresett legnagyobb szám: $\\mathbf{9\\,920\\,000\\,000\\,000\\,000\\,000}$.</p>

                <p><strong>b)</strong> Számoljuk ki a komplementer halmaz ($\\overline{A}$, a $7$-es számjegyet nem tartalmazó húszjegyű számok) elemszámát:</p>
                <ul>
                    <li>Az első számjegy $8$-féle lehet (nem lehet $0$ és $7$).</li>
                    <li>A többi $19$ helyiérték mindegyikére $9$-féle számjegy írható (bármi, kivéve a $7$-est).</li>
                </ul>
                <p>Így $|\\overline{A}| = 8 \\cdot 9^{19} \\approx 1,081 \\cdot 10^{19}$.</p>
                <p>Összesen $|H| = 9 \\cdot 10^{19}$ darab húszjegyű pozitív egész van, ezért:</p>
                <p>$$|A| = |H| - |\\overline{A}| = 9 \\cdot 10^{19} - 1,081 \\cdot 10^{19} \\approx 7,919 \\cdot 10^{19}$$</p>
                <p>Tehát $\\mathbf{|A|}$ a nagyobb ($|A| > |\\overline{A}|$).</p>

                <p><strong>c)</strong> Az $n$ jegyű pozitív egészek száma $9 \\cdot 10^{n-1}$, ezek közül $8 \\cdot 9^{n-1}$ darab nem tartalmaz $7$-es számjegyet.</p>
                <p>Komplementer módszerrel annak a valószínűsége, hogy a kiválasztott $n$ jegyű szám tartalmaz $7$-est:</p>
                <p>$$P = 1 - \\frac{8 \\cdot 9^{n-1}}{9 \\cdot 10^{n-1}} = 1 - \\frac{8}{9} \\cdot 0,9^{n-1}$$</p>
                <p>A feltétel alapján megoldandó egyenlőtlenség ($n \\in \\mathbb{Z}^{+}$):</p>
                <p>$$1 - \\frac{8}{9} \\cdot 0,9^{n-1} > 0,99 \\implies 0,01 > \\frac{8}{9} \\cdot 0,9^{n-1} \\implies 0,9^{n-1} < \\frac{9}{800} = 0,01125$$</p>
                <p>Mivel a $0,9$ alapú logaritmusfüggvény szigorúan monoton csökkenő:</p>
                <p>$$n - 1 > \\log_{0,9} 0,01125 = \\frac{\\lg 0,01125}{\\lg 0,9} \\approx 42,59 \\implies n > 43,59$$</p>
                <p>Tehát $\\mathbf{n \\ge 44}$ ($n \\in \\mathbb{Z}^{+}$) esetén teljesül a feltétel.</p>
            `
        },
        {
            id: "2025-okt-emelt-09",
            year: 2025,
            season: "október",
            part: "II",
            problemNumber: 9,
            title: "2025. október – II. rész, 9. feladat",
            points: 16,

            subtopics: ["szamelmelet_es_oszthatosag"],
            image: null,

            statementHtml: `
                <p>A TAJ szám (társadalombiztosítási azonosító jel) egy $9$ karakterből álló azonosító kód, amelyben az első $8$ karakter egy-egy számjegy, a kilencedik karakter pedig az első $8$ számjegyből képzett ellenőrző számjegy. Az ellenőrző számjegy képzési szabálya: az első nyolc számjegy közül (elölről nézve) a páratlan sorszámú helyeken álló számjegyeket $3$-mal, a páros sorszámú helyeken állókat pedig $7$-tel szorozzuk. E szorzatok összegének utolsó számjegye lesz az ellenőrző számjegy.</p>
                <ol type="a">
                    <li>Határozza meg a TAJ szám ellenőrző számjegyét, ha az első nyolc számjegy $24165379$! <em>(2 pont)</em></li>
                    <li>Egy TAJ szám első számjegyét letakartuk, így a $\\_14564797$ számsor látható. Határozza meg a letakart számjegyet! <em>(4 pont)</em></li>
                    <li>Határozza meg az ellenőrző számjegy lehetséges értékeit abban a TAJ számban, amely $02563abba$ alakú! ($a$ és $b$ nem szükségképpen különböző számjegyek.) <em>(5 pont)</em></li>
                </ol>
                <p>Egy iskolai nyilvántartásban (gépi adatrögzítési hiba miatt) a rögzített TAJ számok $1,5\\%$-a hibás. (Ezt tekinthetjük úgy, hogy egy tetszőleges TAJ szám $0,015$ valószínűséggel lesz hibás.) Lekérünk $20$ TAJ számot a nyilvántartásból.</p>
                <ol type="a" start="4">
                    <li>Mennyi annak a valószínűsége, hogy egynél több hibás lesz közöttük? <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Számoljuk ki a megadott szabály szerinti súlyozott összeget:</p>
                <p>$$3 \\cdot (2 + 1 + 5 + 7) + 7 \\cdot (4 + 6 + 3 + 9) = 3 \\cdot 15 + 7 \\cdot 22 = 45 + 154 = 199$$</p>
                <p>Az összeg utolsó számjegye, így az ellenőrző számjegy a $\\mathbf{9}$.</p>

                <p><strong>b)</strong> Jelölje a letakart első számjegyet $x$ ($x \\in \\{0; 1; \\dots; 9\\}$). Ekkor a szorzatok összege:</p>
                <p>$$3 \\cdot (x + 4 + 6 + 7) + 7 \\cdot (1 + 5 + 4 + 9) = 3(x + 17) + 7 \\cdot 19 = 3x + 51 + 133 = 3x + 184$$</p>
                <p>Az ellenőrző számjegy $7$, ezért $3x + 184$ utolsó számjegyének $7$-nek kell lennie, amiből következik, hogy $3x$ utolsó számjegye $3$.</p>
                <p>Az egyjegyű számok közül egyedül $x = 1$ esetén végződik $3x$ számjegye $3$-ra ($3 \\cdot 1 = 3$), így a letakart számjegy az $\\mathbf{1}$.</p>

                <p><strong>c)</strong> A $02563abba$ alakú TAJ szám első nyolc számjegyéből képzett súlyozott összeg:</p>
                <p>$$3 \\cdot (0 + 5 + 3 + b) + 7 \\cdot (2 + 6 + a + b) = 3(8 + b) + 7(8 + a + b) = 24 + 3b + 56 + 7a + 7b = 80 + 7a + 10b$$</p>
                <p>Mivel $80 + 10b$ mindig $0$-ra végződik (bármely $b$ számjegy esetén), az összeg utolsó számjegye megegyezik $7a$ utolsó számjegyével. Ennek meg kell egyeznie a kilencedik számjeggyel, vagyis magával az $a$ számjeggyel.</p>
                <p>Megvizsgálva az $a \\in \\{0; 1; \\dots; 9\\}$ értékeket, $7a$ utolsó számjegye pontosan két esetben egyezik meg $a$-val:</p>
                <ul>
                    <li>$a = 0$ esetén $7 \\cdot 0 = 0$,</li>
                    <li>$a = 5$ esetén $7 \\cdot 5 = 35$ (utolsó számjegye $5$).</li>
                </ul>
                <p>Az ellenőrző számjegy lehetséges értékei tehát a $\\mathbf{0}$ és az $\\mathbf{5}$.</p>

                <p><strong>d)</strong> Annak valószínűsége, hogy egy lekérdezett TAJ szám hibátlan: $1 - 0,015 = 0,985$. Számoljunk a komplementer esemény segítségével:</p>
                <ul>
                    <li>Annak valószínűsége, hogy a $20$ TAJ szám között nincs hibás ($0$ hibás):
                        $$P(X = 0) = 0,985^{20} \\approx 0,7391$$
                    </li>
                    <li>Annak valószínűsége, hogy pontosan $1$ hibás van közöttük:
                        $$P(X = 1) = \\binom{20}{1} \\cdot 0,015^{1} \\cdot 0,985^{19} = 20 \\cdot 0,015 \\cdot 0,985^{19} \\approx 0,2251$$
                    </li>
                </ul>
                <p>Így annak valószínűsége, hogy egynél több (legalább $2$) hibás lesz közöttük:</p>
                <p>$$P(X \\ge 2) = 1 - P(X = 0) - P(X = 1) = 1 - 0,7391 - 0,2251 = \\mathbf{0,0358} \\quad (\\approx \\mathbf{0,036})$$</p>
            `
        },
    ],

    valos_szamok_hatvany_gyok_logaritmus: [
        //Ide jönnek a Valós számok hatvány gyök logaritmus feladatok:
        {
            id: "2024-okt-emelt-02",
            year: 2024,
            season: "október",
            part: "I",
            problemNumber: 2,
            title: "2024. október – I. rész, 2. feladat",
            points: 12,

            subtopics: ["valos_szamok_hatvany_gyok_logaritmus"],
            image: null,

            statementHtml: `
                <p>Amikor egy csésze forró folyadékot beviszünk egy szobába, akkor a folyadék hőmérsékletének változását jó közelítéssel – Newton lehűlési törvénye szerint – a következő képlet írja le:</p>
                <p>$$T(t) = H + (T(0) - H) \\cdot 2^{ct}$$</p>
                <p>A képletben $T(t)$ a folyadék hőmérséklete a vizsgálat kezdetétől számított $t$ perc elteltével, $H$ a szoba (állandónak tekinthető) hőmérséklete, $T(0)$ a folyadék kezdeti hőmérséklete ($T(0) > H$), $c$ pedig a lehűlő folyadékot jellemző konstans. (A hőmérsékletet $^{\\circ}\\text{C}$-ban mérjük.)</p>
                <p>Egy csésze $75^{\\circ}\\text{C}$-os kávét beviszünk egy $25^{\\circ}\\text{C}$ hőmérsékletű szobába. A kávéra jellemző $c$ érték $-0,209$.</p>
                <ol type="a">
                    <li>Számítsa ki, hogy negyedóra múlva milyen hőmérsékletű lesz a kávé! <em>(4 pont)</em></li>
                    <li>A vizsgálat kezdetétől számítva mennyi idő múlva hűl le a kávé $25,5^{\\circ}\\text{C}$ hőmérsékletűre? <em>(4 pont)</em></li>
                </ol>
                <p>Egy csésze $85^{\\circ}\\text{C}$-os hőmérsékletű kávét beviszünk egy ismeretlen hőmérsékletű szobába. $10$ perc alatt a kávé $40^{\\circ}\\text{C}$-ra hűl le.</p>
                <ol type="a" start="3">
                    <li>Határozza meg a szoba hőmérsékletét! <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A megadott adatok: $T(0) = 75^{\\circ}\\text{C}$, $H = 25^{\\circ}\\text{C}$, $c = -0,209$ és $t = 15$ perc. Behelyettesítve a képletbe:</p>
                <p>$$T(15) = 25 + (75 - 25) \\cdot 2^{-0,209 \\cdot 15} = 25 + 50 \\cdot 2^{-3,135} \\approx 25 + 5,69 = \\mathbf{30,7^{\\circ}\\text{C}}$$</p>
                <p>Negyedóra múlva a kávé körülbelül $\\mathbf{30,7^{\\circ}\\text{C}}$ hőmérsékletű lesz.</p>

                <p><strong>b)</strong> Oldjuk meg a $T(t) = 25,5$ egyenletet:</p>
                <p>$$25,5 = 25 + 50 \\cdot 2^{-0,209t} \\implies 0,5 = 50 \\cdot 2^{-0,209t} \\implies 2^{-0,209t} = 0,01$$</p>
                <p>Logaritmust véve:</p>
                <p>$$-0,209t = \\log_{2} 0,01 = \\frac{\\lg 0,01}{\\lg 2} \\approx -6,6439 \\implies t \\approx 31,79$$</p>
                <p>A kávé körülbelül $\\mathbf{31,8\\text{ perc}}$ (vagy $\\mathbf{32\\text{ perc}}$) múlva hűl le $25,5^{\\circ}\\text{C}$-ra.</p>

                <p><strong>c)</strong> Most $T(0) = 85^{\\circ}\\text{C}$, $t = 10$ perc és $T(10) = 40^{\\circ}\\text{C}$:</p>
                <p>$$40 = H + (85 - H) \\cdot 2^{-0,209 \\cdot 10} = H + (85 - H) \\cdot 2^{-2,09}$$</p>
                <p>Mivel $2^{-2,09} \\approx 0,2349$, ezért:</p>
                <p>$$40 \\approx H + 0,2349(85 - H) = 0,7651H + 19,965$$</p>
                <p>$$0,7651H \\approx 20,035 \\implies H \\approx \\mathbf{26,2^{\\circ}\\text{C}}$$</p>
                <p>A szoba hőmérséklete körülbelül $\\mathbf{26,2^{\\circ}\\text{C}}$.</p>
            `
        },
        {
            id: "2026-maj-emelt-02",
            year: 2026,
            season: "május",
            part: "I",
            problemNumber: 2,
            title: "2026. május – I. rész, 2. feladat",
            points: 11,

            subtopics: ["valos_szamok_hatvany_gyok_logaritmus"],
            image: null,

            statementHtml: `
                <p>A stroncium egy ezüstös fém, amelynek a természetben előforduló változata nem radioaktív. A stroncium leggyakoribb, mesterségesen előállított radioaktív változata a $90$-es tömegszámú stroncium-90 ($^{90}\\text{Sr}$), amelyet például a gyógyászatban és az iparban használnak.</p>
                <p>A stroncium-90 felezési ideje körülbelül $29$ év, tehát az $m$ gramm tömegű stroncium-90 tömege (a radioaktív bomlás következtében) $29$ év alatt $\\frac{m}{2}$ grammra, $t$ év alatt pedig $f(t) = m \\cdot 0,5^{\\frac{t}{29}}$ grammra csökken.</p>
                <ol type="a">
                    <li>Egy $1957$-es nukleáris kísérlet során a becslések szerint $32$ gramm stroncium-90 jutott a környezetbe. $2026$-ban hány gramm található meg még ebből a környezetben? <em>(3 pont)</em></li>
                    <li>Hány százalékkal csökken évente a bomlás következtében a stroncium-90 tömege? <em>(3 pont)</em></li>
                    <li>Melyik évben kerülhetett $50$ gramm stroncium-90 a környezetbe, ha $2026$-ban $33,3$ gramm maradt belőle? <em>(5 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> $1957$-től $2026$-ig $t = 2026 - 1957 = 69$ év telt el. Behelyettesítve a képletbe ($m = 32$):</p>
                <p>$$f(69) = 32 \\cdot 0,5^{\\frac{69}{29}} \\approx \\mathbf{6,15\\text{ gramm}}$$</p>

                <p><strong>b)</strong> Az exponenciális csökkenés miatt elegendő a változást az első évben megvizsgálni:</p>
                <p>$$\\frac{f(1)}{f(0)} = \\frac{m \\cdot 0,5^{\\frac{1}{29}}}{m} = 0,5^{\\frac{1}{29}} \\approx 0,97638$$</p>
                <p>Egy év alatt a tömeg körülbelül $97,6\\%$-ára csökken, tehát évente $100\\% - 97,6\\% = \\mathbf{2,4\\%}$-kal csökken.</p>

                <p><strong>c)</strong> Jelölje $t$ a környezetbe kerüléstől $2026$-ig eltelt évek számát. Ekkor:</p>
                <p>$$33,3 = 50 \\cdot 0,5^{\\frac{t}{29}} \\implies 0,666 = 0,5^{\\frac{t}{29}}$$</p>
                <p>Logaritmust véve:</p>
                <p>$$\\frac{t}{29} = \\log_{0,5} 0,666 = \\frac{\\lg 0,666}{\\lg 0,5} \\approx 0,5864 \\implies t \\approx 29 \\cdot 0,5864 \\approx 17\\text{ év}$$</p>
                <p>Tehát $2026 - 17 = \\mathbf{2009}$-ben kerülhetett az $50$ gramm stroncium-90 a környezetbe.</p>
            `
        },
        {
            id: "2025-maj-emelt-02",
            year: 2025,
            season: "május",
            part: "I",
            problemNumber: 2,
            title: "2025. május – I. rész, 2. feladat",
            points: 14,

            subtopics: ["valos_szamok_hatvany_gyok_logaritmus"],
            image: null,

            statementHtml: `
                <p>Egy kis szigeten élő állatfajok populációinak egyedszámát egy modell szerint (jó közelítéssel) a következő képlet adja meg:</p>
                <p>$$P(t) = \\frac{E}{1 + k \\cdot 2^{-ct}}$$</p>
                <p>A képletben $P(t)$ az adott faj populációjának egyedszáma a vizsgálat kezdetétől számított $t$ év elteltével, $E$, $k$ és $c$ pedig az adott faj populációjára jellemző pozitív állandók: $E$ a sziget eltartóképessége (a becsült maximális egyedszám, amit a sziget el tud tartani), $k$ a populáció kezdeti méretétől, $c$ pedig a populáció növekedési sebességétől függő állandó.</p>
                <ol type="a">
                    <li>Egy emlősfajra jellemző állandók értéke $k = 1,5$ és $c = 0,05$. Tudjuk, hogy a vizsgálat kezdetétől számított $8$ év elteltével $140$ egyedből áll a faj populációja. Határozza meg a szigetnek az erre az emlősfajra jellemző eltartóképességét! <em>(3 pont)</em></li>
                    <li>Egy rágcsálófaj esetén a sziget eltartóképessége $1500$ egyed. Határozza meg az erre a populációra jellemző $k$ és $c$ állandók értékét, ha a vizsgálat kezdetekor $200$, öt évvel később pedig $350$ egyedből állt a populáció! <em>(7 pont)</em></li>
                    <li>Igazolja, hogy egy populáció $P(t)$ egyedszáma a modell szerint soha nem haladhatja meg a sziget (adott populációra jellemző) eltartóképességét! <em>(4 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Behelyettesítve a megadott értékeket ($t = 8$, $k = 1,5$, $c = 0,05$, $P(8) = 140$):</p>
                <p>$$140 = \\frac{E}{1 + 1,5 \\cdot 2^{-0,05 \\cdot 8}} \\implies E = 140 \\cdot (1 + 1,5 \\cdot 2^{-0,4}) \\approx 299,29$$</p>
                <p>A sziget eltartóképessége erre az emlősfajra körülbelül $\\mathbf{299}$ (vagy $\\mathbf{300}$) egyed.</p>

                <p><strong>b)</strong> A vizsgálat kezdetekor ($t = 0$) az egyedszám $P(0) = 200$:</p>
                <p>$$200 = \\frac{1500}{1 + k \\cdot 2^{0}} = \\frac{1500}{1 + k} \\implies 1 + k = \\frac{1500}{200} = 7,5 \\implies \\mathbf{k = 6,5}$$</p>
                <p>Öt évvel később ($t = 5$) az egyedszám $P(5) = 350$:</p>
                <p>$$350 = \\frac{1500}{1 + 6,5 \\cdot 2^{-5c}} \\implies 1 + 6,5 \\cdot 2^{-5c} = \\frac{1500}{350} = \\frac{30}{7}$$</p>
                <p>$$6,5 \\cdot 2^{-5c} = \\frac{23}{7} \\implies 2^{-5c} = \\frac{46}{91} \\approx 0,5055$$</p>
                <p>Logaritmust véve:</p>
                <p>$$-5c = \\log_{2} \\frac{46}{91} = \\frac{\\lg \\frac{46}{91}}{\\lg 2} \\approx -0,9842 \\implies \\mathbf{c \\approx 0,197}$$</p>

                <p><strong>c)</strong> A modellben $E > 0$, $k > 0$ és $c > 0$, továbbá a $2$-es alapú exponenciális függvény értéke minden valós kitevőre pozitív ($2^{-ct} > 0$). Ebből következik, hogy:</p>
                <p>$$k \\cdot 2^{-ct} > 0 \\implies 1 + k \\cdot 2^{-ct} > 1$$</p>
                <p>Mivel egy pozitív $E$ számot $1$-nél nagyobb számmal osztunk, a hányados kisebb lesz $E$-nél:</p>
                <p>$$P(t) = \\frac{E}{1 + k \\cdot 2^{-ct}} < E$$</p>
                <p>Így a populáció egyedszáma a modell szerint soha nem haladhatja meg az eltartóképességet.</p>
            `
        },
    ],

    algebrai_kifejezesek_aranyossag_szazalekszamitas: [
        //Ide jönnek az Algebrai kifejezések arányosság százalékszámítás feladatok:
    ],

    egyenletek_es_egyenlotlensegek: [
        //Ide jönnek az Egyenletek és egyenlőtlenségek feladatok:
        {
            id: "2024-maj-emelt-01",
            year: 2024,
            season: "május",
            part: "I",
            problemNumber: 1,
            title: "2024. május – I. rész, 1. feladat",
            points: 14,

            subtopics: ["egyenletek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(6 pont)</em>
                        $$3 + \\log_{2}(x - 2) = \\log_{2}(2x + 8)$$
                    </li>
                </ol>
                <p>Adott az $f$ és a $g$ függvény:<br>
                    $f : \\mathbb{R} \\to \\mathbb{R}, \\quad f(x) = 2^{x - 3}$<br>
                    $g : \\mathbb{R} \\to \\mathbb{R}, \\quad g(x) = 2^{x} - 7$
                </p>
                <ol type="a" start="2">
                    <li>A két függvény grafikonját egy számítógépes programmal közös koordináta-rendszerben ábrázoltuk. Határozza meg a két grafikon metszéspontjának koordinátáit! <em>(5 pont)</em></li>
                </ol>
                <p>Legyen a $h$ függvény értelmezési tartománya az egyjegyű pozitív prímszámok halmaza, és legyen $h(x) = 2^{x - 3}$.</p>
                <ol type="a" start="3">
                    <li>Határozza meg a $h$ függvény inverzfüggvényének az értelmezési tartományát! <em>(3 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A logaritmus értelmezési tartománya miatt $x - 2 > 0$ és $2x + 8 > 0$, vagyis $x > 2$.</p>
                <p>Írjuk fel a $3$-at $2$-es alapú logaritmussal ($3 = \\log_{2} 8$), majd alkalmazzuk a logaritmusok összegére vonatkozó azonosságot:</p>
                <p>$$\\log_{2} 8 + \\log_{2}(x - 2) = \\log_{2}(2x + 8) \\implies \\log_{2}(8x - 16) = \\log_{2}(2x + 8)$$</p>
                <p>A logaritmusfüggvény szigorú monotonitása (kölcsönös egyértelműsége) miatt:</p>
                <p>$$8x - 16 = 2x + 8 \\implies 6x = 24 \\implies \\mathbf{x = 4}$$</p>
                <p>Mivel $4 > 2$ (és behelyettesítve $3 + \\log_{2} 2 = 4 = \\log_{2} 16$), a megoldás helyes.</p>

                <p><strong>b)</strong> A két függvénygrafikon metszéspontjának első koordinátájára teljesül az $f(x) = g(x)$ egyenlet:</p>
                <p>$$2^{x - 3} = 2^{x} - 7 \\implies \\frac{2^{x}}{8} = 2^{x} - 7 \\implies 2^{x} = 8 \\cdot 2^{x} - 56 \\implies 7 \\cdot 2^{x} = 56 \\implies 2^{x} = 8 \\implies x = 3$$</p>
                <p>A második koordináta: $y = f(3) = 2^{3 - 3} = 2^{0} = 1$ (és $g(3) = 2^{3} - 7 = 1$).</p>
                <p>A metszéspont koordinátái tehát: $\\mathbf{(3; 1)}$.</p>

                <p><strong>c)</strong> Az egyjegyű pozitív prímszámok halmaza $D_{h} = \\{2; 3; 5; 7\\}$. A $h$ függvény szigorúan monoton növekvő (kölcsönösen egyértelmű), ezért létezik inverze, és az inverzfüggvény értelmezési tartománya megegyezik $h$ értékkészletével:</p>
                <ul>
                    <li>$h(2) = 2^{-1} = 0,5$</li>
                    <li>$h(3) = 2^{0} = 1$</li>
                    <li>$h(5) = 2^{2} = 4$</li>
                    <li>$h(7) = 2^{4} = 16$</li>
                </ul>
                <p>A $h$ függvény inverzének értelmezési tartománya: $\\mathbf{\\{0,5;\\ 1;\\ 4;\\ 16\\}}$.</p>
            `
        },
        {
            id: "2025-maj-emelt-01",
            year: 2025,
            season: "május",
            part: "I",
            problemNumber: 1,
            title: "2025. május – I. rész, 1. feladat",
            points: 14,

            subtopics: ["egyenletek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <p>Egy cipőboltban novemberben három pár cipő összesen $45\\,000\\text{ Ft}$-ba került. Egy karácsonyi akció keretében, ha valaki három pár cipőt egyszerre vásárolt, akkor a legolcsóbbat $50\\%$, a második legolcsóbbat pedig $20\\%$ kedvezménnyel vehette meg (a legdrágább cipőre nem járt kedvezmény). Ebben az akcióban ugyanezért a három pár cipőért így összesen már csak $37\\,000\\text{ Ft}$-ot kellett fizetni.</p>
                <p>Karácsony elmúltával az akció véget ért, és a legolcsóbb cipő árát – a novemberi árához képest – $30\\%$-kal megemelték, így a három pár cipő ekkor összesen $48\\,000\\text{ Ft}$-ba került.</p>
                <ol type="a">
                    <li>Határozza meg mindhárom pár cipő novemberi árát! <em>(7 pont)</em></li>
                </ol>
                <p>Négy szám közül az első három szám egy számtani, az utolsó három szám pedig egy mértani sorozat egymást követő három tagja. Az első szám a $3$, a negyedik szám a $25$.</p>
                <ol type="a" start="2">
                    <li>Határozza meg a másik két számot! <em>(7 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Jelölje a három pár cipő novemberi árát növekvő sorrendben $x$, $y$ és $z$ ($x \\le y \\le z$, Ft-ban). A feladat szövege alapján felírható a következő egyenletrendszer:</p>
                <p>$$\\begin{cases} x + y + z = 45\\,000 \\\\ 0,5x + 0,8y + z = 37\\,000 \\\\ 1,3x + y + z = 48\\,000 \\end{cases}$$</p>
                <p>A harmadik egyenletből kivonva az elsőt: $0,3x = 3000 \\implies x = 10\\,000$.</p>
                <p>Az első egyenletből kivonva a másodikat: $0,5x + 0,2y = 8000$. Behelyettesítve $x = 10\\,000$-et: $5000 + 0,2y = 8000 \\implies 0,2y = 3000 \\implies y = 15\\,000$.</p>
                <p>Visszahelyettesítve az első egyenletbe: $10\\,000 + 15\\,000 + z = 45\\,000 \\implies z = 20\\,000$.</p>
                <p><strong>Ellenőrzés:</strong> $10\\,000 + 15\\,000 + 20\\,000 = 45\\,000\\text{ Ft}$; akcióban $5000 + 12\\,000 + 20\\,000 = 37\\,000\\text{ Ft}$; emelés után $13\\,000 + 15\\,000 + 20\\,000 = 48\\,000\\text{ Ft}$.</p>
                <p>A három pár cipő novemberi ára tehát $\\mathbf{10\\,000\\text{ Ft}}$, $\\mathbf{15\\,000\\text{ Ft}}$ és $\\mathbf{20\\,000\\text{ Ft}}$ volt.</p>

                <p><strong>b)</strong> Jelölje a számtani sorozat differenciáját $d$. Ekkor a négy szám rendre: $3$, $3 + d$, $3 + 2d$ és $25$.</p>
                <p>Mivel az utolsó három szám mértani sorozatot alkot ($3 + d \\neq 0$), a középső négyzete egyenlő a két szélső szorzatával:</p>
                <p>$$(3 + 2d)^{2} = 25(3 + d)$$</p>
                <p>$$9 + 12d + 4d^{2} = 75 + 25d \\implies 4d^{2} - 13d - 66 = 0$$</p>
                <p>A másodfokú egyenlet megoldásai: $d_{1} = 6$ és $d_{2} = -2,75$.</p>
                <ul>
                    <li>Ha $d_{1} = 6$, akkor a másik két szám: $3 + 6 = \\mathbf{9}$ és $3 + 12 = \\mathbf{15}$.</li>
                    <li>Ha $d_{2} = -2,75$, akkor a másik két szám: $3 - 2,75 = \\mathbf{0,25}$ és $3 - 5,5 = \\mathbf{-2,5}$.</li>
                </ul>
                <p><strong>Ellenőrzés:</strong> A $3, 9, 15$ számtani ($d = 6$), a $9, 15, 25$ mértani ($q = \\frac{5}{3}$) sorozat; a $3; 0,25; -2,5$ számtani ($d = -2,75$), a $0,25; -2,5; 25$ mértani ($q = -10$) sorozat.</p>
            `
        },
        {
            id: "2025-okt-emelt-01",
            year: 2025,
            season: "október",
            part: "I",
            problemNumber: 1,
            title: "2025. október – I. rész, 1. feladat",
            points: 13,

            subtopics: ["egyenletek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(6 pont)</em>
                        $$9^{x+1} + 78 \\cdot 3^{x-1} - 3 = 0$$
                    </li>
                    <li>A $\\{b_{n}\\}$ mértani sorozat második tagja $48$, ötödik tagja $162$. Határozza meg $n$ értékét úgy, hogy $b_{n} > 10\\,000\\,000$ teljesüljön! <em>(7 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A hatványozás azonosságait felhasználva írjuk át az egyenletet $3^{x}$ hatványaira:</p>
                <p>$$9 \\cdot 9^{x} + 78 \\cdot \\frac{3^{x}}{3} - 3 = 0 \\implies 9 \\cdot (3^{x})^{2} + 26 \\cdot 3^{x} - 3 = 0$$</p>
                <p>Bevezetve a $3^{x} = a$ ($a > 0$) új ismeretlent: $9a^{2} + 26a - 3 = 0$.</p>
                <p>A másodfokú egyenlet megoldásai: $a_{1} = \\frac{1}{9}$ és $a_{2} = -3$.</p>
                <ul>
                    <li>Ha $3^{x} = \\frac{1}{9} = 3^{-2}$, akkor $x = -2$.</li>
                    <li>A $3^{x} = -3$ egyenletnek nincs valós megoldása, mert $3^{x} > 0$.</li>
                </ul>
                <p><strong>Ellenőrzés:</strong> $9^{-2+1} + 78 \\cdot 3^{-2-1} - 3 = \\frac{1}{9} + \\frac{78}{27} - 3 = \\frac{1}{9} + \\frac{26}{9} - 3 = 3 - 3 = 0$. Az egyenlet megoldása: $\\mathbf{x = -2}$.</p>

                <p><strong>b)</strong> Jelölje $q$ a mértani sorozat hányadosát. Ekkor $b_{5} = b_{2} \\cdot q^{3}$, azaz:</p>
                <p>$$162 = 48 \\cdot q^{3} \\implies q^{3} = \\frac{162}{48} = \\frac{27}{8} \\implies q = \\frac{3}{2} = 1,5$$</p>
                <p>A sorozat első tagja: $b_{1} = \\frac{b_{2}}{q} = \\frac{48}{1,5} = 32$, így az $n$-edik tagja $b_{n} = 32 \\cdot 1,5^{n-1}$.</p>
                <p>A feltétel szerint megoldandó a következő egyenlőtlenség ($n \\in \\mathbb{Z}^{+}$):</p>
                <p>$$32 \\cdot 1,5^{n-1} > 10\\,000\\,000 \\implies 1,5^{n-1} > 312\\,500$$</p>
                <p>Mivel az $1,5$ alapú logaritmusfüggvény szigorúan monoton növekvő:</p>
                <p>$$n - 1 > \\log_{1,5} 312\\,500 = \\frac{\\lg 312\\,500}{\\lg 1,5} \\approx 31,202 \\implies n > 32,202$$</p>
                <p>Mivel $n$ pozitív egész szám, ezért $\\mathbf{n \\ge 33}$ ($n \\in \\mathbb{Z}^{+}$) esetén teljesül a feltétel.</p>
            `
        },
        {
            id: "2026-maj-emelt-01",
            year: 2026,
            season: "május",
            part: "I",
            problemNumber: 1,
            title: "2026. május – I. rész, 1. feladat",
            points: 14,

            subtopics: ["egyenletek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Oldja meg az alábbi egyenlőtlenségrendszert a valós számok halmazán! <em>(6 pont)</em>
                        $$\\begin{cases} x^{2} - 2x - 15 \\le (x - 2)^{2} \\\\ 2x^{2} - 9x - 18 \\ge 0 \\end{cases}$$
                    </li>
                    <li>A piacon $1\\text{ kg}$ alma és $1\\text{ kg}$ mandarin ára összesen $14$ peták. Döme $1\\text{ kg}$-mal több almát vásárolt, mint mandarint. Az almáért $21$, a mandarinért $20$ petákot fizetett. Hány $\\text{kg}$ almát vásárolt Döme, és hány petákba került $1\\text{ kg}$ alma? <em>(8 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Oldjuk meg külön-külön a két egyenlőtlenséget:</p>
                <ul>
                    <li>Az első egyenlőtlenségben felbontva a zárójelet: $x^{2} - 2x - 15 \\le x^{2} - 4x + 4$, rendezve $2x \\le 19$, amiből $x \\le 9,5$.</li>
                    <li>A második egyenlőtlenség bal oldalán álló $2x^{2} - 9x - 18 = 0$ másodfokú egyenlet gyökei: $x_{1} = -1,5$ és $x_{2} = 6$. Mivel a főegyüttható pozitív ($2 > 0$), a kifejezés értéke akkor nemnegatív, ha $x \\le -1,5$ vagy $x \\ge 6$.</li>
                </ul>
                <p>A két megoldáshalmaz metszetét véve az egyenlőtlenségrendszer megoldása:</p>
                <p>$$\\mathbf{x \\le -1,5 \\quad \\text{vagy} \\quad 6 \\le x \\le 9,5} \\qquad \\left(x \\in \\, ]-\\infty; -1,5] \\cup [6; 9,5]\\right)$$</p>

                <p><strong>b)</strong> Jelölje $x$ a vásárolt alma tömegét kilogrammban ($x > 1$). Ekkor Döme $(x - 1)\\text{ kg}$ mandarint vásárolt.</p>
                <p>Egy kilogramm alma ára $\\frac{21}{x}$ peták, egy kilogramm mandarin ára pedig $\\frac{20}{x - 1}$ peták. A szöveg alapján felírható egyenlet:</p>
                <p>$$\\frac{21}{x} + \\frac{20}{x - 1} = 14$$</p>
                <p>Mindkét oldalt szorozva a közös nevezővel ($x(x - 1) \\neq 0$):</p>
                <p>$$21(x - 1) + 20x = 14x(x - 1)$$</p>
                <p>$$41x - 21 = 14x^{2} - 14x \\implies 14x^{2} - 55x + 21 = 0$$</p>
                <p>A másodfokú egyenlet két gyöke: $x_{1} = 3,5$ és $x_{2} = \\frac{3}{7}$. Mivel $x > 1$, csak $x = 3,5$ felel meg.</p>
                <p>Így $1\\text{ kg}$ alma ára $\\frac{21}{3,5} = 6$ peták.</p>
                <p><strong>Ellenőrzés:</strong> $3,5\\text{ kg}$ alma ($6\\text{ peták/kg}$) és $2,5\\text{ kg}$ mandarin ($8\\text{ peták/kg}$) ára összesen $6 + 8 = 14$ peták, a fizetett összegek pedig $3,5 \\cdot 6 = 21$ és $2,5 \\cdot 8 = 20$ peták.</p>
                <p>Döme tehát $\\mathbf{3,5\\text{ kg}}$ almát vásárolt, és $1\\text{ kg}$ alma $\\mathbf{6}$ petákba került.</p>
            `
        },
        {
            id: "2026-okt-emelt-01",
            year: 2026,
            season: "október",
            part: "I",
            problemNumber: 1,
            title: "2026. október – I. rész, 1. feladat",
            points: 13,

            subtopics: ["egyenletek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(6 pont)</em>
                        $$4^{x} - 10 \\cdot 2^{x-1} = 24$$
                    </li>
                    <li>Oldja meg az alábbi egyenletet a $[0; \\pi]$ intervallumon! <em>(7 pont)</em>
                        $$\\left(\\frac{1}{2} - \\cos x\\right) \\cdot \\sin 2x = 0$$
                    </li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> A hatványozás azonosságait felhasználva átírjuk az egyenletet:</p>
                <p>$$(2^{x})^{2} - 10 \\cdot \\frac{2^{x}}{2} = 24$$</p>
                <p>A $2^{x} = a$ új ismeretlent bevezetve ($a > 0$) és az egyenletet rendezve:</p>
                <p>$$a^{2} - 5a - 24 = 0$$</p>
                <p>A másodfokú egyenlet megoldásai: $a_{1} = 8$ és $a_{2} = -3$.</p>
                <ul>
                    <li>Ha $2^{x} = 8$, akkor az exponenciális függvény szigorú monotonitása (kölcsönös egyértelműsége) miatt $x = 3$.</li>
                    <li>A $2^{x} = -3$ egyenletnek nincs valós megoldása, mert $2^{x} > 0$ minden $x \\in \\mathbb{R}$ esetén.</li>
                </ul>
                <p><strong>Ellenőrzés:</strong> $4^{3} - 10 \\cdot 2^{3-1} = 64 - 10 \\cdot 4 = 24$, az egyenlet teljesül. Az egyenlet egyetlen valós megoldása: $\\mathbf{x = 3}$.</p>

                <p><strong>b)</strong> Egy szorzat akkor és csak akkor $0$, ha valamelyik tényezője $0$, így két esetet vizsgálunk:</p>
                <ul>
                    <li>Ha $\\frac{1}{2} - \\cos x = 0$, akkor $\\cos x = \\frac{1}{2}$. A megadott $[0; \\pi]$ intervallumon ennek egyetlen megoldása $x = \\frac{\\pi}{3}$.</li>
                    <li>Ha $\\sin 2x = 0$, akkor $2x = k \\cdot \\pi$, azaz $x = k \\cdot \\frac{\\pi}{2}$ ($k \\in \\mathbb{Z}$). A $[0; \\pi]$ intervallumba eső megoldások ($k = 0, 1, 2$ esetén): $x = 0$, $x = \\frac{\\pi}{2}$ és $x = \\pi$.</li>
                </ul>
                <p>Az egyenlet megoldásai a $[0; \\pi]$ intervallumon: $\\mathbf{x_{1} = 0}$, $\\mathbf{x_{2} = \\frac{\\pi}{3}}$, $\\mathbf{x_{3} = \\frac{\\pi}{2}}$, $\\mathbf{x_{4} = \\pi}$.</p>
            `
        },
    ],

    kozepertekek_es_egyenlotlensegek: [
        //Ide jönnek a Középérték és egyenlőtlenségek feladatok:
        {
            id: "2026-okt-emelt-06",
            year: 2026,
            season: "október",
            part: "II",
            problemNumber: 6,
            title: "2026. október – II. rész, 6. feladat",
            points: 16,

            subtopics: ["kozepertekek_es_egyenlotlensegek"],
            image: null,

            statementHtml: `
                <ol type="a">
                    <li>Legyenek $a$ és $b$ pozitív valós számok. Határozza meg az alábbi állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! <em>(2 pont)</em><br>
                    <em>Ha $a$ és $b$ mértani közepe egész szám, akkor a két szám számtani közepe is egész szám.</em></li>
                    <li>A $c$ és $d$ pozitív egész számok mértani közepe $\\sqrt{392}$. Hány ilyen $(c; d)$ számpár létezik, ha $c \\le d$? <em>(3 pont)</em></li>
                    <li>Hány olyan $100$-nál kisebb pozitív egész szám van, amelynek a $12$-vel vett mértani közepe egész szám? <em>(5 pont)</em></li>
                    <li>Két pozitív valós szám számtani közepe $9$, harmonikus közepük pedig $6,75$. Határozza meg ezt a két számot! (Az $x$ és $y$ pozitív számok harmonikus közepe írható így is: $\\frac{2xy}{x+y}$.) <em>(6 pont)</em></li>
                </ol>
            `,
            solutionHtml: `
                <p><strong>a)</strong> Az állítás <strong>hamis</strong>.</p>
                <p><strong>Ellenpélda:</strong> Legyen $a = 1$ és $b = 4$. Ekkor a mértani közepük $\\sqrt{1 \\cdot 4} = 2$ (egész szám), viszont a számtani közepük $\\frac{1 + 4}{2} = 2,5$, ami nem egész szám.</p>

                <p><strong>b)</strong> A feltétel szerint $\\sqrt{c \\cdot d} = \\sqrt{392}$, azaz $c \\cdot d = 392$.</p>
                <p>A $392$ prímtényezős felbontása: $392 = 8 \\cdot 49 = 2^{3} \\cdot 7^{2}$.</p>
                <p>Így a $392$-nek $(3 + 1)(2 + 1) = 12$ pozitív osztója van. Mivel $392$ nem négyzetszám, az osztói $6$ különböző $(c; d)$ osztópárt alkotnak ($c < d$): $(1; 392)$, $(2; 196)$, $(4; 98)$, $(7; 56)$, $(8; 49)$, $(14; 28)$.</p>
                <p>Tehát $\\mathbf{6}$ ilyen számpár létezik.</p>

                <p><strong>c)</strong> Két pozitív egész szám mértani közepe akkor és csak akkor egész szám, ha a szorzatuk négyzetszám (vagyis prímtényezős felbontásában minden kitevő páros).</p>
                <p>Mivel $12 = 2^{2} \\cdot 3$, a keresett $n$ pozitív egész szám akkor ad négyzetszámot $12$-vel szorozva, ha $n = 3 \\cdot a^{2}$ alakú ($a \\in \\mathbb{Z}^{+}$).</p>
                <p>A feltétel szerint $3a^{2} < 100$, amiből $a^{2} < 33,\\dot{3}$.</p>
                <p>Ennek $5$ pozitív egész szám tesz eleget: $a \\in \\{1; 2; 3; 4; 5\\}$ (a megfelelő számok rendre $3, 12, 27, 48, 75$). Tehát összesen $\\mathbf{5}$ ilyen szám van.</p>

                <p><strong>d)</strong> Jelölje a két számot $x$ és $y$. A számtani közepükből adódóan:</p>
                <p>$$\\frac{x + y}{2} = 9 \\implies x + y = 18$$</p>
                <p>A harmonikus közepükre vonatkozó képlet alapján:</p>
                <p>$$\\frac{2xy}{x + y} = 6,75 \\implies \\frac{2xy}{18} = 6,75 \\implies xy = 60,75$$</p>
                <p>Mivel $y = 18 - x$, behelyettesítve kapjuk az $x(18 - x) = 60,75$ egyenletet, amelyet nullára rendezve:</p>
                <p>$$x^{2} - 18x + 60,75 = 0$$</p>
                <p>A másodfokú egyenlet gyökei: $x_{1} = 13,5$ és $x_{2} = 4,5$, amelyekből $y_{1} = 4,5$ és $y_{2} = 13,5$.</p>
                <p><strong>Ellenőrzés:</strong> $\\frac{4,5 + 13,5}{2} = 9$ és $\\frac{2 \\cdot 4,5 \\cdot 13,5}{4,5 + 13,5} = \\frac{121,5}{18} = 6,75$. A keresett két szám a $\\mathbf{4,5}$ és a $\\mathbf{13,5}$.</p>
            `
        },
    ],
};