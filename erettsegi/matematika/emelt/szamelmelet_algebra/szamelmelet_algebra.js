const TOPIC_PROBLEMS = {
szamelmelet_es_szamrendszerek: [
//Ide jönnek a Számelmélet és számrendszerek feladatok:
{
id: "2019-maj-emelt-09",
year: 2019,
season: "május",
part: "II",
problemNumber: 9,
title: "2019. május – II. rész, 9. feladat",
points: 16,

subtopics: ["szamelmelet_es_szamrendszerek", "halmazok", "sorozatok_es_penzugyi_matematika", "matematikai_logika_es_bizonyitasok"],
image: null,

statementHtml: `
<ol type="a">
<li>Hány olyan $1000$-nél kisebb $p$ pozitív egész szám van, amelyre a $p$ és a $42$ relatív prímek? <em>(6 pont)</em></li>
</ol>
<p>Az alábbi táblázatban egy végtelen szorzótábla részletét látjuk.</p>
<div style="overflow-x: auto; margin: 12px 0;">
<table style="border-collapse: collapse; margin: 0 auto; text-align: center; font-size: 0.95em;">
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$1$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$2$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$3$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$4$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$5$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$6$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$7$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$8$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$9$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$10$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$\\dots$</td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$2$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$4$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$6$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$8$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$10$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$12$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$14$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$16$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$18$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$20$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$3$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$6$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$9$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$12$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$15$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$18$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$21$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$24$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$27$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$30$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$4$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$8$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$12$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$16$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$20$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$24$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$28$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$32$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$36$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$40$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$5$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$10$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$15$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$20$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$25$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$30$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$35$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$40$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$45$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$50$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$6$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$12$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$18$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$24$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$30$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$36$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$42$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$48$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$54$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$60$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$7$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$14$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$21$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$28$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$35$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$42$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$49$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$56$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$63$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$70$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$8$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$16$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$24$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$32$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$40$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$48$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$56$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$64$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$72$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$80$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$9$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$18$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$27$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$36$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$45$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$54$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$63$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$72$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$81$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$90$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$10$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$20$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$30$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$40$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$50$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$60$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$70$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$80$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$90$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px; background: rgba(128,128,128,0.2);">$100$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
</tr>
<tr>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$\\dots$</td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;"></td>
<td style="border: 1px solid currentColor; padding: 4px 8px;">$\\dots$</td>
</tr>
</table>
</div>
<p>A fehér, illetve szürke színű „L alakú” sávokban lévő számok összege:<br>
$L_1 = 1$,<br>
$L_2 = 2 + 4 + 2 = 8$,<br>
$L_3 = 3 + 6 + 9 + 6 + 3 = 27$, $\dots$</p>
<ol type="a" start="2">
<li>Igazolja, hogy $L_n = n^3$! <em>(4 pont)</em></li>
<li>Igazolja, hogy az első $n$ pozitív köbszám összege<br>
$$K_n = 1^3 + 2^3 + 3^3 + \\dots + n^3 = \\left(\\frac{n(n + 1)}{2}\\right)^2.$$ <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Mivel $42 = 2 \\cdot 3 \\cdot 7$, egy $p$ pozitív egész szám pontosan akkor relatív prím a $42$-höz, ha nem osztható sem $2$-vel, sem $3$-mal, sem $7$-tel. Az $1$-től $999$-ig terjedő egész számok között:</p>
<ul>
<li>$2$-vel osztható: $\\lfloor \\frac{999}{2} \\rfloor = 499$ db; $3$-mal osztható: $\\lfloor \\frac{999}{3} \\rfloor = 333$ db; $7$-tel osztható: $\\lfloor \\frac{999}{7} \\rfloor = 142$ db;</li>
<li>$6$-tal osztható: $\\lfloor \\frac{999}{6} \\rfloor = 166$ db; $14$-gyel osztható: $\\lfloor \\frac{999}{14} \\rfloor = 71$ db; $21$-gyel osztható: $\\lfloor \\frac{999}{21} \\rfloor = 47$ db;</li>
<li>$42$-vel osztható: $\\lfloor \\frac{999}{42} \\rfloor = 23$ db.</li>
</ul>
<p>A logikai szitaformula alapján a $42$-höz relatív prím számok darabszáma:</p>
$$999 - (499 + 333 + 142) + (166 + 71 + 47) - 23 = 999 - 974 + 284 - 23 = \\mathbf{286}$$

<p><strong>b)</strong> Az $n$-edik „L alakú” sávban az $n$-edik oszlop első $n$ eleme ($n, 2n, \\dots, n^2$) és az $n$-edik sor első $n - 1$ eleme ($n, 2n, \\dots, (n - 1)n$) szerepel. Összegük:</p>
$$L_n = n \\cdot \\big(2 \\cdot (1 + 2 + \\dots + (n - 1)) + n\\big) = n \\cdot \\left(2 \\cdot \\frac{(n - 1)n}{2} + n\\right) = n \\cdot (n^2 - n + n) = \\mathbf{n^3}$$

<p><strong>c)</strong> <strong>Teljes indukciós bizonyítás:</strong></p>
<ul>
<li><strong>Kezdő lépés ($n = 1$):</strong> $K_1 = 1^3 = 1$, és $\\left(\\frac{1 \\cdot 2}{2}\\right)^2 = 1^2 = 1$, az állítás igaz.</li>
<li><strong>Indukciós lépés:</strong> Tegyük fel, hogy valamely $m \\in \\mathbb{Z}^+$ számra $K_m = 1^3 + 2^3 + \\dots + m^3 = \\left(\\frac{m(m + 1)}{2}\\right)^2$. Ekkor $m + 1$-re:
$$K_{m + 1} = K_m + (m + 1)^3 = \\left(\\frac{m(m + 1)}{2}\\right)^2 + (m + 1)^3 = (m + 1)^2 \\left(\\frac{m^2}{4} + m + 1\\right)$$
$$K_{m + 1} = (m + 1)^2 \\cdot \\frac{m^2 + 4m + 4}{4} = (m + 1)^2 \\cdot \\frac{(m + 2)^2}{4} = \\left(\\frac{(m + 1)(m + 2)}{2}\\right)^2$$
</li>
</ul>
<p>Az állítás tehát minden pozitív egész $n$-re igaz.</p>
`
},
{
id: "2021-okt-emelt-03",
year: 2021,
season: "október",
part: "I",
problemNumber: 3,
title: "2021. október – I. rész, 3. feladat",
points: 14,

subtopics: ["szamelmelet_es_szamrendszerek", "halmazok", "valoszinusegszamitas"],
image: null,

statementHtml: `
<ol type="a">
<li>Hány olyan pozitív háromjegyű szám van a tízes számrendszerben, amely a $8$ és a $9$ számok közül legalább az egyikkel osztható? <em>(7 pont)</em></li>
<li>A $8$-as számrendszerben háromjegyű pozitív egész számok közül véletlenszerűen kiválasztunk egyet. Mennyi a valószínűsége annak, hogy a kiválasztott szám a $9$-es számrendszerben is háromjegyű? <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A pozitív háromjegyű számok a $100$-tól $999$-ig terjedő egész számok ($900$ darab szám).</p>
<ul>
<li>A legkisebb $8$-cal osztható háromjegyű szám a $13 \\cdot 8 = 104$, a legnagyobb a $124 \\cdot 8 = 992$. Ezek száma: $\\frac{992 - 104}{8} + 1 = 112$.</li>
<li>A $900$ darab egymást követő háromjegyű egész szám között pontosan $\\frac{900}{9} = 100$ darab $9$-cel osztható szám van (a $12 \\cdot 9 = 108$-tól a $111 \\cdot 9 = 999$-ig).</li>
<li>A $8$-cal és $9$-cel is osztható számok pontosan a $[8; 9] = 72$-vel osztható számok. A legkisebb ilyen háromjegyű szám a $2 \\cdot 72 = 144$, a legnagyobb a $13 \\cdot 72 = 936$, így ezek száma: $13 - 2 + 1 = 12$.</li>
</ul>
<p>A szitaformula alapján a $8$-cal vagy $9$-cel osztható háromjegyű számok száma:</p>
$$112 + 100 - 12 = \\mathbf{200}$$

<p><strong>b)</strong> A $8$-as számrendszerben a legkisebb háromjegyű pozitív egész szám a $100_8 = 8^2 = 64$, a legnagyobb pedig a $777_8 = 8^3 - 1 = 511$. Az összes eset száma tehát:</p>
$$511 - 64 + 1 = 448$$
<p>(Másrészt az első számjegy $7$-féle, a második és a harmadik $8$-$8$-féle lehet, így $7 \\cdot 8 \\cdot 8 = 448$ szám van.)</p>
<p>A $9$-es számrendszerben a legkisebb háromjegyű szám a $100_9 = 9^2 = 81$, a legnagyobb pedig a $888_9 = 9^3 - 1 = 728$. Mivel $511 < 728$, a $8$-as számrendszerbeli háromjegyű számok közül pontosan a $81$-től $511$-ig terjedő egészek háromjegyűek a $9$-es számrendszerben is. A kedvező esetek száma:</p>
$$511 - 81 + 1 = 431$$
<p>A keresett valószínűség:</p>
$$P = \\frac{431}{448} \\approx \\mathbf{0{,}962}$$
`
},
{
id: "2020-okt-emelt-03",
year: 2020,
season: "október",
part: "I",
problemNumber: 3,
title: "2020. október – I. rész, 3. feladat",
points: 11,

subtopics: ["szamelmelet_es_szamrendszerek", "egyenletek_es_egyenlotlensegek", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>Van néhány dobozunk és valahány érménk. Ha minden dobozba egy érmét teszünk, akkor $m$ darab érme kimarad. Ha minden dobozba pontosan $m\\text{ db}$ érmét akarunk tenni, akkor $m$ dobozba nem jut érme ($m \\ne 1$).</p>
<ol type="a">
<li>Hány érménk lehet, ha a dobozok száma $6$? <em>(6 pont)</em></li>
</ol>
<p>Egy dobozban több ezer érme van, amelyek $3\\%$-a hibás. Az érmék közül véletlenszerűen kiválasztunk $80$-at. (Az érmék nagy száma és az alacsony hibaszázalék miatt a kiválasztás visszatevéses mintavétellel is modellezhető.)</p>
<ol type="a" start="2">
<li>Mennyi annak a valószínűsége, hogy legfeljebb $2$ hibás érme lesz a kiválasztott érmék között? <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelölje az érmék számát $e$ ($m \\in \\mathbb{N}^+$, $m \\ne 1$, $m < 6$). A feladat feltételei alapján kétféleképpen is felírhatjuk az érmék számát:</p>
<ul>
<li>Egyrészt $e = 6 + m$.</li>
<li>Másrészt $(6 - m)$ dobozba kerül egyenként $m$ érme, így $e = (6 - m)m$.</li>
</ul>
<p>A két kifejezést egyenlővé téve:</p>
$$6 + m = (6 - m)m \\implies 6 + m = 6m - m^2 \\implies m^2 - 5m + 6 = 0$$
<p>A másodfokú egyenlet megoldásai $m_1 = 2$ és $m_2 = 3$ (mindkettő teljesíti az $1 < m < 6$ feltételt). Így az érmék száma $e_1 = 6 + 2 = \\mathbf{8}$ vagy $e_2 = 6 + 3 = \\mathbf{9}$ lehet.</p>

<p><strong>b)</strong> A visszatevéses mintavétel miatt a kiválasztott hibás érmék száma $n = 80$, $p = 0{,}03$ paraméterű binomiális eloszlást követ. Annak valószínűsége, hogy legfeljebb $2$ hibás érme van a mintában ($0$, $1$ vagy $2$ hibás):</p>
$$P(X \\le 2) = P(X = 0) + P(X = 1) + P(X = 2)$$
$$P(X \\le 2) = \\binom{80}{0} \\cdot 0{,}97^{80} + \\binom{80}{1} \\cdot 0{,}03^1 \\cdot 0{,}97^{79} + \\binom{80}{2} \\cdot 0{,}03^2 \\cdot 0{,}97^{78}$$
$$P(X \\le 2) \\approx 0{,}0874 + 0{,}2163 + 0{,}2643 = 0{,}568 \\approx \\mathbf{0{,}567}$$
`
},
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
{
id: "2021-okt-emelt-02",
year: 2021,
season: "október",
part: "I",
problemNumber: 2,
title: "2021. október – I. rész, 2. feladat",
points: 9,

subtopics: ["algebrai_kifejezesek_aranyossag_szazalekszamitas", "egyenletek_es_egyenlotlensegek"],
image: null,

statementHtml: `
<p>Margiték autójában a fedélzeti számítógép kiszámítja, hogy az autó üzemanyagtartályában lévő benzin még hány kilométer megtételéhez elegendő. Nevezzük ezt <em>hátralévő távolságnak</em>. A számításhoz a gép a legutolsó tankolás óta mért átlagos fogyasztást veszi alapul, és úgy számol, hogy az autó a jövőben is ezzel az átlagfogyasztással fog haladni.</p>
<p>A legutóbbi tankolás alkalmával teletöltötték az autó üzemanyagtartályát, így $45$ liter benzin volt benne. A tankolás óta éppen $200$ kilométert tettek meg a városban, ekkor az autó átlagfogyasztása $10$ liter volt $100$ kilométerenként.</p>
<ol type="a">
<li>Számítsa ki a városi autózás után a hátralévő távolságot! <em>(3 pont)</em></li>
</ol>
<p>A $200$ kilométeres városi autóhasználatot követően Margiték egynapos autós kirándulást tettek vidéken, ezalatt összesen $100$ kilométert autóztak (újabb tankolás nélkül). A kirándulás végén a kijelző alapján $200$ kilométerre elegendő benzin maradt, azaz ennyi lett a hátralévő távolság.</p>
<ol type="a" start="2">
<li>Mennyi volt az autó $100\\text{ km}$-re vonatkozó átlagfogyasztása a kirándulás során? <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A $200\\text{ km}$-es városi úton $2 \\cdot 10 = 20$ liter benzint fogyasztott az autó, így a tartályban $45 - 20 = 25$ liter benzin maradt.</p>
<p>A $10\\text{ liter}/100\\text{ km}$-es átlagfogyasztással számolva a hátralévő távolság:</p>
$$\\frac{25}{10} \\cdot 100 = \\mathbf{250\\text{ km.}}$$

<p><strong>b)</strong> A kirándulás végére összesen $200 + 100 = 300\\text{ km}$-t tettek meg, és a kijelző szerint még $200\\text{ km}$-re elegendő benzin maradt, tehát a gép szerint a teljes $45$ literes tank $300 + 200 = 500\\text{ km}$-re elegendő.</p>
<p>Így a teljes $300\\text{ km}$-es útra vetített átlagfogyasztás:</p>
$$\\frac{45}{500} \\cdot 100 = 9\\text{ liter}/100\\text{ km.}$$
<p>Ezért az első $300\\text{ km}$-en összesen $3 \\cdot 9 = 27$ liter benzin fogyott. Mivel a városi $200\\text{ km}$-en $20$ liter fogyott, a $100\\text{ km}$-es kirándulás során $27 - 20 = 7$ liter benzin fogyott el.</p>
<p>Az autó átlagfogyasztása a kirándulás során tehát $\\mathbf{7\\text{ liter}/100\\text{ km}}$ volt.</p>
`
},
{
id: "2019-okt-emelt-03",
year: 2019,
season: "október",
part: "I",
problemNumber: 3,
title: "2019. október – I. rész, 3. feladat",
points: 13,

subtopics: ["algebrai_kifejezesek_aranyossag_szazalekszamitas", "valoszinusegszamitas", "kombinatorika"],
image: null,

statementHtml: `
<p>A $p, q, r$ pozitív számok összege $180$. Tudjuk továbbá, hogy $p : q = 7 : 8$ és $r : p = 5 : 3$.</p>
<ol type="a">
<li>Határozza meg ezeket a számokat! <em>(6 pont)</em></li>
</ol>
<p>A $H$ halmaz az első $90$ pozitív egész szám halmaza. $H$-ból véletlenszerűen kiválasztunk két különböző számot.</p>
<ol type="a" start="2">
<li>Határozza meg annak a valószínűségét, hogy a két kiválasztott szám egy derékszögű háromszög (fokban mért) valamelyik két szöge! <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A megadott arányokból fejezzük ki $q$-t és $r$-et $p$ segítségével:</p>
$$q = \\frac{8}{7}p \\quad \\text{és} \\quad r = \\frac{5}{3}p$$
<p>Helyettesítsük be ezeket a $p + q + r = 180$ összefüggésbe:</p>
$$p + \\frac{8}{7}p + \\frac{5}{3}p = 180 \\implies \\frac{21 + 24 + 35}{21}p = 180 \\implies \\frac{80}{21}p = 180$$
<p>Ebből $p = \\frac{180 \\cdot 21}{80} = \\frac{189}{4} = \\mathbf{47{,}25}$, továbbá:</p>
$$q = \\frac{8}{7} \\cdot \\frac{189}{4} = \\mathbf{54} \\quad \\text{és} \\quad r = \\frac{5}{3} \\cdot \\frac{189}{4} = \\frac{315}{4} = \\mathbf{78{,}75}$$

<p><strong>b)</strong> A $90$ elemű $H$ halmazból két különböző számot $\\binom{90}{2} = \\frac{90 \\cdot 89}{2} = 4005$-féleképpen választhatunk ki.</p>
<p>Két különböző egész szám pontosan akkor lehet egy derékszögű háromszög két szöge, ha:</p>
<ul>
<li>az egyik kiválasztott szám a $90$, a másik pedig bármelyik a maradék $89$ szám közül: ez $\\mathbf{89}$ kedvező eset;</li>
<li>vagy egyik szám sem a $90$, és a két hegyesszög összege $90$ ($1 + 89, \\; 2 + 88, \\; \\dots, \\; 44 + 46$; a $45$ önmagával adna $90$-et, de két különböző számot húzunk): ez $\\mathbf{44}$ kedvező eset.</li>
</ul>
<p>A kedvező esetek száma összesen $89 + 44 = 133$, így a keresett valószínűség:</p>
$$P = \\frac{133}{4005} \\approx \\mathbf{0{,}0332} \\quad (3{,}32\\%)$$
`
},
{
id: "2020-maj-emelt-08",
year: 2020,
season: "május",
part: "II",
problemNumber: 8,
title: "2020. május – II. rész, 8. feladat",
points: 16,

subtopics: ["algebrai_kifejezesek_aranyossag_szazalekszamitas", "egyenletek_es_egyenlotlensegek", "valoszinusegszamitas"],
image: null,

statementHtml: `
<p>Egy étteremben (hatósági engedély birtokában) az érvényes általános forgalmi adótól (áfa) kismértékben eltérő adókulcsok alkalmazásának hatását vizsgálták az ételek és italok fogyasztására nézve. Az ételek esetében $4\\%$, az italok esetében $30\\%$ áfát adtak hozzá a nettó árhoz, és az így kapott bruttó árat kellett a vendégnek kifizetnie.</p>
<p>A kísérlet első napján az új számítógépes program hibája miatt a számlán éppen fordítva adták a nettó árakhoz az áfát: az ételek nettó árához $30\\%$-ot, az italok nettó árához pedig $4\\%$-ot számoltak hozzá, és ez a számlán is így, hibásan jelent meg.</p>
<p>Egy család ebben a vendéglőben ebédelt, és a hibás program miatt $8710\\text{ Ft}$-os számlát kapott. A hibát észrevették, így végül a helyes összeget, $7670\\text{ Ft}$-ot kellett kifizetniük.</p>
<ol type="a">
<li>Hány forint volt az elfogyasztott ételek, és hány forint volt az elfogyasztott italok helyes bruttó ára? <em>(7 pont)</em></li>
</ol>
<p>Egy másik étteremben $12$ és $14$ óra között $3900\\text{ Ft}$ befizetéséért annyit eszik és iszik a vendég, amennyit szeretne.</p>
<p>A befizetendő összeget egy előzetes felmérés alapján állapították meg. A felmérés során minden vendég esetén összeadták az elfogyasztott étel és ital árát az adott fogyasztáshoz tartozó összes egyéb költséggel. Az összesített költségek alapján osztályokba sorolták a vendégeket aszerint, hogy az étteremnek hány forintjába kerültek.</p>
<p>Az alábbi táblázat mutatja a felmérés eredményét. A táblázat első sorában az osztályközepek láthatók.</p>
<div style="overflow-x: auto; margin: 12px 0;">
<table style="border-collapse: collapse; margin: 0 auto; text-align: center;">
<tr>
<th style="border: 1px solid currentColor; padding: 6px 10px;">fejenként ennyi Ft-ba került az étteremnek</th>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$1000$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$1900$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$2800$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$3600$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$4400$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$5200$</td>
</tr>
<tr>
<th style="border: 1px solid currentColor; padding: 6px 10px;">a vendégek ennyi $\\%$-a</th>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$10$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$20$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$25$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$30$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$10$</td>
<td style="border: 1px solid currentColor; padding: 6px 10px;">$5$</td>
</tr>
</table>
</div>
<ol type="a" start="2">
<li>A felmérés eredményét felhasználva számítsa ki, hogy ennek az étteremnek $1000$ vendég esetén mekkora a várható haszna! <em>(3 pont)</em></li>
<li>A fenti táblázat értékeivel számolva mennyi a valószínűsége, hogy két (ebédre betérő) vendég együttes fogyasztása veszteséget jelent az étteremnek?<br>
(A táblázatba foglalt információkat tekinthetjük úgy, hogy egy véletlenszerűen betérő vendég esetén pl. $0{,}25$ annak a valószínűsége, hogy a vendég $2800\\text{ Ft}$-ba kerül az étteremnek.) <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelölje az elfogyasztott ételek nettó árát $x\\text{ Ft}$, az italok nettó árát pedig $y\\text{ Ft}$. A feladat szövege alapján az alábbi egyenletrendszert írhatjuk fel:</p>
$$\\begin{cases} 1{,}3x + 1{,}04y = 8710 \\\\ 1{,}04x + 1{,}3y = 7670 \\end{cases}$$
<p>Adjuk össze a két egyenletet:</p>
$$2{,}34(x + y) = 16\\,380 \\implies x + y = 7000$$
<p>Vonjuk ki a második egyenletet az elsőből:</p>
$$0{,}26(x - y) = 1040 \\implies x - y = 4000$$
<p>A két egyszerűsített egyenletet összeadva $2x = 11\\,000 \\implies x = 5500\\text{ Ft}$, és $y = 7000 - 5500 = 1500\\text{ Ft}$.</p>
<p>Ebből a helyes bruttó árak:</p>
<ul>
<li>Ételek helyes bruttó ára: $5500 \\cdot 1{,}04 = \\mathbf{5720\\text{ Ft}}$;</li>
<li>Italok helyes bruttó ára: $1500 \\cdot 1{,}3 = \\mathbf{1950\\text{ Ft}}$.</li>
</ul>

<p><strong>b)</strong> Az $1000$ vendég által befizetett összeg $1000 \\cdot 3900 = 3\\,900\\,000\\text{ Ft}$. Az étterem várható összes költsége $1000$ vendég esetén:</p>
$$100 \\cdot 1000 + 200 \\cdot 1900 + 250 \\cdot 2800 + 300 \\cdot 3600 + 100 \\cdot 4400 + 50 \\cdot 5200 = 2\\,960\\,000\\text{ Ft}$$
<p>Az étterem várható haszna $1000$ vendég esetén:</p>
$$3\\,900\\,000 - 2\\,960\\,000 = \\mathbf{940\\,000\\text{ Ft}}$$

