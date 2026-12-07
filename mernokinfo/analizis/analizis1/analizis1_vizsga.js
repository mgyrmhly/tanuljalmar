const TOPIC_PROBLEMS = {
    tesztresz: [
        {
            id: "2023_01_15_vd3_b_teljes",
            year: "2023.01.15.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2023.01.15. – VD3-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\frac{n^{5} - (n + 1)!}{n^{n} - 2^{n - 1}} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $\\infty$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt $n^n$-nel:</p>
                            $$\\lim_{n \\to \\infty} \\frac{n^{5} - (n + 1)!}{n^{n} - 2^{n - 1}} = \\lim_{n \\to \\infty} \\frac{\\frac{n^{5}}{n^{n}} - \\frac{(n + 1)!}{n^{n}}}{1 - \\frac{2^{n - 1}}{n^{n}}}.$$
                            <p>A nevezetes nagyságrendi hierarchia ($n^n \\gg (n+1)! \\gg 2^n \\gg n^5$) alapján a számláló mindkét tagja és a nevező második tagja is $0$-hoz tart, így a határérték $\\frac{0 - 0}{1 - 0} = \\mathbf{0}$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> A $z^{4} + 2z = 0$ egyenlet gyökeinek összege</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Emeljük ki a $z$ tényezőt: $z(z^3 + 2) = 0$. Ebből $z_0 = 0$, a másik három gyök pedig a $-2$ harmadik gyökei ($z_{1,2,3} = \\sqrt[3]{-2}$), amelyek a komplex számsíkon egy origó középpontú szabályos háromszöget alkotnak, így összegük $0$. (Ugyanez azonnal adódik a Viète-formulákból is, hiszen a $z^4 + 2z = 0$ polinomban a $z^3$ együtthatója $0$.)</p>
                            <svg viewBox="0 0 220 220" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <line x1="20" y1="110" x2="200" y2="110" stroke="currentColor" stroke-width="1.2"/>
                                <polygon points="200,110 193,107 193,113" fill="currentColor"/>
                                <text x="192" y="125" font-size="11" fill="currentColor">Re</text>
                                <line x1="110" y1="200" x2="110" y2="20" stroke="currentColor" stroke-width="1.2"/>
                                <polygon points="110,20 107,27 113,27" fill="currentColor"/>
                                <text x="116" y="28" font-size="11" fill="currentColor">Im</text>
                                <circle cx="110" cy="110" r="60" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/>
                                <line x1="110" y1="110" x2="140" y2="58" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="140" cy="58" r="3" fill="currentColor"/>
                                <text x="145" y="56" font-size="11" fill="currentColor">z₁</text>
                                <line x1="110" y1="110" x2="50" y2="110" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="50" cy="110" r="3" fill="currentColor"/>
                                <text x="36" y="102" font-size="11" fill="currentColor">z₂</text>
                                <line x1="110" y1="110" x2="140" y2="162" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="140" cy="162" r="3" fill="currentColor"/>
                                <text x="145" y="170" font-size="11" fill="currentColor">z₃</text>
                                <circle cx="110" cy="110" r="3.5" fill="currentColor"/>
                                <text x="115" y="104" font-size="11" fill="currentColor">z₀ = 0</text>
                            </svg>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Hány torlódási pontja van az $a_{n} = \\sqrt[n]{\\left(1 + \\sin\\left(\\frac{n\\pi}{2}\\right)\\right) 7^{n} + 3^{n}}$ sorozatnak?</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $2$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Vizsgáljuk meg a $\\sin\\left(\\frac{n\\pi}{2}\\right)$ értékét az indexek maradékosztályai szerint ($k \\in \\mathbb{N}$):</p>
                            <ul>
                                <li>Ha $n = 4k + 1$, akkor $\\sin\\left(\\frac{n\\pi}{2}\\right) = 1$, így $a_n = \\sqrt[n]{2 \\cdot 7^n + 3^n} \\to 7$ (hiszen $7 \\le \\sqrt[n]{2 \\cdot 7^n + 3^n} \\le \\sqrt[n]{3 \\cdot 7^n} = \\sqrt[n]{3} \\cdot 7 \\to 7$).</li>
                                <li>Ha $n = 2k$ (páros), akkor $\\sin\\left(\\frac{n\\pi}{2}\\right) = 0$, így $a_n = \\sqrt[n]{7^n + 3^n} \\to 7$.</li>
                                <li>Ha $n = 4k + 3$, akkor $\\sin\\left(\\frac{n\\pi}{2}\\right) = -1$, így $a_n = \\sqrt[n]{0 \\cdot 7^n + 3^n} = \\sqrt[n]{3^n} = 3 \\to 3$.</li>
                            </ul>
                            <p>A sorozat torlódási pontjainak halmaza $\\{3, 7\\}$, tehát pontosan <strong>$2$</strong> torlódási pontja van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Az $f(x) = e^{-(x^{-2})}$ függvény a $0$ pontban</p>
                    <p>☐ folytonos &nbsp;&nbsp;&nbsp; ☐ megszüntethető szakadással rendelkezik &nbsp;&nbsp;&nbsp; ☐ véges ugrás típusú szakadással rendelkezik &nbsp;&nbsp;&nbsp; ☐ másodfajú szakadással rendelkezik</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: megszüntethető szakadással rendelkezik</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Az $f(x) = e^{-1/x^2}$ függvény az $x_0 = 0$ pontban nincs értelmezve ($D_f = \\mathbb{R} \\setminus \\{0\\}$), de a $0$ torlódási pontja az értelmezési tartománynak. Határozzuk meg a határértékét az origóban:</p>
                            <p>Ha $x \\to 0$, akkor $x^2 \\to 0^+$, így $-\\frac{1}{x^2} \\to -\\infty$. Mivel $\\lim_{y \\to -\\infty} e^y = 0$, ezért</p>
                            $$\\lim_{x \\to 0} e^{-1/x^2} = 0.$$
                            <p>Mivel a kétoldali határérték véges számként ($0$-ként) létezik, a függvénynek <strong>megszüntethető szakadása</strong> van a $0$ pontban.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\left(\\frac{2 + n}{3 + n}\\right)^{2n} = \\text{?}$</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\infty$ &nbsp;&nbsp;&nbsp; ☐ $e^{-2}$ &nbsp;&nbsp;&nbsp; ☐ $e^{2}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $e^{-2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt $n$-nel, majd alkalmazzuk a $\\lim_{n \\to \\infty} \\left(1 + \\frac{c}{n}\\right)^n = e^c$ nevezetes határértéket:</p>
                            $$\\lim_{n \\to \\infty} \\left(\\frac{2 + n}{3 + n}\\right)^{2n} = \\lim_{n \\to \\infty} \\left[ \\frac{\\left(1 + \\frac{2}{n}\\right)^{n}}{\\left(1 + \\frac{3}{n}\\right)^{n}} \\right]^{2} = \\left(\\frac{e^{2}}{e^{3}}\\right)^{2} = (e^{-1})^{2} = \\mathbf{e^{-2}}.$$
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont (egy-egy feladat pontszáma nem csökken $0$ alá).</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Tekintsük az $a_{1} = 3$, $a_{n+1} = \\sqrt{8a_{n} - 12}$ rekurzióval adott sorozatot!</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">A sorozat monoton csökken.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">A sorozatnak felső korlátja $7$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">A sorozat divergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H</strong></p>
                            <ul>
                                <li><strong>A sorozat monoton csökken – Hamis:</strong> Már a második tag nagyobb az elsőnél: $a_2 = \\sqrt{8 \\cdot 3 - 12} = \\sqrt{12} > 3 = a_1$. Teljes indukcióval igazolható, hogy a sorozat szigorúan monoton növekvő ($a_n < a_{n+1} \\implies 8a_n - 12 < 8a_{n+1} - 12 \\implies a_{n+1} < a_{n+2}$).</li>
                                <li><strong>A sorozatnak felső korlátja $7$ – Igaz:</strong> Teljes indukcióval látható, hogy $a_n < 6$ minden $n$-re ($a_1 = 3 < 6$, és $a_n < 6 \\implies a_{n+1} = \\sqrt{8a_n - 12} < \\sqrt{36} = 6$). Mivel $a_n < 6 < 7$, a $7$ is felső korlát.</li>
                                <li><strong>A sorozat divergens – Hamis:</strong> Mivel a sorozat monoton növekvő és felülről korlátos, konvergens (határértéke az $A = \\sqrt{8A - 12}$ egyenlet $3$-nál nagyobb gyöke, azaz $A = 6$).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Tekintsük az $(a_{n})$ sorozatra az alábbi állításokat:<br>
                    a) $(a_{n})$ korlátos.<br>
                    b) $(a_{n})$ konvergens.<br>
                    c) $(a_{n})$ monoton.</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">a) és b) maga után vonja c)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">b) és c) maga után vonja a)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">a) és c) maga után vonja b)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <ul>
                                <li><strong>a) és b) maga után vonja c)-t – Hamis:</strong> Ellenpélda az $a_n = \\frac{(-1)^n}{n}$ sorozat, amely korlátos és konvergens ($0$-hoz tart), de nem monoton.</li>
                                <li><strong>b) és c) maga után vonja a)-t – Igaz:</strong> Minden konvergens sorozat korlátos (már önmagában b)-ből következik a)).</li>
                                <li><strong>a) és c) maga után vonja b)-t – Igaz:</strong> A monoton sorozatok konvergenciájának tétele szerint minden korlátos és monoton sorozat konvergens.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Legyen $f(x) = \\operatorname{arctg}\\frac{1}{1 - x}$, $D_{f} = \\mathbb{R} \\setminus \\{1\\}$:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to 1 - 0} f(x) = \\frac{\\pi}{2}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$ invertálható a $D_{f}$ halmazon</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to 1 + 0} f(x) = \\frac{\\pi}{2}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$ monoton nő $D_{f}$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, I, H, H</strong></p>
                            <ul>
                                <li><strong>$\\lim_{x \\to 1 - 0} f(x) = \\frac{\\pi}{2}$ – Igaz:</strong> Ha $x \\to 1^-$, akkor $1 - x \\to 0^+$, így $\\frac{1}{1 - x} \\to +\\infty$, aminek az $\\operatorname{arctg}$-e $\\frac{\\pi}{2}$-höz tart.</li>
                                <li><strong>$f$ invertálható a $D_{f}$ halmazon – Igaz:</strong> Két szigorúan monoton növekvő függvény ($x \\mapsto \\frac{1}{1 - x}$ és $\\operatorname{arctg}$) kompozíciója injektív a $(-\\infty, 1)$ és az $(1, +\\infty)$ ágon is, képhalmazaik pedig diszjunktak: $(0, \\frac{\\pi}{2})$ és $(-\\frac{\\pi}{2}, 0)$, így $f$ injektív (invertálható) az egész $D_f$-en.</li>
                                <li><strong>$\\lim_{x \\to 1 + 0} f(x) = \\frac{\\pi}{2}$ – Hamis:</strong> Ha $x \\to 1^+$, akkor $1 - x \\to 0^-$, így $\\frac{1}{1 - x} \\to -\\infty$, tehát a határérték $-\\frac{\\pi}{2}$.</li>
                                <li><strong>$f$ monoton nő $D_{f}$-en – Hamis:</strong> Például $0 < 2$, mégis $f(0) = \\operatorname{arctg}(1) = \\frac{\\pi}{4} > -\\frac{\\pi}{4} = \\operatorname{arctg}(-1) = f(2)$.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2023_01_15_vd4_teljes",
            year: "2023.01.15.",
            examNumber: 4,
            type: "Vizsga",
            imsc: false,
            title: "2023.01.15. – VD4-teszt",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\frac{\\sin(n^{n} - 2^{n - 1})}{n^{5} - (n + 1)!} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ nem létezik &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A számlálóban lévő $\\sin(n^n - 2^{n-1})$ sorozat korlátos ($|\\sin(\\dots)| \\le 1$), míg a nevezőben $(n + 1)! \\gg n^5$, ezért $\\lim_{n \\to \\infty} \\bigl(n^5 - (n + 1)!\\bigr) = -\\infty$, így reciproka nullsorozat. Korlátos és nullsorozat szorzata nullsorozat, tehát a határérték <strong>$0$</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> A $z^{7} + z^{4} - 2z = 0$ egyenlet gyökeinek szorzata ($z \\in \\mathbb{C}$, komplex gyökökről van szó)</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A polinom konstans tagja $0$, azaz $z$ kiemelhető: $z(z^6 + z^3 - 2) = 0$. Így $z_0 = 0$ biztosan gyöke az egyenletnek, emiatt az összes gyök szorzatában szerepel a $0$ tényező, tehát a szorzat értéke <strong>$0$</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Hány torlódási pontja van az $a_{n} = \\left(\\frac{n + 1}{1 - n}\\right)^{n}$ sorozatnak?</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $2$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alakítsuk át a sorozat általános tagját ($n \\ge 2$ esetén $1 - n = -(n - 1)$):</p>
                            $$a_n = \\left(\\frac{n + 1}{-(n - 1)}\\right)^n = (-1)^n \\cdot \\frac{\\left(1 + \\frac{1}{n}\\right)^n}{\\left(1 - \\frac{1}{n}\\right)^n}.$$
                            <p>Mivel $\\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n = e$ és $\\lim_{n \\to \\infty} \\left(1 - \\frac{1}{n}\\right)^n = e^{-1}$, a tört $\\frac{e}{e^{-1}} = e^2$-hez tart. A $(-1)^n$ tényező miatt:</p>
                            <ul>
                                <li>páros $n$-ekre $a_{2k} \\to e^2$,</li>
                                <li>páratlan $n$-ekre $a_{2k+1} \\to -e^2$.</li>
                            </ul>
                            <p>A torlódási pontok halmaza $\\{-e^2, e^2\\}$, így pontosan <strong>$2$</strong> torlódási pontja van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Az $f(x) = \\frac{\\operatorname{tg} x}{x}$ függvénynek</p>
                    <p>☐ csak elsőfajú szakadása van &nbsp;&nbsp;&nbsp; ☐ csak másodfajú szakadása van &nbsp;&nbsp;&nbsp; ☐ elsőfajú és másodfajú szakadása is van &nbsp;&nbsp;&nbsp; ☐ mindenhol folytonos</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: elsőfajú és másodfajú szakadása is van</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\left(\\{0\\} \\cup \\left\\{\\frac{\\pi}{2} + k\\pi : k \\in \\mathbb{Z}\\right\\}\\right)$.</p>
                            <ul>
                                <li><strong>Az $x = 0$ pontban:</strong> A L'Hospital-szabály alapján $\\lim_{x \\to 0} \\frac{\\operatorname{tg} x}{x} = \\lim_{x \\to 0} \\frac{1/\\cos^2 x}{1} = 1$, így itt <strong>megszüntethető (elsőfajú)</strong> szakadása van.</li>
                                <li><strong>Az $x = \\frac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$) pontokban:</strong> A számláló véges, nem nulla számhoz tart, míg a nevező $\\cos x$ előjelváltással $0$-hoz tart, ezért $\\lim_{x \\to (\\frac{\\pi}{2} + k\\pi)^{\\pm}} \\frac{\\operatorname{tg} x}{x} = \\pm\\infty$, ami <strong>másodfajú</strong> szakadást jelent.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\sqrt[n]{\\frac{4^{n} + n}{2^{n} - n}} = \\text{?}$</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\infty$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $2$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Becsüljük alulról és felülről az $a_n$ sorozatot elegendően nagy $n$-ekre ($n < \\frac{1}{2} \\cdot 2^n$ és $n < 4^n$):</p>
                            $$2 = \\sqrt[n]{2^n} = \\sqrt[n]{\\frac{4^n}{2^n}} < \\sqrt[n]{\\frac{4^n + n}{2^n - n}} < \\sqrt[n]{\\frac{2 \\cdot 4^n}{\\frac{1}{2} \\cdot 2^n}} = \\sqrt[n]{4 \\cdot 2^n} = \\sqrt[n]{4} \\cdot 2 \\xrightarrow{n \\to \\infty} 1 \\cdot 2 = 2.$$
                            <p>A rendőrelv alapján a határérték <strong>$2$</strong>.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont (egy-egy feladat pontszáma nem csökken $0$ alá).</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> $z^{4} + z^{2} - 1 = 0$ ($z \\in \\mathbb{C}$):</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Az egyenletnek minden gyöke valós</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Az egyenletnek van valós gyöke</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">Az egyenletnek van tisztán képzetes gyöke</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Vezessük be a $w = z^2$ új ismeretlent: $w^2 + w - 1 = 0$. A megoldóképlet alapján:</p>
                            $$w_{1,2} = \\frac{-1 \\pm \\sqrt{5}}{2}.$$
                            <ul>
                                <li>Mivel $w_1 = \\frac{\\sqrt{5} - 1}{2} > 0$, ebből két valós gyök adódik: $z_{1,2} = \\pm\\sqrt{\\frac{\\sqrt{5} - 1}{2}} \\in \\mathbb{R}$.</li>
                                <li>Mivel $w_2 = \\frac{-1 - \\sqrt{5}}{2} < 0$, ebből két tisztán képzetes gyök adódik: $z_{3,4} = \\pm i\\sqrt{\\frac{1 + \\sqrt{5}}{2}}$.</li>
                            </ul>
                            <p>Így nem minden gyök valós (H), van valós gyöke (I), és van tisztán képzetes gyöke is (I).</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Tekintsük az $I$ korlátos, zárt intervallumon értelmezett $f$ valós függvényre az alábbi állításokat:<br>
                    a) $f$ folytonos $I$-n.<br>
                    b) $f$ integrálható $I$-n.<br>
                    c) $f$ deriválható $I$-n.</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">a) maga után vonja b)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">b) maga után vonja c)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">c) maga után vonja a)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I</strong></p>
                            <ul>
                                <li><strong>a) maga után vonja b)-t – Igaz:</strong> Tanult tétel szerint minden korlátos, zárt intervallumon folytonos függvény Riemann-integrálható az adott intervallumon.</li>
                                <li><strong>b) maga után vonja c)-t – Hamis:</strong> Ellenpélda az $f(x) = |x|$ függvény a $[-1, 1]$ intervallumon, amely folytonos és így integrálható, de az $x = 0$ pontban nem differenciálható.</li>
                                <li><strong>c) maga után vonja a)-t – Igaz:</strong> Tanult tétel szerint minden differenciálható függvény egyben folytonos is.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Legyen $f(x) = e^{1/x}$, $D_{f} = \\mathbb{R} \\setminus \\{0\\}$:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to 0 - 0} f(x) = 0$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = 0$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$-nek elsőfajú szakadása van a $0$ helyen</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$\\forall x \\in D_{f}$ esetén $f'(x) < 0$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H, I</strong></p>
                            <ul>
                                <li><strong>$\\lim_{x \\to 0 - 0} f(x) = 0$ – Igaz:</strong> Ha $x \\to 0^-$, akkor $\\frac{1}{x} \\to -\\infty$, így $e^{1/x} \\to 0$.</li>
                                <li><strong>$\\lim_{x \\to +\\infty} f(x) = 0$ – Hamis:</strong> Ha $x \\to +\\infty$, akkor $\\frac{1}{x} \\to 0$, így $\\lim_{x \\to +\\infty} e^{1/x} = e^0 = 1 \\ne 0$.</li>
                                <li><strong>$f$-nek elsőfajú szakadása van a $0$ helyen – Hamis:</strong> A jobb oldali határérték $\\lim_{x \\to 0^+} e^{1/x} = +\\infty$, így másodfajú szakadása van az origóban.</li>
                                <li><strong>$\\forall x \\in D_{f}$ esetén $f'(x) < 0$ – Igaz:</strong> A láncszabály alapján:
                                    $$f'(x) = e^{1/x} \\cdot \\left(-\\frac{1}{x^2}\\right) < 0 \\qquad \\forall x \\in \\mathbb{R} \\setminus \\{0\\}.$$</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2023_12_18_vd1_teljes",
            year: "2023.12.18.",
            examNumber: 1,
            type: "Vizsga",
            imsc: false,
            title: "2023.12.18. – VD1-teszt",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> Az $a_{n} = \\left(\\frac{2n^{2} - 2}{2n^{2} + 3}\\right)^{n}$ sorozat határértéke</p>
                    <p>☐ $e^{-5}$ &nbsp;&nbsp;&nbsp; ☐ $e^{-5/2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Írjuk fel az $a_n$ sorozatot $a_n = \\sqrt[n]{b_n}$ alakban, ahol $b_n = \\left(\\frac{2n^2 - 2}{2n^2 + 3}\\right)^{n^2}$. Határozzuk meg először a $(b_n)$ sorozat határértékét az $e$-hez tartó nevezetes határérték segítségével:</p>
                            $$b_n = \\frac{\\left(1 - \\frac{1}{n^2}\\right)^{n^2}}{\\left(1 + \\frac{3/2}{n^2}\\right)^{n^2}} \\xrightarrow{n \\to \\infty} \\frac{e^{-1}}{e^{3/2}} = e^{-5/2}.$$
                            <p>Mivel $b_n$ egy pozitív valós számhoz ($e^{-5/2} > 0$) tart, elegendően nagy $n$-ekre $0 < e^{-5/2} - \\varepsilon < b_n < e^{-5/2} + \\varepsilon$, így $n$-edik gyököt vonva:</p>
                            $$\\sqrt[n]{e^{-5/2} - \\varepsilon} < a_n = \\sqrt[n]{b_n} < \\sqrt[n]{e^{-5/2} + \\varepsilon}.$$
                            <p>Mivel bármely $c > 0$ konstansra $\\lim_{n \\to \\infty} \\sqrt[n]{c} = 1$, a rendőrelv alapján $\\lim_{n \\to \\infty} a_n = \\mathbf{1}$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> $\\operatorname{Re}\\left(\\frac{2 + i}{1 - i}\\right) = \\text{?}$</p>
                    <p>☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $-\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{3}{2}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{1}{2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Bővítsük a törtet a nevező konjugáltjával ($1 + i$), felhasználva, hogy $i^2 = -1$:</p>
                            $$\\frac{2 + i}{1 - i} = \\frac{(2 + i)(1 + i)}{(1 - i)(1 + i)} = \\frac{2 + 2i + i + i^2}{1^2 - i^2} = \\frac{2 + 3i - 1}{1 + 1} = \\frac{1 + 3i}{2} = \\frac{1}{2} + \\frac{3}{2}i.$$
                            <p>A komplex szám valós része tehát $\\operatorname{Re}\\left(\\frac{2 + i}{1 - i}\\right) = \\mathbf{\\frac{1}{2}}$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Az $a_{n} = \\sqrt[n]{5^{n} + 3^{n}\\cos\\frac{n\\pi}{2}}$ sorozat torlódási pontjainak száma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Mivel $-1 \\le \\cos\\frac{n\\pi}{2} \\le 1$ minden $n \\in \\mathbb{N}^+$ esetén (pontosabban $\\cos\\frac{n\\pi}{2} \\in \\{-1, 0, 1\\}$), becsüljük közre a sorozat elemeit:</p>
                            $$5^n - 3^n \\le 5^n + 3^n\\cos\\frac{n\\pi}{2} \\le 5^n + 3^n.$$
                            <p>Mivel $5^n - 3^n \\ge \\frac{1}{2} \\cdot 5^n$ minden $n \\ge 1$-re, $n$-edik gyököt vonva kapjuk:</p>
                            $$\\sqrt[n]{\\frac{1}{2}} \\cdot 5 = \\sqrt[n]{\\frac{1}{2} \\cdot 5^n} \\le a_n \\le \\sqrt[n]{2 \\cdot 5^n} = \\sqrt[n]{2} \\cdot 5.$$
                            <p>Mivel $\\lim_{n \\to \\infty} \\sqrt[n]{\\frac{1}{2}} = 1$ és $\\lim_{n \\to \\infty} \\sqrt[n]{2} = 1$, a rendőrelv szerint a teljes sorozat konvergens és $\\lim_{n \\to \\infty} a_n = 5$. Konvergens sorozatnak pontosan <strong>$1$</strong> torlódási pontja van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Melyik állítás igaz az $f(x) = \\frac{x}{\\sin x}$ függvény szakadásaira? ($D_{f}$ a lehető legbővebb valós halmaz.)</p>
                    <p>☐ $f$-nek csak elsőfajú szakadása van &nbsp;&nbsp;&nbsp; ☐ $f$-nek nincs szakadása &nbsp;&nbsp;&nbsp; ☐ $f$-nek csak másodfajú szakadása van &nbsp;&nbsp;&nbsp; ☐ $f$-nek ugyanannyi első és másodfajú szakadása van &nbsp;&nbsp;&nbsp; ☐ egyik előző állítás sem igaz</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: egyik előző állítás sem igaz</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\{k\\pi : k \\in \\mathbb{Z}\\}$, amelyen folytonos. A szakadási helyek a $k\\pi$ ($k \\in \\mathbb{Z}$) pontok:</p>
                            <ul>
                                <li><strong>Az $x = 0$ pontban:</strong> A nevezetes határérték miatt $\\lim_{x \\to 0} \\frac{x}{\\sin x} = 1$, így itt <strong>$1$ darab megszüntethető (elsőfajú)</strong> szakadása van.</li>
                                <li><strong>Az $x = k\\pi$ ($k \\in \\mathbb{Z} \\setminus \\{0\\}$) pontokban:</strong> A számláló $k\\pi \\ne 0$-hoz tart, míg a nevező előjelváltással $0$-hoz, ezért $\\lim_{x \\to k\\pi^{\\pm}} \\frac{x}{\\sin x} = \\pm\\infty$. Így ezekben a pontokban <strong>végtelen sok (megszámlálhatóan végtelen) másodfajú</strong> szakadása van.</li>
                            </ul>
                            <p>Mivel $1$ darab elsőfajú és végtelen sok másodfajú szakadása van, az első négy állítás mindegyike hamis.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{x \\to \\infty} \\frac{\\sqrt{4x + 1} - 2\\sqrt{x}}{\\sqrt{9x - 2} - 3\\sqrt{x}} = \\text{?}$</p>
                    <p>☐ $\\frac{2}{3}$ &nbsp;&nbsp;&nbsp; ☐ $-\\frac{2}{3}$ &nbsp;&nbsp;&nbsp; ☐ $-\\frac{3}{8}$ &nbsp;&nbsp;&nbsp; ☐ $-\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $-\\frac{3}{4}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-\\frac{3}{4}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Mind a számlálóban, mind a nevezőben $\\infty - \\infty$ határozatlan alak áll. Bővítsük mindkettőt a konjugáltjával ($a - b = \\frac{a^2 - b^2}{a + b}$):</p>
                            $$\\frac{\\sqrt{4x + 1} - 2\\sqrt{x}}{\\sqrt{9x - 2} - 3\\sqrt{x}} = \\frac{(4x + 1) - 4x}{(9x - 2) - 9x} \\cdot \\frac{\\sqrt{9x - 2} + 3\\sqrt{x}}{\\sqrt{4x + 1} + 2\\sqrt{x}} = \\frac{1}{-2} \\cdot \\frac{\\sqrt{9x - 2} + 3\\sqrt{x}}{\\sqrt{4x + 1} + 2\\sqrt{x}}.$$
                            <p>Egyszerűsítsünk $\\sqrt{x}$-szel ($x > 0$) a második tört számlálójában és nevezőjében:</p>
                            $$= -\\frac{1}{2} \\cdot \\frac{\\sqrt{9 - \\frac{2}{x}} + 3}{\\sqrt{4 + \\frac{1}{x}} + 2} \\xrightarrow{x \\to \\infty} -\\frac{1}{2} \\cdot \\frac{\\sqrt{9} + 3}{\\sqrt{4} + 2} = -\\frac{1}{2} \\cdot \\frac{6}{4} = \\mathbf{-\\frac{3}{4}}.$$
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont (egy-egy feladat pontszáma nem csökken $0$ alá).</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> $z^{5} - 8iz^{2} = 0$ ($z \\in \\mathbb{C}$):</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Az egyenletnek minden gyöke $2$ abszolút értékű</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Az egyenletnek van tisztán képzetes, nem nulla gyöke</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">Az egyenletnek pontosan $5$ különböző gyöke van</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Emeljük ki a $z^2$ tényezőt: $z^2(z^3 - 8i) = 0$. Ebből adódnak a gyökök:</p>
                            <ul>
                                <li>$z^2 = 0 \\implies z_3 = z_4 = 0$ (kétszeres gyök az origóban).</li>
                                <li>$z^3 = 8i = 8e^{i\\frac{\\pi}{2}} \\implies z_k = 2e^{i\\left(\\frac{\\pi}{6} + k\\frac{2\\pi}{3}\\right)}$ ($k = 0, 1, 2$), vagyis:
                                $$z_0 = 2e^{i\\frac{\\pi}{6}}, \\qquad z_1 = 2e^{i\\frac{5\\pi}{6}}, \\qquad z_2 = 2e^{i\\frac{3\\pi}{2}} = -2i.$$</li>
                            </ul>
                            <svg viewBox="0 0 240 240" style="max-width: 100%; height: auto; color: var(--text-main);">
                                <line x1="20" y1="120" x2="220" y2="120" stroke="currentColor" stroke-width="1.2"/>
                                <polygon points="220,120 213,117 213,123" fill="currentColor"/>
                                <text x="212" y="135" font-size="11" fill="currentColor">Re</text>
                                <line x1="120" y1="220" x2="120" y2="20" stroke="currentColor" stroke-width="1.2"/>
                                <polygon points="120,20 117,27 123,27" fill="currentColor"/>
                                <text x="126" y="28" font-size="11" fill="currentColor">Im</text>
                                <circle cx="120" cy="120" r="70" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/>
                                <line x1="120" y1="120" x2="180.6" y2="85" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="180.6" cy="85" r="3" fill="currentColor"/>
                                <text x="185" y="83" font-size="11" fill="currentColor">z₀</text>
                                <line x1="120" y1="120" x2="59.4" y2="85" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="59.4" cy="85" r="3" fill="currentColor"/>
                                <text x="42" y="83" font-size="11" fill="currentColor">z₁</text>
                                <line x1="120" y1="120" x2="120" y2="190" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="120" cy="190" r="3" fill="currentColor"/>
                                <text x="126" y="198" font-size="11" fill="currentColor">z₂ = -2i</text>
                                <circle cx="120" cy="120" r="3.5" fill="currentColor"/>
                                <text x="126" y="114" font-size="11" fill="currentColor">z₃ = z₄ = 0</text>
                            </svg>
                            <ul>
                                <li><strong>Minden gyöke $2$ abszolút értékű – Hamis:</strong> A $z = 0$ is gyök, amelynek abszolút értéke $0 \\ne 2$.</li>
                                <li><strong>Van tisztán képzetes, nem nulla gyöke – Igaz:</strong> A $z_2 = -2i$ ilyen gyök.</li>
                                <li><strong>Pontosan $5$ különböző gyöke van – Hamis:</strong> A $0$ kétszeres multiplicitású gyök, így összesen csak $4$ különböző gyök létezik ($0, z_0, z_1, z_2$).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Legyenek adottak az alábbi állítások egy $(a_{n})$ valós sorozatról:<br>
                    a) Az $(a_{n})$ sorozat korlátos.<br>
                    b) Az $(a_{n})$ sorozat konvergens.<br>
                    c) Az $(a_{n})$ sorozat monoton.</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">a) és b) maga után vonja c)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">b) és c) maga után vonja a)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">c) és a) maga után vonja b)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <ul>
                                <li><strong>a) és b) maga után vonja c)-t – Hamis:</strong> Ellenpélda az $a_n = \\frac{(-1)^n}{n}$ sorozat, amely korlátos és konvergens ($a_n \\to 0$), de váltakozó előjele miatt nem monoton.</li>
                                <li><strong>b) és c) maga után vonja a)-t – Igaz:</strong> Minden konvergens sorozat korlátos (már önmagában b)-ből is következik a)).</li>
                                <li><strong>c) és a) maga után vonja b)-t – Igaz:</strong> A monoton sorozatok konvergenciájának tétele szerint ha egy sorozat monoton és korlátos, akkor konvergens.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Legyen $f(x) = \\frac{\\operatorname{arctg}(x^{2} + x)}{x^{2} - 1}$, ahol $D_{f}$ a lehető legbővebb valós halmaz:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$ az értelmezési tartományán folytonos</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to \\infty} f(x) = 1$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$-nek van megszüntethető szakadása</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$-nek van másodfajú szakadása</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I, I</strong></p>
                            <p>A függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\{-1, 1\\}$.</p>
                            <ul>
                                <li><strong>$f$ az értelmezési tartományán folytonos – Igaz:</strong> Elemi folytonos függvények kompozíciója és hányadosa ott, ahol a nevező nem nulla.</li>
                                <li><strong>$\\lim_{x \\to \\infty} f(x) = 1$ – Hamis:</strong> Mivel a számláló korlátos ($\\lim_{x \\to \\pm\\infty} \\operatorname{arctg}(x^2 + x) = \\frac{\\pi}{2}$), a nevező pedig tart $+\\infty$-be, így $\\lim_{x \\to \\infty} f(x) = 0 \\ne 1$.</li>
                                <li><strong>$f$-nek van megszüntethető szakadása – Igaz:</strong> Az $x = -1$ pontban $\\frac{0}{0}$ határozatlan alakot kapunk. A L'Hospital-szabállyal:
                                    $$\\lim_{x \\to -1} \\frac{\\operatorname{arctg}(x^2 + x)}{x^2 - 1} = \\lim_{x \\to -1} \\frac{\\frac{2x + 1}{1 + (x^2 + x)^2}}{2x} = \\frac{-1}{-2} = \\frac{1}{2}.$$
                                    Mivel a határérték végesként létezik, itt megszüntethető (elsőfajú) szakadása van.</li>
                                <li><strong>$f$-nek van másodfajú szakadása – Igaz:</strong> Az $x = 1$ pontban a számláló $\\operatorname{arctg}(2) > 0$-hoz tart, a nevező pedig előjelváltással $0$-hoz, ezért $\\lim_{x \\to 1^{\\pm}} f(x) = \\pm\\infty$.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2023_01_09_vd2_b_teljes",
            year: "2023.01.09.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2023.01.09. – VD2-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\frac{(n - 1)!}{2^{n} - n^{3}} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $\\infty$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $+\\infty$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt $2^n$-nel:</p>
                            $$\\lim_{n \\to \\infty} \\frac{(n - 1)!}{2^{n} - n^{3}} = \\lim_{n \\to \\infty} \\frac{\\frac{(n - 1)!}{2^{n}}}{1 - \\frac{n^{3}}{2^{n}}}.$$
                            <p>A nevezetes nagyságrendi viszonyok alapján a faktoriális gyorsabban tart a végtelenbe, mint az exponenciális függvény ($\\lim_{n \\to \\infty} \\frac{(n - 1)!}{2^n} = +\\infty$), míg az exponenciális gyorsabban nő a hatványfüggvénynél ($\\lim_{n \\to \\infty} \\frac{n^3}{2^n} = 0$). Így a tört $+\\infty$-be tart (előjele elegendően nagy $n$-re pozitív).</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> $\\operatorname{Im}\\left(\\frac{|1 + i|}{2 - i}\\right) = \\text{?}$</p>
                    <p>☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{i}{2}$ &nbsp;&nbsp;&nbsp; ☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{\\sqrt{5}}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{\\sqrt{2}}{5}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{\\sqrt{2}}{5}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Számoljuk ki a számlálóban lévő abszolút értéket: $|1 + i| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$. Ezután bővítsük a törtet a nevező konjugáltjával ($2 + i$):</p>
                            $$\\frac{\\sqrt{2}}{2 - i} = \\frac{\\sqrt{2}(2 + i)}{(2 - i)(2 + i)} = \\frac{2\\sqrt{2} + \\sqrt{2}i}{4 - i^2} = \\frac{2\\sqrt{2} + \\sqrt{2}i}{5} = \\frac{2\\sqrt{2}}{5} + \\frac{\\sqrt{2}}{5}i.$$
                            <p>A komplex szám képzetes része tehát $\\operatorname{Im}\\left(\\frac{|1 + i|}{2 - i}\\right) = \\mathbf{\\frac{\\sqrt{2}}{5}}$ (fontos, hogy a képzetes rész valós szám, így az $i$ nem szerepel benne!).</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Mennyi az $a_{n} = \\sin\\left(\\frac{n\\pi}{3}\\right) \\cdot \\frac{n^{2} + n}{(n + 1)(n + 2)}$ sorozat limesz szuperiorja?</p>
                    <p>☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $-\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{\\sqrt{3}}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{\\sqrt{3}}{2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A második tényező konvergens, határértéke:</p>
                            $$\\lim_{n \\to \\infty} \\frac{n^2 + n}{(n + 1)(n + 2)} = \\lim_{n \\to \\infty} \\frac{n^2 + n}{n^2 + 3n + 2} = 1.$$
                            <p>Az első tényező periodikusan ismétlődik az $n \\in \\mathbb{N}$ indexek mentén:</p>
                            $$\\sin\\left(\\frac{n\\pi}{3}\\right) = \\begin{cases} \\frac{\\sqrt{3}}{2}, & \\text{ha } n = 6k + 1 \\text{ vagy } n = 6k + 2 \\\\ 0, & \\text{ha } n = 3k \\\\ -\\frac{\\sqrt{3}}{2}, & \\text{ha } n = 6k + 4 \\text{ vagy } n = 6k + 5 \\end{cases}$$
                            <p>A sorozat torlódási pontjainak halmaza $\\left\\{-\\frac{\\sqrt{3}}{2},\\; 0,\\; \\frac{\\sqrt{3}}{2}\\right\\}$, ezek közül a legnagyobb (a limesz szuperior) <strong>$\\frac{\\sqrt{3}}{2}$</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Legyen $f(x) = \\frac{\\sin(2x)}{x}$, ha $x > 0$, és $f(x) = \\frac{x}{\\ln(2x + 1)}$, ha $x < 0$. Hogyan viselkedik $f$ az origóban?</p>
                    <p>☐ folytonos &nbsp;&nbsp;&nbsp; ☐ elsőfajú, véges ugrás típusú szakadása van &nbsp;&nbsp;&nbsp; ☐ elsőfajú, megszüntethető szakadása van &nbsp;&nbsp;&nbsp; ☐ másodfajú szakadása van</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: elsőfajú, véges ugrás típusú szakadása van</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Számoljuk ki a jobb és a bal oldali határértéket az $x_0 = 0$ pontban:</p>
                            <ul>
                                <li><strong>Jobb oldali határérték:</strong>
                                $$\\lim_{x \\to 0^+} f(x) = \\lim_{x \\to 0^+} \\frac{\\sin(2x)}{2x} \\cdot 2 = 1 \\cdot 2 = 2.$$</li>
                                <li><strong>Bal oldali határérték (L'Hospital-szabállyal, $\\frac{0}{0}$ alak):</strong>
                                $$\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} \\frac{x}{\\ln(2x + 1)} = \\lim_{x \\to 0^-} \\frac{1}{\\frac{2}{2x + 1}} = \\frac{1}{2}.$$</li>
                            </ul>
                            <p>Mivel mindkét egyoldali határérték véges számként létezik, de nem egyeznek meg ($2 \\ne \\frac{1}{2}$), a függvénynek <strong>elsőfajú, véges ugrás típusú szakadása van</strong> az origóban.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\sqrt[n]{\\sqrt[n]{2^{n} + e^{n}}} = \\text{?}$</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $2 + e$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Először határozzuk meg a belső sorozat, $b_n = \\sqrt[n]{2^n + e^n}$ határértékét. Mivel $2 < e$, ezért $e^n < 2^n + e^n < 2e^n$, és $n$-edik gyököt vonva:</p>
                            $$e = \\sqrt[n]{e^n} < \\sqrt[n]{2^n + e^n} < \\sqrt[n]{2e^n} = \\sqrt[n]{2} \\cdot e \\xrightarrow{n \\to \\infty} 1 \\cdot e = e.$$
                            <p>A rendőrelv alapján $\\lim_{n \\to \\infty} b_n = e$. Elegendően nagy $n$-ekre tehát $e - \\varepsilon < b_n < e + \\varepsilon$, amiből ismét $n$-edik gyököt vonva:</p>
                            $$\\sqrt[n]{e - \\varepsilon} < \\sqrt[n]{b_n} < \\sqrt[n]{e + \\varepsilon}.$$
                            <p>A rendőrelv ismételt alkalmazásával a határérték <strong>$1$</strong>.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont (egy-egy feladat pontszáma nem csökken $0$ alá).</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Tekintsük az $a_{1} = 3$, $a_{n+1} = 8 - \\frac{12}{a_{n}}$ rekurzióval adott sorozatot!</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">A sorozat monoton nő.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">A sorozatnak felső korlátja az $5$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">A sorozat konvergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I</strong></p>
                            <ul>
                                <li><strong>A sorozat monoton nő – Igaz:</strong> Teljes indukcióval igazolható, hogy $a_n < a_{n+1}$ minden $n \\ge 1$-re: $a_1 = 3 < a_2 = 8 - \\frac{12}{3} = 4$, és ha $0 < a_n < a_{n+1}$, akkor $\\frac{1}{a_n} > \\frac{1}{a_{n+1}} \\implies a_{n+1} = 8 - \\frac{12}{a_n} < 8 - \\frac{12}{a_{n+1}} = a_{n+2}$.</li>
                                <li><strong>A sorozatnak felső korlátja az $5$ – Hamis:</strong> Számoljuk ki az első néhány tagot: $a_1 = 3$, $a_2 = 4$, $a_3 = 8 - \\frac{12}{4} = 5$, $a_4 = 8 - \\frac{12}{5} = 5{,}6 > 5$, így az $5$ nem felső korlát.</li>
                                <li><strong>A sorozat konvergens – Igaz:</strong> Teljes indukcióval látható, hogy $a_n < 6$ minden $n$-re ($a_1 = 3 < 6$, és $a_n < 6 \\implies 8 - \\frac{12}{a_n} < 8 - 2 = 6$). Mivel a sorozat monoton nő és felülről korlátos, konvergens (határértéke $6$).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Legyen $f$ tetszőleges, a nulla egy környezetében értelmezett valós függvény:<br>
                    a) $f$ folytonos az origóban.<br>
                    b) $f$ deriválható az origóban.<br>
                    c) $f$-nek létezik a bal és a jobb oldali deriváltja az origóban.</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">a) maga után vonja c)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">b) maga után vonja a)-t és c)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">c) maga után vonja a)-t.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <ul>
                                <li><strong>a) maga után vonja c)-t – Hamis:</strong> A folytonosságból nem következik a (féloldali) deriválhatóság; ellenpélda az $f(x) = \\sqrt{|x|}$ függvény, amely folytonos az origóban, de féloldali deriváltjai $\\pm\\infty$-ek.</li>
                                <li><strong>b) maga után vonja a)-t és c)-t – Igaz:</strong> Ha $f$ differenciálható az origóban, akkor ott folytonos is, valamint mindkét féloldali deriváltja végesként létezik (és megegyezik).</li>
                                <li><strong>c) maga után vonja a)-t – Igaz:</strong> Ha $f$-nek létezik véges bal oldali deriváltja, akkor balról folytonos; ha létezik véges jobb oldali deriváltja, akkor jobbról folytonos. A kettő együtt pedig biztosítja a folytonosságot az origóban.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Legyen $f(x) = e^{\\frac{1}{1 - x}}$, $D_{f} = \\mathbb{R} \\setminus \\{1\\}$:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to 1 - 0} f(x) = 0$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f'(x) > 0$ minden $x \\in D_{f}$ esetén</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to 1 + 0} f(x) = 0$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$ monoton nő $D_{f}$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I, H</strong></p>
                            <ul>
                                <li><strong>$\\lim_{x \\to 1 - 0} f(x) = 0$ – Hamis:</strong> Ha $x \\to 1^-$, akkor $1 - x \\to 0^+$, így a kitevő $\\frac{1}{1 - x} \\to +\\infty$, tehát $\\lim_{x \\to 1^-} e^{\\frac{1}{1 - x}} = +\\infty$.</li>
                                <li><strong>$f'(x) > 0$ minden $x \\in D_{f}$ esetén – Igaz:</strong> A láncszabály alapján:
                                    $$f'(x) = e^{\\frac{1}{1 - x}} \\cdot \\frac{1}{(1 - x)^2} > 0 \\qquad \\forall x \\in \\mathbb{R} \\setminus \\{1\\}.$$</li>
                                <li><strong>$\\lim_{x \\to 1 + 0} f(x) = 0$ – Igaz:</strong> Ha $x \\to 1^+$, akkor $1 - x \\to 0^-$, így $\\frac{1}{1 - x} \\to -\\infty$, ezért $\\lim_{x \\to 1^+} e^{\\frac{1}{1 - x}} = 0$.</li>
                                <li><strong>$f$ monoton nő $D_{f}$-en – Hamis:</strong> Bár $f'(x) > 0$ mindenhol az értelmezési tartományon, a $D_f$ nem összefüggő intervallum (az $x = 1$ helyen szakadása van): például $0 < 2$, mégis $f(0) = e > f(2) = e^{-1}$.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024_01_21_vd4_teljes",
            year: "2024.01.21.",
            examNumber: 4,
            type: "Vizsga",
            imsc: false,
            title: "2024.01.21. – VD4-teszt",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{x \\cdot \\sin(x)}{e^{x} - x - 1} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $2$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A határérték $\\frac{0}{0}$ típusú határozatlan alak, ezért alkalmazzuk kétszer a L'Hospital-szabályt:</p>
                            $$\\lim_{x \\to 0} \\frac{x \\cdot \\sin(x)}{e^{x} - x - 1} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{\\sin(x) + x\\cos(x)}{e^{x} - 1}$$
                            <p>Mivel ez még mindig $\\frac{0}{0}$ alakú, ismételjük meg a L'Hospital-szabályt:</p>
                            $$\\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{\\cos(x) + \\cos(x) - x\\sin(x)}{e^{x}} = \\lim_{x \\to 0} \\frac{2\\cos(x) - x\\sin(x)}{e^{x}} = \\frac{2 \\cdot 1 - 0}{1} = 2$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> A $z^{7} + z^{4} - 2z = 0$ egyenlet gyökeinek összege</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Az algebra alaptétele szerint a $7$-edfokú polinomnak (multiplicitással számolva) $7$ komplex gyöke van ($z_1, z_2, \\dots, z_7$), így gyöktényezős alakja:</p>
                            $$z^{7} + z^{4} - 2z = (z - z_{1})(z - z_{2})\\cdots(z - z_{7}) = z^{7} - (z_{1} + z_{2} + \\dots + z_{7})z^{6} + \\dots$$
                            <p>A Viète-formulák alapján a gyökök összege a $z^6$-os tag együtthatójának ellentettje. Mivel a polinomban nem szerepel $z^6$-os tag (együtthatója $0$), a gyökök összege <strong>$0$</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Az $a_{0} = 3$, $\\displaystyle a_{n+1} = 9 - \\frac{8}{a_{n}}$ rekurzióval definiált sorozat elemeiből álló halmaz szuprémuma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $8$ &nbsp;&nbsp;&nbsp; ☐ $9$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $8$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Keressük meg a rekurzió fixpontjait ($a_n \\to A$ feltételezéssel):</p>
                            $$A = 9 - \\frac{8}{A} \\iff A^{2} - 9A + 8 = 0 \\iff (A - 1)(A - 8) = 0 \\implies A_{1} = 1, \\quad A_{2} = 8$$
                            <p>Teljes indukcióval belátható, hogy minden $n \\in \\mathbb{N}$ esetén $3 \\le a_{n} < 8$ (ha $3 \\le a_n < 8$, akkor $9 - \\frac{8}{3} \\le 9 - \\frac{8}{a_n} < 9 - \\frac{8}{8} = 8$). Továbbá a sorozat szigorúan monoton növekvő, mert:</p>
                            $$a_{n+1} - a_{n} = 9 - \\frac{8}{a_{n}} - a_{n} = \\frac{-a_{n}^{2} + 9a_{n} - 8}{a_{n}} = \\frac{(8 - a_{n})(a_{n} - 1)}{a_{n}} > 0$$
                            <p>Mivel a sorozat szigorúan monoton növekvő és felülről korlátos, konvergál a szuprémumához: $\\sup \\{a_n \\mid n \\in \\mathbb{N}\\} = \\lim_{n \\to \\infty} a_n = 8$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $f(x) = \\operatorname{th}(x)$ függvény</p>
                    <p>☐ szakadásai elsőfajúak; &nbsp;&nbsp;&nbsp; ☐ mindenütt folytonos; &nbsp;&nbsp;&nbsp; ☐ első- és másodfajú szakadással is rendelkezik; &nbsp;&nbsp;&nbsp; ☐ csak másodfajú szakadással rendelkezik;</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: mindenütt folytonos</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A hiperbolikus tangens definíció szerint a hiperbolikus szinusz és a hiperbolikus koszinusz hányadosa:</p>
                            $$\\operatorname{th}(x) = \\frac{\\operatorname{sh}(x)}{\\operatorname{ch}(x)} = \\frac{e^{x} - e^{-x}}{e^{x} + e^{-x}}$$
                            <p>Mivel az exponenciális függvény minden $x \\in \\mathbb{R}$-re folytonos, és a nevező szigorúan pozitív ($e^x + e^{-x} \\ge 2 > 0$ minden $x \\in \\mathbb{R}$ esetén), két mindenütt folytonos függvény hányadosaként $\\operatorname{th}(x)$ <strong>mindenütt folytonos</strong> a teljes $\\mathbb{R}$ számegyenesen.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> Az $f(x) = \\sqrt{1 - x^{2}}$, $x \\in [-1, +1]$ függvény grafikonjának ívhossza az adott intervallumon</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $\\operatorname{ch}(1)$ &nbsp;&nbsp;&nbsp; ☐ $2e$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\pi$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Az $y = \\sqrt{1 - x^2}$ egyenlet ekvivalens az $x^2 + y^2 = 1$ ($y \\ge 0$) feltétellel, vagyis a függvény grafikonja az origó középpontú, $r = 1$ egységsugarú kör felső félköríve:</p>
                            <div style="margin: 0.75rem 0; max-width: 300px;">
                                <svg viewBox="0 0 260 150" style="max-width: 100%; height: auto; color: var(--text-main);">
                                    <line x1="15" y1="120" x2="245" y2="120" stroke="currentColor" stroke-width="1.5" />
                                    <polygon points="245,120 237,116 237,124" fill="currentColor" />
                                    <line x1="130" y1="140" x2="130" y2="12" stroke="currentColor" stroke-width="1.5" />
                                    <polygon points="130,12 126,20 134,20" fill="currentColor" />
                                    <path d="M 50 120 A 80 80 0 0 1 210 120" fill="none" stroke="currentColor" stroke-width="2.5" />
                                    <line x1="50" y1="116" x2="50" y2="124" stroke="currentColor" stroke-width="1.5" />
                                    <line x1="210" y1="116" x2="210" y2="124" stroke="currentColor" stroke-width="1.5" />
                                    <text x="42" y="138" font-size="13" fill="currentColor">-1</text>
                                    <text x="203" y="138" font-size="13" fill="currentColor">+1</text>
                                    <text x="136" y="34" font-size="13" fill="currentColor">1</text>
                                    <text x="188" y="55" font-size="13" fill="currentColor">f(x)</text>
                                </svg>
                            </div>
                            <p>A félkörív hossza geometriailag $L = \\frac{2r\\pi}{2} = \\pi$. Ugyanezt kapjuk az ívhossz-képlettel is ($f'(x) = \\frac{-x}{\\sqrt{1-x^2}}$):</p>
                            $$L = \\int_{-1}^{1} \\sqrt{1 + \\bigl(f'(x)\\bigr)^{2}}\\,dx = \\int_{-1}^{1} \\sqrt{1 + \\frac{x^{2}}{1 - x^{2}}}\\,dx = \\int_{-1}^{1} \\frac{1}{\\sqrt{1 - x^{2}}}\\,dx = \\Bigl[ \\arcsin(x) \\Bigr]_{-1}^{1} = \\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right) = \\pi$$
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Az $\\displaystyle \\int_{a}^{b} \\operatorname{sh}(x)\\,dx$ integrál értéke $0$,</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a = -2$, &nbsp; $b = 2$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a = 0$, &nbsp; $b = 2\\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $a = -\\infty$, &nbsp; $b = \\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H</strong></p>
                            <ul>
                                <li><strong>Ha $a = -2$, $b = 2$ – Igaz:</strong> A $\\operatorname{sh}(x) = \\frac{e^x - e^{-x}}{2}$ páratlan függvény ($\\operatorname{sh}(-x) = -\\operatorname{sh}(x)$), ezért az origóra szimmetrikus $[-2, 2]$ intervallumon vett integrálja $0$.</li>
                                <li><strong>Ha $a = 0$, $b = 2\\pi$ – Hamis:</strong> Mivel $x > 0$ esetén $\\operatorname{sh}(x) > 0$, a határozott integrál szigorúan pozitív: $\\int_{0}^{2\\pi} \\operatorname{sh}(x)\\,dx = \\bigl[\\operatorname{ch}(x)\\bigr]_{0}^{2\\pi} = \\operatorname{ch}(2\\pi) - 1 > 0$.</li>
                                <li><strong>Ha $a = -\\infty$, $b = \\infty$ – Hamis:</strong> Az improprius integrál létezéséhez a $\\int_{0}^{+\\infty} \\operatorname{sh}(x)\\,dx$ integrálnak is konvergensnek kellene lennie, ám $\\lim_{\\Omega \\to +\\infty} \\int_{0}^{\\Omega} \\operatorname{sh}(x)\\,dx = \\lim_{\\Omega \\to +\\infty} (\\operatorname{ch}(\\Omega) - 1) = +\\infty$, így az integrál divergens.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Tudjuk, hogy $(a_{n})$ végtelenhez tartó, $(b_{n})$ korlátos, $(c_{n})$ konvergens sorozat. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$(a_{n} + b_{n})$ végtelenhez tart.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$(a_{n}b_{n})$ végtelenhez tart.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$(b_{n}c_{n})$ konvergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H</strong></p>
                            <ul>
                                <li><strong>$(a_{n} + b_{n})$ végtelenhez tart – Igaz:</strong> Mivel $(b_n)$ korlátos, létezik $K > 0$, hogy $|b_n| \\le K$ minden $n$-re. Ha $a_n \\to +\\infty$, akkor $a_n + b_n \\ge a_n - K \\to +\\infty$ (és analóg módon ha $a_n \\to -\\infty$, akkor $a_n + b_n \\le a_n + K \\to -\\infty$).</li>
                                <li><strong>$(a_{n}b_{n})$ végtelenhez tart – Hamis:</strong> Ha például $b_n = 0$ minden $n$-re (amely korlátos), akkor $a_n b_n = 0$, ami $0$-hoz konvergál.</li>
                                <li><strong>$(b_{n}c_{n})$ konvergens – Hamis:</strong> Ellenpélda: $b_n = (-1)^n$ (korlátos) és $c_n = 1$ (konvergens). Szorzatuk $b_n c_n = (-1)^n$, amely divergens.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> $f(x) = xe^{-x^{2}}$</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to -\\infty} f(x) = 0$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$-nek nincs inflexiója $[-1, +1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">A függvény páros.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$-nek van lokális szélsőértéke $[0, 1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H, I</strong></p>
                            <div style="margin: 0.75rem 0; max-width: 360px;">
                                <svg viewBox="0 0 320 180" style="max-width: 100%; height: auto; color: var(--text-main);">
                                    <line x1="15" y1="90" x2="305" y2="90" stroke="currentColor" stroke-width="1.2" />
                                    <polygon points="305,90 298,87 298,93" fill="currentColor" />
                                    <line x1="160" y1="170" x2="160" y2="10" stroke="currentColor" stroke-width="1.2" />
                                    <polygon points="160,10 157,17 163,17" fill="currentColor" />
                                    <path d="M 20 91 C 65 93, 95 150, 118 150 C 138 150, 148 115, 160 90 C 172 65, 182 30, 202 30 C 225 30, 255 87, 300 89" fill="none" stroke="currentColor" stroke-width="2.2" />
                                    <line x1="184" y1="30" x2="220" y2="30" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,2" />
                                    <line x1="100" y1="150" x2="136" y2="150" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,2" />
                                    <circle cx="160" cy="90" r="3.5" fill="currentColor" />
                                    <circle cx="202" cy="30" r="3.5" fill="currentColor" />
                                    <circle cx="118" cy="150" r="3.5" fill="currentColor" />
                                    <text x="195" y="22" font-size="11" fill="currentColor">lok. max (1/√2)</text>
                                    <text x="58" y="166" font-size="11" fill="currentColor">lok. min (-1/√2)</text>
                                    <text x="166" y="103" font-size="11" fill="currentColor">inflexió (0)</text>
                                </svg>
                            </div>
                            <ul>
                                <li><strong>$\\lim_{x \\to -\\infty} f(x) = 0$ – Igaz:</strong> Mivel $e^{x^2}$ sokkal gyorsabban tart $+\\infty$-be, mint $|x|$ (vagy L'Hospital-szabállyal), $\\lim_{x \\to -\\infty} \\frac{x}{e^{x^2}} = 0$.</li>
                                <li><strong>$f$-nek nincs inflexiója $[-1, +1]$-en – Hamis:</strong> Számítsuk ki a második deriváltat:
                                    $$f''(x) = e^{-x^2}(-4x) - 2x e^{-x^2}(1 - 2x^2) = 2x e^{-x^2}(2x^2 - 3) = 4x e^{-x^2}\\left(x - \\sqrt{\\frac{3}{2}}\\right)\\left(x + \\sqrt{\\frac{3}{2}}\\right)$$
                                    Az $x = 0 \\in [-1, +1]$ pontban $f''(0) = 0$ és $f''$ előjelet vált ($+ \\to -$), így az origóban inflexiós pontja van.</li>
                                <li><strong>A függvény páros – Hamis:</strong> $f(-x) = (-x)e^{-(-x)^2} = -xe^{-x^2} = -f(x)$, tehát a függvény <strong>páratlan</strong>.</li>
                                <li><strong>$f$-nek van lokális szélsőértéke $[0, 1]$-en – Igaz:</strong>
                                    $$f'(x) = e^{-x^2}(1 - 2x^2) = 0 \\iff x = \\pm\\frac{1}{\\sqrt{2}}$$
                                    Mivel $\\frac{1}{\\sqrt{2}} \\approx 0{,}707 \\in [0, 1]$ és $f'$ itt pozitívból negatívba vált előjelet, a függvénynek lokális maximuma van $[0, 1]$-en.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024_01_14_vd3_a_teljes",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2024.01.14. – VD3-teszt (A variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\frac{2n! + (-1)^{n}n^{2}}{(n + 1)! + 2^{n}} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $\\infty$ &nbsp;&nbsp;&nbsp; ☐ nem létezik &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt $n!$-sal (felhasználva, hogy $(n + 1)! = (n + 1) \\cdot n!$):</p>
                            $$\\lim_{n \\to \\infty} \\frac{2n! + (-1)^{n}n^{2}}{(n + 1)! + 2^{n}} = \\lim_{n \\to \\infty} \\frac{2 + (-1)^{n} \\cdot \\frac{n^{2}}{n!}}{(n + 1) + \\frac{2^{n}}{n!}}$$
                            <p>A nevezetes nagyságrendi becslések ($n^2 \\ll 2^n \\ll n!$) miatt $\\lim_{n \\to \\infty} \\frac{n^2}{n!} = 0$ és $\\lim_{n \\to \\infty} \\frac{2^n}{n!} = 0$, miközben a nevezőben $n + 1 \\to +\\infty$. Így a határérték:</p>
                            $$= \\frac{2 + 0}{+\\infty + 0} = 0$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> A $z^{7} + 3z^{5} - 4z^{3} = 0$ egyenlet legnagyobb képzetes részű gyöke</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $i$ &nbsp;&nbsp;&nbsp; ☐ $2i$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $1 + 2i$ &nbsp;&nbsp;&nbsp; ☐ $-1 + 3i$</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $2i$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Emeljük ki a $z^3$ közös tényezőt, majd bontsuk szorzattá a negyedfokú kifejezést:</p>
                            $$z^{7} + 3z^{5} - 4z^{3} = z^{3}(z^{4} + 3z^{2} - 4) = z^{3}(z^{2} + 4)(z^{2} - 1) = z^{3}(z + 2i)(z - 2i)(z + 1)(z - 1) = 0$$
                            <p>Az egyenlet gyökei: $z_{1,2,3} = 0$, $z_4 = -2i$, $z_5 = 2i$, $z_6 = -1$, $z_7 = 1$. Ezek közül a legnagyobb képzetes részű gyök a <strong>$2i$</strong> (amelynek képzetes része $\\operatorname{Im}(2i) = 2$).</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Az $a_{0} = 3$, $\\displaystyle a_{n+1} = 9 - \\frac{8}{a_{n}}$ rekurzióval definiált sorozat elemeiből álló halmaz infimuma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $8$ &nbsp;&nbsp;&nbsp; ☐ $9$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $3$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Vizsgáljuk meg a sorozat monotonitását! Az első két elemre: $a_0 = 3$ és $a_1 = 9 - \\frac{8}{3} = 6 + \\frac{1}{3} > a_0 > 0$.</p>
                            <p>Teljes indukcióval belátható, hogy minden $n \\in \\mathbb{N}$ esetén $0 < a_n < a_{n+1}$, hiszen az indukciós feltevésből ($0 < a_n < a_{n+1}$) következik, hogy:</p>
                            $$\\frac{1}{a_{n}} > \\frac{1}{a_{n+1}} \\implies -\\frac{8}{a_{n}} < -\\frac{8}{a_{n+1}} \\implies a_{n+1} = 9 - \\frac{8}{a_{n}} < 9 - \\frac{8}{a_{n+1}} = a_{n+2}$$
                            <p>Mivel az $(a_n)$ sorozat szigorúan monoton növekvő, a legkisebb eleme a kezdőtagja ($a_0 = 3$), így a sorozat elemeiből álló halmaz infimuma (alsó határa) $\\inf \\{a_n \\mid n \\in \\mathbb{N}\\} = a_0 = 3$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Legyen $f(x)$ az a függvény, melynek grafikonját az $(1; -1)$ pont környezetében az $x^{3} - x + y^{2} = 1$ implicit megadású görbe írja le!</p>
                    <p>☐ $f$-nek $x=1$-ben lokális minimumhelye van; &nbsp;&nbsp;&nbsp; ☐ $f$-nek $x=1$-ben lokális maximumhelye van; &nbsp;&nbsp;&nbsp; ☐ $f$ az $x=1$ kis környezetében monoton nő; &nbsp;&nbsp;&nbsp; ☐ $f$ az $x=1$ kis környezetében monoton fogy.</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $f$ az $x=1$ kis környezetében monoton nő</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Deriváljuk az $x^3 - x + \\bigl(y(x)\\bigr)^2 = 1$ egyenlet mindkét oldalát $x$ szerint (implicit deriválás a láncszabállyal):</p>
                            $$3x^{2} - 1 + 2y(x) \\cdot y'(x) = 0$$
                            <p>Helyettesítsük be az $(x_0, y_0) = (1, -1)$ pont koordinátáit:</p>
                            $$3(1)^{2} - 1 + 2(-1) \\cdot y'(1) = 0 \\iff 2 - 2y'(1) = 0 \\implies f'(1) = y'(1) = 1 > 0$$
                            <p>Az implicitfüggvény-tétel alapján $f'$ folytonos az $x = 1$ pont egy kis környezetében, és mivel $f'(1) = 1 > 0$, ebben a kis környezetben végig $f'(x) > 0$, tehát <strong>$f$ az $x = 1$ kis környezetében szigorúan monoton nő</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> A valós számegyenesen értelmezett $f(x) = 3x^{4} + x^{3} + x^{2} + 2x - 3$ függvény inflexiós pontjainak száma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Számítsuk ki a függvény első és második deriváltját:</p>
                            $$f'(x) = 12x^{3} + 3x^{2} + 2x + 2$$
                            $$f''(x) = 36x^{2} + 6x + 2 = 2(18x^{2} + 3x + 1)$$
                            <p>Vizsgáljuk meg a $18x^2 + 3x + 1 = 0$ másodfokú egyenlet diszkriminánsát:</p>
                            $$D = 3^{2} - 4 \\cdot 18 \\cdot 1 = 9 - 72 = -63 < 0$$
                            <p>Mivel $D < 0$ és a főegyüttható pozitív, $f''(x) > 0$ teljesül minden $x \\in \\mathbb{R}$-re. A függvény tehát a teljes valós számegyenesen szigorúan konvex, így <strong>$0$</strong> inflexiós pontja van.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{f(x)}{x} = 1$</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $f(x) = \\arcsin x$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $f(x) = \\operatorname{ch} x$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $f(x) = \\operatorname{arsh} x$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I</strong></p>
                            <ul>
                                <li><strong>Ha $f(x) = \\arcsin x$ – Igaz:</strong> L'Hospital-szabállyal a $\\frac{0}{0}$ alakra:
                                    $$\\lim_{x \\to 0} \\frac{\\arcsin x}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{\\frac{1}{\\sqrt{1 - x^{2}}}}{1} = 1$$
                                </li>
                                <li><strong>Ha $f(x) = \\operatorname{ch} x$ – Hamis:</strong> Mivel $\\lim_{x \\to 0} \\operatorname{ch} x = \\operatorname{ch}(0) = 1$, a határérték nem $\\frac{0}{0}$ alakú, hanem $\\lim_{x \\to 0\\pm} \\frac{\\operatorname{ch} x}{x} = \\pm\\infty$ (nem létezik).</li>
                                <li><strong>Ha $f(x) = \\operatorname{arsh} x$ – Igaz:</strong> L'Hospital-szabállyal a $\\frac{0}{0}$ alakra:
                                    $$\\lim_{x \\to 0} \\frac{\\operatorname{arsh} x}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{\\frac{1}{\\sqrt{1 + x^{2}}}}{1} = 1$$
                                </li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Az $a_{n} = \\sqrt[n]{n \\cdot 3^{n} + (-2)^{n}}$ sorozatnak torlódási pontja</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $1$ szám</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">a $2$ szám</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">a $3$ szám</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, H, I</strong></p>
                            <p><strong>Indoklás:</strong></p>
                            <p>Minden $n \\ge 1$ esetén $2^n < 3^n \\le \\frac{n}{2} \\cdot 3^n$ (utóbbi $n \\ge 2$-től teljesül), így alulról és felülről is megbecsülhetjük a sorozat tagjait:</p>
                            $$\\sqrt[n]{\\frac{n}{2} \\cdot 3^{n}} < \\sqrt[n]{n \\cdot 3^{n} + (-2)^{n}} < \\sqrt[n]{2n \\cdot 3^{n}}$$
                            <p>Átalakítva a szélső kifejezéseket és felhasználva a $\\lim_{n \\to \\infty} \\sqrt[n]{n} = 1$ és $\\lim_{n \\to \\infty} \\sqrt[n]{2} = 1$ nevezetes határértékeket:</p>
                            $$\\frac{\\sqrt[n]{n}}{\\sqrt[n]{2}} \\cdot 3 \\to 3 \\quad \\text{és} \\quad \\sqrt[n]{2} \\cdot \\sqrt[n]{n} \\cdot 3 \\to 3$$
                            <p>A rendőrelv alapján $\\lim_{n \\to \\infty} a_n = 3$. Mivel a sorozat konvergens, egyetlen torlódási pontja van: maga a határérték, vagyis a <strong>$3$</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Az $\\displaystyle f(x) = \\frac{2x + 1}{x^{3} + x}$ függvény racionális törtfüggvény parciális törtekre bontásában szerepel</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\frac{A}{x}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\frac{C}{x + 1}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\frac{B}{x^{2}}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$\\frac{Dx + E}{x^{2} + 1}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H, I</strong></p>
                            <p><strong>Indoklás:</strong></p>
                            <p>Bontsuk a nevezőt valós számok felett irreducibilis tényezők szorzatára: $x^{3} + x = x(x^{2} + 1)$.</p>
                            <p>Mivel az $x$ egyszeres lineáris tényező, az $x^2 + 1$ pedig valós gyökökkel nem rendelkező (irreducibilis) másodfokú tényező, a valódi racionális törtfüggvény parciális törtekre bontása:</p>
                            $$\\frac{2x + 1}{x^{3} + x} = \\frac{A}{x} + \\frac{Dx + E}{x^{2} + 1}$$
                            <p>Így a bontásban szerepel az $\\frac{A}{x}$ és a $\\frac{Dx + E}{x^2 + 1}$ tag, míg a $\\frac{C}{x + 1}$ és a $\\frac{B}{x^2}$ nem szerepel benne.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024_01_14_vd3_b_teljes",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2024.01.14. – VD3-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> Az $a_{0} = 3$, $\\displaystyle a_{n+1} = 9 - \\frac{8}{a_{n}}$ rekurzióval definiált sorozat elemeiből álló halmaz infimuma</p>
                    <p>☐ $8$ &nbsp;&nbsp;&nbsp; ☐ $9$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $3$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Mivel $a_0 = 3$ és $a_1 = 9 - \\frac{8}{3} = 6 + \\frac{1}{3} > a_0 > 0$, teljes indukcióval adódik, hogy $0 < a_n < a_{n+1}$ minden $n \\in \\mathbb{N}$-re:</p>
                            $$\\frac{1}{a_{n}} > \\frac{1}{a_{n+1}} \\implies a_{n+1} = 9 - \\frac{8}{a_{n}} < 9 - \\frac{8}{a_{n+1}} = a_{n+2}$$
                            <p>A szigorúan monoton növekvő sorozat legkisebb eleme a kezdőtagja, így $\\inf \\{a_n \\mid n \\in \\mathbb{N}\\} = a_0 = 3$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> A valós számegyenesen értelmezett $f(x) = 3x^{4} + x^{3} + x^{2} + 2x - 3$ függvény inflexiós pontjainak száma</p>
                    <p>☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $0$</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A függvény második deriváltja:</p>
                            $$f''(x) = 36x^{2} + 6x + 2 = 2(18x^{2} + 3x + 1)$$
                            <p>A másodfokú kifejezés diszkriminánsa $D = 3^2 - 4 \\cdot 18 \\cdot 1 = -63 < 0$, így $f''(x) > 0$ minden $x \\in \\mathbb{R}$-re. Mivel $f$ végig szigorúan konvex, <strong>$0$</strong> inflexiós pontja van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Legyen $f(x)$ az a függvény, melynek grafikonját az $(1; -1)$ pont környezetében az $x^{3} - x + y^{2} = 1$ implicit megadású görbe írja le!</p>
                    <p>☐ $f$ az $x=1$ kis környezetében monoton nő; &nbsp;&nbsp;&nbsp; ☐ $f$-nek $x=1$-ben lokális minimumhelye van; &nbsp;&nbsp;&nbsp; ☐ $f$ az $x=1$ kis környezetében monoton fogy; &nbsp;&nbsp;&nbsp; ☐ $f$-nek $x=1$-ben lokális maximumhelye van.</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $f$ az $x=1$ kis környezetében monoton nő</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Deriváljuk az $x^3 - x + \\bigl(y(x)\\bigr)^2 = 1$ egyenletet $x$ szerint:</p>
                            $$3x^{2} - 1 + 2y(x) \\cdot y'(x) = 0$$
                            <p>Behelyettesítve az $(1, -1)$ pontot: $3 - 1 - 2y'(1) = 0 \\implies f'(1) = y'(1) = 1 > 0$. Mivel $f'$ folytonos az $x = 1$ pont környezetében, $f'(x) > 0$ teljesül egy kis környezetben, tehát <strong>$f$ az $x = 1$ kis környezetében monoton nő</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\frac{2n! + (-1)^{n}n^{2}}{(n + 1)! + 2^{n}} = \\text{?}$</p>
                    <p>☐ $\\infty$ &nbsp;&nbsp;&nbsp; ☐ nem létezik &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt $n!$-sal:</p>
                            $$\\lim_{n \\to \\infty} \\frac{2n! + (-1)^{n}n^{2}}{(n + 1)! + 2^{n}} = \\lim_{n \\to \\infty} \\frac{2 + (-1)^{n} \\cdot \\frac{n^{2}}{n!}}{(n + 1) + \\frac{2^{n}}{n!}} = \\frac{2 + 0}{+\\infty + 0} = 0$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> A $z^{7} + 3z^{5} - 4z^{3} = 0$ egyenlet legnagyobb képzetes részű gyöke</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $i$ &nbsp;&nbsp;&nbsp; ☐ $2i$ &nbsp;&nbsp;&nbsp; ☐ $1 + 2i$ &nbsp;&nbsp;&nbsp; ☐ $-1 + 3i$</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $2i$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Bontsuk gyöktényezőkre a polinomot:</p>
                            $$z^{7} + 3z^{5} - 4z^{3} = z^{3}(z^{2} + 4)(z^{2} - 1) = z^{3}(z + 2i)(z - 2i)(z + 1)(z - 1) = 0$$
                            <p>A gyökök $0, \\pm 2i, \\pm 1$, amelyek közül a legnagyobb képzetes részű gyök a <strong>$2i$</strong>.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{f(x)}{x} = 1$</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $f(x) = \\arcsin x$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $f(x) = \\operatorname{arsh} x$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $f(x) = \\operatorname{ch} x$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, I, H</strong></p>
                            <ul>
                                <li><strong>Ha $f(x) = \\arcsin x$ – Igaz:</strong> $\\lim_{x \\to 0} \\frac{\\arcsin x}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{1}{\\sqrt{1 - x^2}} = 1$.</li>
                                <li><strong>Ha $f(x) = \\operatorname{arsh} x$ – Igaz:</strong> $\\lim_{x \\to 0} \\frac{\\operatorname{arsh} x}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{1}{\\sqrt{1 + x^2}} = 1$.</li>
                                <li><strong>Ha $f(x) = \\operatorname{ch} x$ – Hamis:</strong> Mivel $\\operatorname{ch}(0) = 1$, a határérték $\\lim_{x \\to 0\\pm} \\frac{\\operatorname{ch} x}{x} = \\pm\\infty$, tehát nem létezik.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Az $\\displaystyle f(x) = \\frac{2x + 1}{x^{3} + x}$ függvény racionális törtfüggvény parciális törtekre bontásában szerepel</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\frac{C}{x + 1}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\frac{A}{x}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\frac{Dx + E}{x^{2} + 1}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$\\frac{B}{x^{2}}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I, H</strong></p>
                            <p><strong>Indoklás:</strong></p>
                            <p>Mivel a nevező gyöktényezős felbontása $\\mathbb{R}$ felett $x^3 + x = x(x^2 + 1)$, a parciális törtekre bontás alakja:</p>
                            $$\\frac{2x + 1}{x^{3} + x} = \\frac{A}{x} + \\frac{Dx + E}{x^{2} + 1}$$
                            <p>Ezért csak az $\\frac{A}{x}$ és a $\\frac{Dx + E}{x^2 + 1}$ törtek szerepelnek a felbontásban.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Az $a_{n} = \\sqrt[n]{n \\cdot 3^{n} + (-2)^{n}}$ sorozatnak torlódási pontja</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $1$ szám</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">a $2$ szám</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">a $3$ szám</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, H, I</strong></p>
                            <p><strong>Indoklás:</strong></p>
                            <p>Elegendően nagy $n$-re ($n \\ge 2$) teljesül az alábbi becslés:</p>
                            $$\\frac{\\sqrt[n]{n}}{\\sqrt[n]{2}} \\cdot 3 = \\sqrt[n]{\\frac{n}{2} \\cdot 3^{n}} < \\sqrt[n]{n \\cdot 3^{n} + (-2)^{n}} < \\sqrt[n]{2n \\cdot 3^{n}} = \\sqrt[n]{2} \\cdot \\sqrt[n]{n} \\cdot 3$$
                            <p>Mivel $\\lim_{n \\to \\infty} \\sqrt[n]{n} = 1$ és $\\lim_{n \\to \\infty} \\sqrt[n]{2} = 1$, a rendőrelv alapján $\\lim_{n \\to \\infty} a_n = 3$. A konvergens sorozat egyetlen torlódási pontja a <strong>$3$</strong>.</p>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024_01_07_vd2_a_teljes",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2024.01.07. – VD2-teszt (A variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\int_{-\\pi/2}^{\\pi/2} \\sin^{2}(x)\\,dx = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{\\pi}{2}$ &nbsp;&nbsp;&nbsp; ☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{\\pi}{2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alkalmazzuk a $\\sin^2(x) = \\frac{1 - \\cos(2x)}{2}$ hatványcsökkentő (félszög-) azonosságot:</p>
                            $$\\int_{-\\pi/2}^{\\pi/2} \\sin^{2}(x)\\,dx = \\int_{-\\pi/2}^{\\pi/2} \\frac{1 - \\cos(2x)}{2}\\,dx = \\int_{-\\pi/2}^{\\pi/2} \\frac{1}{2}\\,dx - \\frac{1}{2}\\int_{-\\pi/2}^{\\pi/2} \\cos(2x)\\,dx$$
                            <p>Mivel a $\\cos(2x)$ függvény periódusa $\\pi$, a $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ teljes perióduson vett integrálja $0$:</p>
                            $$= \\left[ \\frac{x}{2} \\right]_{-\\pi/2}^{\\pi/2} - \\frac{1}{2} \\cdot 0 = \\frac{\\pi}{4} - \\left(-\\frac{\\pi}{4}\\right) = \\frac{\\pi}{2}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> A $z^{7} + 3z^{5} - 4z^{3} = 0$ egyenlet valós gyökeinek száma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ $6$ &nbsp;&nbsp;&nbsp; ☐ $7$</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $3$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Emeljük ki a $z^3$ közös tényezőt, és bontsuk gyöktényezőkre a polinomot:</p>
                            $$z^{7} + 3z^{5} - 4z^{3} = z^{3}(z^{4} + 3z^{2} - 4) = z^{3}(z^{2} + 4)(z^{2} - 1) = z^{3}(z + 2i)(z - 2i)(z + 1)(z - 1) = 0$$
                            <p>A különböző komplex gyökök: $0, -2i, 2i, -1, 1$. Ezek közül a különböző <strong>valós</strong> gyökök száma <strong>$3$</strong> (nevezetesen a $0$, a $-1$ és a $+1$).</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> A $\\displaystyle \\left(\\frac{n + 1}{n - 1}\\right)^{n^{2}}$ sorozat limesz szuperiorja</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $e^{2}$ &nbsp;&nbsp;&nbsp; ☐ $\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\infty$</strong> ($+\\infty$)</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Írjuk fel a sorozat általános tagját $\\left(\\left(\\frac{n+1}{n-1}\\right)^n\\right)^n$ alakban! Először határozzuk meg a belső sorozat határértékét:</p>
                            $$\\lim_{n \\to \\infty} \\left(\\frac{n + 1}{n - 1}\\right)^{n} = \\lim_{n \\to \\infty} \\frac{\\left(1 + \\frac{1}{n}\\right)^{n}}{\\left(1 - \\frac{1}{n}\\right)^{n}} = \\frac{e^{1}}{e^{-1}} = e^{2} > 1$$
                            <p>Így alkalmas $\\varepsilon > 0$ választásával (például $e^2 - \\varepsilon > 1$) létezik olyan $N(\\varepsilon) \\in \\mathbb{N}$ küszöbindex, hogy minden $n > N(\\varepsilon)$ esetén:</p>
                            $$1 < e^{2} - \\varepsilon < \\left(\\frac{n + 1}{n - 1}\\right)^{n} < e^{2} + \\varepsilon$$
                            <p>Minden oldalt pozitív $n$-edik hatványra emelve kapjuk, hogy $(e^2 - \\varepsilon)^n < \\left(\\frac{n + 1}{n - 1}\\right)^{n^2}$. Mivel az alap $e^2 - \\varepsilon > 1$, ezért $(e^2 - \\varepsilon)^n \\to +\\infty$, így az eredeti sorozat is $+\\infty$-be tart. Következésképpen $\\limsup_{n \\to \\infty} a_n = +\\infty$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $f(x) = \\operatorname{cth}(x)$ függvény</p>
                    <p>☐ szakadásai elsőfajúak; &nbsp;&nbsp;&nbsp; ☐ mindenütt folytonos; &nbsp;&nbsp;&nbsp; ☐ első- és másodfajú szakadással is rendelkezik; &nbsp;&nbsp;&nbsp; ☐ csak másodfajú szakadással rendelkezik;</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: csak másodfajú szakadással rendelkezik</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A hiperbolikus kotangens definíció szerint:</p>
                            $$f(x) = \\operatorname{cth}(x) = \\frac{\\operatorname{ch}(x)}{\\operatorname{sh}(x)} = \\frac{e^{x} + e^{-x}}{e^{x} - e^{-x}} \\quad (x \\ne 0)$$
                            <p>A függvény minden $x \\ne 0$ pontban folytonos. Az $x = 0$ pontban nincs értelmezve (mivel $\\operatorname{sh}(0) = 0$), és itt a bal és jobb oldali határértékei végtelenek:</p>
                            $$\\lim_{x \\to 0-} \\operatorname{cth}(x) = -\\infty, \\qquad \\lim_{x \\to 0+} \\operatorname{cth}(x) = +\\infty$$
                            <div style="margin: 0.75rem 0; max-width: 340px;">
                                <svg viewBox="0 0 320 200" style="max-width: 100%; height: auto; color: var(--text-main);">
                                    <line x1="15" y1="100" x2="305" y2="100" stroke="currentColor" stroke-width="1.2" />
                                    <polygon points="305,100 298,97 298,103" fill="currentColor" />
                                    <line x1="160" y1="190" x2="160" y2="10" stroke="currentColor" stroke-width="1.2" />
                                    <polygon points="160,10 157,17 163,17" fill="currentColor" />
                                    <line x1="20" y1="70" x2="300" y2="70" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4,3" opacity="0.6" />
                                    <line x1="20" y1="130" x2="300" y2="130" stroke="currentColor" stroke-width="0.9" stroke-dasharray="4,3" opacity="0.6" />
                                    <path d="M 167 15 C 172 52, 190 68, 295 69.5" fill="none" stroke="currentColor" stroke-width="2.2" />
                                    <path d="M 25 130.5 C 130 132, 148 148, 153 185" fill="none" stroke="currentColor" stroke-width="2.2" />
                                    <text x="166" y="65" font-size="11" fill="currentColor">1</text>
                                    <text x="143" y="142" font-size="11" fill="currentColor">-1</text>
                                    <text x="195" y="45" font-size="12" fill="currentColor">y = cth x</text>
                                </svg>
                            </div>
                            <p>Mivel legalább az egyik féloldali határértéke nem véges, az $x_0 = 0$ pontban <strong>másodfajú szakadása</strong> van (és más szakadási pontja nincs).</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> Az $f(x) = \\operatorname{ch}(x)$, $x \\in [-1, +1]$ függvény grafikonjának ívhossza az adott intervallumon</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $\\operatorname{ch}(1)$ &nbsp;&nbsp;&nbsp; ☐ $2e$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: más</strong> (a pontos érték $e - \\frac{1}{e} = 2\\operatorname{sh}(1)$).</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alkalmazzuk az ívhossz-számítás képletét ($f'(x) = (\\operatorname{ch} x)' = \\operatorname{sh}(x)$) és a $\\operatorname{ch}^2(x) - \\operatorname{sh}^2(x) = 1$ hiperbolikus alapazonosságot:</p>
                            $$L = \\int_{-1}^{+1} \\sqrt{1 + \\bigl(f'(x)\\bigr)^{2}}\\,dx = \\int_{-1}^{+1} \\sqrt{1 + \\operatorname{sh}^{2}(x)}\\,dx = \\int_{-1}^{+1} \\sqrt{\\operatorname{ch}^{2}(x)}\\,dx$$
                            <p>Mivel $\\operatorname{ch}(x) > 0$ minden $x \\in \\mathbb{R}$-re, $\\sqrt{\\operatorname{ch}^2(x)} = \\operatorname{ch}(x)$:</p>
                            $$L = \\int_{-1}^{+1} \\operatorname{ch}(x)\\,dx = \\Bigl[ \\operatorname{sh}(x) \\Bigr]_{-1}^{+1} = \\operatorname{sh}(1) - \\operatorname{sh}(-1) = 2\\operatorname{sh}(1) = e - \\frac{1}{e}$$
                            <p>Mivel az $e - \\frac{1}{e}$ érték nem szerepel a felsorolt opciók között, a <strong>„más”</strong> rubrika a helyes.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> A $\\displaystyle \\lim_{x \\to x_{0}} \\frac{\\ln(x^{2})}{\\sqrt[3]{x}}$ határérték $0$,</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $x_{0} = 1$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $x_{0} = 0$,</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $x_{0} = \\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I</strong></p>
                            <ul>
                                <li><strong>Ha $x_{0} = 1$ – Igaz:</strong> A függvény folytonos az $x_0 = 1$ pontban, így közvetlen behelyettesítéssel:
                                    $$\\lim_{x \\to 1} \\frac{\\ln(x^{2})}{\\sqrt[3]{x}} = \\frac{\\ln(1^{2})}{\\sqrt[3]{1}} = \\frac{0}{1} = 0$$
                                </li>
                                <li><strong>Ha $x_{0} = 0$ – Hamis:</strong> Az $x_0 = 0$ pontban $\\lim_{x \\to 0} \\ln(x^2) = -\\infty$, míg $\\sqrt[3]{x} \\to 0\\pm$, így a féloldali határértékek $\\lim_{x \\to 0\\pm} \\frac{\\ln(x^2)}{\\sqrt[3]{x}} = \\mp\\infty$ (nem létezik és nem $0$).</li>
                                <li><strong>Ha $x_{0} = \\infty$ – Igaz:</strong> A $\\frac{\\infty}{\\infty}$ határozatlan alakra alkalmazva a L'Hospital-szabályt:
                                    $$\\lim_{x \\to \\infty} \\frac{\\ln(x^{2})}{x^{1/3}} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to \\infty} \\frac{\\frac{2}{x}}{\\frac{1}{3}x^{-2/3}} = \\lim_{x \\to \\infty} 6x^{-1/3} = 0$$
                                </li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Bármely $(a_{n})$ valós számsorozat esetén</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a_{n} \\to 0$, akkor $\\frac{1}{a_{n}} \\to \\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a_{n} \\to \\infty$, akkor $\\frac{1}{a_{n}} \\to 0$;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $a_{n} \\to -\\infty$, akkor $\\frac{1}{a_{n}} \\to 0$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <ul>
                                <li><strong>Ha $a_{n} \\to 0$, akkor $\\frac{1}{a_{n}} \\to \\infty$ – Hamis:</strong> Egyrészt lehet $a_n = 0$ (ekkor $\\frac{1}{a_n}$ nem is értelmezett), másrészt váltakozó előjelű nullsorozatnál a reciproksorozat oszcillál. Ellenpélda: $a_n = (-1)^n \\cdot \\frac{1}{n} \\to 0$, de $\\frac{1}{a_n} = (-1)^n \\cdot n$, amelynek $+\\infty$ és $-\\infty$ is torlódási pontja.</li>
                                <li><strong>Ha $a_{n} \\to \\infty$, akkor $\\frac{1}{a_{n}} \\to 0$ – Igaz:</strong> Végtelenhez tartó sorozat reciproka mindig nullsorozat (tanult és bizonyított tétel).</li>
                                <li><strong>Ha $a_{n} \\to -\\infty$, akkor $\\frac{1}{a_{n}} \\to 0$ – Igaz:</strong> Mínusz végtelenhez tartó sorozat reciproka szintén mindig $0$-hoz konvergál.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> $f(x) = xe^{-x^{2}}$</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">A függvény páratlan.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = +\\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$-nek nincs lokális szélsőértéke $[0, 1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$-nek van inflexiója $[-1, +1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H, I</strong></p>
                            <div style="margin: 0.75rem 0; max-width: 360px;">
                                <svg viewBox="0 0 320 180" style="max-width: 100%; height: auto; color: var(--text-main);">
                                    <line x1="15" y1="90" x2="305" y2="90" stroke="currentColor" stroke-width="1.2" />
                                    <polygon points="305,90 298,87 298,93" fill="currentColor" />
                                    <line x1="160" y1="170" x2="160" y2="10" stroke="currentColor" stroke-width="1.2" />
                                    <polygon points="160,10 157,17 163,17" fill="currentColor" />
                                    <path d="M 20 91 C 65 93, 95 150, 118 150 C 138 150, 148 115, 160 90 C 172 65, 182 30, 202 30 C 225 30, 255 87, 300 89" fill="none" stroke="currentColor" stroke-width="2.2" />
                                    <line x1="184" y1="30" x2="220" y2="30" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,2" />
                                    <line x1="100" y1="150" x2="136" y2="150" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,2" />
                                    <circle cx="160" cy="90" r="3.5" fill="currentColor" />
                                    <circle cx="202" cy="30" r="3.5" fill="currentColor" />
                                    <circle cx="118" cy="150" r="3.5" fill="currentColor" />
                                    <text x="195" y="22" font-size="11" fill="currentColor">lok. max (1/√2)</text>
                                    <text x="58" y="166" font-size="11" fill="currentColor">lok. min (-1/√2)</text>
                                    <text x="166" y="103" font-size="11" fill="currentColor">inflexió (0)</text>
                                </svg>
                            </div>
                            <ul>
                                <li><strong>A függvény páratlan – Igaz:</strong> $f(-x) = (-x)e^{-(-x)^2} = -xe^{-x^2} = -f(x)$ minden $x \\in \\mathbb{R}$-re.</li>
                                <li><strong>$\\lim_{x \\to +\\infty} f(x) = +\\infty$ – Hamis:</strong> Mivel $x \\ll e^{x^2}$ (vagy L'Hospital-szabállyal), $\\lim_{x \\to +\\infty} \\frac{x}{e^{x^2}} = 0$.</li>
                                <li><strong>$f$-nek nincs lokális szélsőértéke $[0, 1]$-en – Hamis:</strong>
                                    $$f'(x) = e^{-x^2}(1 - 2x^2) = 0 \\iff x = \\pm\\frac{1}{\\sqrt{2}}$$
                                    Mivel $\\frac{1}{\\sqrt{2}} \\approx 0{,}707 \\in [0, 1]$ és $f'$ itt pozitívból negatívba vált előjelet, $f$-nek lokális maximuma van $[0, 1]$-en.</li>
                                <li><strong>$f$-nek van inflexiója $[-1, +1]$-en – Igaz:</strong>
                                    $$f''(x) = e^{-x^2}(-4x - 2x(1 - 2x^2)) = 4x e^{-x^2}\\left(x - \\sqrt{\\frac{3}{2}}\\right)\\left(x + \\sqrt{\\frac{3}{2}}\\right)$$
                                    Az $x = 0 \\in [-1, +1]$ pontban $f''(0) = 0$ és $f''$ előjelet vált, így az origóban inflexiós pontja van.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024_01_07_vd2_b_teljes",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2024.01.07. – VD2-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> A $\\displaystyle \\left(\\frac{n + 1}{n - 1}\\right)^{n^{2}}$ sorozat limesz szuperiorja</p>
                    <p>☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $e^{2}$ &nbsp;&nbsp;&nbsp; ☐ $e^{-2}$ &nbsp;&nbsp;&nbsp; ☐ $\\infty$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\infty$</strong> ($+\\infty$)</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alakítsuk át a sorozat általános tagját: $\\left(\\frac{n + 1}{n - 1}\\right)^{n^{2}} = \\left(\\left(\\frac{n + 1}{n - 1}\\right)^{n}\\right)^{n}$. Mivel</p>
                            $$\\lim_{n \\to \\infty} \\left(\\frac{n + 1}{n - 1}\\right)^{n} = \\lim_{n \\to \\infty} \\frac{\\left(1 + \\frac{1}{n}\\right)^{n}}{\\left(1 - \\frac{1}{n}\\right)^{n}} = \\frac{e^{1}}{e^{-1}} = e^{2} > 1$$
                            <p>elegendően nagy $n$-re $\\left(\\frac{n+1}{n-1}\\right)^n > e^2 - \\varepsilon > 1$, így $n$-edik hatványra emelve a sorozat $+\\infty$-be tart. Tehát $\\limsup_{n \\to \\infty} a_n = +\\infty$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> $f(x) = \\operatorname{cth}(x)$ függvény</p>
                    <p>☐ mindenütt folytonos; &nbsp;&nbsp;&nbsp; ☐ szakadásai elsőfajúak; &nbsp;&nbsp;&nbsp; ☐ csak másodfajú szakadással rendelkezik; &nbsp;&nbsp;&nbsp; ☐ első- és másodfajú szakadással is rendelkezik</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: csak másodfajú szakadással rendelkezik</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A $\\operatorname{cth}(x) = \\frac{\\operatorname{ch}(x)}{\\operatorname{sh}(x)} = \\frac{e^x + e^{-x}}{e^x - e^{-x}}$ függvény csak az $x = 0$ pontban nincs értelmezve (ahol $\\operatorname{sh}(0) = 0$), máshol mindenütt folytonos. Mivel $\\lim_{x \\to 0\\pm} \\operatorname{cth}(x) = \\pm\\infty$, a függvénynek kizárólag $x_0 = 0$-ban van szakadása, amely <strong>másodfajú</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Az $f(x) = \\operatorname{ch}(x)$, $x \\in [-1, +1]$ függvény grafikonjának ívhossza az adott intervallumon</p>
                    <p>☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $\\operatorname{ch}(1)$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2e$ &nbsp;&nbsp;&nbsp; ☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: más</strong> (a pontos érték $e - \\frac{1}{e} = 2\\operatorname{sh}(1)$).</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Mivel $f'(x) = \\operatorname{sh}(x)$ és $1 + \\operatorname{sh}^2(x) = \\operatorname{ch}^2(x)$:</p>
                            $$L = \\int_{-1}^{+1} \\sqrt{1 + \\operatorname{sh}^{2}(x)}\\,dx = \\int_{-1}^{+1} \\operatorname{ch}(x)\\,dx = \\Bigl[ \\operatorname{sh}(x) \\Bigr]_{-1}^{+1} = \\operatorname{sh}(1) - \\operatorname{sh}(-1) = 2\\operatorname{sh}(1) = e - \\frac{1}{e}$$
                            <p>Mivel az $e - \\frac{1}{e}$ nem szerepel az opciók között, a <strong>„más”</strong> rubrika a helyes.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $\\displaystyle \\int_{-\\pi/2}^{\\pi/2} \\sin^{2}(x)\\,dx = \\text{?}$</p>
                    <p>☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{\\pi}{2}$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{\\pi}{2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A $\\sin^2(x) = \\frac{1 - \\cos(2x)}{2}$ azonossággal, és kihasználva, hogy $\\cos(2x)$ teljes perióduson vett integrálja $0$:</p>
                            $$\\int_{-\\pi/2}^{\\pi/2} \\sin^{2}(x)\\,dx = \\int_{-\\pi/2}^{\\pi/2} \\frac{1 - \\cos(2x)}{2}\\,dx = \\left[ \\frac{x}{2} \\right]_{-\\pi/2}^{\\pi/2} - 0 = \\frac{\\pi}{2}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> A $z^{7} + 3z^{5} - 4z^{3} = 0$ egyenlet valós gyökeinek száma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ $6$ &nbsp;&nbsp;&nbsp; ☐ $7$</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $3$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Bontsuk gyöktényezőkre az egyenlet bal oldalát:</p>
                            $$z^{7} + 3z^{5} - 4z^{3} = z^{3}(z^{2} + 4)(z^{2} - 1) = z^{3}(z + 2i)(z - 2i)(z + 1)(z - 1) = 0$$
                            <p>Az egyenletnek <strong>$3$</strong> különböző valós gyöke van: $0$, $-1$ és $1$.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> A $\\displaystyle \\lim_{x \\to x_{0}} \\frac{\\ln(x^{2})}{\\sqrt[3]{x}}$ határérték $0$,</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $x_{0} = 0$;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $x_{0} = \\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $x_{0} = 1$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <ul>
                                <li><strong>Ha $x_{0} = 0$ – Hamis:</strong> $\\lim_{x \\to 0\\pm} \\frac{\\ln(x^2)}{\\sqrt[3]{x}} = \\mp\\infty$, így a határérték nem létezik.</li>
                                <li><strong>Ha $x_{0} = \\infty$ – Igaz:</strong> L'Hospital-szabállyal $\\lim_{x \\to \\infty} \\frac{\\ln(x^2)}{x^{1/3}} = \\lim_{x \\to \\infty} 6x^{-1/3} = 0$.</li>
                                <li><strong>Ha $x_{0} = 1$ – Igaz:</strong> Behelyettesítéssel $\\frac{\\ln(1)}{\\sqrt[3]{1}} = \\frac{0}{1} = 0$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> $f(x) = xe^{-x^{2}}$</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = +\\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">A függvény páratlan.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$-nek van inflexiója $[-1, +1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$-nek nincs lokális szélsőértéke $[0, 1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I, H</strong></p>
                            <ul>
                                <li><strong>$\\lim_{x \\to +\\infty} f(x) = +\\infty$ – Hamis:</strong> $\\lim_{x \\to +\\infty} \\frac{x}{e^{x^2}} = 0$.</li>
                                <li><strong>A függvény páratlan – Igaz:</strong> $f(-x) = -xe^{-x^2} = -f(x)$.</li>
                                <li><strong>$f$-nek van inflexiója $[-1, +1]$-en – Igaz:</strong> $f''(x) = 4x e^{-x^2}\\left(x^2 - \\frac{3}{2}\\right)$, így az $x = 0 \\in [-1, +1]$ pontban $f''(0) = 0$ és előjelet vált, tehát inflexiós pontja van.</li>
                                <li><strong>$f$-nek nincs lokális szélsőértéke $[0, 1]$-en – Hamis:</strong> $f'(x) = e^{-x^2}(1 - 2x^2) = 0 \\iff x = \\pm\\frac{1}{\\sqrt{2}}$, és $x = \\frac{1}{\\sqrt{2}} \\in [0, 1]$ pontban lokális maximuma van.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Bármely $(a_{n})$ valós számsorozat esetén</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a_{n} \\to 0$, akkor $\\frac{1}{a_{n}} \\to \\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a_{n} \\to -\\infty$, akkor $\\frac{1}{a_{n}} \\to 0$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $a_{n} \\to \\infty$, akkor $\\frac{1}{a_{n}} \\to 0$;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <ul>
                                <li><strong>Ha $a_{n} \\to 0$, akkor $\\frac{1}{a_{n}} \\to \\infty$ – Hamis:</strong> Ellenpélda: $a_n = (-1)^n \\cdot \\frac{1}{n} \\to 0$, de $\\frac{1}{a_n} = (-1)^n \\cdot n$ oszcillál ($+\\infty$ és $-\\infty$ is torlódási pontja).</li>
                                <li><strong>Ha $a_{n} \\to -\\infty$, akkor $\\frac{1}{a_{n}} \\to 0$ – Igaz:</strong> Mínusz végtelenhez tartó sorozat reciproka mindig $0$-hoz konvergál.</li>
                                <li><strong>Ha $a_{n} \\to \\infty$, akkor $\\frac{1}{a_{n}} \\to 0$ – Igaz:</strong> Végtelenhez tartó sorozat reciproka mindig $0$-hoz konvergál.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024_12_16_vd1_a_teljes",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2024.12.16. – VD1-teszt (A variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{x \\to 0+} \\frac{x \\ln(x + 1)}{\\cos x - 1} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-2$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A határérték $\\frac{0}{0}$ típusú határozatlan alak, ezért alkalmazzuk a L'Hospital-szabályt:</p>
                            $$\\lim_{x \\to 0+} \\frac{x \\ln(x + 1)}{\\cos x - 1} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0+} \\frac{\\ln(x + 1) + \\frac{x}{x + 1}}{-\\sin x}$$
                            <p>Mivel ez még mindig $\\frac{0}{0}$ alakú, ismételjük meg a L'Hospital-szabályt:</p>
                            $$\\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0+} \\frac{\\frac{1}{x + 1} + \\frac{(x + 1) - x}{(x + 1)^{2}}}{-\\cos x} = \\lim_{x \\to 0+} \\frac{\\frac{1}{x + 1} + \\frac{1}{(x + 1)^{2}}}{-\\cos x} = \\frac{1 + 1}{-1} = -2$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> A $z^{7} + z^{4} - 2z = 0$ egyenlet gyökeinek szorzata</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Emeljük ki a $z$ közös tényezőt a bal oldalból:</p>
                            $$z^{7} + z^{4} - 2z = z(z^{6} + z^{3} - 2) = 0$$
                            <p>Ebből azonnal látszik, hogy $z_{1} = 0$ gyöke az egyenletnek (ugyanerre jutunk a Viète-formulákból is, hiszen a konstans tag $0$). Mivel az egyik gyök $0$, az összes gyök szorzata is <strong>$0$</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Hány valós torlódási pontja van az $\\displaystyle a_{n} = \\sqrt[n]{\\sin\\left(\\frac{n\\pi}{2}\\right)2^{n} + 3^{n}}$ sorozatnak?</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Mivel $-1 \\le \\sin\\left(\\frac{n\\pi}{2}\\right) \\le 1$, elegendően nagy $n$-re ($n \\ge 2$) teljesül az alábbi becslés:</p>
                            $$\\frac{1}{2} \\cdot 3^{n} \\le -2^{n} + 3^{n} \\le \\sin\\left(\\frac{n\\pi}{2}\\right)2^{n} + 3^{n} \\le 2^{n} + 3^{n} \\le 2 \\cdot 3^{n}$$
                            <p>Minden oldalból $n$-edik gyököt vonva:</p>
                            $$\\frac{3}{\\sqrt[n]{2}} = \\sqrt[n]{\\frac{1}{2} \\cdot 3^{n}} \\le a_{n} \\le \\sqrt[n]{2 \\cdot 3^{n}} = \\sqrt[n]{2} \\cdot 3$$
                            <p>Mivel $\\lim_{n \\to \\infty} \\sqrt[n]{2} = 1$, a rendőrelv alapján $\\lim_{n \\to \\infty} a_n = 3$. A sorozat konvergens, így pontosan <strong>$1$</strong> valós torlódási pontja van (a $3$).</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $f(x) = \\operatorname{arctg}\\frac{1}{x^{2} - 1}$ függvény az $1$ pontban</p>
                    <p>☐ folytonos; &nbsp;&nbsp;&nbsp; ☐ véges ugrás típusú szakadással rendelkezik; &nbsp;&nbsp;&nbsp; ☐ megszüntethető szakadással rendelkezik; &nbsp;&nbsp;&nbsp; ☐ másodfajú szakadással rendelkezik;</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: véges ugrás típusú szakadással rendelkezik</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Vizsgáljuk meg a függvény bal és jobb oldali határértékét az $x_0 = 1$ helyen:</p>
                            $$\\lim_{x \\to 1-} \\operatorname{arctg}\\frac{1}{x^{2} - 1} = \\operatorname{arctg}(-\\infty) = -\\frac{\\pi}{2}, \\qquad \\lim_{x \\to 1+} \\operatorname{arctg}\\frac{1}{x^{2} - 1} = \\operatorname{arctg}(+\\infty) = +\\frac{\\pi}{2}$$
                            <div style="margin: 0.75rem 0; max-width: 340px;">
                                <svg viewBox="0 0 320 180" style="max-width: 100%; height: auto; color: var(--text-main);">
                                    <line x1="15" y1="90" x2="305" y2="90" stroke="currentColor" stroke-width="1.2" />
                                    <polygon points="305,90 298,87 298,93" fill="currentColor" />
                                    <line x1="160" y1="170" x2="160" y2="10" stroke="currentColor" stroke-width="1.2" />
                                    <polygon points="160,10 157,17 163,17" fill="currentColor" />
                                    <line x1="210" y1="15" x2="210" y2="165" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.6" />
                                    <line x1="110" y1="15" x2="110" y2="165" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" opacity="0.6" />
                                    <line x1="20" y1="35" x2="300" y2="35" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.5" />
                                    <line x1="20" y1="145" x2="300" y2="145" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,3" opacity="0.5" />
                                    <path d="M 110 145 C 130 142, 145 122, 160 118 C 175 122, 190 142, 210 145" fill="none" stroke="currentColor" stroke-width="2.2" />
                                    <path d="M 210 35 C 230 42, 255 75, 295 85" fill="none" stroke="currentColor" stroke-width="2.2" />
                                    <path d="M 110 35 C 90 42, 65 75, 25 85" fill="none" stroke="currentColor" stroke-width="2.2" />
                                    <circle cx="210" cy="35" r="3" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                                    <circle cx="210" cy="145" r="3" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8" />
                                    <text x="215" y="102" font-size="11" fill="currentColor">1</text>
                                    <text x="95" y="102" font-size="11" fill="currentColor">-1</text>
                                    <text x="165" y="30" font-size="11" fill="currentColor">π/2</text>
                                    <text x="165" y="158" font-size="11" fill="currentColor">-π/2</text>
                                </svg>
                            </div>
                            <p>Mivel mindkét féloldali határérték véges, de nem egyenlő ($-\\frac{\\pi}{2} \\ne \\frac{\\pi}{2}$), a függvény az $x = 1$ pontban elsőfajú, azaz <strong>véges ugrás típusú szakadással rendelkezik</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> Az $f(x) = x^{2}$, $x \\in [0, 1]$ függvény $x$ tengely körüli megforgatásával nyert forgástest térfogata</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{\\pi}{3}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{\\pi}{5}$ &nbsp;&nbsp;&nbsp; ☐ $2\\pi$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{\\pi}{5}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alkalmazzuk az $x$ tengely körüli forgástest térfogatképletét a $[0, 1]$ intervallumon:</p>
                            $$V = \\pi \\int_{0}^{1} \\bigl(f(x)\\bigr)^{2}\\,dx = \\pi \\int_{0}^{1} (x^{2})^{2}\\,dx = \\pi \\int_{0}^{1} x^{4}\\,dx = \\pi \\left[ \\frac{x^{5}}{5} \\right]_{0}^{1} = \\frac{\\pi}{5}$$
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Az $\\displaystyle \\int_{a}^{b} \\sin(x)\\,dx$ integrál értéke $0$,</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a = 0$, &nbsp; $b = \\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a = -\\pi$, &nbsp; $b = \\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $a = -\\infty$, &nbsp; $b = \\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H</strong></p>
                            <ul>
                                <li><strong>Ha $a = 0$, $b = \\pi$ – Hamis:</strong> $\\int_{0}^{\\pi} \\sin(x)\\,dx = \\bigl[-\\cos x\\bigr]_{0}^{\\pi} = -\\cos(\\pi) - (-\\cos(0)) = 1 + 1 = 2 \\ne 0$.</li>
                                <li><strong>Ha $a = -\\pi$, $b = \\pi$ – Igaz:</strong> A $\\sin(x)$ páratlan függvény, ezért bármely origóra szimmetrikus $[-a, a]$ intervallumon vett integrálja $0$.</li>
                                <li><strong>Ha $a = -\\infty$, $b = \\infty$ – Hamis:</strong> Az improprius integrál létezéséhez $\\lim_{\\Omega \\to +\\infty} \\int_{0}^{\\Omega} \\sin(x)\\,dx = \\lim_{\\Omega \\to +\\infty} (1 - \\cos \\Omega)$ határértéknek léteznie kellene, ám $\\cos \\Omega$ oszcillál, így az integrál divergens.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Tudjuk, hogy $(a_{n})$ konvergens, $(b_{n})$ korlátos, $(c_{n})$ pedig $0$-hoz tartó sorozat. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$(a_{n}b_{n})$ konvergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$(a_{n}c_{n})$ konvergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$(b_{n}c_{n})$ konvergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <ul>
                                <li><strong>$(a_{n}b_{n})$ konvergens – Hamis:</strong> Ellenpélda: legyen $a_n = 1$ (konvergens) és $b_n = (-1)^n$ (korlátos). Szorzatuk $a_n b_n = (-1)^n$, amely divergens.</li>
                                <li><strong>$(a_{n}c_{n})$ konvergens – Igaz:</strong> Két konvergens sorozat szorzata is konvergens, és $\\lim_{n \\to \\infty} (a_n c_n) = \\lim_{n \\to \\infty} a_n \\cdot \\lim_{n \\to \\infty} c_n = A \\cdot 0 = 0$.</li>
                                <li><strong>$(b_{n}c_{n})$ konvergens – Igaz:</strong> Korlátos sorozat és nullsorozat szorzata mindig nullsorozat, így $\\lim_{n \\to \\infty} (b_n c_n) = 0$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> $f(x) = \\operatorname{sh}(2 - 5x)$.</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = +\\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = -\\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$ konvex $D_{f}$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$ monoton csökken $D_{f}$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H, I</strong></p>
                            <ul>
                                <li><strong>$\\lim_{x \\to +\\infty} f(x) = +\\infty$ – Hamis</strong> és <strong>$\\lim_{x \\to +\\infty} f(x) = -\\infty$ – Igaz:</strong> Ha $x \\to +\\infty$, akkor a belső $2 - 5x \\to -\\infty$, és mivel $\\lim_{u \\to -\\infty} \\operatorname{sh}(u) = -\\infty$, ezért $\\lim_{x \\to +\\infty} \\operatorname{sh}(2 - 5x) = -\\infty$.</li>
                                <li><strong>$f$ konvex $D_{f}$-en – Hamis:</strong> A második derivált $f''(x) = 25\\operatorname{sh}(2 - 5x)$, amely az $x = \\frac{2}{5}$ helyen előjelet vált ($x < \\frac{2}{5}$-re pozitív, $x > \\frac{2}{5}$-re negatív), így $f$ nem konvex a teljes $D_f = \\mathbb{R}$ értelmezési tartományon.</li>
                                <li><strong>$f$ monoton csökken $D_{f}$-en – Igaz:</strong> Az első derivált $f'(x) = -5\\operatorname{ch}(2 - 5x) < 0$ minden $x \\in \\mathbb{R}$-re (hiszen $\\operatorname{ch}(u) \\ge 1 > 0$), tehát $f$ szigorúan monoton csökken $\\mathbb{R}$-en.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2024_12_16_vd1_b_teljes",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2024.12.16. – VD1-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> A $z^{7} + z^{4} - 2z = 0$ egyenlet gyökeinek szorzata</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Emeljük ki a $z$ közös tényezőt: $z^7 + z^4 - 2z = z(z^6 + z^3 - 2) = 0$. Mivel $z_1 = 0$ gyöke az egyenletnek, a gyökök szorzata <strong>$0$</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> $f(x) = \\operatorname{arctg}\\frac{1}{x^{2} - 1}$ függvény az $1$ pontban</p>
                    <p>☐ folytonos; &nbsp;&nbsp;&nbsp; ☐ megszüntethető szakadással rendelkezik; &nbsp;&nbsp;&nbsp; ☐ véges ugrás típusú szakadással rendelkezik; &nbsp;&nbsp;&nbsp; ☐ másodfajú szakadással rendelkezik;</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: véges ugrás típusú szakadással rendelkezik</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Az $x_0 = 1$ helyen vett bal és jobb oldali határértékek végesek, de különbözők:</p>
                            $$\\lim_{x \\to 1-} \\operatorname{arctg}\\frac{1}{x^{2} - 1} = -\\frac{\\pi}{2} \\ne +\\frac{\\pi}{2} = \\lim_{x \\to 1+} \\operatorname{arctg}\\frac{1}{x^{2} - 1}$$
                            <p>Ezért a függvény az $1$ pontban elsőfajú, azaz <strong>véges ugrás típusú szakadással rendelkezik</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Hány valós torlódási pontja van az $\\displaystyle a_{n} = \\sqrt[n]{\\sin\\left(\\frac{n\\pi}{2}\\right)2^{n} + 3^{n}}$ sorozatnak?</p>
                    <p>☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Elegendően nagy $n$-re teljesül a következő közrefogás:</p>
                            $$\\frac{3}{\\sqrt[n]{2}} = \\sqrt[n]{\\frac{1}{2} \\cdot 3^{n}} \\le \\sqrt[n]{\\sin\\left(\\frac{n\\pi}{2}\\right)2^{n} + 3^{n}} \\le \\sqrt[n]{2 \\cdot 3^{n}} = \\sqrt[n]{2} \\cdot 3$$
                            <p>Mivel $\\lim_{n \\to \\infty} \\sqrt[n]{2} = 1$, a rendőrelv alapján $\\lim_{n \\to \\infty} a_n = 3$, tehát a sorozatnak <strong>$1$</strong> valós torlódási pontja van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $\\displaystyle \\lim_{x \\to 0+} \\frac{x \\ln(x + 1)}{\\cos x - 1} = \\text{?}$</p>
                    <p>☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-2$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alkalmazzuk kétszer a L'Hospital-szabályt a $\\frac{0}{0}$ határozatlan alakra:</p>
                            $$\\lim_{x \\to 0+} \\frac{x \\ln(x + 1)}{\\cos x - 1} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0+} \\frac{\\ln(x + 1) + \\frac{x}{x + 1}}{-\\sin x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0+} \\frac{\\frac{1}{x + 1} + \\frac{1}{(x + 1)^{2}}}{-\\cos x} = \\frac{1 + 1}{-1} = -2$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> Az $f(x) = x^{2}$, $x \\in [0, 1]$ függvény $x$ tengely körüli megforgatásával nyert forgástest térfogata</p>
                    <p>☐ $\\frac{\\pi}{3}$ &nbsp;&nbsp;&nbsp; ☐ $2\\pi$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{\\pi}{5}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{\\pi}{5}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            $$V = \\pi \\int_{0}^{1} \\bigl(f(x)\\bigr)^{2}\\,dx = \\pi \\int_{0}^{1} x^{4}\\,dx = \\pi \\left[ \\frac{x^{5}}{5} \\right]_{0}^{1} = \\frac{\\pi}{5}$$
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Tudjuk, hogy $(a_{n})$ konvergens, $(b_{n})$ korlátos, $(c_{n})$ pedig $0$-hoz tartó sorozat. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$(a_{n}b_{n})$ konvergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$(b_{n}c_{n})$ konvergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$(a_{n}c_{n})$ konvergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I</strong></p>
                            <ul>
                                <li><strong>$(a_{n}b_{n})$ konvergens – Hamis:</strong> Ellenpélda: $a_n = 1$, $b_n = (-1)^n$, ekkor $a_n b_n = (-1)^n$ divergens.</li>
                                <li><strong>$(b_{n}c_{n})$ konvergens – Igaz:</strong> Korlátos és nullsorozat szorzata mindig nullsorozat ($\\lim_{n \\to \\infty} b_n c_n = 0$).</li>
                                <li><strong>$(a_{n}c_{n})$ konvergens – Igaz:</strong> Két konvergens sorozat szorzatának határértéke a határértékek szorzata: $\\lim_{n \\to \\infty} a_n c_n = A \\cdot 0 = 0$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Az $\\displaystyle \\int_{a}^{b} \\sin(x)\\,dx$ integrál értéke $0$,</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a = -\\pi$, &nbsp; $b = \\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $a = 0$, &nbsp; $b = \\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $a = -\\infty$, &nbsp; $b = \\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H</strong></p>
                            <ul>
                                <li><strong>Ha $a = -\\pi$, $b = \\pi$ – Igaz:</strong> A $\\sin(x)$ páratlan függvény, így szimmetrikus intervallumon vett integrálja $0$.</li>
                                <li><strong>Ha $a = 0$, $b = \\pi$ – Hamis:</strong> $\\int_{0}^{\\pi} \\sin(x)\\,dx = \\bigl[-\\cos x\\bigr]_{0}^{\\pi} = 2 \\ne 0$.</li>
                                <li><strong>Ha $a = -\\infty$, $b = \\infty$ – Hamis:</strong> Az improprius integrál divergens, mivel $\\lim_{\\Omega \\to +\\infty} \\int_{0}^{\\Omega} \\sin(x)\\,dx = \\lim_{\\Omega \\to +\\infty} (1 - \\cos \\Omega)$ nem létezik.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> $f(x) = \\operatorname{sh}(2 - 5x)$.</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = +\\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$ monoton csökken $D_{f}$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = -\\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$ konvex $D_{f}$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I, H</strong></p>
                            <ul>
                                <li><strong>$\\lim_{x \\to +\\infty} f(x) = +\\infty$ – Hamis</strong> és <strong>$\\lim_{x \\to +\\infty} f(x) = -\\infty$ – Igaz:</strong> Ha $x \\to +\\infty$, akkor $2 - 5x \\to -\\infty$, így $\\operatorname{sh}(2 - 5x) \\to -\\infty$.</li>
                                <li><strong>$f$ monoton csökken $D_{f}$-en – Igaz:</strong> $f'(x) = -5\\operatorname{ch}(2 - 5x) < 0$ minden $x \\in \\mathbb{R}$-re.</li>
                                <li><strong>$f$ konvex $D_{f}$-en – Hamis:</strong> $f''(x) = 25\\operatorname{sh}(2 - 5x)$ az $x = \\frac{2}{5}$ helyen előjelet vált, így nem konvex az egész értelmezési tartományon.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025_01_28_vd4_a_teljes",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2025.01.28. – VD4-teszt (A variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válasszuk ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\frac{n^{2} + 3^{n + 1}}{3^{n} + 2^{n + 1}} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{2}{3}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{3}{2}$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $3$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt a leggyorsabban növő taggal, $3^n$-nel:</p>
                            $$\\lim_{n \\to \\infty} \\frac{n^{2} + 3^{n + 1}}{3^{n} + 2^{n + 1}} = \\lim_{n \\to \\infty} \\frac{\\frac{n^2}{3^n} + 3}{1 + 2 \\cdot \\left(\\frac{2}{3}\\right)^n}$$
                            <p>Mivel az exponenciális sorozat gyorsabban nő bármely hatványfüggvénynél ($n^2 \\ll 3^n$), ezért $\\lim_{n \\to \\infty} \\frac{n^2}{3^n} = 0$, továbbá $\\left|\\frac{2}{3}\\right| < 1$ miatt $\\lim_{n \\to \\infty} \\left(\\frac{2}{3}\\right)^n = 0$. Így a határérték:</p>
                            $$= \\frac{0 + 3}{1 + 2 \\cdot 0} = 3$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> $\\displaystyle \\lim_{x \\to 0} \\sin(2x^{2}) \\cdot \\cos\\left(\\frac{1}{x^{2}}\\right) = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ nem létezik &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Az $x \\to 0$ határátmenet során $\\lim_{x \\to 0} \\sin(2x^2) = \\sin(0) = 0$, míg a második tényező minden $x \\ne 0$ esetén korlátos, hiszen $-1 \\le \\cos\\left(\\frac{1}{x^2}\\right) \\le 1$.</p>
                            <p>Nullához tartó és korlátos függvény szorzatának határértéke (a rendőrelv alapján) mindig <strong>$0$</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Az $iz^{4} = 1$ egyenlet különböző komplex megoldásainak száma:</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ $6$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $4$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Fejezzük ki $z^4$-et az egyenletből:</p>
                            $$iz^{4} = 1 \\iff z^{4} = \\frac{1}{i} = -i$$
                            <p>Mivel $-i \\ne 0$ ($-i = e^{-i\\frac{\\pi}{2}}$), minden nemnulla komplex számnak pontosan $n$ darab különböző $n$-edik komplex gyöke van. Itt $n = 4$, tehát a $z = \\sqrt[4]{-i}$ egyenletnek pontosan <strong>$4$</strong> különböző komplex megoldása létezik.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Legyen $f(x) := \\sin^{2}(\\operatorname{ctg}(x))$. Ekkor $f'(x) = \\text{?}$ &nbsp; ($x \\in \\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$)</p>
                    <p>☐ $\\frac{2\\sin(\\operatorname{ctg}(x))}{\\sin^{2}(x)}$ &nbsp;&nbsp;&nbsp; ☐ $-\\frac{2}{\\sin(x)}$ &nbsp;&nbsp;&nbsp; ☐ $\\cos^{2}(\\operatorname{ctg}(x))$ &nbsp;&nbsp;&nbsp; ☐ $-\\frac{\\sin(2\\operatorname{ctg}(x))}{\\sin^{2}(x)}$ &nbsp;&nbsp;&nbsp; ☐ ezek egyike sem</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-\\frac{\\sin(2\\operatorname{ctg}(x))}{\\sin^{2}(x)}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alkalmazzuk a láncszabályt kívülről befelé haladva (emlékeztetőül: $(\\operatorname{ctg} x)' = -\\frac{1}{\\sin^2(x)}$):</p>
                            $$f'(x) = 2\\sin(\\operatorname{ctg}(x)) \\cdot \\cos(\\operatorname{ctg}(x)) \\cdot \\bigl(\\operatorname{ctg}(x)\\bigr)' = 2\\sin(\\operatorname{ctg}(x))\\cos(\\operatorname{ctg}(x)) \\cdot \\left(-\\frac{1}{\\sin^2(x)}\\right)$$
                            <p>Használjuk fel a $\\sin(2\\alpha) = 2\\sin(\\alpha)\\cos(\\alpha)$ kétszeres szög azonosságot $\\alpha = \\operatorname{ctg}(x)$ helyettesítéssel:</p>
                            $$f'(x) = -\\frac{\\sin(2\\operatorname{ctg}(x))}{\\sin^{2}(x)}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{e^{x} - 1}{x} = \\text{?}$</p>
                    <p>☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $-e$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Ez az exponenciális függvény egyik nevezetes határértéke (egyben az $f(x) = e^x$ függvény $x_0 = 0$ pontbeli differenciálhányadosa: $f'(0) = e^0 = 1$). A $\\frac{0}{0}$ típusú határozatlan alakot L'Hospital-szabállyal is kiszámíthatjuk:</p>
                            $$\\lim_{x \\to 0} \\frac{e^{x} - 1}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{e^{x}}{1} = e^{0} = 1$$
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntsük el, hogy igaz (I) vagy hamis (H). ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Legyen $(a_{n})_{n \\in \\mathbb{N}}$ egy $0$-hoz tartó, $(b_{n})_{n \\in \\mathbb{N}}$ korlátos és $(c_{n})_{n \\in \\mathbb{N}}$ divergens számsorozat. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $(a_{n}b_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan konvergens;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $(a_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan korlátos;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">a $(b_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan divergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H</strong></p>
                            <ul>
                                <li><strong>Az $(a_{n}b_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan konvergens – Igaz:</strong> Nullsorozat és korlátos sorozat szorzata mindig nullsorozat ($\\lim_{n \\to \\infty} a_n b_n = 0$), tehát konvergens.</li>
                                <li><strong>Az $(a_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan korlátos – Hamis:</strong> Ellenpélda: $a_n = \\frac{1}{n} \\to 0$ ($n \\ge 1$) és $c_n = n^2$ (divergens). Ekkor $a_n c_n = n$, amely felülről nem korlátos.</li>
                                <li><strong>A $(b_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan divergens – Hamis:</strong> Ellenpélda: $b_n = (-1)^n$ (korlátos) és $c_n = (-1)^n$ (divergens). Szorzatuk $b_n c_n = (-1)^{2n} = 1$, amely konstans, így konvergens.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Legyen $f : \\mathbb{R} \\mapsto \\mathbb{R}$ függvény, $a, b \\in \\mathbb{R}$, $a < b$, és tegyük fel, hogy $f$ az $[a, b]$ intervallum minden pontjában differenciálható. Ekkor biztos, hogy</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$ folytonos $[a, b]$-n.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$ Riemann-integrálható $[a, b]$-n.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">létezik olyan $F : ]a, b[ \\to \\mathbb{R}$ differenciálható függvény, amelyre minden $x \\in ]a, b[$ esetén $F'(x) = f(x)$ teljesül.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">létezik olyan $c \\in ]a, b[$, hogy $f'(c) = 0$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, I, I, H</strong></p>
                            <ul>
                                <li><strong>$f$ folytonos $[a, b]$-n – Igaz:</strong> Minden differenciálható függvény folytonos az értelmezési tartománya minden pontjában.</li>
                                <li><strong>$f$ Riemann-integrálható $[a, b]$-n – Igaz:</strong> Minden korlátos és zárt $[a, b]$ intervallumon folytonos függvény Riemann-integrálható $[a, b]$-n.</li>
                                <li><strong>Létezik primitív függvénye $]a, b[$-n – Igaz:</strong> Mivel $f$ folytonos $[a, b]$-n, az integrálszámítás második alaptétele szerint az $F(x) := \\int_{a}^{x} f(t)\\,dt$ integrálfüggvény differenciálható $]a, b[$-n és $F'(x) = f(x)$.</li>
                                <li><strong>Létezik olyan $c \\in ]a, b[$, hogy $f'(c) = 0$ – Hamis:</strong> A Rolle-tételhez az $f(a) = f(b)$ végponti egyenlőség is szükséges. Ellenpélda: $f(x) = x$, amelyre mindenhol $f'(x) = 1 \\ne 0$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Az $\\displaystyle \\int_{a}^{b} \\sin(x)\\,dx$ integrál értéke $0$, ha</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$a = -1$, &nbsp; $b = 1$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$a = 0$, &nbsp; $b = \\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$a = 0$, &nbsp; $b = +\\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H</strong></p>
                            <ul>
                                <li><strong>$a = -1$, $b = 1$ – Igaz:</strong> A $\\sin(x)$ páratlan függvény, így az origóra szimmetrikus $[-1, 1]$ intervallumon vett integrálja $0$.</li>
                                <li><strong>$a = 0$, $b = \\pi$ – Hamis:</strong> $\\int_{0}^{\\pi} \\sin(x)\\,dx = \\bigl[-\\cos(x)\\bigr]_{0}^{\\pi} = -\\cos(\\pi) + \\cos(0) = 1 + 1 = 2 \\ne 0$.</li>
                                <li><strong>$a = 0$, $b = +\\infty$ – Hamis:</strong> Az improprius integrál kiszámításakor $\\lim_{\\Omega \\to +\\infty} \\int_{0}^{\\Omega} \\sin(x)\\,dx = \\lim_{\\Omega \\to +\\infty} (1 - \\cos(\\Omega))$, amely határérték az oszcilláció miatt nem létezik (az integrál divergens).</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025_01_28_vd4_b_teljes",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2025.01.28. – VD4-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válasszuk ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> Az $iz^{5} = 1$ egyenlet különböző komplex megoldásainak száma:</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ $6$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $5$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Rendezzük át az egyenletet $z^5$-re:</p>
                            $$iz^{5} = 1 \\iff z^{5} = \\frac{1}{i} = -i$$
                            <p>Mivel $-i \\ne 0$, minden nemnulla komplex számnak pontosan $n$ darab különböző $n$-edik komplex gyöke van. Itt $n = 5$, így a $z = \\sqrt[5]{-i}$ egyenletnek <strong>$5$</strong> különböző komplex megoldása van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> Legyen $f(x) := \\sin^{2}(\\operatorname{tg}(x))$. Ekkor $f'(x) = \\text{?}$ &nbsp; ($x \\in \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$)</p>
                    <p>☐ $\\frac{\\sin(2\\operatorname{tg}(x))}{\\cos^{2}(x)}$ &nbsp;&nbsp;&nbsp; ☐ $\\cos^{2}(\\operatorname{ctg}(x))$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{2\\sin(\\operatorname{tg}(x))}{\\cos^{2}(x)}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{2}{\\cos(x)}$ &nbsp;&nbsp;&nbsp; ☐ ezek egyike sem</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{\\sin(2\\operatorname{tg}(x))}{\\cos^{2}(x)}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Deriváljunk a láncszabály segítségével (felhasználva, hogy $(\\operatorname{tg} x)' = \\frac{1}{\\cos^2(x)}$):</p>
                            $$f'(x) = 2\\sin(\\operatorname{tg}(x)) \\cdot \\cos(\\operatorname{tg}(x)) \\cdot \\bigl(\\operatorname{tg}(x)\\bigr)' = 2\\sin(\\operatorname{tg}(x))\\cos(\\operatorname{tg}(x)) \\cdot \\frac{1}{\\cos^2(x)}$$
                            <p>Alkalmazzuk a $2\\sin(\\alpha)\\cos(\\alpha) = \\sin(2\\alpha)$ azonosságot $\\alpha = \\operatorname{tg}(x)$ esetén:</p>
                            $$f'(x) = \\frac{\\sin(2\\operatorname{tg}(x))}{\\cos^{2}(x)}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{1 - e^{x}}{x} = \\text{?}$</p>
                    <p>☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $-e$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Emeljünk ki $-1$-et a számlálóból, és használjuk a $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$ nevezetes határértéket (vagy alkalmazzuk a L'Hospital-szabályt a $\\frac{0}{0}$ alakra):</p>
                            $$\\lim_{x \\to 0} \\frac{1 - e^{x}}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{-e^{x}}{1} = -e^{0} = -1$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\frac{n^{2} + 3^{n - 1}}{3^{n} + 2^{n + 1}} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{2}{3}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{3}{2}$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: más</strong> (a pontos érték $\\frac{1}{3}$).</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt $3^n$-nel:</p>
                            $$\\lim_{n \\to \\infty} \\frac{n^{2} + 3^{n - 1}}{3^{n} + 2^{n + 1}} = \\lim_{n \\to \\infty} \\frac{\\frac{n^2}{3^n} + 3^{-1}}{1 + 2 \\cdot \\left(\\frac{2}{3}\\right)^n}$$
                            <p>Mivel $n^2 \\ll 3^n$ miatt $\\lim_{n \\to \\infty} \\frac{n^2}{3^n} = 0$ és $\\lim_{n \\to \\infty} \\left(\\frac{2}{3}\\right)^n = 0$, ezért:</p>
                            $$= \\frac{0 + \\frac{1}{3}}{1 + 2 \\cdot 0} = \\frac{1}{3}$$
                            <p>Mivel az $\\frac{1}{3}$ nem szerepel a felsorolt számok között, a <strong>„más”</strong> rubrika a helyes.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{x \\to 0} \\sin(2x^{2}) \\cdot \\sin\\left(\\frac{1}{x^{2}}\\right) = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ nem létezik &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $0$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Mivel $\\lim_{x \\to 0} \\sin(2x^2) = 0$ és a második tényező korlátos ($-1 \\le \\sin\\left(\\frac{1}{x^2}\\right) \\le 1$ minden $x \\ne 0$-ra), nullához tartó és korlátos függvény szorzataként a határérték <strong>$0$</strong>.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntsük el, hogy igaz (I) vagy hamis (H). ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Legyen $f : \\mathbb{R} \\mapsto \\mathbb{R}$ függvény, $a, b \\in \\mathbb{R}$, $a < b$, és tegyük fel, hogy $f$ az $[a, b]$ intervallum minden pontjában differenciálható. Ekkor biztos, hogy</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">létezik olyan $c \\in ]a, b[$ hogy $f'(c) = 0$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$ folytonos $[a, b]$-n.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$ Riemann-integrálható $[a, b]$-n.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">létezik olyan $F : ]a, b[ \\to \\mathbb{R}$ differenciálható függvény, amelyre minden $x \\in ]a, b[$ esetén $F'(x) = f(x)$ teljesül.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, I, I</strong></p>
                            <ul>
                                <li><strong>Létezik olyan $c \\in ]a, b[$, hogy $f'(c) = 0$ – Hamis:</strong> A Rolle-tételhez az $f(a) = f(b)$ feltétel is szükséges. Ellenpélda: $f(x) = x$, amelyre mindenhol $f'(x) = 1 \\ne 0$.</li>
                                <li><strong>$f$ folytonos $[a, b]$-n – Igaz:</strong> A differenciálhatóságból következik a folytonosság az adott pontban.</li>
                                <li><strong>$f$ Riemann-integrálható $[a, b]$-n – Igaz:</strong> Korlátos és zárt intervallumon minden folytonos függvény Riemann-integrálható.</li>
                                <li><strong>Létezik primitív függvénye $]a, b[$-n – Igaz:</strong> Mivel $f$ folytonos $[a, b]$-n, az integrálszámítás második alaptétele alapján az $F(x) := \\int_{a}^{x} f(t)\\,dt$ függvény differenciálható $]a, b[$-n és $F'(x) = f(x)$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Az $\\displaystyle \\int_{a}^{b} \\cos(x)\\,dx$ integrál értéke $0$, ha</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$a = -1$, &nbsp; $b = 1$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$a = 0$, &nbsp; $b = \\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$a = 0$, &nbsp; $b = +\\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H</strong></p>
                            <ul>
                                <li><strong>$a = -1$, $b = 1$ – Hamis:</strong> $\\int_{-1}^{1} \\cos(x)\\,dx = \\bigl[\\sin(x)\\bigr]_{-1}^{1} = \\sin(1) - \\sin(-1) = 2\\sin(1) \\ne 0$.</li>
                                <li><strong>$a = 0$, $b = \\pi$ – Igaz:</strong> $\\int_{0}^{\\pi} \\cos(x)\\,dx = \\bigl[\\sin(x)\\bigr]_{0}^{\\pi} = \\sin(\\pi) - \\sin(0) = 0$.</li>
                                <li><strong>$a = 0$, $b = +\\infty$ – Hamis:</strong> Az improprius integrál vizsgálatakor $\\lim_{\\Omega \\to +\\infty} \\int_{0}^{\\Omega} \\cos(x)\\,dx = \\lim_{\\Omega \\to +\\infty} \\sin(\\Omega)$ nem létezik, így az integrál divergens.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Legyen $(a_{n})_{n \\in \\mathbb{N}}$ egy $0$-hoz tartó, $(b_{n})_{n \\in \\mathbb{N}}$ korlátos és $(c_{n})_{n \\in \\mathbb{N}}$ divergens számsorozat. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">a $(b_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan divergens;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $(a_{n}b_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan konvergens;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">az $(a_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan korlátos.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H</strong></p>
                            <ul>
                                <li><strong>A $(b_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan divergens – Hamis:</strong> Ellenpélda: $b_n = (-1)^n$ (korlátos) és $c_n = (-1)^n$ (divergens). Szorzatuk $b_n c_n = (-1)^{2n} = 1$, amely konvergens.</li>
                                <li><strong>Az $(a_{n}b_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan konvergens – Igaz:</strong> Nullsorozat és korlátos sorozat szorzata mindig $0$-hoz konvergál.</li>
                                <li><strong>Az $(a_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan korlátos – Hamis:</strong> Ellenpélda: $a_n = \\frac{1}{n} \\to 0$ ($n \\ge 1$) és $c_n = n^2$ (divergens) esetén $a_n c_n = n$, amely nem korlátos.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025_01_20_vd3_a_teljes",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2025.01.20. – VD3-teszt (A variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válasszuk ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\left(\\frac{n - 3}{n + 2}\\right)^{n - 2} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $e^{5}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{e^{5}}$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{1}{e^{5}}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt $n$-nel, majd bontsuk szét a hatványkitevőt az $n$ és a $-2$ tagokra:</p>
                            $$\\left(\\frac{n - 3}{n + 2}\\right)^{n - 2} = \\left(\\frac{1 - \\frac{3}{n}}{1 + \\frac{2}{n}}\\right)^{n} \\cdot \\left(\\frac{1 - \\frac{3}{n}}{1 + \\frac{2}{n}}\\right)^{-2} = \\frac{\\left(1 - \\frac{3}{n}\\right)^{n}}{\\left(1 + \\frac{2}{n}\\right)^{n}} \\cdot \\left(\\frac{1 - \\frac{3}{n}}{1 + \\frac{2}{n}}\\right)^{-2}$$
                            <p>A nevezetes $\\lim_{n \\to \\infty} \\left(1 + \\frac{c}{n}\\right)^n = e^c$ határérték felhasználásával:</p>
                            $$\\lim_{n \\to \\infty} \\left(\\frac{n - 3}{n + 2}\\right)^{n - 2} = \\frac{e^{-3}}{e^{2}} \\cdot 1^{-2} = e^{-5} = \\frac{1}{e^{5}}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> $\\displaystyle \\lim_{x \\to 1} \\frac{x + 1}{x^{2} - 2x + 1} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $+\\infty$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alakítsuk teljes négyzetté a nevezőt: $x^2 - 2x + 1 = (x - 1)^2$.</p>
                            $$\\lim_{x \\to 1} \\frac{x + 1}{x^{2} - 2x + 1} = \\lim_{x \\to 1} \\frac{x + 1}{(x - 1)^{2}}$$
                            <p>Amikor $x \\to 1$, a számláló $2$-höz tart ($2 > 0$), a nevező pedig mindkét oldalról pozitív értékeken keresztül tart a $0$-hoz ($(x - 1)^2 \\to 0+$). Pozitív konstans osztva $0+$-szal mindkét oldalról <strong>$+\\infty$</strong>-hez tart.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> A $z := \\frac{2 + i}{1 - i}$ komplex szám valós része:</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{3}{2}$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{1}{2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Bővítsük a törtet a nevező konjugáltjával ($1 + i$):</p>
                            $$z = \\frac{2 + i}{1 - i} = \\frac{(2 + i)(1 + i)}{(1 - i)(1 + i)} = \\frac{2 + 2i + i + i^2}{1^2 - i^2} = \\frac{2 + 3i - 1}{1 + 1} = \\frac{1 + 3i}{2} = \\frac{1}{2} + \\frac{3}{2}i$$
                            <p>Így a komplex szám valós része $\\operatorname{Re}(z) = \\frac{1}{2}$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $(x^{x})' = \\text{?}$</p>
                    <p>☐ $x \\cdot x^{x-1}$ &nbsp;&nbsp;&nbsp; ☐ $\\ln(x) \\cdot x^{x}$ &nbsp;&nbsp;&nbsp; ☐ $(\\ln(x) + 1) \\cdot x^{x}$ &nbsp;&nbsp;&nbsp; ☐ $\\ln(x) \\cdot x^{x-1}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $(\\ln(x) + 1) \\cdot x^{x}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Írjuk fel az $x^x$ kifejezést az $e$-alapú exponenciális és a természetes logaritmus függvény segítségével ($x > 0$): $x^x = e^{x\\ln(x)}$.</p>
                            <p>Deriváljunk a láncszabály és a szorzatszabály alkalmazásával:</p>
                            $$(x^{x})' = \\left(e^{x\\ln(x)}\\right)' = e^{x\\ln(x)} \\cdot \\bigl(x\\ln(x)\\bigr)' = x^{x} \\cdot \\left(1 \\cdot \\ln(x) + x \\cdot \\frac{1}{x}\\right) = (\\ln(x) + 1) \\cdot x^{x}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{\\cos(x) - 1}{x^{2}} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ nem létezik &nbsp;&nbsp;&nbsp; ☐ más valós szám</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: más valós szám</strong> (a pontos érték $-\\frac{1}{2}$).</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A $\\frac{0}{0}$ típusú határozatlan alakot kétszeri L'Hospital-szabállyal (vagy nevezetes határértékkel) számoljuk ki:</p>
                            $$\\lim_{x \\to 0} \\frac{\\cos(x) - 1}{x^{2}} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{-\\sin(x)}{2x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{-\\cos(x)}{2} = -\\frac{1}{2}$$
                            <p>Mivel a $-\\frac{1}{2}$ nem szerepel a felsorolt valós számok között, a <strong>„más valós szám”</strong> rubrika a helyes.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntsük el, hogy igaz (I) vagy hamis (H). ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Legyen $(a_{n})_{n \\in \\mathbb{N}}$ egy $0$-hoz tartó, $(b_{n})_{n \\in \\mathbb{N}}$ korlátos és $(c_{n})_{n \\in \\mathbb{N}}$ divergens számsorozat. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $(a_{n}b_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan konvergens;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $(a_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan korlátos;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">a $(b_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan divergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H</strong></p>
                            <ul>
                                <li><strong>Az $(a_{n}b_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan konvergens – Igaz:</strong> Nullsorozat és korlátos sorozat szorzata mindig nullsorozat ($\\lim_{n \\to \\infty} a_n b_n = 0$), tehát konvergens.</li>
                                <li><strong>Az $(a_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan korlátos – Hamis:</strong> Ellenpélda: $a_n = \\frac{1}{n} \\to 0$ ($n \\ge 1$) és $c_n = n^2$ (divergens). Ekkor $a_n c_n = n$, amely felülről nem korlátos.</li>
                                <li><strong>A $(b_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan divergens – Hamis:</strong> Ellenpélda: $b_n = (-1)^n$ (korlátos) és $c_n = (-1)^n$ (divergens). Szorzatuk $b_n c_n = (-1)^{2n} = 1$, amely konstans, így konvergens.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Legyen $f : \\mathbb{R} \\mapsto \\mathbb{R}$ egy tetszőleges függvény.</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Ha $f$-nek létezik véges határértéke az $x_{0} \\in \\operatorname{Dom}(f)$ pontban, akkor $f$ folytonos $x_{0}$-ban.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Ha $f$ szigorúan monoton növő az $I \\subseteq \\mathbb{R}$ nyílt intervallumon és differenciálható $I$-n, akkor minden $x \\in I$ esetén $f'(x) > 0$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Ha $f$ folytonos egy korlátos és zárt intervallumon, akkor létezik maximuma ezen az intervallumon.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">Ha $f$ kétszer differenciálható az $I \\subseteq \\mathbb{R}$ nyílt intervallumon, és $f''(x_{0}) = 0$ valamilyen $x_{0} \\in I$ esetén, akkor $f$-nek $x_{0}$-ban inflexiós pontja van.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, H, I, H</strong></p>
                            <ul>
                                <li><strong>Ha $f$-nek létezik véges határértéke $x_{0}$-ban, akkor folytonos $x_{0}$-ban – Hamis:</strong> A folytonossághoz az is kell, hogy a határérték megegyezzen a függvényértékkel ($\\lim_{x \\to x_0} f(x) = f(x_0)$). Ha $\\lim_{x \\to x_0} f(x) \\ne f(x_0)$, akkor megszüntethető szakadása van.</li>
                                <li><strong>Szigorúan monoton növő és differenciálható $I$-n $\\implies f'(x) > 0$ – Hamis:</strong> Csak $f'(x) \\ge 0$ következik. Ellenpélda: $f(x) = x^3$ szigorúan monoton növekvő $\\mathbb{R}$-en, mégis $f'(0) = 0$.</li>
                                <li><strong>Folytonos egy korlátos és zárt intervallumon $\\implies$ létezik maximuma – Igaz:</strong> Ez pontosan Weierstrass II. tétele (a szélsőértéktétel).</li>
                                <li><strong>$f''(x_{0}) = 0 \\implies$ inflexiós pontja van – Hamis:</strong> Az $f''(x_0) = 0$ csak szükséges feltétel, az inflexióhoz előjelváltás is kell. Ellenpélda: $f(x) = x^4$ esetén $f''(x) = 12x^2 \\ge 0$, így $f''(0) = 0$, de a függvény végig konvex, nincs inflexiós pontja.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Az $\\displaystyle \\int_{a}^{b} \\sin(x)\\,dx$ integrál értéke $0$, ha</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$a = 1$, &nbsp; $b = -1$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$a = 0$, &nbsp; $b = 2\\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$a = -\\infty$, &nbsp; $b = +\\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, I, H</strong></p>
                            <ul>
                                <li><strong>$a = 1$, $b = -1$ – Igaz:</strong> $\\int_{1}^{-1} \\sin(x)\\,dx = -\\int_{-1}^{1} \\sin(x)\\,dx = 0$, mivel a $\\sin(x)$ páratlan függvény, és az integrálási tartomány szimmetrikus az origóra.</li>
                                <li><strong>$a = 0$, $b = 2\\pi$ – Igaz:</strong> $\\int_{0}^{2\\pi} \\sin(x)\\,dx = \\bigl[-\\cos(x)\\bigr]_{0}^{2\\pi} = -\\cos(2\\pi) + \\cos(0) = -1 + 1 = 0$ (teljes perióduson vett integrál).</li>
                                <li><strong>$a = -\\infty$, $b = +\\infty$ – Hamis:</strong> Az improprius integrál definiálása szerint két független határértéknek kellene léteznie:
                                    $$\\int_{-\\infty}^{+\\infty} \\sin(x)\\,dx = \\lim_{\\omega_1 \\to -\\infty} \\int_{\\omega_1}^{0} \\sin(x)\\,dx + \\lim_{\\omega_2 \\to +\\infty} \\int_{0}^{\\omega_2} \\sin(x)\\,dx$$
                                    Mivel $\\lim_{\\omega_2 \\to +\\infty} (1 - \\cos(\\omega_2))$ nem létezik (oszcillál), az improprius integrál <strong>divergens</strong> (nem létezik).</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025_01_20_vd3_b_teljes",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2025.01.20. – VD3-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válasszuk ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\lim_{n \\to \\infty} \\left(\\frac{n + 3}{n - 2}\\right)^{n - 2} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{e^{5}}$ &nbsp;&nbsp;&nbsp; ☐ $e^{5}$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $e^{5}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Osszuk el a számlálót és a nevezőt $n$-nel, és válasszuk le a $-2$-es hatványkitevőt:</p>
                            $$\\left(\\frac{n + 3}{n - 2}\\right)^{n - 2} = \\frac{\\left(1 + \\frac{3}{n}\\right)^{n}}{\\left(1 - \\frac{2}{n}\\right)^{n}} \\cdot \\left(\\frac{1 + \\frac{3}{n}}{1 - \\frac{2}{n}}\\right)^{-2}$$
                            <p>A nevezetes $\\lim_{n \\to \\infty} \\left(1 + \\frac{c}{n}\\right)^n = e^c$ határérték alapján:</p>
                            $$\\lim_{n \\to \\infty} \\left(\\frac{n + 3}{n - 2}\\right)^{n - 2} = \\frac{e^{3}}{e^{-2}} \\cdot 1^{-2} = e^{3 - (-2)} = e^{5}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> $\\displaystyle \\lim_{x \\to -1} \\frac{x - 1}{x^{2} + 2x + 1} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-\\infty$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alakítsuk teljes négyzetté a nevezőt: $x^2 + 2x + 1 = (x + 1)^2$.</p>
                            $$\\lim_{x \\to -1} \\frac{x - 1}{x^{2} + 2x + 1} = \\lim_{x \\to -1} \\frac{x - 1}{(x + 1)^{2}}$$
                            <p>Amikor $x \\to -1$, a számláló $-2$-höz tart ($-2 < 0$), míg a nevező mindkét oldalról pozitív értékeken keresztül tart a $0$-hoz ($(x + 1)^2 \\to 0+$). Negatív konstans osztva $0+$-szal <strong>$-\\infty$</strong>-hez tart.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> A $z := \\frac{2 + i}{1 + i}$ komplex szám képzetes része:</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{3}{2}$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: más</strong> (a pontos érték $-\\frac{1}{2}$).</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Bővítsük a törtet a nevező konjugáltjával ($1 - i$):</p>
                            $$z = \\frac{2 + i}{1 + i} = \\frac{(2 + i)(1 - i)}{(1 + i)(1 - i)} = \\frac{2 - 2i + i - i^2}{1^2 - i^2} = \\frac{2 - i + 1}{1 + 1} = \\frac{3 - i}{2} = \\frac{3}{2} - \\frac{1}{2}i$$
                            <p>Így a komplex szám képzetes része $\\operatorname{Im}(z) = -\\frac{1}{2}$. Mivel a $-\\frac{1}{2}$ nem szerepel a felsorolt számok között, a <strong>„más”</strong> rubrika a helyes.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $(x^{x})' = \\text{?}$</p>
                    <p>☐ $(\\ln(x) + 1) \\cdot x^{x}$ &nbsp;&nbsp;&nbsp; ☐ $\\ln(x) \\cdot x^{x-1}$ &nbsp;&nbsp;&nbsp; ☐ $x \\cdot x^{x-1}$ &nbsp;&nbsp;&nbsp; ☐ $\\ln(x) \\cdot x^{x}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $(\\ln(x) + 1) \\cdot x^{x}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Írjuk át az $x^x$ függvényt $e^{x\\ln(x)}$ alakba ($x > 0$), majd alkalmazzuk a láncszabályt és a szorzatszabályt:</p>
                            $$(x^{x})' = \\left(e^{x\\ln(x)}\\right)' = e^{x\\ln(x)} \\cdot \\bigl(x\\ln(x)\\bigr)' = x^{x} \\cdot \\left(1 \\cdot \\ln(x) + x \\cdot \\frac{1}{x}\\right) = (\\ln(x) + 1) \\cdot x^{x}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^{2}} = \\text{?}$</p>
                    <p>☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $-1$ &nbsp;&nbsp;&nbsp; ☐ nem létezik &nbsp;&nbsp;&nbsp; ☐ más valós szám</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: más valós szám</strong> (a pontos érték $\\frac{1}{2}$).</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Kétszeri L'Hospital-szabállyal (vagy nevezetes trigonometrikus határértékként):</p>
                            $$\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^{2}} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{\\sin(x)}{2x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{\\cos(x)}{2} = \\frac{1}{2}$$
                            <p>Mivel a $\\frac{1}{2}$ nem szerepel a felsorolt opciók között, a <strong>„más valós szám”</strong> rubrika a helyes.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntsük el, hogy igaz (I) vagy hamis (H). ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont, azonban egy-egy feladat teljes pontszáma nem csökken nulla alá.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Legyen $(a_{n})_{n \\in \\mathbb{N}}$ egy $0$-hoz tartó, $(b_{n})_{n \\in \\mathbb{N}}$ korlátos és $(c_{n})_{n \\in \\mathbb{N}}$ divergens számsorozat. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">a $(b_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan divergens.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $(a_{n}b_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan konvergens;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">az $(a_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan korlátos;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H</strong></p>
                            <ul>
                                <li><strong>A $(b_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan divergens – Hamis:</strong> Ellenpélda: $b_n = (-1)^n$ (korlátos) és $c_n = (-1)^n$ (divergens). Szorzatuk $b_n c_n = 1$, amely konvergens.</li>
                                <li><strong>Az $(a_{n}b_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan konvergens – Igaz:</strong> Nullsorozat és korlátos sorozat szorzata mindig $0$-hoz konvergál.</li>
                                <li><strong>Az $(a_{n}c_{n})_{n \\in \\mathbb{N}}$ sorozat biztosan korlátos – Hamis:</strong> Ellenpélda: $a_n = \\frac{1}{n} \\to 0$ ($n \\ge 1$) és $c_n = n^2$ (divergens) esetén $a_n c_n = n$, amely nem korlátos.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Legyen $f : \\mathbb{R} \\mapsto \\mathbb{R}$ egy tetszőleges függvény.</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Ha $f$ folytonos egy korlátos és zárt intervallumon, akkor létezik maximuma ezen az intervallumon.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Ha $f$ kétszer differenciálható az $I \\subseteq \\mathbb{R}$ nyílt intervallumon, és $f''(x_{0}) = 0$ valamilyen $x_{0} \\in I$ esetén, akkor $f$-nek $x_{0}$-ban inflexiós pontja van.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">Ha $f$-nek létezik véges határértéke az $x_{0} \\in \\operatorname{Dom}(f)$ pontban, akkor $f$ folytonos $x_{0}$-ban.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">Ha $f$ szigorúan monoton növő az $I \\subseteq \\mathbb{R}$ nyílt intervallumon és differenciálható $I$-n, akkor minden $x \\in I$ esetén $f'(x) > 0$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H, H</strong></p>
                            <ul>
                                <li><strong>Folytonos egy korlátos és zárt intervallumon $\\implies$ létezik maximuma – Igaz:</strong> Ez Weierstrass II. tétele (a szélsőértéktétel).</li>
                                <li><strong>$f''(x_{0}) = 0 \\implies$ inflexiós pontja van – Hamis:</strong> Ellenpélda: $f(x) = x^4$ esetén $f''(0) = 0$, de $f''(x) = 12x^2 \\ge 0$ nem vált előjelet, így nincs inflexiója.</li>
                                <li><strong>Ha $f$-nek létezik véges határértéke $x_{0}$-ban, akkor folytonos $x_{0}$-ban – Hamis:</strong> A folytonossághoz $\\lim_{x \\to x_0} f(x) = f(x_0)$ is szükséges.</li>
                                <li><strong>Szigorúan monoton növő és differenciálható $I$-n $\\implies f'(x) > 0$ – Hamis:</strong> Ellenpélda: $f(x) = x^3$ szigorúan monoton növő $\\mathbb{R}$-en, de $f'(0) = 0$.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Az $\\displaystyle \\int_{a}^{b} \\cos(x)\\,dx$ integrál értéke $0$, ha</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$a = 1$, &nbsp; $b = -1$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$a = 0$, &nbsp; $b = 2\\pi$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$a = -\\infty$, &nbsp; $b = +\\infty$.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H</strong></p>
                            <ul>
                                <li><strong>$a = 1$, $b = -1$ – Hamis:</strong>
                                    $$\\int_{1}^{-1} \\cos(x)\\,dx = \\Bigl[ \\sin(x) \\Bigr]_{1}^{-1} = \\sin(-1) - \\sin(1) = -2\\sin(1) \\ne 0$$
                                    (A $\\cos(x)$ páros függvény, így a szimmetrikus intervallumon vett integrálja nem tűnik el.)</li>
                                <li><strong>$a = 0$, $b = 2\\pi$ – Igaz:</strong> $\\int_{0}^{2\\pi} \\cos(x)\\,dx = \\bigl[\\sin(x)\\bigr]_{0}^{2\\pi} = \\sin(2\\pi) - \\sin(0) = 0$ (teljes perióduson vett integrál).</li>
                                <li><strong>$a = -\\infty$, $b = +\\infty$ – Hamis:</strong> Mivel $\\lim_{\\omega \\to +\\infty} \\sin(\\omega)$ nem létezik, az improprius integrál <strong>divergens</strong> (nem létezik).</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025_01_07_vd2_a_teljes",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2025.01.07. – VD2-teszt (A variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\int_{1}^{e} \\ln x\\,dx = \\text{?}$</p>
                    <p>☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $1 - \\frac{1}{e}$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{e} - 1$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alkalmazzuk a parciális integrálást az $u(x) = \\ln x \\implies u'(x) = \\frac{1}{x}$ és $v'(x) = 1 \\implies v(x) = x$ választással:</p>
                            $$\\int_{1}^{e} \\ln x\\,dx = \\Bigl[ x\\ln x \\Bigr]_{1}^{e} - \\int_{1}^{e} x \\cdot \\frac{1}{x}\\,dx = (e\\ln e - 1\\ln 1) - \\int_{1}^{e} 1\\,dx$$
                            <p>Mivel $\\ln e = 1$ és $\\ln 1 = 0$:</p>
                            $$= (e - 0) - \\Bigl[ x \\Bigr]_{1}^{e} = e - (e - 1) = 1$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> Az $f(x) = x^{5} - 5x^{3} + 10x - 4$ függvény lokális szélsőértékhelyeinek száma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ $6$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $4$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Határozzuk meg a függvény első deriváltját, és bontsuk gyöktényezőkre:</p>
                            $$f'(x) = 5x^{4} - 15x^{2} + 10 = 5(x^{4} - 3x^{2} + 2) = 5(x^{2} - 1)(x^{2} - 2)$$
                            $$f'(x) = 5(x + 1)(x - 1)(x + \\sqrt{2})(x - \\sqrt{2})$$
                            <p>A deriváltfüggvénynek négy különböző, egyszeres valós zérushelye van ($x_1 = -\\sqrt{2}$, $x_2 = -1$, $x_3 = 1$, $x_4 = \\sqrt{2}$), amelyek mindegyikében előjelet vált, így a függvénynek pontosan <strong>$4$</strong> lokális szélsőértékhelye van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> A $\\sqrt[n]{5^{n} + 3^{n}\\cos\\left(\\frac{n\\pi}{2}\\right)}$ sorozat torlódási pontjainak száma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Mivel $-1 \\le \\cos\\left(\\frac{n\\pi}{2}\\right) \\le 1$ minden $n \\in \\mathbb{N}^+$ esetén, becsüljük alulról és felülről a sorozat általános tagját (kihasználva, hogy $3^n < \\frac{5^n}{2}$ elegendően nagy $n$-re, illetve minden $n \\ge 1$-re $5^n - 3^n \\ge \\frac{5^n}{2}$ teljesül $n \\ge 2$-től):</p>
                            $$\\frac{5}{\\sqrt[n]{2}} = \\sqrt[n]{\\frac{5^n}{2}} \\le \\sqrt[n]{5^n - 3^n} \\le \\sqrt[n]{5^n + 3^n\\cos\\left(\\frac{n\\pi}{2}\\right)} \\le \\sqrt[n]{5^n + 3^n} \\le \\sqrt[n]{2 \\cdot 5^n} = \\sqrt[n]{2} \\cdot 5$$
                            <p>Mivel $\\lim_{n \\to \\infty} \\sqrt[n]{2} = 1$, a bal és a jobb oldali sorozat is $5$-höz tart. A rendőrelv alapján az eredeti sorozat konvergens és határértéke $5$. Egy konvergens sorozatnak pontosan <strong>$1$</strong> torlódási pontja van (maga a határérték).</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Az $(1 - i)^{8}$ valós része</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\sqrt{2}$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $-4$ &nbsp;&nbsp;&nbsp; ☐ $16$ &nbsp;&nbsp;&nbsp; ☐ $64$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $16$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Írjuk fel az $1 - i$ komplex számot exponenciális (trigonometrikus) alakban:</p>
                            $$1 - i = \\sqrt{1^2 + (-1)^2}\\left(\\cos\\left(-\\frac{\\pi}{4}\\right) + i\\sin\\left(-\\frac{\\pi}{4}\\right)\\right) = \\sqrt{2}\\,e^{-i\\frac{\\pi}{4}}$$
                            <p>Emeljük $8$-adik hatványra a De Moivre-képlet segítségével:</p>
                            $$(1 - i)^{8} = (\\sqrt{2})^{8}\\,e^{-i \\cdot 8 \\cdot \\frac{\\pi}{4}} = 2^{4}\\,e^{-i \\cdot 2\\pi} = 16\\bigl(\\cos(-2\\pi) + i\\sin(-2\\pi)\\bigr) = 16(1 + 0i) = 16$$
                            <p>Tehát a szám valós része $\\operatorname{Re}\\bigl((1 - i)^{8}\\bigr) = 16$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{x \\to 0+} \\frac{x \\ln(x + 1)}{\\cos(x) - 1} = \\text{?}$</p>
                    <p>☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-2$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alakítsuk át a törtet a $\\lim_{x \\to 0} \\frac{\\ln(x+1)}{x} = 1$ és $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$ nevezetes határértékek felhasználásával:</p>
                            $$\\lim_{x \\to 0+} \\frac{x \\ln(x + 1)}{\\cos(x) - 1} = \\lim_{x \\to 0+} \\left( \\frac{\\ln(x + 1)}{x} \\cdot \\frac{x^2}{\\cos(x) - 1} \\right) = \\lim_{x \\to 0+} \\frac{\\ln(x + 1)}{x} \\cdot \\left( -\\lim_{x \\to 0+} \\frac{x^2}{1 - \\cos(x)} \\right)$$
                            $$= 1 \\cdot (-2) = -2$$
                            <p><em>(Megjegyzés: Kétszeri L'Hospital-szabállyal is ugyanezt az eredményt kapjuk.)</em></p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont (egy-egy feladat pontszáma nem csökken $0$ alá).</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Legyen $f(x) = \\arcsin\\left(\\frac{1}{x}\\right)$, az $\\mathbb{R}$ lehető legbővebb részhalmazán értelmezve! Ekkor az $f$ függvényre teljesül, hogy</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">értelmezési tartománya korlátos;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $x_{0} = 0$ pontban szakadása van;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">páratlan;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">korlátos</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, H, I, I</strong></p>
                            <p><strong>Indoklás:</strong></p>
                            <p>Mivel $D_{\\arcsin} = [-1, 1]$, a függvény ott értelmezett, ahol $x \\ne 0$ és $-1 \\le \\frac{1}{x} \\le 1$, vagyis $|x| \\ge 1$, azaz $D_f = (-\\infty, -1] \\cup [1, +\\infty)$.</p>
                            <ul>
                                <li><strong>Értelmezési tartománya korlátos – Hamis:</strong> A $D_f = (-\\infty, -1] \\cup [1, +\\infty)$ halmaz sem alulról, sem felülről nem korlátos.</li>
                                <li><strong>Az $x_0 = 0$ pontban szakadása van – Hamis:</strong> Az $x_0 = 0$ pont nem eleme $D_f$-nek (sőt, nem is torlódási pontja $D_f$-nek), így itt nem értelmezhető a folytonosság vagy szakadás.</li>
                                <li><strong>Páratlan – Igaz:</strong> $D_f$ szimmetrikus az origóra, és minden $x \\in D_f$-re $f(-x) = \\arcsin\\left(-\\frac{1}{x}\\right) = -\\arcsin\\left(\\frac{1}{x}\\right) = -f(x)$.</li>
                                <li><strong>Korlátos – Igaz:</strong> Az $\\arcsin$ függvény értékkészlete $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, így $R_f \\subseteq \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, tehát $f$ korlátos.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Tudjuk, hogy az $(a_{n})$ valós számsorozat minden eleme pozitív. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $(a_{n})$ konvergens, akkor $\\left(\\frac{1}{a_{n}}\\right)$ is konvergens</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $(a_{n})$ korlátos, akkor $\\left(\\frac{1}{a_{n}}\\right)$ is korlátos</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $(a_{n})$ monoton, akkor $\\left(\\frac{1}{a_{n}}\\right)$ is monoton.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, H, I</strong></p>
                            <ul>
                                <li><strong>Ha $(a_n)$ konvergens, akkor $\\left(\\frac{1}{a_n}\\right)$ is konvergens – Hamis:</strong> Ha $\\lim_{n \\to \\infty} a_n = 0$, akkor a reciproksorozat divergens. Ellenpélda: $a_n = \\frac{1}{n} > 0$ ($\\lim_{n \\to \\infty} a_n = 0$), de $\\frac{1}{a_n} = n \\to +\\infty$.</li>
                                <li><strong>Ha $(a_n)$ korlátos, akkor $\\left(\\frac{1}{a_n}\\right)$ is korlátos – Hamis:</strong> Ugyanez az $a_n = \\frac{1}{n} \\in (0, 1]$ sorozat korlátos, ám $\\frac{1}{a_n} = n$ felülről nem korlátos.</li>
                                <li><strong>Ha $(a_n)$ monoton, akkor $\\left(\\frac{1}{a_n}\\right)$ is monoton – Igaz:</strong> Mivel $a_n > 0$ minden $n$-re és az $x \\mapsto \\frac{1}{x}$ függvény a $(0, +\\infty)$ félegyenesen szigorúan monoton csökkenő, ha $(a_n)$ növekvő ($a_n \\le a_{n+1}$), akkor $\\frac{1}{a_n} \\ge \\frac{1}{a_{n+1}}$ (csökkenő); ha pedig $(a_n)$ csökkenő, akkor $\\left(\\frac{1}{a_n}\\right)$ növekvő lesz.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> $\\displaystyle \\int_{a}^{b} f(x)\\,dx = 0$, ha</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f(x) = x\\operatorname{ch}(x^{2} + 1)$, &nbsp; $a = -2$, &nbsp; $b = 2$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f(x) = \\sin(x)\\cos(x)$, &nbsp; $a = 0$, &nbsp; $b = \\pi$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f(x) = \\operatorname{arctg}(x^{2})$, &nbsp; $a = -\\pi$, &nbsp; $b = \\pi$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, I, H</strong></p>
                            <ul>
                                <li><strong>$f(x) = x\\operatorname{ch}(x^{2} + 1)$, $a = -2$, $b = 2$ – Igaz:</strong> Mivel $x$ páratlan, $\\operatorname{ch}(x^2 + 1)$ pedig páros függvény, szorzatuk páratlan függvény ($f(-x) = -f(x)$). Folytonos páratlan függvény integrálja az origóra szimmetrikus $[-2, 2]$ intervallumon $0$.</li>
                                <li><strong>$f(x) = \\sin(x)\\cos(x)$, $a = 0$, $b = \\pi$ – Igaz:</strong> A $\\sin(2x) = 2\\sin(x)\\cos(x)$ azonossággal:
                                    $$\\int_{0}^{\\pi} \\sin(x)\\cos(x)\\,dx = \\frac{1}{2}\\int_{0}^{\\pi} \\sin(2x)\\,dx = \\left[ -\\frac{\\cos(2x)}{4} \\right]_{0}^{\\pi} = -\\frac{\\cos(2\\pi)}{4} + \\frac{\\cos(0)}{4} = -\\frac{1}{4} + \\frac{1}{4} = 0$$
                                </li>
                                <li><strong>$f(x) = \\operatorname{arctg}(x^{2})$, $a = -\\pi$, $b = \\pi$ – Hamis:</strong> Minden $x \\ne 0$ esetén $x^2 > 0$, így $\\operatorname{arctg}(x^2) > 0$. Mivel az integrandus folytonos, nemnegatív és nem azonosan nulla a $[-\\pi, \\pi]$ intervallumon, határozott integrálja szigorúan pozitív ($\\int_{-\\pi}^{\\pi} \\operatorname{arctg}(x^2)\\,dx > 0$).</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025_01_07_vd2_b_teljes",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2025.01.07. – VD2-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> A $\\sqrt[n]{6^{n} + 5^{n}\\cos\\left(\\frac{n\\pi}{2}\\right)}$ sorozat torlódási pontjainak száma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Mivel $-1 \\le \\cos\\left(\\frac{n\\pi}{2}\\right) \\le 1$, minden $n \\ge 4$-re teljesül, hogy $6^n - 5^n \\ge \\frac{6^n}{2}$, így:</p>
                            $$\\frac{6}{\\sqrt[n]{2}} = \\sqrt[n]{\\frac{6^n}{2}} \\le \\sqrt[n]{6^n - 5^n} \\le \\sqrt[n]{6^n + 5^n\\cos\\left(\\frac{n\\pi}{2}\\right)} \\le \\sqrt[n]{6^n + 5^n} \\le \\sqrt[n]{2 \\cdot 6^n} = \\sqrt[n]{2} \\cdot 6$$
                            <p>Mivel $\\lim_{n \\to \\infty} \\sqrt[n]{2} = 1$, a rendőrelv szerint a sorozat konvergens és határértéke $6$. Így pontosan <strong>$1$</strong> torlódási pontja van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> Az $(1 + i)^{8}$ képzetes része</p>
                    <p>☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\sqrt{2}$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $-4$ &nbsp;&nbsp;&nbsp; ☐ $16$ &nbsp;&nbsp;&nbsp; ☐ $64$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: más</strong> (a pontos érték $0$).</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Írjuk fel az $1 + i$ komplex számot exponenciális (trigonometrikus) alakban:</p>
                            $$1 + i = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right) = \\sqrt{2}\\,e^{i\\frac{\\pi}{4}}$$
                            <p>A De Moivre-képlet alapján:</p>
                            $$(1 + i)^{8} = (\\sqrt{2})^{8}\\,e^{i \\cdot 8 \\cdot \\frac{\\pi}{4}} = 16\\,e^{i \\cdot 2\\pi} = 16\\bigl(\\cos(2\\pi) + i\\sin(2\\pi)\\bigr) = 16 + 0i$$
                            <p>A szám képzetes része $\\operatorname{Im}\\bigl((1 + i)^{8}\\bigr) = 0$. Mivel a $0$ nem szerepel a felsorolt számok között, a <strong>„más”</strong> rubrika a helyes.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> $\\displaystyle \\int_{1}^{e} \\ln x\\,dx = \\text{?}$</p>
                    <p>☐ $1 - \\frac{1}{e}$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{e} - 1$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $1$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Parciális integrálással ($u(x) = \\ln x \\implies u'(x) = \\frac{1}{x}$ és $v'(x) = 1 \\implies v(x) = x$):</p>
                            $$\\int_{1}^{e} \\ln x\\,dx = \\Bigl[ x\\ln x \\Bigr]_{1}^{e} - \\int_{1}^{e} x \\cdot \\frac{1}{x}\\,dx = (e \\cdot 1 - 1 \\cdot 0) - \\Bigl[ x \\Bigr]_{1}^{e} = e - (e - 1) = 1$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Az $f(x) = x^{5} - 5x^{3} + 10x + 5$ függvény lokális szélsőértékhelyeinek száma</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ $6$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $4$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Deriváljuk a függvényt, és alakítsuk szorzattá:</p>
                            $$f'(x) = 5x^{4} - 15x^{2} + 10 = 5(x^{2} - 1)(x^{2} - 2) = 5(x + 1)(x - 1)(x + \\sqrt{2})(x - \\sqrt{2})$$
                            <p>A deriváltnak négy egyszeres valós gyöke van ($x = -\\sqrt{2}, -1, 1, \\sqrt{2}$), amelyekben $f'$ előjelet vált, így a függvénynek <strong>$4$</strong> lokális szélsőértékhelye van.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> $\\displaystyle \\lim_{x \\to 0+} \\frac{x \\ln(x + 1)}{\\cos(x) - 1} = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $-2$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $+\\infty$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ egyik sem</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-2$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A nevezetes határértékek ($\\lim_{x \\to 0} \\frac{\\ln(x+1)}{x} = 1$ és $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$) alkalmazásával:</p>
                            $$\\lim_{x \\to 0+} \\frac{x \\ln(x + 1)}{\\cos(x) - 1} = \\lim_{x \\to 0+} \\frac{\\ln(x + 1)}{x} \\cdot \\left( -\\lim_{x \\to 0+} \\frac{x^2}{1 - \\cos(x)} \\right) = 1 \\cdot (-2) = -2$$
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont (egy-egy feladat pontszáma nem csökken $0$ alá).</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> $\\displaystyle \\int_{a}^{b} f(x)\\,dx = 0$, ha</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f(x) = x\\operatorname{sh}(x^{2} + 1)$, &nbsp; $a = -2$, &nbsp; $b = 2$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f(x) = \\operatorname{arctg}(x^{2})$, &nbsp; $a = -\\pi$, &nbsp; $b = \\pi$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f(x) = \\cos(x)\\sin(x)$, &nbsp; $a = 0$, &nbsp; $b = \\pi$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I</strong></p>
                            <ul>
                                <li><strong>$f(x) = x\\operatorname{sh}(x^{2} + 1)$, $a = -2$, $b = 2$ – Igaz:</strong> Mivel $(-x)^2 + 1 = x^2 + 1$, a $\\operatorname{sh}(x^2 + 1)$ függvény páros, $x$ pedig páratlan, így szorzatuk páratlan függvény: $f(-x) = -x\\operatorname{sh}(x^2 + 1) = -f(x)$. Folytonos páratlan függvény integrálja az origóra szimmetrikus $[-2, 2]$ intervallumon $0$.</li>
                                <li><strong>$f(x) = \\operatorname{arctg}(x^{2})$, $a = -\\pi$, $b = \\pi$ – Hamis:</strong> Minden $x \\ne 0$ esetén $\\operatorname{arctg}(x^2) > 0$, és az integrandus folytonos, nemnegatív, nem azonosan nulla függvény, így integrálja szigorúan pozitív ($> 0$).</li>
                                <li><strong>$f(x) = \\cos(x)\\sin(x)$, $a = 0$, $b = \\pi$ – Igaz:</strong>
                                    $$\\int_{0}^{\\pi} \\cos(x)\\sin(x)\\,dx = \\frac{1}{2}\\int_{0}^{\\pi} \\sin(2x)\\,dx = \\left[ -\\frac{\\cos(2x)}{4} \\right]_{0}^{\\pi} = -\\frac{1}{4} + \\frac{1}{4} = 0$$
                                </li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Legyen $f(x) = \\arcsin\\left(\\frac{1}{x}\\right)$ az $\\mathbb{R}$ lehető legbővebb részhalmazán értelmezve! Ekkor az $f$ függvényre teljesül, hogy</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">az $x_{0} = 0$ pontban szakadása van;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">korlátos</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">értelmezési tartománya korlátos;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">páros;</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H, H</strong></p>
                            <p><strong>Indoklás:</strong> Az értelmezési tartomány $D_f = (-\\infty, -1] \\cup [1, +\\infty)$.</p>
                            <ul>
                                <li><strong>Az $x_0 = 0$ pontban szakadása van – Hamis:</strong> Az $x_0 = 0$ pont nem eleme $D_f$-nek, és nem is torlódási pontja $D_f$-nek.</li>
                                <li><strong>Korlátos – Igaz:</strong> Értékkészlete a $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ korlátos intervallum részhalmaza.</li>
                                <li><strong>Értelmezési tartománya korlátos – Hamis:</strong> A $(-\\infty, -1] \\cup [1, +\\infty)$ halmaz nem korlátos.</li>
                                <li><strong>Páros – Hamis:</strong> Mivel $f(-x) = \\arcsin\\left(-\\frac{1}{x}\\right) = -f(x)$, a függvény nem páros, hanem <strong>páratlan</strong>.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Tudjuk, hogy az $(a_{n})$ valós számsorozat minden eleme pozitív. Ekkor</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $(a_{n})$ monoton, akkor $\\left(\\frac{1}{a_{n}}\\right)$ is monoton.</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $(a_{n})$ konvergens, akkor $\\left(\\frac{1}{a_{n}}\\right)$ is konvergens</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $(a_{n})$ korlátos, akkor $\\left(\\frac{1}{a_{n}}\\right)$ is korlátos</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H</strong></p>
                            <ul>
                                <li><strong>Ha $(a_n)$ monoton, akkor $\\left(\\frac{1}{a_n}\\right)$ is monoton – Igaz:</strong> Pozitív tagok esetén a reciprok képzése megfordítja a relációs jeleket (növekvőből csökkenő, csökkenőből növekvő sorozat lesz), így a monotonitás megmarad.</li>
                                <li><strong>Ha $(a_n)$ konvergens, akkor $\\left(\\frac{1}{a_n}\\right)$ is konvergens – Hamis:</strong> Ellenpélda: $a_n = \\frac{1}{n} > 0$ ($\\lim_{n \\to \\infty} a_n = 0$), de $\\frac{1}{a_n} = n \\to +\\infty$ divergens.</li>
                                <li><strong>Ha $(a_n)$ korlátos, akkor $\\left(\\frac{1}{a_n}\\right)$ is korlátos – Hamis:</strong> Ellenpélda: $a_n = \\frac{1}{n} \\in (0, 1]$ korlátos, de $\\frac{1}{a_n} = n$ nem korlátos.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025_12_16_vd1_a_teljes",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2025.12.16. – VD1-teszt (A variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> $\\displaystyle \\int_{0}^{\\pi} \\cos^{2}(x)\\,dx = \\text{?}$</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $\\frac{1}{2}$ &nbsp;&nbsp;&nbsp; ☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: más</strong> (a pontos érték $\\frac{\\pi}{2}$).</p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Használjuk a félszög- (hatványcsökkentő) azonosságot: $\\cos^2(x) = \\frac{1 + \\cos(2x)}{2}$.</p>
                            $$\\int_{0}^{\\pi} \\cos^{2}(x)\\,dx = \\int_{0}^{\\pi} \\frac{1 + \\cos(2x)}{2}\\,dx = \\left[ \\frac{x}{2} + \\frac{\\sin(2x)}{4} \\right]_{0}^{\\pi}$$
                            <p>Behelyettesítve a határokat:</p>
                            $$\\left( \\frac{\\pi}{2} + \\frac{\\sin(2\\pi)}{4} \\right) - \\left( 0 + \\frac{\\sin(0)}{4} \\right) = \\frac{\\pi}{2} + 0 - 0 = \\frac{\\pi}{2}$$
                            <p>Mivel a $\\frac{\\pi}{2}$ nem szerepel a konkrét számok között, a <strong>„más”</strong> rubrika a helyes.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> A $z^{7} + 3z^{5} - 4z^{3} = 0$ egyenlet különböző komplex gyökeinek száma:</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ $6$ &nbsp;&nbsp;&nbsp; ☐ $7$</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: 5</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Emeljük ki a legkisebb hatványt ($z^3$), majd bontsuk szorzattá a $z^2$-ben másodfokú kifejezést:</p>
                            $$z^{7} + 3z^{5} - 4z^{3} = z^{3}(z^{4} + 3z^{2} - 4) = z^{3}(z^{2} + 4)(z^{2} - 1)$$
                            <p>Tovább bontva lineáris tényezőkre $\\mathbb{C}$ felett:</p>
                            $$z^{3}(z + 2i)(z - 2i)(z + 1)(z - 1) = 0$$
                            <p>A különböző komplex gyökök: $z_1 = 0$ (háromszoros multiplicitással), $z_2 = 2i$, $z_3 = -2i$, $z_4 = 1$, $z_5 = -1$. Ez összesen <strong>5</strong> különböző komplex gyök.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> A $\\left(\\frac{n+1}{1-n}\\right)^{n}$ sorozat limesz inferiorja:</p>
                    <p>☐ $-e$ &nbsp;&nbsp;&nbsp; ☐ $-e^{2}$ &nbsp;&nbsp;&nbsp; ☐ $e^{-1}$ &nbsp;&nbsp;&nbsp; ☐ $-\\infty$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $e^{-2}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-e^{2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alakítsuk át az általános tagot ($n \\ge 2$ esetén):</p>
                            $$a_n = \\left(\\frac{n+1}{1-n}\\right)^{n} = (-1)^{n} \\left(\\frac{n+1}{n-1}\\right)^{n} = (-1)^{n} \\frac{\\left(1 + \\frac{1}{n}\\right)^{n}}{\\left(1 - \\frac{1}{n}\\right)^{n}}$$
                            <p>A tört határértéke a nevezetes határértékek alapján:</p>
                            $$\\lim_{n \\to \\infty} \\frac{\\left(1 + \\frac{1}{n}\\right)^{n}}{\\left(1 - \\frac{1}{n}\\right)^{n}} = \\frac{e^{1}}{e^{-1}} = e^{2}$$
                            <p>A $(-1)^n$ váltakozó előjel miatt a sorozat torlódási pontjainak halmaza $S = \\{-e^{2};\\; +e^{2}\\}$. A limesz inferior a legkisebb torlódási pont, tehát $\\liminf_{n \\to \\infty} a_n = -e^{2}$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> Az $f(x) = \\frac{\\ln(x^{2})}{\\sqrt[3]{x}}$ függvénynek a $0$ pontban a szakadása:</p>
                    <p>☐ megszüntethető &nbsp;&nbsp;&nbsp; ☐ másodfajú &nbsp;&nbsp;&nbsp; ☐ véges ugrás &nbsp;&nbsp;&nbsp; ☐ nincs</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: másodfajú</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>A függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\{0\\}$, tehát a $0$ pontban nincs értelmezve, de torlódási pontja a $D_f$-nek.</p>
                            <p>Ha $x \\to 0$, akkor $x^2 \\to 0^+$, így a számláló $\\ln(x^2) \\to -\\infty$, míg a nevező $\\sqrt[3]{x} \\to 0$ (balról $0^-$, jobbról $0^+$):</p>
                            $$\\lim_{x \\to 0^+} \\frac{\\ln(x^2)}{\\sqrt[3]{x}} = \\left[\\frac{-\\infty}{0^+}\\right] = -\\infty, \\qquad \\lim_{x \\to 0^-} \\frac{\\ln(x^2)}{\\sqrt[3]{x}} = \\left[\\frac{-\\infty}{0^-}\\right] = +\\infty$$
                            <p>Mivel a határértékek végtelenbe tartanak (nem léteznek véges számként), a szakadás <strong>másodfajú</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> Az $y^{2} + x^{3} - 2xy = 2$ görbének a meredeksége a $(-1, 1)$ pontban:</p>
                    <p>☐ $1/2$ &nbsp;&nbsp;&nbsp; ☐ $-3/2$ &nbsp;&nbsp;&nbsp; ☐ $1/3$ &nbsp;&nbsp;&nbsp; ☐ $-1/4$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-1/4$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Ellenőrizzük, hogy a $(-1, 1)$ pont rajta van-e a görbén: $1^2 + (-1)^3 - 2(-1)(1) = 1 - 1 + 2 = 2$, teljesül.</p>
                            <p>Deriváljuk az egyenlet mindkét oldalát implicit módon $x$ szerint ($y = y(x)$):</p>
                            $$2y \\cdot y' + 3x^{2} - 2y - 2x \\cdot y' = 0$$
                            <p>Helyettesítsük be az $x = -1$ és $y = 1$ értékeket:</p>
                            $$2(1)y'(-1) + 3(-1)^{2} - 2(1) - 2(-1)y'(-1) = 0$$
                            $$2y'(-1) + 3 - 2 + 2y'(-1) = 0 \\implies 4y'(-1) + 1 = 0 \\implies y'(-1) = -\\frac{1}{4}$$
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont (egy-egy feladat pontszáma nem csökken $0$ alá).</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Egy $D_{f} = [-1, 2]$ intervallumon értelmezett folytonos $f$ függvénynek értékkészlete lehet:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$R_{f} = \\{2\\}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$R_{f} = \\mathbb{R}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$R_{f} = [3, 6]$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$R_{f} = (2, 4)$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I, H</strong></p>
                            <p><strong>Indoklás (Weierstrass I–II. és Bolzano-tétel):</strong></p>
                            <p>Korlátos és zárt intervallumon ($[-1, 2]$) folytonos függvény <strong>korlátos</strong> (Weierstrass I.), <strong>felveszi a minimumát és maximumát</strong> (Weierstrass II.), és intervallum folytonos képe intervallum vagy egyetlen pont (Bolzano-tétel következménye). Így az értékkészlet csak $[m, M]$ alakú lehet ($m \\le M$):</p>
                            <ul>
                                <li><strong>$R_{f} = \\{2\\}$ – Igaz:</strong> Például az $f(x) = 2$ konstans függvény folytonos $[-1, 2]$-n.</li>
                                <li><strong>$R_{f} = \\mathbb{R}$ – Hamis:</strong> $\\mathbb{R}$ nem korlátos (ellentmond Weierstrass I. tételének).</li>
                                <li><strong>$R_{f} = [3, 6]$ – Igaz:</strong> Például az $f(x) = x + 4$ függvény folytonos $[-1, 2]$-n, és képhalmaza $[3, 6]$.</li>
                                <li><strong>$R_{f} = (2, 4)$ – Hamis:</strong> A nyílt intervallumnak nincs minimuma és maximuma, így a függvény nem venné fel őket (ellentmond Weierstrass II. tételének).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Bármely $(a_{n})$ valós számsorozat esetén:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $(a_{n})$ konvergens, akkor korlátos</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $(a_{n})$ korlátos, akkor monoton</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $(a_{n})$ monoton, akkor konvergens</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, H</strong></p>
                            <ul>
                                <li><strong>ha $(a_{n})$ konvergens, akkor korlátos – Igaz:</strong> Tanult tétel: minden konvergens sorozat korlátos.</li>
                                <li><strong>ha $(a_{n})$ korlátos, akkor monoton – Hamis:</strong> Ellenpélda: $a_n = (-1)^n$, amely korlátos ($|a_n| \\le 1$), de váltakozó előjele miatt nem monoton.</li>
                                <li><strong>ha $(a_{n})$ monoton, akkor konvergens – Hamis:</strong> Csak a <em>monoton és korlátos</em> sorozat konvergens. Ellenpélda: $a_n = n$, amely szigorúan monoton növekvő, de $+\\infty$-be tart (divergens).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Legyen $f(x) = xe^{-x^{2}}$:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$-nek nincs lokális szélsőértéke $[0, 1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = +\\infty$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$-nek van inflexiója $[-1, +1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, H, I</strong></p>
                            <ul>
                                <li><strong>$f$-nek nincs lokális szélsőértéke $[0, 1]$-en – Hamis:</strong>
                                    $$f'(x) = 1 \\cdot e^{-x^2} + x \\cdot e^{-x^2}(-2x) = e^{-x^2}(1 - 2x^2) = 0 \\iff x = \\pm\\frac{1}{\\sqrt{2}}$$
                                    Mivel $\\frac{1}{\\sqrt{2}} \\approx 0{,}707 \\in (0, 1)$ és itt $f'$ pozitívból negatívba vált előjelet, $f$-nek lokális maximuma van $[0, 1]$-en.</li>
                                <li><strong>$\\lim_{x \\to +\\infty} f(x) = +\\infty$ – Hamis:</strong> Mivel $e^{x^2} \\gg x$ (vagy L'Hospital-szabállyal), $\\lim_{x \\to +\\infty} \\frac{x}{e^{x^2}} = 0$.</li>
                                <li><strong>$f$-nek van inflexiója $[-1, +1]$-en – Igaz:</strong>
                                    $$f''(x) = e^{-x^2}(-2x)(1 - 2x^2) + e^{-x^2}(-4x) = e^{-x^2}(-2x)(3 - 2x^2)$$
                                    Az $x = 0 \\in [-1, 1]$ pontban $f''(0) = 0$ és $f''$ előjelet vált ($+ \\to -$), tehát az origóban inflexiós pontja van.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        },
        {
            id: "2025_12_16_vd1_b_teljes",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2025.12.16. – VD1-teszt (B variáns)",
            points: "55 pont",
            statementHtml: `
                <p><em>45 perc, 55 pont.</em></p>

                <h4>I. Válassza ki az egyetlen helyes megoldást! ($5 \\times 5 = 25$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 5 pont; helytelen vagy nem egyértelmű válasz: 0 pont.</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>1.</strong> A $\\left(\\frac{n+1}{1-n}\\right)^{n}$ sorozat limesz szuperiorja:</p>
                    <p>☐ $-e$ &nbsp;&nbsp;&nbsp; ☐ $e^{2}$ &nbsp;&nbsp;&nbsp; ☐ $e$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $e^{-2}$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>1. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $e^{2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            $$a_n = \\left(\\frac{n+1}{1-n}\\right)^{n} = (-1)^{n} \\left(\\frac{n+1}{n-1}\\right)^{n} = (-1)^{n} \\frac{\\left(1 + \\frac{1}{n}\\right)^{n}}{\\left(1 - \\frac{1}{n}\\right)^{n}}$$
                            <p>Mivel $\\lim_{n \\to \\infty} \\frac{(1 + 1/n)^n}{(1 - 1/n)^n} = \\frac{e^{1}}{e^{-1}} = e^{2}$, a $(-1)^n$ miatt a torlódási pontok halmaza $S = \\{-e^{2};\\; +e^{2}\\}$. A legnagyobb torlódási pont (limesz szuperior): $\\limsup_{n \\to \\infty} a_n = e^{2}$.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>2.</strong> Az $f(x) = \\frac{\\ln(x^{2})}{\\sqrt[3]{x}}$ függvénynek a $0$ pontban a szakadása:</p>
                    <p>☐ másodfajú &nbsp;&nbsp;&nbsp; ☐ véges ugrás &nbsp;&nbsp;&nbsp; ☐ megszüntethető &nbsp;&nbsp;&nbsp; ☐ nincs</p>
                    <details class="solution-details">
                        <summary>2. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: másodfajú</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>$D_f = \\mathbb{R} \\setminus \\{0\\}$. Ha $x \\to 0$, akkor $\\ln(x^2) \\to -\\infty$ és $\\sqrt[3]{x} \\to 0$, így:</p>
                            $$\\lim_{x \\to 0^+} \\frac{\\ln(x^2)}{\\sqrt[3]{x}} = -\\infty, \\qquad \\lim_{x \\to 0^-} \\frac{\\ln(x^2)}{\\sqrt[3]{x}} = +\\infty$$
                            <p>Mivel a féloldali határértékek végtelenbe tartanak, a szakadás <strong>másodfajú</strong>.</p>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>3.</strong> Az $y^{2} + x^{3} - 2xy = 2$ görbének a meredeksége a $(-1, 1)$ pontban:</p>
                    <p>☐ $1/2$ &nbsp;&nbsp;&nbsp; ☐ $-3/2$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1/3$ &nbsp;&nbsp;&nbsp; ☐ $-1/4$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>3. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $-1/4$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Implicit deriválás $x$ szerint ($y = y(x)$):</p>
                            $$2y \\cdot y' + 3x^{2} - 2y - 2x \\cdot y' = 0$$
                            <p>Behelyettesítve az $x = -1, y = 1$ koordinátákat:</p>
                            $$2y'(-1) + 3 - 2 + 2y'(-1) = 0 \\implies 4y'(-1) = -1 \\implies y'(-1) = -\\frac{1}{4}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>4.</strong> $\\displaystyle \\int_{-\\pi/2}^{\\pi/2} \\sin^{2}(x)\\,dx = \\text{?}$</p>
                    <p>☐ $\\frac{\\pi}{2}$ &nbsp;&nbsp;&nbsp; ☐ $\\pi$ &nbsp;&nbsp;&nbsp; ☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ más</p>
                    <details class="solution-details">
                        <summary>4. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: $\\frac{\\pi}{2}$</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Alkalmazzuk a $\\sin^2(x) = \\frac{1 - \\cos(2x)}{2}$ azonosságot:</p>
                            $$\\int_{-\\pi/2}^{\\pi/2} \\sin^{2}(x)\\,dx = \\int_{-\\pi/2}^{\\pi/2} \\frac{1 - \\cos(2x)}{2}\\,dx = \\left[ \\frac{x}{2} - \\frac{\\sin(2x)}{4} \\right]_{-\\pi/2}^{\\pi/2}$$
                            <p>Behelyettesítve a határokat (mivel $\\sin(\\pi) = \\sin(-\\pi) = 0$):</p>
                            $$\\left( \\frac{\\pi}{4} - 0 \\right) - \\left( -\\frac{\\pi}{4} - 0 \\right) = \\frac{\\pi}{2}$$
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>5.</strong> A $z^{7} + 3z^{5} - 4z^{3} = 0$ egyenlet különböző valós gyökeinek száma:</p>
                    <p>☐ $0$ &nbsp;&nbsp;&nbsp; ☐ $1$ &nbsp;&nbsp;&nbsp; ☐ $2$ &nbsp;&nbsp;&nbsp; ☐ $3$ &nbsp;&nbsp;&nbsp; ☐ $4$ &nbsp;&nbsp;&nbsp; ☐ $5$ &nbsp;&nbsp;&nbsp; ☐ $6$ &nbsp;&nbsp;&nbsp; ☐ $7$</p>
                    <details class="solution-details">
                        <summary>5. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válasz: 3</strong></p>
                            <p><strong>Levezetés:</strong></p>
                            <p>Bontsuk szorzattá a polinomot:</p>
                            $$z^{7} + 3z^{5} - 4z^{3} = z^{3}(z^{4} + 3z^{2} - 4) = z^{3}(z^{2} + 4)(z + 1)(z - 1) = 0$$
                            <p>A $(z^2 + 4)$ tényezőnek nincs valós gyöke ($\\pm 2i \\notin \\mathbb{R}$). A különböző <strong>valós</strong> gyökök: $z_1 = 0$, $z_2 = -1$ és $z_3 = 1$, tehát <strong>3</strong> darab.</p>
                        </div>
                    </details>
                </div>

                <h4>II. Minden állításról döntse el, hogy igaz (I) vagy hamis (H)! ($10 \\times 3 = 30$ pont)</h4>
                <p style="font-size: 0.9rem; color: #888;">Helyes válasz: 3 pont; nem egyértelmű válasz: 0 pont; helytelen válasz: $-3$ pont (egy-egy feladat pontszáma nem csökken $0$ alá).</p>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>6.</strong> Bármely $(a_{n})$ valós számsorozat esetén:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $(a_{n})$ monoton, akkor konvergens</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">ha $(a_{n})$ konvergens, akkor korlátos</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">ha $(a_{n})$ korlátos, akkor monoton</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>6. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: H, I, H</strong></p>
                            <ul>
                                <li><strong>ha $(a_{n})$ monoton, akkor konvergens – Hamis:</strong> Csak a <em>monoton és korlátos</em> sorozat konvergens (ellenpélda: $a_n = n$).</li>
                                <li><strong>ha $(a_{n})$ konvergens, akkor korlátos – Igaz:</strong> Tanult tétel: minden konvergens sorozat korlátos.</li>
                                <li><strong>ha $(a_{n})$ korlátos, akkor monoton – Hamis:</strong> Ellenpélda: $a_n = (-1)^n$ korlátos, de nem monoton.</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem" style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <p><strong>7.</strong> Egy $D_{f} = [-1, 2]$ intervallumon értelmezett folytonos $f$ függvénynek értékkészlete lehet:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$R_{f} = [3, 6]$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$R_{f} = (2, 4)$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$R_{f} = \\{2\\}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$R_{f} = \\mathbb{R}$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>7. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I, H</strong></p>
                            <p><strong>Indoklás (Weierstrass I–II. és Bolzano-tétel):</strong> Korlátos, zárt intervallumon folytonos függvény értékkészlete korlátos, zárt intervallum vagy egyetlen pont ($[m, M]$):</p>
                            <ul>
                                <li><strong>$R_{f} = [3, 6]$ – Igaz:</strong> Például $f(x) = x + 4$.</li>
                                <li><strong>$R_{f} = (2, 4)$ – Hamis:</strong> Nyílt intervallumnak nincs minimuma és maximuma (ellentmond Weierstrass II. tételének).</li>
                                <li><strong>$R_{f} = \\{2\\}$ – Igaz:</strong> Például $f(x) = 2$ konstans függvény.</li>
                                <li><strong>$R_{f} = \\mathbb{R}$ – Hamis:</strong> $\\mathbb{R}$ nem korlátos (ellentmond Weierstrass I. tételének).</li>
                            </ul>
                        </div>
                    </details>
                </div>

                <div class="sub-problem">
                    <p><strong>8.</strong> Legyen $f(x) = xe^{-x^{2}}$:</p>
                    <table class="test-table" style="width: 100%; border-collapse: collapse; margin: 0.5rem 0;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <th style="text-align: left; padding: 0.4rem;">Állítás</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Igaz (I)</th>
                                <th style="text-align: center; padding: 0.4rem; width: 70px;">Hamis (H)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$\\lim_{x \\to +\\infty} f(x) = 0$</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr style="border-bottom: 1px solid var(--border-color);"><td style="padding: 0.4rem;">$f$-nek nincs lokális szélsőértéke $[0, 1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                            <tr><td style="padding: 0.4rem;">$f$-nek van inflexiója $[-1, +1]$-en</td><td style="text-align: center;">☐</td><td style="text-align: center;">☐</td></tr>
                        </tbody>
                    </table>
                    <details class="solution-details">
                        <summary>8. feladat megoldása</summary>
                        <div class="solution-content">
                            <p><strong>Helyes válaszok: I, H, I</strong></p>
                            <ul>
                                <li><strong>$\\lim_{x \\to +\\infty} f(x) = 0$ – Igaz:</strong> L'Hospital-szabállyal vagy nagyságrendek alapján:
                                    $$\\lim_{x \\to +\\infty} \\frac{x}{e^{x^2}} \\overset{\\text{L'H}}{=} \\lim_{x \\to +\\infty} \\frac{1}{2xe^{x^2}} = 0$$</li>
                                <li><strong>$f$-nek nincs lokális szélsőértéke $[0, 1]$-en – Hamis:</strong> $f'(x) = e^{-x^2}(1 - 2x^2) = 0 \\iff x = \\pm\\frac{1}{\\sqrt{2}}$. Mivel $\\frac{1}{\\sqrt{2}} \\in (0, 1)$ és itt $f'$ előjelet vált ($+ \\to -$), $f$-nek lokális maximuma van $[0, 1]$-en.</li>
                                <li><strong>$f$-nek van inflexiója $[-1, +1]$-en – Igaz:</strong> $f''(x) = e^{-x^2}(-2x)(3 - 2x^2)$ az $x = 0 \\in [-1, 1]$ pontban nullává válik és előjelet vált, így itt inflexiós pontja van.</li>
                            </ul>
                        </div>
                    </details>
                </div>
            `,
            solutionHtml: ""
        }
    ],

    kifejtos: [
        {
            id: "2025_01_07_kifejtos_a_2",
            category: "Integrálszámítás",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2. feladat – Határozott integrál kiszámítása helyettesítéssel *",
            points: "14 pont*",
            statementHtml: `
                <p>A $t = \\sqrt{x + 1}$ helyettesítéssel számolja ki az</p>
                $$\\int_{8}^{15} \\frac{\\sqrt{x + 1} - 2}{x - 3} \\, dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p><strong>1. A helyettesítés és a határok átszámítása:</strong></p>
                <p>Vezessük be a megadott $t = \\sqrt{x + 1}$ új változót a $[8, 15]$ intervallumon (ahol $t > 0$). Fejezzük ki $x$-et és a differenciált:</p>
                $$t^2 = x + 1 \\implies x = t^2 - 1 \\implies dx = 2t \\, dt$$
                <p>Számítsuk ki az új integrálási határokat:</p>
                <ul>
                    <li>Alsó határ ($x = 8$): $t_1 = \\sqrt{8 + 1} = \\sqrt{9} = 3$</li>
                    <li>Felső határ ($x = 15$): $t_2 = \\sqrt{15 + 1} = \\sqrt{16} = 4$</li>
                </ul>

                <p><strong>2. Az integrál átírása és egyszerűsítése:</strong></p>
                <p>Helyettesítsünk be az eredeti határozott integrálba:</p>
                $$I = \\int_{8}^{15} \\frac{\\sqrt{x + 1} - 2}{x - 3} \\, dx = \\int_{3}^{4} \\frac{t - 2}{(t^2 - 1) - 3} \\cdot 2t \\, dt = 2 \\int_{3}^{4} \\frac{t(t - 2)}{t^2 - 4} \\, dt$$
                <p>Alakítsuk szorzattá a nevezőt a $t^2 - 4 = (t - 2)(t + 2)$ azonossággal, és egyszerűsítsünk a $(t - 2)$ tényezővel (mivel $t \\in [3, 4]$, ezért $t - 2 \\ne 0$):</p>
                $$I = 2 \\int_{3}^{4} \\frac{t(t - 2)}{(t - 2)(t + 2)} \\, dt = 2 \\int_{3}^{4} \\frac{t}{t + 2} \\, dt$$

                <p><strong>3. Integrálás és a Newton–Leibniz-formula alkalmazása:</strong></p>
                <p>Bontsuk szét a törtet egészrész leválasztásával ($t = (t + 2) - 2$):</p>
                $$I = 2 \\int_{3}^{4} \\frac{(t + 2) - 2}{t + 2} \\, dt = 2 \\int_{3}^{4} \\left(1 - \\frac{2}{t + 2}\\right) dt = 2 \\Bigl[ t - 2\\ln|t + 2| \\Bigr]_{3}^{4}$$
                <p>Helyettesítsük be a felső és az alsó határt:</p>
                $$I = 2 \\Bigl( (4 - 2\\ln 6) - (3 - 2\\ln 5) \\Bigr) = 2 \\bigl( 1 - 2(\\ln 6 - \\ln 5) \\bigr) = 2 - 4\\ln\\frac{6}{5}$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$2 - 4\\ln\\frac{6}{5}$</strong> (vagy másképp írva: <strong>$2 - 4(\\ln 6 - \\ln 5)$</strong>).</p>
            `
        },
        {
            id: "2025_01_07_kifejtos_a_4",
            category: "Integrálszámítás",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "4. feladat – Integrálszámítás második alaptétele és integrálfüggvény deriválása *",
            points: "10 pont* (6 + 4)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki az integrálszámítás második alaptételét!</p>
                <p><strong>b)</strong> Számolja ki az $F(x) = \\int_{3}^{x} \\sqrt[4]{1 + t^{6}} \\, dt$ függvény deriváltját!</p>
            `,
            solutionHtml: `
                <p><strong>a) Az integrálszámítás második alaptétele (Newton–Leibniz-tétel / az integrálfüggvény deriválhatósága):</strong></p>
                <p>Legyen $f : [a, b] \\to \\mathbb{R}$ egy az $[a, b]$ zárt intervallumon Riemann-integrálható függvény ($f \\in R[a, b]$), és legyen $x_0 \\in [a, b]$ egy rögzített pont. Definiáljuk az $F : [a, b] \\to \\mathbb{R}$ integrálfüggvényt a következőképpen:</p>
                $$F(x) = \\int_{x_0}^{x} f(t) \\, dt \\qquad (x \\in [a, b])$$
                <p>Ekkor teljesülnek az alábbi állítások:</p>
                <ol>
                    <li>Az $F$ függvény <strong>folytonos</strong> a teljes $[a, b]$ intervallumon.</li>
                    <li>Ha az $f$ függvény <strong>folytonos</strong> egy $x \\in (a, b)$ belső pontban, akkor $F$ differenciálható ebben az $x$ pontban, és deriváltja megegyezik az integrandus ott felvett értékével:
                        $$F'(x) = f(x)$$
                    </li>
                </ol>

                <hr>

                <p><strong>b) Az $F(x)$ függvény deriváltjának meghatározása:</strong></p>
                <p>Vizsgáljuk az integrandust: $f(t) = \\sqrt[4]{1 + t^6}$.</p>
                <p>Mivel $1 + t^6 \\ge 1 > 0$ minden $t \\in \\mathbb{R}$ esetén, a negyedik gyökfüggvény és a polinomfüggvény összetételeként előálló $f(t) = \\sqrt[4]{1 + t^6}$ függvény <strong>minden $t \\in \\mathbb{R}$-re értelmezett és folytonos</strong>.</p>
                <p>Ezért az integrálszámítás második alaptétele alkalmazható bármely $x \\in \\mathbb{R}$ pontban (például bármely $[a, b] \\subset \\mathbb{R}$ intervallumon, amely tartalmazza a $3$-at és az $x$-et):</p>
                $$F'(x) = f(x) = \\sqrt[4]{1 + x^6} \\qquad (x \\in \\mathbb{R})$$
                <p><strong>Válasz:</strong> A függvény deriváltja minden $x \\in \\mathbb{R}$-re <strong>$F'(x) = \\sqrt[4]{1 + x^6}$</strong>.</p>
            `
        },
        {
            id: "2025_01_07_kifejtos_b_2",
            category: "Integrálszámítás",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2. feladat – Határozott integrál kiszámítása helyettesítéssel *",
            points: "14 pont*",
            statementHtml: `
                <p>A $t = \\sqrt{x + 2}$ helyettesítéssel számolja ki az</p>
                $$\\int_{7}^{14} \\frac{\\sqrt{x + 2} + 2}{x - 2} \\, dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p><strong>1. A helyettesítés és a határok átszámítása:</strong></p>
                <p>Vezessük be a megadott $t = \\sqrt{x + 2}$ új változót a $[7, 14]$ intervallumon (ahol $t > 0$). Fejezzük ki $x$-et és a differenciált:</p>
                $$t^2 = x + 2 \\implies x = t^2 - 2 \\implies dx = 2t \\, dt$$
                <p>Számítsuk ki az új integrálási határokat:</p>
                <ul>
                    <li>Alsó határ ($x = 7$): $t_1 = \\sqrt{7 + 2} = \\sqrt{9} = 3$</li>
                    <li>Felső határ ($x = 14$): $t_2 = \\sqrt{14 + 2} = \\sqrt{16} = 4$</li>
                </ul>

                <p><strong>2. Az integrál átírása és egyszerűsítése:</strong></p>
                <p>Helyettesítsünk be az eredeti határozott integrálba:</p>
                $$I = \\int_{7}^{14} \\frac{\\sqrt{x + 2} + 2}{x - 2} \\, dx = \\int_{3}^{4} \\frac{t + 2}{(t^2 - 2) - 2} \\cdot 2t \\, dt = 2 \\int_{3}^{4} \\frac{t(t + 2)}{t^2 - 4} \\, dt$$
                <p>Alakítsuk szorzattá a nevezőt a $t^2 - 4 = (t - 2)(t + 2)$ azonossággal, és egyszerűsítsünk a $(t + 2)$ tényezővel (mivel $t \\in [3, 4]$, ezért $t + 2 \\ne 0$):</p>
                $$I = 2 \\int_{3}^{4} \\frac{t(t + 2)}{(t - 2)(t + 2)} \\, dt = 2 \\int_{3}^{4} \\frac{t}{t - 2} \\, dt$$

                <p><strong>3. Integrálás és a Newton–Leibniz-formula alkalmazása:</strong></p>
                <p>Bontsuk szét a törtet egészrész leválasztásával ($t = (t - 2) + 2$):</p>
                $$I = 2 \\int_{3}^{4} \\frac{(t - 2) + 2}{t - 2} \\, dt = 2 \\int_{3}^{4} \\left(1 + \\frac{2}{t - 2}\\right) dt = 2 \\Bigl[ t + 2\\ln|t - 2| \\Bigr]_{3}^{4}$$
                <p>Helyettesítsük be a felső és az alsó határt:</p>
                $$I = 2 \\Bigl( (4 + 2\\ln 2) - (3 + 2\\ln 1) \\Bigr)$$
                <p>Mivel $\\ln 1 = 0$, az eredmény tovább egyszerűsödik:</p>
                $$I = 2 (1 + 2\\ln 2) = 2 + 4\\ln 2$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$2 + 4\\ln 2$</strong> (vagy <strong>$2 + \\ln 16$</strong>).</p>
            `
        },
        {
            id: "2025_01_07_kifejtos_b_4",
            category: "Integrálszámítás",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "4. feladat – Integrálszámítás második alaptétele és integrálfüggvény deriválása *",
            points: "10 pont* (6 + 4)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki az integrálszámítás második alaptételét!</p>
                <p><strong>b)</strong> Számolja ki az $F(x) = \\int_{2}^{x} \\sqrt[3]{1 + t^{7}} \\, dt$ függvény deriváltját!</p>
            `,
            solutionHtml: `
                <p><strong>a) Az integrálszámítás második alaptétele (Newton–Leibniz-tétel / az integrálfüggvény deriválhatósága):</strong></p>
                <p>Legyen $f : [a, b] \\to \\mathbb{R}$ egy az $[a, b]$ zárt intervallumon Riemann-integrálható függvény ($f \\in R[a, b]$), és legyen $x_0 \\in [a, b]$ egy rögzített pont. Definiáljuk az $F : [a, b] \\to \\mathbb{R}$ integrálfüggvényt a következőképpen:</p>
                $$F(x) = \\int_{x_0}^{x} f(t) \\, dt \\qquad (x \\in [a, b])$$
                <p>Ekkor teljesülnek az alábbi állítások:</p>
                <ol>
                    <li>Az $F$ függvény <strong>folytonos</strong> a teljes $[a, b]$ intervallumon.</li>
                    <li>Ha az $f$ függvény <strong>folytonos</strong> egy $x \\in (a, b)$ belső pontban, akkor $F$ differenciálható ebben az $x$ pontban, és deriváltja megegyezik az integrandus ott felvett értékével:
                        $$F'(x) = f(x)$$
                    </li>
                </ol>

                <hr>

                <p><strong>b) Az $F(x)$ függvény deriváltjának meghatározása:</strong></p>
                <p>Vizsgáljuk az integrandust: $f(t) = \\sqrt[3]{1 + t^7}$.</p>
                <p>A páratlan kitevőjű (köb)gyökfüggvény a teljes valós számegyenesen értelmezett és folytonos, az $1 + t^7$ polinom pedig szintén folytonos mindenhol. Így összetételük, az $f(t) = \\sqrt[3]{1 + t^7}$ függvény <strong>minden $t \\in \\mathbb{R}$-re értelmezett és folytonos</strong>.</p>
                <p>Ezért az integrálszámítás második alaptétele alkalmazható bármely $x \\in \\mathbb{R}$ pontban (bármely $[a, b] \\subset \\mathbb{R}$ intervallumon, amely tartalmazza a $2$-t és az $x$-et):</p>
                $$F'(x) = f(x) = \\sqrt[3]{1 + x^7} \\qquad (x \\in \\mathbb{R})$$
                <p><strong>Válasz:</strong> A függvény deriváltja minden $x \\in \\mathbb{R}$-re <strong>$F'(x) = \\sqrt[3]{1 + x^7}$</strong>.</p>
            `
        },
        {
            id: "2025_01_20_kifejtos_a_1",
            category: "Függvények határértéke és folytonossága",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "1. feladat – Függvények határértékének átviteli elve és határérték nemlétezése",
            points: "15 pont (5 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki a valós függvények határértékére tanult átviteli elvet! (Bizonyítani nem kell.)</p>
                <p><strong>b)</strong> Igazolja, hogy az $f(x) = \\sin\\left(\\frac{1}{x}\\right)$ függvénynek az $x_{0} = 0$-ban nem létezik a határértéke!</p>
            `,
            solutionHtml: `
                <p><strong>a) A függvények határértékére vonatkozó átviteli elv (Heine-féle definíció / ekvivalenciatétel):</strong></p>
                <p>Legyen $f : D_f \\to \\mathbb{R}$ valós-valós függvény, és legyen $x_0 \\in \\mathbb{R}$ az értelmezési tartományának egy torlódási pontja ($x_0 \\in D_f'$). Az $f$ függvénynek akkor és csak akkor létezik az $x_0$ pontban (véges) $A \\in \\mathbb{R}$ határértéke, azaz</p>
                $$\\lim_{x \\to x_0} f(x) = A,$$
                <p>ha <strong>minden</strong> olyan $(x_n)$ sorozatra, amelyre $x_n \\in D_f \\setminus \\{x_0\\}$ (minden $n \\in \\mathbb{N}$-re) és $\\lim_{n \\to \\infty} x_n = x_0$, teljesül, hogy a függvényértékekből képzett $\\bigl(f(x_n)\\bigr)$ sorozat konvergál $A$-hoz:</p>
                $$\\lim_{n \\to \\infty} f(x_n) = A.$$
                <p><em>(Megjegyzés: A tétel végtelen határértékre és végtelenbeli határértékre is értelemszerűen fennáll.)</em></p>

                <hr>

                <p><strong>b) A határérték nemlétezésének igazolása az átviteli elvvel:</strong></p>
                <p>Az $f(x) = \\sin\\left(\\frac{1}{x}\\right)$ függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\{0\\}$, amelynek az $x_0 = 0$ torlódási pontja.</p>
                <p>Az átviteli elv alapján a határérték nemlétezéséhez elegendő két olyan, $0$-hoz tartó $(x_n)$ és $(y_n)$ sorozatot megadni $D_f \\setminus \\{0\\}$-ban, amelyekre a függvényértékek sorozatai különböző határértékhez tartanak.</p>
                <ul>
                    <li><strong>Első sorozat:</strong> Legyen $\\frac{1}{x_n} = 2\\pi n + \\frac{\\pi}{2}$, azaz
                        $$x_n = \\frac{1}{2\\pi n + \\frac{\\pi}{2}} \\qquad (n \\in \\mathbb{N}^+).$$
                        Ekkor minden $n$-re $x_n \\ne 0$, $\\lim_{n \\to \\infty} x_n = 0$, és a függvényértékek sorozata:
                        $$f(x_n) = \\sin\\left(2\\pi n + \\frac{\\pi}{2}\\right) = \\sin\\left(\\frac{\\pi}{2}\\right) = 1 \\implies \\lim_{n \\to \\infty} f(x_n) = 1.$$
                    </li>
                    <li><strong>Második sorozat:</strong> Legyen $\\frac{1}{y_n} = 2\\pi n - \\frac{\\pi}{2}$, azaz
                        $$y_n = \\frac{1}{2\\pi n - \\frac{\\pi}{2}} \\qquad (n \\in \\mathbb{N}^+).$$
                        Ekkor szintén $y_n \\ne 0$, $\\lim_{n \\to \\infty} y_n = 0$, és a függvényértékek sorozata:
                        $$f(y_n) = \\sin\\left(2\\pi n - \\frac{\\pi}{2}\\right) = \\sin\\left(-\\frac{\\pi}{2}\\right) = -1 \\implies \\lim_{n \\to \\infty} f(y_n) = -1.$$
                    </li>
                </ul>
                <p>Mivel két $0$-hoz tartó sorozatra eltérő határértéket kaptunk ($\\lim_{n \\to \\infty} f(x_n) = 1 \\ne -1 = \\lim_{n \\to \\infty} f(y_n)$), az átviteli elv értelmében <strong>nem létezik a $\\lim_{x \\to 0} \\sin\\left(\\frac{1}{x}\\right)$ határérték</strong>.</p>
            `
        },
        {
            id: "2025_01_20_kifejtos_a_2",
            category: "Integrálszámítás",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2. feladat – Végtelen intervallumú forgástest térfogata *",
            points: "10 pont*",
            statementHtml: `
                <p>Az $f(x) = e^{x}$ függvény grafikonját megforgatjuk az $x$ tengely körül. Határozza meg az így kapott forgástestnek az $x \\in (-\\infty, 0]$ tartományba eső részének a térfogatát!</p>
            `,
            solutionHtml: `
                <p><strong>1. A forgástest vázlata és a térfogatképlet felírása:</strong></p>
                <div style="text-align: center; margin: 1rem 0;">
                    <svg viewBox="0 0 420 210" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <!-- Kitöltött forgástest tartomány -->
                        <path d="M 40 105 Q 230 103, 330 45 L 330 165 Q 230 107, 40 105 Z" fill="var(--bg-surface)" stroke="none"/>
                        <!-- Forgástest szimmetrikus alsó és felső kontúrja -->
                        <path d="M 40 103 Q 230 101, 330 45" fill="none" stroke="currentColor" stroke-width="2.2"/>
                        <path d="M 40 107 Q 230 109, 330 165" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,4"/>
                        <!-- Határoló ellipszis x=0-nál -->
                        <ellipse cx="330" cy="105" rx="14" ry="60" fill="none" stroke="currentColor" stroke-width="1.8"/>
                        <!-- Köztes keresztmetszeti ellipszis -->
                        <ellipse cx="230" cy="105" rx="6" ry="22" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/>
                        <!-- Koordinátatengelyek -->
                        <line x1="20" y1="105" x2="395" y2="105" stroke="currentColor" stroke-width="1.4"/>
                        <polygon points="395,105 386,101 386,109" fill="currentColor"/>
                        <line x1="330" y1="195" x2="330" y2="15" stroke="currentColor" stroke-width="1.4"/>
                        <polygon points="330,15 326,24 334,24" fill="currentColor"/>
                        <!-- Tengelyfeliratok és pontok -->
                        <text x="385" y="96" font-size="14" fill="currentColor" font-style="italic">x</text>
                        <text x="338" y="25" font-size="14" fill="currentColor" font-style="italic">y</text>
                        <text x="336" y="120" font-size="13" fill="currentColor">0</text>
                        <text x="316" y="42" font-size="13" fill="currentColor">1</text>
                        <text x="155" y="75" font-size="14" fill="currentColor" font-style="italic">f(x) = eˣ</text>
                    </svg>
                </div>
                <p>Ha egy nemnegatív, folytonos $f$ függvény grafikonját az $x$ tengely körül megforgatjuk, a forgástest térfogatát improprius integrállal számíthatjuk ki a $(-\\infty, 0]$ intervallumon:</p>
                $$V = \\pi \\int_{-\\infty}^{0} f^2(x) \\, dx = \\pi \\int_{-\\infty}^{0} \\left(e^x\\right)^2 dx = \\pi \\int_{-\\infty}^{0} e^{2x} \\, dx$$

                <p><strong>2. Az improprius integrál kiszámítása:</strong></p>
                <p>Az improprius integrál definíciója szerint vezessük be az $\\Omega < 0$ alsó határt, és vegyük az $\\Omega \\to -\\infty$ határértéket:</p>
                $$V = \\pi \\lim_{\\Omega \\to -\\infty} \\int_{\\Omega}^{0} e^{2x} \\, dx = \\pi \\lim_{\\Omega \\to -\\infty} \\left[ \\frac{e^{2x}}{2} \\right]_{\\Omega}^{0}$$
                <p>Helyettesítsük be az integrálási határokat:</p>
                $$V = \\pi \\lim_{\\Omega \\to -\\infty} \\left( \\frac{e^{0}}{2} - \\frac{e^{2\\Omega}}{2} \\right) = \\pi \\lim_{\\Omega \\to -\\infty} \\left( \\frac{1}{2} - \\frac{e^{2\\Omega}}{2} \\right)$$
                <p>Mivel $\\lim_{\\Omega \\to -\\infty} 2\\Omega = -\\infty$, ezért $\\lim_{\\Omega \\to -\\infty} e^{2\\Omega} = 0$, így a határérték véges:</p>
                $$V = \\pi \\left( \\frac{1}{2} - 0 \\right) = \\frac{\\pi}{2}$$
                <p><strong>Válasz:</strong> A forgástest vizsgált részének térfogata <strong>$V = \\frac{\\pi}{2}$</strong> térfogategység.</p>
            `
        },
        {
            id: "2025_01_20_kifejtos_a_3",
            category: "Integrálszámítás",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "3. feladat – Darboux-féle integrálközelítő összegek és határozott integrál parciális integrálással *",
            points: "14 pont* (5 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Definiálja egy $f$ függvénynek az $[a, b]$ intervallum egy $a = x_{0} < x_{1} < \\dots < x_{n} = b$ felosztásához tartozó $s$ alsó és $S$ felső integrálközelítő összegét!</p>
                <p><strong>b)</strong> Számolja ki a következő integrált!</p>
                $$\\int_{0}^{1} x \\operatorname{sh}(2x) \\, dx = ?$$
            `,
            solutionHtml: `
                <p><strong>a) Az alsó és felső integrálközelítő összegek (Darboux-összegek) definíciója:</strong></p>
                <p>Legyen $f : [a, b] \\to \\mathbb{R}$ egy az $[a, b]$ zárt intervallumon <strong>korlátos</strong> függvény, és legyen $\\mathcal{F} = \\{a = x_0 < x_1 < \\dots < x_n = b\\}$ az $[a, b]$ intervallum egy tetszőleges felosztása.</p>
                <p>Jelölje minden $k \\in \\{1, 2, \\dots, n\\}$ esetén a $k$-adik részintervallumon felvett értékek infimumát és szuprémumát:</p>
                $$m_k = \\inf \\bigl\\{ f(x) : x \\in [x_{k-1}, x_k] \\bigr\\}, \\qquad M_k = \\sup \\bigl\\{ f(x) : x \\in [x_{k-1}, x_k] \\bigr\\}$$
                <p>Ekkor az $f$ függvény $\\mathcal{F}$ felosztáshoz tartozó <strong>$s$ alsó integrálközelítő összege</strong>:</p>
                $$s = \\sum_{k=1}^{n} m_k (x_k - x_{k-1})$$
                <p>Az $f$ függvény $\\mathcal{F}$ felosztáshoz tartozó <strong>$S$ felső integrálközelítő összege</strong> pedig:</p>
                $$S = \\sum_{k=1}^{n} M_k (x_k - x_{k-1})$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása parciális integrálással:</strong></p>
                <p>Alkalmazzuk a határozott integrálra vonatkozó parciális integrálás formulát a következő választással:</p>
                <ul>
                    <li>$u(x) = x \\implies u'(x) = 1$</li>
                    <li>$v'(x) = \\operatorname{sh}(2x) \\implies v(x) = \\frac{1}{2}\\operatorname{ch}(2x)$</li>
                </ul>
                <p>Ekkor:</p>
                $$\\int_{0}^{1} x \\operatorname{sh}(2x) \\, dx = \\left[ \\frac{1}{2} x \\operatorname{ch}(2x) \\right]_{0}^{1} - \\int_{0}^{1} 1 \\cdot \\frac{1}{2}\\operatorname{ch}(2x) \\, dx$$
                <p>Értékeljük ki az első tagot a határokon (mivel $\\operatorname{ch}(0) = 1$), és számítsuk ki a megmaradt integrált:</p>
                $$= \\left( \\frac{1}{2} \\cdot 1 \\cdot \\operatorname{ch}(2) - 0 \\right) - \\frac{1}{2} \\left[ \\frac{1}{2}\\operatorname{sh}(2x) \\right]_{0}^{1}$$
                $$= \\frac{\\operatorname{ch}(2)}{2} - \\frac{1}{4} \\bigl( \\operatorname{sh}(2) - \\operatorname{sh}(0) \\bigr)$$
                <p>Mivel $\\operatorname{sh}(0) = 0$, az eredmény:</p>
                $$= \\frac{\\operatorname{ch}(2)}{2} - \\frac{\\operatorname{sh}(2)}{4}$$
                <p><em>(Megjegyzés: Exponenciális alakba átírva $\\frac{e^2 + e^{-2}}{4} - \\frac{e^2 - e^{-2}}{8} = \\frac{e^2 + 3e^{-2}}{8}$.)</em></p>
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\frac{\\operatorname{ch}(2)}{2} - \\frac{\\operatorname{sh}(2)}{4}$</strong> (vagy <strong>$\\frac{e^2 + 3e^{-2}}{8}$</strong>).</p>
            `
        },
        {
            id: "2025_01_20_kifejtos_a_4",
            category: "Integrálszámítás",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "4. feladat – Racionális törtfüggvények határozatlan integrálása *",
            points: "16 pont* (8 + 8)",
            statementHtml: `
                <p>Határozza meg a következő határozatlan integrálokat!</p>
                <p><strong>a)</strong> $\\displaystyle \\int \\frac{3x + 2}{x^{2} + 1} \\, dx = ?$</p>
                <p><strong>b)</strong> $\\displaystyle \\int \\frac{3x + 2}{x^{2} - 1} \\, dx = ?$</p>
            `,
            solutionHtml: `
                <p><strong>a) Az $\\int \\frac{3x + 2}{x^{2} + 1} \\, dx$ integrál kiszámítása:</strong></p>
                <p>Bontsuk szét a törtet a számláló tagjai szerint két integrál összegére, és emeljük ki a konstansokat úgy, hogy az első tag számlálójában a nevező deriváltja, azaz $(x^2 + 1)' = 2x$ jelenjen meg:</p>
                $$\\int \\frac{3x + 2}{x^{2} + 1} \\, dx = \\int \\frac{3x}{x^{2} + 1} \\, dx + \\int \\frac{2}{x^{2} + 1} \\, dx = \\frac{3}{2} \\int \\frac{2x}{x^{2} + 1} \\, dx + 2 \\int \\frac{1}{x^{2} + 1} \\, dx$$
                <p>Az első integrál az $\\int \\frac{f'(x)}{f(x)} \\, dx = \\ln|f(x)| + C$ típusú alapintegrál (itt $x^2 + 1 > 0$, így az abszolút érték elhagyható), a második pedig az árkusz tangens alapintegrálja:</p>
                $$= \\frac{3}{2}\\ln(x^2 + 1) + 2\\operatorname{arctg}(x) + C$$
                <p><strong>Válasz:</strong> $\\int \\frac{3x + 2}{x^{2} + 1} \\, dx =$ <strong>$\\frac{3}{2}\\ln(x^2 + 1) + 2\\operatorname{arctg}(x) + C$</strong> ($C \\in \\mathbb{R}$).</p>

                <hr>

                <p><strong>b) Az $\\int \\frac{3x + 2}{x^{2} - 1} \\, dx$ integrál kiszámítása parciális törtekre bontással:</strong></p>
                <p>Alakítsuk szorzattá a nevezőt: $x^2 - 1 = (x + 1)(x - 1)$. Mivel a nevezőnek két különböző valós elsőfokú tényezője van, keressük a törtet az alábbi parciális törtek összegeként:</p>
                $$\\frac{3x + 2}{x^2 - 1} = \\frac{A}{x + 1} + \\frac{B}{x - 1}$$
                <p>Szorozzuk meg az egyenlet mindkét oldalát $(x^2 - 1) = (x + 1)(x - 1)$-gyel:</p>
                $$3x + 2 = A(x - 1) + B(x + 1)$$
                <p>Határozzuk meg az $A$ és $B$ konstansokat a gyökhelyek behelyettesítésével:</p>
                <ul>
                    <li>$x = 1$ esetén: $3(1) + 2 = A(0) + B(2) \\implies 5 = 2B \\implies B = \\frac{5}{2}$</li>
                    <li>$x = -1$ esetén: $3(-1) + 2 = A(-2) + B(0) \\implies -1 = -2A \\implies A = \\frac{1}{2}$</li>
                </ul>
                <p>Helyettesítsük vissza a kapott együtthatókat az integrálba, és integráljunk tagonként:</p>
                $$\\int \\frac{3x + 2}{x^{2} - 1} \\, dx = \\int \\left( \\frac{1/2}{x + 1} + \\frac{5/2}{x - 1} \\right) dx = \\frac{1}{2} \\int \\frac{1}{x + 1} \\, dx + \\frac{5}{2} \\int \\frac{1}{x - 1} \\, dx$$
                $$= \\frac{1}{2}\\ln|x + 1| + \\frac{5}{2}\\ln|x - 1| + C$$
                <p><strong>Válasz:</strong> $\\int \\frac{3x + 2}{x^{2} - 1} \\, dx =$ <strong>$\\frac{1}{2}\\ln|x + 1| + \\frac{5}{2}\\ln|x - 1| + C$</strong> ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2025_01_20_kifejtos_b_1",
            category: "Függvények határértéke és folytonossága",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "1. feladat – Függvények határértékének átviteli elve és határérték nemlétezése",
            points: "15 pont (5 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki a valós függvények határértékére tanult átviteli elvet! (Bizonyítani nem kell.)</p>
                <p><strong>b)</strong> Igazolja, hogy az $f(x) = \\cos\\left(\\frac{1}{x}\\right)$ függvénynek az $x_{0} = 0$-ban nem létezik a határértéke!</p>
            `,
            solutionHtml: `
                <p><strong>a) A függvények határértékére vonatkozó átviteli elv (Heine-féle definíció / ekvivalenciatétel):</strong></p>
                <p>Legyen $f : D_f \\to \\mathbb{R}$ valós-valós függvény, és legyen $x_0 \\in \\mathbb{R}$ az értelmezési tartományának egy torlódási pontja ($x_0 \\in D_f'$). Az $f$ függvénynek akkor és csak akkor létezik az $x_0$ pontban (véges) $A \\in \\mathbb{R}$ határértéke, azaz</p>
                $$\\lim_{x \\to x_0} f(x) = A,$$
                <p>ha <strong>minden</strong> olyan $(x_n)$ sorozatra, amelyre $x_n \\in D_f \\setminus \\{x_0\\}$ (minden $n \\in \\mathbb{N}$-re) és $\\lim_{n \\to \\infty} x_n = x_0$, teljesül, hogy a függvényértékekből képzett $\\bigl(f(x_n)\\bigr)$ sorozat konvergál $A$-hoz:</p>
                $$\\lim_{n \\to \\infty} f(x_n) = A.$$
                <p><em>(Megjegyzés: A tétel végtelen határértékre és végtelenbeli határértékre is értelemszerűen fennáll.)</em></p>

                <hr>

                <p><strong>b) A határérték nemlétezésének igazolása az átviteli elvvel:</strong></p>
                <p>Az $f(x) = \\cos\\left(\\frac{1}{x}\\right)$ függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\{0\\}$, amelynek az $x_0 = 0$ torlódási pontja.</p>
                <p>Az átviteli elv alapján a határérték nemlétezéséhez elegendő két olyan, $0$-hoz tartó $(x_n)$ és $(y_n)$ sorozatot megadni $D_f \\setminus \\{0\\}$-ban, amelyekre a függvényértékek sorozatai különböző határértékhez tartanak.</p>
                <ul>
                    <li><strong>Első sorozat:</strong> Legyen $\\frac{1}{x_n} = 2\\pi n$, azaz
                        $$x_n = \\frac{1}{2\\pi n} \\qquad (n \\in \\mathbb{N}^+).$$
                        Ekkor minden $n$-re $x_n \\ne 0$, $\\lim_{n \\to \\infty} x_n = 0$, és a függvényértékek sorozata:
                        $$f(x_n) = \\cos(2\\pi n) = 1 \\implies \\lim_{n \\to \\infty} f(x_n) = 1.$$
                    </li>
                    <li><strong>Második sorozat:</strong> Legyen $\\frac{1}{y_n} = 2\\pi n + \\pi$, azaz
                        $$y_n = \\frac{1}{2\\pi n + \\pi} \\qquad (n \\in \\mathbb{N}^+).$$
                        Ekkor szintén $y_n \\ne 0$, $\\lim_{n \\to \\infty} y_n = 0$, és a függvényértékek sorozata:
                        $$f(y_n) = \\cos(2\\pi n + \\pi) = \\cos(\\pi) = -1 \\implies \\lim_{n \\to \\infty} f(y_n) = -1.$$
                    </li>
                </ul>
                <p>Mivel két $0$-hoz tartó sorozatra eltérő határértéket kaptunk ($\\lim_{n \\to \\infty} f(x_n) = 1 \\ne -1 = \\lim_{n \\to \\infty} f(y_n)$), az átviteli elv értelmében <strong>nem létezik a $\\lim_{x \\to 0} \\cos\\left(\\frac{1}{x}\\right)$ határérték</strong>.</p>
            `
        },
        {
            id: "2025_01_20_kifejtos_b_2",
            category: "Integrálszámítás",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2. feladat – Végtelen intervallumú forgástest térfogata *",
            points: "10 pont*",
            statementHtml: `
                <p>Az $f(x) = e^{-x}$ függvény grafikonját megforgatjuk az $x$ tengely körül. Határozza meg az így kapott forgástestnek az $x \\in [0, +\\infty)$ tartományba eső részének a térfogatát!</p>
            `,
            solutionHtml: `
                <p><strong>1. A forgástest vázlata és a térfogatképlet felírása:</strong></p>
                <div style="text-align: center; margin: 1rem 0;">
                    <svg viewBox="0 0 420 210" style="max-width: 100%; height: auto; color: var(--text-main);">
                        <!-- Kitöltött forgástest tartomány -->
                        <path d="M 80 45 Q 180 103, 370 105 Q 180 107, 80 165 Z" fill="var(--bg-surface)" stroke="none"/>
                        <!-- Forgástest szimmetrikus felső és alsó kontúrja -->
                        <path d="M 80 45 Q 180 101, 370 103" fill="none" stroke="currentColor" stroke-width="2.2"/>
                        <path d="M 80 165 Q 180 109, 370 107" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,4"/>
                        <!-- Határoló ellipszis x=0-nál -->
                        <ellipse cx="80" cy="105" rx="14" ry="60" fill="none" stroke="currentColor" stroke-width="1.8"/>
                        <!-- Köztes keresztmetszeti ellipszis -->
                        <ellipse cx="180" cy="105" rx="6" ry="22" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/>
                        <!-- Koordinátatengelyek -->
                        <line x1="25" y1="105" x2="395" y2="105" stroke="currentColor" stroke-width="1.4"/>
                        <polygon points="395,105 386,101 386,109" fill="currentColor"/>
                        <line x1="80" y1="195" x2="80" y2="15" stroke="currentColor" stroke-width="1.4"/>
                        <polygon points="80,15 76,24 84,24" fill="currentColor"/>
                        <!-- Tengelyfeliratok és pontok -->
                        <text x="385" y="96" font-size="14" fill="currentColor" font-style="italic">x</text>
                        <text x="88" y="25" font-size="14" fill="currentColor" font-style="italic">y</text>
                        <text x="66" y="120" font-size="13" fill="currentColor">0</text>
                        <text x="87" y="42" font-size="13" fill="currentColor">1</text>
                        <text x="205" y="75" font-size="14" fill="currentColor" font-style="italic">f(x) = e⁻ˣ</text>
                    </svg>
                </div>
                <p>Ha egy nemnegatív, folytonos $f$ függvény grafikonját az $x$ tengely körül megforgatjuk, a forgástest térfogatát improprius integrállal számíthatjuk ki a $[0, +\\infty)$ intervallumon:</p>
                $$V = \\pi \\int_{0}^{+\\infty} f^2(x) \\, dx = \\pi \\int_{0}^{+\\infty} \\left(e^{-x}\\right)^2 dx = \\pi \\int_{0}^{+\\infty} e^{-2x} \\, dx$$

                <p><strong>2. Az improprius integrál kiszámítása:</strong></p>
                <p>Az improprius integrál definíciója szerint vezessük be az $\\Omega > 0$ felső határt, és vegyük az $\\Omega \\to +\\infty$ határértéket:</p>
                $$V = \\pi \\lim_{\\Omega \\to +\\infty} \\int_{0}^{\\Omega} e^{-2x} \\, dx = \\pi \\lim_{\\Omega \\to +\\infty} \\left[ \\frac{e^{-2x}}{-2} \\right]_{0}^{\\Omega}$$
                <p>Helyettesítsük be az integrálási határokat:</p>
                $$V = \\pi \\lim_{\\Omega \\to +\\infty} \\left( -\\frac{e^{-2\\Omega}}{2} - \\left(-\\frac{e^{0}}{2}\\right) \\right) = \\pi \\lim_{\\Omega \\to +\\infty} \\left( -\\frac{e^{-2\\Omega}}{2} + \\frac{1}{2} \\right)$$
                <p>Mivel $\\lim_{\\Omega \\to +\\infty} (-2\\Omega) = -\\infty$, ezért $\\lim_{\\Omega \\to +\\infty} e^{-2\\Omega} = 0$, így a határérték véges:</p>
                $$V = \\pi \\left( 0 + \\frac{1}{2} \\right) = \\frac{\\pi}{2}$$
                <p><strong>Válasz:</strong> A forgástest vizsgált részének térfogata <strong>$V = \\frac{\\pi}{2}$</strong> térfogategység.</p>
            `
        },
        {
            id: "2025_01_20_kifejtos_b_3",
            category: "Integrálszámítás",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "3. feladat – Darboux-féle integrálközelítő összegek és határozott integrál parciális integrálással *",
            points: "14 pont* (5 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Definiálja egy $f$ függvénynek az $[a, b]$ intervallum egy $a = x_{0} < x_{1} < \\dots < x_{n} = b$ felosztásához tartozó $s$ alsó és $S$ felső integrálközelítő összegét!</p>
                <p><strong>b)</strong> Számolja ki a következő integrált!</p>
                $$\\int_{0}^{1} x \\operatorname{ch}(2x) \\, dx = ?$$
            `,
            solutionHtml: `
                <p><strong>a) Az alsó és felső integrálközelítő összegek (Darboux-összegek) definíciója:</strong></p>
                <p>Legyen $f : [a, b] \\to \\mathbb{R}$ egy az $[a, b]$ zárt intervallumon <strong>korlátos</strong> függvény, és legyen $\\mathcal{F} = \\{a = x_0 < x_1 < \\dots < x_n = b\\}$ az $[a, b]$ intervallum egy tetszőleges felosztása.</p>
                <p>Jelölje minden $k \\in \\{1, 2, \\dots, n\\}$ esetén a $k$-adik részintervallumon felvett értékek infimumát és szuprémumát:</p>
                $$m_k = \\inf \\bigl\\{ f(x) : x \\in [x_{k-1}, x_k] \\bigr\\}, \\qquad M_k = \\sup \\bigl\\{ f(x) : x \\in [x_{k-1}, x_k] \\bigr\\}$$
                <p>Ekkor az $f$ függvény $\\mathcal{F}$ felosztáshoz tartozó <strong>$s$ alsó integrálközelítő összege</strong>:</p>
                $$s = \\sum_{k=1}^{n} m_k (x_k - x_{k-1})$$
                <p>Az $f$ függvény $\\mathcal{F}$ felosztáshoz tartozó <strong>$S$ felső integrálközelítő összege</strong> pedig:</p>
                $$S = \\sum_{k=1}^{n} M_k (x_k - x_{k-1})$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása parciális integrálással:</strong></p>
                <p>Alkalmazzuk a határozott integrálra vonatkozó parciális integrálás formulát a következő választással:</p>
                <ul>
                    <li>$u(x) = x \\implies u'(x) = 1$</li>
                    <li>$v'(x) = \\operatorname{ch}(2x) \\implies v(x) = \\frac{1}{2}\\operatorname{sh}(2x)$</li>
                </ul>
                <p>Ekkor:</p>
                $$\\int_{0}^{1} x \\operatorname{ch}(2x) \\, dx = \\left[ \\frac{1}{2} x \\operatorname{sh}(2x) \\right]_{0}^{1} - \\int_{0}^{1} 1 \\cdot \\frac{1}{2}\\operatorname{sh}(2x) \\, dx$$
                <p>Értékeljük ki az első tagot a határokon (mivel $\\operatorname{sh}(0) = 0$), és számítsuk ki a megmaradt integrált:</p>
                $$= \\left( \\frac{1}{2} \\cdot 1 \\cdot \\operatorname{sh}(2) - 0 \\right) - \\frac{1}{2} \\left[ \\frac{1}{2}\\operatorname{ch}(2x) \\right]_{0}^{1}$$
                $$= \\frac{\\operatorname{sh}(2)}{2} - \\frac{1}{4} \\bigl( \\operatorname{ch}(2) - \\operatorname{ch}(0) \\bigr)$$
                <p>Mivel $\\operatorname{ch}(0) = 1$, az eredmény:</p>
                $$= \\frac{\\operatorname{sh}(2)}{2} - \\frac{\\operatorname{ch}(2) - 1}{4} = \\frac{\\operatorname{sh}(2)}{2} - \\frac{\\operatorname{ch}(2)}{4} + \\frac{1}{4}$$
                <p><em>(Megjegyzés: Exponenciális alakba átírva $\\frac{e^2 - e^{-2}}{4} - \\frac{e^2 + e^{-2}}{8} + \\frac{1}{4} = \\frac{e^2 - 3e^{-2} + 2}{8}$.)</em></p>
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\frac{\\operatorname{sh}(2)}{2} - \\frac{\\operatorname{ch}(2)}{4} + \\frac{1}{4}$</strong> (vagy <strong>$\\frac{e^2 - 3e^{-2} + 2}{8}$</strong>).</p>
            `
        },
        {
            id: "2025_01_20_kifejtos_b_4",
            category: "Integrálszámítás",
            year: "2025.01.20.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "4. feladat – Racionális törtfüggvények határozatlan integrálása",
            points: "16 pont (8 + 8)",
            statementHtml: `
                <p>Határozza meg a következő határozatlan integrálokat!</p>
                <p><strong>a)</strong> $\\displaystyle \\int \\frac{2x + 3}{1 + x^{2}} \\, dx = ?$</p>
                <p><strong>b)</strong> $\\displaystyle \\int \\frac{2x + 3}{1 - x^{2}} \\, dx = ?$</p>
            `,
            solutionHtml: `
                <p><strong>a) Az $\\int \\frac{2x + 3}{1 + x^{2}} \\, dx$ integrál kiszámítása:</strong></p>
                <p>Bontsuk szét a törtet a számláló tagjai szerint két integrál összegére:</p>
                $$\\int \\frac{2x + 3}{1 + x^{2}} \\, dx = \\int \\frac{2x}{1 + x^{2}} \\, dx + 3 \\int \\frac{1}{1 + x^{2}} \\, dx$$
                <p>Az első integrálban a számláló pontosan a nevező deriváltja, $(1 + x^2)' = 2x$, így ez az $\\int \\frac{f'(x)}{f(x)} \\, dx = \\ln|f(x)| + C$ típusú alapintegrál (itt $1 + x^2 > 0$, így az abszolút érték elhagyható), a második pedig az árkusz tangens alapintegrálja:</p>
                $$= \\ln(x^2 + 1) + 3\\operatorname{arctg}(x) + C$$
                <p><strong>Válasz:</strong> $\\int \\frac{2x + 3}{1 + x^{2}} \\, dx =$ <strong>$\\ln(x^2 + 1) + 3\\operatorname{arctg}(x) + C$</strong> ($C \\in \\mathbb{R}$).</p>

                <hr>

                <p><strong>b) Az $\\int \\frac{2x + 3}{1 - x^{2}} \\, dx$ integrál kiszámítása parciális törtekre bontással:</strong></p>
                <p>Alakítsuk szorzattá a nevezőt: $1 - x^2 = (1 + x)(1 - x) = -(x + 1)(x - 1)$. Keressük a törtet az alábbi parciális törtek összegeként:</p>
                $$\\frac{2x + 3}{1 - x^2} = \\frac{A}{x + 1} + \\frac{B}{x - 1}$$
                <p>Szorozzuk meg az egyenlet mindkét oldalát $(x^2 - 1) = -(1 - x^2)$-tel:</p>
                $$-(2x + 3) = A(x - 1) + B(x + 1)$$
                <p>Határozzuk meg az $A$ és $B$ konstansokat a gyökhelyek behelyettesítésével:</p>
                <ul>
                    <li>$x = 1$ esetén: $-(2(1) + 3) = A(0) + B(2) \\implies -5 = 2B \\implies B = -\\frac{5}{2}$</li>
                    <li>$x = -1$ esetén: $-(2(-1) + 3) = A(-2) + B(0) \\implies -1 = -2A \\implies A = \\frac{1}{2}$</li>
                </ul>
                <p>Helyettesítsük vissza a kapott együtthatókat az integrálba, és integráljunk tagonként:</p>
                $$\\int \\frac{2x + 3}{1 - x^{2}} \\, dx = \\int \\left( \\frac{1/2}{x + 1} - \\frac{5/2}{x - 1} \\right) dx = \\frac{1}{2} \\int \\frac{1}{x + 1} \\, dx - \\frac{5}{2} \\int \\frac{1}{x - 1} \\, dx$$
                $$= \\frac{1}{2}\\ln|x + 1| - \\frac{5}{2}\\ln|x - 1| + C$$
                <p><strong>Válasz:</strong> $\\int \\frac{2x + 3}{1 - x^{2}} \\, dx =$ <strong>$\\frac{1}{2}\\ln|x + 1| - \\frac{5}{2}\\ln|x - 1| + C$</strong> ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2025_01_07_kifejtos_a_1",
            category: "Sorozatok",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "1. feladat – Monoton és korlátos sorozatok, rekurzív sorozat határértéke",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Milyen kapcsolat van egy sorozat monotonitása, korlátossága és konvergenciája között? (Mondja ki a tanult tételt!)</p>
                <p><strong>b)</strong> Igazolja, hogy az $a_{0} = 5$, $a_{n+1} = 7 - \\frac{12}{a_{n}}$ rekurzióval adott sorozat minden elemére teljesül, hogy $a_{n} \\ge 4$, és adja meg a sorozat határértékét, ha létezik!</p>
            `,
            solutionHtml: `
                <p><strong>a) A monoton és korlátos sorozatok konvergenciájáról szóló tétel (Bolyai–Weierstrass-tétel következménye):</strong></p>
                <p>Ha egy $(a_n)$ valós számsorozat <strong>monoton és korlátos</strong>, akkor <strong>konvergens</strong> (létezik véges határértéke). Részletesebben:</p>
                <ul>
                    <li>Ha $(a_n)$ monoton növekvő és felülről korlátos, akkor konvergens (határértéke az értékkészletének legkisebb felső korlátja, azaz a szuprémuma).</li>
                    <li>Ha $(a_n)$ monoton csökkenő és alulról korlátos, akkor konvergens (határértéke az értékkészletének legnagyobb alsó korlátja, azaz az infimuma).</li>
                </ul>
                <p><em>Megjegyzés:</em> Fordítva csak részben igaz az állítás: minden konvergens sorozat korlátos, de nem feltétlenül monoton (pl. $a_n = \\frac{(-1)^n}{n}$).</p>

                <hr>

                <p><strong>b) Az alsó korlátosság bizonyítása teljes indukcióval:</strong></p>
                <p>Igazoljuk teljes indukcióval, hogy minden $n \\in \\mathbb{N}$ esetén $a_n \\ge 4$:</p>
                <ul>
                    <li><strong>Alapeset ($n = 0$):</strong> $a_0 = 5 \\ge 4$, ami igaz.</li>
                    <li><strong>Indukciós feltevés:</strong> Tegyük fel, hogy egy rögzített $n \\in \\mathbb{N}$ esetén teljesül $a_n \\ge 4$.</li>
                    <li><strong>Indukciós lépés ($n \\to n+1$):</strong> Mivel $a_n \\ge 4 > 0$, a reciprok képzése megfordítja a relációs jelet:
                        $$0 < \\frac{1}{a_n} \\le \\frac{1}{4}$$
                        Szorozzuk meg az egyenlőtlenséget $-12$-vel (ismét megfordul a reláció):
                        $$-\\frac{12}{a_n} \\ge -\\frac{12}{4} = -3$$
                        Adjunk hozzá $7$-et mindkét oldalhoz:
                        $$a_{n+1} = 7 - \\frac{12}{a_n} \\ge 7 - 3 = 4$$
                    </li>
                </ul>
                <p>A teljes indukció elve alapján minden $n \\in \\mathbb{N}$-re teljesül, hogy <strong>$a_n \\ge 4$</strong> (tehát a sorozat alulról korlátos).</p>

                <p><strong>Monotonitás vizsgálata:</strong></p>
                <p>Vizsgáljuk meg a sorozat első két elemét: $a_0 = 5$ és $a_1 = 7 - \\frac{12}{5} = \\frac{23}{5} = 4{,}6 < 5 = a_0$. Sejtésünk, hogy a sorozat monoton csökkenő, azaz $a_{n+1} \\le a_n$ minden $n$-re. Ezt szintén teljes indukcióval igazoljuk:</p>
                <ul>
                    <li><strong>Alapeset ($n = 0$):</strong> $a_1 = \\frac{23}{5} \\le 5 = a_0$, teljesül.</li>
                    <li><strong>Indukciós feltevés:</strong> Tegyük fel, hogy valamely $n$-re $a_{n+1} \\le a_n$.</li>
                    <li><strong>Indukciós lépés:</strong> Mivel minden tag pozitív ($a_n, a_{n+1} \\ge 4 > 0$), a reciprokra áttérve:
                        $$\\frac{1}{a_{n+1}} \\ge \\frac{1}{a_n} \\implies -\\frac{12}{a_{n+1}} \\le -\\frac{12}{a_n} \\implies a_{n+2} = 7 - \\frac{12}{a_{n+1}} \\le 7 - \\frac{12}{a_n} = a_{n+1}$$
                    </li>
                </ul>
                <p>Tehát $(a_n)$ monoton csökkenő és alulról korlátos, így az <strong>a)</strong> pontban kimondott tétel alapján <strong>konvergens</strong>, létezik véges $A = \\lim_{n \\to \\infty} a_n$ határértéke.</p>

                <p><strong>Határérték meghatározása:</strong></p>
                <p>Térjünk át határértékre az $a_{n+1} = 7 - \\frac{12}{a_n}$ rekurzív egyenletben (kihasználva, hogy $\\lim_{n \\to \\infty} a_{n+1} = \\lim_{n \\to \\infty} a_n = A$ és $A \\ge 4 \\ne 0$):</p>
                $$A = 7 - \\frac{12}{A} \\implies A^2 = 7A - 12 \\implies A^2 - 7A + 12 = 0 \\implies (A - 3)(A - 4) = 0$$
                <p>A másodfokú egyenlet két gyöke $A_1 = 3$ és $A_2 = 4$. Mivel korábban igazoltuk, hogy minden $n$-re $a_n \\ge 4$, a határértékre is teljesülnie kell az $A \\ge 4$ egyenlőtlenségnek, így $A_1 = 3$ kiesik.</p>
                <p><strong>Válasz:</strong> A sorozat konvergens, és a határértéke <strong>$\\lim_{n \\to \\infty} a_n = 4$</strong>.</p>
            `
        },
        {
            id: "2025_01_07_kifejtos_a_3",
            category: "Integrálszámítás",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "3. feladat – Parciális integrálás tétele és ismételt alkalmazása *",
            points: "16 pont* (6 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja a parciális integrálás módszerét!</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = \\sin(2x)\\operatorname{ch}(3x)$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p><strong>a) A parciális integrálás tétele és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Legyenek az $u, v : I \\to \\mathbb{R}$ függvények egy $I$ nyílt intervallumon folytonosan differenciálhatóak ($u, v \\in C^1(I)$). Ekkor az $I$ intervallumon fennáll a következő összefüggés:</p>
                $$\\int u(x)v'(x) \\, dx = u(x)v(x) - \\int u'(x)v(x) \\, dx$$
                <p><strong>Bizonyítás:</strong> Mivel $u$ és $v$ differenciálhatóak az $I$ intervallumon, szorzatuk is differenciálható, és a szorzatfüggvény deriválási szabálya szerint minden $x \\in I$-re:</p>
                $$\\bigl(u(x)v(x)\\bigr)' = u'(x)v(x) + u(x)v'(x)$$
                <p>Rendezzük át az egyenletet az $u(x)v'(x)$ tagra:</p>
                $$u(x)v'(x) = \\bigl(u(x)v(x)\\bigr)' - u'(x)v(x)$$
                <p>Mivel $u, v \\in C^1(I)$, a jobb és bal oldalon álló függvények folytonosak az $I$ intervallumon, így létezik primitív függvényük. Vegyük mindkét oldal határozatlan integrálját (primitív függvényét):</p>
                $$\\int u(x)v'(x) \\, dx = \\int \\bigl(u(x)v(x)\\bigr)' \\, dx - \\int u'(x)v(x) \\, dx = u(x)v(x) - \\int u'(x)v(x) \\, dx$$
                <p>(Az integrálási állandók összevonhatók a jobb oldali határozatlan integrálba.)</p>

                <hr>

                <p><strong>b) A határozatlan integrál kiszámítása kétszeri parciális integrálással:</strong></p>
                <p>Jelöljük a keresett integrált $I$-vel: $I = \\int \\sin(2x)\\operatorname{ch}(3x) \\, dx$.</p>
                <p><strong>1. parciális integrálás:</strong> Válasszuk a következő tényezőket:</p>
                <ul>
                    <li>$u(x) = \\sin(2x) \\implies u'(x) = 2\\cos(2x)$</li>
                    <li>$v'(x) = \\operatorname{ch}(3x) \\implies v(x) = \\frac{1}{3}\\operatorname{sh}(3x)$</li>
                </ul>
                <p>Ekkor a képlet alapján:</p>
                $$I = \\frac{1}{3}\\sin(2x)\\operatorname{sh}(3x) - \\int 2\\cos(2x) \\cdot \\frac{1}{3}\\operatorname{sh}(3x) \\, dx = \\frac{1}{3}\\sin(2x)\\operatorname{sh}(3x) - \\frac{2}{3} \\int \\cos(2x)\\operatorname{sh}(3x) \\, dx$$

                <p><strong>2. parciális integrálás:</strong> Alkalmazzuk a módszert a kapott $\\int \\cos(2x)\\operatorname{sh}(3x) \\, dx$ integrálra is, ugyanazzal a szerkezeti választással:</p>
                <ul>
                    <li>$u_2(x) = \\cos(2x) \\implies u_2'(x) = -2\\sin(2x)$</li>
                    <li>$v_2'(x) = \\operatorname{sh}(3x) \\implies v_2(x) = \\frac{1}{3}\\operatorname{ch}(3x)$</li>
                </ul>
                <p>Helyettesítsük vissza az eredményt az $I$-re felírt egyenletbe:</p>
                $$I = \\frac{1}{3}\\sin(2x)\\operatorname{sh}(3x) - \\frac{2}{3} \\left[ \\frac{1}{3}\\cos(2x)\\operatorname{ch}(3x) - \\int \\bigl(-2\\sin(2x)\\bigr) \\cdot \\frac{1}{3}\\operatorname{ch}(3x) \\, dx \\right]$$
                $$I = \\frac{1}{3}\\sin(2x)\\operatorname{sh}(3x) - \\frac{2}{9}\\cos(2x)\\operatorname{ch}(3x) - \\frac{4}{9} \\underbrace{\\int \\sin(2x)\\operatorname{ch}(3x) \\, dx}_{I}$$

                <p><strong>3. Egyenlet megoldása $I$-re:</strong></p>
                <p>A jobb oldalon visszakaptuk az eredeti $I$ integrált (egy $+ C_1$ integrálási állandó erejéig). Rendezzük egy oldalra az $I$-t tartalmazó tagokat:</p>
                $$I + \\frac{4}{9}I = \\frac{1}{3}\\sin(2x)\\operatorname{sh}(3x) - \\frac{2}{9}\\cos(2x)\\operatorname{ch}(3x) + C_1$$
                $$\\frac{13}{9}I = \\frac{1}{3}\\sin(2x)\\operatorname{sh}(3x) - \\frac{2}{9}\\cos(2x)\\operatorname{ch}(3x) + C_1$$
                <p>Szorozzuk meg mindkét oldalt $\\frac{9}{13}$-dal (és jelöljük $C = \\frac{9}{13}C_1$-gyel az általános integrálási állandót):</p>
                $$I = \\frac{3}{13}\\sin(2x)\\operatorname{sh}(3x) - \\frac{2}{13}\\cos(2x)\\operatorname{ch}(3x) + C$$
                <p><strong>Válasz:</strong> $\\int \\sin(2x)\\operatorname{ch}(3x) \\, dx =$ <strong>$\\frac{3}{13}\\sin(2x)\\operatorname{sh}(3x) - \\frac{2}{13}\\cos(2x)\\operatorname{ch}(3x) + C$</strong> ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2025_01_07_kifejtos_b_1",
            category: "Sorozatok",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "1. feladat – Monoton és korlátos sorozatok, rekurzív sorozat határértéke",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Milyen kapcsolat van egy sorozat monotonitása, korlátossága és konvergenciája között? (Mondja ki a tanult tételt!)</p>
                <p><strong>b)</strong> Igazolja, hogy az $a_{0} = 3$, $a_{n+1} = 7 - \\frac{10}{a_{n}}$ rekurzióval adott sorozat minden elemére teljesül, hogy $2 \\le a_{n} \\le 5$, és adja meg a sorozat határértékét, ha létezik!</p>
            `,
            solutionHtml: `
                <p><strong>a) A monoton és korlátos sorozatok konvergenciájáról szóló tétel (Bolyai–Weierstrass-tétel következménye):</strong></p>
                <p>Ha egy $(a_n)$ valós számsorozat <strong>monoton és korlátos</strong>, akkor <strong>konvergens</strong> (létezik véges határértéke). Részletesebben:</p>
                <ul>
                    <li>Ha $(a_n)$ monoton növekvő és felülről korlátos, akkor konvergens (határértéke az értékkészletének legkisebb felső korlátja, azaz a szuprémuma).</li>
                    <li>Ha $(a_n)$ monoton csökkenő és alulról korlátos, akkor konvergens (határértéke az értékkészletének legnagyobb alsó korlátja, azaz az infimuma).</li>
                </ul>
                <p><em>Megjegyzés:</em> Fordítva csak részben igaz az állítás: minden konvergens sorozat korlátos, de nem feltétlenül monoton (pl. $a_n = \\frac{(-1)^n}{n}$).</p>

                <hr>

                <p><strong>b) A korlátosság bizonyítása teljes indukcióval:</strong></p>
                <p>Igazoljuk teljes indukcióval, hogy minden $n \\in \\mathbb{N}$ esetén $2 \\le a_n \\le 5$:</p>
                <ul>
                    <li><strong>Alapeset ($n = 0$):</strong> $2 \\le a_0 = 3 \\le 5$, ami nyilvánvalóan igaz.</li>
                    <li><strong>Indukciós feltevés:</strong> Tegyük fel, hogy egy rögzített $n \\in \\mathbb{N}$ esetén teljesül $2 \\le a_n \\le 5$.</li>
                    <li><strong>Indukciós lépés ($n \\to n+1$):</strong> Mivel $a_n \\ge 2 > 0$, a reciprok képzése megfordítja a relációs jeleket:
                        $$\\frac{1}{2} \\ge \\frac{1}{a_n} \\ge \\frac{1}{5}$$
                        Szorozzuk meg a lánc-egyenlőtlenséget $-10$-zel (ismét megfordulnak a relációk):
                        $$-5 = -\\frac{10}{2} \\le -\\frac{10}{a_n} \\le -\\frac{10}{5} = -2$$
                        Adjunk hozzá $7$-et minden taghoz:
                        $$2 = 7 - 5 \\le 7 - \\frac{10}{a_n} = a_{n+1} \\le 7 - 2 = 5$$
                    </li>
                </ul>
                <p>A teljes indukció elve alapján minden $n \\in \\mathbb{N}$-re teljesül, hogy <strong>$2 \\le a_n \\le 5$</strong> (tehát a sorozat alulról és felülről is korlátos).</p>

                <p><strong>Monotonitás vizsgálata:</strong></p>
                <p>Számoljuk ki a sorozat első két elemét: $a_0 = 3$ és $a_1 = 7 - \\frac{10}{3} = \\frac{11}{3} \\approx 3{,}67 > 3 = a_0$. Sejtésünk, hogy a sorozat monoton növekvő, azaz $a_{n+1} \\ge a_n$ minden $n$-re. Igazoljuk ezt teljes indukcióval:</p>
                <ul>
                    <li><strong>Alapeset ($n = 0$):</strong> $a_1 = \\frac{11}{3} \\ge 3 = a_0$, teljesül.</li>
                    <li><strong>Indukciós feltevés:</strong> Tegyük fel, hogy valamely $n$-re $a_{n+1} \\ge a_n$.</li>
                    <li><strong>Indukciós lépés:</strong> Mivel minden tag pozitív ($a_{n+1}, a_n \\ge 2 > 0$), a reciprokra áttérve:
                        $$\\frac{1}{a_{n+1}} \\le \\frac{1}{a_n} \\implies -\\frac{10}{a_{n+1}} \\ge -\\frac{10}{a_n} \\implies a_{n+2} = 7 - \\frac{10}{a_{n+1}} \\ge 7 - \\frac{10}{a_n} = a_{n+1}$$
                    </li>
                </ul>
                <p>Tehát $(a_n)$ monoton növekvő és felülről korlátos, így az <strong>a)</strong> pontban kimondott tétel alapján <strong>konvergens</strong>, létezik véges $A = \\lim_{n \\to \\infty} a_n$ határértéke.</p>

                <p><strong>Határérték meghatározása:</strong></p>
                <p>Térjünk át határértékre az $a_{n+1} = 7 - \\frac{10}{a_n}$ rekurzióban (kihasználva, hogy $\\lim_{n \\to \\infty} a_{n+1} = \\lim_{n \\to \\infty} a_n = A$ és $A \\ge 2 \\ne 0$):</p>
                $$A = 7 - \\frac{10}{A} \\implies A^2 = 7A - 10 \\implies A^2 - 7A + 10 = 0 \\implies (A - 2)(A - 5) = 0$$
                <p>A másodfokú egyenlet gyökei $A_1 = 2$ és $A_2 = 5$. Mivel a sorozat monoton növekvő és $a_0 = 3$, ezért minden $n \\in \\mathbb{N}$-re $a_n \\ge 3$, így a határérték is legalább $3$ ($A \\ge 3$). Emiatt $A_1 = 2$ nem lehet határérték.</p>
                <p><strong>Válasz:</strong> A sorozat konvergens, és a határértéke <strong>$\\lim_{n \\to \\infty} a_n = 5$</strong>.</p>
            `
        },
        {
            id: "2025_01_07_kifejtos_b_3",
            category: "Integrálszámítás",
            year: "2025.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "3. feladat – Parciális integrálás tétele és ismételt alkalmazása *",
            points: "16 pont* (6 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja a parciális integrálás módszerét!</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = \\cos(3x)\\operatorname{sh}(4x)$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p><strong>a) A parciális integrálás tétele és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Legyenek az $u, v : I \\to \\mathbb{R}$ függvények egy $I$ nyílt intervallumon folytonosan differenciálhatóak ($u, v \\in C^1(I)$). Ekkor az $I$ intervallumon fennáll a következő összefüggés:</p>
                $$\\int u(x)v'(x) \\, dx = u(x)v(x) - \\int u'(x)v(x) \\, dx$$
                <p><strong>Bizonyítás:</strong> Mivel $u$ és $v$ differenciálhatóak az $I$ intervallumon, szorzatuk is differenciálható, és a szorzatfüggvény deriválási szabálya szerint minden $x \\in I$-re:</p>
                $$\\bigl(u(x)v(x)\\bigr)' = u'(x)v(x) + u(x)v'(x)$$
                <p>Rendezzük át az egyenletet az $u(x)v'(x)$ tagra:</p>
                $$u(x)v'(x) = \\bigl(u(x)v(x)\\bigr)' - u'(x)v(x)$$
                <p>Mivel $u, v \\in C^1(I)$, a jobb és bal oldalon álló függvények folytonosak az $I$ intervallumon, így létezik primitív függvényük. Vegyük mindkét oldal határozatlan integrálját (primitív függvényét):</p>
                $$\\int u(x)v'(x) \\, dx = \\int \\bigl(u(x)v(x)\\bigr)' \\, dx - \\int u'(x)v(x) \\, dx = u(x)v(x) - \\int u'(x)v(x) \\, dx$$
                <p>(Az integrálási állandók összevonhatók a jobb oldali határozatlan integrálba.)</p>

                <hr>

                <p><strong>b) A határozatlan integrál kiszámítása kétszeri parciális integrálással:</strong></p>
                <p>Jelöljük a keresett integrált $I$-vel: $I = \\int \\cos(3x)\\operatorname{sh}(4x) \\, dx$.</p>
                <p><strong>1. parciális integrálás:</strong> Válasszuk a következő tényezőket:</p>
                <ul>
                    <li>$u(x) = \\cos(3x) \\implies u'(x) = -3\\sin(3x)$</li>
                    <li>$v'(x) = \\operatorname{sh}(4x) \\implies v(x) = \\frac{1}{4}\\operatorname{ch}(4x)$</li>
                </ul>
                <p>Ekkor a képlet alapján:</p>
                $$I = \\frac{1}{4}\\cos(3x)\\operatorname{ch}(4x) - \\int \\bigl(-3\\sin(3x)\\bigr) \\cdot \\frac{1}{4}\\operatorname{ch}(4x) \\, dx = \\frac{1}{4}\\cos(3x)\\operatorname{ch}(4x) + \\frac{3}{4} \\int \\sin(3x)\\operatorname{ch}(4x) \\, dx$$

                <p><strong>2. parciális integrálás:</strong> Alkalmazzuk a módszert a kapott $\\int \\sin(3x)\\operatorname{ch}(4x) \\, dx$ integrálra is, ugyanazzal a szerkezeti választással:</p>
                <ul>
                    <li>$u_2(x) = \\sin(3x) \\implies u_2'(x) = 3\\cos(3x)$</li>
                    <li>$v_2'(x) = \\operatorname{ch}(4x) \\implies v_2(x) = \\frac{1}{4}\\operatorname{sh}(4x)$</li>
                </ul>
                <p>Helyettesítsük vissza az eredményt az $I$-re felírt egyenletbe:</p>
                $$I = \\frac{1}{4}\\cos(3x)\\operatorname{ch}(4x) + \\frac{3}{4} \\left[ \\frac{1}{4}\\sin(3x)\\operatorname{sh}(4x) - \\int 3\\cos(3x) \\cdot \\frac{1}{4}\\operatorname{sh}(4x) \\, dx \\right]$$
                $$I = \\frac{1}{4}\\cos(3x)\\operatorname{ch}(4x) + \\frac{3}{16}\\sin(3x)\\operatorname{sh}(4x) - \\frac{9}{16} \\underbrace{\\int \\cos(3x)\\operatorname{sh}(4x) \\, dx}_{I}$$

                <p><strong>3. Egyenlet megoldása $I$-re:</strong></p>
                <p>A jobb oldalon visszakaptuk az eredeti $I$ integrált (egy $+ C_1$ integrálási állandó erejéig). Rendezzük egy oldalra az $I$-t tartalmazó tagokat:</p>
                $$I + \\frac{9}{16}I = \\frac{1}{4}\\cos(3x)\\operatorname{ch}(4x) + \\frac{3}{16}\\sin(3x)\\operatorname{sh}(4x) + C_1$$
                $$\\frac{25}{16}I = \\frac{1}{4}\\cos(3x)\\operatorname{ch}(4x) + \\frac{3}{16}\\sin(3x)\\operatorname{sh}(4x) + C_1$$
                <p>Szorozzuk meg mindkét oldalt $\\frac{16}{25}$-dal (és jelöljük $C = \\frac{16}{25}C_1$-gyel az általános integrálási állandót):</p>
                $$I = \\frac{4}{25}\\cos(3x)\\operatorname{ch}(4x) + \\frac{3}{25}\\sin(3x)\\operatorname{sh}(4x) + C$$
                <p><strong>Válasz:</strong> $\\int \\cos(3x)\\operatorname{sh}(4x) \\, dx =$ <strong>$\\frac{4}{25}\\cos(3x)\\operatorname{ch}(4x) + \\frac{3}{25}\\sin(3x)\\operatorname{sh}(4x) + C$</strong> ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2025_12_16_kifejtos_a_1",
            category: "Differenciálszámítás",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "1. feladat – Szorzatfüggvény folytonossága és abszolút szélsőértékek",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Megadható-e két $\\mathbb{R}$-en értelmezett, valós értékű függvény úgy, hogy ők maguk nem folytonosak az origóban, de szorzatuk igen? (Adjon példát, vagy cáfolja a kijelentést!)</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = (x - 3)^{2}(x + 5)^{3}$ függvény minimumát, illetve maximumát a $[-2, 1]$ intervallumon!</p>
            `,
            solutionHtml: `
                <p><strong>a) Igen, megadható ilyen függvénypár.</strong></p>
                <p>Legyen például:</p>
                $$f(x) = \\begin{cases} 1, & \\text{ha } x \\ge 0 \\\\ 0, & \\text{ha } x < 0 \\end{cases}, \\qquad g(x) = \\begin{cases} 0, & \\text{ha } x \\ge 0 \\\\ 1, & \\text{ha } x < 0 \\end{cases}$$
                <p>Mindkét függvény $\\mathbb{R}$-en értelmezett, és az $x_0 = 0$ pontban ugrásszerű szakadásuk van (bal oldali és jobb oldali határértékük eltér: $0 \\ne 1$), tehát nem folytonosak az origóban. Szorzatuk viszont minden $x \\in \\mathbb{R}$-re:</p>
                $$(f \\cdot g)(x) = f(x) \\cdot g(x) = 0$$
                <p>Mivel az azonosan $0$ konstans függvény mindenhol folytonos, az origóban is folytonos.</p>

                <hr>

                <p><strong>b) Szélsőértékek meghatározása a $[-2, 1]$ intervallumon:</strong></p>
                <p>Mivel $f$ polinomfüggvény, mindenhol differenciálható, így a korlátos, zárt $[-2, 1]$ intervallumon felvett szélsőértékeit csak a végpontokban ($x = -2$, $x = 1$), illetve az intervallum belsejébe eső stacionárius pontokban ($f'(x) = 0$) veheti fel.</p>
                <p>Deriváljuk $f$-et a szorzatszabály segítségével:</p>
                $$f'(x) = 2(x - 3)(x + 5)^3 + (x - 3)^2 \\cdot 3(x + 5)^2 = (x - 3)(x + 5)^2 \\bigl[2(x + 5) + 3(x - 3)\\bigr]$$
                $$f'(x) = (x - 3)(x + 5)^2 (5x + 1)$$
                <p>A $f'(x) = 0$ egyenlet gyökei: $x_1 = 3$, $x_2 = -5$ és $x_3 = -\\frac{1}{5}$. Ezek közül csak $x_3 = -\\frac{1}{5} = -0{,}2$ esik bele a $[-2, 1]$ intervallumba ($3, -5 \\notin [-2, 1]$).</p>
                <p>Helyettesítsük be a szóba jövő helyeket az eredeti függvénybe:</p>
                <ul>
                    <li>$f(-2) = (-2 - 3)^2(-2 + 5)^3 = (-5)^2 \\cdot 3^3 = 25 \\cdot 27 = 675$</li>
                    <li>$f(1) = (1 - 3)^2(1 + 5)^3 = (-2)^2 \\cdot 6^3 = 4 \\cdot 216 = 864$</li>
                    <li>$f\\left(-\\frac{1}{5}\\right) = \\left(-\\frac{16}{5}\\right)^2 \\left(\\frac{24}{5}\\right)^3 = \\frac{256}{25} \\cdot \\frac{13824}{125} = \\frac{3538944}{3125} = 1132{,}46208$</li>
                </ul>
                <p><strong>Válasz:</strong> A $[-2, 1]$ intervallumon a függvény minimuma $675$ (az $x = -2$ helyen), maximuma pedig $\\frac{3538944}{3125} \\approx 1132{,}46$ (az $x = -\\frac{1}{5}$ helyen).</p>
            `
        },
        {
            id: "2025_12_16_kifejtos_a_2",
            category: "Integrálszámítás",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2. feladat – Newton–Leibniz-tétel és parciális integrálás*",
            points: "13 pont* (4 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a Newton–Leibniz-tételt!</p>
                <p><strong>b)</strong> Számolja ki az $\\displaystyle \\int_{-1}^{0} (x^{2} - 2x)e^{3x}\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A Newton–Leibniz-tétel:</strong></p>
                <p>Ha az $f: [a, b] \\to \\mathbb{R}$ függvény Riemann-integrálható az $[a, b]$ intervallumon (speciálisan például folytonos $[a, b]$-n), és létezik $F: [a, b] \\to \\mathbb{R}$ primitív függvénye $[a, b]$-n (azaz $F'(x) = f(x)$ minden $x \\in [a, b]$-re), akkor:</p>
                $$\\int_{a}^{b} f(x)\\,dx = \\bigl[F(x)\\bigr]_{a}^{b} = F(b) - F(a)$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása (kétszeri parciális integrálással):</strong></p>
                <p>Első lépésben válasszuk az $u(x) = x^2 - 2x$ ($u'(x) = 2x - 2$) és $v'(x) = e^{3x}$ ($v(x) = \\frac{1}{3}e^{3x}$) függvényeket:</p>
                $$\\int_{-1}^{0} (x^{2} - 2x)e^{3x}\\,dx = \\left[ \\frac{1}{3}(x^{2} - 2x)e^{3x} \\right]_{-1}^{0} - \\frac{1}{3} \\int_{-1}^{0} (2x - 2)e^{3x}\\,dx$$
                <p>A behelyettesítési tag értéke: $0 - \\frac{1}{3}(1 + 2)e^{-3} = -e^{-3}$.</p>
                <p>Második lépésben ismét parciálisan integrálunk ($u_2(x) = 2x - 2$, $v_2'(x) = e^{3x}$):</p>
                $$\\int_{-1}^{0} (2x - 2)e^{3x}\\,dx = \\left[ \\frac{1}{3}(2x - 2)e^{3x} \\right]_{-1}^{0} - \\frac{2}{3} \\int_{-1}^{0} e^{3x}\\,dx = \\left( -\\frac{2}{3} - \\left(-\\frac{4}{3}e^{-3}\\right) \\right) - \\frac{2}{9}\\bigl[e^{3x}\\bigr]_{-1}^{0}$$
                $$= -\\frac{2}{3} + \\frac{4}{3}e^{-3} - \\frac{2}{9}(1 - e^{-3}) = -\\frac{8}{9} + \\frac{14}{9}e^{-3}$$
                <p>Visszahelyettesítve az első egyenletbe:</p>
                $$\\int_{-1}^{0} (x^{2} - 2x)e^{3x}\\,dx = -e^{-3} - \\frac{1}{3}\\left( -\\frac{8}{9} + \\frac{14}{9}e^{-3} \\right) = -e^{-3} + \\frac{8}{27} - \\frac{14}{27}e^{-3} = \\frac{8 - 41e^{-3}}{27}$$
            `
        },
        {
            id: "2025_12_16_kifejtos_a_3",
            category: "Integrálszámítás",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "3. feladat – Forgástest térfogata ($\\operatorname{sh} x$)*",
            points: "13 pont* (4 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Hogy számoljuk ki az $f: [a, b] \\to \\mathbb{R}$ függvény $x$-tengely körüli megforgatásával nyert forgástest térfogatát?</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = \\operatorname{sh} x$, $x \\in [1, 2]$ függvény $x$-tengely körüli megforgatásával nyert forgástest térfogatát!</p>
            `,
            solutionHtml: `
                <p><strong>a) Forgástest térfogatképlete:</strong></p>
                <p>Ha $f: [a, b] \\to \\mathbb{R}$ folytonos (vagy négyzete Riemann-integrálható $[a, b]$-n), akkor az $f$ grafikonja alatti tartomány $x$-tengely körüli megforgatásával keletkező forgástest térfogata:</p>
                $$V = \\pi \\int_{a}^{b} f^{2}(x)\\,dx$$

                <hr>

                <p><strong>b) A térfogat kiszámítása:</strong></p>
                <p>Használjuk a hiperbolikus szinusz definícióját: $\\operatorname{sh} x = \\frac{e^{x} - e^{-x}}{2}$.</p>
                $$V = \\pi \\int_{1}^{2} \\operatorname{sh}^{2} x\\,dx = \\pi \\int_{1}^{2} \\left(\\frac{e^{x} - e^{-x}}{2}\\right)^{2} dx = \\frac{\\pi}{4} \\int_{1}^{2} \\left(e^{2x} - 2 + e^{-2x}\\right) dx$$
                <p>Határozzuk meg a primitív függvényt és helyettesítsük be a határokat:</p>
                $$V = \\frac{\\pi}{4} \\left[ \\frac{1}{2}e^{2x} - 2x - \\frac{1}{2}e^{-2x} \\right]_{1}^{2} = \\frac{\\pi}{4} \\left[ \\left(\\frac{e^{4}}{2} - 4 - \\frac{e^{-4}}{2}\\right) - \\left(\\frac{e^{2}}{2} - 2 - \\frac{e^{-2}}{2}\\right) \\right]$$
                $$V = \\frac{\\pi}{4} \\left( \\frac{e^{4} - e^{2} - e^{-4} + e^{-2}}{2} - 2 \\right)$$
            `
        },
        {
            id: "2025_12_16_kifejtos_a_4",
            category: "Integrálszámítás",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "4. feladat – Primitív függvény és improprius integrál*",
            points: "14 pont* (3 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Írja fel $\\alpha \\in \\mathbb{R} \\setminus \\{-1\\}$ esetén az $f^{\\alpha}(x) f'(x)$ függvény egy primitív függvényét!</p>
                <p><strong>b)</strong> Határozza meg az $\\displaystyle \\int_{0}^{\\infty} \\frac{\\operatorname{arctg}(2x)}{1 + 4x^{2}}\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) Primitív függvény:</strong></p>
                <p>A láncszabály fordítottja (helyettesítéses integrálás) alapján egy primitív függvény:</p>
                $$F(x) = \\frac{f^{\\alpha + 1}(x)}{\\alpha + 1} \\qquad (\\text{általánosan: } \\frac{f^{\\alpha + 1}(x)}{\\alpha + 1} + C)$$

                <hr>

                <p><strong>b) Az improprius integrál kiszámítása:</strong></p>
                <p>Vegyük észre, hogy $\\bigl(\\operatorname{arctg}(2x)\\bigr)' = \\frac{2}{1 + 4x^{2}}$, így az integrandus az a) részben szereplő alakba hozható $\\alpha = 1$ és $f(x) = \\operatorname{arctg}(2x)$ választással:</p>
                $$\\int_{0}^{\\infty} \\frac{\\operatorname{arctg}(2x)}{1 + 4x^{2}}\\,dx = \\lim_{\\omega \\to \\infty} \\frac{1}{2} \\int_{0}^{\\omega} \\operatorname{arctg}(2x) \\cdot \\frac{2}{1 + 4x^{2}}\\,dx$$
                <p>Az a) rész képletét alkalmazva:</p>
                $$= \\lim_{\\omega \\to \\infty} \\frac{1}{2} \\left[ \\frac{\\operatorname{arctg}^{2}(2x)}{2} \\right]_{0}^{\\omega} = \\lim_{\\omega \\to \\infty} \\frac{1}{4} \\bigl(\\operatorname{arctg}^{2}(2\\omega) - \\operatorname{arctg}^{2}(0)\\bigr)$$
                <p>Mivel $\\lim_{\\omega \\to \\infty} \\operatorname{arctg}(2\\omega) = \\frac{\\pi}{2}$ és $\\operatorname{arctg}(0) = 0$:</p>
                $$= \\frac{1}{4} \\left(\\frac{\\pi}{2}\\right)^{2} = \\frac{\\pi^{2}}{16}$$
            `
        },
        {
            id: "2025_12_16_kifejtos_b_1",
            category: "Differenciálszámítás",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "1. feladat – Szorzatfüggvény folytonossága és abszolút szélsőértékek",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Megadható-e két $\\mathbb{R}$-en értelmezett, valós értékű függvény úgy, hogy ők maguk nem folytonosak az origóban, de szorzatuk igen? (Adjon példát, vagy cáfolja a kijelentést!)</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = (x - 4)^{2}(x + 2)^{3}$ függvény minimumát, illetve maximumát a $[-1, 2]$ intervallumon!</p>
            `,
            solutionHtml: `
                <p><strong>a) Igen, megadható ilyen függvénypár.</strong></p>
                <p>Legyen például:</p>
                $$f(x) = \\begin{cases} 1, & \\text{ha } x > 0 \\\\ 0, & \\text{ha } x \\le 0 \\end{cases}, \\qquad g(x) = \\begin{cases} 0, & \\text{ha } x > 0 \\\\ 1, & \\text{ha } x \\le 0 \\end{cases}$$
                <p>Mindkét függvénynek ugrásszerű szakadása van az origóban ($\\lim_{x \\to 0^-} f(x) = 0 \\ne 1 = \\lim_{x \\to 0^+} f(x)$, illetve fordítva $g$-re), tehát egyik sem folytonos a $0$-ban. Szorzatuk azonban minden $x \\in \\mathbb{R}$ esetén $(f \\cdot g)(x) = 0$, ami konstans függvényként az origóban is folytonos.</p>

                <hr>

                <p><strong>b) Szélsőértékek meghatározása a $[-1, 2]$ intervallumon:</strong></p>
                <p>A polinomfüggvény differenciálható, ezért a $[-1, 2]$ zárt intervallumon a szélsőértékeket a végpontokban ($x = -1$, $x = 2$) vagy a belső stacionárius pontokban ($f'(x) = 0$) veszi fel.</p>
                <p>Deriváljuk $f$-et szorzatszabállyal:</p>
                $$f'(x) = 2(x - 4)(x + 2)^3 + (x - 4)^2 \\cdot 3(x + 2)^2 = (x - 4)(x + 2)^2 \\bigl[2(x + 2) + 3(x - 4)\\bigr]$$
                $$f'(x) = (x - 4)(x + 2)^2 (5x - 8)$$
                <p>Az $f'(x) = 0$ egyenlet gyökei: $x_1 = 4$, $x_2 = -2$ és $x_3 = \\frac{8}{5}$. Ezek közül csak $x_3 = \\frac{8}{5} = 1{,}6$ esik bele a $[-1, 2]$ intervallumba ($4, -2 \\notin [-1, 2]$).</p>
                <p>Számítsuk ki a függvényértékeket:</p>
                <ul>
                    <li>$f(-1) = (-1 - 4)^2(-1 + 2)^3 = (-5)^2 \\cdot 1^3 = 25$</li>
                    <li>$f(2) = (2 - 4)^2(2 + 2)^3 = (-2)^2 \\cdot 4^3 = 4 \\cdot 64 = 256$</li>
                    <li>$f\\left(\\frac{8}{5}\\right) = \\left(-\\frac{12}{5}\\right)^2 \\left(\\frac{18}{5}\\right)^3 = \\frac{144}{25} \\cdot \\frac{5832}{125} = \\frac{839808}{3125} = 268{,}73856$</li>
                </ul>
                <p><strong>Válasz:</strong> A $[-1, 2]$ intervallumon a függvény minimuma $25$ (az $x = -1$ helyen), maximuma pedig $\\frac{839808}{3125} \\approx 268{,}74$ (az $x = \\frac{8}{5}$ helyen).</p>
            `
        },
        {
            id: "2025_12_16_kifejtos_b_2",
            category: "Integrálszámítás",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2. feladat – Newton–Leibniz-tétel és parciális integrálás*",
            points: "13 pont* (4 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a Newton–Leibniz-tételt!</p>
                <p><strong>b)</strong> Számolja ki az $\\displaystyle \\int_{0}^{1} (x^{2} + 3x)e^{2x}\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A Newton–Leibniz-tétel:</strong></p>
                <p>Ha az $f: [a, b] \\to \\mathbb{R}$ függvény Riemann-integrálható az $[a, b]$ intervallumon, és $F: [a, b] \\to \\mathbb{R}$ primitív függvénye $f$-nek $[a, b]$-n (azaz $F'(x) = f(x)$ minden $x \\in [a, b]$-re), akkor:</p>
                $$\\int_{a}^{b} f(x)\\,dx = \\bigl[F(x)\\bigr]_{a}^{b} = F(b) - F(a)$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása (kétszeri parciális integrálással):</strong></p>
                <p>Első lépésben legyen $u(x) = x^2 + 3x$ ($u'(x) = 2x + 3$) és $v'(x) = e^{2x}$ ($v(x) = \\frac{1}{2}e^{2x}$):</p>
                $$\\int_{0}^{1} (x^{2} + 3x)e^{2x}\\,dx = \\left[ \\frac{1}{2}(x^{2} + 3x)e^{2x} \\right]_{0}^{1} - \\frac{1}{2} \\int_{0}^{1} (2x + 3)e^{2x}\\,dx = 2e^{2} - \\frac{1}{2} \\int_{0}^{1} (2x + 3)e^{2x}\\,dx$$
                <p>Második lépésben integráljuk parciálisan a maradék integrált ($u_2(x) = 2x + 3$, $v_2'(x) = e^{2x}$):</p>
                $$\\int_{0}^{1} (2x + 3)e^{2x}\\,dx = \\left[ \\frac{1}{2}(2x + 3)e^{2x} \\right]_{0}^{1} - \\int_{0}^{1} e^{2x}\\,dx = \\left(\\frac{5}{2}e^{2} - \\frac{3}{2}\\right) - \\frac{1}{2}\\bigl[e^{2x}\\bigr]_{0}^{1}$$
                $$= \\frac{5}{2}e^{2} - \\frac{3}{2} - \\frac{1}{2}(e^{2} - 1) = 2e^{2} - 1$$
                <p>Visszahelyettesítve az első egyenletbe:</p>
                $$\\int_{0}^{1} (x^{2} + 3x)e^{2x}\\,dx = 2e^{2} - \\frac{1}{2}(2e^{2} - 1) = e^{2} + \\frac{1}{2}$$
            `
        },
        {
            id: "2025_12_16_kifejtos_b_3",
            category: "Integrálszámítás",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "3. feladat – Forgástest térfogata ($\\operatorname{ch} x$)*",
            points: "13 pont* (4 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Hogy számoljuk ki az $f: [a, b] \\to \\mathbb{R}$ függvény $x$-tengely körüli megforgatásával nyert forgástest térfogatát?</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = \\operatorname{ch} x$, $x \\in [1, 2]$ függvény $x$-tengely körüli megforgatásával nyert forgástest térfogatát!</p>
            `,
            solutionHtml: `
                <p><strong>a) Forgástest térfogatképlete:</strong></p>
                <p>Ha $f: [a, b] \\to \\mathbb{R}$ folytonos (vagy négyzete Riemann-integrálható $[a, b]$-n), akkor az $f$ grafikonja alatti tartomány $x$-tengely körüli megforgatásával nyert forgástest térfogata:</p>
                $$V = \\pi \\int_{a}^{b} f^{2}(x)\\,dx$$

                <hr>

                <p><strong>b) A térfogat kiszámítása:</strong></p>
                <p>Használjuk a hiperbolikus koszinusz definícióját: $\\operatorname{ch} x = \\frac{e^{x} + e^{-x}}{2}$.</p>
                $$V = \\pi \\int_{1}^{2} \\operatorname{ch}^{2} x\\,dx = \\pi \\int_{1}^{2} \\left(\\frac{e^{x} + e^{-x}}{2}\\right)^{2} dx = \\frac{\\pi}{4} \\int_{1}^{2} \\left(e^{2x} + 2 + e^{-2x}\\right) dx$$
                <p>Határozzuk meg a primitív függvényt és helyettesítsük be a határokat:</p>
                $$V = \\frac{\\pi}{4} \\left[ \\frac{1}{2}e^{2x} + 2x - \\frac{1}{2}e^{-2x} \\right]_{1}^{2} = \\frac{\\pi}{4} \\left[ \\left(\\frac{e^{4}}{2} + 4 - \\frac{e^{-4}}{2}\\right) - \\left(\\frac{e^{2}}{2} + 2 - \\frac{e^{-2}}{2}\\right) \\right]$$
                $$V = \\frac{\\pi}{4} \\left( \\frac{e^{4} - e^{2} - e^{-4} + e^{-2}}{2} + 2 \\right)$$
            `
        },
        {
            id: "2025_12_16_kifejtos_b_4",
            category: "Integrálszámítás",
            year: "2025.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "4. feladat – Primitív függvény és improprius integrál*",
            points: "14 pont* (3 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Írja fel $\\alpha \\in \\mathbb{R} \\setminus \\{-1\\}$ esetén az $f^{\\alpha}(x) f'(x)$ függvény egy primitív függvényét!</p>
                <p><strong>b)</strong> Határozza meg az $\\displaystyle \\int_{-\\infty}^{0} \\frac{\\operatorname{arctg}(3x)}{1 + 9x^{2}}\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) Primitív függvény:</strong></p>
                <p>A láncszabály fordítottja alapján egy primitív függvény:</p>
                $$F(x) = \\frac{f^{\\alpha + 1}(x)}{\\alpha + 1} \\qquad (\\text{általánosan: } \\frac{f^{\\alpha + 1}(x)}{\\alpha + 1} + C)$$

                <hr>

                <p><strong>b) Az improprius integrál kiszámítása:</strong></p>
                <p>Mivel $\\bigl(\\operatorname{arctg}(3x)\\bigr)' = \\frac{3}{1 + 9x^{2}}$, az integrandus az a) részben szereplő alakba hozható $\\alpha = 1$ és $f(x) = \\operatorname{arctg}(3x)$ választással:</p>
                $$\\int_{-\\infty}^{0} \\frac{\\operatorname{arctg}(3x)}{1 + 9x^{2}}\\,dx = \\lim_{\\omega \\to -\\infty} \\frac{1}{3} \\int_{\\omega}^{0} \\operatorname{arctg}(3x) \\cdot \\frac{3}{1 + 9x^{2}}\\,dx$$
                <p>Az a) rész képletét alkalmazva:</p>
                $$= \\lim_{\\omega \\to -\\infty} \\frac{1}{3} \\left[ \\frac{\\operatorname{arctg}^{2}(3x)}{2} \\right]_{\\omega}^{0} = \\lim_{\\omega \\to -\\infty} \\frac{1}{6} \\bigl(\\operatorname{arctg}^{2}(0) - \\operatorname{arctg}^{2}(3\\omega)\\bigr)$$
                <p>Mivel $\\operatorname{arctg}(0) = 0$ és $\\lim_{\\omega \\to -\\infty} \\operatorname{arctg}(3\\omega) = -\\frac{\\pi}{2}$:</p>
                $$= \\frac{1}{6} \\left( 0 - \\left(-\\frac{\\pi}{2}\\right)^{2} \\right) = -\\frac{\\pi^{2}}{24}$$
            `
        },
        {
            id: "2025_01_28_kifejtos_a_1",
            category: "Differenciálszámítás",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "1. feladat – Lagrange-féle középértéktétel és az integrálszámítás első főtétele",
            points: "15 pont (5 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki a Lagrange-féle középértéktételt! (Bizonyítani nem kell.)</p>
                <p><strong>b)</strong> Mondja ki és igazolja az integrálszámítás első főtételét!</p>
            `,
            solutionHtml: `
                <p><strong>a) A Lagrange-féle középértéktétel:</strong></p>
                <p>Legyen $f : [a, b] \\to \\mathbb{R}$ egy olyan valós-valós függvény, amely:</p>
                <ol>
                    <li><strong>folytonos</strong> az $[a, b]$ zárt intervallumon, és</li>
                    <li><strong>differenciálható</strong> az $(a, b)$ nyílt intervallumon.</li>
                </ol>
                <p>Ekkor létezik legalább egy olyan $\\xi \\in (a, b)$ belső pont, amelyre teljesül:</p>
                $$f'(\\xi) = \\frac{f(b) - f(a)}{b - a}.$$
                <p><em>(Geometriai jelentése: van az intervallum belsejében olyan pont, ahol a görbe érintője párhuzamos a végpontokat összekötő szelővel.)</em></p>

                <hr>

                <p><strong>b) Az integrálszámítás első alaptétele (főtétele) és bizonyítása:</strong></p>
                <p><strong>Tétel (1. alak – azonos deriváltú függvények):</strong> Ha az $f, g : [a, b] \\to \\mathbb{R}$ függvények folytonosak az $[a, b]$ zárt intervallumon, differenciálhatóak az $(a, b)$ nyílt intervallumon, és minden $x \\in (a, b)$ pontban</p>
                $$f'(x) = g'(x),$$
                <p>akkor létezik olyan $C \\in \\mathbb{R}$ valós állandó, hogy minden $x \\in [a, b]$ esetén</p>
                $$f(x) = g(x) + C$$
                <p>(tehát $f$ és $g$ csak egy additív konstansban különböznek egymástól).</p>

                <p><strong>Segédtétel (2. alak – azonosan nulla deriváltú függvény):</strong> Ha egy $h : [a, b] \\to \\mathbb{R}$ függvény folytonos $[a, b]$-n, differenciálható $(a, b)$-n, és $h'(x) = 0$ minden $x \\in (a, b)$-re, akkor $h$ konstans a teljes $[a, b]$ intervallumon ($h(x) = C$ minden $x \\in [a, b]$-re).</p>

                <p><strong>Bizonyítás:</strong></p>
                <ol>
                    <li><strong>Először igazoljuk a segédtételt:</strong> Legyen $x_1, x_2 \\in [a, b]$ két tetszőleges különböző pont (feltehetjük, hogy $x_1 < x_2$). Ekkor a $h$ függvény az $[x_1, x_2] \\subseteq [a, b]$ részintervallumon is folytonos, és $(x_1, x_2)$-n differenciálható, így alkalmazható rá a Lagrange-féle középértéktétel: létezik olyan $\\xi \\in (x_1, x_2) \\subset (a, b)$, amelyre
                        $$h'(\\xi) = \\frac{h(x_2) - h(x_1)}{x_2 - x_1}.$$
                        Mivel a feltevés szerint $h'(\\xi) = 0$ és $x_2 - x_1 \\ne 0$, ebből $h(x_2) - h(x_1) = 0$, azaz $h(x_1) = h(x_2)$ következik minden $x_1, x_2 \\in [a, b]$-re. Tehát $h(x) \\equiv C$ konstans $[a, b]$-n.
                    </li>
                    <li><strong>Vezessük vissza erre az eredeti tételt:</strong> Definiáljuk a $h(x) := f(x) - g(x)$ különbségfüggvényt az $[a, b]$ intervallumon. Két folytonos, illetve differenciálható függvény különbségeként $h$ is folytonos $[a, b]$-n és differenciálható $(a, b)$-n, továbbá minden $x \\in (a, b)$ esetén:
                        $$h'(x) = f'(x) - g'(x) = 0.$$
                        Az előző lépés alapján $h(x) = C$ valamilyen $C \\in \\mathbb{R}$ állandóra minden $x \\in [a, b]$-re, vagyis $f(x) - g(x) = C \\implies$ <strong>$f(x) = g(x) + C$</strong>.
                    </li>
                </ol>
            `
        },
        {
            id: "2025_01_28_kifejtos_a_2",
            category: "Integrálszámítás",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2. feladat – Parciális integrálás formulája és a természetes logaritmus integrálja *",
            points: "12 pont* (4 + 8)",
            statementHtml: `
                <p><strong>a)</strong> Írja föl határozatlan integrálásra a parciális integrálás formuláját! (Bizonyítani nem kell.)</p>
                <p><strong>b)</strong> Számolja ki a következő határozatlan integrált!</p>
                $$\\int \\ln(x) \\, dx = ?$$
            `,
            solutionHtml: `
                <p><strong>a) A parciális integrálás formulája határozatlan integrálásra:</strong></p>
                <p>Ha az $u, v : I \\to \\mathbb{R}$ függvények egy $I$ nyílt intervallumon folytonosan differenciálhatóak ($u, v \\in C^1(I)$), akkor az $I$ intervallumon fennáll:</p>
                $$\\int u(x) \\cdot v'(x) \\, dx = u(x) \\cdot v(x) - \\int u'(x) \\cdot v(x) \\, dx$$

                <hr>

                <p><strong>b) Az $\\int \\ln(x) \\, dx$ határozatlan integrál kiszámítása ($x > 0$):</strong></p>
                <p>Tekintsük az integrandust $1 \\cdot \\ln(x)$ szorzatként, és alkalmazzuk a parciális integrálást a következő választással:</p>
                <ul>
                    <li>$u(x) = \\ln(x) \\implies u'(x) = \\frac{1}{x}$</li>
                    <li>$v'(x) = 1 \\implies v(x) = x$</li>
                </ul>
                <p>Helyettesítsük be a tagokat a formulába:</p>
                $$\\int \\ln(x) \\, dx = \\int 1 \\cdot \\ln(x) \\, dx = x \\ln(x) - \\int \\frac{1}{x} \\cdot x \\, dx = x \\ln(x) - \\int 1 \\, dx$$
                <p>Az $\\int 1 \\, dx = x + C$ alapintegrál felhasználásával:</p>
                $$= x \\ln(x) - x + C$$
                <p><strong>Válasz:</strong> $\\int \\ln(x) \\, dx =$ <strong>$x \\ln(x) - x + C$</strong> ($x > 0, \\ C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2025_01_28_kifejtos_a_3",
            category: "Integrálszámítás",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "3. feladat – Newton–Leibniz-tétel és trigonometrikus határozott integrál *",
            points: "12 pont* (4 + 8)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki a Newton–Leibniz-tételt! (Bizonyítani nem kell.)</p>
                <p><strong>b)</strong> Számolja ki a következő integrált!</p>
                $$\\int_{0}^{\\pi} \\sin^{2}(x) \\, dx = ?$$
            `,
            solutionHtml: `
                <p><strong>a) A Newton–Leibniz-tétel:</strong></p>
                <p>Legyen $f : [a, b] \\to \\mathbb{R}$ egy az $[a, b]$ zárt intervallumon Riemann-integrálható függvény ($f \\in R[a, b]$), és tegyük fel, hogy létezik az $f$ függvénynek az $[a, b]$ intervallumon primitív függvénye, azaz egy olyan $F : [a, b] \\to \\mathbb{R}$ differenciálható függvény, amelyre minden $x \\in [a, b]$ esetén</p>
                $$F'(x) = f(x).$$
                <p>Ekkor az $f$ függvény $[a, b]$-n vett határozott integrálja kiszámítható a primitív függvény végpontokban felvett értékeinek különbségeként:</p>
                $$\\int_{a}^{b} f(x) \\, dx = F(b) - F(a) = \\Bigl[ F(x) \\Bigr]_{a}^{b}.$$

                <hr>

                <p><strong>b) Az $\\int_{0}^{\\pi} \\sin^{2}(x) \\, dx$ határozott integrál kiszámítása:</strong></p>
                <p>Alkalmazzuk a $\\sin^2(x) = \\frac{1 - \\cos(2x)}{2}$ trigonometrikus félszög-azonosságot, hogy lineáris tagokra bontsuk az integrandust:</p>
                $$\\int_{0}^{\\pi} \\sin^{2}(x) \\, dx = \\int_{0}^{\\pi} \\frac{1 - \\cos(2x)}{2} \\, dx = \\frac{1}{2} \\int_{0}^{\\pi} \\bigl(1 - \\cos(2x)\\bigr) dx$$
                <p>Keressük meg az integrandus primitív függvényét (mivel $\\bigl(\\sin(2x)\\bigr)' = 2\\cos(2x)$, ezért $\\int \\cos(2x) \\, dx = \\frac{\\sin(2x)}{2}$):</p>
                $$= \\left[ \\frac{x}{2} - \\frac{\\sin(2x)}{4} \\right]_{0}^{\\pi}$$
                <p>Alkalmazzuk a Newton–Leibniz-formulát (behelyettesítve a $\\pi$ felső és a $0$ alsó határt):</p>
                $$= \\left( \\frac{\\pi}{2} - \\frac{\\sin(2\\pi)}{4} \\right) - \\left( \\frac{0}{2} - \\frac{\\sin(0)}{4} \\right)$$
                <p>Mivel $\\sin(2\\pi) = 0$ és $\\sin(0) = 0$, az eredmény:</p>
                $$= \\frac{\\pi}{2} - 0 - 0 = \\frac{\\pi}{2}$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\frac{\\pi}{2}$</strong>.</p>
            `
        },
        {
            id: "2025_01_28_kifejtos_a_4",
            category: "Integrálszámítás",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "4. feladat – Exponenciális integrál helyettesítéssel és parciális törtekre bontás *",
            points: "16 pont* (8 + 8)",
            statementHtml: `
                <p>Határozza meg a következő határozatlan integrálokat!</p>
                <p><strong>a)</strong> $\\displaystyle \\int \\frac{1}{e^{x} + 4e^{-x}} \\, dx = ?$ &nbsp; ($t = e^{x}$ helyettesítéssel!)</p>
                <p><strong>b)</strong> $\\displaystyle \\int \\frac{2x + 3}{x^{2} - 4x} \\, dx = ?$</p>
            `,
            solutionHtml: `
                <p><strong>a) Az $\\int \\frac{1}{e^{x} + 4e^{-x}} \\, dx$ integrál kiszámítása a $t = e^x$ helyettesítéssel:</strong></p>
                <p>Vezessük be a megadott $t = e^x$ ($t > 0$) új változót, és fejezzük ki $x$-et, valamint a differenciált:</p>
                $$t = e^x \\implies x = \\ln(t) \\implies dx = \\frac{1}{t} \\, dt$$
                <p>Helyettesítsünk be az eredeti integrálba (kihasználva, hogy $e^{-x} = \\frac{1}{t}$):</p>
                $$I = \\int \\frac{1}{e^{x} + 4e^{-x}} \\, dx = \\int \\frac{1}{t + \\frac{4}{t}} \\cdot \\frac{1}{t} \\, dt = \\int \\frac{1}{t^2 + 4} \\, dt$$
                <p>Emeljünk ki $4$-et a nevezőből, hogy az $\\int \\frac{1}{u^2 + 1} \\, du = \\operatorname{arctg}(u) + C$ alapintegrálra vezessük vissza:</p>
                $$I = \\frac{1}{4} \\int \\frac{1}{\\left(\\frac{t}{2}\\right)^2 + 1} \\, dt$$
                <p>A láncszabály megfordításával (mivel $\\left(\\frac{t}{2}\\right)' = \\frac{1}{2}$, ezért egy $2$-es szorzó lép be):</p>
                $$I = \\frac{1}{4} \\cdot 2 \\operatorname{arctg}\\left(\\frac{t}{2}\\right) + C = \\frac{1}{2} \\operatorname{arctg}\\left(\\frac{t}{2}\\right) + C$$
                <p>Helyettesítsük vissza az eredeti $t = e^x$ változót:</p>
                $$I = \\frac{1}{2} \\operatorname{arctg}\\left(\\frac{e^x}{2}\\right) + C$$
                <p><strong>Válasz:</strong> $\\int \\frac{1}{e^{x} + 4e^{-x}} \\, dx =$ <strong>$\\frac{1}{2}\\operatorname{arctg}\\left(\\frac{e^{x}}{2}\\right) + C$</strong> ($C \\in \\mathbb{R}$).</p>

                <hr>

                <p><strong>b) Az $\\int \\frac{2x + 3}{x^{2} - 4x} \\, dx$ integrál kiszámítása parciális törtekre bontással:</strong></p>
                <p>Alakítsuk szorzattá a nevezőt: $x^2 - 4x = x(x - 4)$. Mivel két különböző valós elsőfokú tényezőnk van, írjuk fel a parciális törtekre bontást:</p>
                $$\\frac{2x + 3}{x^2 - 4x} = \\frac{A}{x} + \\frac{B}{x - 4}$$
                <p>Szorozzuk meg az egyenlet mindkét oldalát $x(x - 4)$-gyel:</p>
                $$2x + 3 = A(x - 4) + Bx$$
                <p>Határozzuk meg az $A$ és $B$ együtthatókat a gyökhelyek behelyettesítésével:</p>
                <ul>
                    <li>$x = 4$ esetén: $2(4) + 3 = A(0) + 4B \\implies 11 = 4B \\implies B = \\frac{11}{4}$</li>
                    <li>$x = 0$ esetén: $2(0) + 3 = A(-4) + B(0) \\implies 3 = -4A \\implies A = -\\frac{3}{4}$</li>
                </ul>
                <p>Helyettesítsük vissza a kapott konstansokat az integrálba, és integráljunk tagonként:</p>
                $$\\int \\frac{2x + 3}{x^{2} - 4x} \\, dx = \\int \\left( -\\frac{3/4}{x} + \\frac{11/4}{x - 4} \\right) dx = -\\frac{3}{4} \\int \\frac{1}{x} \\, dx + \\frac{11}{4} \\int \\frac{1}{x - 4} \\, dx$$
                $$= -\\frac{3}{4}\\ln|x| + \\frac{11}{4}\\ln|x - 4| + C$$
                <p><strong>Válasz:</strong> $\\int \\frac{2x + 3}{x^{2} - 4x} \\, dx =$ <strong>$-\\frac{3}{4}\\ln|x| + \\frac{11}{4}\\ln|x - 4| + C$</strong> ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2025_01_28_kifejtos_b_1",
            category: "Differenciálszámítás",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "1. feladat – Lagrange-féle középértéktétel és az integrálszámítás első főtétele",
            points: "15 pont (5 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki a Lagrange-féle középértéktételt! (Bizonyítani nem kell.)</p>
                <p><strong>b)</strong> Mondja ki és igazolja az integrálszámítás első főtételét!</p>
            `,
            solutionHtml: `
                <p><strong>a) A Lagrange-féle középértéktétel:</strong></p>
                <p>Legyen $f : [a, b] \\to \\mathbb{R}$ egy olyan valós-valós függvény, amely:</p>
                <ol>
                    <li><strong>folytonos</strong> az $[a, b]$ zárt intervallumon, és</li>
                    <li><strong>differenciálható</strong> az $(a, b)$ nyílt intervallumon.</li>
                </ol>
                <p>Ekkor létezik legalább egy olyan $\\xi \\in (a, b)$ belső pont, amelyre teljesül:</p>
                $$f'(\\xi) = \\frac{f(b) - f(a)}{b - a}.$$
                <p><em>(Geometriai jelentése: van az intervallum belsejében olyan pont, ahol a görbe érintője párhuzamos a végpontokat összekötő szelővel.)</em></p>

                <hr>

                <p><strong>b) Az integrálszámítás első alaptétele (főtétele) és bizonyítása:</strong></p>
                <p><strong>Tétel (1. alak – azonos deriváltú függvények):</strong> Ha az $f, g : [a, b] \\to \\mathbb{R}$ függvények folytonosak az $[a, b]$ zárt intervallumon, differenciálhatóak az $(a, b)$ nyílt intervallumon, és minden $x \\in (a, b)$ pontban</p>
                $$f'(x) = g'(x),$$
                <p>akkor létezik olyan $C \\in \\mathbb{R}$ valós állandó, hogy minden $x \\in [a, b]$ esetén</p>
                $$f(x) = g(x) + C$$
                <p>(tehát $f$ és $g$ csak egy additív konstansban különböznek egymástól).</p>

                <p><strong>Segédtétel (2. alak – azonosan nulla deriváltú függvény):</strong> Ha egy $h : [a, b] \\to \\mathbb{R}$ függvény folytonos $[a, b]$-n, differenciálható $(a, b)$-n, és $h'(x) = 0$ minden $x \\in (a, b)$-re, akkor $h$ konstans a teljes $[a, b]$ intervallumon ($h(x) = C$ minden $x \\in [a, b]$-re).</p>

                <p><strong>Bizonyítás:</strong></p>
                <ol>
                    <li><strong>Először igazoljuk a segédtételt:</strong> Legyen $x_1, x_2 \\in [a, b]$ két tetszőleges különböző pont (feltehetjük, hogy $x_1 < x_2$). Ekkor a $h$ függvény az $[x_1, x_2] \\subseteq [a, b]$ részintervallumon is folytonos, és $(x_1, x_2)$-n differenciálható, így alkalmazható rá a Lagrange-féle középértéktétel: létezik olyan $\\xi \\in (x_1, x_2) \\subset (a, b)$, amelyre
                        $$h'(\\xi) = \\frac{h(x_2) - h(x_1)}{x_2 - x_1}.$$
                        Mivel a feltevés szerint $h'(\\xi) = 0$ és $x_2 - x_1 \\ne 0$, ebből $h(x_2) - h(x_1) = 0$, azaz $h(x_1) = h(x_2)$ következik minden $x_1, x_2 \\in [a, b]$-re. Tehát $h(x) \\equiv C$ konstans $[a, b]$-n.
                    </li>
                    <li><strong>Vezessük vissza erre az eredeti tételt:</strong> Definiáljuk a $h(x) := f(x) - g(x)$ különbségfüggvényt az $[a, b]$ intervallumon. Két folytonos, illetve differenciálható függvény különbségeként $h$ is folytonos $[a, b]$-n és differenciálható $(a, b)$-n, továbbá minden $x \\in (a, b)$ esetén:
                        $$h'(x) = f'(x) - g'(x) = 0.$$
                        Az előző lépés alapján $h(x) = C$ valamilyen $C \\in \\mathbb{R}$ állandóra minden $x \\in [a, b]$-re, vagyis $f(x) - g(x) = C \\implies$ <strong>$f(x) = g(x) + C$</strong>.
                    </li>
                </ol>
            `
        },
        {
            id: "2025_01_28_kifejtos_b_2",
            category: "Integrálszámítás",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2. feladat – Parciális integrálás formulája és a természetes logaritmus integrálja *",
            points: "12 pont* (4 + 8)",
            statementHtml: `
                <p><strong>a)</strong> Írja föl határozatlan integrálásra a parciális integrálás formuláját! (Bizonyítani nem kell.)</p>
                <p><strong>b)</strong> Számolja ki a következő határozatlan integrált!</p>
                $$\\int \\ln(x) \\, dx = ?$$
            `,
            solutionHtml: `
                <p><strong>a) A parciális integrálás formulája határozatlan integrálásra:</strong></p>
                <p>Ha az $u, v : I \\to \\mathbb{R}$ függvények egy $I$ nyílt intervallumon folytonosan differenciálhatóak ($u, v \\in C^1(I)$), akkor az $I$ intervallumon fennáll:</p>
                $$\\int u(x) \\cdot v'(x) \\, dx = u(x) \\cdot v(x) - \\int u'(x) \\cdot v(x) \\, dx$$

                <hr>

                <p><strong>b) Az $\\int \\ln(x) \\, dx$ határozatlan integrál kiszámítása ($x > 0$):</strong></p>
                <p>Tekintsük az integrandust $1 \\cdot \\ln(x)$ szorzatként, és alkalmazzuk a parciális integrálást a következő választással:</p>
                <ul>
                    <li>$u(x) = \\ln(x) \\implies u'(x) = \\frac{1}{x}$</li>
                    <li>$v'(x) = 1 \\implies v(x) = x$</li>
                </ul>
                <p>Helyettesítsük be a tagokat a formulába:</p>
                $$\\int \\ln(x) \\, dx = \\int 1 \\cdot \\ln(x) \\, dx = x \\ln(x) - \\int \\frac{1}{x} \\cdot x \\, dx = x \\ln(x) - \\int 1 \\, dx$$
                <p>Az $\\int 1 \\, dx = x + C$ alapintegrál felhasználásával:</p>
                $$= x \\ln(x) - x + C$$
                <p><strong>Válasz:</strong> $\\int \\ln(x) \\, dx =$ <strong>$x \\ln(x) - x + C$</strong> ($x > 0, \\ C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2025_01_28_kifejtos_b_3",
            category: "Integrálszámítás",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "3. feladat – Newton–Leibniz-tétel és trigonometrikus határozott integrál *",
            points: "12 pont* (4 + 8)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki a Newton–Leibniz-tételt! (Bizonyítani nem kell.)</p>
                <p><strong>b)</strong> Számolja ki a következő integrált!</p>
                $$\\int_{0}^{\\pi} \\cos^{2}(x) \\, dx = ?$$
            `,
            solutionHtml: `
                <p><strong>a) A Newton–Leibniz-tétel:</strong></p>
                <p>Legyen $f : [a, b] \\to \\mathbb{R}$ egy az $[a, b]$ zárt intervallumon Riemann-integrálható függvény ($f \\in R[a, b]$), és tegyük fel, hogy létezik az $f$ függvénynek az $[a, b]$ intervallumon primitív függvénye, azaz egy olyan $F : [a, b] \\to \\mathbb{R}$ differenciálható függvény, amelyre minden $x \\in [a, b]$ esetén</p>
                $$F'(x) = f(x).$$
                <p>Ekkor az $f$ függvény $[a, b]$-n vett határozott integrálja kiszámítható a primitív függvény végpontokban felvett értékeinek különbségeként:</p>
                $$\\int_{a}^{b} f(x) \\, dx = F(b) - F(a) = \\Bigl[ F(x) \\Bigr]_{a}^{b}.$$

                <hr>

                <p><strong>b) Az $\\int_{0}^{\\pi} \\cos^{2}(x) \\, dx$ határozott integrál kiszámítása:</strong></p>
                <p>Alkalmazzuk a $\\cos^2(x) = \\frac{1 + \\cos(2x)}{2}$ trigonometrikus félszög-azonosságot, hogy lineáris tagokra bontsuk az integrandust:</p>
                $$\\int_{0}^{\\pi} \\cos^{2}(x) \\, dx = \\int_{0}^{\\pi} \\frac{1 + \\cos(2x)}{2} \\, dx = \\frac{1}{2} \\int_{0}^{\\pi} \\bigl(1 + \\cos(2x)\\bigr) dx$$
                <p>Keressük meg az integrandus primitív függvényét (mivel $\\bigl(\\sin(2x)\\bigr)' = 2\\cos(2x)$, ezért $\\int \\cos(2x) \\, dx = \\frac{\\sin(2x)}{2}$):</p>
                $$= \\left[ \\frac{x}{2} + \\frac{\\sin(2x)}{4} \\right]_{0}^{\\pi}$$
                <p>Alkalmazzuk a Newton–Leibniz-formulát (behelyettesítve a $\\pi$ felső és a $0$ alsó határt):</p>
                $$= \\left( \\frac{\\pi}{2} + \\frac{\\sin(2\\pi)}{4} \\right) - \\left( \\frac{0}{2} + \\frac{\\sin(0)}{4} \\right)$$
                <p>Mivel $\\sin(2\\pi) = 0$ és $\\sin(0) = 0$, az eredmény:</p>
                $$= \\frac{\\pi}{2} + 0 - 0 = \\frac{\\pi}{2}$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\frac{\\pi}{2}$</strong>.</p>
            `
        },
        {
            id: "2025_01_28_kifejtos_b_4",
            category: "Integrálszámítás",
            year: "2025.01.28.",
            examNumber: 4,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "4. feladat – Exponenciális integrál helyettesítéssel és parciális törtekre bontás *",
            points: "16 pont* (8 + 8)",
            statementHtml: `
                <p>Határozza meg a következő határozatlan integrálokat!</p>
                <p><strong>a)</strong> $\\displaystyle \\int \\frac{1}{4e^{x} + e^{-x}} \\, dx = ?$ &nbsp; ($t = e^{x}$ helyettesítéssel!)</p>
                <p><strong>b)</strong> $\\displaystyle \\int \\frac{3x - 2}{x^{2} - 4x} \\, dx = ?$</p>
            `,
            solutionHtml: `
                <p><strong>a) Az $\\int \\frac{1}{4e^{x} + e^{-x}} \\, dx$ integrál kiszámítása a $t = e^x$ helyettesítéssel:</strong></p>
                <p>Vezessük be a megadott $t = e^x$ ($t > 0$) új változót, és fejezzük ki $x$-et, valamint a differenciált:</p>
                $$t = e^x \\implies x = \\ln(t) \\implies dx = \\frac{1}{t} \\, dt$$
                <p>Helyettesítsünk be az eredeti integrálba (kihasználva, hogy $e^{-x} = \\frac{1}{t}$):</p>
                $$I = \\int \\frac{1}{4e^{x} + e^{-x}} \\, dx = \\int \\frac{1}{4t + \\frac{1}{t}} \\cdot \\frac{1}{t} \\, dt = \\int \\frac{1}{4t^2 + 1} \\, dt = \\int \\frac{1}{(2t)^2 + 1} \\, dt$$
                <p>A láncszabály megfordításával (mivel $(2t)' = 2$, ezért egy $\\frac{1}{2}$-es szorzó lép be) alkalmazzuk az $\\int \\frac{1}{u^2 + 1} \\, du = \\operatorname{arctg}(u) + C$ alapintegrált:</p>
                $$I = \\frac{1}{2} \\operatorname{arctg}(2t) + C$$
                <p>Helyettesítsük vissza az eredeti $t = e^x$ változót:</p>
                $$I = \\frac{1}{2} \\operatorname{arctg}(2e^x) + C$$
                <p><strong>Válasz:</strong> $\\int \\frac{1}{4e^{x} + e^{-x}} \\, dx =$ <strong>$\\frac{1}{2}\\operatorname{arctg}(2e^{x}) + C$</strong> ($C \\in \\mathbb{R}$).</p>

                <hr>

                <p><strong>b) Az $\\int \\frac{3x - 2}{x^{2} - 4x} \\, dx$ integrál kiszámítása parciális törtekre bontással:</strong></p>
                <p>Alakítsuk szorzattá a nevezőt: $x^2 - 4x = x(x - 4)$. Mivel két különböző valós elsőfokú tényezőnk van, írjuk fel a parciális törtekre bontást:</p>
                $$\\frac{3x - 2}{x^2 - 4x} = \\frac{A}{x} + \\frac{B}{x - 4}$$
                <p>Szorozzuk meg az egyenlet mindkét oldalát $x(x - 4)$-gyel:</p>
                $$3x - 2 = A(x - 4) + Bx$$
                <p>Határozzuk meg az $A$ és $B$ együtthatókat a gyökhelyek behelyettesítésével:</p>
                <ul>
                    <li>$x = 4$ esetén: $3(4) - 2 = A(0) + 4B \\implies 10 = 4B \\implies B = \\frac{10}{4} = \\frac{5}{2}$</li>
                    <li>$x = 0$ esetén: $3(0) - 2 = A(-4) + B(0) \\implies -2 = -4A \\implies A = \\frac{1}{2}$</li>
                </ul>
                <p>Helyettesítsük vissza a kapott konstansokat az integrálba, és integráljunk tagonként:</p>
                $$\\int \\frac{3x - 2}{x^{2} - 4x} \\, dx = \\int \\left( \\frac{1/2}{x} + \\frac{5/2}{x - 4} \\right) dx = \\frac{1}{2} \\int \\frac{1}{x} \\, dx + \\frac{5}{2} \\int \\frac{1}{x - 4} \\, dx$$
                $$= \\frac{1}{2}\\ln|x| + \\frac{5}{2}\\ln|x - 4| + C$$
                <p><strong>Válasz:</strong> $\\int \\frac{3x - 2}{x^{2} - 4x} \\, dx =$ <strong>$\\frac{1}{2}\\ln|x| + \\frac{5}{2}\\ln|x - 4| + C$</strong> ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2024_12_16_kifejtos_a_1",
            category: "Differenciálszámítás",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "1. feladat – Konkavitás elégséges feltétele és konkáv intervallumok",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Adjon elégséges feltételt arra, hogy az $f: I \\to \\mathbb{R}$ függvény konkáv legyen az $I$ intervallumon!</p>
                <p><strong>b)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol az $f(x) = \\ln(x^{2} + 8x + 17)$ függvény konkáv!</p>
            `,
            solutionHtml: `
                <p><strong>a) Elégséges feltétel a konkavitásra:</strong></p>
                <p>Ha az $f: I \\to \\mathbb{R}$ függvény az $I$ intervallumon (vagy $I$ belsejében, miközben $I$-n folytonos) kétszer differenciálható, és minden $x \\in I$ (illetve $x \\in \\operatorname{int} I$) esetén</p>
                $$f''(x) \\le 0,$$
                <p>akkor az $f$ függvény <strong>konkáv az $I$ intervallumon</strong>.</p>

                <hr>

                <p><strong>b) A legbővebb konkáv intervallumok meghatározása:</strong></p>
                <p>Először vizsgáljuk meg a függvény értelmezési tartományát. Mivel a logaritmus argumentuma teljes négyzetté alakítható:</p>
                $$x^2 + 8x + 17 = (x + 4)^2 + 1 \\ge 1 > 0 \\quad \\forall x \\in \\mathbb{R},$$
                <p>ezért a függvény értelmezési tartománya a teljes valós számegyenes ($D_f = \\mathbb{R}$), és ott tetszőlegesen sokszor differenciálható.</p>
                <p>Számoljuk ki az első deriváltat az összetett függvény deriválási szabályával:</p>
                $$f'(x) = \\frac{2x + 8}{x^2 + 8x + 17}$$
                <p>Számoljuk ki a második deriváltat a hányadosszabály segítségével:</p>
                $$f''(x) = \\frac{2(x^2 + 8x + 17) - (2x + 8)(2x + 8)}{(x^2 + 8x + 17)^2} = \\frac{2x^2 + 16x + 34 - (4x^2 + 32x + 64)}{(x^2 + 8x + 17)^2}$$
                $$f''(x) = \\frac{-2x^2 - 16x - 30}{(x^2 + 8x + 17)^2} = \\frac{-2(x^2 + 8x + 15)}{(x^2 + 8x + 17)^2} = \\frac{-2(x + 3)(x + 5)}{(x^2 + 8x + 17)^2}$$
                <p>A második derivált zérushelyei $x_1 = -5$ és $x_2 = -3$. Mivel a nevező minden $x \\in \\mathbb{R}$-re szigorúan pozitív, $f''(x)$ előjelét a $-2(x + 3)(x + 5)$ számláló (egy lefelé nyíló parabola) határozza meg:</p>
                <ul>
                    <li>$x < -5$ esetén: $f''(x) < 0$ ($f$ konkáv),</li>
                    <li>$-5 < x < -3$ esetén: $f''(x) > 0$ ($f$ konvex),</li>
                    <li>$x > -3$ esetén: $f''(x) < 0$ ($f$ konkáv).</li>
                </ul>
                <p>Mivel $f$ folytonos a $-5$ és $-3$ végpontokban is, a konkavitás a végpontokra is kiterjed.</p>
                <p><strong>Válasz:</strong> Az $f$ függvény a <strong>$(-\\infty, -5]$</strong> és a <strong>$[-3, +\\infty)$</strong> intervallumokon konkáv (ezek a legbővebb konkáv intervallumok).</p>
            `
        },
        {
            id: "2024_12_16_kifejtos_a_2",
            category: "Integrálszámítás",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2. feladat – Parciális integrálás és az area koszinusz hiperbolikusz integrálja*",
            points: "16 pont* (7 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja a parciális integrálás módszerét!</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = \\operatorname{arch}(x)$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p><strong>a) A parciális integrálás tétele és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Legyenek $f, g: I \\to \\mathbb{R}$ differenciálható függvények az $I$ nyílt intervallumon. Ha az $f \\cdot g'$ függvénynek létezik primitív függvénye az $I$ intervallumon, akkor az $f' \\cdot g$ függvénynek is létezik primitív függvénye $I$-n, és fennáll a</p>
                $$\\int f'(x) g(x)\\,dx = f(x) g(x) - \\int f(x) g'(x)\\,dx$$
                <p>összefüggés.</p>
                <p><strong>Bizonyítás:</strong> Alkalmazzuk a szorzatfüggvény deriválási szabályát az $(f \\cdot g)$ függvényre minden $x \\in I$ pontban:</p>
                $$\\bigl(f(x)g(x)\\bigr)' = f'(x)g(x) + f(x)g'(x)$$
                <p>Rendezzük át az egyenletet az $f'(x)g(x)$ szorzatra:</p>
                $$f'(x)g(x) = \\bigl(f(x)g(x)\\bigr)' - f(x)g'(x)$$
                <p>Integráljuk az egyenlet mindkét oldalát (a határozatlan integrál linearitását felhasználva):</p>
                $$\\int f'(x)g(x)\\,dx = \\int \\bigl(f(x)g(x)\\bigr)'\\,dx - \\int f(x)g'(x)\\,dx = f(x)g(x) - \\int f(x)g'(x)\\,dx$$
                <p>Ezzel a tételt igazoltuk.</p>

                <hr>

                <p><strong>b) Az $f(x) = \\operatorname{arch}(x)$ határozatlan integrálja:</strong></p>
                <p>Az $\\operatorname{arch}(x)$ függvény értelmezési tartománya $[1, +\\infty)$, és az $(1, +\\infty)$ intervallumon differenciálható, deriváltja $\\bigl(\\operatorname{arch}(x)\\bigr)' = \\frac{1}{\\sqrt{x^2 - 1}}$.</p>
                <p>Alkalmazzuk a parciális integrálást az integrandus $1 \\cdot \\operatorname{arch}(x)$ alakjára az alábbi választással:</p>
                <ul>
                    <li>$u(x) = \\operatorname{arch}(x) \\implies u'(x) = \\frac{1}{\\sqrt{x^2 - 1}}$</li>
                    <li>$v'(x) = 1 \\implies v(x) = x$</li>
                </ul>
                <p>Ekkor:</p>
                $$\\int \\operatorname{arch}(x)\\,dx = \\int 1 \\cdot \\operatorname{arch}(x)\\,dx = x \\operatorname{arch}(x) - \\int \\frac{x}{\\sqrt{x^2 - 1}}\\,dx$$
                <p>A fennmaradó integrálban a számláló a nevező gyök alatti kifejezésének deriváltja ($2x$) konstansszorosa, ezért:</p>
                $$\\int \\frac{x}{\\sqrt{x^2 - 1}}\\,dx = \\frac{1}{2} \\int \\frac{2x}{\\sqrt{x^2 - 1}}\\,dx = \\frac{1}{2} \\cdot 2\\sqrt{x^2 - 1} = \\sqrt{x^2 - 1}$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int \\operatorname{arch}(x)\\,dx = \\mathbf{x \\operatorname{arch}(x) - \\sqrt{x^2 - 1} + C}$ ($x > 1$, $C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2024_12_16_kifejtos_a_3",
            category: "Integrálszámítás",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "3. feladat – Racionális törtfüggvény improprius integrálja*",
            points: "14 pont*",
            statementHtml: `
                <p>Számolja ki az</p>
                $$\\int_{1}^{\\infty} \\frac{2}{x^{2} + 5x + 4}\\,dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p>Bontsuk szorzattá a nevezőt: $x^2 + 5x + 4 = (x + 1)(x + 4)$. Mivel az integrálási tartomány $[1, +\\infty)$, a nevező nem tűnik el a tartományon.</p>
                <p>Alkalmazzuk a parciális törtekre bontás módszerét:</p>
                $$\\frac{2}{x^2 + 5x + 4} = \\frac{A}{x + 1} + \\frac{B}{x + 4}$$
                <p>Szorozzunk be $(x + 1)(x + 4)$-gyel:</p>
                $$2 = A(x + 4) + B(x + 1)$$
                <p>Helyettesítsük be a gyököket az együtthatók meghatározásához:</p>
                <ul>
                    <li>$x = -1$ esetén: $2 = 3A \\implies A = \\frac{2}{3}$</li>
                    <li>$x = -4$ esetén: $2 = -3B \\implies B = -\\frac{2}{3}$</li>
                </ul>
                <p>Így az integrandus alakja:</p>
                $$\\frac{2}{x^2 + 5x + 4} = \\frac{2}{3} \\left(\\frac{1}{x + 1} - \\frac{1}{x + 4}\\right)$$
                <p>Írjuk fel az improprius integrált határértékként:</p>
                $$\\int_{1}^{\\infty} \\frac{2}{x^{2} + 5x + 4}\\,dx = \\lim_{\\Omega \\to \\infty} \\int_{1}^{\\Omega} \\frac{2}{3} \\left(\\frac{1}{x + 1} - \\frac{1}{x + 4}\\right) dx = \\lim_{\\Omega \\to \\infty} \\frac{2}{3} \\Bigl[ \\ln(x + 1) - \\ln(x + 4) \\Bigr]_{1}^{\\Omega}$$
                <p>Vonjuk össze a logaritmusokat, majd helyettesítsük be a határokat ($x \\ge 1$ miatt az argumentumok pozitívak):</p>
                $$= \\lim_{\\Omega \\to \\infty} \\frac{2}{3} \\left[ \\ln\\frac{x + 1}{x + 4} \\right]_{1}^{\\Omega} = \\lim_{\\Omega \\to \\infty} \\frac{2}{3} \\left( \\ln\\frac{\\Omega + 1}{\\Omega + 4} - \\ln\\frac{2}{5} \\right)$$
                <p>Mivel $\\lim_{\\Omega \\to \\infty} \\frac{\\Omega + 1}{\\Omega + 4} = 1$, és a természetes logaritmus folytonos az $1$-ben ($\\ln 1 = 0$):</p>
                $$= \\frac{2}{3} \\left( \\ln 1 - \\ln\\frac{2}{5} \\right) = \\frac{2}{3} \\left( 0 + \\ln\\frac{5}{2} \\right) = \\frac{2}{3} \\ln\\frac{5}{2}$$
                <p><strong>Válasz:</strong> Az improprius integrál konvergens, értéke <strong>$\\frac{2}{3}\\ln\\frac{5}{2}$</strong>.</p>
            `
        },
        {
            id: "2024_12_16_kifejtos_a_4",
            category: "Integrálszámítás",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "4. feladat – Az integrálszámítás második alaptétele és integrálfüggvény deriválása*",
            points: "10 pont* (6 + 4)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki az integrálszámítás második alaptételét!</p>
                <p><strong>b)</strong> Számolja ki az $F(x) = \\int_{2}^{x} e^{t^{3}}\\,dt$ függvény deriváltját!</p>
            `,
            solutionHtml: `
                <p><strong>a) Az integrálszámítás második alaptétele:</strong></p>
                <p>Legyen az $f: [a, b] \\to \\mathbb{R}$ függvény integrálható az $[a, b]$ intervallumon ($f \\in R_{[a, b]}$), és definiáljuk az $F: [a, b] \\to \\mathbb{R}$ integrálfüggvényt a következőképpen:</p>
                $$F(x) = \\int_{a}^{x} f(t)\\,dt \\qquad (x \\in [a, b]).$$
                <p>Ekkor igazak az alábbi állítások:</p>
                <ol>
                    <li>Az $F$ integrálfüggvény <strong>folytonos</strong> a teljes $[a, b]$ intervallumon.</li>
                    <li>Ha $f$ folytonos egy $x_0 \\in (a, b)$ pontban, akkor $F$ <strong>differenciálható</strong> az $x_0$ pontban, és deriváltja:
                    $$F'(x_0) = f(x_0).$$</li>
                </ol>

                <hr>

                <p><strong>b) Az $F(x) = \\int_{2}^{x} e^{t^{3}}\\,dt$ függvény deriválása:</strong></p>
                <p>Az $f(t) = e^{t^3}$ függvény folytonos függvények kompozíciójaként az egész valós számegyenesen ($\\mathbb{R}$-en) folytonos, így bármely korlátos, zárt intervallumon integrálható is.</p>
                <p>Alkalmazva az integrálszámítás második alaptételét minden $x \\in \\mathbb{R}$ pontra:</p>
                $$F'(x) = e^{x^3}$$
                <p><strong>Válasz:</strong> $F'(x) = \\mathbf{e^{x^{3}}}$ minden $x \\in \\mathbb{R}$ esetén.</p>
            `
        },
        {
            id: "2024_12_16_kifejtos_b_1",
            category: "Differenciálszámítás",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "1. feladat – Konvexitás elégséges feltétele és konvex intervallumok",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Adjon elégséges feltételt arra, hogy az $f: I \\to \\mathbb{R}$ függvény konvex legyen az $I$ intervallumon!</p>
                <p><strong>b)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol az $f(x) = \\ln(x^{2} + 8x + 17)$ függvény konvex!</p>
            `,
            solutionHtml: `
                <p><strong>a) Elégséges feltétel a konvexitásra:</strong></p>
                <p>Ha az $f: I \\to \\mathbb{R}$ függvény az $I$ intervallumon (vagy $I$ belsejében, miközben $I$-n folytonos) kétszer differenciálható, és minden $x \\in I$ (illetve $x \\in \\operatorname{int} I$) esetén</p>
                $$f''(x) \\ge 0,$$
                <p>akkor az $f$ függvény <strong>konvex az $I$ intervallumon</strong>.</p>

                <hr>

                <p><strong>b) A legbővebb konvex intervallum meghatározása:</strong></p>
                <p>Vizsgáljuk meg az értelmezési tartományt: mivel</p>
                $$x^2 + 8x + 17 = (x + 4)^2 + 1 \\ge 1 > 0 \\quad \\forall x \\in \\mathbb{R},$$
                <p>a függvény egész $\\mathbb{R}$-en értelmezett és tetszőlegesen sokszor differenciálható.</p>
                <p>Számoljuk ki az első deriváltat:</p>
                $$f'(x) = \\frac{2x + 8}{x^2 + 8x + 17}$$
                <p>Számoljuk ki a második deriváltat a hányadosszabállyal:</p>
                $$f''(x) = \\frac{2(x^2 + 8x + 17) - (2x + 8)^2}{(x^2 + 8x + 17)^2} = \\frac{2x^2 + 16x + 34 - (4x^2 + 32x + 64)}{(x^2 + 8x + 17)^2}$$
                $$f''(x) = \\frac{-2x^2 - 16x - 30}{(x^2 + 8x + 17)^2} = \\frac{-2(x^2 + 8x + 15)}{(x^2 + 8x + 17)^2} = \\frac{-2(x + 3)(x + 5)}{(x^2 + 8x + 17)^2}$$
                <p>A második derivált zérushelyei $x_1 = -5$ és $x_2 = -3$. Mivel a nevező minden $x \\in \\mathbb{R}$-re szigorúan pozitív, $f''(x)$ előjelét a $-2(x + 3)(x + 5)$ számláló (lefelé nyíló parabola) szabja meg:</p>
                <ul>
                    <li>$x < -5$ esetén: $f''(x) < 0$ ($f$ konkáv),</li>
                    <li>$-5 < x < -3$ esetén: $f''(x) > 0$ ($f$ konvex),</li>
                    <li>$x > -3$ esetén: $f''(x) < 0$ ($f$ konkáv).</li>
                </ul>
                <p>Mivel $f$ folytonos a $-5$ és $-3$ végpontokban is, a konvexitás a végpontokra is kiterjed.</p>
                <p><strong>Válasz:</strong> Az $f$ függvény egyetlen legbővebb intervallumon konvex, ez pedig a <strong>$[-5, -3]$</strong> intervallum.</p>
            `
        },
        {
            id: "2024_12_16_kifejtos_b_2",
            category: "Integrálszámítás",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2. feladat – Parciális integrálás és az area szinusz hiperbolikusz integrálja*",
            points: "16 pont* (7 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja a parciális integrálás módszerét!</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = \\operatorname{arsh}(x)$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p><strong>a) A parciális integrálás tétele és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Legyenek $f, g: I \\to \\mathbb{R}$ differenciálható függvények az $I$ nyílt intervallumon. Ha az $f \\cdot g'$ függvénynek létezik primitív függvénye az $I$ intervallumon, akkor az $f' \\cdot g$ függvénynek is létezik primitív függvénye $I$-n, és fennáll a</p>
                $$\\int f'(x) g(x)\\,dx = f(x) g(x) - \\int f(x) g'(x)\\,dx$$
                <p>összefüggés.</p>
                <p><strong>Bizonyítás:</strong> Alkalmazzuk a szorzatfüggvény deriválási szabályát az $(f \\cdot g)$ függvényre minden $x \\in I$ pontban:</p>
                $$\\bigl(f(x)g(x)\\bigr)' = f'(x)g(x) + f(x)g'(x)$$
                <p>Rendezzük át az egyenletet az $f'(x)g(x)$ tagra:</p>
                $$f'(x)g(x) = \\bigl(f(x)g(x)\\bigr)' - f(x)g'(x)$$
                <p>Integráljuk az egyenlet mindkét oldalát (a határozatlan integrál linearitását kihasználva):</p>
                $$\\int f'(x)g(x)\\,dx = \\int \\bigl(f(x)g(x)\\bigr)'\\,dx - \\int f(x)g'(x)\\,dx = f(x)g(x) - \\int f(x)g'(x)\\,dx$$
                <p>Ezzel a tételt igazoltuk.</p>

                <hr>

                <p><strong>b) Az $f(x) = \\operatorname{arsh}(x)$ határozatlan integrálja:</strong></p>
                <p>Az $\\operatorname{arsh}(x)$ függvény egész $\\mathbb{R}$-en értelmezett és differenciálható, deriváltja $\\bigl(\\operatorname{arsh}(x)\\bigr)' = \\frac{1}{\\sqrt{x^2 + 1}}$.</p>
                <p>Alkalmazzuk a parciális integrálást az integrandus $1 \\cdot \\operatorname{arsh}(x)$ alakjára az alábbi választással:</p>
                <ul>
                    <li>$u(x) = \\operatorname{arsh}(x) \\implies u'(x) = \\frac{1}{\\sqrt{x^2 + 1}}$</li>
                    <li>$v'(x) = 1 \\implies v(x) = x$</li>
                </ul>
                <p>Ekkor:</p>
                $$\\int \\operatorname{arsh}(x)\\,dx = \\int 1 \\cdot \\operatorname{arsh}(x)\\,dx = x \\operatorname{arsh}(x) - \\int \\frac{x}{\\sqrt{x^2 + 1}}\\,dx$$
                <p>A fennmaradó integrálban a számláló a nevező gyök alatti kifejezésének deriváltja ($2x$) konstansszorosa, ezért:</p>
                $$\\int \\frac{x}{\\sqrt{x^2 + 1}}\\,dx = \\frac{1}{2} \\int \\frac{2x}{\\sqrt{x^2 + 1}}\\,dx = \\frac{1}{2} \\cdot 2\\sqrt{x^2 + 1} = \\sqrt{x^2 + 1}$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int \\operatorname{arsh}(x)\\,dx = \\mathbf{x \\operatorname{arsh}(x) - \\sqrt{x^2 + 1} + C}$ ($x \\in \\mathbb{R}$, $C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2024_12_16_kifejtos_b_3",
            category: "Integrálszámítás",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "3. feladat – Racionális törtfüggvény improprius integrálja*",
            points: "14 pont*",
            statementHtml: `
                <p>Számolja ki az</p>
                $$\\int_{1}^{\\infty} \\frac{2}{x^{2} + 4x + 3}\\,dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p>Bontsuk szorzattá a nevezőt: $x^2 + 4x + 3 = (x + 1)(x + 3)$. Mivel az integrálási tartomány $[1, +\\infty)$, a nevező sehol sem lesz nulla a tartományon.</p>
                <p>Alkalmazzuk a parciális törtekre bontás módszerét:</p>
                $$\\frac{2}{x^2 + 4x + 3} = \\frac{A}{x + 1} + \\frac{B}{x + 3}$$
                <p>Szorozzunk be $(x + 1)(x + 3)$-mal:</p>
                $$2 = A(x + 3) + B(x + 1)$$
                <p>Helyettesítsük be a gyököket az együtthatók meghatározásához:</p>
                <ul>
                    <li>$x = -1$ esetén: $2 = 2A \\implies A = 1$</li>
                    <li>$x = -3$ esetén: $2 = -2B \\implies B = -1$</li>
                </ul>
                <p>Így az integrandus alakja:</p>
                $$\\frac{2}{x^2 + 4x + 3} = \\frac{1}{x + 1} - \\frac{1}{x + 3}$$
                <p>Írjuk fel az improprius integrált határértékként:</p>
                $$\\int_{1}^{\\infty} \\frac{2}{x^{2} + 4x + 3}\\,dx = \\lim_{\\Omega \\to \\infty} \\int_{1}^{\\Omega} \\left(\\frac{1}{x + 1} - \\frac{1}{x + 3}\\right) dx = \\lim_{\\Omega \\to \\infty} \\Bigl[ \\ln(x + 1) - \\ln(x + 3) \\Bigr]_{1}^{\\Omega}$$
                <p>Vonjuk össze a logaritmusokat, majd helyettesítsük be a határokat ($x \\ge 1$ miatt az argumentumok pozitívak):</p>
                $$= \\lim_{\\Omega \\to \\infty} \\left[ \\ln\\frac{x + 1}{x + 3} \\right]_{1}^{\\Omega} = \\lim_{\\Omega \\to \\infty} \\left( \\ln\\frac{\\Omega + 1}{\\Omega + 3} - \\ln\\frac{2}{4} \\right)$$
                <p>Mivel $\\lim_{\\Omega \\to \\infty} \\frac{\\Omega + 1}{\\Omega + 3} = 1$, és $\\ln 1 = 0$, továbbá $\\ln\\frac{2}{4} = \\ln\\frac{1}{2} = -\\ln 2$:</p>
                $$= \\ln 1 - \\ln\\frac{1}{2} = 0 - (-\\ln 2) = \\ln 2$$
                <p><strong>Válasz:</strong> Az improprius integrál konvergens, értéke <strong>$\\ln 2$</strong>.</p>
            `
        },
        {
            id: "2024_12_16_kifejtos_b_4",
            category: "Integrálszámítás",
            year: "2024.12.16.",
            examNumber: 1,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "4. feladat – Az integrálszámítás második alaptétele és integrálfüggvény deriválása*",
            points: "10 pont* (6 + 4)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki az integrálszámítás második alaptételét!</p>
                <p><strong>b)</strong> Számolja ki az $F(x) = \\int_{3}^{x} e^{t^{2}}\\,dt$ függvény deriváltját!</p>
            `,
            solutionHtml: `
                <p><strong>a) Az integrálszámítás második alaptétele:</strong></p>
                <p>Legyen az $f: [a, b] \\to \\mathbb{R}$ függvény integrálható az $[a, b]$ intervallumon ($f \\in R_{[a, b]}$), és definiáljuk az $F: [a, b] \\to \\mathbb{R}$ integrálfüggvényt a következőképpen:</p>
                $$F(x) = \\int_{a}^{x} f(t)\\,dt \\qquad (x \\in [a, b]).$$
                <p>Ekkor igazak az alábbi állítások:</p>
                <ol>
                    <li>Az $F$ integrálfüggvény <strong>folytonos</strong> a teljes $[a, b]$ intervallumon.</li>
                    <li>Ha $f$ folytonos egy $x_0 \\in (a, b)$ pontban, akkor $F$ <strong>differenciálható</strong> az $x_0$ pontban, és deriváltja:
                    $$F'(x_0) = f(x_0).$$</li>
                </ol>

                <hr>

                <p><strong>b) Az $F(x) = \\int_{3}^{x} e^{t^{2}}\\,dt$ függvény deriválása:</strong></p>
                <p>Az $f(t) = e^{t^2}$ függvény folytonos függvények kompozíciójaként az egész valós számegyenesen ($\\mathbb{R}$-en) folytonos, így bármely korlátos, zárt intervallumon integrálható is.</p>
                <p>Alkalmazva az integrálszámítás második alaptételét minden $x \\in \\mathbb{R}$ pontra:</p>
                $$F'(x) = e^{x^2}$$
                <p><strong>Válasz:</strong> $F'(x) = \\mathbf{e^{x^{2}}}$ minden $x \\in \\mathbb{R}$ esetén.</p>
            `
        },
        {
            id: "2024_01_07_kifejtos_a_1",
            category: "Sorozatok",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "1. feladat – Monoton sorozatok konvergenciája és rekurzív sorozat határértéke",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Milyen kapcsolat van egy sorozat monotonitása, korlátossága és konvergenciája között? (Mondja ki a tanult tételt!)</p>
                <p><strong>b)</strong> Igazolja, hogy az $a_{0} = 5$, $a_{n+1} = 8 - \\frac{12}{a_{n}}$ rekurzióval adott sorozat minden elemére teljesül, hogy $2 \\le a_{n} \\le 6$, és adja meg a sorozat határértékét, ha létezik!</p>
            `,
            solutionHtml: `
                <p><strong>a) Monoton sorozatok konvergenciájának tétele:</strong></p>
                <p>Ha egy valós számsorozat <strong>monoton és korlátos</strong>, akkor <strong>konvergens</strong>. (Pontosabban: egy monoton növekvő sorozat pontosan akkor konvergens, ha felülről korlátos, és ekkor a határértéke a sorozat elemeinek szuprémuma; egy monoton csökkenő sorozat pedig pontosan akkor konvergens, ha alulról korlátos, és ekkor a határértéke a sorozat elemeinek infimuma.)</p>

                <hr>

                <p><strong>b) Korlátosság, monotonitás és határérték igazolása:</strong></p>
                <p><strong>1. Korlátosság igazolása teljes indukcióval ($2 \\le a_n \\le 6$ minden $n \\in \\mathbb{N}$-re):</strong></p>
                <ul>
                    <li><strong>Alaplépés ($n = 0$):</strong> Mivel $a_0 = 5$, nyilvánvalóan igaz, hogy $2 \\le 5 \\le 6$.</li>
                    <li><strong>Indukciós feltevés és lépés:</strong> Tegyük fel, hogy valamely $n \\in \\mathbb{N}$ indexre $2 \\le a_n \\le 6$. Ekkor a reciprok képzésével (mivel minden tag pozitív, a relációjelek megfordulnak):
                    $$\\frac{1}{2} \\ge \\frac{1}{a_n} \\ge \\frac{1}{6}$$
                    Szorozzuk meg az egyenlőtlenség-láncot $(-12)$-vel (a relációjelek ismét megfordulnak):
                    $$-6 \\le -\\frac{12}{a_n} \\le -2$$
                    Adjunk minden oldalhoz $8$-at:
                    $$2 \\le 8 - \\frac{12}{a_n} \\le 6 \\implies 2 \\le a_{n+1} \\le 6.$$</li>
                </ul>
                <p>A teljes indukció elve alapján a sorozat minden elemére teljesül, hogy $2 \\le a_n \\le 6$, tehát a sorozat korlátos.</p>

                <p><strong>2. Monotonitás igazolása:</strong></p>
                <p>Vizsgáljuk meg a sorozat szomszédos elemeinek különbségét minden $n \\in \\mathbb{N}$ esetén:</p>
                $$a_{n+1} - a_n = 8 - \\frac{12}{a_n} - a_n = \\frac{-a_n^2 + 8a_n - 12}{a_n} = -\\frac{(a_n - 2)(a_n - 6)}{a_n}$$
                <p>Mivel korábban igazoltuk, hogy minden $n$-re $2 \\le a_n \\le 6$ (és így $a_n > 0$), ezért $(a_n - 2) \\ge 0$ és $(a_n - 6) \\le 0$, így szorzatuk $\\le 0$. A negatív előjel miatt:</p>
                $$a_{n+1} - a_n \\ge 0 \\implies a_{n+1} \\ge a_n \\quad \\forall n \\in \\mathbb{N}.$$
                <p>A sorozat tehát <strong>monoton növekvő</strong>.</p>

                <p><strong>3. Határérték meghatározása:</strong></p>
                <p>Mivel a $(a_n)$ sorozat monoton és korlátos, az a) részben kimondott tétel szerint konvergens. Jelölje a határértékét $A = \\lim_{n \\to \\infty} a_n$. A rekurziós összefüggés mindkét oldalán határértéket véve ($A \\ne 0$, mert $2 \\le A \\le 6$):</p>
                $$A = 8 - \\frac{12}{A} \\implies A^2 - 8A + 12 = 0 \\implies (A - 2)(A - 6) = 0$$
                <p>Az egyenlet gyökei $A_1 = 2$ és $A_2 = 6$. Mivel a sorozat monoton növekvő és $a_0 = 5$, minden $n$-re $a_n \\ge 5$, így a határérték is legalább $5$.</p>
                <p><strong>Válasz:</strong> A sorozat konvergens, és a határértéke <strong>$\\lim_{n \\to \\infty} a_n = 6$</strong>.</p>
            `
        },
        {
            id: "2024_01_07_kifejtos_a_2",
            category: "Integrálszámítás",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2. feladat – Az integrálszámítás első alaptétele és trigonometrikus integrál*",
            points: "16 pont* (7 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja az integrálszámítás első alaptételét!</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = \\sin^{3}(x)$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p><strong>a) Az integrálszámítás első alaptétele és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Ha az $f: [a, b] \\to \\mathbb{R}$ függvény folytonos az $[a, b]$ intervallumon, differenciálható a $(a, b)$ nyílt intervallumon, és minden $x \\in (a, b)$ esetén $f'(x) = 0$, akkor $f$ konstans a teljes $[a, b]$ intervallumon, azaz létezik olyan $c \\in \\mathbb{R}$, hogy $f(x) = c$ minden $x \\in [a, b]$-re. (Következmény: ha két függvény deriváltja megegyezik egy intervallumon, akkor azok csak egy additív konstansban térnek el egymástól.)</p>
                <p><strong>Bizonyítás:</strong> Tegyük fel indirekt módon, hogy az állítás nem igaz, azaz léteznek olyan $x_1, x_2 \\in [a, b]$ pontok ($x_1 < x_2$), amelyekre $f(x_1) \\ne f(x_2)$. Mivel $f$ az $[x_1, x_2]$ részintervallumon is folytonos és $(x_1, x_2)$-n differenciálható, alkalmazható rá a Lagrange-féle középértéktétel: létezik olyan $x_0 \\in (x_1, x_2)$ pont, amelyre</p>
                $$f'(x_0) = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}.$$
                <p>Mivel $f(x_1) \\ne f(x_2)$, a tört számlálója nem nulla, így $f'(x_0) \\ne 0$. Ez azonban ellentmond annak a feltevésnek, hogy $f'(x) = 0$ minden $x \\in (a, b)$ pontban. Tehát $f(x_1) = f(x_2)$ minden $x_1, x_2 \\in [a, b]$-re, vagyis $f$ konstans.</p>

                <hr>

                <p><strong>b) Az $f(x) = \\sin^{3}(x)$ határozatlan integráljának kiszámítása:</strong></p>
                <p>Alakítsuk át az integrandust a $\\sin^2 x + \\cos^2 x = 1$ trigonometrikus azonosság felhasználásával:</p>
                $$\\sin^3(x) = \\sin(x) \\cdot \\sin^2(x) = \\sin(x)\\bigl(1 - \\cos^2(x)\\bigr) = \\sin(x) - \\sin(x)\\cos^2(x)$$
                <p>Integráljuk tagonként a linearitás alapján:</p>
                $$\\int \\sin^3(x)\\,dx = \\int \\sin(x)\\,dx - \\int \\cos^2(x) \\cdot \\sin(x)\\,dx$$
                <p>A második integrálban vegyük észre, hogy $(\\cos x)' = -\\sin x$, így a $u = \\cos x$ helyettesítéssel (vagy a láncszabály megfordításával):</p>
                $$-\\int \\cos^2(x) \\cdot \\sin(x)\\,dx = \\int \\cos^2(x) \\cdot (\\cos x)'\\,dx = \\frac{\\cos^3(x)}{3}$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int \\sin^{3}(x)\\,dx = \\mathbf{-\\cos(x) + \\frac{\\cos^{3}(x)}{3} + C}$ ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2024_01_07_kifejtos_a_3",
            category: "Integrálszámítás",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "3. feladat – Helyettesítéses integrálás határozott integrálra*",
            points: "14 pont* (4 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a helyettesítéses integrálás módszerét határozott integrálra!</p>
                <p><strong>b)</strong> Megfelelő helyettesítéssel számolja ki az</p>
                $$\\int_{0}^{\\ln 5} \\frac{e^{x}}{e^{2x} + 1}\\,dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) Helyettesítéses integrálás tétele határozott integrálra:</strong></p>
                <p>Legyen $f: [a, b] \\to \\mathbb{R}$ folytonos függvény, és legyen $\\varphi: [\\alpha, \\beta] \\to [a, b]$ egy folytonosan differenciálható, szigorúan monoton (invertálható) függvény úgy, hogy $\\varphi(\\alpha) = a$ és $\\varphi(\\beta) = b$. Ekkor az $x = \\varphi(t)$ helyettesítéssel:</p>
                $$\\int_{a}^{b} f(x)\\,dx = \\int_{\\alpha}^{\\beta} f\\bigl(\\varphi(t)\\bigr)\\varphi'(t)\\,dt = \\int_{\\varphi^{-1}(a)}^{\\varphi^{-1}(b)} f\\bigl(\\varphi(t)\\bigr)\\varphi'(t)\\,dt.$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása:</strong></p>
                <p>Alkalmazzuk a $t = e^x$ helyettesítést! Ebből kifejezve $x$-et: $x = \\varphi(t) = \\ln t$, amely szigorúan monoton növekvő és folytonosan differenciálható a pozitív valós számokon, deriváltja pedig:</p>
                $$\\varphi'(t) = \\frac{1}{t} \\qquad (dx = \\frac{1}{t}\\,dt).$$
                <p>Számítsuk át az integrálási határokat az új $t$ változóra:</p>
                <ul>
                    <li>Alsó határ: $x = 0 \\implies t = e^0 = 1$,</li>
                    <li>Felső határ: $x = \\ln 5 \\implies t = e^{\\ln 5} = 5$.</li>
                </ul>
                <p>Helyettesítsük be ezeket az integrálba ($e^{2x} = (e^x)^2 = t^2$):</p>
                $$\\int_{0}^{\\ln 5} \\frac{e^{x}}{e^{2x} + 1}\\,dx = \\int_{1}^{5} \\frac{t}{t^2 + 1} \\cdot \\frac{1}{t}\\,dt = \\int_{1}^{5} \\frac{1}{t^2 + 1}\\,dt$$
                <p>Mivel $\\frac{1}{t^2 + 1}$ primitív függvénye az $\\operatorname{arctg}(t)$, a Newton–Leibniz-formula alapján:</p>
                $$\\int_{1}^{5} \\frac{1}{t^2 + 1}\\,dt = \\Bigl[ \\operatorname{arctg}(t) \\Bigr]_{1}^{5} = \\operatorname{arctg}(5) - \\operatorname{arctg}(1) = \\operatorname{arctg}(5) - \\frac{\\pi}{4}$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\operatorname{arctg}(5) - \\frac{\\pi}{4}$</strong> (vagy $\\operatorname{arctg}(5) - \\operatorname{arctg}(1)$).</p>
            `
        },
        {
            id: "2024_01_07_kifejtos_a_4",
            category: "Integrálszámítás",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "4. feladat – Másodfajú improprius integrál konvergenciája és kiszámítása*",
            points: "10 pont* (2 + 8)",
            statementHtml: `
                <p><strong>a)</strong> Milyen $\\alpha > 0$ esetén konvergens az $\\int_{0}^{1} \\frac{1}{x^{\\alpha}}\\,dx$ integrál? (Mondja ki a tanult állítást!)</p>
                <p><strong>b)</strong> Mennyi $\\int_{2}^{6} \\frac{1}{\\sqrt{x - 2}}\\,dx$?</p>
            `,
            solutionHtml: `
                <p><strong>a) Konvergenciakritérium:</strong></p>
                <p>Az $\\int_{0}^{1} \\frac{1}{x^{\\alpha}}\\,dx$ (nullában szinguláris, másodfajú) improprius integrál pontosan akkor konvergens, ha</p>
                $$\\mathbf{0 < \\alpha < 1}.$$

                <hr>

                <p><strong>b) Az improprius integrál kiszámítása:</strong></p>
                <p>Az $f(x) = \\frac{1}{\\sqrt{x - 2}} = (x - 2)^{-1/2}$ függvény nem korlátos a $[2, 6]$ intervallumon, mert az $x = 2$ alsó határban szingularitása van ($\\lim_{x \\to 2^+} \\frac{1}{\\sqrt{x - 2}} = +\\infty$). Ezért másodfajú improprius integrálról van szó, amelyet jobb oldali határértékként értelmezünk:</p>
                $$\\int_{2}^{6} \\frac{1}{\\sqrt{x - 2}}\\,dx = \\lim_{\\varepsilon \\to 0^+} \\int_{2 + \\varepsilon}^{6} (x - 2)^{-1/2}\\,dx$$
                <p>Határozzuk meg az integrandus egy primitív függvényét: $\\int (x - 2)^{-1/2}\\,dx = \\frac{(x - 2)^{1/2}}{1/2} = 2\\sqrt{x - 2}$. Helyettesítsük be a határokat:</p>
                $$= \\lim_{\\varepsilon \\to 0^+} \\Bigl[ 2\\sqrt{x - 2} \\Bigr]_{2 + \\varepsilon}^{6} = \\lim_{\\varepsilon \\to 0^+} \\bigl( 2\\sqrt{6 - 2} - 2\\sqrt{(2 + \\varepsilon) - 2} \\bigr)$$
                $$= \\lim_{\\varepsilon \\to 0^+} \\bigl( 2\\sqrt{4} - 2\\sqrt{\\varepsilon} \\bigr) = 2 \\cdot 2 - 2 \\cdot 0 = 4$$
                <p><strong>Válasz:</strong> Az improprius integrál konvergens, értéke <strong>$4$</strong>.</p>
            `
        },
        {
            id: "2024_01_07_kifejtos_b_1",
            category: "Sorozatok",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "1. feladat – Monoton sorozatok konvergenciája és rekurzív sorozat határértéke",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Milyen kapcsolat van egy sorozat monotonitása, korlátossága és konvergenciája között? (Mondja ki a tanult tételt!)</p>
                <p><strong>b)</strong> Igazolja, hogy az $a_{0} = 4$, $a_{n+1} = 8 - \\frac{15}{a_{n}}$ rekurzióval adott sorozat minden elemére teljesül, hogy $3 \\le a_{n} \\le 5$, és adja meg a sorozat határértékét, ha létezik!</p>
            `,
            solutionHtml: `
                <p><strong>a) Monoton sorozatok konvergenciájának tétele:</strong></p>
                <p>Ha egy valós számsorozat <strong>monoton és korlátos</strong>, akkor <strong>konvergens</strong>. (Pontosabban: egy monoton növekvő sorozat pontosan akkor konvergens, ha felülről korlátos, és ekkor a határértéke a sorozat elemeinek szuprémuma; egy monoton csökkenő sorozat pedig pontosan akkor konvergens, ha alulról korlátos, és ekkor a határértéke a sorozat elemeinek infimuma.)</p>

                <hr>

                <p><strong>b) Korlátosság, monotonitás és határérték igazolása:</strong></p>
                <p><strong>1. Korlátosság igazolása teljes indukcióval ($3 \\le a_n \\le 5$ minden $n \\in \\mathbb{N}$-re):</strong></p>
                <ul>
                    <li><strong>Alaplépés ($n = 0$):</strong> Mivel $a_0 = 4$, nyilvánvalóan igaz, hogy $3 \\le 4 \\le 5$.</li>
                    <li><strong>Indukciós feltevés és lépés:</strong> Tegyük fel, hogy valamely $n \\in \\mathbb{N}$ indexre $3 \\le a_n \\le 5$. Ekkor a reciprok képzésével (mivel minden tag pozitív, a relációjelek megfordulnak):
                    $$\\frac{1}{3} \\ge \\frac{1}{a_n} \\ge \\frac{1}{5}$$
                    Szorozzuk meg az egyenlőtlenség-láncot $(-15)$-tel (a relációjelek ismét megfordulnak):
                    $$-5 \\le -\\frac{15}{a_n} \\le -3$$
                    Adjunk minden oldalhoz $8$-at:
                    $$3 \\le 8 - \\frac{15}{a_n} \\le 5 \\implies 3 \\le a_{n+1} \\le 5.$$</li>
                </ul>
                <p>A teljes indukció elve alapján a sorozat minden elemére teljesül, hogy $3 \\le a_n \\le 5$, tehát a sorozat korlátos.</p>

                <p><strong>2. Monotonitás igazolása:</strong></p>
                <p>Vizsgáljuk meg a sorozat szomszédos elemeinek különbségét minden $n \\in \\mathbb{N}$ esetén:</p>
                $$a_{n+1} - a_n = 8 - \\frac{15}{a_n} - a_n = \\frac{-a_n^2 + 8a_n - 15}{a_n} = -\\frac{(a_n - 3)(a_n - 5)}{a_n}$$
                <p>Mivel korábban igazoltuk, hogy minden $n$-re $3 \\le a_n \\le 5$ (és így $a_n > 0$), ezért $(a_n - 3) \\ge 0$ és $(a_n - 5) \\le 0$, így szorzatuk $\\le 0$. A negatív előjel miatt:</p>
                $$a_{n+1} - a_n \\ge 0 \\implies a_{n+1} \\ge a_n \\quad \\forall n \\in \\mathbb{N}.$$
                <p>A sorozat tehát <strong>monoton növekvő</strong>.</p>

                <p><strong>3. Határérték meghatározása:</strong></p>
                <p>Mivel a $(a_n)$ sorozat monoton és korlátos, az a) részben kimondott tétel szerint konvergens. Jelölje a határértékét $A = \\lim_{n \\to \\infty} a_n$. A rekurziós összefüggés mindkét oldalán határértéket véve ($A \\ne 0$, mert $3 \\le A \\le 5$):</p>
                $$A = 8 - \\frac{15}{A} \\implies A^2 - 8A + 15 = 0 \\implies (A - 3)(A - 5) = 0$$
                <p>Az egyenlet gyökei $A_1 = 3$ és $A_2 = 5$. Mivel a sorozat monoton növekvő és $a_0 = 4$, minden $n$-re $a_n \\ge 4$, így a határérték is legalább $4$.</p>
                <p><strong>Válasz:</strong> A sorozat konvergens, és a határértéke <strong>$\\lim_{n \\to \\infty} a_n = 5$</strong>.</p>
            `
        },
        {
            id: "2024_01_07_kifejtos_b_2",
            category: "Integrálszámítás",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2. feladat – Az integrálszámítás első alaptétele és trigonometrikus integrál*",
            points: "16 pont* (7 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja az integrálszámítás első alaptételét!</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = \\cos^{3}(x)$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p><strong>a) Az integrálszámítás első alaptétele és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Ha az $f: [a, b] \\to \\mathbb{R}$ függvény folytonos az $[a, b]$ intervallumon, differenciálható a $(a, b)$ nyílt intervallumon, és minden $x \\in (a, b)$ esetén $f'(x) = 0$, akkor $f$ konstans a teljes $[a, b]$ intervallumon, azaz létezik olyan $c \\in \\mathbb{R}$, hogy $f(x) = c$ minden $x \\in [a, b]$-re. (Következmény: ha két függvény deriváltja megegyezik egy intervallumon, akkor azok csak egy additív konstansban térnek el egymástól.)</p>
                <p><strong>Bizonyítás:</strong> Tegyük fel indirekt módon, hogy az állítás nem igaz, azaz léteznek olyan $x_1, x_2 \\in [a, b]$ pontok ($x_1 < x_2$), amelyekre $f(x_1) \\ne f(x_2)$. Mivel $f$ az $[x_1, x_2]$ részintervallumon is folytonos és $(x_1, x_2)$-n differenciálható, alkalmazható rá a Lagrange-féle középértéktétel: létezik olyan $x_0 \\in (x_1, x_2)$ pont, amelyre</p>
                $$f'(x_0) = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}.$$
                <p>Mivel $f(x_1) \\ne f(x_2)$, a tört számlálója nem nulla, így $f'(x_0) \\ne 0$. Ez azonban ellentmond annak a feltevésnek, hogy $f'(x) = 0$ minden $x \\in (a, b)$ pontban. Tehát $f(x_1) = f(x_2)$ minden $x_1, x_2 \\in [a, b]$-re, vagyis $f$ konstans.</p>

                <hr>

                <p><strong>b) Az $f(x) = \\cos^{3}(x)$ határozatlan integráljának kiszámítása:</strong></p>
                <p>Alakítsuk át az integrandust a $\\sin^2 x + \\cos^2 x = 1$ trigonometrikus azonosság felhasználásával:</p>
                $$\\cos^3(x) = \\cos(x) \\cdot \\cos^2(x) = \\cos(x)\\bigl(1 - \\sin^2(x)\\bigr) = \\cos(x) - \\sin^2(x)\\cos(x)$$
                <p>Integráljuk tagonként a linearitás alapján:</p>
                $$\\int \\cos^3(x)\\,dx = \\int \\cos(x)\\,dx - \\int \\sin^2(x) \\cdot \\cos(x)\\,dx$$
                <p>A második integrálban vegyük észre, hogy $(\\sin x)' = \\cos x$, így a láncszabály megfordításával (vagy $u = \\sin x$ helyettesítéssel):</p>
                $$\\int \\sin^2(x) \\cdot (\\sin x)'\\,dx = \\frac{\\sin^3(x)}{3}$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int \\cos^{3}(x)\\,dx = \\mathbf{\\sin(x) - \\frac{\\sin^{3}(x)}{3} + C}$ ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2024_01_07_kifejtos_b_3",
            category: "Integrálszámítás",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "3. feladat – Helyettesítéses integrálás határozott integrálra*",
            points: "14 pont* (4 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a helyettesítéses integrálás módszerét határozott integrálra!</p>
                <p><strong>b)</strong> Megfelelő helyettesítéssel számolja ki az</p>
                $$\\int_{0}^{\\ln 3} \\frac{e^{x}}{e^{2x} + 1}\\,dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) Helyettesítéses integrálás tétele határozott integrálra:</strong></p>
                <p>Legyen $f: [a, b] \\to \\mathbb{R}$ folytonos függvény, és legyen $\\varphi: [\\alpha, \\beta] \\to [a, b]$ egy folytonosan differenciálható, szigorúan monoton (invertálható) függvény úgy, hogy $\\varphi(\\alpha) = a$ és $\\varphi(\\beta) = b$. Ekkor az $x = \\varphi(t)$ helyettesítéssel:</p>
                $$\\int_{a}^{b} f(x)\\,dx = \\int_{\\alpha}^{\\beta} f\\bigl(\\varphi(t)\\bigr)\\varphi'(t)\\,dt = \\int_{\\varphi^{-1}(a)}^{\\varphi^{-1}(b)} f\\bigl(\\varphi(t)\\bigr)\\varphi'(t)\\,dt.$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása:</strong></p>
                <p>Alkalmazzuk a $t = e^x$ helyettesítést! Ebből kifejezve $x$-et: $x = \\varphi(t) = \\ln t$, amely szigorúan monoton növekvő és folytonosan differenciálható a pozitív valós számokon, deriváltja pedig:</p>
                $$\\varphi'(t) = \\frac{1}{t} \\qquad (dx = \\frac{1}{t}\\,dt).$$
                <p>Számítsuk át az integrálási határokat az új $t$ változóra:</p>
                <ul>
                    <li>Alsó határ: $x = 0 \\implies t = e^0 = 1$,</li>
                    <li>Felső határ: $x = \\ln 3 \\implies t = e^{\\ln 3} = 3$.</li>
                </ul>
                <p>Helyettesítsük be ezeket az integrálba ($e^{2x} = (e^x)^2 = t^2$):</p>
                $$\\int_{0}^{\\ln 3} \\frac{e^{x}}{e^{2x} + 1}\\,dx = \\int_{1}^{3} \\frac{t}{t^2 + 1} \\cdot \\frac{1}{t}\\,dt = \\int_{1}^{3} \\frac{1}{t^2 + 1}\\,dt$$
                <p>Mivel $\\frac{1}{t^2 + 1}$ primitív függvénye az $\\operatorname{arctg}(t)$, a Newton–Leibniz-formula alapján:</p>
                $$\\int_{1}^{3} \\frac{1}{t^2 + 1}\\,dt = \\Bigl[ \\operatorname{arctg}(t) \\Bigr]_{1}^{3} = \\operatorname{arctg}(3) - \\operatorname{arctg}(1) = \\operatorname{arctg}(3) - \\frac{\\pi}{4}$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\operatorname{arctg}(3) - \\frac{\\pi}{4}$</strong> (vagy $\\operatorname{arctg}(3) - \\operatorname{arctg}(1)$).</p>
            `
        },
        {
            id: "2024_01_07_kifejtos_b_4",
            category: "Integrálszámítás",
            year: "2024.01.07.",
            examNumber: 2,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "4. feladat – Elsőfajú improprius integrál konvergenciája és kiszámítása*",
            points: "10 pont* (2 + 8)",
            statementHtml: `
                <p><strong>a)</strong> Milyen $\\alpha > 0$ esetén konvergens az $\\int_{1}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx$ integrál? (Mondja ki a tanult állítást!)</p>
                <p><strong>b)</strong> Mennyi $\\int_{6}^{\\infty} \\frac{1}{(x - 2)^{3/2}}\\,dx$?</p>
            `,
            solutionHtml: `
                <p><strong>a) Konvergenciakritérium:</strong></p>
                <p>Az $\\int_{1}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx$ (nem korlátos intervallumon értelmezett, elsőfajú) improprius integrál pontosan akkor konvergens, ha</p>
                $$\\mathbf{\\alpha > 1}.$$

                <hr>

                <p><strong>b) Az improprius integrál kiszámítása:</strong></p>
                <p>Mivel az integrálási tartomány ($[6, +\\infty)$) nem korlátos, elsőfajú improprius integrálról van szó, amelyet határértékként értelmezünk:</p>
                $$\\int_{6}^{\\infty} \\frac{1}{(x - 2)^{3/2}}\\,dx = \\lim_{\\omega \\to \\infty} \\int_{6}^{\\omega} (x - 2)^{-3/2}\\,dx$$
                <p>Határozzuk meg az integrandus egy primitív függvényét: $\\int (x - 2)^{-3/2}\\,dx = \\frac{(x - 2)^{-1/2}}{-1/2} = -\\frac{2}{\\sqrt{x - 2}}$. Helyettesítsük be a határokat:</p>
                $$= \\lim_{\\omega \\to \\infty} \\left[ -\\frac{2}{\\sqrt{x - 2}} \\right]_{6}^{\\omega} = \\lim_{\\omega \\to \\infty} \\left( -\\frac{2}{\\sqrt{\\omega - 2}} - \\left(-\\frac{2}{\\sqrt{6 - 2}}\\right) \\right)$$
                $$= \\lim_{\\omega \\to \\infty} \\left( -\\frac{2}{\\sqrt{\\omega - 2}} + \\frac{2}{\\sqrt{4}} \\right) = 0 + \\frac{2}{2} = 1$$
                <p><strong>Válasz:</strong> Az improprius integrál konvergens, értéke <strong>$1$</strong>.</p>
            `
        },
        {
            id: "2024_01_14_kifejtos_a_1",
            category: "Differenciálszámítás",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "1. feladat – Szorzatfüggvény deriválhatósága és abszolút szélsőértékek",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Megadható-e két $\\mathbb{R}$-en értelmezett, valós értékű függvény úgy, hogy ők maguk nem deriválhatóak az origóban, de szorzatuk igen? (Adjon példát, vagy cáfolja a kijelentést!)</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = (x - 2)^{3}(x + 4)^{2}$ függvény minimumát, illetve maximumát a $[-3, 3]$ intervallumon!</p>
            `,
            solutionHtml: `
                <p><strong>a) Igen, megadható ilyen függvénypár.</strong></p>
                <p>Legyen például mindkét függvény a pozitív rész függvénye:</p>
                $$f(x) = g(x) = \\begin{cases} 0, & \\text{ha } x \\le 0 \\\\ x, & \\text{ha } x > 0 \\end{cases}$$
                <p>Mindkét függvény $\\mathbb{R}$-en értelmezett, és az $x_0 = 0$ pontban nem deriválhatóak, mivel bal és jobb oldali differenciálhányadosuk eltér:</p>
                $$f'_{-}(0) = \\lim_{x \\to 0^-} \\frac{0 - 0}{x - 0} = 0 \\ne 1 = \\lim_{x \\to 0^+} \\frac{x - 0}{x - 0} = f'_{+}(0).$$
                <p>Szorzatfüggvényük azonban minden $x \\in \\mathbb{R}$-re:</p>
                $$(f \\cdot g)(x) = \\begin{cases} 0, & \\text{ha } x \\le 0 \\\\ x^2, & \\text{ha } x > 0 \\end{cases}$$
                <p>Ennek az origóban a bal és jobb oldali deriváltja megegyezik:</p>
                $$(f \\cdot g)'_{-}(0) = 0, \\qquad (f \\cdot g)'_{+}(0) = \\lim_{x \\to 0^+} \\frac{x^2 - 0}{x - 0} = \\lim_{x \\to 0^+} x = 0,$$
                <p>tehát a szorzatfüggvény differenciálható az origóban, és $(f \\cdot g)'(0) = 0$.</p>

                <hr>

                <p><strong>b) Szélsőértékek meghatározása a $[-3, 3]$ intervallumon:</strong></p>
                <p>Mivel $f$ polinomfüggvény, mindenhol folytonos és differenciálható, így a korlátos, zárt $[-3, 3]$ intervallumon (Weierstrass tétele alapján) felveszi abszolút minimumát és maximumát, méghozzá vagy a végpontokban ($x = -3$, $x = 3$), vagy az intervallum belsejébe eső stacionárius pontokban ($f'(x) = 0$).</p>
                <p>Deriváljuk $f$-et a szorzatszabály segítségével:</p>
                $$f'(x) = 3(x - 2)^2(x + 4)^2 + (x - 2)^3 \\cdot 2(x + 4) = (x - 2)^2(x + 4)\\bigl[3(x + 4) + 2(x - 2)\\bigr]$$
                $$f'(x) = (x - 2)^2(x + 4)(5x + 8)$$
                <p>Az $f'(x) = 0$ egyenlet gyökei: $x_1 = 2$, $x_2 = -4$ és $x_3 = -\\frac{8}{5} = -1{,}6$. Ezek közül $x_2 = -4 \\notin [-3, 3]$, így csak $x_1 = 2$ és $x_3 = -\\frac{8}{5}$ esik az intervallumba.</p>
                <p>Helyettesítsük be a szóba jövő helyeket az eredeti függvénybe:</p>
                <ul>
                    <li>$f(-3) = (-3 - 2)^3(-3 + 4)^2 = (-5)^3 \\cdot 1^2 = -125$</li>
                    <li>$f\\left(-\\frac{8}{5}\\right) = \\left(-\\frac{18}{5}\\right)^3 \\left(\\frac{12}{5}\\right)^2 = -\\frac{5832}{125} \\cdot \\frac{144}{25} = -\\frac{839808}{3125} = -268{,}73856$</li>
                    <li>$f(2) = (2 - 2)^3(2 + 4)^2 = 0$</li>
                    <li>$f(3) = (3 - 2)^3(3 + 4)^2 = 1^3 \\cdot 7^2 = 49$</li>
                </ul>
                <p><strong>Válasz:</strong> A $[-3, 3]$ intervallumon a függvény minimuma <strong>$-\\frac{839808}{3125} \\approx -268{,}74$</strong> (az $x = -\\frac{8}{5}$ helyen), maximuma pedig <strong>$49$</strong> (az $x = 3$ helyen).</p>
            `
        },
        {
            id: "2024_01_14_kifejtos_a_2",
            category: "Integrálszámítás",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2. feladat – A Newton–Leibniz-formula és parciális integrálás*",
            points: "16 pont* (4 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a Newton–Leibniz-formulát!</p>
                <p><strong>b)</strong> Számolja ki az</p>
                $$\\int_{0}^{\\pi} x \\cdot \\sin(x)\\,dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A Newton–Leibniz-tétel (formula):</strong></p>
                <p>Ha az $f: [a, b] \\to \\mathbb{R}$ függvény integrálható az $[a, b]$ intervallumon ($f \\in R_{[a, b]}$), és létezik az $[a, b]$ intervallumon primitív függvénye, azaz olyan differenciálható $F: [a, b] \\to \\mathbb{R}$ függvény, amelyre $F'(x) = f(x)$ minden $x \\in [a, b]$ esetén, akkor</p>
                $$\\int_{a}^{b} f(x)\\,dx = F(b) - F(a) = \\Bigl[ F(x) \\Bigr]_{a}^{b}.$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása parciális integrálással:</strong></p>
                <p>Válasszuk a tényezőket a parciális integrálás képletéhez ($\\int_a^b u v' = [uv]_a^b - \\int_a^b u' v$) az alábbiak szerint:</p>
                <ul>
                    <li>$u(x) = x \\implies u'(x) = 1$</li>
                    <li>$v'(x) = \\sin(x) \\implies v(x) = -\\cos(x)$</li>
                </ul>
                <p>Alkalmazzuk a parciális integrálást a $[0, \\pi]$ intervallumon:</p>
                $$\\int_{0}^{\\pi} x \\cdot \\sin(x)\\,dx = \\Bigl[ -x\\cos(x) \\Bigr]_{0}^{\\pi} - \\int_{0}^{\\pi} 1 \\cdot (-\\cos(x))\\,dx = \\Bigl[ -x\\cos(x) \\Bigr]_{0}^{\\pi} + \\int_{0}^{\\pi} \\cos(x)\\,dx$$
                <p>Értékeljük ki az első tagot és integráljuk a koszinuszfüggvényt ($\\cos(\\pi) = -1$):</p>
                $$= \\bigl( -\\pi\\cos(\\pi) - (-0 \\cdot \\cos(0)) \\bigr) + \\Bigl[ \\sin(x) \\Bigr]_{0}^{\\pi} = \\bigl( -\\pi \\cdot (-1) - 0 \\bigr) + \\bigl( \\sin(\\pi) - \\sin(0) \\bigr) = \\pi + (0 - 0) = \\pi$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\pi$</strong>.</p>
            `
        },
        {
            id: "2024_01_14_kifejtos_a_3",
            category: "Integrálszámítás",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "3. feladat – Forgástest térfogata az x tengely körül*",
            points: "14 pont* (4 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Hogy számoljuk ki az $f: [a, b] \\to \\mathbb{R}$ függvény $x$ tengely körüli megforgatásával nyert forgástest térfogatát?</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = x^{2} - 1$, $x \\in [1, 2]$ függvény $x$ tengely körüli megforgatásával nyert forgástest térfogatát!</p>
            `,
            solutionHtml: `
                <p><strong>a) Forgástest térfogatképlete:</strong></p>
                <p>Ha az $f: [a, b] \\to \\mathbb{R}$ függvény folytonos (vagy négyzete integrálható) az $[a, b]$ intervallumon, akkor a görbéje alatti (illetve tengely és görbe közötti) tartomány $x$ tengely körüli megforgatásával keletkező forgástest térfogata:</p>
                $$V = \\pi \\int_{a}^{b} f^{2}(x)\\,dx.$$

                <hr>

                <p><strong>b) A forgástest térfogatának kiszámítása:</strong></p>
                <svg viewBox="0 0 320 180" style="max-width: 100%; height: auto; color: var(--text-main);">
                    <line x1="20" y1="90" x2="300" y2="90" stroke="currentColor" stroke-width="1.5"/>
                    <polygon points="300,90 292,86 292,94" fill="currentColor"/>
                    <text x="292" y="106" font-size="12" fill="currentColor">x</text>
                    <line x1="60" y1="170" x2="60" y2="10" stroke="currentColor" stroke-width="1.5"/>
                    <polygon points="60,10 56,18 64,18" fill="currentColor"/>
                    <text x="45" y="20" font-size="12" fill="currentColor">y</text>
                    <path d="M 140 90 Q 190 78 240 25 L 240 155 Q 190 102 140 90 Z" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" opacity="0.85"/>
                    <ellipse cx="240" cy="90" rx="14" ry="65" fill="none" stroke="currentColor" stroke-width="1.5"/>
                    <ellipse cx="190" cy="90" rx="7" ry="26" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/>
                    <circle cx="140" cy="90" r="2.5" fill="currentColor"/>
                    <text x="135" y="106" font-size="12" fill="currentColor">1</text>
                    <text x="236" y="170" font-size="12" fill="currentColor">2</text>
                    <text x="175" y="42" font-size="12" fill="currentColor">f(x) = x² - 1</text>
                </svg>
                <p>Helyettesítsük be az $f(x) = x^2 - 1$ függvényt és az $[1, 2]$ intervallum határait a térfogatképletbe:</p>
                $$V = \\pi \\int_{1}^{2} (x^2 - 1)^2\\,dx = \\pi \\int_{1}^{2} (x^4 - 2x^2 + 1)\\,dx$$
                <p>Integráljuk a polinomot tagonként, majd alkalmazzuk a Newton–Leibniz-formulát:</p>
                $$V = \\pi \\left[ \\frac{x^5}{5} - \\frac{2x^3}{3} + x \\right]_{1}^{2} = \\pi \\left[ \\left( \\frac{2^5}{5} - \\frac{2 \\cdot 2^3}{3} + 2 \\right) - \\left( \\frac{1^5}{5} - \\frac{2 \\cdot 1^3}{3} + 1 \\right) \\right]$$
                $$V = \\pi \\left[ \\left( \\frac{32}{5} - \\frac{16}{3} + 2 \\right) - \\left( \\frac{1}{5} - \\frac{2}{3} + 1 \\right) \\right] = \\pi \\left( \\frac{31}{5} - \\frac{14}{3} + 1 \\right)$$
                <p>Hozzuk közös nevezőre ($15$):</p>
                $$V = \\pi \\cdot \\frac{93 - 70 + 15}{15} = \\frac{38\\pi}{15}$$
                <p><strong>Válasz:</strong> A forgástest térfogata <strong>$\\frac{38\\pi}{15}$</strong> térfogategység.</p>
            `
        },
        {
            id: "2024_01_14_kifejtos_a_4",
            category: "Integrálszámítás",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "4. feladat – Összetett hatványfüggvény primitív függvénye*",
            points: "10 pont* (2 + 8)",
            statementHtml: `
                <p><strong>a)</strong> Írja fel $\\alpha \\in \\mathbb{R} \\setminus \\{-1\\}$ esetén az $f^{\\alpha}(x) f'(x)$ függvény egy primitív függvényét!</p>
                <p><strong>b)</strong> Határozza meg az $f(x) = \\frac{\\sqrt{\\ln(x)}}{x}$ függvény egy primitív függvényét!</p>
            `,
            solutionHtml: `
                <p><strong>a) Általános primitív függvény formula:</strong></p>
                <p>A láncszabály megfordítása alapján (feltéve, hogy $f$ differenciálható és $f^{\\alpha}(x)$ értelmezett):</p>
                $$\\int f^{\\alpha}(x) f'(x)\\,dx = \\mathbf{\\frac{f^{\\alpha + 1}(x)}{\\alpha + 1}} + C \\qquad (\\alpha \\ne -1).$$

                <hr>

                <p><strong>b) Az $f(x) = \\frac{\\sqrt{\\ln(x)}}{x}$ egy primitív függvénye:</strong></p>
                <p>A függvény az $x > 0$ félegyenesen (pontosan $x \\ge 1$-re, differenciálhatóság szempontjából $x > 1$-re) értelmezett. Írjuk fel a kifejezést az a) részben szereplő $g^{\\alpha}(x) g'(x)$ alakban, ahol $g(x) = \\ln(x)$, $g'(x) = \\frac{1}{x}$ és $\\alpha = \\frac{1}{2}$:</p>
                $$f(x) = \\bigl(\\ln(x)\\bigr)^{1/2} \\cdot \\frac{1}{x} = \\bigl(\\ln(x)\\bigr)^{1/2} \\cdot (\\ln x)'$$
                <p>Alkalmazva az a) rész összefüggését $\\alpha = \\frac{1}{2}$ mellett:</p>
                $$F(x) = \\frac{\\bigl(\\ln(x)\\bigr)^{\\frac{1}{2} + 1}}{\\frac{1}{2} + 1} = \\frac{\\ln^{3/2}(x)}{3/2} = \\frac{2}{3} \\ln^{3/2}(x) = \\frac{2}{3} \\sqrt{\\ln^{3}(x)}$$
                <p><strong>Válasz:</strong> A függvény egy primitív függvénye <strong>$F(x) = \\frac{2}{3}\\ln^{3/2}(x)$</strong> ($x > 1$).</p>
            `
        },
        {
            id: "2024_01_14_kifejtos_b_1",
            category: "Differenciálszámítás",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "1. feladat – Szorzatfüggvény deriválhatósága és abszolút szélsőértékek",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Megadható-e két $\\mathbb{R}$-en értelmezett, valós értékű függvény úgy, hogy ők maguk nem deriválhatóak az origóban, de szorzatuk igen? (Adjon példát, vagy cáfolja a kijelentést!)</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = (x + 2)^{3}(x - 4)^{2}$ függvény minimumát, illetve maximumát a $[-3, 3]$ intervallumon!</p>
            `,
            solutionHtml: `
                <p><strong>a) Igen, megadható ilyen függvénypár.</strong></p>
                <p>Legyen például mindkét függvény a pozitív rész függvénye:</p>
                $$f(x) = g(x) = \\begin{cases} 0, & \\text{ha } x \\le 0 \\\\ x, & \\text{ha } x > 0 \\end{cases}$$
                <p>Mindkét függvény $\\mathbb{R}$-en értelmezett, és az $x_0 = 0$ pontban nem deriválhatóak, mivel bal és jobb oldali differenciálhányadosuk eltér:</p>
                $$f'_{-}(0) = \\lim_{x \\to 0^-} \\frac{0 - 0}{x - 0} = 0 \\ne 1 = \\lim_{x \\to 0^+} \\frac{x - 0}{x - 0} = f'_{+}(0).$$
                <p>Szorzatfüggvényük azonban minden $x \\in \\mathbb{R}$-re:</p>
                $$(f \\cdot g)(x) = \\begin{cases} 0, & \\text{ha } x \\le 0 \\\\ x^2, & \\text{ha } x > 0 \\end{cases}$$
                <p>Ennek az origóban a bal és jobb oldali deriváltja megegyezik:</p>
                $$(f \\cdot g)'_{-}(0) = 0, \\qquad (f \\cdot g)'_{+}(0) = \\lim_{x \\to 0^+} \\frac{x^2 - 0}{x - 0} = \\lim_{x \\to 0^+} x = 0,$$
                <p>tehát a szorzatfüggvény differenciálható az origóban, és $(f \\cdot g)'(0) = 0$.</p>

                <hr>

                <p><strong>b) Szélsőértékek meghatározása a $[-3, 3]$ intervallumon:</strong></p>
                <p>Mivel $f$ polinomfüggvény, mindenhol folytonos és differenciálható, így a korlátos, zárt $[-3, 3]$ intervallumon (Weierstrass tétele alapján) felveszi abszolút minimumát és maximumát, méghozzá vagy a végpontokban ($x = -3$, $x = 3$), vagy az intervallum belsejébe eső stacionárius pontokban ($f'(x) = 0$).</p>
                <p>Deriváljuk $f$-et a szorzatszabály segítségével:</p>
                $$f'(x) = 3(x + 2)^2(x - 4)^2 + (x + 2)^3 \\cdot 2(x - 4) = (x + 2)^2(x - 4)\\bigl[3(x - 4) + 2(x + 2)\\bigr]$$
                $$f'(x) = (x + 2)^2(x - 4)(5x - 8)$$
                <p>Az $f'(x) = 0$ egyenlet gyökei: $x_1 = -2$, $x_2 = 4$ és $x_3 = \\frac{8}{5} = 1{,}6$. Ezek közül $x_2 = 4 \\notin [-3, 3]$, így csak $x_1 = -2$ és $x_3 = \\frac{8}{5}$ esik az intervallumba.</p>
                <p>Helyettesítsük be a szóba jövő helyeket az eredeti függvénybe:</p>
                <ul>
                    <li>$f(-3) = (-3 + 2)^3(-3 - 4)^2 = (-1)^3 \\cdot (-7)^2 = -1 \\cdot 49 = -49$</li>
                    <li>$f(-2) = (-2 + 2)^3(-2 - 4)^2 = 0$</li>
                    <li>$f\\left(\\frac{8}{5}\\right) = \\left(\\frac{18}{5}\\right)^3 \\left(-\\frac{12}{5}\\right)^2 = \\frac{5832}{125} \\cdot \\frac{144}{25} = \\frac{839808}{3125} = 268{,}73856$</li>
                    <li>$f(3) = (3 + 2)^3(3 - 4)^2 = 5^3 \\cdot (-1)^2 = 125$</li>
                </ul>
                <p><strong>Válasz:</strong> A $[-3, 3]$ intervallumon a függvény minimuma <strong>$-49$</strong> (az $x = -3$ helyen), maximuma pedig <strong>$\\frac{839808}{3125} \\approx 268{,}74$</strong> (az $x = \\frac{8}{5}$ helyen).</p>
            `
        },
        {
            id: "2024_01_14_kifejtos_b_2",
            category: "Integrálszámítás",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "2. feladat – A Newton–Leibniz-formula és parciális integrálás*",
            points: "16 pont* (4 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a Newton–Leibniz-formulát!</p>
                <p><strong>b)</strong> Számolja ki az</p>
                $$\\int_{0}^{\\pi} x \\cdot \\cos(x)\\,dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A Newton–Leibniz-tétel (formula):</strong></p>
                <p>Ha az $f: [a, b] \\to \\mathbb{R}$ függvény integrálható az $[a, b]$ intervallumon ($f \\in R_{[a, b]}$), és létezik az $[a, b]$ intervallumon primitív függvénye, azaz olyan differenciálható $F: [a, b] \\to \\mathbb{R}$ függvény, amelyre $F'(x) = f(x)$ minden $x \\in [a, b]$ esetén, akkor</p>
                $$\\int_{a}^{b} f(x)\\,dx = F(b) - F(a) = \\Bigl[ F(x) \\Bigr]_{a}^{b}.$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása parciális integrálással:</strong></p>
                <p>Válasszuk a tényezőket a parciális integrálás képletéhez ($\\int_a^b u v' = [uv]_a^b - \\int_a^b u' v$) az alábbiak szerint:</p>
                <ul>
                    <li>$u(x) = x \\implies u'(x) = 1$</li>
                    <li>$v'(x) = \\cos(x) \\implies v(x) = \\sin(x)$</li>
                </ul>
                <p>Alkalmazzuk a parciális integrálást a $[0, \\pi]$ intervallumon:</p>
                $$\\int_{0}^{\\pi} x \\cdot \\cos(x)\\,dx = \\Bigl[ x\\sin(x) \\Bigr]_{0}^{\\pi} - \\int_{0}^{\\pi} 1 \\cdot \\sin(x)\\,dx$$
                <p>Értékeljük ki az első tagot ($\\sin(\\pi) = \\sin(0) = 0$) és integráljuk a szinuszfüggvényt ($\\int \\sin x\\,dx = -\\cos x$):</p>
                $$= \\bigl( \\pi\\sin(\\pi) - 0 \\cdot \\sin(0) \\bigr) - \\Bigl[ -\\cos(x) \\Bigr]_{0}^{\\pi} = 0 + \\Bigl[ \\cos(x) \\Bigr]_{0}^{\\pi} = \\cos(\\pi) - \\cos(0) = -1 - 1 = -2$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$-2$</strong>.</p>
            `
        },
        {
            id: "2024_01_14_kifejtos_b_3",
            category: "Integrálszámítás",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "3. feladat – Forgástest térfogata az x tengely körül*",
            points: "14 pont* (4 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Hogy számoljuk ki az $f: [a, b] \\to \\mathbb{R}$ függvény $x$ tengely körüli megforgatásával nyert forgástest térfogatát?</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = 1 - x^{2}$, $x \\in [-1, 1]$ függvény $x$ tengely körüli megforgatásával nyert forgástest térfogatát!</p>
            `,
            solutionHtml: `
                <p><strong>a) Forgástest térfogatképlete:</strong></p>
                <p>Ha az $f: [a, b] \\to \\mathbb{R}$ függvény folytonos (vagy négyzete integrálható) az $[a, b]$ intervallumon, akkor a görbéje alatti (illetve tengely és görbe közötti) tartomány $x$ tengely körüli megforgatásával keletkező forgástest térfogata:</p>
                $$V = \\pi \\int_{a}^{b} f^{2}(x)\\,dx.$$

                <hr>

                <p><strong>b) A forgástest térfogatának kiszámítása:</strong></p>
                <svg viewBox="0 0 320 180" style="max-width: 100%; height: auto; color: var(--text-main);">
                    <line x1="20" y1="90" x2="300" y2="90" stroke="currentColor" stroke-width="1.5"/>
                    <polygon points="300,90 292,86 292,94" fill="currentColor"/>
                    <text x="292" y="106" font-size="12" fill="currentColor">x</text>
                    <line x1="160" y1="170" x2="160" y2="10" stroke="currentColor" stroke-width="1.5"/>
                    <polygon points="160,10 156,18 164,18" fill="currentColor"/>
                    <text x="145" y="20" font-size="12" fill="currentColor">y</text>
                    <path d="M 80 90 Q 160 -15 240 90 Q 160 195 80 90 Z" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" opacity="0.85"/>
                    <ellipse cx="160" cy="90" rx="12" ry="52" fill="none" stroke="currentColor" stroke-width="1.5"/>
                    <circle cx="80" cy="90" r="2.5" fill="currentColor"/>
                    <text x="68" y="106" font-size="12" fill="currentColor">-1</text>
                    <circle cx="240" cy="90" r="2.5" fill="currentColor"/>
                    <text x="242" y="106" font-size="12" fill="currentColor">1</text>
                    <text x="200" y="34" font-size="12" fill="currentColor">f(x) = 1 - x²</text>
                </svg>
                <p>Helyettesítsük be az $f(x) = 1 - x^2$ függvényt és a $[-1, 1]$ intervallum határait a térfogatképletbe:</p>
                $$V = \\pi \\int_{-1}^{1} (1 - x^2)^2\\,dx = \\pi \\int_{-1}^{1} (x^4 - 2x^2 + 1)\\,dx$$
                <p>Mivel az integrandus páros függvény és az intervallum szimmetrikus az origóra, kihasználhatjuk, hogy $\\int_{-1}^{1} g(x)\\,dx = 2\\int_{0}^{1} g(x)\\,dx$ (vagy közvetlenül behelyettesítjük mindkét határt):</p>
                $$V = \\pi \\left[ \\frac{x^5}{5} - \\frac{2x^3}{3} + x \\right]_{-1}^{1} = \\pi \\left[ \\left( \\frac{1}{5} - \\frac{2}{3} + 1 \\right) - \\left( -\\frac{1}{5} + \\frac{2}{3} - 1 \\right) \\right]$$
                $$V = \\pi \\left( \\frac{2}{5} - \\frac{4}{3} + 2 \\right)$$
                <p>Hozzuk közös nevezőre ($15$):</p>
                $$V = \\pi \\cdot \\frac{6 - 20 + 30}{15} = \\frac{16\\pi}{15}$$
                <p><strong>Válasz:</strong> A forgástest térfogata <strong>$\\frac{16\\pi}{15}$</strong> térfogategység.</p>
            `
        },
        {
            id: "2024_01_14_kifejtos_b_4",
            category: "Integrálszámítás",
            year: "2024.01.14.",
            examNumber: 3,
            type: "Vizsga (B variáns)",
            imsc: false,
            title: "4. feladat – Összetett hatványfüggvény primitív függvénye*",
            points: "10 pont* (2 + 8)",
            statementHtml: `
                <p><strong>a)</strong> Írja fel $\\alpha \\in \\mathbb{R} \\setminus \\{-1\\}$ esetén az $f^{\\alpha}(x) f'(x)$ függvény egy primitív függvényét!</p>
                <p><strong>b)</strong> Határozza meg az $f(x) = \\frac{\\ln^{2}(x)}{x}$ függvény egy primitív függvényét!</p>
            `,
            solutionHtml: `
                <p><strong>a) Általános primitív függvény formula:</strong></p>
                <p>A láncszabály megfordítása alapján (feltéve, hogy $f$ differenciálható és $f^{\\alpha}(x)$ értelmezett):</p>
                $$\\int f^{\\alpha}(x) f'(x)\\,dx = \\mathbf{\\frac{f^{\\alpha + 1}(x)}{\\alpha + 1}} + C \\qquad (\\alpha \\ne -1).$$

                <hr>

                <p><strong>b) Az $f(x) = \\frac{\\ln^{2}(x)}{x}$ egy primitív függvénye:</strong></p>
                <p>A függvény az $x > 0$ félegyenesen értelmezett. Írjuk fel a kifejezést az a) részben szereplő $g^{\\alpha}(x) g'(x)$ alakban, ahol $g(x) = \\ln(x)$, $g'(x) = \\frac{1}{x}$ és $\\alpha = 2$:</p>
                $$f(x) = \\ln^2(x) \\cdot \\frac{1}{x} = \\ln^2(x) \\cdot (\\ln x)'$$
                <p>Alkalmazva az a) rész összefüggését $\\alpha = 2$ mellett:</p>
                $$F(x) = \\frac{\\ln^{2 + 1}(x)}{2 + 1} = \\frac{\\ln^3(x)}{3}$$
                <p><strong>Válasz:</strong> A függvény egy primitív függvénye <strong>$F(x) = \\frac{\\ln^{3}(x)}{3}$</strong> ($x > 0$).</p>
            `
        },
        {
            id: "2024_01_21_kifejtos_a_1",
            category: "Sorozatok",
            year: "2024.01.21.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "1. feladat – Rendőrelv és torlódási pontok meghatározása",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki a rendőrelvet!</p>
                <p><strong>b)</strong> Adja meg az $a_{n} = \\sqrt[n]{n(-3)^{n} + 2^{n+1} - n^{3}}$ sorozat torlódási pontjainak halmazát, limesz inferiorját és limesz szuperiorját!</p>
            `,
            solutionHtml: `
                <p><strong>a) A rendőrelv (közrefogási elv):</strong></p>
                <p>Legyenek $(a_n)$, $(b_n)$ és $(c_n)$ valós számsorozatok. Ha létezik olyan $n_0 \\in \\mathbb{N}$ küszöbindex, hogy minden $n > n_0$ esetén</p>
                $$a_n \\le c_n \\le b_n,$$
                <p>továbbá az $(a_n)$ és $(b_n)$ sorozatok konvergensek, és határértékük megegyezik ($\\lim_{n \\to \\infty} a_n = \\lim_{n \\to \\infty} b_n = A \\in \\mathbb{R}$), akkor a $(c_n)$ sorozat is konvergens, és határértéke szintén $A$:</p>
                $$\\lim_{n \\to \\infty} c_n = A.$$

                <hr>

                <p><strong>b) Torlódási pontok, $\\liminf$ és $\\limsup$ meghatározása:</strong></p>
                <p>A $(-3)^n$ váltakozó előjelű tag miatt vizsgáljuk külön a páros ($n = 2k$) és a páratlan ($n = 2k + 1$) indexű részsorozatokat! (Először is ellenőrizzük, hogy páros $n$ esetén a gyök alatti kifejezés elegendően nagy $n$-re pozitív: mivel $n \\cdot 3^n$ exponenciálisan nő, míg $n^3$ csak polinomiálisan, létezik $N_0$, hogy minden $n > N_0$-ra $2^{n+1} - n^3 > -\\frac{1}{2}n \\cdot 3^n$ és $2^{n+1} - n^3 < n \\cdot 3^n$.)</p>

                <p><strong>1. Páros indexek ($n = 2k$):</strong></p>
                <p>Ekkor $(-3)^n = 3^n$, így $a_n = \\sqrt[n]{n \\cdot 3^n + 2^{n+1} - n^3}$. Elegendően nagy páros $n$-ekre becsüljük alulról és felülről az $a_n$ tagokat:</p>
                $$\\frac{\\sqrt[n]{n}}{\\sqrt[n]{2}} \\cdot 3 = \\sqrt[n]{\\frac{1}{2} n \\cdot 3^n} \\le \\sqrt[n]{n \\cdot 3^n + 2^{n+1} - n^3} \\le \\sqrt[n]{n \\cdot 3^n + n \\cdot 3^n} = \\sqrt[n]{2} \\cdot \\sqrt[n]{n} \\cdot 3$$
                <p>Mivel $\\lim_{n \\to \\infty} \\sqrt[n]{n} = 1$ és $\\lim_{n \\to \\infty} \\sqrt[n]{2} = 1$, mind az alsó, mind a felső becslés határértéke $1 \\cdot 3 = 3$. A rendőrelv alapján tehát:</p>
                $$\\lim_{k \\to \\infty} a_{2k} = 3.$$

                <p><strong>2. Páratlan indexek ($n = 2k + 1$):</strong></p>
                <p>Ekkor $(-3)^n = -3^n$, és mivel páratlan gyökvonásról van szó, $\\sqrt[n]{-x} = -\\sqrt[n]{x}$:</p>
                $$a_n = \\sqrt[n]{-n \\cdot 3^n + 2^{n+1} - n^3} = -\\sqrt[n]{n \\cdot 3^n - 2^{n+1} + n^3}$$
                <p>Elegendően nagy páratlan $n$-ekre a gyök alatti kifejezésre teljesül, hogy $\\frac{1}{2}n \\cdot 3^n \\le n \\cdot 3^n - 2^{n+1} + n^3 \\le 2n \\cdot 3^n$, így a negatív előjelet figyelembe véve:</p>
                $$-\\sqrt[n]{2} \\cdot \\sqrt[n]{n} \\cdot 3 = -\\sqrt[n]{2n \\cdot 3^n} \\le a_n \\le -\\sqrt[n]{\\frac{1}{2}n \\cdot 3^n} = -\\frac{\\sqrt[n]{n}}{\\sqrt[n]{2}} \\cdot 3$$
                <p>Mivel mindkét korlát $-3$-hoz tart, a rendőrelv alapján:</p>
                $$\\lim_{k \\to \\infty} a_{2k+1} = -3.$$

                <p>Mivel a páros és páratlan részsorozatok lefedik a teljes sorozatot és mindkettő konvergens, a sorozatnak pontosan ez a két torlódási pontja van.</p>
                <p><strong>Válasz:</strong></p>
                <ul>
                    <li>A torlódási pontok halmaza: <strong>$S = \\{-3, 3\\}$</strong></li>
                    <li>Limesz inferior: <strong>$\\liminf_{n \\to \\infty} a_n = -3$</strong></li>
                    <li>Limesz szuperior: <strong>$\\limsup_{n \\to \\infty} a_n = 3$</strong></li>
                </ul>
            `
        },
        {
            id: "2024_01_21_kifejtos_a_2",
            category: "Integrálszámítás",
            year: "2024.01.21.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "2. feladat – A Newton–Leibniz-formula és trigonometrikus határozott integrál*",
            points: "11 pont* (4 + 7)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a Newton–Leibniz-formulát!</p>
                <p><strong>b)</strong> Számolja ki az</p>
                $$\\int_{0}^{\\pi/2} \\sin^{2}(x)\\cos(x)\\,dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A Newton–Leibniz-tétel (formula):</strong></p>
                <p>Ha az $f: [a, b] \\to \\mathbb{R}$ függvény integrálható az $[a, b]$ intervallumon ($f \\in R_{[a, b]}$), és létezik az $[a, b]$ intervallumon primitív függvénye, azaz olyan differenciálható $F: [a, b] \\to \\mathbb{R}$ függvény, amelyre $F'(x) = f(x)$ minden $x \\in [a, b]$ esetén, akkor</p>
                $$\\int_{a}^{b} f(x)\\,dx = F(b) - F(a) = \\Bigl[ F(x) \\Bigr]_{a}^{b}.$$

                <hr>

                <p><strong>b) A határozott integrál kiszámítása:</strong></p>
                <p>Vegyük észre, hogy az integrandusban a $\\sin^2(x)$ belső függvényének deriváltja éppen $\\cos(x)$: $(\\sin x)' = \\cos x$. Így a láncszabály megfordítása szerint ($\\int g^2(x)g'(x)\\,dx = \\frac{g^3(x)}{3}$) az integrandus egy primitív függvénye $F(x) = \\frac{\\sin^3(x)}{3}$.</p>
                <p>Alkalmazzuk a Newton–Leibniz-formulát a $[0, \\pi/2]$ intervallumon:</p>
                $$\\int_{0}^{\\pi/2} \\sin^{2}(x)\\cos(x)\\,dx = \\left[ \\frac{\\sin^{3}(x)}{3} \\right]_{0}^{\\pi/2} = \\frac{\\sin^{3}(\\pi/2)}{3} - \\frac{\\sin^{3}(0)}{3}$$
                <p>Mivel $\\sin(\\pi/2) = 1$ és $\\sin(0) = 0$:</p>
                $$= \\frac{1^3}{3} - \\frac{0^3}{3} = \\frac{1}{3}$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\frac{1}{3}$</strong>.</p>
            `
        },
        {
            id: "2024_01_21_kifejtos_a_3",
            category: "Integrálszámítás",
            year: "2024.01.21.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "3. feladat – Határozatlan integrál gyökös helyettesítéssel*",
            points: "12 pont*",
            statementHtml: `
                <p>A $t = \\sqrt{x + 1}$ helyettesítéssel számolja ki az</p>
                $$\\int \\frac{\\sqrt{x + 1} - 2}{x - 3}\\,dx$$
                <p>integrált! ($x \\ge -1$, $x \\ne 3$)</p>
            `,
            solutionHtml: `
                <p>Végezzük el a megadott $t = \\sqrt{x + 1}$ helyettesítést! Fejezzük ki $x$-et $t$-vel, majd deriváljuk mindkét oldalt $t$ szerint ($t \\ge 0$, $t \\ne 2$):</p>
                $$t = \\sqrt{x + 1} \\implies t^2 = x + 1 \\implies x = t^2 - 1 \\implies dx = 2t\\,dt.$$
                <p>Helyettesítsük be ezeket az integrálba:</p>
                $$\\int \\frac{\\sqrt{x + 1} - 2}{x - 3}\\,dx = \\int \\frac{t - 2}{(t^2 - 1) - 3} \\cdot 2t\\,dt = \\int \\frac{t - 2}{t^2 - 4} \\cdot 2t\\,dt$$
                <p>Bontsuk szorzattá a nevezőt a $t^2 - 4 = (t - 2)(t + 2)$ nevezetes azonossággal, és egyszerűsítsünk a $(t - 2)$ tényezővel ($t \\ne 2$):</p>
                $$= \\int \\frac{t - 2}{(t - 2)(t + 2)} \\cdot 2t\\,dt = \\int \\frac{2t}{t + 2}\\,dt$$
                <p>Végezzük el a polinomosztást (alakítsuk át a számlálót úgy, hogy megjelenjen benne a nevező):</p>
                $$\\int \\frac{2t}{t + 2}\\,dt = \\int \\frac{2(t + 2) - 4}{t + 2}\\,dt = \\int \\left(2 - \\frac{4}{t + 2}\\right) dt$$
                <p>Integráljuk tagonként:</p>
                $$= 2t - 4\\ln|t + 2| + C$$
                <p>Végül helyettesítsük vissza a $t = \\sqrt{x + 1}$ kifejezést (mivel $\\sqrt{x + 1} \\ge 0$, ezért $\\sqrt{x + 1} + 2 > 0$, így az abszolútérték elhagyható):</p>
                $$= 2\\sqrt{x + 1} - 4\\ln(\\sqrt{x + 1} + 2) + C$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int \\frac{\\sqrt{x + 1} - 2}{x - 3}\\,dx = \\mathbf{2\\sqrt{x + 1} - 4\\ln(\\sqrt{x + 1} + 2) + C}$ ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2024_01_21_kifejtos_a_4",
            category: "Integrálszámítás",
            year: "2024.01.21.",
            examNumber: 4,
            type: "Vizsga (A variáns)",
            imsc: false,
            title: "4. feladat – Parciális integrálás és improprius integrál*",
            points: "17 pont* (6 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja a parciális integrálás módszerét!</p>
                <p><strong>b)</strong> Számolja ki az $\\int_{0}^{\\infty} (2x + 3)e^{-x}\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A parciális integrálás tétele és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Legyenek $u, v: I \\to \\mathbb{R}$ differenciálható függvények az $I$ nyílt intervallumon. Ha az $u' \\cdot v$ függvénynek létezik primitív függvénye az $I$ intervallumon, akkor az $u \\cdot v'$ függvénynek is létezik primitív függvénye $I$-n, és fennáll az</p>
                $$\\int u(x) v'(x)\\,dx = u(x) v(x) - \\int u'(x) v(x)\\,dx$$
                <p>összefüggés.</p>
                <p><strong>Bizonyítás:</strong> Alkalmazzuk a szorzatfüggvény deriválási szabályát az $(u \\cdot v)$ függvényre minden $x \\in I$ pontban:</p>
                $$\\bigl(u(x)v(x)\\bigr)' = u'(x)v(x) + u(x)v'(x)$$
                <p>Rendezzük át az egyenletet az $u(x)v'(x)$ tagra:</p>
                $$u(x)v'(x) = \\bigl(u(x)v(x)\\bigr)' - u'(x)v(x)$$
                <p>Integráljuk az egyenlet mindkét oldalát (felhasználva a határozatlan integrál linearitását):</p>
                $$\\int u(x)v'(x)\\,dx = \\int \\bigl(u(x)v(x)\\bigr)'\\,dx - \\int u'(x)v(x)\\,dx = u(x)v(x) - \\int u'(x)v(x)\\,dx$$
                <p>Ezzel a tételt igazoltuk.</p>

                <hr>

                <p><strong>b) Az improprius integrál kiszámítása:</strong></p>
                <p>Az integrálási tartomány ($[0, +\\infty)$) nem korlátos, ezért az elsőfajú improprius integrált határértékként írjuk fel:</p>
                $$\\int_{0}^{\\infty} (2x + 3)e^{-x}\\,dx = \\lim_{\\Omega \\to \\infty} \\int_{0}^{\\Omega} (2x + 3)e^{-x}\\,dx$$
                <p>Számoljuk ki a határozott integrált parciális integrálással! Válasszuk a tényezőket az alábbiak szerint:</p>
                <ul>
                    <li>$u(x) = 2x + 3 \\implies u'(x) = 2$</li>
                    <li>$v'(x) = e^{-x} \\implies v(x) = -e^{-x}$</li>
                </ul>
                <p>Ekkor:</p>
                $$\\int_{0}^{\\Omega} (2x + 3)e^{-x}\\,dx = \\Bigl[ -(2x + 3)e^{-x} \\Bigr]_{0}^{\\Omega} - \\int_{0}^{\\Omega} 2 \\cdot (-e^{-x})\\,dx$$
                $$= \\Bigl[ -(2x + 3)e^{-x} \\Bigr]_{0}^{\\Omega} + 2 \\int_{0}^{\\Omega} e^{-x}\\,dx = \\Bigl[ -(2x + 3)e^{-x} - 2e^{-x} \\Bigr]_{0}^{\\Omega} = \\Bigl[ -(2x + 5)e^{-x} \\Bigr]_{0}^{\\Omega}$$
                <p>Helyettesítsük be a határokat ($x = \\Omega$ és $x = 0$):</p>
                $$= -(2\\Omega + 5)e^{-\\Omega} - \\bigl( -(2 \\cdot 0 + 5)e^{0} \\bigr) = -\\frac{2\\Omega + 5}{e^{\\Omega}} + 5$$
                <p>Vegyük az $\\Omega \\to \\infty$ határértéket! Mivel az exponenciális függvény gyorsabban tart a végtelenbe, mint bármely polinom (vagy L'Hospital-szabályt alkalmazva: $\\lim_{\\Omega \\to \\infty} \\frac{2\\Omega + 5}{e^{\\Omega}} = \\lim_{\\Omega \\to \\infty} \\frac{2}{e^{\\Omega}} = 0$), kapjuk:</p>
                $$\\lim_{\\Omega \\to \\infty} \\left( -\\frac{2\\Omega + 5}{e^{\\Omega}} + 5 \\right) = 0 + 5 = 5$$
                <p><strong>Válasz:</strong> Az improprius integrál konvergens, értéke <strong>$5$</strong>.</p>
            `
        },
        {
            id: "2023_12_18_kifejtos_1",
            category: "Differenciálszámítás",
            year: "2023.12.18.",
            examNumber: 1,
            type: "Vizsga",
            imsc: false,
            title: "1. feladat – A Rolle-tétel és alkalmazása gyökök számára",
            points: "15 pont (8 + 7)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki, és igazolja a Rolle-tételt!</p>
                <p><strong>b)</strong> Lehet-e két különböző gyöke az $f(x) = x^{5} - 6x + 1$ függvénynek a $[0, 1]$ intervallumon?</p>
            `,
            solutionHtml: `
                <p><strong>a) A Rolle-tétel kimondása és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Legyen az $f: [a, b] \\to \\mathbb{R}$ függvény folytonos az $[a, b]$ korlátos, zárt intervallumon, differenciálható a $(a, b)$ nyílt intervallumon, és tegyük fel, hogy az intervallum végpontjaiban felvett függvényértékei megegyeznek, azaz $f(a) = f(b)$. Ekkor létezik legalább egy olyan $\\xi \\in (a, b)$ belső pont, amelyben a függvény deriváltja nulla:</p>
                $$f'(\\xi) = 0.$$
                <p><strong>Bizonyítás:</strong></p>
                <ul>
                    <li><strong>1. eset:</strong> Ha $f$ konstans a teljes $[a, b]$ intervallumon, akkor deriváltja minden belső pontban nulla, így bármely $\\xi \\in (a, b)$ választás megfelelő.</li>
                    <li><strong>2. eset:</strong> Ha $f$ nem konstans, akkor a Weierstrass-tétel szerint a folytonos $f$ függvény a korlátos, zárt $[a, b]$ intervallumon felveszi az abszolút minimumát ($m$) és az abszolút maximumát ($M$). Mivel $f$ nem konstans, $m < M$, ezért ezek közül legalább az egyik különbözik a közös $f(a) = f(b)$ végponti értéktől (legyen ez például a maximum: $M > f(a) = f(b)$). Ekkor a maximumot egy belső $\\xi \\in (a, b)$ pontban veszi fel a függvény, ahol így lokális szélsőértéke is van. Mivel $f$ differenciálható a $\\xi$ pontban, a Fermat-tétel értelmében $f'(\\xi) = 0$.</li>
                </ul>

                <hr>

                <p><strong>b) A gyökök számának vizsgálata a $[0, 1]$ intervallumon:</strong></p>
                <p><strong>Nem, nem lehet két különböző gyöke.</strong></p>
                <p>Tegyük fel indirekt módon, hogy az $f(x) = x^5 - 6x + 1$ függvénynek van két különböző gyöke a $[0, 1]$ intervallumon, jelölje ezeket $0 \\le x_1 < x_2 \\le 1$, vagyis $f(x_1) = f(x_2) = 0$.</p>
                <p>Mivel $f$ polinomfüggvény, mindenhol folytonos és differenciálható, így az $[x_1, x_2] \\subseteq [0, 1]$ részintervallumon teljesülnek a Rolle-tétel feltételei. Eszerint létezik olyan $\\xi \\in (x_1, x_2) \\subset (0, 1)$ pont, amelyre $f'(\\xi) = 0$.</p>
                <p>Számoljuk ki a függvény első deriváltját:</p>
                $$f'(x) = 5x^4 - 6$$
                <p>Minden $\\xi \\in (0, 1)$ esetén $0 < \\xi^4 < 1$, ezért</p>
                $$f'(\\xi) = 5\\xi^4 - 6 < 5 \\cdot 1 - 6 = -1 < 0,$$
                <p>tehát $f'(\\xi)$ sehol sem lehet nulla a $(0, 1)$ intervallumon, ami ellentmondás.</p>
                <p><strong>Válasz:</strong> Az indirekt feltevés hamis, így a függvénynek <strong>nem lehet két különböző gyöke</strong> a $[0, 1]$ intervallumon.</p>
            `
        },
        {
            id: "2023_12_18_kifejtos_2",
            category: "Integrálszámítás",
            year: "2023.12.18.",
            examNumber: 1,
            type: "Vizsga",
            imsc: false,
            title: "2. feladat – Exponenciális és trigonometrikus szorzat határozatlan integrálja*",
            points: "11 pont*",
            statementHtml: `
                <p>Számolja ki az $f(x) = e^{2x}\\sin(3x)$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p>Jelöljük a keresett határozatlan integrált $I$-vel: $I = \\int e^{2x}\\sin(3x)\\,dx$. Alkalmazzuk kétszer egymás után a parciális integrálás módszerét!</p>
                <p><strong>1. Parciális integrálás:</strong></p>
                <ul>
                    <li>$u_1(x) = \\sin(3x) \\implies u_1'(x) = 3\\cos(3x)$</li>
                    <li>$v_1'(x) = e^{2x} \\implies v_1(x) = \\frac{e^{2x}}{2}$</li>
                </ul>
                <p>Ekkor:</p>
                $$I = \\frac{e^{2x}\\sin(3x)}{2} - \\int \\frac{e^{2x}}{2} \\cdot 3\\cos(3x)\\,dx = \\frac{e^{2x}\\sin(3x)}{2} - \\frac{3}{2} \\int e^{2x}\\cos(3x)\\,dx$$

                <p><strong>2. Parciális integrálás a fennmaradó $\\int e^{2x}\\cos(3x)\\,dx$ integrálra:</strong></p>
                <ul>
                    <li>$u_2(x) = \\cos(3x) \\implies u_2'(x) = -3\\sin(3x)$</li>
                    <li>$v_2'(x) = e^{2x} \\implies v_2(x) = \\frac{e^{2x}}{2}$</li>
                </ul>
                <p>Helyettesítsük vissza az eredményt az $I$-re felírt egyenletbe:</p>
                $$I = \\frac{e^{2x}\\sin(3x)}{2} - \\frac{3}{2} \\left[ \\frac{e^{2x}\\cos(3x)}{2} - \\int \\frac{e^{2x}}{2} \\cdot \\bigl(-3\\sin(3x)\\bigr)\\,dx \\right]$$
                $$I = \\frac{e^{2x}\\sin(3x)}{2} - \\frac{3}{4}e^{2x}\\cos(3x) - \\frac{9}{4} \\int e^{2x}\\sin(3x)\\,dx$$
                <p>Mivel a jobb oldalon ismét megjelent az eredeti $I$ integrál (egy additív konstans erejéig), felírhatjuk a következő egyenletet:</p>
                $$I = \\frac{e^{2x}\\sin(3x)}{2} - \\frac{3}{4}e^{2x}\\cos(3x) - \\frac{9}{4}I + C_1$$
                <p>Adjuk hozzá mindkét oldalhoz a $\\frac{9}{4}I$ tagot ($1 + \\frac{9}{4} = \\frac{13}{4}$):</p>
                $$\\frac{13}{4}I = \\frac{e^{2x}\\sin(3x)}{2} - \\frac{3}{4}e^{2x}\\cos(3x) + C_1$$
                <p>Szorozzunk be $\\frac{4}{13}$-dal ($C = \\frac{4}{13}C_1$):</p>
                $$I = \\frac{4}{13} \\left( \\frac{e^{2x}\\sin(3x)}{2} - \\frac{3}{4}e^{2x}\\cos(3x) \\right) + C = \\frac{e^{2x}\\bigl(2\\sin(3x) - 3\\cos(3x)\\bigr)}{13} + C$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int e^{2x}\\sin(3x)\\,dx = \\mathbf{\\frac{e^{2x}\\bigl(2\\sin(3x) - 3\\cos(3x)\\bigr)}{13} + C}$ ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2023_12_18_kifejtos_3",
            category: "Integrálszámítás",
            year: "2023.12.18.",
            examNumber: 1,
            type: "Vizsga",
            imsc: false,
            title: "3. feladat – A Newton–Leibniz-formula és abszolútértékes trigonometrikus integrál*",
            points: "14 pont* (4 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a Newton–Leibniz-formulát!</p>
                <p><strong>b)</strong> Számolja ki az</p>
                $$\\int_{0}^{\\pi} |\\cos^{3}(x)|\\,dx$$
                <p>integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A Newton–Leibniz-tétel (formula):</strong></p>
                <p>Ha az $f: [a, b] \\to \\mathbb{R}$ függvény integrálható az $[a, b]$ intervallumon ($f \\in R_{[a, b]}$), és létezik az $[a, b]$ intervallumon primitív függvénye, azaz olyan differenciálható $F: [a, b] \\to \\mathbb{R}$ függvény, amelyre $F'(x) = f(x)$ minden $x \\in [a, b]$ esetén, akkor</p>
                $$\\int_{a}^{b} f(x)\\,dx = F(b) - F(a) = \\Bigl[ F(x) \\Bigr]_{a}^{b}.$$

                <hr>

                <p><strong>b) Az abszolútértékes határozott integrál kiszámítása:</strong></p>
                <p>Először határozzuk meg a $\\cos^3(x)$ függvény egy primitív függvényét a $\\cos^2(x) = 1 - \\sin^2(x)$ azonosság felhasználásával:</p>
                $$\\int \\cos^3(x)\\,dx = \\int \\cos(x)\\bigl(1 - \\sin^2(x)\\bigr)\\,dx = \\int \\cos(x)\\,dx - \\int \\sin^2(x)\\cos(x)\\,dx = \\sin(x) - \\frac{\\sin^3(x)}{3} + C.$$
                <p>Vizsgáljuk meg az integrandus előjelét a $[0, \\pi]$ intervallumon, hogy feloldhassuk az abszolútértéket:</p>
                <ul>
                    <li>$x \\in \\left[0, \\frac{\\pi}{2}\\right]$ esetén $\\cos(x) \\ge 0$, így $|\\cos^3(x)| = \\cos^3(x)$,</li>
                    <li>$x \\in \\left[\\frac{\\pi}{2}, \\pi\\right]$ esetén $\\cos(x) \\le 0$, így $|\\cos^3(x)| = -\\cos^3(x)$.</li>
                </ul>
                <p>Bontsuk két részre az integrált az intervallum additivitása alapján:</p>
                $$\\int_{0}^{\\pi} |\\cos^{3}(x)|\\,dx = \\int_{0}^{\\pi/2} \\cos^{3}(x)\\,dx - \\int_{\\pi/2}^{\\pi} \\cos^{3}(x)\\,dx$$
                <p>Alkalmazzuk a Newton–Leibniz-formulát mindkét tagra:</p>
                $$= \\left[ \\sin(x) - \\frac{\\sin^3(x)}{3} \\right]_{0}^{\\pi/2} - \\left[ \\sin(x) - \\frac{\\sin^3(x)}{3} \\right]_{\\pi/2}^{\\pi}$$
                <p>Helyettesítsük be a határokat ($\\sin(0) = 0$, $\\sin(\\pi/2) = 1$, $\\sin(\\pi) = 0$):</p>
                $$= \\left[ \\left(1 - \\frac{1}{3}\\right) - (0 - 0) \\right] - \\left[ (0 - 0) - \\left(1 - \\frac{1}{3}\\right) \\right] = \\frac{2}{3} - \\left(-\\frac{2}{3}\\right) = \\frac{4}{3}$$
                <p><strong>Válasz:</strong> Az integrál értéke <strong>$\\frac{4}{3}$</strong>.</p>
            `
        },
        {
            id: "2023_12_18_kifejtos_4",
            category: "Integrálszámítás",
            year: "2023.12.18.",
            examNumber: 1,
            type: "Vizsga",
            imsc: false,
            title: "4. feladat – Elsőfajú improprius integrálok konvergenciája és kiszámítása*",
            points: "15 pont* (5 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Határozza meg $\\alpha > 0$ esetén a $\\int_{1}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx$ improprius integrált, amennyiben konvergens!</p>
                <p><strong>b)</strong> Számolja ki az $\\int_{0}^{\\infty} \\frac{2}{x^{2} + 8x + 12}\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A $\\int_{1}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx$ improprius integrál vizsgálata:</strong></p>
                <p>Írjuk fel az improprius integrált határértékként: $\\int_{1}^{\\infty} x^{-\\alpha}\\,dx = \\lim_{\\omega \\to \\infty} \\int_{1}^{\\omega} x^{-\\alpha}\\,dx$.</p>
                <ul>
                    <li><strong>Ha $\\alpha = 1$:</strong> $\\lim_{\\omega \\to \\infty} \\bigl[\\ln x\\bigr]_1^{\\omega} = \\lim_{\\omega \\to \\infty} \\ln\\omega = +\\infty$, tehát az integrál <strong>divergens</strong>.</li>
                    <li><strong>Ha $\\alpha \\ne 1$:</strong>
                    $$\\lim_{\\omega \\to \\infty} \\left[ \\frac{x^{1 - \\alpha}}{1 - \\alpha} \\right]_{1}^{\\omega} = \\lim_{\\omega \\to \\infty} \\frac{\\omega^{1 - \\alpha} - 1}{1 - \\alpha}.$$
                    Ha $0 < \\alpha < 1$, akkor $1 - \\alpha > 0$, így $\\omega^{1 - \\alpha} \\to +\\infty$, az integrál <strong>divergens</strong>. Ha viszont <strong>$\\alpha > 1$</strong>, akkor $1 - \\alpha < 0$, így $\\lim_{\\omega \\to \\infty} \\omega^{1 - \\alpha} = 0$, vagyis az integrál <strong>konvergens</strong>, és értéke:
                    $$\\int_{1}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx = \\frac{0 - 1}{1 - \\alpha} = \\mathbf{\\frac{1}{\\alpha - 1}}.$$</li>
                </ul>

                <hr>

                <p><strong>b) Az $\\int_{0}^{\\infty} \\frac{2}{x^{2} + 8x + 12}\\,dx$ integrál kiszámítása:</strong></p>
                <p>A nevező gyökei $-6$ és $-2$, így szorzattá bontható: $x^2 + 8x + 12 = (x + 6)(x + 2)$. Bontsuk parciális törtekre az integrandust:</p>
                $$\\frac{2}{x^2 + 8x + 12} = \\frac{A}{x + 6} + \\frac{B}{x + 2} = \\frac{A(x + 2) + B(x + 6)}{(x + 6)(x + 2)}$$
                <p>A számlálók egyenlőségéből $2 = A(x + 2) + B(x + 6)$:</p>
                <ul>
                    <li>$x = -6$ esetén: $2 = -4A \\implies A = -\\frac{1}{2}$,</li>
                    <li>$x = -2$ esetén: $2 = 4B \\implies B = \\frac{1}{2}$.</li>
                </ul>
                <p>Írjuk fel az improprius integrált határértékként:</p>
                $$\\int_{0}^{\\infty} \\frac{2}{x^{2} + 8x + 12}\\,dx = \\lim_{\\omega \\to \\infty} \\frac{1}{2} \\int_{0}^{\\omega} \\left(\\frac{1}{x + 2} - \\frac{1}{x + 6}\\right) dx = \\frac{1}{2} \\lim_{\\omega \\to \\infty} \\Bigl[ \\ln(x + 2) - \\ln(x + 6) \\Bigr]_{0}^{\\omega}$$
                <p>Vonjuk össze a logaritmusokat és helyettesítsük be a határokat ($x \\ge 0$ miatt az argumentumok pozitívak):</p>
                $$= \\frac{1}{2} \\lim_{\\omega \\to \\infty} \\left[ \\ln\\frac{x + 2}{x + 6} \\right]_{0}^{\\omega} = \\frac{1}{2} \\lim_{\\omega \\to \\infty} \\left( \\ln\\frac{\\omega + 2}{\\omega + 6} - \\ln\\frac{2}{6} \\right)$$
                <p>Mivel $\\lim_{\\omega \\to \\infty} \\frac{\\omega + 2}{\\omega + 6} = 1$ és $\\ln 1 = 0$, továbbá $\\ln\\frac{2}{6} = \\ln\\frac{1}{3} = -\\ln 3$:</p>
                $$= \\frac{1}{2} \\left( 0 - (-\\ln 3) \\right) = \\frac{1}{2}\\ln 3 = \\ln\\sqrt{3}$$
                <p><strong>Válasz:</strong> Az improprius integrál konvergens, értéke <strong>$\\frac{1}{2}\\ln 3$</strong> (vagy $\\ln\\sqrt{3}$).</p>
            `
        },
        {
            id: "2023_01_09_kifejtos_1",
            category: "Differenciálszámítás",
            year: "2023.01.09.",
            examNumber: 2,
            type: "Vizsga",
            imsc: false,
            title: "1. feladat – Szorzatfüggvény deriválási szabálya és monotonitásvizsgálat",
            points: "15 pont (8 + 7)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki, és igazolja szorzatfüggvény deriválási szabályát!</p>
                <p><strong>b)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol az $f(x) = x^{2}e^{2x}$ függvény monoton!</p>
            `,
            solutionHtml: `
                <p><strong>a) A szorzatfüggvény deriválási szabálya és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Ha az $f$ és $g$ függvények differenciálhatóak az $x_0$ pontban, akkor a szorzatfüggvényük ($f \\cdot g$) is differenciálható az $x_0$ pontban, és deriváltja:</p>
                $$(f \\cdot g)'(x_0) = f'(x_0)g(x_0) + f(x_0)g'(x_0).$$
                <p><strong>Bizonyítás:</strong> Írjuk fel a szorzatfüggvény differenciálhányadosát az $x_0$ pontban, és adjunk hozzá, illetve vonjunk ki a számlálóból egy $f(x_0)g(x)$ segédtagot:</p>
                $$\\lim_{x \\to x_0} \\frac{(fg)(x) - (fg)(x_0)}{x - x_0} = \\lim_{x \\to x_0} \\frac{f(x)g(x) - f(x_0)g(x) + f(x_0)g(x) - f(x_0)g(x_0)}{x - x_0}$$
                <p>Csoportosítsuk a tagokat és emeljük ki a közös tényezőket:</p>
                $$= \\lim_{x \\to x_0} \\left[ g(x) \\cdot \\frac{f(x) - f(x_0)}{x - x_0} + f(x_0) \\cdot \\frac{g(x) - g(x_0)}{x - x_0} \\right]$$
                <p>Mivel $g$ differenciálható az $x_0$ pontban, ezért folytonos is ott, tehát $\\lim_{x \\to x_0} g(x) = g(x_0)$. A határérték-képzés műveleti szabályait alkalmazva:</p>
                $$= \\left(\\lim_{x \\to x_0} g(x)\\right) \\left(\\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}\\right) + f(x_0) \\left(\\lim_{x \\to x_0} \\frac{g(x) - g(x_0)}{x - x_0}\\right) = g(x_0)f'(x_0) + f(x_0)g'(x_0).$$

                <hr>

                <p><strong>b) Az $f(x) = x^{2}e^{2x}$ függvény monotonitási intervallumai:</strong></p>
                <p>A függvény értelmezési tartománya $D_f = \\mathbb{R}$, és mindenhol differenciálható. Számoljuk ki az első deriváltat a szorzat- és láncszabály segítségével:</p>
                $$f'(x) = 2x \\cdot e^{2x} + x^2 \\cdot 2e^{2x} = 2x(x + 1)e^{2x}$$
                <p>Határozzuk meg az $f'(x) = 0$ egyenlet megoldásait! Mivel $e^{2x} > 0$ minden $x \\in \\mathbb{R}$-re, az első derivált zérushelyei $x_1 = -1$ és $x_2 = 0$, előjelét pedig a $2x(x + 1)$ (felfelé nyíló parabola) tényező határozza meg:</p>
                <ul>
                    <li>$x < -1$ esetén: $f'(x) > 0$,</li>
                    <li>$-1 < x < 0$ esetén: $f'(x) < 0$,</li>
                    <li>$x > 0$ esetén: $f'(x) > 0$.</li>
                </ul>
                <p>Mivel $f$ folytonos a teljes valós számegyenesen, a monotonitás kiterjed az intervallumok végpontjaira is.</p>
                <p><strong>Válasz:</strong> Az $f$ függvény szigorúan <strong>monoton növekvő a $(-\\infty, -1]$ és a $[0, +\\infty)$</strong> intervallumokon, és szigorúan <strong>monoton csökkenő a $[-1, 0]$</strong> intervallumon.</p>
            `
        },
        {
            id: "2023_01_09_kifejtos_2",
            category: "Integrálszámítás",
            year: "2023.01.09.",
            examNumber: 2,
            type: "Vizsga",
            imsc: false,
            title: "2. feladat – Helyettesítéses integrálás határozatlan integrálra*",
            points: "15 pont* (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse a helyettesítéses integrálás módszerét határozatlan integrálra!</p>
                <p><strong>b)</strong> Számolja ki megfelelő helyettesítéssel az $f(x) = \\frac{x + 2}{\\sqrt{x - 1} + 2}$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p><strong>a) Helyettesítéses integrálás tétele határozatlan integrálra:</strong></p>
                <p>Legyen az $f: I \\to \\mathbb{R}$ folytonos függvény (vagy rendelkezzen primitív függvénnyel az $I$ intervallumon), és legyen $\\varphi: J \\to I$ egy differenciálható (rendszerint szigorúan monoton, invertálható) függvény. Ekkor az $x = \\varphi(t)$ helyettesítéssel:</p>
                $$\\int f(x)\\,dx = \\left. \\int f\\bigl(\\varphi(t)\\bigr)\\varphi'(t)\\,dt \\right|_{t = \\varphi^{-1}(x)}.$$

                <hr>

                <p><strong>b) Az $f(x) = \\frac{x + 2}{\\sqrt{x - 1} + 2}$ határozatlan integrálja:</strong></p>
                <p>A függvény értelmezési tartománya $x \\ge 1$ (differenciálhatóság szempontjából $x > 1$). Alkalmazzuk a $t = \\sqrt{x - 1}$ ($t > 0$) helyettesítést! Fejezzük ki $x$-et $t$-vel, majd deriváljunk:</p>
                $$t = \\sqrt{x - 1} \\implies t^2 = x - 1 \\implies x = \\varphi(t) = t^2 + 1 \\implies \\varphi'(t) = 2t \\quad (dx = 2t\\,dt).$$
                <p>Helyettesítsük be ezeket az integrálba:</p>
                $$\\int \\frac{x + 2}{\\sqrt{x - 1} + 2}\\,dx = \\int \\frac{(t^2 + 1) + 2}{t + 2} \\cdot 2t\\,dt = 2 \\int \\frac{t^3 + 3t}{t + 2}\\,dt$$
                <p>Végezzük el a polinomosztást a $t^3 + 3t$ számláló és a $t + 2$ nevező között:</p>
                $$\\frac{t^3 + 3t}{t + 2} = t^2 - 2t + 7 - \\frac{14}{t + 2}$$
                <p>Integráljuk tagonként a kifejezést:</p>
                $$2 \\int \\left(t^2 - 2t + 7 - \\frac{14}{t + 2}\\right) dt = 2 \\left( \\frac{t^3}{3} - t^2 + 7t - 14\\ln|t + 2| \\right) + C$$
                $$= \\frac{2t^3}{3} - 2t^2 + 14t - 28\\ln|t + 2| + C$$
                <p>Végül helyettesítsük vissza a $t = \\sqrt{x - 1}$ kifejezést (mivel $\\sqrt{x - 1} + 2 > 0$, az abszolútérték elhagyható):</p>
                $$= \\frac{2(\\sqrt{x - 1})^{3}}{3} - 2(x - 1) + 14\\sqrt{x - 1} - 28\\ln(\\sqrt{x - 1} + 2) + C$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int \\frac{x + 2}{\\sqrt{x - 1} + 2}\\,dx = \\mathbf{\\frac{2}{3}(x - 1)^{3/2} - 2(x - 1) + 14\\sqrt{x - 1} - 28\\ln(\\sqrt{x - 1} + 2) + C}$ ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2023_01_09_kifejtos_3",
            category: "Integrálszámítás",
            year: "2023.01.09.",
            examNumber: 2,
            type: "Vizsga",
            imsc: false,
            title: "3. feladat – Két görbe által közrezárt terület meghatározása*",
            points: "11 pont*",
            statementHtml: `
                <p>Számolja ki az $f(x) = x$ és $g(x) = \\sin\\frac{\\pi x}{2}$ görbék közti területet!</p>
            `,
            solutionHtml: `
                <p>Először keressük meg a két görbe metszéspontjait az $f(x) = g(x)$, azaz $x = \\sin\\frac{\\pi x}{2}$ egyenlet megoldásával! Mivel $|\\sin\\frac{\\pi x}{2}| \\le 1$, megoldások csak a $[-1, 1]$ intervallumon lehetnek. Behelyettesítéssel és a függvények konvexitási/konkavitási tulajdonságai alapján pontosan három metszéspont van:</p>
                <ul>
                    <li>$x_1 = -1$: $f(-1) = -1$ és $g(-1) = \\sin(-\\frac{\\pi}{2}) = -1$,</li>
                    <li>$x_2 = 0$: $f(0) = 0$ és $g(0) = \\sin(0) = 0$,</li>
                    <li>$x_3 = 1$: $f(1) = 1$ és $g(1) = \\sin(\\frac{\\pi}{2}) = 1$.</li>
                </ul>
                <svg viewBox="0 0 300 240" style="max-width: 100%; height: auto; color: var(--text-main);">
                    <line x1="20" y1="120" x2="280" y2="120" stroke="currentColor" stroke-width="1.5"/>
                    <polygon points="280,120 272,116 272,124" fill="currentColor"/>
                    <text x="272" y="136" font-size="12" fill="currentColor">x</text>
                    <line x1="150" y1="225" x2="150" y2="15" stroke="currentColor" stroke-width="1.5"/>
                    <polygon points="150,15 146,23 154,23" fill="currentColor"/>
                    <text x="135" y="25" font-size="12" fill="currentColor">y</text>
                    <path d="M 70 200 C 100 200, 125 160, 150 120 L 70 200 Z" fill="var(--bg-surface)" stroke="none"/>
                    <path d="M 150 120 C 175 80, 200 40, 230 40 L 150 120 Z" fill="var(--bg-surface)" stroke="none"/>
                    <line x1="50" y1="220" x2="250" y2="20" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M 45 185 C 60 205, 85 205, 150 120 C 215 35, 240 35, 255 55" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3"/>
                    <circle cx="70" cy="200" r="3" fill="currentColor"/>
                    <circle cx="150" cy="120" r="3" fill="currentColor"/>
                    <circle cx="230" cy="40" r="3" fill="currentColor"/>
                    <text x="64" y="114" font-size="11" fill="currentColor">-1</text>
                    <text x="228" y="134" font-size="11" fill="currentColor">1</text>
                    <text x="242" y="25" font-size="11" fill="currentColor">f(x) = x</text>
                    <text x="165" y="45" font-size="11" fill="currentColor">g(x) = sin(πx/2)</text>
                </svg>
                <p>Vizsgáljuk meg a két függvény viszonyát az egyes részintervallumokon:</p>
                <ul>
                    <li>$x \\in [-1, 0]$ esetén a szinuszgörbe az egyenes alatt halad: $f(x) \\ge g(x)$,</li>
                    <li>$x \\in [0, 1]$ esetén a szinuszgörbe az egyenes felett halad: $g(x) \\ge f(x)$.</li>
                </ul>
                <p>A két görbe által közrezárt terület tehát két részintervallum integráljának összege (amelyek a két függvény páratlansága miatt szimmetrikusak, azaz egyenlő területűek):</p>
                $$T = \\int_{-1}^{0} \\left(x - \\sin\\frac{\\pi x}{2}\\right) dx + \\int_{0}^{1} \\left(\\sin\\frac{\\pi x}{2} - x\\right) dx = 2 \\int_{0}^{1} \\left(\\sin\\frac{\\pi x}{2} - x\\right) dx$$
                <p>Határozzuk meg az integrandus egy primitív függvényét ($\\int \\sin\\frac{\\pi x}{2}\\,dx = -\\frac{2}{\\pi}\\cos\\frac{\\pi x}{2}$), és alkalmazzuk a Newton–Leibniz-formulát:</p>
                $$T = 2 \\left[ -\\frac{2}{\\pi}\\cos\\frac{\\pi x}{2} - \\frac{x^2}{2} \\right]_{0}^{1} = 2 \\left[ \\left( -\\frac{2}{\\pi}\\cos\\frac{\\pi}{2} - \\frac{1}{2} \\right) - \\left( -\\frac{2}{\\pi}\\cos(0) - 0 \\right) \\right]$$
                <p>Mivel $\\cos\\frac{\\pi}{2} = 0$ és $\\cos(0) = 1$:</p>
                $$T = 2 \\left( 0 - \\frac{1}{2} + \\frac{2}{\\pi} \\right) = \\frac{4}{\\pi} - 1$$
                <p><strong>Válasz:</strong> A két görbe közti terület <strong>$\\frac{4}{\\pi} - 1$</strong> területegység.</p>
            `
        },
        {
            id: "2023_01_09_kifejtos_4",
            category: "Integrálszámítás",
            year: "2023.01.09.",
            examNumber: 2,
            type: "Vizsga",
            imsc: false,
            title: "4. feladat – Az integrálszámítás második alaptétele és változó határú integrál deriválása*",
            points: "14 pont* (5 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Ismertesse az integrálszámítás második alaptételét!</p>
                <p><strong>b)</strong> Számolja ki a $G(x) = \\int_{\\ln(2x)}^{x} \\sin(t^{2})\\,dt$ függvény deriváltját!</p>
            `,
            solutionHtml: `
                <p><strong>a) Az integrálszámítás második alaptétele:</strong></p>
                <p>Legyen az $f: [a, b] \\to \\mathbb{R}$ függvény integrálható az $[a, b]$ intervallumon ($f \\in R_{[a, b]}$), és definiáljuk az $F: [a, b] \\to \\mathbb{R}$ integrálfüggvényt a következőképpen:</p>
                $$F(x) = \\int_{a}^{x} f(t)\\,dt \\qquad (x \\in [a, b]).$$
                <p>Ekkor igazak az alábbi állítások:</p>
                <ol>
                    <li>Az $F$ integrálfüggvény <strong>folytonos</strong> a teljes $[a, b]$ intervallumon.</li>
                    <li>Ha $f$ folytonos egy $x_0 \\in (a, b)$ pontban, akkor $F$ <strong>differenciálható</strong> az $x_0$ pontban, és deriváltja:
                    $$F'(x_0) = f(x_0).$$</li>
                </ol>

                <hr>

                <p><strong>b) A $G(x) = \\int_{\\ln(2x)}^{x} \\sin(t^{2})\\,dt$ függvény deriválása:</strong></p>
                <p>A $G(x)$ függvény értelmezési tartománya az $x > 0$ félegyenes (a $\\ln(2x)$ miatt). Vezessük be az $F(u) = \\int_{0}^{u} \\sin(t^2)\\,dt$ integrálfüggvényt! Mivel a $t \\mapsto \\sin(t^2)$ függvény az egész $\\mathbb{R}$-en folytonos, az integrálszámítás második alaptétele alapján $F$ mindenhol differenciálható, és deriváltja:</p>
                $$F'(u) = \\sin(u^2) \\qquad \\forall u \\in \\mathbb{R}.$$
                <p>Írjuk fel $G(x)$-et az integrálási határok additivitása segítségével az $F$ függvényen keresztül:</p>
                $$G(x) = \\int_{\\ln(2x)}^{0} \\sin(t^2)\\,dt + \\int_{0}^{x} \\sin(t^2)\\,dt = \\int_{0}^{x} \\sin(t^2)\\,dt - \\int_{0}^{\\ln(2x)} \\sin(t^2)\\,dt = F(x) - F\\bigl(\\ln(2x)\\bigr).$$
                <p>Deriváljuk $G(x)$-et minden $x > 0$-ra az összetett függvény deriválási szabályával (láncszabállyal, ahol $\\bigl(\\ln(2x)\\bigr)' = \\frac{1}{2x} \\cdot 2 = \\frac{1}{x}$):</p>
                $$G'(x) = F'(x) - F'\\bigl(\\ln(2x)\\bigr) \\cdot \\bigl(\\ln(2x)\\bigr)' = \\sin(x^2) - \\frac{1}{x} \\sin\\bigl(\\ln^2(2x)\\bigr)$$
                <p><strong>Válasz:</strong> $G'(x) = \\mathbf{\\sin(x^{2}) - \\frac{1}{x}\\sin\\bigl(\\ln^{2}(2x)\\bigr)}$ minden $x > 0$ esetén.</p>
            `
        },
        {
            id: "2023_01_15_kifejtos_1",
            category: "Differenciálszámítás",
            year: "2023.01.15.",
            examNumber: 3,
            type: "Vizsga",
            imsc: false,
            title: "1. feladat – Konkavitás elégséges feltétele és konkáv intervallumok",
            points: "15 pont (4 + 11)",
            statementHtml: `
                <p><strong>a)</strong> Adjon elégséges feltételt arra, hogy az $f: I \\to \\mathbb{R}$ függvény konkáv legyen az $I$ intervallumon!</p>
                <p><strong>b)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol az $f(x) = x^{2}e^{2x}$ függvény konkáv!</p>
            `,
            solutionHtml: `
                <p><strong>a) Elégséges feltétel a konkavitásra:</strong></p>
                <p>Ha az $f: I \\to \\mathbb{R}$ függvény kétszer differenciálható az $I$ intervallumon (vagy $I$ belsejében kétszer differenciálható és $I$-n folytonos), és minden $x \\in I$ (illetve $x \\in \\operatorname{int} I$) esetén</p>
                $$f''(x) \\le 0,$$
                <p>akkor az $f$ függvény <strong>konkáv az $I$ intervallumon</strong>.</p>

                <hr>

                <p><strong>b) Az $f(x) = x^{2}e^{2x}$ függvény konkáv intervallumainak meghatározása:</strong></p>
                <p>A függvény értelmezési tartománya a teljes valós számegyenes ($D_f = \\mathbb{R}$), és ott tetszőlegesen sokszor differenciálható. Számoljuk ki az első deriváltat a szorzat- és láncszabály segítségével:</p>
                $$f'(x) = 2x \\cdot e^{2x} + x^2 \\cdot 2e^{2x} = (2x + 2x^2)e^{2x}$$
                <p>Számoljuk ki a második deriváltat ismét a szorzatszabállyal:</p>
                $$f''(x) = (2 + 4x)e^{2x} + (2x + 2x^2) \\cdot 2e^{2x} = (2 + 8x + 4x^2)e^{2x} = 2(2x^2 + 4x + 1)e^{2x}$$
                <p>Keressük meg az $f''(x) = 0$ egyenlet megoldásait! Mivel $2e^{2x} > 0$ minden $x \\in \\mathbb{R}$-re, elegendő a $2x^2 + 4x + 1 = 0$ másodfokú egyenletet megoldani:</p>
                $$x_{1,2} = \\frac{-4 \\pm \\sqrt{4^2 - 4 \\cdot 2 \\cdot 1}}{2 \\cdot 2} = \\frac{-4 \\pm \\sqrt{8}}{4} = \\frac{-4 \\pm 2\\sqrt{2}}{4} = -1 \\pm \\frac{\\sqrt{2}}{2}$$
                <p>A $2x^2 + 4x + 1$ kifejezés egy felfelé nyíló parabola, így a második derivált előjele a következőképpen alakul:</p>
                <ul>
                    <li>$x < -1 - \\frac{\\sqrt{2}}{2}$ esetén: $f''(x) > 0$ ($f$ konvex),</li>
                    <li>$-1 - \\frac{\\sqrt{2}}{2} < x < -1 + \\frac{\\sqrt{2}}{2}$ esetén: $f''(x) < 0$ ($f$ konkáv),</li>
                    <li>$x > -1 + \\frac{\\sqrt{2}}{2}$ esetén: $f''(x) > 0$ ($f$ konvex).</li>
                </ul>
                <p>Mivel $f$ folytonos a végpontokban is, a konkavitás a végpontokra is kiterjed.</p>
                <p><strong>Válasz:</strong> Az $f$ függvény egyetlen legbővebb intervallumon konkáv, ez pedig a <strong>$\\left[-1 - \\frac{\\sqrt{2}}{2},\\; -1 + \\frac{\\sqrt{2}}{2}\\right]$</strong> intervallum.</p>
            `
        },
        {
            id: "2023_01_15_kifejtos_2",
            category: "Integrálszámítás",
            year: "2023.01.15.",
            examNumber: 3,
            type: "Vizsga",
            imsc: false,
            title: "2. feladat – Parciális integrálás és koszinusz hiperbolikuszos integrál*",
            points: "13 pont* (6 + 7)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja a parciális integrálás módszerét!</p>
                <p><strong>b)</strong> Számolja ki az $f(x) = (3x + 4)\\operatorname{ch}(2x - 1)$ függvény határozatlan integrálját!</p>
            `,
            solutionHtml: `
                <p><strong>a) A parciális integrálás tétele és bizonyítása:</strong></p>
                <p><strong>Tétel:</strong> Legyenek $f, g: I \\to \\mathbb{R}$ differenciálható függvények az $I$ nyílt intervallumon. Ha az $f \\cdot g'$ függvénynek létezik primitív függvénye az $I$ intervallumon, akkor az $f' \\cdot g$ függvénynek is létezik primitív függvénye $I$-n, és fennáll a</p>
                $$\\int f'(x) g(x)\\,dx = f(x) g(x) - \\int f(x) g'(x)\\,dx$$
                <p>összefüggés.</p>
                <p><strong>Bizonyítás:</strong> Alkalmazzuk a szorzatfüggvény deriválási szabályát az $(f \\cdot g)$ függvényre minden $x \\in I$ pontban:</p>
                $$\\bigl(f(x)g(x)\\bigr)' = f'(x)g(x) + f(x)g'(x)$$
                <p>Rendezzük át az egyenletet az $f'(x)g(x)$ tagra:</p>
                $$f'(x)g(x) = \\bigl(f(x)g(x)\\bigr)' - f(x)g'(x)$$
                <p>Integráljuk az egyenlet mindkét oldalát (a határozatlan integrál linearitását felhasználva):</p>
                $$\\int f'(x)g(x)\\,dx = \\int \\bigl(f(x)g(x)\\bigr)'\\,dx - \\int f(x)g'(x)\\,dx = f(x)g(x) - \\int f(x)g'(x)\\,dx$$
                <p>Ezzel a tételt igazoltuk.</p>

                <hr>

                <p><strong>b) Az $f(x) = (3x + 4)\\operatorname{ch}(2x - 1)$ határozatlan integrálja:</strong></p>
                <p>Alkalmazzuk a parciális integrálást az alábbi választással:</p>
                <ul>
                    <li>$u(x) = 3x + 4 \\implies u'(x) = 3$</li>
                    <li>$v'(x) = \\operatorname{ch}(2x - 1) \\implies v(x) = \\frac{\\operatorname{sh}(2x - 1)}{2}$</li>
                </ul>
                <p>Ekkor a parciális integrálás formulája alapján:</p>
                $$\\int (3x + 4)\\operatorname{ch}(2x - 1)\\,dx = (3x + 4)\\frac{\\operatorname{sh}(2x - 1)}{2} - \\int 3 \\cdot \\frac{\\operatorname{sh}(2x - 1)}{2}\\,dx$$
                $$= (3x + 4)\\frac{\\operatorname{sh}(2x - 1)}{2} - \\frac{3}{2} \\int \\operatorname{sh}(2x - 1)\\,dx$$
                <p>Mivel $\\int \\operatorname{sh}(2x - 1)\\,dx = \\frac{\\operatorname{ch}(2x - 1)}{2} + C_1$, behelyettesítve kapjuk:</p>
                $$= (3x + 4)\\frac{\\operatorname{sh}(2x - 1)}{2} - \\frac{3}{2} \\cdot \\frac{\\operatorname{ch}(2x - 1)}{2} + C = (3x + 4)\\frac{\\operatorname{sh}(2x - 1)}{2} - \\frac{3}{4}\\operatorname{ch}(2x - 1) + C$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int (3x + 4)\\operatorname{ch}(2x - 1)\\,dx = \\mathbf{(3x + 4)\\frac{\\operatorname{sh}(2x - 1)}{2} - \\frac{3}{4}\\operatorname{ch}(2x - 1) + C}$ ($C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2023_01_15_kifejtos_3",
            category: "Integrálszámítás",
            year: "2023.01.15.",
            examNumber: 3,
            type: "Vizsga",
            imsc: false,
            title: "3. feladat – Forgástest térfogata parciális törtekre bontással*",
            points: "12 pont*",
            statementHtml: `
                <p>Számolja ki az $f(x) = \\frac{1}{\\sqrt{x^{2} - 1}}$, $x \\in [2, 3]$ görbe $x$ tengely körüli megforgatásával keletkezett forgástest térfogatát!</p>
            `,
            solutionHtml: `
                <svg viewBox="0 0 320 180" style="max-width: 100%; height: auto; color: var(--text-main);">
                    <line x1="20" y1="90" x2="300" y2="90" stroke="currentColor" stroke-width="1.5"/>
                    <polygon points="300,90 292,86 292,94" fill="currentColor"/>
                    <text x="292" y="106" font-size="12" fill="currentColor">x</text>
                    <line x1="60" y1="170" x2="60" y2="10" stroke="currentColor" stroke-width="1.5"/>
                    <polygon points="60,10 56,18 64,18" fill="currentColor"/>
                    <text x="45" y="20" font-size="12" fill="currentColor">y</text>
                    <path d="M 150 42 Q 195 54 240 62 L 240 118 Q 195 126 150 138 Z" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.5" opacity="0.85"/>
                    <ellipse cx="150" cy="90" rx="10" ry="48" fill="none" stroke="currentColor" stroke-width="1.5"/>
                    <ellipse cx="240" cy="90" rx="7" ry="28" fill="none" stroke="currentColor" stroke-width="1.5"/>
                    <text x="146" y="154" font-size="12" fill="currentColor">2</text>
                    <text x="236" y="134" font-size="12" fill="currentColor">3</text>
                    <text x="165" y="34" font-size="11" fill="currentColor">f(x) = 1 / √(x² - 1)</text>
                </svg>
                <p>A görbe $x$ tengely körüli megforgatásával keletkezett forgástest térfogata a $V = \\pi \\int_{a}^{b} f^2(x)\\,dx$ képlet alapján:</p>
                $$V = \\pi \\int_{2}^{3} \\left(\\frac{1}{\\sqrt{x^2 - 1}}\\right)^2 dx = \\pi \\int_{2}^{3} \\frac{1}{x^2 - 1}\\,dx$$
                <p>Bontsuk szorzattá a nevezőt ($x^2 - 1 = (x - 1)(x + 1)$), és alkalmazzuk a parciális törtekre bontás módszerét:</p>
                $$\\frac{1}{x^2 - 1} = \\frac{A}{x - 1} + \\frac{B}{x + 1} \\implies 1 = A(x + 1) + B(x - 1)$$
                <p>Helyettesítsük be a gyököket az együtthatók meghatározásához:</p>
                <ul>
                    <li>$x = 1$ esetén: $1 = 2A \\implies A = \\frac{1}{2}$,</li>
                    <li>$x = -1$ esetén: $1 = -2B \\implies B = -\\frac{1}{2}$.</li>
                </ul>
                <p>Írjuk vissza az integrandust és integráljuk tagonként:</p>
                $$V = \\pi \\int_{2}^{3} \\frac{1}{2}\\left(\\frac{1}{x - 1} - \\frac{1}{x + 1}\\right) dx = \\frac{\\pi}{2} \\Bigl[ \\ln|x - 1| - \\ln|x + 1| \\Bigr]_{2}^{3}$$
                <p>Helyettesítsük be a határokat ($x \\in [2, 3]$ miatt $x - 1 > 0$ és $x + 1 > 0$):</p>
                $$V = \\frac{\\pi}{2} \\bigl[ (\\ln 2 - \\ln 4) - (\\ln 1 - \\ln 3) \\bigr] = \\frac{\\pi}{2} (\\ln 2 - \\ln 4 + \\ln 3) = \\frac{\\pi}{2}\\ln\\frac{3}{2}$$
                <p><strong>Válasz:</strong> A forgástest térfogata <strong>$\\frac{\\pi}{2}(\\ln 2 - \\ln 4 + \\ln 3) = \\frac{\\pi}{2}\\ln\\frac{3}{2}$</strong> térfogategység.</p>
            `
        },
        {
            id: "2023_01_15_kifejtos_4",
            category: "Integrálszámítás",
            year: "2023.01.15.",
            examNumber: 3,
            type: "Vizsga",
            imsc: false,
            title: "4. feladat – Másodfajú improprius integrálok konvergenciája és kiszámítása*",
            points: "15 pont* (6 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Határozza meg $\\alpha > 0$ esetén a $\\int_{0}^{1} \\frac{1}{x^{\\alpha}}\\,dx$ improprius integrált, amennyiben konvergens!</p>
                <p><strong>b)</strong> Számolja ki az $\\int_{0}^{2} \\frac{3}{\\sqrt{4 - 2x}}\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A $\\int_{0}^{1} \\frac{1}{x^{\\alpha}}\\,dx$ improprius integrál vizsgálata:</strong></p>
                <p>Mivel az integrandus az $x = 0$ alsó határban nem korlátos, másodfajú improprius integrálról van szó, amelyet határértékként értelmezünk:</p>
                $$\\int_{0}^{1} \\frac{1}{x^{\\alpha}}\\,dx = \\lim_{\\varepsilon \\to 0^+} \\int_{\\varepsilon}^{1} x^{-\\alpha}\\,dx$$
                <ul>
                    <li><strong>Ha $\\alpha = 1$:</strong>
                    $$\\lim_{\\varepsilon \\to 0^+} \\Bigl[ \\ln x \\Bigr]_{\\varepsilon}^{1} = \\lim_{\\varepsilon \\to 0^+} (\\ln 1 - \\ln \\varepsilon) = +\\infty,$$
                    tehát az integrál <strong>divergens</strong>.</li>
                    <li><strong>Ha $\\alpha \\ne 1$:</strong>
                    $$\\lim_{\\varepsilon \\to 0^+} \\left[ \\frac{x^{1 - \\alpha}}{1 - \\alpha} \\right]_{\\varepsilon}^{1} = \\lim_{\\varepsilon \\to 0^+} \\frac{1 - \\varepsilon^{1 - \\alpha}}{1 - \\alpha}.$$
                    Ha $\\alpha > 1$, akkor $1 - \\alpha < 0$, így $\\lim_{\\varepsilon \\to 0^+} \\varepsilon^{1 - \\alpha} = +\\infty$, az integrál <strong>divergens</strong>. Ha viszont <strong>$0 < \\alpha < 1$</strong>, akkor $1 - \\alpha > 0$, így $\\lim_{\\varepsilon \\to 0^+} \\varepsilon^{1 - \\alpha} = 0$, vagyis az integrál <strong>konvergens</strong>, és értéke:
                    $$\\int_{0}^{1} \\frac{1}{x^{\\alpha}}\\,dx = \\mathbf{\\frac{1}{1 - \\alpha}}.$$</li>
                </ul>

                <hr>

                <p><strong>b) Az $\\int_{0}^{2} \\frac{3}{\\sqrt{4 - 2x}}\\,dx$ integrál kiszámítása:</strong></p>
                <p>Az integrandus az $x = 2$ felső határban nem korlátos ($\\lim_{x \\to 2^-} \\frac{3}{\\sqrt{4 - 2x}} = +\\infty$), így másodfajú improprius integrálról van szó:</p>
                $$\\int_{0}^{2} \\frac{3}{\\sqrt{4 - 2x}}\\,dx = 3 \\lim_{\\varepsilon \\to 0^+} \\int_{0}^{2 - \\varepsilon} (4 - 2x)^{-1/2}\\,dx$$
                <p>Mivel $\\bigl(-\\sqrt{4 - 2x}\\bigr)' = -\\frac{-2}{2\\sqrt{4 - 2x}} = \\frac{1}{\\sqrt{4 - 2x}}$, a primitív függvény $-\\sqrt{4 - 2x}$. Alkalmazzuk a Newton–Leibniz-formulát:</p>
                $$= 3 \\lim_{\\varepsilon \\to 0^+} \\Bigl[ -\\sqrt{4 - 2x} \\Bigr]_{0}^{2 - \\varepsilon} = 3 \\lim_{\\varepsilon \\to 0^+} \\Bigl( -\\sqrt{4 - 2(2 - \\varepsilon)} - (-\\sqrt{4 - 0}) \\Bigr)$$
                $$= 3 \\lim_{\\varepsilon \\to 0^+} \\bigl( -\\sqrt{2\\varepsilon} + \\sqrt{4} \\bigr) = 3(0 + 2) = 6$$
                <p><strong>Válasz:</strong> Az improprius integrál konvergens, értéke <strong>$6$</strong>.</p>
            `
        },
        {
            id: "2023_01_22_kifejtos_1",
            category: "Differenciálszámítás",
            year: "2023.01.22.",
            examNumber: 4,
            type: "Vizsga",
            imsc: false,
            title: "1. feladat – A Fermat-tétel és lokális szélsőértékhelyek meghatározása",
            points: "15 pont (6 + 9)",
            statementHtml: `
                <p><strong>a)</strong> Mondja ki és igazolja a differenciálható függvény lokális szélsőértékének létezésére vonatkozó szükséges feltételt!</p>
                <p><strong>b)</strong> Határozza meg az $f(x) = \\frac{1}{3}x^{3} - \\frac{3}{2}x^{2} - 18x + 2$ függvény lokális szélsőértékhelyeit!</p>
            `,
            solutionHtml: `
                <p><strong>a) A lokális szélsőérték létezésének szükséges feltétele (Fermat-tétel):</strong></p>
                <p><strong>Tétel:</strong> Ha az $f$ függvény az értelmezési tartományának egy belső $x_0$ pontjában differenciálható, és az $x_0$ helyen lokális szélsőértéke (lokális minimuma vagy lokális maximuma) van, akkor</p>
                $$f'(x_0) = 0.$$
                <p><strong>Bizonyítás:</strong> Tegyük fel, hogy $f$-nek az $x_0$ pontban lokális minimuma van (a lokális maximum esete teljesen analóg). Ekkor létezik az $x_0$-nak olyan $\\delta > 0$ sugarú környezete, amelyben minden $x$-re $f(x) \\ge f(x_0)$, azaz $0 < |h| < \\delta$ esetén $f(x_0 + h) - f(x_0) \\ge 0$.</p>
                <p>Vizsgáljuk meg a differenciálhányados előjelét jobb és bal oldalról közelítve:</p>
                <ul>
                    <li>Ha $0 < h < \\delta$ ($h > 0$), akkor $\\frac{f(x_0 + h) - f(x_0)}{h} \\ge 0$, így határértékre áttérve:
                    $$f'_{+}(x_0) = \\lim_{h \\to 0^+} \\frac{f(x_0 + h) - f(x_0)}{h} \\ge 0.$$</li>
                    <li>Ha $-\\delta < h < 0$ ($h < 0$), akkor $\\frac{f(x_0 + h) - f(x_0)}{h} \\le 0$, így határértékre áttérve:
                    $$f'_{-}(x_0) = \\lim_{h \\to 0^-} \\frac{f(x_0 + h) - f(x_0)}{h} \\le 0.$$</li>
                </ul>
                <p>Mivel $f$ differenciálható az $x_0$ pontban, a bal és jobb oldali deriváltak léteznek és megegyeznek $f'(x_0)$-lal:</p>
                $$0 \\ge f'_{-}(x_0) = f'(x_0) = f'_{+}(x_0) \\ge 0 \\implies f'(x_0) = 0.$$

                <hr>

                <p><strong>b) Az $f(x) = \\frac{1}{3}x^{3} - \\frac{3}{2}x^{2} - 18x + 2$ lokális szélsőértékhelyei:</strong></p>
                <p>A függvény polinomfüggvény, így az egész $\\mathbb{R}$-en differenciálható. Számoljuk ki az első deriváltat:</p>
                $$f'(x) = x^2 - 3x - 18$$
                <p>Keressük meg a stacionárius pontokat az $f'(x) = 0$ egyenlet megoldásával (szorzattá alakítással):</p>
                $$x^2 - 3x - 18 = (x - 6)(x + 3) = 0 \\implies x_1 = -3, \\quad x_2 = 6.$$
                <p>Vizsgáljuk meg az első derivált előjelváltását a zérushelyek környezetében (az $f'(x)$ egy felfelé nyíló parabola):</p>
                <ul>
                    <li>$x < -3$ esetén $f'(x) > 0$, míg $-3 < x < 6$ esetén $f'(x) < 0$. Mivel $f'$ az $x_1 = -3$ helyen pozitívból negatívba vált előjelet, itt <strong>lokális maximumhely</strong> van.</li>
                    <li>$-3 < x < 6$ esetén $f'(x) < 0$, míg $x > 6$ esetén $f'(x) > 0$. Mivel $f'$ az $x_2 = 6$ helyen negatívból pozitívba vált előjelet, itt <strong>lokális minimumhely</strong> van.</li>
                </ul>
                <p><strong>Válasz:</strong> A függvénynek az <strong>$x = -3$</strong> helyen <strong>lokális maximuma</strong>, az <strong>$x = 6$</strong> helyen pedig <strong>lokális minimuma</strong> van.</p>
            `
        },
        {
            id: "2023_01_22_kifejtos_2",
            category: "Integrálszámítás",
            year: "2023.01.22.",
            examNumber: 4,
            type: "Vizsga",
            imsc: false,
            title: "2. feladat – Összetett hatványfüggvény és trigonometrikus szorzat integrálása*",
            points: "15 pont* (4 + 5 + 6)",
            statementHtml: `
                <p><strong>a)</strong> Írja fel folytonos $f: \\mathbb{R} \\to \\mathbb{R}$ és $\\alpha \\in \\mathbb{R}$ esetén az $f^{\\alpha}(x) f'(x)$ függvény határozatlan integrálját!</p>
                <p><strong>b)</strong> $\\int \\cos x \\sin x\\,dx = ?$</p>
                <p><strong>c)</strong> $\\int_{0}^{\\pi} |\\cos x \\sin x|\\,dx = ?$</p>
            `,
            solutionHtml: `
                <p><strong>a) Általános határozatlan integrál formulák:</strong></p>
                <p>A láncszabály megfordítása alapján (feltéve, hogy $f$ differenciálható és $f^{\\alpha}(x)$ értelmezett):</p>
                <ul>
                    <li>Ha <strong>$\\alpha \\ne -1$</strong>:
                    $$\\int f^{\\alpha}(x) f'(x)\\,dx = \\mathbf{\\frac{f^{\\alpha + 1}(x)}{\\alpha + 1} + C} \\qquad (C \\in \\mathbb{R}).$$</li>
                    <li>Ha <strong>$\\alpha = -1$</strong> ($f(x) \\ne 0$):
                    $$\\int \\frac{f'(x)}{f(x)}\\,dx = \\mathbf{\\ln|f(x)| + C} \\qquad (C \\in \\mathbb{R}).$$</li>
                </ul>

                <hr>

                <p><strong>b) Az $\\int \\cos x \\sin x\\,dx$ határozatlan integrál kiszámítása:</strong></p>
                <p>Alkalmazva az a) részt $f(x) = \\sin x$, $f'(x) = \\cos x$ és $\\alpha = 1$ választással:</p>
                $$\\int \\sin(x) \\cos(x)\\,dx = \\mathbf{\\frac{\\sin^{2}(x)}{2} + C} \\qquad (C \\in \\mathbb{R}).$$
                <p><em>(Megjegyzés: A $\\sin(2x) = 2\\sin x\\cos x$ azonosságot használva az integrál $-\\frac{\\cos(2x)}{4} + C$ alakban is felírható; a két kifejezés csak egy $\\frac{1}{4}$ additív konstansban tér el egymástól.)</em></p>

                <hr>

                <p><strong>c) Az $\\int_{0}^{\\pi} |\\cos x \\sin x|\\,dx$ határozott integrál kiszámítása:</strong></p>
                <p>Vizsgáljuk meg a $\\cos x \\sin x$ szorzat előjelét a $[0, \\pi]$ intervallumon (amelyen $\\sin x \\ge 0$):</p>
                <ul>
                    <li>$x \\in \\left[0, \\frac{\\pi}{2}\\right]$ esetén $\\cos x \\ge 0$ és $\\sin x \\ge 0$, így $|\\cos x \\sin x| = \\cos x \\sin x$,</li>
                    <li>$x \\in \\left[\\frac{\\pi}{2}, \\pi\\right]$ esetén $\\cos x \\le 0$ és $\\sin x \\ge 0$, így $|\\cos x \\sin x| = -\\cos x \\sin x$.</li>
                </ul>
                <p>Bontsuk két részre az integrált az intervallum additivitása alapján, és alkalmazzuk a b) részben kapott primitív függvényt:</p>
                $$\\int_{0}^{\\pi} |\\cos x \\sin x|\\,dx = \\int_{0}^{\\pi/2} \\cos x \\sin x\\,dx - \\int_{\\pi/2}^{\\pi} \\cos x \\sin x\\,dx$$
                $$= \\left[ \\frac{\\sin^2 x}{2} \\right]_{0}^{\\pi/2} - \\left[ \\frac{\\sin^2 x}{2} \\right]_{\\pi/2}^{\\pi} = \\left( \\frac{\\sin^2(\\pi/2)}{2} - \\frac{\\sin^2(0)}{2} \\right) - \\left( \\frac{\\sin^2(\\pi)}{2} - \\frac{\\sin^2(\\pi/2)}{2} \\right)$$
                <p>Mivel $\\sin(\\pi/2) = 1$ és $\\sin(0) = \\sin(\\pi) = 0$:</p>
                $$= \\left(\\frac{1}{2} - 0\\right) - \\left(0 - \\frac{1}{2}\\right) = \\frac{1}{2} + \\frac{1}{2} = 1$$
                <p><strong>Válasz:</strong> A határozott integrál értéke <strong>$1$</strong>.</p>
            `
        },
        {
            id: "2023_01_22_kifejtos_3",
            category: "Integrálszámítás",
            year: "2023.01.22.",
            examNumber: 4,
            type: "Vizsga",
            imsc: false,
            title: "3. feladat – Hatvány- és logaritmusfüggvény szorzatának integrálása*",
            points: "10 pont*",
            statementHtml: `
                <p>Számolja ki az $\\int x^{2} \\ln x\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p>A függvény értelmezési tartománya $x > 0$. Alkalmazzuk a parciális integrálás módszerét az alábbi választással:</p>
                <ul>
                    <li>$u(x) = \\ln x \\implies u'(x) = \\frac{1}{x}$</li>
                    <li>$v'(x) = x^2 \\implies v(x) = \\frac{x^3}{3}$</li>
                </ul>
                <p>Helyettesítsük be ezeket a parciális integrálás képletébe ($\\int u v' = u v - \\int u' v$):</p>
                $$\\int x^2 \\ln x\\,dx = \\frac{x^3}{3}\\ln x - \\int \\frac{x^3}{3} \\cdot \\frac{1}{x}\\,dx$$
                <p>Egyszerűsítsünk $x$-szel az integráljel alatt ($x > 0$), majd integráljuk a hatványfüggvényt:</p>
                $$= \\frac{x^3}{3}\\ln x - \\frac{1}{3} \\int x^2\\,dx = \\frac{x^3}{3}\\ln x - \\frac{1}{3} \\cdot \\frac{x^3}{3} + C = \\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C$$
                <p><strong>Válasz:</strong> $\\displaystyle \\int x^{2} \\ln x\\,dx = \\mathbf{\\frac{x^{3}}{3}\\ln x - \\frac{x^{3}}{9} + C}$ ($x > 0$, $C \\in \\mathbb{R}$).</p>
            `
        },
        {
            id: "2023_01_22_kifejtos_4",
            category: "Integrálszámítás",
            year: "2023.01.22.",
            examNumber: 4,
            type: "Vizsga",
            imsc: false,
            title: "4. feladat – Vegyes típusú improprius integrálok konvergenciája*",
            points: "15 pont* (5 + 10)",
            statementHtml: `
                <p><strong>a)</strong> Milyen $\\alpha > 0$ esetén teljesül, hogy $\\int_{0}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx < \\infty$? Válaszát indokolja! (Tanult eredményekre szabad hivatkozni.)</p>
                <p><strong>b)</strong> Számolja ki az $\\int_{0}^{\\infty} \\frac{3x + 8}{x^{2} + 5x + 6}\\,dx$ integrált!</p>
            `,
            solutionHtml: `
                <p><strong>a) A $\\int_{0}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx$ improprius integrál konvergenciavizsgálata:</strong></p>
                <p>Az integrál két szingularitással is rendelkezik: az $x = 0$ alsó határban nem korlátos az integrandus, a felső határ pedig $+\\infty$. Ezért bontsuk fel az integrált az $x = 1$ pontban két improprius integrál összegére:</p>
                $$\\int_{0}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx = \\int_{0}^{1} \\frac{1}{x^{\\alpha}}\\,dx + \\int_{1}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx.$$
                <p>Mivel az integrandus pozitív, az eredeti integrál pontosan akkor véges (konvergens), ha mindkét tag egyszerre véges:</p>
                <ul>
                    <li>Az első, $\\int_{0}^{1} \\frac{1}{x^{\\alpha}}\\,dx$ (másodfajú) improprius integrál pontosan akkor konvergens, ha <strong>$0 < \\alpha < 1$</strong>.</li>
                    <li>A második, $\\int_{1}^{\\infty} \\frac{1}{x^{\\alpha}}\\,dx$ (elsőfajú) improprius integrál pontosan akkor konvergens, ha <strong>$\\alpha > 1$</strong>.</li>
                </ul>
                <p>Mivel a $0 < \\alpha < 1$ és az $\\alpha > 1$ feltételek egyszerre egyetlen valós $\\alpha$ értékre sem teljesülnek, a két tag közül legalább az egyik minden $\\alpha > 0$ esetén $+\\infty$-hez tart.</p>
                <p><strong>Válasz:</strong> <strong>Nincs ilyen $\\alpha > 0$ érték</strong> (az improprius integrál minden $\\alpha > 0$-ra divergens, értéke $+\\infty$).</p>

                <hr>

                <p><strong>b) Az $\\int_{0}^{\\infty} \\frac{3x + 8}{x^{2} + 5x + 6}\\,dx$ integrál kiszámítása:</strong></p>
                <p>Bontsuk szorzattá a nevezőt: $x^2 + 5x + 6 = (x + 2)(x + 3)$. Alkalmazzuk a parciális törtekre bontás módszerét:</p>
                $$\\frac{3x + 8}{x^2 + 5x + 6} = \\frac{A}{x + 2} + \\frac{B}{x + 3} \\implies 3x + 8 = A(x + 3) + B(x + 2)$$
                <p>Helyettesítsük be a gyököket az együtthatók meghatározásához:</p>
                <ul>
                    <li>$x = -2$ esetén: $3(-2) + 8 = A(1) \\implies A = 2$,</li>
                    <li>$x = -3$ esetén: $3(-3) + 8 = B(-1) \\implies -1 = -B \\implies B = 1$.</li>
                </ul>
                <p>Írjuk fel az elsőfajú improprius integrált határértékként:</p>
                $$\\int_{0}^{\\infty} \\frac{3x + 8}{x^{2} + 5x + 6}\\,dx = \\lim_{\\omega \\to \\infty} \\int_{0}^{\\omega} \\left(\\frac{2}{x + 2} + \\frac{1}{x + 3}\\right) dx$$
                <p>Integráljuk tagonként és alkalmazzuk a Newton–Leibniz-formulát ($x \\ge 0$ miatt az argumentumok pozitívak):</p>
                $$= \\lim_{\\omega \\to \\infty} \\Bigl[ 2\\ln(x + 2) + \\ln(x + 3) \\Bigr]_{0}^{\\omega} = \\lim_{\\omega \\to \\infty} \\Bigl( 2\\ln(\\omega + 2) + \\ln(\\omega + 3) - (2\\ln 2 + \\ln 3) \\Bigr)$$
                <p>Mivel $\\omega \\to \\infty$ esetén mind $\\ln(\\omega + 2)$, mind $\\ln(\\omega + 3)$ tart $+\\infty$-be, a határérték $+\\infty$.</p>
                <p><strong>Válasz:</strong> Az improprius integrál <strong>divergens</strong> (értéke <strong>$+\\infty$</strong>).</p>
            `
        },
    ]
};