<p><strong>c)</strong> Két vendég összesen $2 \\cdot 3900 = 7800\\text{ Ft}$-ot fizet be, így az étteremnek pontosan akkor lesz vesztesége rajtuk, ha a két vendég együttes költsége meghaladja a $7800\\text{ Ft}$-ot.</p>
<p>A lehetséges veszteséges párosítások és valószínűségeik (a sorrendet is figyelembe véve):</p>
<ul>
<li>$(5200; 5200)$: $0{,}05 \\cdot 0{,}05 = 0{,}0025$;</li>
<li>$(5200; 4400)$ vagy $(4400; 5200)$: $2 \\cdot 0{,}05 \\cdot 0{,}10 = 0{,}01$;</li>
<li>$(5200; 3600)$ vagy $(3600; 5200)$: $2 \\cdot 0{,}05 \\cdot 0{,}30 = 0{,}03$;</li>
<li>$(5200; 2800)$ vagy $(2800; 5200)$: $2 \\cdot 0{,}05 \\cdot 0{,}25 = 0{,}025$;</li>
<li>$(4400; 4400)$: $0{,}10 \\cdot 0{,}10 = 0{,}01$;</li>
<li>$(4400; 3600)$ vagy $(3600; 4400)$: $2 \\cdot 0{,}10 \\cdot 0{,}30 = 0{,}06$.</li>
</ul>
<p>A keresett valószínűség ezen hat egymást kizáró eset valószínűségének összege:</p>
$$P = 0{,}0025 + 0{,}01 + 0{,}03 + 0{,}025 + 0{,}01 + 0{,}06 = \\mathbf{0{,}1375}$$
`
},
],

egyenletek_es_egyenlotlensegek: [
//Ide jönnek az Egyenletek és egyenlőtlenségek feladatok:
{
id: "2019-maj-emelt-03",
year: 2019,
season: "május",
part: "I",
problemNumber: 3,
title: "2019. május – I. rész, 3. feladat",
points: 13,

subtopics: ["egyenletek_es_egyenlotlensegek", "valos_szamok_hatvany_gyok_logaritmus"],
image: null,

statementHtml: `
<p>Oldja meg az alábbi egyenleteket a valós számok halmazán!</p>
<ol type="a">
<li>$\\left(\\frac{1}{3}\\right)^{2x + 1} + \\left(\\frac{1}{9}\\right)^{x + 1} = 324$ <em>(6 pont)</em></li>
<li>$\\sqrt{6x - 24} = \\sqrt{2x - 7} - 1$ <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Alkalmazzuk a hatványozás azonosságait, és hozzuk közös alapra a bal oldali hatványokat ($\\left(\\frac{1}{3}\\right)^{2x} = \\left(\\frac{1}{9}\\right)^x$):</p>
$$\\frac{1}{3} \\cdot \\left(\\frac{1}{3}\\right)^{2x} + \\frac{1}{9} \\cdot \\left(\\frac{1}{9}\\right)^x = 324 \\implies \\left(\\frac{1}{3} + \\frac{1}{9}\\right) \\cdot \\left(\\frac{1}{9}\\right)^x = 324$$
$$\\frac{4}{9} \\cdot \\left(\\frac{1}{9}\\right)^x = 324 \\implies \\left(\\frac{1}{9}\\right)^x = 324 \\cdot \\frac{9}{4} = 729$$
<p>Mivel $729 = 9^3 = \\left(\\frac{1}{9}\\right)^{-3}$, az exponenciális függvény szigorú monotonitása miatt $\\mathbf{x = -3}$.</p>

<p><strong>b)</strong> A négyzetgyökök alatti kifejezések nemnegativitása miatt az értelmezési tartomány: $6x - 24 \\ge 0$ és $2x - 7 \\ge 0$, amiből $x \\ge 4$.</p>
<p>Emeljük négyzetre az egyenlet mindkét oldalát:</p>
$$6x - 24 = (2x - 7) - 2\\sqrt{2x - 7} + 1 \\implies 2\\sqrt{2x - 7} = 18 - 4x$$
<p>Osszuk el mindkét oldalt $2$-vel ($\\sqrt{2x - 7} = 9 - 2x$), majd emeljünk ismét négyzetre:</p>
$$2x - 7 = 81 - 36x + 4x^2 \\implies 4x^2 - 38x + 88 = 0 \\implies 2x^2 - 19x + 44 = 0$$
<p>A másodfokú egyenlet gyökei: $x_1 = 4$ és $x_2 = 5{,}5$.</p>
<p><strong>Ellenőrzés</strong> az eredeti egyenletbe való behelyettesítéssel:</p>
<ul>
<li>$x = 4$ esetén: bal oldal $\\sqrt{0} = 0$, jobb oldal $\\sqrt{1} - 1 = 0$, tehát $\\mathbf{x = 4}$ megoldás.</li>
<li>$x = 5{,}5$ esetén: bal oldal $\\sqrt{9} = 3$, jobb oldal $\\sqrt{4} - 1 = 1$ ($3 \\ne 1$), tehát ez hamis gyök.</li>
</ul>
`
},
{
id: "2021-okt-emelt-01",
year: 2021,
season: "október",
part: "I",
problemNumber: 1,
title: "2021. október – I. rész, 1. feladat",
points: 14,

subtopics: ["egyenletek_es_egyenlotlensegek", "matematikai_logika_es_bizonyitasok", "egyvaltozos_valos_fuggvenyek_es_transzformaciok"],
image: null,

statementHtml: `
<ol type="a">
<li>Oldja meg az alábbi egyenletet a valós számok halmazán! <em>(7 pont)</em>
$$(2^x - 3)^2 = 2^{x+1} + 9$$
</li>
</ol>
<p>Legyen $f(x) = x^2 - 9x + 14$, ahol $x$ valós szám. Tekintsük a következő állítást: <em>„Ha $x > 7$, akkor $f(x) > 0$.”</em></p>
<ol type="a" start="2">
<li>Adja meg az állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja! <em>(4 pont)</em></li>
<li>Fogalmazza meg az állítás megfordítását! Igaz-e az állítás megfordítása? Válaszát indokolja! <em>(3 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Bontsuk fel a zárójelet a bal oldalon, és alkalmazzuk a $2^{x+1} = 2 \\cdot 2^x$ azonosságot:</p>
$$(2^x)^2 - 6 \\cdot 2^x + 9 = 2 \\cdot 2^x + 9$$
<p>Nullára rendezve és összevonva:</p>
$$(2^x)^2 - 8 \\cdot 2^x = 0$$
$$2^x (2^x - 8) = 0$$
<p>Egy szorzat akkor nulla, ha valamelyik tényezője nulla:</p>
<ul>
<li>$2^x = 0$ — mivel $2^x > 0$ minden valós $x$-re, innen nem kapunk megoldást.</li>
<li>$2^x - 8 = 0 \\implies 2^x = 8 = 2^3$, ahonnan az exponenciális függvény szigorú monotonitása (kölcsönös egyértelműsége) miatt $x = 3$.</li>
</ul>
<p>Ellenőrzés: $(2^3 - 3)^2 = (8 - 3)^2 = 25$, és $2^{3+1} + 9 = 16 + 9 = 25$, az egyenlet valóban teljesül. Az egyenlet egyetlen valós megoldása: $\\mathbf{x = 3}$.</p>

<p><strong>b)</strong> Az állítás <strong>igaz</strong>.</p>
<p>Az $f(x) = x^2 - 9x + 14 = (x - 2)(x - 7)$ másodfokú függvény zérushelyei $x_1 = 2$ és $x_2 = 7$. Mivel a főegyüttható pozitív ($a = 1 > 0$), a függvény grafikonja felfelé nyitott parabola, így a nagyobbik zérushelytől jobbra ($x > 7$ esetén) a függvényértékek pozitívak: $f(x) > 0$.</p>

<p><strong>c)</strong> Az állítás megfordítása: <em>„Ha $f(x) > 0$, akkor $x > 7$.”</em></p>
<p>A megfordítás <strong>hamis</strong>. Ellenpélda: $x = 0$ esetén $f(0) = 0^2 - 9 \\cdot 0 + 14 = 14 > 0$, viszont $x = 0 \\le 7$ (általánosan minden $x < 2$ esetén $f(x) > 0$, de nem igaz, hogy $x > 7$).</p>
`
},
{
id: "2019-okt-emelt-02",
year: 2019,
season: "október",
part: "I",
problemNumber: 2,
title: "2019. október – I. rész, 2. feladat",
points: 14,

subtopics: ["egyenletek_es_egyenlotlensegek", "trigonometria", "valos_szamok_hatvany_gyok_logaritmus"],
image: null,

statementHtml: `
<p>Oldja meg az alábbi két egyenlőtlenséget a valós számok halmazán!</p>
<ol type="a">
<li>$\\cos x \\ge \\frac{1}{2}$ <em>(3 pont)</em></li>
<li>$\\sqrt{\\frac{x}{5} - 4} < 20$ <em>(4 pont)</em></li>
<li>Hány olyan egész szám van, amelyik gyöke az alábbi egyenlőtlenségnek?<br>
$\\log_{0{,}5}(2x + 100) \\ge -8$ <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A koszinuszfüggvény periódusa $2\\pi$, és a $[-\\pi; \\pi]$ alapperióduson $\\cos x = \\frac{1}{2}$ pontosan $x = \\pm\\frac{\\pi}{3}$ esetén teljesül. Így az egyenlőtlenség megoldáshalmaza:</p>
$$\\mathbf{-\\frac{\\pi}{3} + 2k\\pi \\le x \\le \\frac{\\pi}{3} + 2k\\pi, \\quad \\text{ahol } k \\in \\mathbb{Z}}$$

<p><strong>b)</strong> A négyzetgyök alatti kifejezés nemnegativitása miatt az értelmezési tartomány: $\\frac{x}{5} - 4 \\ge 0 \\iff x \\ge 20$.</p>
<p>Az értelmezési tartományon mindkét oldal nemnegatív, így négyzetre emelhetünk:</p>
$$\\frac{x}{5} - 4 < 400 \\implies \\frac{x}{5} < 404 \\implies x < 2020$$
<p>Az értelmezési tartománnyal összevetve a megoldáshalmaz: $\\mathbf{20 \\le x < 2020}$ (azaz $x \\in [20; 2020[$).</p>

<p><strong>c)</strong> A logaritmus numerusza pozitív kell legyen, így az értelmezési tartomány: $2x + 100 > 0 \\iff x > -50$.</p>
<p>Írjuk fel a jobb oldalt $0{,}5$-ös alapú logaritmussal ($0{,}5^{-8} = 2^8 = 256$):</p>
$$\\log_{0{,}5}(2x + 100) \\ge \\log_{0{,}5} 256$$
<p>Mivel a $0{,}5$ alapú logaritmusfüggvény szigorúan monoton csökkenő, a relációjel megfordul:</p>
$$2x + 100 \\le 256 \\implies 2x \\le 156 \\implies x \\le 78$$
<p>Az értelmezési tartománnyal összevetve $-50 < x \\le 78$. Az ebbe az intervallumba eső egész számok ($-49, -48, \\dots, 78$) száma: $78 - (-49) + 1 = \\mathbf{128}$.</p>
`
},
{
id: "2020-maj-emelt-04",
year: 2020,
season: "május",
part: "I",
problemNumber: 4,
title: "2020. május – I. rész, 4. feladat",
points: 13,

subtopics: ["egyenletek_es_egyenlotlensegek", "algebrai_kifejezesek_aranyossag_szazalekszamitas"],
image: null,

statementHtml: `
<p>Adott az $x^2 - (4p + 1)x + 2p = 0$ másodfokú egyenlet, ahol $p$ valós paraméter.</p>
<ol type="a">
<li>Igazolja, hogy bármely valós $p$ érték esetén az egyenletnek két különböző valós gyöke van! <em>(3 pont)</em></li>
<li>Ha az egyenlet egyik gyöke $3$, akkor mennyi a másik gyöke? <em>(4 pont)</em></li>
<li>Határozza meg a $p$ paraméter értékét úgy, hogy az egyenlet gyökeinek négyzetösszege $7$ legyen! <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A másodfokú egyenlet diszkriminánsa:</p>
$$D = \\big(-(4p + 1)\\big)^2 - 4 \\cdot 1 \\cdot 2p = 16p^2 + 8p + 1 - 8p = 16p^2 + 1$$
<p>Mivel minden $p \\in \\mathbb{R}$ esetén $p^2 \\ge 0$, ezért $D = 16p^2 + 1 \\ge 1 > 0$. A diszkrimináns minden valós $p$ esetén szigorúan pozitív, tehát az egyenletnek mindig két különböző valós gyöke van.</p>

<p><strong>b)</strong> A Viète-formulák (gyökök és együtthatók közötti összefüggések) alapján a két gyök ($x_1 = 3$ és $x_2$) összege és szorzata:</p>
$$\\begin{cases} 3 + x_2 = 4p + 1 \\\\ 3x_2 = 2p \\end{cases}$$
<p>A második egyenletből $p = 1{,}5x_2$, ezt az elsőbe helyettesítve:</p>
$$3 + x_2 = 4 \\cdot 1{,}5x_2 + 1 \\implies 3 + x_2 = 6x_2 + 1 \\implies 5x_2 = 2 \\implies x_2 = \\mathbf{0{,}4}$$

<p><strong>c)</strong> A Viète-formulák alapján $x_1 + x_2 = 4p + 1$ és $x_1 x_2 = 2p$. Fejezzük ki a gyökök négyzetösszegét:</p>
$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = (4p + 1)^2 - 2 \\cdot 2p = 16p^2 + 8p + 1 - 4p = 16p^2 + 4p + 1$$
<p>A feltétel szerint ez egyenlő $7$-tel:</p>
$$16p^2 + 4p + 1 = 7 \\implies 16p^2 + 4p - 6 = 0 \\implies 8p^2 + 2p - 3 = 0$$
<p>A másodfokú egyenlet megoldóképletével:</p>
$$p_{1,2} = \\frac{-2 \\pm \\sqrt{4 - 4 \\cdot 8 \\cdot (-3)}}{16} = \\frac{-2 \\pm \\sqrt{100}}{16} = \\frac{-2 \\pm 10}{16}$$
<p>Tehát a $p$ paraméter keresett értékei: $\\mathbf{p_1 = 0{,}5}$ és $\\mathbf{p_2 = -0{,}75}$.</p>
`
},
{
id: "2021-maj-emelt-01",
year: 2021,
season: "május",
part: "I",
problemNumber: 1,
title: "2021. május – I. rész, 1. feladat",
points: 11,

subtopics: ["egyenletek_es_egyenlotlensegek", "valos_szamok_hatvany_gyok_logaritmus"],
image: null,

statementHtml: `
<p>Oldja meg a valós számok halmazán az alábbi egyenleteket!</p>
<ol type="a">
<li>$\\sqrt{-2x + 6} = x + 1$ <em>(5 pont)</em></li>
<li>$2\\log_4 x^2 + 3\\log_4 x^3 = \\log_4 x^4 + \\log_4 8^9$ <em>(6 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A négyzetgyök értelmezési tartománya miatt $-2x + 6 \\ge 0 \\implies x \\le 3$, továbbá a jobb oldal nemnegativitása miatt $x + 1 \\ge 0 \\implies x \\ge -1$. Így az egyenlet megoldásai csak a $[-1; 3]$ intervallumból kerülhetnek ki.</p>
<p>Ezen az intervallumon mindkét oldal nemnegatív, ezért a négyzetre emelés ekvivalens átalakítás:</p>
$$-2x + 6 = (x + 1)^2$$
$$-2x + 6 = x^2 + 2x + 1$$
$$x^2 + 4x - 5 = 0$$
<p>A másodfokú egyenlet gyökei: $x_1 = 1$ és $x_2 = -5$.</p>
<p>Mivel $-5 \\notin [-1; 3]$ (behelyettesítve: $\\sqrt{16} = 4 \\ne -4$), ez hamis gyök. Az $x = 1$ eleme a $[-1; 3]$ intervallumnak (behelyettesítve: $\\sqrt{4} = 2$ és $1 + 1 = 2$). Az egyenlet egyetlen valós megoldása: $\\mathbf{x = 1}$.</p>

<p><strong>b)</strong> A logaritmus definíciója miatt az értelmezési tartomány: $x > 0$ (ekkor $x^2 > 0$, $x^3 > 0$ és $x^4 > 0$ is teljesül).</p>
<p>Alkalmazzuk a hatvány logaritmusára vonatkozó $\\log_a b^k = k \\log_a b$ azonosságot:</p>
$$2 \\cdot 2\\log_4 x + 3 \\cdot 3\\log_4 x = 4\\log_4 x + 9\\log_4 8$$
$$4\\log_4 x + 9\\log_4 x = 4\\log_4 x + 9\\log_4 8$$
$$9\\log_4 x = 9\\log_4 8 \\implies \\log_4 x = \\log_4 8$$
<p>A $4$-es alapú logaritmusfüggvény szigorú monotonitása (kölcsönös egyértelműsége) miatt:</p>
$$\\mathbf{x = 8}$$
<p><em>Ellenőrzés:</em> $x = 8 > 0$ esetén a bal oldal $2\\log_4 64 + 3\\log_4 512 = 2 \\cdot 3 + 3 \\cdot 4{,}5 = 19{,}5$, a jobb oldal pedig $\\log_4 4096 + \\log_4 8^9 = 6 + 9 \\cdot 1{,}5 = 19{,}5$, az egyenlet valóban teljesül.</p>
`
},
{
id: "2022-maj-emelt-05",
year: 2022,
season: "május",
part: "II",
problemNumber: 5,
title: "2022. május – II. rész, 5. feladat",
points: 16,

subtopics: ["egyenletek_es_egyenlotlensegek", "kombinatorika"],
image: null,

statementHtml: `
<p>Lali, Pali és Vali egy palacsintázóban ebédelnek. Lali $3$ mogyorókrémes, $1$ túrós és $2$ fahéjas palacsintáért $1500\\text{ Ft}$-ot, Pali $4$ mogyorókrémes, $2$ túrós és $1$ fahéjas palacsintáért $1740\\text{ Ft}$-ot, Vali pedig $1$ mogyorókrémes, $2$ túrós és $2$ fahéjas palacsintáért $1170\\text{ Ft}$-ot fizetett.</p>
<ol type="a">
<li>Mennyibe kerül $1\\text{–}1$ darab a különböző fajta palacsintákból? <em>(8 pont)</em></li>
</ol>
<p>Lali vesz még egy lekváros palacsintát $210\\text{ Ft}$-ért. Lali zsebében $100, 50, 20, 10$ és $5\\text{ Ft}$-os érmék vannak, mindegyikből több is. Ezek közül $6$ érmét választ ki.</p>
<ol type="a" start="2">
<li>Igazolja, hogy $6$ érmével három különböző módon fizethető ki $210\\text{ Ft}$! (Két fizetést különbözőnek tekintünk, ha legalább az egyik címletű érméből eltérő számút használunk fel a két fizetés során.) <em>(5 pont)</em></li>
<li>Hányféle sorrendben vehet elő Lali $6$ olyan érmét a zsebéből, amelyek összege $210\\text{ Ft}$, ha egyesével húzza elő őket? (Az azonos címletű érméket nem különböztetjük meg egymástól.) <em>(3 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Jelölje a mogyorókrémes palacsinta árát $m\\text{ Ft}$, a túrósét $t\\text{ Ft}$, a fahéjasét pedig $f\\text{ Ft}$. A szöveg alapján felírható egyenletrendszer:</p>
<p>$$\\begin{cases} 3m + t + 2f = 1500 \\quad (1) \\\\ 4m + 2t + f = 1740 \\quad (2) \\\\ m + 2t + 2f = 1170 \\quad (3) \\end{cases}$$</p>
<p>Vonjuk ki a $(3)$ egyenletet az $(1)$-ből és a $(2)$-ből is:</p>
<ul>
<li>$(1) - (3)$: $2m - t = 330 \\implies t = 2m - 330$</li>
<li>$(2) - (3)$: $3m - f = 570 \\implies f = 3m - 570$</li>
</ul>
<p>Helyettesítsük ezeket a $(3)$ egyenletbe:</p>
<p>$$m + 2(2m - 330) + 2(3m - 570) = 1170 \\implies 11m - 1800 = 1170 \\implies 11m = 2970 \\implies \\mathbf{m = 270\\text{ Ft}}$$</p>
<p>Innen $\\mathbf{t = 210\\text{ Ft}}$ és $\\mathbf{f = 240\\text{ Ft}}$. Ellenőrizve mindhárom vásárlásra teljesül a végösszeg.</p>

<p><strong>b)</strong> Vizsgáljuk meg a $100\\text{ Ft}$-os érmék száma szerint a $6$ érméből álló, $210\\text{ Ft}$ összegű kombinációkat:</p>
<ul>
<li><strong>$2$ vagy több $100\\text{ Ft}$-os:</strong> ekkor legfeljebb $4$ érmével elérjük a $210\\text{ Ft}$-ot ($100 + 100 + 10$), így $6$ érmével nem lehetséges.</li>
<li><strong>Pontoson $1$ db $100\\text{ Ft}$-os:</strong> a maradék $5$ érme összege $110\\text{ Ft}$. Ebből $50\\text{ Ft}$-os nem lehet $0$ (mert $5 \\cdot 20 = 100 < 110$) és nem lehet $2$ vagy több (mert $2 \\cdot 50 + 3 \\cdot 5 = 115 > 110$). Így pontosan $1$ db $50\\text{ Ft}$-os van, a maradék $4$ érme összege pedig $60\\text{ Ft}$, ami egyetlen módon áll elő: $20 + 20 + 10 + 10$. (<strong>1. lehetőség: $100, 50, 20, 20, 10, 10$</strong>)</li>
<li><strong>$0$ db $100\\text{ Ft}$-os:</strong> a $6$ érme összege $210\\text{ Ft}$. Legalább $3$ db $50\\text{ Ft}$-osnak lennie kell (mert $2 \\cdot 50 + 4 \\cdot 20 = 180 < 210$), és legfeljebb $4$ db lehet (mert $5 \\cdot 50 = 250 > 210$):
<ul>
<li>$4$ db $50\\text{ Ft}$-os mellett a maradék $2$ érme összege $10\\text{ Ft}$, ami csak $5 + 5$ lehet. (<strong>2. lehetőség: $50, 50, 50, 50, 5, 5$</strong>)</li>
<li>$3$ db $50\\text{ Ft}$-os mellett a maradék $3$ érme összege $60\\text{ Ft}$, ami csak $20 + 20 + 20$ lehet. (<strong>3. lehetőség: $50, 50, 50, 20, 20, 20$</strong>)</li>
</ul>
</li>
</ul>
<p>Ezzel igazoltuk, hogy pontosan $\\mathbf{3}$ különböző fizetési mód létezik.</p>

<p><strong>c)</strong> Számoljuk ki az egyes érmekészletek ismétléses permutációinak számát:</p>
<ul>
<li>$100, 50, 20, 20, 10, 10$: $\\frac{6!}{1! \\cdot 1! \\cdot 2! \\cdot 2!} = \\frac{720}{4} = 180$ sorrend.</li>
<li>$50, 50, 50, 50, 5, 5$: $\\frac{6!}{4! \\cdot 2!} = 15$ sorrend.</li>
<li>$50, 50, 50, 20, 20, 20$: $\\frac{6!}{3! \\cdot 3!} = 20$ sorrend.</li>
</ul>
<p>Lali összesen $180 + 15 + 20 = \\mathbf{215}$-féle sorrendben veheti elő a $6$ érmét.</p>
`
},
{
id: "2022-maj-emelt-01",
year: 2022,
season: "május",
part: "I",
problemNumber: 1,
title: "2022. május – I. rész, 1. feladat",
points: 11,

subtopics: ["egyenletek_es_egyenlotlensegek", "trigonometria"],
image: null,

statementHtml: `
<p>Oldja meg a valós számok halmazán az alábbi egyenleteket!</p>
<ol type="a">
<li>$9^{x+1} + 15 \\cdot 3^{x} = 6$ <em>(6 pont)</em></li>
<li>$\\frac{1}{4} \\cdot \\sin\\left(2x - \\frac{\\pi}{3}\\right) - \\frac{1}{8} = 0$ <em>(5 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Írjuk át a hatványokat $3$-as alappal ($9^{x+1} = 9 \\cdot 9^{x} = 9 \\cdot (3^{x})^{2}$), és rendezzük nullára az egyenletet:</p>
<p>$$9 \\cdot (3^{x})^{2} + 15 \\cdot 3^{x} - 6 = 0$$</p>
<p>Vezessük be az $a = 3^{x}$ ($a > 0$) új ismeretlent:</p>
<p>$$9a^{2} + 15a - 6 = 0 \\implies 3a^{2} + 5a - 2 = 0$$</p>
<p>A másodfokú egyenlet gyökei: $a_{1} = \\frac{1}{3}$ és $a_{2} = -2$. Mivel $3^{x} > 0$, az $a_{2} = -2$ nem ad megoldást, míg $3^{x} = \\frac{1}{3} = 3^{-1}$ alapján:</p>
<p>$$\\mathbf{x = -1}$$</p>
<p>Behelyettesítéssel ellenőrizve: $9^{0} + 15 \\cdot 3^{-1} = 1 + 5 = 6$, a megoldás helyes.</p>

<p><strong>b)</strong> Rendezzük az egyenletet a szinuszos kifejezésre:</p>
<p>$$\\frac{1}{4} \\cdot \\sin\\left(2x - \\frac{\\pi}{3}\\right) = \\frac{1}{8} \\implies \\sin\\left(2x - \\frac{\\pi}{3}\\right) = \\frac{1}{2}$$</p>
<p>Innen két megoldáscsoport adódik ($k \\in \\mathbb{Z}$):</p>
<ul>
<li>$2x - \\frac{\\pi}{3} = \\frac{\\pi}{6} + 2k\\pi \\implies 2x = \\frac{\\pi}{2} + 2k\\pi \\implies \\mathbf{x_{1} = \\frac{\\pi}{4} + k\\pi}$ ($k \\in \\mathbb{Z}$)</li>
<li>$2x - \\frac{\\pi}{3} = \\frac{5\\pi}{6} + 2k\\pi \\implies 2x = \\frac{7\\pi}{6} + 2k\\pi \\implies \\mathbf{x_{2} = \\frac{7\\pi}{12} + k\\pi}$ ($k \\in \\mathbb{Z}$)</li>
</ul>
`
},
{
id: "2022-okt-emelt-02",
year: 2022,
season: "október",
part: "I",
problemNumber: 2,
title: "2022. október – I. rész, 2. feladat",
points: 14,

subtopics: ["egyenletek_es_egyenlotlensegek", "trigonometria"],
image: null,

statementHtml: `
<p>Oldja meg az alábbi egyenleteket a valós számok halmazán!</p>
<ol type="a">
<li>$\\sin^{2} x = 3\\cos^{2} x$ <em>(6 pont)</em></li>
<li>$\\log_{3}(x + 8) + \\log_{3}(x - 2) - \\log_{3}(x + 4) = 1$ <em>(8 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Mivel $\\cos x = 0$ esetén $\\sin^{2} x = 1 \\ne 0$, ezért $\\cos x \\ne 0$, így oszthatunk $\\cos^{2} x$-szel:</p>
<p>$$\\frac{\\sin^{2} x}{\\cos^{2} x} = 3 \\implies \\operatorname{tg}^{2} x = 3$$</p>
<p>Innen két eset adódik ($k \\in \\mathbb{Z}$):</p>
<ul>
<li><strong>I. eset:</strong> $\\operatorname{tg} x = \\sqrt{3} \\implies \\mathbf{x_{1} = \\frac{\\pi}{3} + k\\pi}$ ($k \\in \\mathbb{Z}$).</li>
<li><strong>II. eset:</strong> $\\operatorname{tg} x = -\\sqrt{3} \\implies \\mathbf{x_{2} = -\\frac{\\pi}{3} + k\\pi}$ ($k \\in \\mathbb{Z}$).</li>
</ul>

<p><strong>b)</strong> A logaritmusok értelmezési tartománya miatt $x + 8 > 0$, $x - 2 > 0$ és $x + 4 > 0$, ami egyszerre pontosan akkor teljesül, ha $\\mathbf{x > 2}$.</p>
<p>Alkalmazzuk a logaritmus azonosságait és az $1 = \\log_{3} 3$ felírást:</p>
<p>$$\\log_{3} \\frac{(x + 8)(x - 2)}{x + 4} = \\log_{3} 3$$</p>
<p>A $3$-as alapú logaritmusfüggvény kölcsönös egyértelműsége miatt:</p>
<p>$$\\frac{(x + 8)(x - 2)}{x + 4} = 3 \\implies x^{2} + 6x - 16 = 3x + 12 \\implies x^{2} + 3x - 28 = 0$$</p>
<p>A másodfokú egyenlet megoldásai: $x_{1} = 4$ és $x_{2} = -7$. Mivel $x > 2$, a $-7$ nem megoldás, míg $x = 4$ eleme az értelmezési tartománynak (behelyettesítve: $\\log_{3} 12 + \\log_{3} 2 - \\log_{3} 8 = \\log_{3} \\frac{24}{8} = \\log_{3} 3 = 1$), tehát az egyenlet egyetlen megoldása: $\\mathbf{x = 4}$.</p>
`
},
{
id: "2023-okt-emelt-01",
year: 2023,
season: "október",
part: "I",
problemNumber: 1,
title: "2023. október – I. rész, 1. feladat",
points: 11,

subtopics: ["egyenletek_es_egyenlotlensegek", "szamelmelet_es_szamrendszerek"],
image: null,

statementHtml: `
<ol type="a">
<li>Oldja meg az egyenletet, ha $x$ és $y$ pozitív egész számok!
$$\\frac{x}{8} = \\frac{1,5}{y}$$
<em>(4 pont)</em>
</li>
<li>Oldja meg az egyenletet a valós számok halmazán!
$$3 \\cdot 9^{x} - 3^{x+3} = 3^{x} - 9$$
<em>(7 pont)</em>
</li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> Mivel $y$ pozitív egész szám, $y \\ne 0$, így szorozhatunk $8y$-nal:</p>
<p>$$xy = 8 \\cdot 1,5 = 12$$</p>
<p>A $12$ pozitív egész osztópárjait megkeresve az $(x; y)$ számpárok:</p>
<p>$$\\mathbf{(1; 12),\\ (12; 1),\\ (2; 6),\\ (6; 2),\\ (3; 4),\\ (4; 3)}$$</p>

<p><strong>b)</strong> Írjuk fel a hatványokat $3$-as alappal ($9^{x} = (3^{x})^{2}$ és $3^{x+3} = 27 \\cdot 3^{x}$), majd rendezzük nullára az egyenletet:</p>
<p>$$3 \\cdot (3^{x})^{2} - 27 \\cdot 3^{x} = 3^{x} - 9 \\implies 3 \\cdot (3^{x})^{2} - 28 \\cdot 3^{x} + 9 = 0$$</p>
<p>Vezessük be az $a = 3^{x}$ ($a > 0$) új ismeretlent:</p>
<p>$$3a^{2} - 28a + 9 = 0$$</p>
<p>A másodfokú egyenlet megoldóképletével:</p>
<p>$$a_{1,2} = \\frac{28 \\pm \\sqrt{28^{2} - 4 \\cdot 3 \\cdot 9}}{6} = \\frac{28 \\pm \\sqrt{784 - 108}}{6} = \\frac{28 \\pm 26}{6}$$</p>
<p>Innen két pozitív gyök adódik:</p>
<ul>
<li>$a_{1} = \\frac{54}{6} = 9 \\implies 3^{x} = 9 = 3^{2} \\implies \\mathbf{x_{1} = 2}$</li>
<li>$a_{2} = \\frac{2}{6} = \\frac{1}{3} \\implies 3^{x} = \\frac{1}{3} = 3^{-1} \\implies \\mathbf{x_{2} = -1}$</li>
</ul>
<p>Behelyettesítéssel ellenőrizve (vagy az ekvivalens átalakításokra hivatkozva) mindkét érték megoldása az eredeti egyenletnek.</p>
`
},
{
id: "2023-maj-emelt-01",
year: 2023,
season: "május",
part: "I",
problemNumber: 1,
title: "2023. május – I. rész, 1. feladat",
points: 14,

subtopics: ["egyenletek_es_egyenlotlensegek", "trigonometria"],
image: null,

statementHtml: `
<p>Oldja meg a valós számok halmazán az alábbi egyenleteket!</p>
<ol type="a">
<li>$\\log_{3} x + \\log_{3}(x + 2) = 1$ <em>(7 pont)</em></li>
<li>$4\\sin^{2} x - 16\\cos^{2} x = -1$ <em>(7 pont)</em></li>
</ol>
`,
solutionHtml: `
<p><strong>a)</strong> A logaritmus értelmezési tartománya miatt $x > 0$ és $x + 2 > 0$, így $x > 0$.</p>
<p>Alkalmazzuk a logaritmusok összegére vonatkozó azonosságot:</p>
<p>$$\\log_{3}\\big(x(x + 2)\\big) = 1$$</p>
<p>A logaritmus definíciója alapján ($3^{1} = 3$):</p>
<p>$$x(x + 2) = 3 \\implies x^{2} + 2x - 3 = 0$$</p>
<p>A másodfokú egyenlet megoldásai: $x_{1} = 1$ és $x_{2} = -3$. Mivel $x > 0$, a $-3$ nem eleme az értelmezési tartománynak, az $1$ viszont igen (és behelyettesítve $\\log_{3} 1 + \\log_{3} 3 = 0 + 1 = 1$), tehát az egyenlet egyetlen megoldása: $\\mathbf{x = 1}$.</p>

<p><strong>b)</strong> Használjuk a $\\sin^{2} x + \\cos^{2} x = 1$ trigonometrikus Pitagorasz-azonosságot ($\\sin^{2} x = 1 - \\cos^{2} x$):</p>
<p>$$4(1 - \\cos^{2} x) - 16\\cos^{2} x = -1 \\implies 4 - 20\\cos^{2} x = -1 \\implies 20\\cos^{2} x = 5 \\implies \\cos^{2} x = \\frac{1}{4}$$</p>
<p>Innen két eset adódik ($k \\in \\mathbb{Z}$):</p>
<ul>
<li><strong>I. eset:</strong> $\\cos x = \\frac{1}{2}$, ahonnan $\\mathbf{x_{1} = \\frac{\\pi}{3} + 2k\\pi}$ vagy $\\mathbf{x_{2} = -\\frac{\\pi}{3} + 2k\\pi}$ ($k \\in \\mathbb{Z}$).</li>
<li><strong>II. eset:</strong> $\\cos x = -\\frac{1}{2}$, ahonnan $\\mathbf{x_{3} = \\frac{2\\pi}{3} + 2k\\pi}$ vagy $\\mathbf{x_{4} = -\\frac{2\\pi}{3} + 2k\\pi}$ ($k \\in \\mathbb{Z}$).</li>
</ul>
<p><em>(Megjegyzés: A megoldáshalmaz összevonva $\\mathbf{x = \\pm \\frac{\\pi}{3} + k\\pi}$, $k \\in \\mathbb{Z}$ alakban is felírható.)</em></p>
`
},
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