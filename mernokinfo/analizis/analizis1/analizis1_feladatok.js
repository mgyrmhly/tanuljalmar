const TOPIC_PROBLEMS = {
    derivalas: [
        // Ide másold be a derivalas.html-ből a PROBLEMS tömb teljes tartalmát!
        {
                id: "2024-zh2-a-2",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 2. feladat (2024. nov. 22.)",
                points: "7 + 7 = 14 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő függvények deriváltját! (Számolási szabályokkal.)</p>
                    <p><strong>(a)</strong> $f(x) = \\sqrt{x} \\cdot \\operatorname{arsh}(x^2 + 2)$</p>
                    <p><strong>(b)</strong> $g(x) = \\frac{x^3 \\ln(x)}{x^2 + 2}$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = \\frac{1}{2\\sqrt{x}} \\operatorname{arsh}(x^2 + 2) + \\sqrt{x} \\cdot \\frac{2x}{\\sqrt{1 + (x^2 + 2)^2}}$$
                    <p><strong>(b)</strong></p>
                    $$g'(x) = \\frac{\\left(3x^2 \\ln x + x^3 \\cdot \\frac{1}{x}\\right)(x^2 + 2) - x^3 \\ln(x) \\cdot 2x}{(x^2 + 2)^2}$$
                `
            },
            {
                id: "2024-zh2-a-5",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 5. feladat (2024. nov. 22.)",
                points: "10 pont",
                imsc: true,
                statementHtml: `
                    <p>Határozza meg a következő függvény deriváltját minden $x \\in \\mathbb{R}$ pontban!</p>
                    $$f(x) = \\begin{cases} x^2 \\sin\\left(\\frac{1}{x}\\right), & \\text{ha } x \\ne 0; \\\\ 0, & \\text{ha } x = 0. \\end{cases}$$
                `,
                solutionHtml: `
                    <p><strong>$x \\ne 0$:</strong></p>
                    $$f'(x) = 2x \\sin\\left(\\frac{1}{x}\\right) + x^2 \\cos\\left(\\frac{1}{x}\\right) \\cdot \\frac{-1}{x^2} = 2x \\sin\\left(\\frac{1}{x}\\right) - \\cos\\left(\\frac{1}{x}\\right)$$
                    <p><strong>$x = 0$:</strong> (mivel $h \\to 0$ és $\\sin\\left(\\frac{1}{h}\\right)$ korlátos)</p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{h^2 \\sin\\left(\\frac{1}{h}\\right) - 0}{h} = \\lim_{h \\to 0} h \\sin\\left(\\frac{1}{h}\\right) = 0$$
                `
            },
            {
                id: "2024-zh2-b-2",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 2. feladat (2024. nov. 22.)",
                points: "7 + 7 = 14 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő függvények deriváltját! (Számolási szabályokkal.)</p>
                    <p><strong>(a)</strong> $f(x) = \\sqrt{x} \\cdot \\operatorname{arch}(x^3 + 5)$</p>
                    <p><strong>(b)</strong> $g(x) = \\frac{x^2 \\ln(x)}{x^4 + 1}$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = \\frac{1}{2\\sqrt{x}} \\operatorname{arch}(x^3 + 5) + \\sqrt{x} \\cdot \\frac{3x^2}{\\sqrt{(x^3 + 5)^2 - 1}}$$
                    <p><strong>(b)</strong></p>
                    $$g'(x) = \\frac{\\left(2x \\ln x + x^2 \\cdot \\frac{1}{x}\\right)(x^4 + 1) - x^2 \\ln(x) \\cdot 4x^3}{(x^4 + 1)^2}$$
                `
            },
            {
                id: "2024-zh2-b-5",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 5. feladat (2024. nov. 22.)",
                points: "10 pont",
                imsc: true,
                statementHtml: `
                    <p>Határozza meg a következő függvény deriváltját minden $x \\in \\mathbb{R}$ pontban!</p>
                    $$f(x) = \\begin{cases} x^2 \\cos\\left(\\frac{1}{x}\\right), & \\text{ha } x \\ne 0; \\\\ 0, & \\text{ha } x = 0. \\end{cases}$$
                `,
                solutionHtml: `
                    <p><strong>$x \\ne 0$:</strong></p>
                    $$f'(x) = 2x \\cos\\left(\\frac{1}{x}\\right) - x^2 \\sin\\left(\\frac{1}{x}\\right) \\cdot \\frac{-1}{x^2} = 2x \\cos\\left(\\frac{1}{x}\\right) + \\sin\\left(\\frac{1}{x}\\right)$$
                    <p><strong>$x = 0$:</strong> (mivel $h \\to 0$ és $\\cos\\left(\\frac{1}{h}\\right)$ korlátos)</p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{h^2 \\cos\\left(\\frac{1}{h}\\right) - 0}{h} = \\lim_{h \\to 0} h \\cos\\left(\\frac{1}{h}\\right) = 0$$
                `
            },
            {
                id: "2024-pzh2-a-2",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, α-variáns, 2. feladat (2024. dec. 4.)",
                points: "7 + 7 = 14 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő függvények deriváltját a megadott tartományokon! (Számolási szabályokkal.)</p>
                    <p><strong>(a)</strong> $f(x) = e^{3x^2+2} \\cdot \\sin(\\sqrt{x}) \\quad (x > 0)$</p>
                    <p><strong>(b)</strong> $g(x) = \\frac{x^3 \\operatorname{ch}(3x)}{\\operatorname{arsh}(2x+1)} \\quad (x \\ne -1/2)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = 6x e^{3x^2+2} \\sin(\\sqrt{x}) + e^{3x^2+2} \\cdot \\cos(\\sqrt{x}) \\cdot \\frac{1}{2\\sqrt{x}}$$
                    <p><strong>(b)</strong></p>
                    $$g'(x) = \\frac{\\left(3x^2 \\operatorname{ch}(3x) + x^3 \\cdot 3\\operatorname{sh}(3x)\\right)\\operatorname{arsh}(2x+1) - x^3 \\operatorname{ch}(3x) \\cdot \\frac{2}{\\sqrt{1 + (2x+1)^2}}}{\\operatorname{arsh}^2(2x+1)}$$
                `
            },
            {
                id: "2024-pzh2-a-5",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, α-variáns, 5. feladat (2024. dec. 4.)",
                points: "10 pont",
                imsc: true,
                statementHtml: `
                    <p>$f(x) = x^{\\frac{1}{3}} \\cdot \\sin\\left(x^{\\frac{2}{3}}\\right), \\quad D_f = [0, +\\infty)$</p>
                    <p>Határozza meg $f$ deriváltját minden $x > 0$ pontban, valamint $f$ jobb oldali deriváltját az origóban!</p>
                `,
                solutionHtml: `
                    <p><strong>$x > 0$:</strong></p>
                    $$f'(x) = \\frac{1}{3} x^{-2/3} \\sin\\left(x^{2/3}\\right) + x^{1/3} \\cos\\left(x^{2/3}\\right) \\cdot \\frac{2}{3} x^{-1/3}$$
                    <p><strong>$x = 0$:</strong></p>
                    $$f'_+(0) = \\lim_{h \\to 0^+} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0^+} \\frac{1}{h} \\left( h^{1/3} \\sin\\left(h^{2/3}\\right) - 0 \\right) = \\lim_{h \\to 0^+} \\frac{\\sin\\left(h^{2/3}\\right)}{h^{2/3}} = 1$$
                `
            },
            {
                id: "2024-pzh2-b-2",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, β-variáns, 2. feladat (2024. dec. 4.)",
                points: "7 + 7 = 14 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő függvények deriváltját a megadott tartományokon! (Számolási szabályokkal.)</p>
                    <p><strong>(a)</strong> $f(x) = e^{2x^3+5} \\cdot \\cos(\\sqrt{x}) \\quad (x > 0)$</p>
                    <p><strong>(b)</strong> $g(x) = \\frac{x^2 \\operatorname{sh}(5x)}{\\operatorname{arch}(2x+1)} \\quad (x > -1/2)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = 6x^2 e^{2x^3+5} \\cdot \\cos(\\sqrt{x}) + e^{2x^3+5} \\cdot (-\\sin(\\sqrt{x})) \\cdot \\frac{1}{2\\sqrt{x}}$$
                    <p><strong>(b)</strong> (megjegyzés: $\\operatorname{arch}(2x+1)$ értelmezési tartománya $2x+1 > 1$, azaz $x > 0$)</p>
                    $$g'(x) = \\frac{\\left(2x \\operatorname{sh}(5x) + x^2 \\cdot 5\\operatorname{ch}(5x)\\right)\\operatorname{arch}(2x+1) - x^2 \\operatorname{sh}(5x) \\cdot \\frac{2}{\\sqrt{(2x+1)^2 - 1}}}{\\operatorname{arch}^2(2x+1)}$$
                `
            },
            {
                id: "2024-pzh2-b-5",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, β-variáns, 5. feladat (2024. dec. 4.)",
                points: "10 pont",
                imsc: true,
                statementHtml: `
                    <p>$f(x) = x^{\\frac{2}{3}} \\cdot \\sin\\left(x^{\\frac{1}{3}}\\right), \\quad D_f = [0, +\\infty)$</p>
                    <p>Határozza meg $f$ deriváltját minden $x > 0$ pontban, valamint $f$ jobb oldali deriváltját az origóban!</p>
                `,
                solutionHtml: `
                    <p><strong>$x > 0$:</strong></p>
                    $$f'(x) = \\frac{2}{3} x^{-1/3} \\sin\\left(x^{1/3}\\right) + x^{2/3} \\cos\\left(x^{1/3}\\right) \\cdot \\frac{1}{3} x^{-2/3}$$
                    <p><strong>$x = 0$:</strong></p>
                    $$f'_+(0) = \\lim_{h \\to 0^+} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0^+} \\frac{1}{h} \\left( h^{2/3} \\sin\\left(h^{1/3}\\right) - 0 \\right) = \\lim_{h \\to 0^+} \\frac{\\sin\\left(h^{1/3}\\right)}{h^{1/3}} = 1$$
                `
            },
            {
                id: "2024-ppzh2-2",
                year: "2024",
                type: "Aláíráspótló ZH",
                title: "Aláíráspótló 2. zárthelyi, 2. feladat (2024. dec. 11.)",
                points: "7 + 7 = 14 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő függvények deriváltját! (Számolási szabályokkal.)</p>
                    <p><strong>(a)</strong> $f(x) = \\arcsin\\left(\\frac{x^2}{x^2 + 1}\\right)$</p>
                    <p><strong>(b)</strong> $g(x) = \\operatorname{arctg}(3\\sqrt{x}) \\cdot \\operatorname{arsh}(2x + 5) \\quad (x > 0)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = \\frac{1}{\\sqrt{1 - \\left(\\frac{x^2}{1 + x^2}\\right)^2}} \\cdot \\frac{2x(x^2 + 1) - x^2 \\cdot 2x}{(x^2 + 1)^2}$$
                    <p><strong>(b)</strong> $(x > 0)$</p>
                    $$g'(x) = \\frac{1}{1 + 9x} \\cdot \\frac{3}{2\\sqrt{x}} \\operatorname{arsh}(2x + 5) + \\operatorname{arctg}(3\\sqrt{x}) \\cdot \\frac{2}{\\sqrt{1 + (2x + 5)^2}}$$
                `
            },
            {
                id: "2022-zh2-a-1",
                year: "2022",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 1. feladat (2022. nov. 22.)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <ul>
                        <li>Hol deriválható az $f(x) = \\sin\\left(\\frac{2x^3\\operatorname{arctg}(x^2)}{2^x}\\right)$ függvény? Adja meg a deriváltfüggvényt!</li>
                        <li>Hol deriválható a $g(x) = |x|\\ln(|x| + 1)$ függvény? Adja meg a deriváltfüggvényt!</li>
                    </ul>
                `,
                solutionHtml: `
                    <p><strong>$f(x)$ deriválhatósága és deriváltja:</strong> (Mindenhol deriválható, $D_{f'} = \\mathbb{R}$.) [12p.]</p>
                    $$f'(x) = \\cos\\left(\\frac{2x^3\\operatorname{arctg}(x^2)}{2^x}\\right) \\cdot \\frac{\\left(6x^2\\operatorname{arctg}(x^2) + 2x^3\\frac{2x}{x^4+1}\\right)2^x - 2x^3\\operatorname{arctg}(x^2)2^x\\ln 2}{4^x}$$
                    <p><strong>$g(x)$ deriválhatósága és deriváltja:</strong> (Mindenhol deriválható, $D_{g'} = \\mathbb{R}$.) [12p.]</p>
                    $$g'(0) = \\lim_{x \\to 0} \\frac{g(x) - g(0)}{x - 0} = \\lim_{x \\to 0} \\left( \\frac{|x|}{x} \\ln(|x| + 1) \\right) = 0$$
                    <p>Ha $x > 0$, akkor $g'(x) = (x\\ln(x + 1))' = \\ln(x + 1) + \\frac{x}{x + 1}$.</p>
                    <p>Ha $x < 0$, akkor $g'(x) = (-x\\ln(1 - x))' = -\\ln(1 - x) + \\frac{x}{1 - x}$.</p>
                `
            },
            {
                id: "2022-zh2-b-1",
                year: "2022",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 1. feladat (2022. nov. 22.)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <ul>
                        <li>Hol deriválható az $f(x) = |x|\\ln(|x| + 1)$ függvény? Adja meg a deriváltfüggvényt!</li>
                        <li>Hol deriválható a $g(x) = \\cos\\left(\\frac{3x^2\\operatorname{arctg}(x^2)}{3^x}\\right)$ függvény? Adja meg a deriváltfüggvényt!</li>
                    </ul>
                `,
                solutionHtml: `
                    <p><strong>$f(x)$ deriválhatósága és deriváltja:</strong> (Mindenhol deriválható, $D_{f'} = \\mathbb{R}$.) [12p.]</p>
                    $$f'(0) = \\lim_{x \\to 0} \\frac{f(x) - f(0)}{x - 0} = \\lim_{x \\to 0} \\left( \\frac{|x|}{x} \\ln(|x| + 1) \\right) = 0$$
                    <p>Ha $x > 0$, akkor $f'(x) = (x\\ln(x + 1))' = \\ln(x + 1) + \\frac{x}{x + 1}$.</p>
                    <p>Ha $x < 0$, akkor $f'(x) = (-x\\ln(1 - x))' = -\\ln(1 - x) + \\frac{x}{1 - x}$.</p>
                    <p><strong>$g(x)$ deriválhatósága és deriváltja:</strong> (Mindenhol deriválható, $D_{g'} = \\mathbb{R}$.) [12p.]</p>
                    $$g'(x) = -\\sin\\left(\\frac{3x^2\\operatorname{arctg}(x^2)}{3^x}\\right) \\cdot \\frac{\\left(6x\\operatorname{arctg}(x^2) + 3x^2\\frac{2x}{x^4+1}\\right)3^x - 3x^2\\operatorname{arctg}(x^2)3^x\\ln 3}{9^x}$$
                `
            },
            {
                id: "2022-pzh2-a-4",
                year: "2022",
                type: "Pót-ZH",
                title: "2. pót-ZH, α-variáns, 4. feladat (2022. nov. 29.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg az</p>
                    $$f(x) = \\sqrt[3]{x(x + 2)} \\cdot \\sin\\left(\\frac{\\pi}{4}x\\right)$$
                    <p>függvény alábbi érintőegyenesei közül azokat, amelyek léteznek!</p>
                    <p><strong>(a)</strong> $x_0 = 2$ pontbeli érintőegyenes;</p>
                    <p><strong>(b)</strong> $x_0 = 0$ pontbeli érintőegyenes;</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> [15p.] Ha $x \\notin \\{0, -2\\}$, akkor:</p>
                    $$f'(x) = \\frac{1}{3\\sqrt[3]{(x(x + 2))^2}}(2x + 2)\\sin\\left(\\frac{\\pi}{4}x\\right) + \\sqrt[3]{x(x + 2)} \\cdot \\frac{\\pi}{4}\\cos\\left(\\frac{\\pi}{4}x\\right)$$
                    <p>Így $f'(2) = \\frac{1}{3\\sqrt[3]{64}} \\cdot 6 \\cdot 1 + 0 = \\frac{6}{12} = \\frac{1}{2}$ és $f(2) = 2 \\cdot 1 = 2$, tehát az érintőegyenes: $y = f'(2)(x - 2) + f(2) = \\frac{x}{2} + 1$.</p>
                    <p><strong>(b)</strong> [10p.]</p>
                    $$f'(0) = \\lim_{x \\to 0} \\frac{f(x) - f(0)}{x - 0} = \\lim_{x \\to 0} \\sqrt[3]{x(x + 2)} \\cdot \\frac{\\sin\\left(\\frac{\\pi}{4}x\\right)}{\\frac{\\pi}{4}x} \\cdot \\frac{\\pi}{4} = 0 \\cdot 1 \\cdot \\frac{\\pi}{4} = 0$$
                    <p>És $f(0) = 0$, így az érintőegyenes: $y = 0$.</p>
                `
            },
            {
                id: "2022-pzh2-b-1",
                year: "2022",
                type: "Pót-ZH",
                title: "2. pót-ZH, β-variáns, 1. feladat (2022. nov. 29.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg az</p>
                    $$f(x) = \\sqrt[3]{x(x + 2)} \\cdot \\sin\\left(\\frac{\\pi}{4}x\\right)$$
                    <p>függvény alábbi érintőegyenesei közül azokat, amelyek léteznek!</p>
                    <p><strong>(a)</strong> $x_0 = -2$ pontbeli érintőegyenes;</p>
                    <p><strong>(b)</strong> $x_0 = 2$ pontbeli érintőegyenes;</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> [10p.]</p>
                    $$\\lim_{x \\to -2} \\frac{f(x) - f(-2)}{x - (-2)} = \\lim_{x \\to -2} \\frac{\\sqrt[3]{x(x + 2)}\\sin\\left(\\frac{\\pi}{4}x\\right)}{x + 2} = \\lim_{x \\to -2} \\frac{\\sqrt[3]{x}\\sin\\left(\\frac{\\pi}{4}x\\right)}{\\sqrt[3]{(x + 2)^2}} = \\infty$$
                    <p>(mivel $\\sqrt[3]{-2}\\sin\\left(-\\frac{\\pi}{2}\\right) = \\sqrt[3]{2} > 0$), így $f$ nem deriválható $x_0 = -2$-ben, és <strong>nincs érintőegyenes</strong>.</p>
                    <p><strong>(b)</strong> [15p.] Ha $x \\notin \\{0, -2\\}$, akkor:</p>
                    $$f'(x) = \\frac{1}{3\\sqrt[3]{(x(x + 2))^2}}(2x + 2)\\sin\\left(\\frac{\\pi}{4}x\\right) + \\sqrt[3]{x(x + 2)} \\cdot \\frac{\\pi}{4}\\cos\\left(\\frac{\\pi}{4}x\\right)$$
                    <p>Így $f'(2) = \\frac{1}{2}$ és $f(2) = 2$, tehát az érintőegyenes: $y = f'(2)(x - 2) + f(2) = \\frac{x}{2} + 1$.</p>
                `
            },
            {
                id: "2022-ppzh2-a-1",
                year: "2022",
                type: "Aláíráspótló ZH",
                title: "2. aláíráspótló ZH, α-variáns, 1. feladat (2022. dec. 14.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <ul>
                        <li>Hol deriválható az $f(x) = \\ln\\left(\\left(\\frac{2x^3}{e^x}\\right)^2 + 2\\right)$ függvény? Adja meg a deriváltfüggvényt!</li>
                        <li>Hol deriválható a $g(x) = \\sqrt[3]{x}\\cos x$ függvény? Adja meg a deriváltfüggvényt!</li>
                    </ul>
                `,
                solutionHtml: `
                    <p><strong>$f(x)$ deriválhatósága és deriváltja:</strong> (Mindenhol deriválható, $D_{f'} = \\mathbb{R}$.) [13p.]</p>
                    $$f'(x) = \\frac{1}{\\left(\\frac{2x^3}{e^x}\\right)^2 + 2} \\cdot 2\\left(\\frac{2x^3}{e^x}\\right) \\cdot \\frac{6x^2 e^x - 2x^3 e^x}{e^{2x}} = \\frac{12x^5 - 4x^6}{2x^6 + e^{2x}}$$
                    <p><strong>$g(x)$ deriválhatósága és deriváltja:</strong> ($D_{g'} = \\mathbb{R} \\setminus \\{0\\}$) [6p. + 6p.]</p>
                    $$\\lim_{x \\to 0} \\frac{g(x) - g(0)}{x - 0} = \\lim_{x \\to 0} \\frac{\\sqrt[3]{x}\\cos x}{x} = \\lim_{x \\to 0} \\frac{\\cos x}{(\\sqrt[3]{x})^2} = \\infty$$
                    <p>Így $g$ a $0$-ban nem deriválható.</p>
                    <p>Mindenhol máshol ($x \\ne 0$): $g'(x) = \\frac{1}{3(\\sqrt[3]{x})^2}\\cos x - \\sqrt[3]{x}\\sin x$.</p>
                `
            },
            {
                id: "2021-pzh2-a-3",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, α-variáns, 3. feladat (2021. nov. 30.)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Hol differenciálható az</p>
                    $$f(x) = 3^{x^2 - 2}\\arcsin\\frac{x + 3}{4}$$
                    <p>függvény? Határozza meg az érintőegyenesének egyenletét az $x = -1$ pontban!</p>
                `,
                solutionHtml: `
                    <p>$D_f = [-7, 1]$ [2p.], $f(-1) = 3^{-1}\\arcsin\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{18}$ [2p.].</p>
                    $$f'(x) = \\ln 3 \\cdot 2x \\cdot 3^{x^2 - 2}\\arcsin\\frac{x + 3}{4} + \\frac{3^{x^2 - 2}}{\\sqrt{16 - (x + 3)^2}} \\quad [5\\text{p.}]$$
                    <p>$D_{f'} = (-7, 1)$ [2p.].</p>
                    $$f'(-1) = \\frac{-\\pi\\ln 3}{9} + \\frac{1}{3\\sqrt{12}} \\quad [3\\text{p.}]$$
                    <p>Így az érintőegyenes egyenlete: $y = \\left(\\frac{-\\pi\\ln 3}{9} + \\frac{1}{3\\sqrt{12}}\\right)(x + 1) + \\frac{\\pi}{18}$ [4p.].</p>
                `
            },
            {
                id: "2021-pzh2-b-3",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, β-variáns, 3. feladat (2021. nov. 30.)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Hol differenciálható az</p>
                    $$f(x) = 2^{x^2 - 1}\\arcsin\\frac{x + 3}{2}$$
                    <p>függvény? Határozza meg az érintőegyenesének egyenletét az $x = -2$ pontban!</p>
                `,
                solutionHtml: `
                    <p>$D_f = [-5, -1]$ [2p.], $f(-2) = 2^3\\arcsin\\left(\\frac{1}{2}\\right) = \\frac{4\\pi}{3}$ [2p.].</p>
                    $$f'(x) = \\ln 2 \\cdot 2x \\cdot 2^{x^2 - 1}\\arcsin\\frac{x + 3}{2} + \\frac{2^{x^2 - 1}}{\\sqrt{4 - (x + 3)^2}} \\quad [5\\text{p.}]$$
                    <p>$D_{f'} = (-5, -1)$ [2p.].</p>
                    $$f'(-2) = \\frac{-16\\pi\\ln 2}{3} + \\frac{8}{\\sqrt{3}} \\quad [3\\text{p.}]$$
                    <p>Így az érintőegyenes egyenlete: $y = \\left(\\frac{-16\\pi\\ln 2}{3} + \\frac{8}{\\sqrt{3}}\\right)(x + 2) + \\frac{4\\pi}{3}$ [4p.].</p>
                `
            },

            // ==========================================
            // FELADATGYŰJTEMÉNY (4.1 – 4.4. FEJEZETEK)
            // ==========================================
            {
                id: "gyujt-4-1",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.1. fejezet, 1. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>A derivált definíciójával határozza meg az alábbi deriváltat!</p>
                    <p>$f(x) = \\sqrt{6x + 1}, \\qquad f'(4) = ?$</p>
                `,
                solutionHtml: `
                    $$f'(4) = \\lim_{h \\to 0} \\frac{f(4 + h) - f(4)}{h} = \\lim_{h \\to 0} \\frac{\\sqrt{6(4 + h) + 1} - 5}{h} =$$
                    $$= \\lim_{h \\to 0} \\frac{\\sqrt{25 + 6h} - 5}{h} \\cdot \\frac{\\sqrt{25 + 6h} + 5}{\\sqrt{25 + 6h} + 5} = \\lim_{h \\to 0} \\frac{25 + 6h - 25}{h(\\sqrt{25 + 6h} + 5)} = \\lim_{h \\to 0} \\frac{6}{\\sqrt{25 + 6h} + 5} = \\frac{6}{10} = \\frac{3}{5}$$
                `
            },
            {
                id: "gyujt-4-2",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.1. fejezet, 2. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>A derivált definíciójával határozza meg az alábbi deriváltat!</p>
                    <p>$f(x) = \\frac{1}{\\sqrt{2x + 7}}, \\qquad f'(1) = ?$</p>
                `,
                solutionHtml: `
                    $$f'(1) = \\lim_{h \\to 0} \\frac{f(1 + h) - f(1)}{h} = \\lim_{h \\to 0} \\frac{\\frac{1}{\\sqrt{2(1 + h) + 7}} - \\frac{1}{3}}{h} =$$
                    $$= \\lim_{h \\to 0} \\frac{3 - \\sqrt{9 + 2h}}{3h\\sqrt{9 + 2h}} \\cdot \\frac{3 + \\sqrt{9 + 2h}}{3 + \\sqrt{9 + 2h}} = \\lim_{h \\to 0} \\frac{-2h}{3h\\sqrt{9 + 2h}(3 + \\sqrt{9 + 2h})} = -\\frac{1}{27}$$
                `
            },
            {
                id: "gyujt-4-3",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.1. fejezet, 3. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>A derivált definíciójával határozza meg az alábbi deriváltat!</p>
                    <p>$f(x) = \\frac{1}{3x + 1}, \\qquad f'(-1) = ?$</p>
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a feladatgyűjteményben a megoldás helye üresen maradt.)</em></p>
                    <p>Mivel $f(-1) = \\frac{1}{-2} = -\\frac{1}{2}$:</p>
                    $$f'(-1) = \\lim_{h \\to 0} \\frac{f(-1 + h) - f(-1)}{h} = \\lim_{h \\to 0} \\frac{\\frac{1}{3(-1 + h) + 1} - \\left(-\\frac{1}{2}\\right)}{h} = \\lim_{h \\to 0} \\frac{\\frac{1}{3h - 2} + \\frac{1}{2}}{h} =$$
                    $$= \\lim_{h \\to 0} \\frac{2 + (3h - 2)}{2h(3h - 2)} = \\lim_{h \\to 0} \\frac{3h}{2h(3h - 2)} = \\lim_{h \\to 0} \\frac{3}{2(3h - 2)} = -\\frac{3}{4}$$
                `
            },
            {
                id: "gyujt-4-4",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.1. fejezet, 4. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>A definícióval határozza meg az alábbi deriváltakat!</p>
                    <p><strong>(a)</strong> $f(x) = \\sqrt{1 - 3x}, \\qquad f'(-3) = ?$</p>
                    <p><strong>(b)</strong> $f(x) = \\frac{1}{x - 5}, \\qquad f'(6) = ?$</p>
                    <p><strong>(c)</strong> $f(x) = \\frac{x - 1}{x + 1}, \\qquad f'(2) = ?$</p>
                    <p><strong>(d)</strong> $f(x) = \\sqrt{x^2 - 4x + 4} \\cdot \\sin(x - 2), \\qquad f'(2) = ?$</p>
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a feladatgyűjteményben nincs kidolgozva.)</em></p>
                    <p><strong>(a)</strong> $f(-3) = \\sqrt{10}$:</p>
                    $$f'(-3) = \\lim_{h \\to 0} \\frac{\\sqrt{10 - 3h} - \\sqrt{10}}{h} = \\lim_{h \\to 0} \\frac{-3h}{h(\\sqrt{10 - 3h} + \\sqrt{10})} = -\\frac{3}{2\\sqrt{10}}$$
                    <p><strong>(b)</strong> $f(6) = 1$:</p>
                    $$f'(6) = \\lim_{h \\to 0} \\frac{\\frac{1}{1 + h} - 1}{h} = \\lim_{h \\to 0} \\frac{-h}{h(1 + h)} = -1$$
                    <p><strong>(c)</strong> $f(2) = \\frac{1}{3}$:</p>
                    $$f'(2) = \\lim_{h \\to 0} \\frac{\\frac{1 + h}{3 + h} - \\frac{1}{3}}{h} = \\lim_{h \\to 0} \\frac{3 + 3h - (3 + h)}{3h(3 + h)} = \\lim_{h \\to 0} \\frac{2h}{3h(3 + h)} = \\frac{2}{9}$$
                    <p><strong>(d)</strong> Mivel $\\sqrt{x^2 - 4x + 4} = |x - 2|$ és $f(2) = 0$:</p>
                    $$f'(2) = \\lim_{h \\to 0} \\frac{|h|\\sin(h) - 0}{h} = \\lim_{h \\to 0} \\frac{|h|}{h} \\sin(h) = 0$$
                    <p>(mivel $\\frac{|h|}{h} = \\pm 1$ korlátos, $\\sin(h) \\to 0$).</p>
                `
            },
            {
                id: "gyujt-4-5",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.1. fejezet, 5. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p><strong>Tétel:</strong> $(\\cos x)' = -\\sin x, \\quad x \\in \\mathbb{R}$</p>
                    <p>Bizonyítsa be a tételt! (Hasonlóan igazolható, hogy $(\\sin x)' = \\cos x$.)</p>
                `,
                solutionHtml: `
                    <p>Legyen $f(x) := \\cos x$:</p>
                    $$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h} = \\lim_{h \\to 0} \\frac{\\cos(x + h) - \\cos x}{h} =$$
                    $$= \\lim_{h \\to 0} \\frac{\\cos x \\cdot \\cos h - \\sin x \\cdot \\sin h - \\cos x}{h} = \\lim_{h \\to 0} \\left( \\cos x \\cdot \\frac{\\cos h - 1}{h} - \\sin x \\cdot \\frac{\\sin h}{h} \\right) = -\\sin x$$
                    <p>Ugyanis: $\\lim_{h \\to 0} \\frac{\\cos h - 1}{h} = \\lim_{h \\to 0} \\frac{-2\\sin^2 \\frac{h}{2}}{h} = \\lim_{h \\to 0} \\left(-\\frac{\\sin \\frac{h}{2}}{\\frac{h}{2}} \\sin \\frac{h}{2}\\right) = -1 \\cdot 0 = 0$, valamint $\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1$.</p>
                `
            },
            {
                id: "gyujt-4-6",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.2. fejezet, 6. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p><strong>Tétel:</strong></p>
                    <p><strong>(a)</strong> $(\\operatorname{tg} x)' = \\frac{1}{\\cos^2 x}, \\quad x \\ne \\frac{\\pi}{2} + k\\pi$</p>
                    <p><strong>(b)</strong> $(\\operatorname{ctg} x)' = -\\frac{1}{\\sin^2 x}, \\quad x \\ne k\\pi$</p>
                    <p>Bizonyítsa be az állításokat!</p>
                `,
                solutionHtml: `
                    <p>A hányadosfüggvény deriválási szabályát és a függvények definícióját használjuk fel:</p>
                    <p><strong>(a)</strong> $(x \\ne \\frac{\\pi}{2} + k\\pi)$</p>
                    $$(\\operatorname{tg} x)' = \\left(\\frac{\\sin x}{\\cos x}\\right)' = \\frac{(\\sin x)'\\cos x - \\sin x(\\cos x)'}{\\cos^2 x} = \\frac{\\cos^2 x + \\sin^2 x}{\\cos^2 x} = \\frac{1}{\\cos^2 x}$$
                    <p><strong>(b)</strong> $(x \\ne k\\pi)$</p>
                    $$(\\operatorname{ctg} x)' = \\left(\\frac{\\cos x}{\\sin x}\\right)' = \\frac{(\\cos x)'\\sin x - \\cos x(\\sin x)'}{\\sin^2 x} = \\frac{-\\sin^2 x - \\cos^2 x}{\\sin^2 x} = -\\frac{1}{\\sin^2 x}$$
                `
            },
            {
                id: "gyujt-4-7",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.2. fejezet, 7. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Deriválja az alábbi függvényeket!</p>
                    <p><strong>(a)</strong> $\\frac{x^2 - 2x + 3}{2x^2 + 7}$</p>
                    <p><strong>(b)</strong> $(x^2 + 1)\\sqrt{1 + 2x^4}$</p>
                    <p><strong>(c)</strong> $\\frac{x^2 + 5x^3}{\\sqrt{2x^6 + 3}}$</p>
                    <p><strong>(d)</strong> $(x^3 + 2x^2 - x)^6$</p>
                    <p><strong>(e)</strong> $\\sin 3x$</p>
                    <p><strong>(f)</strong> $\\sin^3 2x$</p>
                    <p><strong>(g)</strong> $\\sin x^3$</p>
                    <p><strong>(h)</strong> $\\sin^5 2x^3$</p>
                    <p><strong>(i)</strong> $(x^3 + \\cos^2 x^4)^3$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\left(\\frac{x^2 - 2x + 3}{2x^2 + 7}\\right)' = \\frac{(2x - 2)(2x^2 + 7) - (x^2 - 2x + 3)\\cdot 4x}{(2x^2 + 7)^2}$</p>
                    <p><strong>(b)</strong> $\\left((x^2 + 1)\\sqrt{1 + 2x^4}\\right)' = 2x\\sqrt{1 + 2x^4} + (x^2 + 1)\\frac{1}{2}(1 + 2x^4)^{-1/2} \\cdot 8x^3$</p>
                    <p><strong>(c)</strong> $\\left(\\frac{x^2 + 5x^3}{\\sqrt{2x^6 + 3}}\\right)' = \\frac{(2x + 15x^2)\\sqrt{2x^6 + 3} - (x^2 + 5x^3)\\frac{1}{2}(2x^6 + 3)^{-1/2}\\cdot 12x^5}{2x^6 + 3}$</p>
                    <p><strong>(d)</strong> $\\left((x^3 + 2x^2 - x)^6\\right)' = 6(x^3 + 2x^2 - x)^5 (3x^2 + 4x - 1)$</p>
                    <p><strong>(e)</strong> $(\\sin 3x)' = 3\\cos 3x$</p>
                    <p><strong>(f)</strong> $(\\sin^3 2x)' = 3\\sin^2 2x \\cdot \\cos 2x \\cdot 2 = 6\\sin^2 2x \\cos 2x$</p>
                    <p><strong>(g)</strong> $(\\sin x^3)' = \\cos x^3 \\cdot 3x^2$</p>
                    <p><strong>(h)</strong> $(\\sin^5 2x^3)' = 5\\sin^4 2x^3 \\cdot \\cos 2x^3 \\cdot 6x^2 = 30x^2 \\sin^4 2x^3 \\cos 2x^3$</p>
                    <p><strong>(i)</strong> $\\left((x^3 + \\cos^2 x^4)^3\\right)' = 3(x^3 + \\cos^2 x^4)^2 \\left(3x^2 - 8x^3 \\cos x^4 \\sin x^4\\right)$</p>
                `
            },
            {
                id: "gyujt-4-8",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.2. fejezet, 8. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a deriváltfüggvényt, ahol az létezik!</p>
                    $$f(x) = \\begin{cases} \\frac{1}{\\cos^2(4x) + 3} - \\frac{8}{(x - 2)^4}, & \\text{ha } x \\ge 0; \\\\ \\frac{\\sin^2 3x}{7x^2}, & \\text{ha } x < 0. \\end{cases}$$
                `,
                solutionHtml: `
                    <p>$f'(2)$ nem létezik, mert a függvény nem értelmezett $x = 2$-ben.</p>
                    <p>Jobb és bal oldali határérték $x = 0$-ban:</p>
                    $$f(0 + 0) = \\lim_{x \\to 0^+} \\left(\\frac{1}{\\cos^2(4x) + 3} - \\frac{8}{(x - 2)^4}\\right) = \\frac{1}{4} - \\frac{1}{2} = -\\frac{1}{4}$$
                    $$f(0 - 0) = \\lim_{x \\to 0^-} \\frac{\\sin^2 3x}{7x^2} = \\lim_{x \\to 0^-} \\left(\\frac{\\sin 3x}{3x}\\right)^2 \\cdot \\frac{9}{7} = \\frac{9}{7} \\ne f(0 + 0)$$
                    <p>$f'(0)$ nem létezik, mert a függvény nem folytonos $x = 0$-ban.</p>
                    <p>Ha $x \\ne 0$ és $x \\ne 2$, akkor $f$ deriválható:</p>
                    $$f'(x) = \\begin{cases} \\frac{8\\cos 4x \\sin 4x}{(\\cos^2 4x + 3)^2} + 32(x - 2)^{-5}, & \\text{ha } x > 0 \\text{ és } x \\ne 2; \\\\ \\frac{6\\sin 3x \\cos 3x \\cdot 7x^2 - 14x \\sin^2 3x}{49x^4}, & \\text{ha } x < 0. \\end{cases}$$
                `
            },
            {
                id: "gyujt-4-9",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.3. fejezet, 9. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = \\sqrt[3]{x}$. Mutassuk meg, hogy $f'(0)$ nem létezik!</p>
                `,
                solutionHtml: `
                    $$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{\\sqrt[3]{h} - 0}{h} = \\lim_{h \\to 0} \\frac{1}{\\sqrt[3]{h^2}} = \\infty$$
                    <p>Tehát $f'(0)$ nem létezik.</p>
                `
            },
            {
                id: "gyujt-4-10",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.3. fejezet, 10. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg az $f(x) = \\sqrt[3]{x}\\sin\\sqrt[3]{x^2}$ függvény deriváltját! ($x = 0$-ban a definícióval dolgozzon!)</p>
                `,
                solutionHtml: `
                    <p>Ha $x \\ne 0$, akkor deriválható függvények összetétele és:</p>
                    $$f'(x) = \\frac{1}{3}x^{-2/3}\\sin\\sqrt[3]{x^2} + \\sqrt[3]{x}(\\cos\\sqrt[3]{x^2})\\frac{2}{3}x^{-1/3}$$
                    <p>Ha $x = 0$, akkor a definícióval dolgozunk:</p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{\\sqrt[3]{h}\\sin\\sqrt[3]{h^2} - 0}{h} = \\lim_{h \\to 0} \\frac{\\sqrt[3]{h}}{\\sqrt[3]{h}} \\cdot \\frac{\\sin\\sqrt[3]{h^2}}{\\sqrt[3]{h^2}} = 1$$
                `
            },
            {
                id: "gyujt-4-11",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.3. fejezet, 11. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = \\sqrt[5]{x^3 \\operatorname{tg}(5x^2)}, \\quad |x| < \\frac{1}{\\sqrt{5}}$.</p>
                    <p><strong>(a)</strong> $f'(x) = ?$ ha $x \\ne 0$</p>
                    <p><strong>(b)</strong> A derivált definíciója alapján határozza meg $f'(0)$ értékét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Ha $x \\ne 0$, akkor létezik a derivált:</p>
                    $$f'(x) = \\left((x^3 \\operatorname{tg} 5x^2)^{1/5}\\right)' = \\frac{1}{5}(x^3 \\operatorname{tg} 5x^2)^{-4/5} \\cdot \\left(3x^2 \\operatorname{tg} 5x^2 + x^3 \\frac{10x}{\\cos^2 5x^2}\\right)$$
                    <p><strong>(b)</strong></p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{\\sqrt[5]{h^3 \\operatorname{tg} 5h^2}}{h} = \\lim_{h \\to 0} \\frac{\\sqrt[5]{h^3 \\frac{\\sin 5h^2}{\\cos 5h^2}}}{\\sqrt[5]{h^5}} =$$
                    $$= \\lim_{h \\to 0} \\sqrt[5]{\\frac{\\sin 5h^2}{5h^2}} \\cdot \\frac{\\sqrt[5]{5}}{\\sqrt[5]{\\cos 5h^2}} = 1 \\cdot \\frac{\\sqrt[5]{5}}{1} = \\sqrt[5]{5}$$
                `
            },
            {
                id: "gyujt-4-12",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.3. fejezet, 12. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg az $f(x) = |x - 1| \\cdot \\sin(2x - 2)$ függvény deriváltját!</p>
                `,
                solutionHtml: `
                    <p>Legyen $g(x) := (x - 1)\\sin(2x - 2)$, ami mindenütt deriválható: $g'(x) = \\sin(2x - 2) + 2(x - 1)\\cos(2x - 2)$.</p>
                    <p>Ekkor $f(x) = g(x)$, ha $x \\ge 1$, és $f(x) = -g(x)$, ha $x < 1$. Így $x > 1$ esetén $f'(x) = g'(x)$, míg $x < 1$ esetén $f'(x) = -g'(x)$.</p>
                    <p>$x = 1$-ben definícióval:</p>
                    $$f'(1) = \\lim_{x \\to 1} \\frac{f(x) - f(1)}{x - 1} = \\lim_{x \\to 1} \\frac{|x - 1|\\sin(2x - 2) - 0}{x - 1} = \\lim_{x \\to 1} |x - 1| \\cdot \\frac{\\sin 2(x - 1)}{2(x - 1)} \\cdot 2 = 0 \\cdot 1 \\cdot 2 = 0$$
                `
            },
            {
                id: "gyujt-4-13",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.3. fejezet, 13. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg az alábbi függvény deriváltját minden $x \\in \\mathbb{R}$ helyen!</p>
                    $$f(x) = \\begin{cases} 3x^2 \\sin\\frac{1}{x}, & \\text{ha } x \\ne 0; \\\\ 0, & \\text{ha } x = 0. \\end{cases}$$
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a feladatgyűjteményben a megoldás helye üresen maradt.)</em></p>
                    <p>Ha $x \\ne 0$, akkor:</p>
                    $$f'(x) = 6x \\sin\\frac{1}{x} + 3x^2 \\cos\\frac{1}{x} \\cdot \\left(-\\frac{1}{x^2}\\right) = 6x \\sin\\frac{1}{x} - 3\\cos\\frac{1}{x}$$
                    <p>Ha $x = 0$, akkor a definíció szerint:</p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{3h^2 \\sin\\frac{1}{h} - 0}{h} = \\lim_{h \\to 0} 3h \\sin\\frac{1}{h} = 0$$
                    <p>(mivel $3h \\to 0$ és $\\sin\\frac{1}{h}$ korlátos).</p>
                `
            },
            {
                id: "gyujt-4-14",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.3. fejezet, 14. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő függvények deriváltját (illetve az (e) részben a paramétereket)!</p>
                    <p><strong>(a)</strong> $f(x) = |x^2 - 9| \\cdot \\sin(x - 3), \\qquad f'(x) = ?$</p>
                    <p><strong>(b)</strong> $f(x) = |x^3 - 3x^2|, \\qquad f'(x) = ?$</p>
                    <p><strong>(c)</strong> $f(x) = \\sqrt[5]{x^2}\\sin\\sqrt[5]{x^3}, \\qquad f'(x) = ?$</p>
                    <p><strong>(d)</strong> $f(x) = \\begin{cases} \\frac{\\sin 2x^2}{7x^2}, & \\text{ha } x > 0; \\\\ |x(x - 1)|, & \\text{ha } x \\le 0. \\end{cases} \\qquad f'(x) = ?$</p>
                    <p><strong>(e)</strong> $f(x) = \\begin{cases} \\frac{1}{3x - 1}, & \\text{ha } x \\ge 1; \\\\ ax + b, & \\text{ha } x < 1. \\end{cases}$ Adja meg $a$ és $b$ értékét úgy, hogy $f'(1)$ létezzen!</p>
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a feladatgyűjteményben nincs kidolgozva.)</em></p>
                    <p><strong>(a)</strong> Legyen $g(x) = (x^2 - 9)\\sin(x - 3)$, ekkor $g'(x) = 2x\\sin(x - 3) + (x^2 - 9)\\cos(x - 3)$.</p>
                    <p>$x \\in (-\\infty, -3) \\cup (3, \\infty)$ esetén $f'(x) = g'(x)$; $x \\in (-3, 3)$ esetén $f'(x) = -g'(x)$.</p>
                    <p>$x = 3$-ban: $\\lim_{x \\to 3} \\frac{|x - 3|(x + 3)\\sin(x - 3)}{x - 3} = 0$, így $f'(3) = 0$. $x = -3$-ban a bal és jobb oldali derivált eltér ($\\mp 6\\sin(-6) \\ne 0$), így $f'(-3)$ nem létezik.</p>
                    <p><strong>(b)</strong> $f(x) = x^2 |x - 3|$:</p>
                    <p>$x > 3$ esetén $f'(x) = 3x^2 - 6x$; $x < 3$ ($x \\ne 0$) esetén $f'(x) = -3x^2 + 6x$. $x = 0$-ban $\\lim_{h \\to 0} \\frac{h^2|h - 3|}{h} = 0$, így $f'(0) = 0$. $x = 3$-ban $f'_+(3) = 9 \\ne f'_-(3) = -9$, így $f'(3)$ nem létezik.</p>
                    <p><strong>(c)</strong> Ha $x \\ne 0$: $f'(x) = \\frac{2}{5}x^{-3/5}\\sin(x^{3/5}) + \\frac{3}{5}\\cos(x^{3/5})$.</p>
                    <p>Ha $x = 0$: $f'(0) = \\lim_{h \\to 0} \\frac{h^{2/5}\\sin(h^{3/5})}{h} = \\lim_{h \\to 0} \\frac{\\sin(h^{3/5})}{h^{3/5}} = 1$.</p>
                    <p><strong>(d)</strong> Ha $x > 0$: $f'(x) = \\frac{4x\\cos(2x^2) \\cdot 7x^2 - 14x\\sin(2x^2)}{49x^4} = \\frac{4x^2\\cos(2x^2) - 2\\sin(2x^2)}{7x^3}$.</p>
                    <p>Ha $x < 0$, akkor $x(x - 1) > 0$, így $f(x) = x^2 - x$, tehát $f'(x) = 2x - 1$. $x = 0$-ban $f(0^+) = \\frac{2}{7} \\ne f(0) = 0$, nem folytonos, ezért $f'(0)$ nem létezik.</p>
                    <p><strong>(e)</strong> A folytonossághoz $x = 1$-ben: $f(1) = \\frac{1}{2} = a \\cdot 1 + b$. A deriválhatósághoz a féloldali deriváltak egyenlősége kell: $f'_+(1) = \\left.-\\frac{3}{(3x - 1)^2}\\right|_{x=1} = -\\frac{3}{4} = a = f'_-(1)$. Innen $a = -\\frac{3}{4}$ és $b = \\frac{1}{2} - \\left(-\\frac{3}{4}\\right) = \\frac{5}{4}$.</p>
                `
            },
            {
                id: "gyujt-4-17",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 17. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg az $f(x) = \\sqrt[3]{x \\operatorname{arctg} x^2}$ függvény deriváltját! ($x = 0$-ban a definícióval dolgozzon!)</p>
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a gyűjtemény csak utalást ad a $\\lim_{x \\to 0} \\frac{\\operatorname{arctg} x^2}{x^2} = 1$ határértékre.)</em></p>
                    <p>Ha $x \\ne 0$:</p>
                    $$f'(x) = \\frac{1}{3}(x \\operatorname{arctg} x^2)^{-2/3} \\cdot \\left(\\operatorname{arctg} x^2 + x \\cdot \\frac{2x}{1 + x^4}\\right)$$
                    <p>Ha $x = 0$, a definíció szerint:</p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{\\sqrt[3]{h \\operatorname{arctg} h^2} - 0}{h} = \\lim_{h \\to 0} \\sqrt[3]{\\frac{h \\operatorname{arctg} h^2}{h^3}} = \\lim_{h \\to 0} \\sqrt[3]{\\frac{\\operatorname{arctg} h^2}{h^2}} = \\sqrt[3]{1} = 1$$
                `
            },
            {
                id: "gyujt-4-18",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 18. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyenek</p>
                    $$f(x) = \\begin{cases} x \\operatorname{arctg} \\frac{1}{x}, & \\text{ha } x \\ne 0; \\\\ a, & \\text{ha } x = 0; \\end{cases} \\qquad g(x) = \\begin{cases} x^2 \\operatorname{arctg} \\frac{1}{x}, & \\text{ha } x \\ne 0; \\\\ b, & \\text{ha } x = 0. \\end{cases}$$
                    <p><strong>(a)</strong> Határozza meg az $a$ és $b$ paraméterek értékét úgy, hogy az $f$ és $g$ folytonos legyen $x = 0$-ban!</p>
                    <p><strong>(b)</strong> $f'(0) = ? \\qquad g'(0) = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} x \\cdot \\operatorname{arctg}\\frac{1}{x} = 0$ ($0 \\cdot \\text{korlátos}$ alakú). Hasonlóan $\\lim_{x \\to 0} g(x) = 0$. Tehát $a = f(0) := 0$ és $b = g(0) := 0$.</p>
                    <p><strong>(b)</strong></p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{h\\operatorname{arctg}\\frac{1}{h} - 0}{h} = \\lim_{h \\to 0} \\operatorname{arctg}\\frac{1}{h} \\text{ nem létezik}$$
                    <p>(mivel $f'_+(0) = \\frac{\\pi}{2}$ és $f'_-(0) = -\\frac{\\pi}{2}$).</p>
                    $$g'(0) = \\lim_{h \\to 0} \\frac{g(h) - g(0)}{h} = \\lim_{h \\to 0} \\frac{h^2\\operatorname{arctg}\\frac{1}{h} - 0}{h} = \\lim_{h \\to 0} h \\cdot \\operatorname{arctg}\\frac{1}{h} = 0$$
                `
            },
            {
                id: "gyujt-4-19",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 19. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$f(x) = \\begin{cases} \\operatorname{arctg}\\frac{1 + x}{1 - x}, & \\text{ha } x \\ne 1; \\\\ a, & \\text{ha } x = 1. \\end{cases}$$
                    <p><strong>(a)</strong> Megválasztható-e $a$ értéke úgy, hogy az $f$ függvény folytonos legyen $x = 1$-ben?</p>
                    <p><strong>(b)</strong> $f'(x) = ?$ ha $x \\ne 1$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to 1} f'(x) = ?$ Létezik-e $f'(1)$?</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\lim_{x \\to 1^+} \\operatorname{arctg}\\frac{1 + x}{1 - x} = -\\frac{\\pi}{2} \\ne \\lim_{x \\to 1^-} \\operatorname{arctg}\\frac{1 + x}{1 - x} = \\frac{\\pi}{2}$. Mivel nem létezik $x = 1$-ben a határérték, ezért nincs olyan $a$, melyre $f$ folytonos lenne $x = 1$-ben.</p>
                    <p><strong>(b)</strong> Ha $x \\ne 1$:</p>
                    $$f'(x) = \\frac{1}{1 + \\left(\\frac{1 + x}{1 - x}\\right)^2} \\cdot \\left(\\frac{1 + x}{1 - x}\\right)' = \\frac{(1 - x)^2}{(1 - x)^2 + (1 + x)^2} \\cdot \\frac{2}{(1 - x)^2} = \\frac{1}{1 + x^2}$$
                    <p><strong>(c)</strong> $\\lim_{x \\to 1} f'(x) = \\frac{1}{2}$, de $f'(1)$ nem létezik, mert az $f$ függvény nem folytonos $x = 1$-ben.</p>
                `
            },
            {
                id: "gyujt-4-21",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 21. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = 3\\pi - 2\\arcsin(3 - 2x)$.</p>
                    <p><strong>(a)</strong> $D_f = ? \\quad R_f = ? \\quad f'(x) = ?$</p>
                    <p><strong>(b)</strong> Írja fel az $x_0 = \\frac{7}{4}$ pontbeli érintőegyenes egyenletét!</p>
                    <p><strong>(c)</strong> Indokolja meg, hogy $f$-nek létezik az $f^{-1}$ inverze! $f^{-1}(x) = ? \\quad D_{f^{-1}} = ? \\quad R_{f^{-1}} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $-1 \\le 3 - 2x \\le 1 \\implies D_f = [1, 2]$.</p>
                    <p>$3 - 2x \\in [-1, 1] \\implies \\arcsin(3 - 2x) \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\implies R_f = [2\\pi, 4\\pi]$.</p>
                    $$f'(x) = -2 \\cdot \\frac{1}{\\sqrt{1 - (3 - 2x)^2}} \\cdot (-2) = \\frac{4}{\\sqrt{1 - (3 - 2x)^2}}, \\quad x \\in (1, 2)$$
                    <p><strong>(b)</strong> $y_e = f\\left(\\frac{7}{4}\\right) + f'\\left(\\frac{7}{4}\\right)\\left(x - \\frac{7}{4}\\right) = \\frac{10}{3}\\pi + \\frac{8}{\\sqrt{3}}\\left(x - \\frac{7}{4}\\right)$</p>
                    <p><strong>(c)</strong> $f'(x) > 0$, ha $x \\in (1, 2)$ és $f$ folytonos $[1, 2]$-ben, ezért $f$ szigorúan monoton nő $D_f$-en, így a teljes értelmezési tartományban invertálható.</p>
                    <p>$f^{-1}(x) = \\frac{1}{2}\\left(3 - \\sin\\frac{3\\pi - x}{2}\\right), \\quad D_{f^{-1}} = R_f = [2\\pi, 4\\pi], \\quad R_{f^{-1}} = D_f = [1, 2]$.</p>
                `
            },
            {
                id: "gyujt-4-23",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 23. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Deriválja az alábbi függvényeket!</p>
                    $$f(x) = \\begin{cases} \\operatorname{ch} 5x^2, & \\text{ha } x \\ge 0; \\\\ \\operatorname{sh} 2x - 3x, & \\text{ha } x < 0; \\end{cases} \\qquad g(x) = (1 + x^4)^{2x}$$
                `,
                solutionHtml: `
                    <p><strong>$f(x)$ deriválása:</strong></p>
                    <p>$f(0 + 0) = f(0) = \\operatorname{ch} 0 = 1$, míg $f(0 - 0) = 0$, így $f'(0)$ nem létezik ($f$ nem folytonos $x = 0$-ban).</p>
                    $$f'(x) = \\begin{cases} 10x \\operatorname{sh} 5x^2, & \\text{ha } x > 0; \\\\ 2\\operatorname{ch} 2x - 3, & \\text{ha } x < 0. \\end{cases}$$
                    <p><strong>$g(x)$ deriválása:</strong> ($g(x) = e^{2x\\ln(1 + x^4)}$)</p>
                    $$g'(x) = e^{2x\\ln(1 + x^4)} \\cdot \\left(2x\\ln(1 + x^4)\\right)' = (1 + x^4)^{2x} \\cdot \\left(2\\ln(1 + x^4) + \\frac{8x^4}{1 + x^4}\\right)$$
                `
            },
            {
                id: "gyujt-4-24",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 24. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$f(x) = \\begin{cases} x e^{\\frac{1}{(x - 2)^2}}, & \\text{ha } x > 2; \\\\ \\operatorname{ch}^2(x - 2)^3, & \\text{ha } x \\le 2. \\end{cases}$$
                    <p>Írja fel $f'(x)$ értékét, ahol az létezik!</p>
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a feladatgyűjteményben a megoldás helye üresen maradt.)</em></p>
                    <p>$x = 2$-ben: $\\lim_{x \\to 2^+} x e^{\\frac{1}{(x - 2)^2}} = +\\infty \\ne f(2) = \\operatorname{ch}^2(0) = 1$, így $f$ nem folytonos $x = 2$-ben, tehát $f'(2)$ nem létezik.</p>
                    <p>Ha $x \\ne 2$:</p>
                    $$f'(x) = \\begin{cases} e^{\\frac{1}{(x - 2)^2}}\\left(1 - \\frac{2x}{(x - 2)^3}\\right), & \\text{ha } x > 2; \\\\ 6(x - 2)^2 \\operatorname{ch}(x - 2)^3 \\operatorname{sh}(x - 2)^3, & \\text{ha } x < 2. \\end{cases}$$
                `
            },

            // ==========================================
            // AI-GENERÁLT GYAKORLÓFELADATOK (10 DB, ZH SZINT)
            // ==========================================
            {
                id: "ai-deriv-1",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 1. feladat (Deriválási szabályok)",
                points: "7 + 7 = 14 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő függvények deriváltját a megadott tartományokon! (Számolási szabályokkal.)</p>
                    <p><strong>(a)</strong> $f(x) = \\sqrt[3]{x^2 + 1} \\cdot \\operatorname{arctg}(e^{2x}) \\quad (x \\in \\mathbb{R})$</p>
                    <p><strong>(b)</strong> $g(x) = \\frac{e^{3x} \\sin(2x)}{\\operatorname{arch}(x^2 + 2)} \\quad (x > 0)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Szorzat- és láncszabállyal:</p>
                    $$f'(x) = \\frac{1}{3}(x^2 + 1)^{-2/3} \\cdot 2x \\cdot \\operatorname{arctg}(e^{2x}) + \\sqrt[3]{x^2 + 1} \\cdot \\frac{1}{1 + e^{4x}} \\cdot 2e^{2x}$$
                    <p><strong>(b)</strong> Hányados-, szorzat- és láncszabállyal ($x > 0$ esetén $x^2 + 2 > 2 > 1$, így $\\operatorname{arch}(x^2 + 2) > 0$):</p>
                    $$g'(x) = \\frac{\\left(3e^{3x}\\sin(2x) + 2e^{3x}\\cos(2x)\\right)\\operatorname{arch}(x^2 + 2) - e^{3x}\\sin(2x) \\cdot \\frac{2x}{\\sqrt{(x^2 + 2)^2 - 1}}}{\\operatorname{arch}^2(x^2 + 2)}$$
                `
            },
            {
                id: "ai-deriv-2",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 2. feladat (Differenciálhatósági tartomány és derivált)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <ul>
                        <li>Hol deriválható az $f(x) = \\ln\\left(\\frac{3x^2 \\operatorname{arsh}(x^3)}{4^x} + 5\\right)$ függvény? Adja meg a deriváltfüggvényt!</li>
                        <li>Hol deriválható a $g(x) = |x|\\sin(3x)$ függvény? Adja meg a deriváltfüggvényt!</li>
                    </ul>
                `,
                solutionHtml: `
                    <p><strong>$f(x)$ deriválhatósága és deriváltja:</strong> Mivel $x \\cdot \\operatorname{arsh}(x^3) \\ge 0$ minden $x \\in \\mathbb{R}$-re (páratlan függvények szorzata), ezért $\\frac{3x^2 \\operatorname{arsh}(x^3)}{4^x} + 5 \\ge 5 > 0$, így $D_f = D_{f'} = \\mathbb{R}$ [12p.].</p>
                    $$f'(x) = \\frac{1}{\\frac{3x^2 \\operatorname{arsh}(x^3)}{4^x} + 5} \\cdot \\frac{\\left(6x\\operatorname{arsh}(x^3) + 3x^2 \\cdot \\frac{3x^2}{\\sqrt{1 + x^6}}\\right)4^x - 3x^2\\operatorname{arsh}(x^3)4^x\\ln 4}{16^x}$$
                    <p><strong>$g(x)$ deriválhatósága és deriváltja:</strong> Mindenhol deriválható, $D_{g'} = \\mathbb{R}$ [12p.].</p>
                    <p>Az $x = 0$ pontban a definíció szerint:</p>
                    $$g'(0) = \\lim_{h \\to 0} \\frac{|h|\\sin(3h) - 0}{h} = \\lim_{h \\to 0} \\left(\\frac{|h|}{h} \\cdot \\sin(3h)\\right) = 0$$
                    <p>(mivel $\\frac{|h|}{h} = \\pm 1$ korlátos, $\\sin(3h) \\to 0$).</p>
                    <p>Ha $x > 0$, akkor $g'(x) = (x\\sin 3x)' = \\sin(3x) + 3x\\cos(3x)$.</p>
                    <p>Ha $x < 0$, akkor $g'(x) = (-x\\sin 3x)' = -\\sin(3x) - 3x\\cos(3x)$.</p>
                `
            },
            {
                id: "ai-deriv-3",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 3. feladat (Értelmezési tartomány és érintőegyenes)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Hol differenciálható az</p>
                    $$f(x) = 5^{x^2 - 4}\\arccos\\frac{x - 1}{2}$$
                    <p>függvény? Határozza meg az érintőegyenesének egyenletét az $x_0 = 2$ pontban!</p>
                `,
                solutionHtml: `
                    <p>Értelmezési tartomány: $-1 \\le \\frac{x - 1}{2} \\le 1 \\iff -2 \\le x - 1 \\le 2 \\iff D_f = [-1, 3]$ [2p.].</p>
                    <p>Függvényérték $x_0 = 2$-ben: $f(2) = 5^{4 - 4}\\arccos\\left(\\frac{1}{2}\\right) = 1 \\cdot \\frac{\\pi}{3} = \\frac{\\pi}{3}$ [2p.].</p>
                    <p>Deriváltfüggvény ($D_{f'} = (-1, 3)$, a végpontokban végtelen a derivált) [7p.]:</p>
                    $$f'(x) = 2x\\ln 5 \\cdot 5^{x^2 - 4}\\arccos\\frac{x - 1}{2} - \\frac{5^{x^2 - 4}}{\\sqrt{4 - (x - 1)^2}}$$
                    <p>Meredekség $x_0 = 2$-ben [3p.]:</p>
                    $$f'(2) = 4\\ln 5 \\cdot 1 \\cdot \\frac{\\pi}{3} - \\frac{1}{\\sqrt{4 - 1}} = \\frac{4\\pi\\ln 5}{3} - \\frac{1}{\\sqrt{3}}$$
                    <p>Az érintőegyenes egyenlete [4p.]:</p>
                    $$y = \\left(\\frac{4\\pi\\ln 5}{3} - \\frac{1}{\\sqrt{3}}\\right)(x - 2) + \\frac{\\pi}{3}$$
                `
            },
            {
                id: "ai-deriv-4",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 4. feladat (Szakaszos függvény és paraméterek)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$f(x) = \\begin{cases} \\ln(2x - 1) + 3, & \\text{ha } x \\ge 1; \\\\ ax^2 + bx + 1, & \\text{ha } x < 1. \\end{cases}$$
                    <p>Határozza meg az $a$ és $b$ valós paraméterek értékét úgy, hogy az $f$ függvény minden $x \\in \\mathbb{R}$ pontban deriválható legyen!</p>
                `,
                solutionHtml: `
                    <p>A két részfüggvény a nyílt $(1, +\\infty)$ és $(-\\infty, 1)$ intervallumokon mindenütt deriválható, így csak az $x_0 = 1$ csatlakozási pontot kell vizsgálni.</p>
                    <p><strong>1. Folytonosság feltétele $x_0 = 1$-ben:</strong> [6p.]</p>
                    $$f(1) = f(1^+) = \\ln(1) + 3 = 3, \\qquad f(1^-) = a + b + 1 \\implies a + b = 2$$
                    <p><strong>2. Féloldali deriváltak egyenlősége $x_0 = 1$-ben:</strong> [10p.]</p>
                    $$f'_+(1) = \\left.\\frac{2}{2x - 1}\\right|_{x=1} = 2, \\qquad f'_-(1) = \\left.(2ax + b)\\right|_{x=1} = 2a + b \\implies 2a + b = 2$$
                    <p><strong>3. Egyenletrendszer megoldása:</strong> [4p.]</p>
                    <p>A két egyenlet különbségéből $\\mathbf{a = 0}$, visszahelyettesítve $\\mathbf{b = 2}$.</p>
                `
            },
            {
                id: "ai-deriv-5",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 5. feladat (Exponenciális hatványfüggvény és érintő)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg az $f(x) = (x^2 + 1)^{\\sin x}$ függvény deriváltját, majd írja fel az $x_0 = 0$ pontbeli érintőegyenesének egyenletét!</p>
                `,
                solutionHtml: `
                    <p>Mivel $x^2 + 1 \\ge 1 > 0$ minden $x \\in \\mathbb{R}$-re, átírhatjuk az $a^b = e^{b \\ln a}$ azonossággal [4p.]:</p>
                    $$f(x) = e^{\\sin(x) \\cdot \\ln(x^2 + 1)}$$
                    <p>Deriválása lánc- és szorzatszabállyal [8p.]:</p>
                    $$f'(x) = (x^2 + 1)^{\\sin x} \\left(\\cos(x)\\ln(x^2 + 1) + \\frac{2x\\sin x}{x^2 + 1}\\right)$$
                    <p>Behelyettesítve $x_0 = 0$-t: $f(0) = 1^0 = 1$ és $f'(0) = 1 \\cdot (1 \\cdot \\ln 1 + 0) = 0$ [4p.].</p>
                    <p>Az érintőegyenes egyenlete: $y = \\mathbf{1}$.</p>
                `
            },
            {
                id: "ai-deriv-6",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 6. feladat (Definíció szerinti deriválás az origóban)",
                points: "10 pont",
                imsc: true,
                statementHtml: `
                    <p>Legyen</p>
                    $$f(x) = \\begin{cases} x^2 \\operatorname{arctg}\\left(\\frac{1}{x}\\right) + 3x, & \\text{ha } x \\ne 0; \\\\ 0, & \\text{ha } x = 0. \\end{cases}$$
                    <p>Határozza meg $f'(x)$ értékét minden $x \\in \\mathbb{R}$ helyen!</p>
                `,
                solutionHtml: `
                    <p><strong>Ha $x \\ne 0$:</strong> Számolási szabályokkal [5p.]:</p>
                    $$f'(x) = 2x\\operatorname{arctg}\\left(\\frac{1}{x}\\right) + x^2 \\cdot \\frac{1}{1 + \\frac{1}{x^2}} \\cdot \\left(-\\frac{1}{x^2}\\right) + 3 = 2x\\operatorname{arctg}\\left(\\frac{1}{x}\\right) - \\frac{x^2}{x^2 + 1} + 3$$
                    <p><strong>Ha $x = 0$:</strong> A derivált definíciójával [5p.]:</p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\left(h\\operatorname{arctg}\\left(\\frac{1}{h}\\right) + 3\\right) = 0 + 3 = 3$$
                    <p>(mivel $h \\to 0$ és $\\left|\\operatorname{arctg}\\frac{1}{h}\\right| < \\frac{\\pi}{2}$ korlátos).</p>
                `
            },
            {
                id: "ai-deriv-7",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 7. feladat (Gyökös és trigonometrikus függvény érintői)",
                points: "22 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg az</p>
                    $$f(x) = \\sqrt[3]{x(x - 3)} \\cdot \\cos\\left(\\frac{\\pi}{6}x\\right)$$
                    <p>függvény alábbi érintőegyenesei közül azokat, amelyek léteznek!</p>
                    <p><strong>(a)</strong> $x_0 = 3$ pontbeli érintőegyenes;</p>
                    <p><strong>(b)</strong> $x_0 = 0$ pontbeli érintőegyenes.</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $f(3) = 0$. Vizsgáljuk a differenciálhányados határértékét $x_0 = 3$-ban [11p.]:</p>
                    $$\\lim_{x \\to 3} \\frac{f(x) - f(3)}{x - 3} = \\lim_{x \\to 3} \\frac{\\sqrt[3]{x(x - 3)}\\cos\\left(\\frac{\\pi}{6}x\\right)}{x - 3} = \\lim_{x \\to 3} \\frac{\\sqrt[3]{x}\\cos\\left(\\frac{\\pi}{6}x\\right)}{\\sqrt[3]{(x - 3)^2}} = \\infty$$
                    <p>(mivel $\\sqrt[3]{3}\\cos\\left(\\frac{\\pi}{2}\\right)$ helyett figyeljünk: $\\cos\\left(\\frac{\\pi}{6}x\\right) = \\sin\\left(\\frac{\\pi}{2} - \\frac{\\pi}{6}x\\right) = -\\sin\\left(\\frac{\\pi}{6}(x - 3)\\right)$, így a számláló $(x - 3)^{4/3}$ rendben tart 0-hoz! Pontosítva):</p>
                    $$\\lim_{x \\to 3} \\frac{\\sqrt[3]{x(x - 3)} \\cdot \\left(-\\sin\\left(\\frac{\\pi}{6}(x - 3)\\right)\\right)}{x - 3} = \\lim_{x \\to 3} \\left(-\\sqrt[3]{x(x - 3)} \\cdot \\frac{\\sin\\left(\\frac{\\pi}{6}(x - 3)\\right)}{\\frac{\\pi}{6}(x - 3)} \\cdot \\frac{\\pi}{6}\\right) = 0 \\cdot 1 \\cdot \\frac{\\pi}{6} = 0$$
                    <p>Tehát $f'(3) = 0$ létezik, az érintőegyenes egyenlete: $\\mathbf{y = 0}$.</p>
                    <p><strong>(b)</strong> $f(0) = 0$. Az $x_0 = 0$ pontban $\\cos(0) = 1 \\ne 0$, így [11p.]:</p>
                    $$\\lim_{x \\to 0} \\frac{f(x) - f(0)}{x - 0} = \\lim_{x \\to 0} \\frac{\\sqrt[3]{x(x - 3)}\\cos\\left(\\frac{\\pi}{6}x\\right)}{x} = \\lim_{x \\to 0} \\frac{\\sqrt[3]{x - 3}\\cos\\left(\\frac{\\pi}{6}x\\right)}{\\sqrt[3]{x^2}} = -\\infty$$
                    <p>Így $f'(0)$ nem létezik, és $x_0 = 0$-ban <strong>nincs érintőegyenes</strong>.</p>
                `
            },
            {
                id: "ai-deriv-8",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 8. feladat (Logaritmikus deriválás)",
                points: "14 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő függvény deriváltját a $D_f = (2, +\\infty)$ tartományon!</p>
                    $$f(x) = \\frac{(x - 2)^4 \\cdot \\sqrt{x^2 + 3}}{(3x + 1)^5}$$
                `,
                solutionHtml: `
                    <p>Mivel $x > 2$ esetén minden tényező pozitív, vegyük mindkét oldal természetes logaritmusát [5p.]:</p>
                    $$\\ln f(x) = 4\\ln(x - 2) + \\frac{1}{2}\\ln(x^2 + 3) - 5\\ln(3x + 1)$$
                    <p>Deriválva mindkét oldalt $x$ szerint: $\\frac{f'(x)}{f(x)} = \\frac{4}{x - 2} + \\frac{x}{x^2 + 3} - \\frac{15}{3x + 1}$ [5p.].</p>
                    <p>Átszorozva $f(x)$-szel [4p.]:</p>
                    $$f'(x) = \\frac{(x - 2)^4 \\cdot \\sqrt{x^2 + 3}}{(3x + 1)^5} \\left(\\frac{4}{x - 2} + \\frac{x}{x^2 + 3} - \\frac{15}{3x + 1}\\right)$$
                `
            },
            {
                id: "ai-deriv-9",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 9. feladat (Féloldali deriváltak töréspontban)",
                points: "10 pont",
                imsc: true,
                statementHtml: `
                    <p>Legyen $f(x) = x^{\\frac{3}{4}} \\cdot \\operatorname{arctg}\\left(x^{\\frac{1}{4}}\\right), \\quad D_f = [0, +\\infty)$.</p>
                    <p>Határozza meg $f$ deriváltját minden $x > 0$ pontban, valamint $f$ jobb oldali deriváltját az origóban!</p>
                `,
                solutionHtml: `
                    <p><strong>Ha $x > 0$:</strong> Szorzat- és láncszabállyal [5p.]:</p>
                    $$f'(x) = \\frac{3}{4}x^{-1/4}\\operatorname{arctg}\\left(x^{1/4}\\right) + x^{3/4} \\cdot \\frac{1}{1 + x^{1/2}} \\cdot \\frac{1}{4}x^{-3/4} = \\frac{3}{4\\sqrt[4]{x}}\\operatorname{arctg}\\left(\\sqrt[4]{x}\\right) + \\frac{1}{4(1 + \\sqrt{x})}$$
                    <p><strong>Ha $x = 0$:</strong> Jobb oldali derivált definíciójával [5p.]:</p>
                    $$f'_+(0) = \\lim_{h \\to 0^+} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0^+} \\frac{h^{3/4}\\operatorname{arctg}\\left(h^{1/4}\\right)}{h} = \\lim_{h \\to 0^+} \\frac{\\operatorname{arctg}\\left(h^{1/4}\\right)}{h^{1/4}} = 1$$
                `
            },
            {
                id: "ai-deriv-10",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 10. feladat (Inverz függvény deriváltja)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Igazolja, hogy az $f(x) = x^3 + 2e^x + 4x$ ($x \\in \\mathbb{R}$) függvény szigorúan monoton nő, így létezik az $f^{-1}$ inverze! Határozza meg $(f^{-1})'(2)$ értékét!</p>
                `,
                solutionHtml: `
                    <p><strong>1. Szigorú monotonitás:</strong> $f'(x) = 3x^2 + 2e^x + 4$. Mivel $3x^2 \\ge 0$, $2e^x > 0$ és $4 > 0$, ezért $f'(x) > 0$ minden $x \\in \\mathbb{R}$-re, így $f$ szigorúan monoton nő és invertálható [5p.].</p>
                    <p><strong>2. Az $y_0 = 2$-höz tartozó $x_0 = f^{-1}(2)$ megkeresése:</strong> [5p.]</p>
                    <p>Megoldjuk az $f(x_0) = 2$ egyenletet: $x_0^3 + 2e^{x_0} + 4x_0 = 2$. Látható, hogy $x_0 = 0$ megoldás ($0 + 2e^0 + 0 = 2$), és a szigorú monotonitás miatt ez egyértelmű, tehát $f^{-1}(2) = 0$.</p>
                    <p><strong>3. Az inverz deriváltjának tétele alapján:</strong> [6p.]</p>
                    $$(f^{-1})'(2) = \\frac{1}{f'(f^{-1}(2))} = \\frac{1}{f'(0)} = \\frac{1}{3 \\cdot 0^2 + 2e^0 + 4} = \\frac{1}{6}$$
                `
            }
        // ... többi deriválás feladat
    ],

    folytonossag_es_szakadasi_helyek: [
        {
                id: "2024-zh2-a-1",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 1. feladat (2024. nov. 22.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>$$f(x) = \\frac{\\sin(1 - x)}{x^2 - 1} \\quad (\\mathbb{R} \\text{ lehető legbővebb részhalmazán értelmezve})$$</p>
                    <p>Vizsgálja meg, hogy az $f$ függvény hol folytonos, hol nem, és a szakadási helyeken a bal és jobboldali határértékek kiszámolása után állapítsa meg azok jellegét!</p>
                `,
                solutionHtml: `
                    <p>A nevező: $x^2 - 1 = (x + 1)(x - 1) \\ne 0 \\iff x \\ne \\pm 1 \\implies D_f = \\mathbb{R} \\setminus \\{-1, +1\\}$.</p>
                    <p>$D_f$-en folytonos, mert folytonos függvények hányadosa, és a nevező nem $0$.</p>
                    <p><strong>$-1$-ben:</strong></p>
                    $$\\lim_{x \\to -1^\\pm} f(x) = \\lim_{x \\to -1^\\pm} \\left( \\frac{1}{x + 1} \\cdot \\frac{\\sin(1 - x)}{x - 1} \\right) = \\mp \\infty$$
                    <p>(mivel $\\frac{\\sin 2}{-2} < 0$, míg $\\frac{1}{x+1} \\to \\mp \\infty$ ha $x \\to -1^\\pm$). $\\implies$ <strong>Másodfajú szakadás.</strong></p>
                    <p><strong>$+1$-ben:</strong></p>
                    $$\\lim_{x \\to +1^\\pm} f(x) = \\lim_{x \\to +1^\\pm} \\left( \\frac{\\sin(1 - x)}{1 - x} \\cdot (-1) \\cdot \\frac{1}{x + 1} \\right) = -\\frac{1}{2}$$
                    <p>$\\implies$ <strong>Elsőfajú, megszüntethető szakadás.</strong></p>
                `
            },
            {
                id: "2024-zh2-b-1",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 1. feladat (2024. nov. 22.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>$$f(x) = \\frac{\\sin(x + 1)}{1 - x^2} \\quad (\\mathbb{R} \\text{ lehető legbővebb részhalmazán értelmezve})$$</p>
                    <p>Vizsgálja meg, hogy az $f$ függvény hol folytonos, hol nem, és a szakadási helyeken a bal és jobboldali határértékek kiszámolása után állapítsa meg azok jellegét!</p>
                `,
                solutionHtml: `
                    <p>$1 - x^2 = (1 - x)(1 + x) \\ne 0 \\iff x \\ne \\pm 1 \\implies D_f = \\mathbb{R} \\setminus \\{-1, +1\\}$.</p>
                    <p>$f$ a $D_f$-en folytonos, mert folytonos függvények hányadosa, és a nevező nem $0$.</p>
                    <p><strong>$-1$-ben:</strong></p>
                    $$\\lim_{x \\to -1^\\pm} f(x) = \\lim_{x \\to -1^\\pm} \\left( \\frac{\\sin(x + 1)}{x + 1} \\cdot \\frac{1}{1 - x} \\right) = \\frac{1}{2}$$
                    <p>$\\implies$ <strong>Elsőfajú, megszüntethető szakadás.</strong></p>
                    <p><strong>$+1$-ben:</strong></p>
                    $$\\lim_{x \\to +1^\\pm} f(x) = \\lim_{x \\to +1^\\pm} \\left( \\frac{1}{1 - x} \\cdot \\frac{\\sin(x + 1)}{1 + x} \\right) = \\mp \\infty$$
                    <p>(mivel $\\frac{\\sin 2}{2} > 0$, míg $\\frac{1}{1 - x} \\to \\pm \\infty$ ha $x \\to 1^\\mp$). $\\implies$ <strong>Másodfajú szakadás.</strong></p>
                `
            },
            {
                id: "2024-pzh2-a-1",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, α-variáns, 1. feladat (2024. dec. 4.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>$$f(x) = \\begin{cases} \\frac{\\sin(x^2 - 1)}{x - 1}, & \\text{ha } x \\ge 0; \\\\[6pt] \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x + 1}, & \\text{ha } x < 0; \\end{cases}$$</p>
                    <p>Vizsgálja meg, hogy az $f$ függvény hol folytonos, hol nem, és a szakadási helyeken a bal és jobboldali határértékek kiszámolása után állapítsa meg azok jellegét!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R} \\setminus \\{+1, -1\\}$.</p>
                    <p>$f$ folytonos a $D_f \\setminus \\{0\\} = \\mathbb{R} \\setminus \\{0, \\pm 1\\}$-en, mert itt folytonos függvények hányadosaként definiáltjuk, és a nevező $\\ne 0$.</p>
                    <p>Vizsgálandó: $-1, 0, +1$.</p>
                    <p><strong>$-1$-ben:</strong> (mivel $\\operatorname{arctg}(-1) = -\\frac{\\pi}{4} < 0$)</p>
                    $$\\lim_{x \\to -1^\\pm} f(x) = \\lim_{x \\to -1^\\pm} \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x + 1} = \\mp \\infty \\implies \\textbf{másodfajú szakadás.}$$
                    <p><strong>$0$-ban:</strong></p>
                    $$\\lim_{x \\to 0^+} f(x) = \\lim_{x \\to 0^+} \\frac{\\sin(x^2 - 1)}{x - 1} = \\frac{\\sin(-1)}{-1} = \\sin(1) = f(0)$$
                    $$\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x + 1} = \\frac{-\\pi/2}{0 + 1} = -\\frac{\\pi}{2}$$
                    <p>Mindkét oldali határérték véges, de nem egyeznek meg $\\implies$ <strong>elsőfajú (ugrásos) szakadás.</strong></p>
                    <p><strong>$+1$-ben:</strong></p>
                    $$\\lim_{x \\to 1} f(x) = \\lim_{x \\to 1} \\frac{\\sin(x^2 - 1)}{x - 1} \\cdot \\frac{x + 1}{x + 1} = \\lim_{x \\to 1} \\frac{\\sin(x^2 - 1)}{x^2 - 1} \\cdot (x + 1) = 1 \\cdot 2 = 2$$
                    <p>$\\implies$ <strong>elsőfajú, megszüntethető szakadás.</strong></p>
                `
            },
            {
                id: "2024-pzh2-b-1",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, β-variáns, 1. feladat (2024. dec. 4.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>$$f(x) = \\begin{cases} \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x - 1}, & \\text{ha } x \\ge 0; \\\\[6pt] \\frac{\\sin(x^2 - 1)}{x + 1}, & \\text{ha } x < 0; \\end{cases}$$</p>
                    <p>Vizsgálja meg, hogy az $f$ függvény hol folytonos, hol nem, és a szakadási helyeken a bal és jobboldali határértékek kiszámolása után állapítsa meg azok jellegét!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R} \\setminus \\{+1, -1, 0\\}$.</p>
                    <p>$f$ folytonos a $D_f = \\mathbb{R} \\setminus \\{0, +1, -1\\}$-en, mert itt folytonos függvények hányadosaként definiáltjuk, és a nevező $\\ne 0$.</p>
                    <p>Vizsgálandó: $-1, 0, +1$.</p>
                    <p><strong>$+1$-ben:</strong> (mivel $\\operatorname{arctg}(1) = \\frac{\\pi}{4} > 0$)</p>
                    $$\\lim_{x \\to +1^\\pm} f(x) = \\lim_{x \\to +1^\\pm} \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x - 1} = \\pm \\infty \\implies \\textbf{másodfajú szakadás.}$$
                    <p><strong>$0$-ban:</strong></p>
                    $$\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} \\frac{\\sin(x^2 - 1)}{x + 1} = \\frac{\\sin(-1)}{+1} = -\\sin(1)$$
                    $$\\lim_{x \\to 0^+} f(x) = \\lim_{x \\to 0^+} \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x - 1} = \\frac{+\\pi/2}{0 - 1} = -\\frac{\\pi}{2}$$
                    <p>Mindkét oldali határérték véges, de nem egyeznek meg $\\implies$ <strong>elsőfajú (ugrásos) szakadás.</strong></p>
                    <p><strong>$-1$-ben:</strong></p>
                    $$\\lim_{x \\to -1} f(x) = \\lim_{x \\to -1} \\frac{\\sin(x^2 - 1)}{x + 1} \\cdot \\frac{x - 1}{x - 1} = \\lim_{x \\to -1} \\frac{\\sin(x^2 - 1)}{x^2 - 1} \\cdot (x - 1) = 1 \\cdot (-2) = -2$$
                    <p>$\\implies$ <strong>elsőfajú, megszüntethető szakadás.</strong></p>
                `
            },
            {
                id: "2024-ppzh2-1",
                year: "2024",
                type: "Aláíráspótló ZH",
                title: "Aláíráspótló 2. zárthelyi, 1. feladat (2024. dec. 11.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>$$f(x) = \\frac{\\sin(x^2 - 3x + 2)}{x^2 - 4} \\quad (\\mathbb{R} \\text{ lehető legbővebb részhalmazán értelmezve})$$</p>
                    <p>Vizsgálja meg, hogy az $f$ függvény hol folytonos, hol nem, és a szakadási helyeken a bal és jobboldali határértékek kiszámolása után állapítsa meg azok jellegét!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R} \\setminus \\{\\pm 2\\}$, itt folytonos (folytonos függvények hányadosa, nevező $\\ne 0$).</p>
                    <p><strong>$-2$-ben:</strong></p>
                    $$\\lim_{x \\to -2^\\pm} \\frac{\\sin(x^2 - 3x + 2)}{(x + 2)(x - 2)} = \\pm \\infty \\implies \\textbf{másodfajú szakadás.}$$
                    <p>(Mivel $x \\to -2$ esetén $x^2 - 3x + 2 \\to 12$, és $\\sin(12) < 0$, míg $x - 2 \\to -4 < 0$, így a hányados előjele pozitív a $(x+2)$ tényező mellett.)</p>
                    <p><strong>$+2$-ben:</strong></p>
                    $$\\lim_{x \\to +2^\\pm} \\frac{\\sin((x - 2)(x - 1))}{(x + 2)(x - 2)} = \\lim_{x \\to +2^\\pm} \\frac{\\sin((x - 2)(x - 1))}{(x - 2)(x - 1)} \\cdot \\frac{x - 1}{x + 2} = 1 \\cdot \\frac{1}{4} = \\frac{1}{4}$$
                    <p>$\\implies$ <strong>elsőfajú, megszüntethető szakadás.</strong></p>
                `
            },
            {
                id: "2021-zh2-a-2",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 2. feladat (2021. nov. 18.)",
                points: "19 pont",
                imsc: false,
                statementHtml: `
                    <p>Osztályozza az</p>
                    $$f(x) = \\frac{(x + 2)\\sin^2(x - 1)}{|x^3 + x^2 - 2x|}$$
                    <p>függvény szakadási helyeit!</p>
                `,
                solutionHtml: `
                    <p>Mivel $x^3 + x^2 - 2x = x(x - 1)(x + 2)$, a függvény a $0, 1, -2$ pontok kivételével folytonos. [2p.]</p>
                    <p><strong>$x = 0$-ban:</strong> [3p. + 2p.]</p>
                    $$\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} \\frac{(x + 2)\\sin^2(x - 1)}{|x^2 + x - 2|} \\cdot \\frac{1}{|x|} = +\\infty$$
                    <p>Így a $0$ pontban a függvénynek <strong>lényeges (másodfajú) szakadása</strong> van.</p>
                    <p><strong>$x = 1$-ben:</strong> [4p. + 2p.]</p>
                    $$\\lim_{x \\to 1} f(x) = \\lim_{x \\to 1} \\frac{x + 2}{|x^2 + 2x|} \\cdot \\frac{\\sin^2(x - 1)}{(x - 1)^2} \\cdot |x - 1| = 0$$
                    <p>Így az $1$ pontban a függvénynek <strong>megszüntethető szakadása</strong> van.</p>
                    <p><strong>$x = -2$-ben:</strong> [4p. + 2p.]</p>
                    $$\\lim_{x \\to -2^\\pm} f(x) = \\lim_{x \\to -2^\\pm} \\frac{x + 2}{|x + 2|} \\cdot \\frac{\\sin^2(x - 1)}{|x^2 - x|} = \\pm \\frac{\\sin^2 3}{6}$$
                    <p>Így a $-2$ pontban a függvénynek <strong>véges ugrása (elsőfajú szakadása)</strong> van.</p>
                `
            },
            {
                id: "2021-zh2-b-2",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 2. feladat (2021. nov. 18.)",
                points: "19 pont",
                imsc: false,
                statementHtml: `
                    <p>Osztályozza az</p>
                    $$f(x) = \\frac{(x - 3)\\sin^2(x + 1)}{|x^3 - 2x^2 - 3x|}$$
                    <p>függvény szakadási helyeit!</p>
                `,
                solutionHtml: `
                    <p>Mivel $x^3 - 2x^2 - 3x = x(x + 1)(x - 3)$, a függvény a $0, -1, 3$ pontok kivételével folytonos. [2p.]</p>
                    <p><strong>$x = 0$-ban:</strong> [3p. + 2p.]</p>
                    $$\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} \\frac{(x - 3)\\sin^2(x + 1)}{|x^2 - 2x - 3|} \\cdot \\frac{1}{|x|} = -\\infty$$
                    <p>Így a $0$ pontban a függvénynek <strong>lényeges (másodfajú) szakadása</strong> van.</p>
                    <p><strong>$x = -1$-ben:</strong> [4p. + 2p.]</p>
                    $$\\lim_{x \\to -1} f(x) = \\lim_{x \\to -1} \\frac{x - 3}{|x^2 - 3x|} \\cdot \\frac{\\sin^2(x + 1)}{(x + 1)^2} \\cdot |x + 1| = 0$$
                    <p>Így a $-1$ pontban a függvénynek <strong>megszüntethető szakadása</strong> van.</p>
                    <p><strong>$x = 3$-ban:</strong> [4p. + 2p.]</p>
                    $$\\lim_{x \\to 3^\\pm} f(x) = \\lim_{x \\to 3^\\pm} \\frac{x - 3}{|x - 3|} \\cdot \\frac{\\sin^2(x + 1)}{|x^2 + x|} = \\pm \\frac{\\sin^2 4}{12}$$
                    <p>Így a $3$ pontban a függvénynek <strong>véges ugrása (elsőfajú szakadása)</strong> van.</p>
                `
            },
            {
                id: "2021-pzh2-a-2",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, α-variáns, 2. feladat (2021. nov. 30.)",
                points: "19 pont",
                imsc: false,
                statementHtml: `
                    <p>Osztályozza az</p>
                    $$f(x) = \\frac{|x + 2|\\sin(x^2 - 3x)}{x^3 + x^2 - 2x}$$
                    <p>függvény szakadási helyeit!</p>
                `,
                solutionHtml: `
                    <p>Mivel $x^3 + x^2 - 2x = x(x + 2)(x - 1)$, a függvény a $0, -2, 1$ pontok kivételével folytonos. [2p.]</p>
                    <p><strong>$x = 0$-ban:</strong> [3p. + 2p.]</p>
                    $$\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} \\frac{\\sin(x^2 - 3x)}{x^2 - 3x} \\cdot \\frac{(x - 3)|x + 2|}{x^2 + x - 2} = 1 \\cdot \\frac{(-3) \\cdot 2}{-2} = 3$$
                    <p>Így a $0$ pontban a függvénynek <strong>megszüntethető szakadása</strong> van.</p>
                    <p><strong>$x = -2$-ben:</strong> [4p. + 2p.]</p>
                    $$\\lim_{x \\to -2^\\pm} f(x) = \\lim_{x \\to -2^\\pm} \\frac{|x + 2|}{x + 2} \\cdot \\frac{\\sin(x^2 - 3x)}{x^2 - x} = \\pm \\frac{\\sin 10}{6}$$
                    <p>Így a $-2$ pontban a függvénynek <strong>véges ugrása (elsőfajú szakadása)</strong> van.</p>
                    <p><strong>$x = 1$-ben:</strong> [4p. + 2p.]</p>
                    $$\\lim_{x \\to 1^\\pm} f(x) = \\lim_{x \\to 1^\\pm} \\frac{|x + 2|\\sin(x^2 - 3x)}{x^2 + 2x} \\cdot \\frac{1}{x - 1} = \\mp \\infty$$
                    <p>(mivel $\\sin(-2) < 0$), így az $1$ pontban a függvénynek <strong>lényeges (másodfajú) szakadása</strong> van.</p>
                `
            },
            {
                id: "2021-pzh2-b-2",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, β-variáns, 2. feladat (2021. nov. 30.)",
                points: "19 pont",
                imsc: false,
                statementHtml: `
                    <p>Osztályozza az</p>
                    $$f(x) = \\frac{|x + 3|\\sin(x^2 + 2x)}{x^3 + 2x^2 - 3x}$$
                    <p>függvény szakadási helyeit!</p>
                `,
                solutionHtml: `
                    <p>Mivel $x^3 + 2x^2 - 3x = x(x + 3)(x - 1)$, a függvény a $0, -3, 1$ pontok kivételével folytonos. [2p.]</p>
                    <p><strong>$x = 0$-ban:</strong> [3p. + 2p.]</p>
                    $$\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} \\frac{\\sin(x^2 + 2x)}{x^2 + 2x} \\cdot \\frac{(x + 2)|x + 3|}{x^2 + 2x - 3} = 1 \\cdot \\frac{2 \\cdot 3}{-3} = -2$$
                    <p>Így a $0$ pontban a függvénynek <strong>megszüntethető szakadása</strong> van.</p>
                    <p><strong>$x = -3$-ban:</strong> [4p. + 2p.]</p>
                    $$\\lim_{x \\to -3^\\pm} f(x) = \\lim_{x \\to -3^\\pm} \\frac{|x + 3|}{x + 3} \\cdot \\frac{\\sin(x^2 + 2x)}{x^2 - x} = \\pm \\frac{\\sin 3}{12}$$
                    <p>Így a $-3$ pontban a függvénynek <strong>véges ugrása (elsőfajú szakadása)</strong> van.</p>
                    <p><strong>$x = 1$-ben:</strong> [4p. + 2p.]</p>
                    $$\\lim_{x \\to 1^\\pm} f(x) = \\lim_{x \\to 1^\\pm} \\frac{|x + 3|\\sin(x^2 + 2x)}{x^2 + 3x} \\cdot \\frac{1}{x - 1} = \\pm \\infty$$
                    <p>(mivel $\\sin(3) > 0$), így az $1$ pontban a függvénynek <strong>lényeges (másodfajú) szakadása</strong> van.</p>
                `
            },
            {
                id: "2021-pzh2-a-imsc",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, α/β-variáns, IMSC feladat (2021. nov. 30.)",
                points: "8 pont",
                imsc: true,
                statementHtml: `
                    <p>Igazolja, hogy az $f(x) = \\operatorname{arctg}(x^2)$ függvény egyenletesen folytonos az értelmezési tartományán!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$. Ha egy függvény deriváltja (létezik és) korlátos (egy $K < \\infty$ korláttal), akkor a függvény egyenletesen folytonos, hiszen a Lagrange-féle középérték-tétel szerint ($x_1, x_2 \\in D_f, \\xi \\in (x_1, x_2)$):</p>
                    $$|f(x_2) - f(x_1)| = |(x_2 - x_1)f'(\\xi)| \\le |x_2 - x_1| K$$
                    <p>Így bármely $\\varepsilon > 0$ esetén, ha $|x_2 - x_1| < \\frac{\\varepsilon}{K} = \\delta(\\varepsilon)$, akkor $|f(x_2) - f(x_1)| < \\varepsilon$.</p>
                    <p>Esetünkben $f'(x) = \\frac{2x}{1 + x^4}$ korlátos, hiszen folytonos, és $\\lim_{x \\to \\pm\\infty} f'(x) = 0$. (Egy alkalmas $[-\\Omega, \\Omega]$ intervallumon kívül $|f'(x)| < 1$, az intervallumon belül pedig Weierstrass I. tétele értelmében $f'$ korlátos.)</p>
                `
            },

            // ==========================================
            // FELADATGYŰJTEMÉNY (4.4. FEJEZET)
            // ==========================================
            {
                id: "gyujt-4-18",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 18. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyenek</p>
                    $$f(x) = \\begin{cases} x \\operatorname{arctg} \\frac{1}{x}, & \\text{ha } x \\ne 0; \\\\ a, & \\text{ha } x = 0; \\end{cases} \\qquad g(x) = \\begin{cases} x^2 \\operatorname{arctg} \\frac{1}{x}, & \\text{ha } x \\ne 0; \\\\ b, & \\text{ha } x = 0. \\end{cases}$$
                    <p><strong>(a)</strong> Határozza meg az $a$ és $b$ paraméterek értékét úgy, hogy az $f$ és $g$ folytonos legyen $x = 0$-ban!</p>
                    <p><strong>(b)</strong> $f'(0) = ? \\qquad g'(0) = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} x \\cdot \\operatorname{arctg}\\frac{1}{x} = 0$ ($0 \\cdot \\text{korlátos}$ alakú). Hasonlóan $\\lim_{x \\to 0} g(x) = 0$. Tehát $a = f(0) := 0$ és $b = g(0) := 0$, így mindkét függvény mindenütt folytonos lesz.</p>
                    <p><strong>(b)</strong></p>
                    $$f'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{h\\operatorname{arctg}\\frac{1}{h} - 0}{h} = \\lim_{h \\to 0} \\operatorname{arctg}\\frac{1}{h} \\text{ nem létezik}$$
                    <p>(mivel $f'_+(0) = \\frac{\\pi}{2}$ és $f'_-(0) = -\\frac{\\pi}{2}$).</p>
                    $$g'(0) = \\lim_{h \\to 0} \\frac{g(h) - g(0)}{h} = \\lim_{h \\to 0} \\frac{h^2\\operatorname{arctg}\\frac{1}{h} - 0}{h} = \\lim_{h \\to 0} h \\cdot \\operatorname{arctg}\\frac{1}{h} = 0$$
                `
            },
            {
                id: "gyujt-4-19",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 19. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$f(x) = \\begin{cases} \\operatorname{arctg}\\frac{1 + x}{1 - x}, & \\text{ha } x \\ne 1; \\\\ a, & \\text{ha } x = 1. \\end{cases}$$
                    <p><strong>(a)</strong> Megválasztható-e $a$ értéke úgy, hogy az $f$ függvény folytonos legyen $x = 1$-ben?</p>
                    <p><strong>(b)</strong> $f'(x) = ?$ ha $x \\ne 1$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to 1} f'(x) = ?$ Létezik-e $f'(1)$?</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$\\lim_{x \\to 1^+} \\operatorname{arctg}\\frac{1 + x}{1 - x} = -\\frac{\\pi}{2} \\ne \\lim_{x \\to 1^-} \\operatorname{arctg}\\frac{1 + x}{1 - x} = \\frac{\\pi}{2}$$
                    <p>Mivel nem létezik $x = 1$-ben a határérték (elsőfajú ugrásos szakadás), ezért nincs olyan $a$, melyre $f$ folytonos lenne $x = 1$-ben.</p>
                    <p><strong>(b)</strong> Ha $x \\ne 1$:</p>
                    $$f'(x) = \\frac{1}{1 + \\left(\\frac{1 + x}{1 - x}\\right)^2} \\cdot \\left(\\frac{1 + x}{1 - x}\\right)' = \\frac{(1 - x)^2}{(1 - x)^2 + (1 + x)^2} \\cdot \\frac{2}{(1 - x)^2} = \\frac{1}{1 + x^2}$$
                    <p><strong>(c)</strong> $\\lim_{x \\to 1} f'(x) = \\frac{1}{2}$, de $f'(1)$ nem létezik, mert az $f$ függvény nem folytonos $x = 1$-ben.</p>
                `
            },
            {
                id: "gyujt-4-25",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 25. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = 2\\operatorname{arctg}\\frac{1}{x^2} - \\pi$.</p>
                    <p><strong>(a)</strong> Hol és milyen szakadása van a függvénynek?</p>
                    <p><strong>(b)</strong> Írja fel $f'(x)$ értékét, ahol az létezik!</p>
                    <p><strong>(c)</strong> Adjon meg egy intervallumot, melyen létezik $f^{-1}$! $f^{-1}(x) = ? \\quad D_{f^{-1}} = ? \\quad R_{f^{-1}} = ?$</p>
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a feladatgyűjteményben a megoldás helye üresen maradt.)</em></p>
                    <p><strong>(a)</strong> Értelmezési tartomány: $D_f = \\mathbb{R} \\setminus \\{0\\}$, ezen a halmazon folytonos. Az $x = 0$ helyen:</p>
                    $$\\lim_{x \\to 0^\\pm} \\left(2\\operatorname{arctg}\\frac{1}{x^2} - \\pi\\right) = 2 \\cdot \\frac{\\pi}{2} - \\pi = 0$$
                    <p>Mivel mindkét oldali határérték véges és megegyezik ($0$), a függvénynek $x = 0$-ban <strong>elsőfajú, megszüntethető szakadása</strong> van.</p>
                    <p><strong>(b)</strong> Ha $x \\ne 0$:</p>
                    $$f'(x) = 2 \\cdot \\frac{1}{1 + \\left(\\frac{1}{x^2}\\right)^2} \\cdot \\left(-\\frac{2}{x^3}\\right) = -\\frac{4x}{x^4 + 1}$$
                    <p><strong>(c)</strong> Mivel $f'(x) < 0$, ha $x \\in (0, +\\infty)$, a függvény szigorúan monoton csökken a $I = (0, +\\infty)$ intervallumon, így ott invertálható.</p>
                    <p>Az $y = 2\\operatorname{arctg}\\frac{1}{x^2} - \\pi$ egyenletből ($x > 0$):</p>
                    $$\\frac{1}{x^2} = \\operatorname{tg}\\frac{y + \\pi}{2} \\implies f^{-1}(x) = \\frac{1}{\\sqrt{\\operatorname{tg}\\frac{x + \\pi}{2}}} = \\sqrt{-\\operatorname{ctg}\\frac{x}{2}}$$
                    <p>Értelmezési tartománya és értékkészlete az $(0, +\\infty)$ intervallumra szűkítve: $D_{f^{-1}} = (-\\pi, 0)$, $R_{f^{-1}} = (0, +\\infty)$.</p>
                `
            },

            // ==========================================
            // AI-GENERÁLT GYAKORLÓFELADATOK (10 DB, ZH SZINT)
            // ==========================================
            {
                id: "ai-folyt-1",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 1. feladat (Szakadási helyek osztályozása)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>$$f(x) = \\frac{\\sin(x - 2)}{x^2 - 4} \\quad (\\mathbb{R} \\text{ lehető legbővebb részhalmazán értelmezve})$$</p>
                    <p>Vizsgálja meg, hogy az $f$ függvény hol folytonos, hol nem, és a szakadási helyeken a bal és jobb oldali határértékek kiszámolása után állapítsa meg azok jellegét!</p>
                `,
                solutionHtml: `
                    <p>A nevező zérushelyei: $x^2 - 4 = (x - 2)(x + 2) = 0 \\iff x = \\pm 2 \\implies D_f = \\mathbb{R} \\setminus \\{-2, +2\\}$ [3p.].</p>
                    <p>A $D_f$ halmazon $f$ folytonos, mert elemi folytonos függvények hányadosa, és a nevező sehol sem $0$ [3p.].</p>
                    <p><strong>$x = +2$-ben:</strong> [9p.]</p>
                    $$\\lim_{x \\to 2^\\pm} f(x) = \\lim_{x \\to 2^\\pm} \\left( \\frac{\\sin(x - 2)}{x - 2} \\cdot \\frac{1}{x + 2} \\right) = 1 \\cdot \\frac{1}{4} = \\frac{1}{4}$$
                    <p>Mindkét oldali határérték véges és megegyezik $\\implies$ <strong>elsőfajú, megszüntethető szakadás.</strong></p>
                    <p><strong>$x = -2$-ben:</strong> (mivel $\\sin(-4) = -\\sin(4) > 0$, hiszen $\\pi < 4 < \\frac{3\\pi}{2}$) [10p.]</p>
                    $$\\lim_{x \\to -2^\\pm} f(x) = \\lim_{x \\to -2^\\pm} \\left( \\frac{1}{x + 2} \\cdot \\frac{\\sin(x - 2)}{x - 2} \\right) = \\pm \\infty$$
                    <p>(mivel $\\frac{\\sin(-4)}{-4} = \\frac{\\sin 4}{4} < 0$, míg $\\frac{1}{x + 2} \\to \\pm \\infty$ ha $x \\to -2^\\pm$). $\\implies$ <strong>másodfajú szakadás.</strong></p>
                `
            },
            {
                id: "ai-folyt-2",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 2. feladat (Három szakadási hely egy törtben)",
                points: "19 pont",
                imsc: false,
                statementHtml: `
                    <p>Osztályozza az</p>
                    $$f(x) = \\frac{|x - 1|\\sin(x^2 + x)}{x^3 - x}$$
                    <p>függvény szakadási helyeit!</p>
                `,
                solutionHtml: `
                    <p>Mivel $x^3 - x = x(x - 1)(x + 1)$, a függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\{-1, 0, 1\\}$, ezen a halmazon folytonos [2p.].</p>
                    <p><strong>$x = 0$-ban:</strong> [5p.]</p>
                    $$\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} \\left( \\frac{\\sin(x^2 + x)}{x^2 + x} \\cdot \\frac{(x + 1)|x - 1|}{x^2 - 1} \\right) = 1 \\cdot \\frac{1 \\cdot 1}{-1} = -1$$
                    <p>Véges, egyenlő féloldali határértékek $\\implies$ <strong>elsőfajú, megszüntethető szakadás.</strong></p>
                    <p><strong>$x = 1$-ben:</strong> (mivel $\\sin(2) > 0$) [6p.]</p>
                    $$\\lim_{x \\to 1^\\pm} f(x) = \\lim_{x \\to 1^\\pm} \\left( \\frac{|x - 1|}{x - 1} \\cdot \\frac{\\sin(x^2 + x)}{x(x + 1)} \\right) = \\pm \\frac{\\sin 2}{2}$$
                    <p>Két különböző véges féloldali határérték $\\implies$ <strong>elsőfajú (ugrásos) szakadás.</strong></p>
                    <p><strong>$x = -1$-ben:</strong> [6p.]</p>
                    $$\\lim_{x \\to -1^\\pm} f(x) = \\lim_{x \\to -1^\\pm} \\left( \\frac{\\sin(x(x + 1))}{x(x + 1)} \\cdot \\frac{|x - 1|}{x - 1} \\right) = 1 \\cdot \\frac{2}{-2} = -1$$
                    <p>Véges, egyenlő féloldali határértékek $\\implies$ <strong>elsőfajú, megszüntethető szakadás.</strong></p>
                `
            },
            {
                id: "ai-folyt-3",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 3. feladat (Szakaszos függvény vizsgálata)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>$$f(x) = \\begin{cases} \\frac{\\sin(x^2 - 4)}{x - 2}, & \\text{ha } x \\ge 0; \\\\[6pt] \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x + 2}, & \\text{ha } x < 0; \\end{cases}$$</p>
                    <p>Vizsgálja meg, hogy az $f$ függvény hol folytonos, hol nem, és a szakadási helyeken a bal és jobb oldali határértékek kiszámolása után állapítsa meg azok jellegét!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R} \\setminus \\{-2, +2\\}$. A $D_f \\setminus \\{0\\}$ halmazon $f$ folytonos, mert elemi folytonos függvények hányadosa, a nevező pedig nem $0$ [3p.].</p>
                    <p><strong>$x = -2$-ben:</strong> (mivel $\\operatorname{arctg}(-1/2) < 0$) [7p.]</p>
                    $$\\lim_{x \\to -2^\\pm} f(x) = \\lim_{x \\to -2^\\pm} \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x + 2} = \\mp \\infty \\implies \\textbf{másodfajú szakadás.}$$
                    <p><strong>$x = 0$-ban:</strong> [8p.]</p>
                    $$\\lim_{x \\to 0^+} f(x) = \\lim_{x \\to 0^+} \\frac{\\sin(x^2 - 4)}{x - 2} = \\frac{\\sin(-4)}{-2} = \\frac{\\sin 4}{2} = f(0)$$
                    $$\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} \\frac{\\operatorname{arctg}\\left(\\frac{1}{x}\\right)}{x + 2} = \\frac{-\\pi/2}{2} = -\\frac{\\pi}{4}$$
                    <p>Mivel $\\frac{\\sin 4}{2} \\ne -\\frac{\\pi}{4}$, de mindkettő véges $\\implies$ <strong>elsőfajú (ugrásos) szakadás.</strong></p>
                    <p><strong>$x = +2$-ben:</strong> [7p.]</p>
                    $$\\lim_{x \\to 2^\\pm} f(x) = \\lim_{x \\to 2^\\pm} \\left( \\frac{\\sin(x^2 - 4)}{x^2 - 4} \\cdot (x + 2) \\right) = 1 \\cdot 4 = 4 \\implies \\textbf{elsőfajú, megszüntethető szakadás.}$$
                `
            },
            {
                id: "ai-folyt-4",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 4. feladat (Paraméteres folytonossá tétel)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$f(x) = \\begin{cases} \\frac{\\ln(1 + 3x)}{x}, & \\text{ha } x > 0; \\\\ a, & \\text{ha } x = 0; \\\\ \\frac{e^{bx} - 1}{2x}, & \\text{ha } -\\frac{1}{3} < x < 0. \\end{cases}$$
                    <p>Határozza meg az $a$ és $b$ valós paraméterek értékét úgy, hogy az $f$ függvény folytonos legyen a $\\left(-\\frac{1}{3}, +\\infty\\right)$ intervallumon!</p>
                `,
                solutionHtml: `
                    <p>A $\\left(-\\frac{1}{3}, 0\\right)$ és $(0, +\\infty)$ intervallumokon $f$ folytonos függvények hányadosa (nem nulla nevezővel), így minden $a, b \\in \\mathbb{R}$-re folytonos [3p.].</p>
                    <p>Az $x_0 = 0$ pontbeli folytonossághoz $\\lim_{x \\to 0^+} f(x) = f(0) = \\lim_{x \\to 0^-} f(x)$ szükséges:</p>
                    <p><strong>Jobb oldali határérték:</strong> [6p.]</p>
                    $$\\lim_{x \\to 0^+} \\frac{\\ln(1 + 3x)}{x} = \\lim_{x \\to 0^+} \\left( 3 \\cdot \\frac{\\ln(1 + 3x)}{3x} \\right) = 3 \\cdot 1 = 3$$
                    <p>Tehát $\\mathbf{a = 3}$ szükséges.</p>
                    <p><strong>Bal oldali határérték:</strong> [6p.]</p>
                    $$\\lim_{x \\to 0^-} \\frac{e^{bx} - 1}{2x} = \\lim_{x \\to 0^-} \\left( \\frac{b}{2} \\cdot \\frac{e^{bx} - 1}{bx} \\right) = \\frac{b}{2} \\cdot 1 = \\frac{b}{2}$$
                    <p>A folytonossághoz $\\frac{b}{2} = 3 \\implies \\mathbf{b = 6}$ [3p.].</p>
                `
            },
            {
                id: "ai-folyt-5",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 5. feladat (Exponenciális törés a nevezőben)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Vizsgálja meg az</p>
                    $$f(x) = \\frac{x}{1 + e^{\\frac{1}{x - 1}}}$$
                    <p>függvény folytonosságát, és osztályozza a szakadási helyét!</p>
                `,
                solutionHtml: `
                    <p>Értelmezési tartomány: mivel $e^{\\frac{1}{x - 1}} > 0$ minden $x \\ne 1$-re, a nevező sosem $0$, így $D_f = \\mathbb{R} \\setminus \\{1\\}$, és itt folytonos [4p.].</p>
                    <p><strong>Vizsgálat $x_0 = 1$-ben:</strong></p>
                    <p><strong>Jobb oldali határérték ($x \\to 1^+$):</strong> ekkor $x - 1 \\to 0^+$, tehát $\\frac{1}{x - 1} \\to +\\infty$, így $e^{\\frac{1}{x - 1}} \\to +\\infty$ [6p.]:</p>
                    $$\\lim_{x \\to 1^+} \\frac{x}{1 + e^{\\frac{1}{x - 1}}} = 0$$
                    <p><strong>Bal oldali határérték ($x \\to 1^-$):</strong> ekkor $x - 1 \\to 0^-$, tehát $\\frac{1}{x - 1} \\to -\\infty$, így $e^{\\frac{1}{x - 1}} \\to 0$ [6p.]:</p>
                    $$\\lim_{x \\to 1^-} \\frac{x}{1 + e^{\\frac{1}{x - 1}}} = \\frac{1}{1 + 0} = 1$$
                    <p>Mivel a jobb és bal oldali határértékek végesek ($0$ és $1$), de nem egyeznek meg, az $x_0 = 1$ helyen <strong>elsőfajú (ugrásos) szakadása</strong> van [4p.].</p>
                `
            },
            {
                id: "ai-folyt-6",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 6. feladat (Abszolútértékes nevező négyzetekkel)",
                points: "19 pont",
                imsc: false,
                statementHtml: `
                    <p>Osztályozza az</p>
                    $$f(x) = \\frac{(x - 2)\\sin^2(x + 2)}{|x^3 - 4x|}$$
                    <p>függvény szakadási helyeit!</p>
                `,
                solutionHtml: `
                    <p>Mivel $x^3 - 4x = x(x - 2)(x + 2)$, a függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\{-2, 0, 2\\}$, és itt folytonos [2p.].</p>
                    <p><strong>$x = 0$-ban:</strong> (mivel $\\sin^2(2) > 0$) [5p.]</p>
                    $$\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} \\left( \\frac{(x - 2)\\sin^2(x + 2)}{|x^2 - 4|} \\cdot \\frac{1}{|x|} \\right) = -\\infty$$
                    <p>Így $x = 0$-ban <strong>lényeges (másodfajú) szakadása</strong> van.</p>
                    <p><strong>$x = -2$-ben:</strong> [6p.]</p>
                    $$\\lim_{x \\to -2} f(x) = \\lim_{x \\to -2} \\left( \\frac{x - 2}{|x(x - 2)|} \\cdot \\frac{\\sin^2(x + 2)}{(x + 2)^2} \\cdot |x + 2| \\right) = \\frac{-4}{8} \\cdot 1 \\cdot 0 = 0$$
                    <p>Így $x = -2$-ben <strong>elsőfajú, megszüntethető szakadása</strong> van.</p>
                    <p><strong>$x = 2$-ben:</strong> [6p.]</p>
                    $$\\lim_{x \\to 2^\\pm} f(x) = \\lim_{x \\to 2^\\pm} \\left( \\frac{x - 2}{|x - 2|} \\cdot \\frac{\\sin^2(x + 2)}{|x(x + 2)|} \\right) = \\pm \\frac{\\sin^2 4}{8}$$
                    <p>Így $x = 2$-ben <strong>elsőfajú (ugrásos) szakadása</strong> van.</p>
                `
            },
            {
                id: "ai-folyt-7",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 7. feladat (Koszinuszos törtfüggvény szakadásai)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Vizsgálja meg, hol folytonos az</p>
                    $$f(x) = \\frac{1 - \\cos(x - 1)}{(x - 1)^2(x + 3)}$$
                    <p>függvény, és osztályozza a szakadási helyeit!</p>
                `,
                solutionHtml: `
                    <p>Értelmezési tartomány: $D_f = \\mathbb{R} \\setminus \\{-3, 1\\}$, ezen a halmazon folytonos [3p.].</p>
                    <p><strong>$x = 1$-ben:</strong> Felhasználva a $\\lim_{t \\to 0} \\frac{1 - \\cos t}{t^2} = \\frac{1}{2}$ nevezetes határértéket [8p.]:</p>
                    $$\\lim_{x \\to 1^\\pm} f(x) = \\lim_{x \\to 1^\\pm} \\left( \\frac{1 - \\cos(x - 1)}{(x - 1)^2} \\cdot \\frac{1}{x + 3} \\right) = \\frac{1}{2} \\cdot \\frac{1}{4} = \\frac{1}{8}$$
                    <p>Mindkét oldali határérték véges és egyezik $\\implies$ <strong>elsőfajú, megszüntethető szakadás.</strong></p>
                    <p><strong>$x = -3$-ban:</strong> (mivel $1 - \\cos(-4) = 1 - \\cos 4 > 0$ és $(-3 - 1)^2 = 16 > 0$) [9p.]</p>
                    $$\\lim_{x \\to -3^\\pm} f(x) = \\lim_{x \\to -3^\\pm} \\left( \\frac{1 - \\cos(x - 1)}{(x - 1)^2} \\cdot \\frac{1}{x + 3} \\right) = \\pm \\infty$$
                    <p>$\\implies$ <strong>másodfajú szakadás.</strong></p>
                `
            },
            {
                id: "ai-folyt-8",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 8. feladat (Arkusz tangens összege)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$f(x) = \\operatorname{arctg}\\left(\\frac{1}{x - 1}\\right) + \\operatorname{arctg}\\left(\\frac{1}{x + 1}\\right)$$
                    <p>Határozza meg $D_f$-et, vizsgálja meg a folytonosságot, és osztályozza a szakadási helyeket!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R} \\setminus \\{-1, 1\\}$, ezen a halmazon két folytonos függvény összegeként folytonos [3p.].</p>
                    <p><strong>$x = 1$-ben:</strong> [8p.]</p>
                    $$\\lim_{x \\to 1^+} f(x) = \\frac{\\pi}{2} + \\operatorname{arctg}\\left(\\frac{1}{2}\\right), \\qquad \\lim_{x \\to 1^-} f(x) = -\\frac{\\pi}{2} + \\operatorname{arctg}\\left(\\frac{1}{2}\\right)$$
                    <p>Mindkét féloldali határérték véges, de eltérnek (ugrás nagysága $\\pi$) $\\implies$ <strong>elsőfajú (ugrásos) szakadás.</strong></p>
                    <p><strong>$x = -1$-ben:</strong> [9p.]</p>
                    $$\\lim_{x \\to -1^+} f(x) = \\operatorname{arctg}\\left(-\\frac{1}{2}\\right) + \\frac{\\pi}{2}, \\qquad \\lim_{x \\to -1^-} f(x) = \\operatorname{arctg}\\left(-\\frac{1}{2}\\right) - \\frac{\\pi}{2}$$
                    <p>Mindkét féloldali határérték véges, de eltérnek $\\implies$ <strong>elsőfajú (ugrásos) szakadás.</strong></p>
                `
            },
            {
                id: "ai-folyt-9",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 9. feladat (Folytonosság és deriválhatóság kapcsolata)",
                points: "22 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$f(x) = \\begin{cases} \\frac{\\operatorname{sh}(2x)}{x}, & \\text{ha } x > 0; \\\\ a, & \\text{ha } x = 0; \\\\ \\cos(3x) + b, & \\text{ha } x < 0. \\end{cases}$$
                    <p><strong>(a)</strong> Válassza meg $a$ és $b$ értékét úgy, hogy az $f$ függvény minden $x \\in \\mathbb{R}$ helyen folytonos legyen!</p>
                    <p><strong>(b)</strong> Ezen $a, b$ értékek mellett létezik-e $f'(0)$?</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Számoljuk ki a féloldali határértékeket $x_0 = 0$-ban [10p.]:</p>
                    $$\\lim_{x \\to 0^+} f(x) = \\lim_{x \\to 0^+} \\left( 2 \\cdot \\frac{\\operatorname{sh}(2x)}{2x} \\right) = 2 \\cdot 1 = 2$$
                    $$\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} (\\cos(3x) + b) = 1 + b$$
                    <p>A folytonossághoz $f(0) = a = 2$ és $1 + b = 2 \\implies \\mathbf{a = 2, \\; b = 1}$.</p>
                    <p><strong>(b)</strong> Vizsgáljuk a féloldali deriváltakat $x_0 = 0$-ban [12p.]:</p>
                    <p>Balról ($x < 0$ esetén $f(x) = \\cos(3x) + 1$): $f'_-(0) = \\left.-3\\sin(3x)\\right|_{x=0} = 0$.</p>
                    <p>Jobbról ($x > 0$ esetén $\\operatorname{sh}(2x) = 2x + \\frac{(2x)^3}{6} + \\dots$ vagy L'Hospital-szabállyal):</p>
                    $$f'_+(0) = \\lim_{x \\to 0^+} \\frac{\\frac{\\operatorname{sh}(2x)}{x} - 2}{x} = \\lim_{x \\to 0^+} \\frac{\\operatorname{sh}(2x) - 2x}{x^2} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0^+} \\frac{2\\operatorname{ch}(2x) - 2}{2x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0^+} \\frac{4\\operatorname{sh}(2x)}{2} = 0$$
                    <p>Mivel $f'_-(0) = f'_+(0) = 0$, ezért <strong>létezik $f'(0)$ és értéke $0$</strong>.</p>
                `
            },
            {
                id: "ai-folyt-10",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 10. feladat (Egyenletes folytonosság)",
                points: "8 pont",
                imsc: true,
                statementHtml: `
                    <p>Igazolja, hogy az $f(x) = \\ln(x^2 + 4)$ függvény egyenletesen folytonos a teljes $\\mathbb{R}$ valós számegyenesen!</p>
                `,
                solutionHtml: `
                    <p>A függvény értelmezési tartománya $D_f = \\mathbb{R}$, és mindenütt differenciálható [2p.]:</p>
                    $$f'(x) = \\frac{2x}{x^2 + 4}$$
                    <p>Igazoljuk, hogy $f'(x)$ korlátos $\\mathbb{R}$-en! A számtani és mértani közép közötti egyenlőtlenség (vagy $(|x| - 2)^2 \\ge 0$) alapján minden $x \\in \\mathbb{R}$-re [4p.]:</p>
                    $$x^2 + 4 \\ge 4|x| \\implies |f'(x)| = \\frac{2|x|}{x^2 + 4} \\le \\frac{2|x|}{4|x|} = \\frac{1}{2}$$
                    <p>(és $x = 0$-ban $|f'(0)| = 0 \\le \\frac{1}{2}$).</p>
                    <p>Mivel $f'$ korlátos ($K = \\frac{1}{2}$), a Lagrange-féle középérték-tétel szerint bármely $x_1, x_2 \\in \\mathbb{R}$-re $|f(x_2) - f(x_1)| \\le \\frac{1}{2}|x_2 - x_1|$, így minden $\\varepsilon > 0$-hoz $\\delta = 2\\varepsilon$ választással teljesül az egyenletes folytonosság definíciója [2p.].</p>
                `
            }
        // Ide jönnek a folytonosság feladatai
    ],

    fuggvenyvizsgalat: [
        {
                id: "2024-zh2-a-4",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 4. feladat (2024. nov. 22.)",
                points: "15 + 20 = 35 pont",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = \\frac{x^2}{x - 1}; \\quad D_f = \\mathbb{R} \\setminus \\{1\\} \\qquad g(x) = (1 + x)e^{-x}; \\quad D_g = \\mathbb{R}$</p>
                    <p><strong>(a)</strong> Vizsgálja meg az $f$ függvényt monotonitás szempontjából! Határozza meg a legbővebb monotonitási intervallumokat, a lokális szélsőértékeket és azok típusát!</p>
                    <p><strong>(b)</strong> Vizsgálja meg a $g$ függvényt konvexitás szempontjából! Határozza meg a legbővebb konvexitási/konkavitási intervallumokat és az inflexiós pontokat!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = \\frac{2x(x - 1) - x^2}{(x - 1)^2} = \\frac{x^2 - 2x}{(x - 1)^2} = \\frac{x(x - 2)}{(x - 1)^2}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; 0$</th>
                                    <th>$0$</th>
                                    <th>$0 &lt; x &lt; 1$</th>
                                    <th>$1$</th>
                                    <th>$1 &lt; x &lt; 2$</th>
                                    <th>$2$</th>
                                    <th>$2 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'(x)$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>—</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f(x)$</strong></td>
                                    <td>nő</td>
                                    <td><strong>lok. max ($0$)</strong></td>
                                    <td>csökken</td>
                                    <td>—</td>
                                    <td>csökken</td>
                                    <td><strong>lok. min ($4$)</strong></td>
                                    <td>nő</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(b)</strong> $g(x) = (1 + x)e^{-x}, \\quad D_g = \\mathbb{R}$</p>
                    $$g'(x) = e^{-x} - (1 + x)e^{-x} = -xe^{-x}$$
                    $$g''(x) = -e^{-x} + xe^{-x} = (x - 1)e^{-x}$$
                    $$g''(x) = 0 \\iff x = 1$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; 1$</th>
                                    <th>$1$</th>
                                    <th>$1 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$g''(x)$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$g(x)$</strong></td>
                                    <td>konkáv</td>
                                    <td><strong>inflexiós pont</strong></td>
                                    <td>konvex</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                id: "2024-zh2-b-4",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 4. feladat (2024. nov. 22.)",
                points: "15 + 20 = 35 pont",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = \\frac{x^2}{1 + x}; \\quad D_f = \\mathbb{R} \\setminus \\{-1\\} \\qquad g(x) = (1 - x)e^x; \\quad D_g = \\mathbb{R}$</p>
                    <p><strong>(a)</strong> Vizsgálja meg az $f$ függvényt monotonitás szempontjából! Határozza meg a legbővebb monotonitási intervallumokat, a lokális szélsőértékeket és azok típusát!</p>
                    <p><strong>(b)</strong> Vizsgálja meg a $g$ függvényt konvexitás szempontjából! Határozza meg a legbővebb konvexitási/konkavitási intervallumokat és az inflexiós pontokat!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = \\frac{2x(1 + x) - x^2}{(1 + x)^2} = \\frac{x(x + 2)}{(1 + x)^2}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; -2$</th>
                                    <th>$-2$</th>
                                    <th>$-2 &lt; x &lt; -1$</th>
                                    <th>$-1$</th>
                                    <th>$-1 &lt; x &lt; 0$</th>
                                    <th>$0$</th>
                                    <th>$0 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'(x)$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>—</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f(x)$</strong></td>
                                    <td>nő</td>
                                    <td><strong>lok. max ($-4$)</strong></td>
                                    <td>csökken</td>
                                    <td>—</td>
                                    <td>csökken</td>
                                    <td><strong>lok. min ($0$)</strong></td>
                                    <td>nő</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(b)</strong> $g(x) = (1 - x)e^x, \\quad D_g = \\mathbb{R}$</p>
                    $$g'(x) = -e^x + (1 - x)e^x = -xe^x$$
                    $$g''(x) = -e^x - xe^x = -(1 + x)e^x$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; -1$</th>
                                    <th>$-1$</th>
                                    <th>$-1 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$g''(x)$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$g(x)$</strong></td>
                                    <td>konvex</td>
                                    <td><strong>inflexiós pont</strong></td>
                                    <td>konkáv</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                id: "2024-pzh2-a-4",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, α-variáns, 4. feladat (2024. dec. 4.)",
                points: "7 + 10 + 10 + 8 = 35 pont",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = 4x^3 - x^4, \\quad D_f = \\mathbb{R}$</p>
                    <p>Végezzen teljes függvényvizsgálatot a fenti függvényen, azaz</p>
                    <p><strong>(a)</strong> Határozza meg a függvény limeszét $\\pm\\infty$-ben és a függvény zérushelyeit!</p>
                    <p><strong>(b)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol a függvény monoton növő illetve csökkenő! Határozza meg a lokális szélsőértékhelyeket!</p>
                    <p><strong>(c)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol a függvény konvex illetve konkáv! Határozza meg az inflexiós pontokat!</p>
                    <p><strong>(d)</strong> Vázlatosan ábrázolja a függvényt! Határozza meg $f$ értékkészletét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\lim_{x \\to -\\infty} f(x) = -\\infty$, $\\quad \\lim_{x \\to +\\infty} f(x) = -\\infty$</p>
                    <p>Zérushelyek: $f(x) = x^3(4 - x) = 0 \\iff x = 0$ vagy $x = 4$.</p>
                    <p><strong>(b)</strong> $f'(x) = 12x^2 - 4x^3 = 4x^2(3 - x) = 0 \\iff x = 0$ vagy $x = 3$</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; 0$</th>
                                    <th>$0$</th>
                                    <th>$0 &lt; x &lt; 3$</th>
                                    <th>$3$</th>
                                    <th>$3 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>nő ($\\nearrow$)</td>
                                    <td>nincs sz.é.</td>
                                    <td>nő ($\\nearrow$)</td>
                                    <td><strong>lok. max: $f(3)=27$</strong></td>
                                    <td>csökken ($\\searrow$)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Monoton növő: $(-\\infty, 3]$; monoton csökkenő: $[3, +\\infty)$. Lokális maximumhely: $x = 3$ ($f(3) = 4 \\cdot 27 - 81 = 27$).</p>
                    <p><strong>(c)</strong> $f''(x) = 24x - 12x^2 = 12x(2 - x) = 0 \\iff x = 0$ vagy $x = 2$</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; 0$</th>
                                    <th>$0$</th>
                                    <th>$0 &lt; x &lt; 2$</th>
                                    <th>$2$</th>
                                    <th>$2 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>konkáv ($\\cap$)</td>
                                    <td><strong>infl. pont ($0$)</strong></td>
                                    <td>konvex ($\\cup$)</td>
                                    <td><strong>infl. pont ($16$)</strong></td>
                                    <td>konkáv ($\\cap$)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Inflexiós pontok: $(0, 0)$ és $(2, 16)$ (mivel $f(0)=0$, $f(2)=4\\cdot 8 - 16 = 16$).</p>
                    <p><strong>(d)</strong> Értékkészlet: $R_f = (-\\infty, 27]$.</p>
                `
            },
            {
                id: "2024-pzh2-b-4",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, β-variáns, 4. feladat (2024. dec. 4.)",
                points: "7 + 10 + 10 + 8 = 35 pont",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x^4 - 4x^3, \\quad D_f = \\mathbb{R}$</p>
                    <p>Végezzen teljes függvényvizsgálatot a fenti függvényen, azaz</p>
                    <p><strong>(a)</strong> Határozza meg a függvény limeszét $\\pm\\infty$-ben és a függvény zérushelyeit!</p>
                    <p><strong>(b)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol a függvény monoton növő illetve csökkenő! Határozza meg a lokális szélsőértékhelyeket!</p>
                    <p><strong>(c)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol a függvény konvex illetve konkáv! Határozza meg az inflexiós pontokat!</p>
                    <p><strong>(d)</strong> Vázlatosan ábrázolja a függvényt! Határozza meg $f$ értékkészletét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\lim_{x \\to +\\infty} f(x) = +\\infty$, $\\quad \\lim_{x \\to -\\infty} f(x) = +\\infty$</p>
                    <p>Zérushelyek: $f(x) = x^3(x - 4) = 0 \\iff x = 0$ vagy $x = 4$.</p>
                    <p><strong>(b)</strong> $f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3) = 0 \\iff x = 0$ vagy $x = 3$</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; 0$</th>
                                    <th>$0$</th>
                                    <th>$0 &lt; x &lt; 3$</th>
                                    <th>$3$</th>
                                    <th>$3 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>csökken ($\\searrow$)</td>
                                    <td>nincs sz.é.</td>
                                    <td>csökken ($\\searrow$)</td>
                                    <td><strong>lok. min: $f(3)=-27$</strong></td>
                                    <td>nő ($\\nearrow$)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Monoton csökkenő: $(-\\infty, 3]$; monoton növő: $[3, +\\infty)$. Lokális minimumhely: $x = 3$ ($f(3) = 81 - 4 \\cdot 27 = -27$).</p>
                    <p><strong>(c)</strong> $f''(x) = 12x^2 - 24x = 12x(x - 2) = 0 \\iff x = 0$ vagy $x = 2$</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; 0$</th>
                                    <th>$0$</th>
                                    <th>$0 &lt; x &lt; 2$</th>
                                    <th>$2$</th>
                                    <th>$2 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>konvex ($\\cup$)</td>
                                    <td><strong>infl. pont ($0$)</strong></td>
                                    <td>konkáv ($\\cap$)</td>
                                    <td><strong>infl. pont ($-16$)</strong></td>
                                    <td>konvex ($\\cup$)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Inflexiós pontok: $(0, 0)$ és $(2, -16)$ (mivel $f(0)=0$, $f(2)=16 - 4\\cdot 8 = -16$).</p>
                    <p><strong>(d)</strong> Értékkészlet: $R_f = [-27, +\\infty)$.</p>
                `
            },
            {
                id: "2024-ppzh2-4",
                year: "2024",
                type: "Aláíráspótló ZH",
                title: "Aláíráspótló 2. zárthelyi, 4. feladat (2024. dec. 11.)",
                points: "7 + 10 + 10 + 8 = 35 pont",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = \\frac{x}{1 + x^2}, \\quad D_f = \\mathbb{R}$</p>
                    <p>Végezzen teljes függvényvizsgálatot a fenti függvényen, azaz</p>
                    <p><strong>(a)</strong> Határozza meg a függvény szimmetriáját, zérushelyeit, limeszét $\\pm\\infty$-ben!</p>
                    <p><strong>(b)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol a függvény monoton növő illetve csökkenő! Határozza meg a lokális szélsőértékhelyeket!</p>
                    <p><strong>(c)</strong> Határozza meg azokat a legbővebb intervallumokat, ahol a függvény konvex illetve konkáv! Határozza meg az inflexiós pontokat!</p>
                    <p><strong>(d)</strong> Vázlatosan ábrázolja a függvényt! Határozza meg $f$ értékkészletét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $D_f = \\mathbb{R}$; $f(x) = 0 \\iff x = 0$; $f$ páratlan.</p>
                    <p>$\\lim_{x \\to -\\infty} f(x) = 0$, $\\quad \\lim_{x \\to +\\infty} f(x) = 0$ (vízszintes aszimptota: $y = 0$).</p>
                    <p><strong>(b)</strong> $f'(x) = \\frac{1 - x^2}{(1 + x^2)^2} = 0 \\iff x = \\pm 1$</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; -1$</th>
                                    <th>$x = -1$</th>
                                    <th>$-1 &lt; x &lt; 1$</th>
                                    <th>$x = 1$</th>
                                    <th>$x &gt; 1$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>min: $-\\frac{1}{2}$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>max: $\\frac{1}{2}$</strong></td>
                                    <td>$\\searrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(c)</strong> $f''(x) = \\frac{2x(-3 + x^2)}{(1 + x^2)^3} = 0 \\iff x = 0$ vagy $x = \\pm\\sqrt{3}$</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; -\\sqrt{3}$</th>
                                    <th>$x = -\\sqrt{3}$</th>
                                    <th>$-\\sqrt{3} &lt; x &lt; 0$</th>
                                    <th>$x = 0$</th>
                                    <th>$0 &lt; x &lt; \\sqrt{3}$</th>
                                    <th>$x = \\sqrt{3}$</th>
                                    <th>$x &gt; \\sqrt{3}$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl: $-\\frac{\\sqrt{3}}{4}$</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl: $0$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl: $\\frac{\\sqrt{3}}{4}$</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(d)</strong> Értékkészlet: $R_f = \\left[-\\frac{1}{2}, \\frac{1}{2}\\right]$.</p>
                `
            },
            {
                id: "2022-zh2-a-3",
                year: "2022",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 3. feladat (2022. nov. 22.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg azokat a legbővebb intervallumokat, melyeken az</p>
                    $$f(x) = \\frac{x^3 + 9x^2 + 15x + 15}{x + 1}$$
                    <p>függvény szigorúan monoton! Hol van lokális szélsőértéke? Van-e globális minimuma illetve maximuma?</p>
                `,
                solutionHtml: `
                    <p>[5p.]</p>
                    $$f'(x) = \\frac{(3x^2 + 18x + 15)(x + 1) - (x^3 + 9x^2 + 15x + 15)}{(x + 1)^2} = \\frac{2x(x + 3)^2}{(x + 1)^2}$$
                    <p>Gyökei: $x_1 = 0$ és $x_{2,3} = -3$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$]-\\infty, -3[$</th>
                                    <th>$-3$</th>
                                    <th>$]-3, -1[$</th>
                                    <th>$-1$</th>
                                    <th>$]-1, 0[$</th>
                                    <th>$0$</th>
                                    <th>$]0, \\infty[$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>—</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\searrow$</td>
                                    <td>nincs sz.é.</td>
                                    <td>$\\searrow$</td>
                                    <td>—</td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min. ($15$)</strong></td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[15p.] Az $f$ függvény szigorúan monoton csökkenő a $]-\\infty, -1[$ és a $]-1, 0]$ intervallumokon. Az $f$ függvény szigorúan monoton növő a $[0, \\infty[$ intervallumon. Lokális minimuma van a $0$-ban.</p>
                    <p>[5p.] Globális minimuma és maximuma nincs, mert $\\lim_{x \\to -1^\\pm} \\frac{x^3 + 9x^2 + 15x + 15}{x + 1} = \\pm\\infty$.</p>
                `
            },
            {
                id: "2022-zh2-b-4",
                year: "2022",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 4. feladat (2022. nov. 22.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg azokat a legbővebb intervallumokat, melyeken az</p>
                    $$f(x) = \\frac{x^3 - 9x^2 + x - 1}{x - 1}$$
                    <p>függvény szigorúan monoton! Hol van lokális szélsőértéke? Van-e globális minimuma illetve maximuma?</p>
                `,
                solutionHtml: `
                    <p>[5p.]</p>
                    $$f'(x) = \\frac{(3x^2 - 18x + 1)(x - 1) - (x^3 - 9x^2 + x - 1)}{(x - 1)^2} = \\frac{2x(x - 3)^2}{(x - 1)^2}$$
                    <p>Gyökei: $x_1 = 0$ és $x_{2,3} = 3$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$]-\\infty, 0[$</th>
                                    <th>$0$</th>
                                    <th>$]0, 1[$</th>
                                    <th>$1$</th>
                                    <th>$]1, 3[$</th>
                                    <th>$3$</th>
                                    <th>$]3, \\infty[$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>—</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min. ($1$)</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>—</td>
                                    <td>$\\nearrow$</td>
                                    <td>nincs sz.é.</td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[15p.] Az $f$ függvény szigorúan monoton csökkenő a $]-\\infty, 0]$ intervallumon. Az $f$ függvény szigorúan monoton növő a $[0, 1[$ és az $]1, \\infty[$ intervallumokon. Lokális minimuma van a $0$-ban.</p>
                    <p>[5p.] Globális minimuma nincs és maximuma sincs, mert $\\lim_{x \\to 1^\\pm} \\frac{x^3 - 9x^2 + x - 1}{x - 1} = \\mp\\infty$.</p>
                `
            },
            {
                id: "2022-pzh2-a-2",
                year: "2022",
                type: "Pót-ZH",
                title: "2. pót-ZH, α-variáns, 2. feladat (2022. nov. 29.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a legbővebb intervallumo(ka)t, ahol az</p>
                    $$f(x) = \\frac{(x + 2)^4}{x^4}$$
                    <p>függvény konvex!</p>
                `,
                solutionHtml: `
                    <p>[5p. + 5p.]</p>
                    $$f'(x) = \\frac{4(x + 2)^3 x^4 - 4(x + 2)^4 x^3}{x^8} = \\frac{-8(x + 2)^3}{x^5}$$
                    $$f''(x) = \\frac{-24(x + 2)^2 x^5 + 40(x + 2)^3 x^4}{x^{10}} = \\frac{16(x + 5)(x + 2)^2}{x^6}$$
                    <p>$f''(x) = 0$ megoldásai: $x_{1,2} = -2$ és $x_3 = -5$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$]-\\infty, -5[$</th>
                                    <th>$-5$</th>
                                    <th>$]-5, -2[$</th>
                                    <th>$-2$</th>
                                    <th>$]-2, 0[$</th>
                                    <th>$0$</th>
                                    <th>$]0, \\infty[$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>—</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl.</strong></td>
                                    <td>$\\cup$</td>
                                    <td>$\\cup$</td>
                                    <td>$\\cup$</td>
                                    <td>—</td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[15p.] $f$ konvex a $[-5, 0[$ és a $]0, \\infty[$ intervallumokon.</p>
                `
            },
            {
                id: "2022-pzh2-b-3",
                year: "2022",
                type: "Pót-ZH",
                title: "2. pót-ZH, β-variáns, 3. feladat (2022. nov. 29.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a legbővebb intervallumo(ka)t, ahol az</p>
                    $$f(x) = \\frac{x^4}{(x - 2)^4}$$
                    <p>függvény konvex!</p>
                `,
                solutionHtml: `
                    <p>[5p. + 5p.]</p>
                    $$f'(x) = \\frac{4x^3(x - 2)^4 - 4x^4(x - 2)^3}{(x - 2)^8} = \\frac{-8x^3}{(x - 2)^5}$$
                    $$f''(x) = \\frac{-24x^2(x - 2)^5 + 40x^3(x - 2)^4}{(x - 2)^{10}} = \\frac{16(x + 3)x^2}{(x - 2)^6}$$
                    <p>$f''(x) = 0$ megoldásai: $x_{1,2} = 0$ és $x_3 = -3$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$]-\\infty, -3[$</th>
                                    <th>$-3$</th>
                                    <th>$]-3, 0[$</th>
                                    <th>$0$</th>
                                    <th>$]0, 2[$</th>
                                    <th>$2$</th>
                                    <th>$]2, \\infty[$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>—</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl.</strong></td>
                                    <td>$\\cup$</td>
                                    <td>$\\cup$</td>
                                    <td>$\\cup$</td>
                                    <td>—</td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[15p.] $f$ konvex a $[-3, 2[$ és a $]2, \\infty[$ intervallumokon.</p>
                `
            },
            {
                id: "2022-ppzh2-a-3",
                year: "2022",
                type: "Aláíráspótló ZH",
                title: "2. aláíráspótló ZH, α-variáns, 3. feladat (2022. dec. 14.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg azokat a legbővebb intervallumokat, melyeken az</p>
                    $$f(x) = \\frac{(x - 4)^3}{x^5}$$
                    <p>függvény szigorúan monoton! Hol van lokális szélsőértéke? Van-e globális minimuma illetve maximuma?</p>
                `,
                solutionHtml: `
                    <p>[5p.]</p>
                    $$f'(x) = \\frac{3(x - 4)^2 x^5 - 5(x - 4)^3 x^4}{x^{10}} = \\frac{(x - 4)^2(3x - 5(x - 4))}{x^6} = \\frac{(x - 4)^2(-2x + 20)}{x^6}$$
                    <p>Gyökei: $x_1 = 10$ és $x_{2,3} = 4$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$]-\\infty, 0[$</th>
                                    <th>$0$</th>
                                    <th>$]0, 4[$</th>
                                    <th>$4$</th>
                                    <th>$]4, 10[$</th>
                                    <th>$10$</th>
                                    <th>$]10, \\infty[$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>—</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>—</td>
                                    <td>$\\nearrow$</td>
                                    <td>nincs sz.é.</td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max. ($0{,}00216$)</strong></td>
                                    <td>$\\searrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[15p.] Az $f$ függvény szigorúan monoton csökkenő a $[10, \\infty[$ intervallumon. Az $f$ függvény szigorúan monoton növő a $]-\\infty, 0[$ és a $]0, 10]$ intervallumokon <em>(megjegyzés: a megoldókulcs szövegében a $]0, 10]$ helyett elgépelésből $]0, 4]$ szerepel, a táblázatban helyesen $10$-ig nő)</em>. Lokális maximuma van a $10$-ben ($f(10) = \\frac{6^3}{10^5} = 0{,}00216$).</p>
                    <p>[5p.] Globális minimuma és maximuma nincs, mert $\\lim_{x \\to 0^\\pm} \\frac{(x - 4)^3}{x^5} = \\mp\\infty$.</p>
                `
            },
            {
                id: "2021-zh2-a-4",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 4. feladat (2021. nov. 18.)",
                points: "22 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a legbővebb intervallumokat, ahol az $f(x) = (x - 4)^3(x + 3)^2$ függvény monoton! Mely pontokban veszi fel a függvény maximumát, illetve minimumát a $[-1, 1]$ intervallumon?</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$, [6p.]</p>
                    $$f'(x) = 3(x - 4)^2(x + 3)^2 + 2(x - 4)^3(x + 3) = (x - 4)^2(x + 3)(5x + 1) = 0$$
                    <p>Zérushelyek: $x = -3$, $x = -\\frac{1}{5}$, $x = 4$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, -3)$</th>
                                    <th>$-3$</th>
                                    <th>$(-3, -\\frac{1}{5})$</th>
                                    <th>$-\\frac{1}{5}$</th>
                                    <th>$(-\\frac{1}{5}, 4)$</th>
                                    <th>$4$</th>
                                    <th>$(4, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max.</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min.</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>nincs sz.é.</td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[8p.] Tehát a függvény monoton nő a $(-\\infty, -3]$ és a $\\left[-\\frac{1}{5}, \\infty\\right)$ intervallumon, és monoton csökken a $\\left[-3, -\\frac{1}{5}\\right]$ intervallumon.</p>
                    <p>[8p.] A $[-1, 1]$ korlátos, zárt intervallumon az egyetlen belső lokális szélsőértékhely $x = -\\frac{1}{5}$, ahol lokális (és így abszolút) <strong>minimuma</strong> van. A végpontokban: $f(-1) = (-5)^3 \\cdot 2^2 = -500 < f(1) = (-3)^3 \\cdot 4^2 = -432$, tehát a <strong>maximumot az $x = 1$ pontban</strong> veszi fel.</p>
                `
            },
            {
                id: "2021-zh2-b-4",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 4. feladat (2021. nov. 18.)",
                points: "22 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a legbővebb intervallumokat, ahol az $f(x) = (x - 5)^2(x + 2)^3$ függvény monoton! Mely pontokban veszi fel a függvény maximumát, illetve minimumát a $[1, 3]$ intervallumon?</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$, [6p.]</p>
                    $$f'(x) = 2(x - 5)(x + 2)^3 + 3(x - 5)^2(x + 2)^2 = (x - 5)(x + 2)^2(5x - 11) = 0$$
                    <p>Zérushelyek: $x = -2$, $x = \\frac{11}{5}$, $x = 5$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, -2)$</th>
                                    <th>$-2$</th>
                                    <th>$(-2, \\frac{11}{5})$</th>
                                    <th>$\\frac{11}{5}$</th>
                                    <th>$(\\frac{11}{5}, 5)$</th>
                                    <th>$5$</th>
                                    <th>$(5, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>nincs sz.é.</td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max.</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min.</strong></td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[8p.] Tehát a függvény monoton nő a $\\left(-\\infty, \\frac{11}{5}\\right]$ és a $[5, \\infty)$ intervallumon, és monoton csökken a $\\left[\\frac{11}{5}, 5\\right]$ intervallumon.</p>
                    <p>[8p.] A $[1, 3]$ intervallumon belül az $x = \\frac{11}{5}$ pontban van lokális maximumhely, így a <strong>maximumot az $x = \\frac{11}{5}$ pontban</strong> veszi fel. A végpontokban: $f(1) = 16 \\cdot 27 = 432 < f(3) = 4 \\cdot 125 = 500$, tehát a <strong>minimumot az $x = 1$ pontban</strong> veszi fel.</p>
                `
            },
            {
                id: "2021-pzh2-a-4",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, α-variáns, 4. feladat (2021. nov. 30.)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a legbővebb intervallumokat, ahol az $f(x) = e^{-2x^2 + 5x - 3}$ függvény konvex, illetve konkáv! Hol vannak a függvény inflexiós pontjai?</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$, [6p.]</p>
                    $$f''(x) = \\left(e^{-2x^2 + 5x - 3}(-4x + 5)\\right)' = e^{-2x^2 + 5x - 3}\\left((-4x + 5)^2 - 4\\right)$$
                    <p>$f''(x) = 0 \\iff (-4x + 5)^2 = 4 \\iff x = \\frac{3}{4}$ vagy $x = \\frac{7}{4}$ [4p.].</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, \\frac{3}{4})$</th>
                                    <th>$\\frac{3}{4}$</th>
                                    <th>$(\\frac{3}{4}, \\frac{7}{4})$</th>
                                    <th>$\\frac{7}{4}$</th>
                                    <th>$(\\frac{7}{4}, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[8p.] Tehát a függvény konvex a $\\left(-\\infty, \\frac{3}{4}\\right]$ és a $\\left[\\frac{7}{4}, \\infty\\right)$ intervallumon, konkáv a $\\left[\\frac{3}{4}, \\frac{7}{4}\\right]$ intervallumon, és az $x = \\frac{3}{4}$, $x = \\frac{7}{4}$ pontokban inflexiós pontja van.</p>
                `
            },
            {
                id: "2021-pzh2-b-4",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, β-variáns, 4. feladat (2021. nov. 30.)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a legbővebb intervallumokat, ahol az $f(x) = e^{-2x^2 - 3x + 4}$ függvény konvex, illetve konkáv! Hol vannak a függvény inflexiós pontjai?</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$, [6p.]</p>
                    $$f''(x) = \\left(e^{-2x^2 - 3x + 4}(-4x - 3)\\right)' = e^{-2x^2 - 3x + 4}\\left((-4x - 3)^2 - 4\\right)$$
                    <p>$f''(x) = 0 \\iff (-4x - 3)^2 = 4 \\iff x = -\\frac{5}{4}$ vagy $x = -\\frac{1}{4}$ [4p.].</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, -\\frac{5}{4})$</th>
                                    <th>$-\\frac{5}{4}$</th>
                                    <th>$(-\\frac{5}{4}, -\\frac{1}{4})$</th>
                                    <th>$-\\frac{1}{4}$</th>
                                    <th>$(-\\frac{1}{4}, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>[8p.] Tehát a függvény konvex a $\\left(-\\infty, -\\frac{5}{4}\\right]$ és a $\\left[-\\frac{1}{4}, \\infty\\right)$ intervallumon, konkáv a $\\left[-\\frac{5}{4}, -\\frac{1}{4}\\right]$ intervallumon, és az $x = -\\frac{5}{4}$, $x = -\\frac{1}{4}$ pontokban inflexiós pontja van.</p>
                `
            },

            // ==========================================
            // FELADATGYŰJTEMÉNY (4.6. ÉS 4.7. FEJEZET)
            // ==========================================
            {
                id: "gyujt-4-27",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 27. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = (x - 3)^3(x + 5)^4$</p>
                    <p><strong>(a)</strong> Adja meg azokat a legbővebb intervallumokat, melyeken a függvény szigorúan monoton!</p>
                    <p><strong>(b)</strong> Hol van lokális szélsőértéke?</p>
                `,
                solutionHtml: `
                    $$f'(x) = 3(x - 3)^2(x + 5)^4 + (x - 3)^3 \\cdot 4(x + 5)^3 = (x - 3)^2(x + 5)^3(7x + 3)$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, -5)$</th>
                                    <th>$-5$</th>
                                    <th>$(-5, -\\frac{3}{7})$</th>
                                    <th>$-\\frac{3}{7}$</th>
                                    <th>$(-\\frac{3}{7}, 3)$</th>
                                    <th>$3$</th>
                                    <th>$(3, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max.</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min.</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>nincs sz.é.</td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(a)</strong> Tehát $f$ szigorúan monoton nő: $(-\\infty, -5]$ és $\\left[-\\frac{3}{7}, \\infty\\right)$ intervallumokon, és szigorúan monoton csökken: $\\left[-5, -\\frac{3}{7}\\right]$-en.</p>
                    <p><strong>(b)</strong> $x = -5$-ben lokális maximum van, mert $f$ növekvőből csökkenőbe megy át. $x = -\\frac{3}{7}$-ben lokális minimum van, mert $f$ csökkenőből növekvőbe változik.</p>
                `
            },
            {
                id: "gyujt-4-28",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 28. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = \\ln(x^2 + 2x + 2)$</p>
                    <p>Keresse meg azokat az intervallumokat, melyeken a függvény monoton nő, illetve monoton csökken; alulról konvex, alulról konkáv.</p>
                `,
                solutionHtml: `
                    <p>$f(x) = \\ln(x^2 + 2x + 2) = \\ln((x + 1)^2 + 1) \\implies D_f = \\mathbb{R}$</p>
                    $$f'(x) = \\frac{2x + 2}{x^2 + 2x + 2}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, -1)$</th>
                                    <th>$-1$</th>
                                    <th>$(-1, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min. ($0$)</strong></td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Tehát $f$ (szigorúan) monoton csökken $(-\\infty, -1]$-en és (szigorúan) monoton nő $[-1, \\infty)$-en.</p>
                    $$f''(x) = \\frac{2(x^2 + 2x + 2) - (2x + 2)(2x + 2)}{(x^2 + 2x + 2)^2} = \\frac{-2x(x + 2)}{(x^2 + 2x + 2)^2}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, -2)$</th>
                                    <th>$-2$</th>
                                    <th>$(-2, 0)$</th>
                                    <th>$0$</th>
                                    <th>$(0, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. pont</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. pont</strong></td>
                                    <td>$\\cap$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Konkáv a $(-\\infty, -2]$ és $[0, \\infty)$ intervallumokon, konvex a $[-2, 0]$ intervallumon.</p>
                `
            },
            {
                id: "gyujt-4-29",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 29. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x e^{-3x}$</p>
                    <p>Hol monoton növő, illetve csökkenő az $f$ függvény? Hol van lokális szélsőértéke?</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$</p>
                    $$f'(x) = 1 \\cdot e^{-3x} + x e^{-3x}(-3) = (1 - 3x)e^{-3x} = 0 \\iff x = \\frac{1}{3}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$\\left(-\\infty, \\frac{1}{3}\\right)$</th>
                                    <th>$\\frac{1}{3}$</th>
                                    <th>$\\left(\\frac{1}{3}, \\infty\\right)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max. $\\left(\\frac{1}{3}e^{-1}\\right)$</strong></td>
                                    <td>$\\searrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Monoton növő a $\\left(-\\infty, \\frac{1}{3}\\right]$ intervallumon, monoton csökkenő a $\\left[\\frac{1}{3}, \\infty\\right)$ intervallumon. Lokális maximuma van $x = \\frac{1}{3}$-ban, értéke $f\\left(\\frac{1}{3}\\right) = \\frac{1}{3}e^{-1}$.</p>
                `
            },
            {
                id: "gyujt-4-30",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 30. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = 2x^6 - 15x^5 + 20x^4$</p>
                    <p>Hol konvex, hol konkáv a függvény? Hol van inflexiós pontja?</p>
                `,
                solutionHtml: `
                    $$f'(x) = 12x^5 - 75x^4 + 80x^3$$
                    $$f''(x) = 60x^4 - 300x^3 + 240x^2 = 60x^2(x^2 - 5x + 4) = 60x^2(x - 1)(x - 4)$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, 0)$</th>
                                    <th>$0$</th>
                                    <th>$(0, 1)$</th>
                                    <th>$1$</th>
                                    <th>$(1, 4)$</th>
                                    <th>$4$</th>
                                    <th>$(4, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cup$</td>
                                    <td>$\\cup$</td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. p. ($7$)</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p. ($-512$)</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Konvex a $(-\\infty, 1]$ és $[4, \\infty)$ intervallumokon, konkáv az $[1, 4]$ intervallumon. Inflexiós pontjai: $x = 1$ és $x = 4$ ($x = 0$-ban nincs előjelváltás).</p>
                `
            },
            {
                id: "gyujt-4-31",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 31. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x e^{-x^2}$</p>
                    <p>Keresse meg azokat az intervallumokat, amelyeken az $f$ függvény konvex, illetve konkáv! Hol van inflexiója az $f$ függvénynek?</p>
                `,
                solutionHtml: `
                    $$f'(x) = e^{-x^2} + x e^{-x^2}(-2x) = e^{-x^2} - 2x^2 e^{-x^2}$$
                    $$f''(x) = e^{-x^2}(-2x) - 4x e^{-x^2} - 2x^2 e^{-x^2}(-2x) = e^{-x^2}(4x^3 - 6x) = e^{-x^2} \\cdot 2x(2x^2 - 3)$$
                    <p>Zérushelyek: $x = -\\sqrt{\\frac{3}{2}}$, $x = 0$, $x = \\sqrt{\\frac{3}{2}}$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$\\left(-\\infty, -\\sqrt{\\frac{3}{2}}\\right)$</th>
                                    <th>$-\\sqrt{\\frac{3}{2}}$</th>
                                    <th>$\\left(-\\sqrt{\\frac{3}{2}}, 0\\right)$</th>
                                    <th>$0$</th>
                                    <th>$\\left(0, \\sqrt{\\frac{3}{2}}\\right)$</th>
                                    <th>$\\sqrt{\\frac{3}{2}}$</th>
                                    <th>$\\left(\\sqrt{\\frac{3}{2}}, \\infty\\right)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                id: "gyujt-4-32",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 32. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Hol konvex, hol konkáv az $f(x) = x^2 \\ln(e x)$ függvény? Van-e inflexiós pontja?</p>
                `,
                solutionHtml: `
                    <p>$D_f = (0, \\infty)$</p>
                    $$f'(x) = 2x \\ln(ex) + x^2 \\frac{1}{ex} e = 2x \\ln(ex) + x$$
                    $$f''(x) = 2 \\ln(ex) + 2x \\frac{1}{ex} e + 1 = 2 \\ln(ex) + 3 = 0 \\implies \\ln(ex) = -\\frac{3}{2} \\implies ex = e^{-3/2} \\implies x = e^{-5/2}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(0, e^{-5/2})$</th>
                                    <th>$e^{-5/2}$</th>
                                    <th>$(e^{-5/2}, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Konkáv a $(0, e^{-5/2}]$ intervallumon, konvex a $[e^{-5/2}, \\infty)$ intervallumon. Inflexiós pontja van $x = e^{-5/2}$-ben.</p>
                `
            },
            {
                id: "gyujt-4-33",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 33. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Vizsgálja meg és vázlatosan ábrázolja az $f(x) = \\frac{\\ln(e x)}{x}$ függvényt! Konvex-konkáv tulajdonságot, inflexiót most ne vizsgáljon!</p>
                `,
                solutionHtml: `
                    <p>$D_f = (0, \\infty)$</p>
                    <p>Nullahely: $ex = 1 \\implies x = \\frac{1}{e}$.</p>
                    <p>Határértékek: $\\lim_{x \\to +0} \\frac{\\ln(ex)}{x} = -\\infty$, $\\quad \\lim_{x \\to \\infty} \\frac{\\ln(ex)}{x} \\stackrel{\\text{LH}}{=} \\lim_{x \\to \\infty} \\frac{\\frac{1}{x}}{1} = 0$.</p>
                    $$f'(x) = \\frac{x \\cdot \\frac{1}{x} - \\ln(ex)}{x^2} = \\frac{1 - \\ln(ex)}{x^2} = 0 \\implies \\ln(ex) = 1 \\implies x = 1 \\quad (f(1) = 1)$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(0, 1)$</th>
                                    <th>$1$</th>
                                    <th>$(1, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max. ($1$)</strong></td>
                                    <td>$\\searrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                id: "gyujt-4-34",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 34. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Végezzen függvényvizsgálatot és vázlatosan ábrázolja a függvényt!</p>
                    <p><strong>(a)</strong> $f(x) = x^3 \\cdot e^{-x}$</p>
                    <p><strong>(b)</strong> $f(x) = \\frac{x^2 + x - 2}{x}$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $f(x) = x^3 \\cdot e^{-x}$, $\\quad D_f = \\mathbb{R}$, nullahely: $x = 0$.</p>
                    <p>$\\lim_{x \\to \\infty} x^3 e^{-x} \\stackrel{\\text{LH}}{=} 0$, $\\quad \\lim_{x \\to -\\infty} x^3 e^{-x} = -\\infty$. Nem páros, nem páratlan, nem periodikus.</p>
                    $$f'(x) = 3x^2 e^{-x} - x^3 e^{-x} = x^2 e^{-x}(3 - x) = 0 \\iff x = 0 \\text{ vagy } x = 3$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, 0)$</th>
                                    <th>$0$</th>
                                    <th>$(0, 3)$</th>
                                    <th>$3$</th>
                                    <th>$(3, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>nincs sz.é.</td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max. $\\left(\\frac{27}{e^3}\\right)$</strong></td>
                                    <td>$\\searrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    $$f''(x) = xe^{-x}(x^2 - 6x + 6) = 0 \\iff x = 0 \\text{ vagy } x = 3 \\pm \\sqrt{3}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, 0)$</th>
                                    <th>$0$</th>
                                    <th>$(0, 3-\\sqrt{3})$</th>
                                    <th>$3-\\sqrt{3}$</th>
                                    <th>$(3-\\sqrt{3}, 3+\\sqrt{3})$</th>
                                    <th>$3+\\sqrt{3}$</th>
                                    <th>$(3+\\sqrt{3}, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p.</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Értékkészlet: $R_f = \\left(-\\infty, \\frac{27}{e^3}\\right]$.</p>
                    <hr>
                    <p><strong>(b)</strong> $f(x) = \\frac{x^2 + x - 2}{x} = x + 1 - \\frac{2}{x} = \\frac{(x - 1)(x + 2)}{x}$, $\\quad D_f = \\mathbb{R} \\setminus \\{0\\}$.</p>
                    <p>Határértékek: $\\lim_{x \\to +0} f(x) = -\\infty$, $\\quad \\lim_{x \\to -0} f(x) = +\\infty$, $\\quad \\lim_{x \\to \\pm\\infty} f(x) = \\pm\\infty$.</p>
                    <p>Nullahelyek: $x = 1$, $x = -2$. Lineáris aszimptota: $y = x + 1$ (mivel $\\lim_{x \\to \\pm\\infty}(f(x) - (x + 1)) = 0$).</p>
                    $$f'(x) = 1 + \\frac{2}{x^2} > 0 \\quad (x \\ne 0), \\qquad f''(x) = -\\frac{4}{x^3}$$
                    <p>Minden értelmezési intervallumon szigorúan monoton nő, nincs szélsőértéke. $(-\\infty, 0)$-n konvex ($f'' > 0$), $(0, \\infty)$-en konkáv ($f'' < 0$), inflexiós pontja nincs.</p>
                `
            },
            {
                id: "gyujt-4-35",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 35. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Van-e lineáris aszimptotája az alábbi függvényeknek $+\\infty$-ben?</p>
                    <p><strong>(a)</strong> $f(x) = 2x + x \\cdot \\sin \\frac{1}{x}$</p>
                    <p><strong>(b)</strong> $f(x) = \\sqrt{4x^2 + 3x}$</p>
                    <p><strong>(c)</strong> $f(x) = \\frac{2x^3 + 1}{x^2 + x - 3}$</p>
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a feladatgyűjteményben nincs kidolgozott megoldás.)</em></p>
                    <p>Az $y = mx + b$ egyenes $+\\infty$-ben lineáris aszimptotája $f$-nek, ha $m = \\lim_{x \\to +\\infty} \\frac{f(x)}{x}$ és $b = \\lim_{x \\to +\\infty} (f(x) - mx)$ véges határértékek léteznek.</p>
                    <p><strong>(a)</strong></p>
                    $$m = \\lim_{x \\to +\\infty} \\left(2 + \\sin\\frac{1}{x}\\right) = 2 + 0 = 2$$
                    $$b = \\lim_{x \\to +\\infty} \\left(x \\cdot \\sin\\frac{1}{x}\\right) = \\lim_{x \\to +\\infty} \\frac{\\sin\\frac{1}{x}}{\\frac{1}{x}} = 1$$
                    <p>Van lineáris aszimptotája: $y = 2x + 1$.</p>
                    <p><strong>(b)</strong></p>
                    $$m = \\lim_{x \\to +\\infty} \\frac{\\sqrt{4x^2 + 3x}}{x} = \\lim_{x \\to +\\infty} \\sqrt{4 + \\frac{3}{x}} = 2$$
                    $$b = \\lim_{x \\to +\\infty} \\left(\\sqrt{4x^2 + 3x} - 2x\\right) = \\lim_{x \\to +\\infty} \\frac{4x^2 + 3x - 4x^2}{\\sqrt{4x^2 + 3x} + 2x} = \\lim_{x \\to +\\infty} \\frac{3}{\\sqrt{4 + \\frac{3}{x}} + 2} = \\frac{3}{4}$$
                    <p>Van lineáris aszimptotája: $y = 2x + \\frac{3}{4}$.</p>
                    <p><strong>(c)</strong> Polinomosztással: $f(x) = 2x - 2 + \\frac{8x - 5}{x^2 + x - 3}$.</p>
                    <p>Mivel $\\lim_{x \\to +\\infty} \\frac{8x - 5}{x^2 + x - 3} = 0$, van lineáris aszimptotája: $y = 2x - 2$.</p>
                `
            },
            {
                id: "gyujt-4-36",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.7. fejezet, 36. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x^3 + \\frac{48}{x^2}$</p>
                    <p><strong>(a)</strong> Végezzen függvényvizsgálatot és vázlatosan ábrázolja a függvényt!</p>
                    <p><strong>(b)</strong> Beszélhetünk-e a függvény maximumáról illetve minimumáról az $[1, 3]$ intervallumon? Ha igen, akkor mennyi ezek értéke?</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $D_f = \\mathbb{R} \\setminus \\{0\\}$.</p>
                    <p>Határértékek: $\\lim_{x \\to 0} \\left(x^3 + \\frac{48}{x^2}\\right) = +\\infty$, $\\quad \\lim_{x \\to \\infty} f(x) = +\\infty$, $\\quad \\lim_{x \\to -\\infty} f(x) = -\\infty$. Nem páros, nem páratlan, nem periodikus.</p>
                    <p>Nullahely: $f(x) = \\frac{x^5 + 48}{x^2} = 0 \\implies x = \\sqrt[5]{-48}$.</p>
                    $$f'(x) = 3x^2 - \\frac{96}{x^3} = \\frac{3(x^5 - 32)}{x^3} = 0 \\implies x = 2 \\quad (f(2) = 20)$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, 0)$</th>
                                    <th>$0$</th>
                                    <th>$(0, 2)$</th>
                                    <th>$2$</th>
                                    <th>$(2, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>szak. h.</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>—</td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min. ($20$)</strong></td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    $$f''(x) = 6x + \\frac{288}{x^4} = \\frac{6(x^5 + 48)}{x^4} = 0 \\implies x = \\sqrt[5]{-48}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, \\sqrt[5]{-48})$</th>
                                    <th>$\\sqrt[5]{-48}$</th>
                                    <th>$(\\sqrt[5]{-48}, 0)$</th>
                                    <th>$0$</th>
                                    <th>$(0, \\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>szak. h.</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. p. ($0$)</strong></td>
                                    <td>$\\cup$</td>
                                    <td>—</td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(b)</strong> Mivel $f$ folytonos az $[1, 3]$ korlátos, zárt intervallumon, létezik minimuma és maximuma (Weierstrass II. tétele). A szóbajöhető pontok a belső lokális szélsőérték ($f(2) = 20$) és a végpontok ($f(1) = 49$, $f(3) = 27 + \\frac{48}{9} = 32\\frac{1}{3}$):</p>
                    $$\\min_{x \\in [1, 3]} \\{f(x)\\} = f(2) = 20, \\qquad \\max_{x \\in [1, 3]} \\{f(x)\\} = f(1) = 49$$
                `
            },
            {
                id: "gyujt-4-37",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.7. fejezet, 37. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x^2 e^{-3x}$</p>
                    <p>Van-e minimuma, illetve maximuma az $f$ függvénynek a $[0, 1]$ intervallumon? (Indokoljon!) Ha igen, határozza meg!</p>
                `,
                solutionHtml: `
                    <p><em>(A gyűjteményben csak a végeredmény szerepel, a részletes indoklást AI egészítette ki.)</em></p>
                    <p>Mivel $f$ elemi függvények szorzataként folytonos a $[0, 1]$ korlátos, zárt intervallumon, Weierstrass II. tétele értelmében felveszi a minimumát és a maximumát is.</p>
                    $$f'(x) = 2x e^{-3x} - 3x^2 e^{-3x} = x e^{-3x}(2 - 3x) = 0 \\iff x = 0 \\text{ vagy } x = \\frac{2}{3}$$
                    <p>A szóba jövő pontok a $[0, 1]$ intervallumon (a belső kritikus pont és a végpontok):</p>
                    <ul>
                        <li>$f(0) = 0$</li>
                        <li>$f\\left(\\frac{2}{3}\\right) = \\frac{4}{9} e^{-2} \\approx 0{,}0601$</li>
                        <li>$f(1) = e^{-3} \\approx 0{,}0498$</li>
                    </ul>
                    <p>Mivel $\\frac{4}{9}e^{-2} > \\frac{1}{e} \\cdot e^{-2} = e^{-3}$ (hiszen $\\frac{4}{9} > \\frac{1}{e}$), ezért:</p>
                    $$\\min_{x \\in [0, 1]} \\{f(x)\\} = f(0) = 0, \\qquad \\max_{x \\in [0, 1]} \\{f(x)\\} = f\\left(\\frac{2}{3}\\right) = \\frac{4}{9}e^{-2}$$
                `
            },

            // ==========================================
            // AI-GENERÁLT GYAKORLÓFELADATOK (10 DB, ZH SZINT)
            // ==========================================
            {
                id: "ai-fv-1",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 1. feladat (Monotonitás és konvexitás külön függvényeken)",
                points: "15 + 20 = 35 pont",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = \\frac{x^2}{x - 2}; \\quad D_f = \\mathbb{R} \\setminus \\{2\\} \\qquad g(x) = (x - 2)e^{-x}; \\quad D_g = \\mathbb{R}$</p>
                    <p><strong>(a)</strong> Vizsgálja meg az $f$ függvényt monotonitás szempontjából! Határozza meg a legbővebb monotonitási intervallumokat, a lokális szélsőértékeket és azok típusát!</p>
                    <p><strong>(b)</strong> Vizsgálja meg a $g$ függvényt konvexitás szempontjából! Határozza meg a legbővebb konvexitási/konkavitási intervallumokat és az inflexiós pontokat!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = \\frac{2x(x - 2) - x^2}{(x - 2)^2} = \\frac{x^2 - 4x}{(x - 2)^2} = \\frac{x(x - 4)}{(x - 2)^2}$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; 0$</th>
                                    <th>$0$</th>
                                    <th>$0 &lt; x &lt; 2$</th>
                                    <th>$2$</th>
                                    <th>$2 &lt; x &lt; 4$</th>
                                    <th>$4$</th>
                                    <th>$4 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'(x)$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>—</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f(x)$</strong></td>
                                    <td>nő ($\\nearrow$)</td>
                                    <td><strong>lok. max ($0$)</strong></td>
                                    <td>csökken ($\\searrow$)</td>
                                    <td>—</td>
                                    <td>csökken ($\\searrow$)</td>
                                    <td><strong>lok. min ($8$)</strong></td>
                                    <td>nő ($\\nearrow$)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Legbővebb monoton növő intervallumok: $(-\\infty, 0]$ és $[4, +\\infty)$; monoton csökkenő: $[0, 2)$ és $(2, 4]$.</p>
                    <p><strong>(b)</strong> $g'(x) = e^{-x} - (x - 2)e^{-x} = (3 - x)e^{-x}$, $\\quad g''(x) = -e^{-x} - (3 - x)e^{-x} = (x - 4)e^{-x} = 0 \\iff x = 4$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; 4$</th>
                                    <th>$4$</th>
                                    <th>$4 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$g''(x)$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$g(x)$</strong></td>
                                    <td>konkáv ($\\cap$)</td>
                                    <td><strong>infl. pont ($2e^{-4}$)</strong></td>
                                    <td>konvex ($\\cup$)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                id: "ai-fv-2",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 2. feladat (Teljes függvényvizsgálat polinomra)",
                points: "7 + 10 + 10 + 8 = 35 pont",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x^4 - 8x^2, \\quad D_f = \\mathbb{R}$</p>
                    <p>Végezzen teljes függvényvizsgálatot a fenti függvényen, azaz</p>
                    <p><strong>(a)</strong> Határozza meg a függvény szimmetriáját, limeszét $\\pm\\infty$-ben és zérushelyeit!</p>
                    <p><strong>(b)</strong> Határozza meg a legbővebb monotonitási intervallumokat és a lokális szélsőértékeket!</p>
                    <p><strong>(c)</strong> Határozza meg a legbővebb konvexitási/konkavitási intervallumokat és az inflexiós pontokat!</p>
                    <p><strong>(d)</strong> Határozza meg $f$ értékkészletét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $f(-x) = f(x)$, tehát $f$ <strong>páros</strong>. $\\lim_{x \\to \\pm\\infty} f(x) = +\\infty$.</p>
                    <p>Zérushelyek: $f(x) = x^2(x^2 - 8) = 0 \\iff x = 0$ vagy $x = \\pm 2\\sqrt{2}$.</p>
                    <p><strong>(b)</strong> $f'(x) = 4x^3 - 16x = 4x(x - 2)(x + 2) = 0 \\iff x \\in \\{-2, 0, 2\\}$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; -2$</th>
                                    <th>$-2$</th>
                                    <th>$-2 &lt; x &lt; 0$</th>
                                    <th>$0$</th>
                                    <th>$0 &lt; x &lt; 2$</th>
                                    <th>$2$</th>
                                    <th>$2 &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min ($-16$)</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max ($0$)</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min ($-16$)</strong></td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(c)</strong> $f''(x) = 12x^2 - 16 = 4(3x^2 - 4) = 0 \\iff x = \\pm\\frac{2}{\\sqrt{3}}$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; -\\frac{2}{\\sqrt{3}}$</th>
                                    <th>$-\\frac{2}{\\sqrt{3}}$</th>
                                    <th>$-\\frac{2}{\\sqrt{3}} &lt; x &lt; \\frac{2}{\\sqrt{3}}$</th>
                                    <th>$\\frac{2}{\\sqrt{3}}$</th>
                                    <th>$\\frac{2}{\\sqrt{3}} &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. $\\left(-\\frac{80}{9}\\right)$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. $\\left(-\\frac{80}{9}\\right)$</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(d)</strong> Mivel $f$ folytonos $\\mathbb{R}$-en, $\\lim_{x \\to \\pm\\infty} f(x) = +\\infty$, és abszolút minimuma $-16$, így $R_f = [-16, +\\infty)$.</p>
                `
            },
            {
                id: "ai-fv-3",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 3. feladat (Teljes függvényvizsgálat racionális törtre)",
                points: "7 + 10 + 10 + 8 = 35 pont",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = \\frac{x^2 - 1}{x^2 + 1}, \\quad D_f = \\mathbb{R}$</p>
                    <p>Végezzen teljes függvényvizsgálatot a fenti függvényen (szimmetria, zérushelyek, határértékek, monotonitás, szélsőértékek, konvexitás, inflexiós pontok, értékkészlet)!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $f(-x) = f(x)$ (páros); zérushelyek: $x = \\pm 1$; $\\lim_{x \\to \\pm\\infty} f(x) = 1$ (vízszintes aszimptota: $y = 1$).</p>
                    <p><strong>(b)</strong> $f'(x) = \\frac{2x(x^2 + 1) - (x^2 - 1)2x}{(x^2 + 1)^2} = \\frac{4x}{(x^2 + 1)^2} = 0 \\iff x = 0$.</p>
                    <p>$(-\\infty, 0]$-n szigorúan monoton csökken, $[0, +\\infty)$-en szigorúan monoton nő. Lokális (és abszolút) minimuma van $x = 0$-ban: $f(0) = -1$.</p>
                    <p><strong>(c)</strong> $f''(x) = \\frac{4(x^2 + 1)^2 - 4x \\cdot 2(x^2 + 1) \\cdot 2x}{(x^2 + 1)^4} = \\frac{4(1 - 3x^2)}{(x^2 + 1)^3} = 0 \\iff x = \\pm\\frac{1}{\\sqrt{3}}$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$x &lt; -\\frac{1}{\\sqrt{3}}$</th>
                                    <th>$-\\frac{1}{\\sqrt{3}}$</th>
                                    <th>$-\\frac{1}{\\sqrt{3}} &lt; x &lt; \\frac{1}{\\sqrt{3}}$</th>
                                    <th>$\\frac{1}{\\sqrt{3}}$</th>
                                    <th>$\\frac{1}{\\sqrt{3}} &lt; x$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. $\\left(-\\frac{1}{2}\\right)$</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. $\\left(-\\frac{1}{2}\\right)$</strong></td>
                                    <td>$\\cap$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p><strong>(d)</strong> Értékkészlet: $R_f = [-1, 1)$.</p>
                `
            },
            {
                id: "ai-fv-4",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 4. feladat (Szigorú monotonitás, lokális és globális szélsőértékek)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg azokat a legbővebb intervallumokat, melyeken az</p>
                    $$f(x) = \\frac{x^3 - 3x^2 + 4}{x^2}$$
                    <p>függvény szigorúan monoton! Hol van lokális szélsőértéke? Van-e globális minimuma illetve maximuma?</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R} \\setminus \\{0\\}$. Átírva: $f(x) = x - 3 + \\frac{4}{x^2}$ [4p.].</p>
                    $$f'(x) = 1 - \\frac{8}{x^3} = \\frac{x^3 - 8}{x^3} = 0 \\iff x = 2$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, 0)$</th>
                                    <th>$0$</th>
                                    <th>$(0, 2)$</th>
                                    <th>$2$</th>
                                    <th>$(2, +\\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>—</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>—</td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min. ($0$)</strong></td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Szigorúan monoton nő: $(-\\infty, 0)$ és $[2, +\\infty)$ intervallumokon; szigorúan monoton csökken: $(0, 2]$ intervallumon [12p.].</p>
                    <p>Lokális minimuma van $x = 2$-ben ($f(2) = 0$) [4p.].</p>
                    <p>Mivel $\\lim_{x \\to \\pm\\infty} f(x) = \\pm\\infty$, ezért <strong>nincs sem globális minimuma, sem globális maximuma</strong> [5p.].</p>
                `
            },
            {
                id: "ai-fv-5",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 5. feladat (Konvexitási intervallumok törtfüggvényre)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a legbővebb intervallumo(ka)t, ahol az</p>
                    $$f(x) = \\frac{x^3}{(x - 1)^3}$$
                    <p>függvény konvex, illetve konkáv! Határozza meg az inflexiós pontjait is!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R} \\setminus \\{1\\}$. Első és második derivált [10p.]:</p>
                    $$f'(x) = 3\\left(\\frac{x}{x - 1}\\right)^2 \\cdot \\frac{-1}{(x - 1)^2} = \\frac{-3x^2}{(x - 1)^4}$$
                    $$f''(x) = \\frac{-6x(x - 1)^4 - (-3x^2) \\cdot 4(x - 1)^3}{(x - 1)^8} = \\frac{6x^2 + 6x}{(x - 1)^5} = \\frac{6x(x + 1)}{(x - 1)^5}$$
                    <p>$f''(x) = 0$ gyökei: $x_1 = -1$, $x_2 = 0$; szakadási hely: $x = 1$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, -1)$</th>
                                    <th>$-1$</th>
                                    <th>$(-1, 0)$</th>
                                    <th>$0$</th>
                                    <th>$(0, 1)$</th>
                                    <th>$1$</th>
                                    <th>$(1, +\\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>—</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. $\\left(\\frac{1}{8}\\right)$</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. ($0$)</strong></td>
                                    <td>$\\cap$</td>
                                    <td>—</td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Konvex a $[-1, 0]$ és a $(1, +\\infty)$ intervallumokon; konkáv a $(-\\infty, -1]$ és a $[0, 1)$ intervallumokon. Inflexiós pontok: $\\left(-1, \\frac{1}{8}\\right)$ és $(0, 0)$ [15p.].</p>
                `
            },
            {
                id: "ai-fv-6",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 6. feladat (Monotonitás és abszolút szélsőértékek zárt intervallumon)",
                points: "22 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a legbővebb intervallumokat, ahol az $f(x) = (x - 2)^3(x + 1)^2$ függvény monoton! Mely pontokban veszi fel a függvény abszolút maximumát, illetve minimumát a $[-2, 3]$ intervallumon?</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$. Deriváltja [6p.]:</p>
                    $$f'(x) = 3(x - 2)^2(x + 1)^2 + 2(x - 2)^3(x + 1) = (x - 2)^2(x + 1)(5x - 1) = 0$$
                    <p>Gyökök: $x = -1$, $x = \\frac{1}{5}$, $x = 2$.</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, -1)$</th>
                                    <th>$-1$</th>
                                    <th>$\\left(-1, \\frac{1}{5}\\right)$</th>
                                    <th>$\\frac{1}{5}$</th>
                                    <th>$\\left(\\frac{1}{5}, 2\\right)$</th>
                                    <th>$2$</th>
                                    <th>$(2, +\\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td><strong>lok. max ($0$)</strong></td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min</strong></td>
                                    <td>$\\nearrow$</td>
                                    <td>nincs sz.é.</td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Monoton nő a $(-\\infty, -1]$ és a $\\left[\\frac{1}{5}, +\\infty\\right)$ intervallumokon; monoton csökken a $\\left[-1, \\frac{1}{5}\\right]$ intervallumon [8p.].</p>
                    <p>A $[-2, 3]$ zárt intervallumon a szóba jövő pontok (végpontok és belső kritikus pontok) [8p.]:</p>
                    <ul>
                        <li>$f(-2) = (-4)^3 \\cdot (-1)^2 = -64$</li>
                        <li>$f(-1) = 0$, $\\quad f(2) = 0$</li>
                        <li>$f\\left(\\frac{1}{5}\\right) = \\left(-\\frac{9}{5}\\right)^3 \\cdot \\left(\\frac{6}{5}\\right)^2 = -\\frac{26244}{3125} \\approx -8{,}40$</li>
                        <li>$f(3) = 1^3 \\cdot 4^2 = 16$</li>
                    </ul>
                    <p>Tehát $\\min_{x \\in [-2, 3]} f(x) = f(-2) = -64$ és $\\max_{x \\in [-2, 3]} f(x) = f(3) = 16$.</p>
                `
            },
            {
                id: "ai-fv-7",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 7. feladat (Logaritmikus függvény vizsgálata)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <p>Vizsgálja meg az $f(x) = x - 2\\ln(x + 1)$ függvényt a lehető legbővebb értelmezési tartományán (határértékek a tartomány szélein, monotonitás, lokális és globális szélsőértékek, konvexitás, értékkészlet)!</p>
                `,
                solutionHtml: `
                    <p>Értelmezési tartomány: $x + 1 > 0 \\iff D_f = (-1, +\\infty)$ [2p.].</p>
                    <p>Határértékek: $\\lim_{x \\to -1^+} f(x) = +\\infty$, $\\quad \\lim_{x \\to +\\infty} x\\left(1 - \\frac{2\\ln(x + 1)}{x}\\right) = +\\infty$ [4p.].</p>
                    <p><strong>Monotonitás:</strong> $f'(x) = 1 - \\frac{2}{x + 1} = \\frac{x - 1}{x + 1} = 0 \\iff x = 1$ [8p.].</p>
                    <p>$(-1, 1]$-en szigorúan monoton csökken, $[1, +\\infty)$-en szigorúan monoton nő. Lokális és egyben globális minimuma van $x = 1$-ben: $f(1) = 1 - 2\\ln 2$.</p>
                    <p><strong>Konvexitás:</strong> $f''(x) = \\frac{2}{(x + 1)^2} > 0$ minden $x \\in (-1, +\\infty)$-re, tehát a teljes értelmezési tartományán szigorúan konvex, nincs inflexiós pontja [6p.].</p>
                    <p><strong>Értékkészlet:</strong> $R_f = [1 - 2\\ln 2, +\\infty)$ [4p.].</p>
                `
            },
            {
                id: "ai-fv-8",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 8. feladat (Lineáris aszimptoták ±∞-ben)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg az</p>
                    $$f(x) = \\sqrt{4x^2 - 4x + 5}$$
                    <p>függvény lineáris aszimptotáit $+\\infty$-ben és $-\\infty$-ben!</p>
                `,
                solutionHtml: `
                    <p>Mivel $4x^2 - 4x + 5 = (2x - 1)^2 + 4 > 0$, így $D_f = \\mathbb{R}$ [2p.].</p>
                    <p><strong>1. Aszimptota $+\\infty$-ben ($y = m_+ x + b_+$):</strong> [9p.]</p>
                    $$m_+ = \\lim_{x \\to +\\infty} \\frac{\\sqrt{4x^2 - 4x + 5}}{x} = \\lim_{x \\to +\\infty} \\sqrt{4 - \\frac{4}{x} + \\frac{5}{x^2}} = 2$$
                    $$b_+ = \\lim_{x \\to +\\infty} \\left(\\sqrt{4x^2 - 4x + 5} - 2x\\right) = \\lim_{x \\to +\\infty} \\frac{-4x + 5}{\\sqrt{4x^2 - 4x + 5} + 2x} = \\lim_{x \\to +\\infty} \\frac{-4 + \\frac{5}{x}}{\\sqrt{4 - \\frac{4}{x} + \\frac{5}{x^2}} + 2} = \\frac{-4}{4} = -1$$
                    <p>Aszimptota $+\\infty$-ben: $\\mathbf{y = 2x - 1}$.</p>
                    <p><strong>2. Aszimptota $-\\infty$-ben ($y = m_- x + b_-$):</strong> (ügyelve arra, hogy $x < 0$ esetén $\\sqrt{x^2} = |x| = -x$) [9p.]</p>
                    $$m_- = \\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 - 4x + 5}}{x} = \\lim_{x \\to -\\infty} \\frac{-x\\sqrt{4 - \\frac{4}{x} + \\frac{5}{x^2}}}{x} = -2$$
                    $$b_- = \\lim_{x \\to -\\infty} \\left(\\sqrt{4x^2 - 4x + 5} + 2x\\right) = \\lim_{x \\to -\\infty} \\frac{-4x + 5}{\\sqrt{4x^2 - 4x + 5} - 2x} = \\lim_{x \\to -\\infty} \\frac{-4 + \\frac{5}{x}}{-\\sqrt{4 - \\frac{4}{x} + \\frac{5}{x^2}} - 2} = \\frac{-4}{-4} = 1$$
                    <p>Aszimptota $-\\infty$-ben: $\\mathbf{y = -2x + 1}$.</p>
                `
            },
            {
                id: "ai-fv-9",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 9. feladat (Exponenciális haranggörbe konvexitása)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a legbővebb intervallumokat, ahol az $f(x) = e^{-x^2 + 4x - 3}$ függvény konvex, illetve konkáv! Hol vannak a függvény inflexiós pontjai?</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$. Első és második derivált [8p.]:</p>
                    $$f'(x) = (-2x + 4)e^{-x^2 + 4x - 3}$$
                    $$f''(x) = -2e^{-x^2 + 4x - 3} + (-2x + 4)^2 e^{-x^2 + 4x - 3} = \\left((2x - 4)^2 - 2\\right)e^{-x^2 + 4x - 3}$$
                    <p>$f''(x) = 0 \\iff (2x - 4)^2 = 2 \\iff 2x - 4 = \\pm\\sqrt{2} \\iff x_1 = 2 - \\frac{\\sqrt{2}}{2}, \\; x_2 = 2 + \\frac{\\sqrt{2}}{2}$ [4p.].</p>
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$\\left(-\\infty, 2 - \\frac{\\sqrt{2}}{2}\\right)$</th>
                                    <th>$2 - \\frac{\\sqrt{2}}{2}$</th>
                                    <th>$\\left(2 - \\frac{\\sqrt{2}}{2}, 2 + \\frac{\\sqrt{2}}{2}\\right)$</th>
                                    <th>$2 + \\frac{\\sqrt{2}}{2}$</th>
                                    <th>$\\left(2 + \\frac{\\sqrt{2}}{2}, +\\infty\\right)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f''$</strong></td>
                                    <td>$+$</td>
                                    <td>$0$</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\cup$</td>
                                    <td><strong>infl. ($\\sqrt{e}$)</strong></td>
                                    <td>$\\cap$</td>
                                    <td><strong>infl. ($\\sqrt{e}$)</strong></td>
                                    <td>$\\cup$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Konvex a $\\left(-\\infty, 2 - \\frac{\\sqrt{2}}{2}\\right]$ és a $\\left[2 + \\frac{\\sqrt{2}}{2}, +\\infty\\right)$ intervallumokon; konkáv a $\\left[2 - \\frac{\\sqrt{2}}{2}, 2 + \\frac{\\sqrt{2}}{2}\\right]$ intervallumon [6p.].</p>
                `
            },
            {
                id: "ai-fv-10",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 10. feladat (Exponenciális törtfüggvény vizsgálata)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <p>Vizsgálja meg az</p>
                    $$f(x) = \\frac{e^x}{x - 1}$$
                    <p>függvényt (értelmezési tartomány, határértékek, monotonitási intervallumok, lokális és globális szélsőértékek, konvexitás)!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R} \\setminus \\{1\\}$. Határértékek: $\\lim_{x \\to -\\infty} f(x) = 0$, $\\quad \\lim_{x \\to +\\infty} f(x) = +\\infty$, $\\quad \\lim_{x \\to 1^\\pm} f(x) = \\pm\\infty$ [4p.].</p>
                    <p><strong>Monotonitás:</strong> [10p.]</p>
                    $$f'(x) = \\frac{e^x(x - 1) - e^x}{(x - 1)^2} = \\frac{e^x(x - 2)}{(x - 1)^2} = 0 \\iff x = 2$$
                    <div class="table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>$x$</th>
                                    <th>$(-\\infty, 1)$</th>
                                    <th>$1$</th>
                                    <th>$(1, 2)$</th>
                                    <th>$2$</th>
                                    <th>$(2, +\\infty)$</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>$f'$</strong></td>
                                    <td>$-$</td>
                                    <td>—</td>
                                    <td>$-$</td>
                                    <td>$0$</td>
                                    <td>$+$</td>
                                </tr>
                                <tr>
                                    <td><strong>$f$</strong></td>
                                    <td>$\\searrow$</td>
                                    <td>—</td>
                                    <td>$\\searrow$</td>
                                    <td><strong>lok. min. ($e^2$)</strong></td>
                                    <td>$\\nearrow$</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p>Szigorúan monoton csökken: $(-\\infty, 1)$ és $(1, 2]$; szigorúan monoton nő: $[2, +\\infty)$. Lokális minimum: $f(2) = e^2$. Globális szélsőértéke nincs.</p>
                    <p><strong>Konvexitás:</strong> [10p.]</p>
                    $$f''(x) = \\frac{e^x(x - 1)(x - 1)^2 - e^x(x - 2) \\cdot 2(x - 1)}{(x - 1)^4} = \\frac{e^x(x^2 - 4x + 5)}{(x - 1)^3}$$
                    <p>Mivel $x^2 - 4x + 5 = (x - 2)^2 + 1 > 0$ és $e^x > 0$, a második derivált előjele megegyezik $(x - 1)$ előjelével: $(-\\infty, 1)$-en konkáv ($f'' < 0$), $(1, +\\infty)$-en konvex ($f'' > 0$), inflexiós pontja nincs.</p>
                `
            }
        // Ide jönnek a függvényvizsgálat feladatai
    ],

    implicit_derivalas: [
        {
                id: "2022-zh2-a-imsc",
                year: "2022",
                type: "Zárthelyi",
                title: "2. zárthelyi, α- és β-variáns, IMSC feladat (2022. nov. 22.)",
                points: "8 pont",
                imsc: true,
                statementHtml: `
                    <p>Van-e az $f(x) = x^5 - 10x^3 + 48x + 2$ és a $g(x) = x^6 - 10x^3 + 48$ függvények között olyan, ami invertálható, és inverze deriválható az $a = 2$ helyen? Ha igen, válasszon egy ilyet, és adja meg az inverzének a 2-beli deriváltját!</p>
                `,
                solutionHtml: `
                    <p>$f'(x) = 5x^4 - 30x^2 + 48 = 5(x^2 - 3)^2 + 3 > 0$, így $f$ szigorúan monoton növő, ezért invertálható.</p>
                    <p>$f^{-1}(2) = x \\iff f(x) = 2 \\iff x = 0$.</p>
                    <p>Mivel $f'(0) = 48 \\ne 0$ <em>(megjegyzés: a megoldókulcsban elírásként $3$ szerepel $48$ helyett)</em>, ezért $f^{-1}$ deriválható $f(0) = 2$-ben, és:</p>
                    $$(f^{-1})'(2) = (f^{-1})'(f(0)) = \\frac{1}{f'(0)} = \\frac{1}{48} \\quad \\left(\\text{a megoldókulcsban } \\frac{1}{3}\\right)$$
                `
            },
            {
                id: "2021-zh2-a-3",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 3. feladat (2021. nov. 18.)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg az értelmezési tartományát, illetve értékkészletét az</p>
                    $$f(x) = 2\\operatorname{arctg}(3x + 5) + \\pi$$
                    <p>függvénynek! Határozza meg a függvény deriváltját! Invertálható a függvény a teljes értelmezési tartományán? (Indokoljon!) Ha igen, írja fel inverzét, és az inverz értelmezési tartományát, illetve értékkészletét.</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$ [2p.], $R_f = (0, 2\\pi)$ [3p.] (mivel $\\operatorname{arctg}(\\dots) \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$).</p>
                    <p>Deriváltja: $f'(x) = \\frac{6}{1 + (3x + 5)^2}$ [3p.]. Mivel ez mindig pozitív, a függvény az egész értelmezési tartományán szigorúan monoton nő, így kölcsönösen egyértelmű, tehát <strong>invertálható</strong> [2p.].</p>
                    <p>Inverze: $f^{-1}(x) = \\frac{1}{3}\\left(\\operatorname{tg}\\left(\\frac{x - \\pi}{2}\\right) - 5\\right)$ [4p.], $D_{f^{-1}} = (0, 2\\pi)$ [2p.], $R_{f^{-1}} = \\mathbb{R}$ [2p.].</p>
                `
            },
            {
                id: "2021-zh2-b-3",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 3. feladat (2021. nov. 18.)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg az értelmezési tartományát, illetve értékkészletét az</p>
                    $$f(x) = 4\\operatorname{arctg}(5x + 2) - 2\\pi$$
                    <p>függvénynek! Határozza meg a függvény deriváltját! Invertálható a függvény a teljes értelmezési tartományán? (Indokoljon!) Ha igen, írja fel inverzét, és az inverz értelmezési tartományát, illetve értékkészletét.</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$ [2p.], $R_f = (-4\\pi, 0)$ [3p.].</p>
                    <p>Deriváltja: $f'(x) = \\frac{20}{1 + (5x + 2)^2}$ [3p.]. Mivel ez mindig pozitív, a függvény az egész értelmezési tartományán kölcsönösen egyértelmű, így <strong>invertálható</strong> [2p.].</p>
                    <p>Inverze: $f^{-1}(x) = \\frac{1}{5}\\left(\\operatorname{tg}\\left(\\frac{x + 2\\pi}{4}\\right) - 2\\right)$ [4p.], $D_{f^{-1}} = (-4\\pi, 0)$ [2p.], $R_{f^{-1}} = \\mathbb{R}$ [2p.].</p>
                `
            },

            // ==========================================
            // FELADATGYŰJTEMÉNY (4.4. FEJEZET)
            // ==========================================
            {
                id: "gyujt-4-21",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 21. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = 3\\pi - 2\\arcsin(3 - 2x)$</p>
                    <p><strong>(a)</strong> $D_f = ? \\quad R_f = ? \\quad f'(x) = ?$</p>
                    <p><strong>(b)</strong> Írja fel az $x_0 = \\frac{7}{4}$ pontbeli érintőegyenes egyenletét!</p>
                    <p><strong>(c)</strong> Indokolja meg, hogy $f$-nek létezik az $f^{-1}$ inverze! $f^{-1}(x) = ? \\quad D_{f^{-1}} = ? \\quad R_{f^{-1}} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $-1 \\le 3 - 2x \\le 1 \\implies D_f = [1, 2]$.</p>
                    <p>$3 - 2x \\in [-1, 1] \\implies \\arcsin(3 - 2x) \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\implies 2\\arcsin(3 - 2x) \\in [-\\pi, \\pi] \\implies R_f = [2\\pi, 4\\pi]$.</p>
                    $$f'(x) = -2 \\cdot \\frac{1}{\\sqrt{1 - (3 - 2x)^2}} \\cdot (-2) = \\frac{4}{\\sqrt{1 - (3 - 2x)^2}}, \\qquad x \\in (1, 2)$$
                    <p><strong>(b)</strong></p>
                    $$y_e = f\\left(\\frac{7}{4}\\right) + f'\\left(\\frac{7}{4}\\right)\\left(x - \\frac{7}{4}\\right) = \\frac{10}{3}\\pi + \\frac{8}{\\sqrt{3}}\\left(x - \\frac{7}{4}\\right)$$
                    <p><strong>(c)</strong> $f'(x) > 0$, ha $x \\in (1, 2)$, és $f$ folytonos $[1, 2]$-ben, ezért $f$ szigorúan monoton nő $D_f$-en, így a teljes értelmezési tartományban invertálható.</p>
                    <p>Az $y = 3\\pi - 2\\arcsin(3 - 2x)$ egyenletből:</p>
                    $$f^{-1}(x) = \\frac{1}{2}\\left(3 - \\sin\\frac{3\\pi - x}{2}\\right), \\qquad D_{f^{-1}} = R_f = [2\\pi, 4\\pi], \\qquad R_{f^{-1}} = D_f = [1, 2]$$
                `
            },
            {
                id: "gyujt-4-22",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 22. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = \\arccos\\frac{4}{x^2} - \\frac{\\pi}{2}$</p>
                    <p><strong>(a)</strong> $D_f = ? \\quad R_f = ?$</p>
                    <p><strong>(b)</strong> Adja meg a $-5$ pontot tartalmazó azon legbővebb intervallumot, melyen $f$ invertálható! $f^{-1}(x) = ? \\quad D_{f^{-1}} = ? \\quad R_{f^{-1}} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $f$ páros függvény. Értelmezési tartomány: $\\left|\\frac{4}{x^2}\\right| \\le 1 \\implies |x| \\ge 2$, azaz $D_f = (-\\infty, -2] \\cup [2, +\\infty)$.</p>
                    <p>Mivel $0 < \\frac{4}{x^2} \\le 1$, ezért $\\arccos\\frac{4}{x^2} \\in \\left[0, \\frac{\\pi}{2}\\right)$, így $R_f = \\left[-\\frac{\\pi}{2}, 0\\right)$.</p>
                    <p><strong>(b)</strong></p>
                    $$f'(x) = \\frac{-1}{\\sqrt{1 - \\left(\\frac{4}{x^2}\\right)^2}} \\cdot \\left(-\\frac{8}{x^3}\\right) = \\frac{1}{\\sqrt{1 - \\left(\\frac{4}{x^2}\\right)^2}} \\cdot \\frac{8}{x^3}, \\qquad \\text{ha } |x| > 2$$
                    <p>$f'(x) < 0$, ha $x \\in (-\\infty, -2)$ és $f$ folytonos $I = (-\\infty, -2]$-n, így $f$ szigorúan monoton csökken $I$-n, tehát invertálható $I$-n ($-5 \\in I$).</p>
                    <p>Az $y = \\arccos\\frac{4}{x^2} - \\frac{\\pi}{2}$ egyenletből ($x \\le -2$):</p>
                    $$f^{-1}(x) = \\frac{-2}{\\sqrt{\\cos\\left(x + \\frac{\\pi}{2}\\right)}} = \\frac{-2}{\\sqrt{-\\sin x}}, \\qquad D_{f^{-1}} = R_f = \\left[-\\frac{\\pi}{2}, 0\\right), \\qquad R_{f^{-1}} = D_f = (-\\infty, -2]$$
                `
            },
            {
                id: "gyujt-4-25",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.4. fejezet, 25. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = 2\\operatorname{arctg}\\frac{1}{x^2} - \\pi$.</p>
                    <p><strong>(a)</strong> Hol és milyen szakadása van a függvénynek?</p>
                    <p><strong>(b)</strong> Írja fel $f'(x)$ értékét, ahol az létezik!</p>
                    <p><strong>(c)</strong> Adjon meg egy intervallumot, melyen létezik $f^{-1}$! $f^{-1}(x) = ? \\quad D_{f^{-1}} = ? \\quad R_{f^{-1}} = ?$</p>
                `,
                solutionHtml: `
                    <p><em>(AI által megoldott – a feladatgyűjteményben a megoldás helye üresen maradt.)</em></p>
                    <p><strong>(a)</strong> $D_f = \\mathbb{R} \\setminus \\{0\\}$, ezen a halmazon folytonos. Az $x = 0$ helyen:</p>
                    $$\\lim_{x \\to 0^\\pm} \\left(2\\operatorname{arctg}\\frac{1}{x^2} - \\pi\\right) = 2 \\cdot \\frac{\\pi}{2} - \\pi = 0$$
                    <p>Mivel mindkét oldali határérték véges és megegyezik ($0$), a függvénynek $x = 0$-ban <strong>elsőfajú, megszüntethető szakadása</strong> van.</p>
                    <p><strong>(b)</strong> Ha $x \\ne 0$:</p>
                    $$f'(x) = 2 \\cdot \\frac{1}{1 + \\left(\\frac{1}{x^2}\\right)^2} \\cdot \\left(-\\frac{2}{x^3}\\right) = -\\frac{4x}{x^4 + 1}$$
                    <p><strong>(c)</strong> Mivel $f'(x) < 0$, ha $x \\in (0, +\\infty)$, a függvény szigorúan monoton csökken a $I = (0, +\\infty)$ intervallumon, így ott invertálható.</p>
                    <p>Az $y = 2\\operatorname{arctg}\\frac{1}{x^2} - \\pi$ egyenletből ($x > 0$):</p>
                    $$\\frac{1}{x^2} = \\operatorname{tg}\\frac{y + \\pi}{2} \\implies f^{-1}(x) = \\frac{1}{\\sqrt{\\operatorname{tg}\\frac{x + \\pi}{2}}} = \\sqrt{-\\operatorname{ctg}\\frac{x}{2}}$$
                    <p>Értelmezési tartománya és értékkészlete az $(0, +\\infty)$ intervallumra szűkítve: $D_{f^{-1}} = (-\\pi, 0)$, $R_{f^{-1}} = (0, +\\infty)$.</p>
                `
            },

            // ==========================================
            // AI-GENERÁLT GYAKORLÓFELADATOK (10 DB, ZH SZINT)
            // ==========================================
            {
                id: "ai-inv-1",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 1. feladat (Arkusz tangens transzformáltja és inverze)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg az értelmezési tartományát, illetve értékkészletét az</p>
                    $$f(x) = 3\\operatorname{arctg}(2x - 4) + \\frac{3\\pi}{2}$$
                    <p>függvénynek! Határozza meg a függvény deriváltját! Invertálható-e a függvény a teljes értelmezési tartományán? (Indokoljon!) Ha igen, írja fel inverzét, és az inverz értelmezési tartományát, illetve értékkészletét!</p>
                `,
                solutionHtml: `
                    <p>$D_f = \\mathbb{R}$ [2p.]. Mivel $\\operatorname{arctg}(2x - 4) \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, így $3\\operatorname{arctg}(2x - 4) \\in \\left(-\\frac{3\\pi}{2}, \\frac{3\\pi}{2}\\right)$, tehát $R_f = (0, 3\\pi)$ [3p.].</p>
                    <p>Deriváltja: $f'(x) = \\frac{6}{1 + (2x - 4)^2}$ [3p.]. Mivel $f'(x) > 0$ minden $x \\in \\mathbb{R}$-re, az $f$ függvény a teljes értelmezési tartományán szigorúan monoton nő, így kölcsönösen egyértelmű, tehát <strong>invertálható</strong> [2p.].</p>
                    <p>Az $y = 3\\operatorname{arctg}(2x - 4) + \\frac{3\\pi}{2}$ egyenletből kifejezve $x$-et:</p>
                    $$\\operatorname{arctg}(2x - 4) = \\frac{y}{3} - \\frac{\\pi}{2} \\implies 2x - 4 = \\operatorname{tg}\\left(\\frac{y}{3} - \\frac{\\pi}{2}\\right) = -\\operatorname{ctg}\\frac{y}{3}$$
                    <p>Így $f^{-1}(x) = \\frac{1}{2}\\left(4 + \\operatorname{tg}\\left(\\frac{x}{3} - \\frac{\\pi}{2}\\right)\\right) = 2 - \\frac{1}{2}\\operatorname{ctg}\\frac{x}{3}$ [4p.], $D_{f^{-1}} = (0, 3\\pi)$ [2p.], $R_{f^{-1}} = \\mathbb{R}$ [2p.].</p>
                `
            },
            {
                id: "ai-inv-2",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 2. feladat (Inverz deriváltja konkrét pontban)",
                points: "15 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = x^3 + 2x - 5$ ($x \\in \\mathbb{R}$).</p>
                    <p><strong>(a)</strong> Igazolja, hogy $f$ invertálható a teljes $\\mathbb{R}$-en, és inverze mindenütt differenciálható!</p>
                    <p><strong>(b)</strong> Határozza meg $(f^{-1})'(-2)$ és $(f^{-1})'(7)$ értékét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $f'(x) = 3x^2 + 2 \\ge 2 > 0$ minden $x \\in \\mathbb{R}$-re. Mivel $f$ differenciálható és deriváltja szigorúan pozitív, $f$ szigorúan monoton növő $\\mathbb{R}$-en, ezért invertálható. Továbbá mivel $f'(x) \\ne 0$ sehol, az inverz függvény deriválási tétele szerint $f^{-1}$ mindenütt differenciálható [5p.].</p>
                    <p><strong>(b)</strong> Keressük meg az ősképeket:</p>
                    <ul>
                        <li>$f(x) = -2 \\iff x^3 + 2x - 5 = -2 \\iff x^3 + 2x - 3 = 0 \\iff x_1 = 1$ (mivel $1 + 2 - 3 = 0$, és az invertálhatóság miatt egyértelmű).</li>
                    </ul>
                    $$(f^{-1})'(-2) = \\frac{1}{f'(1)} = \\frac{1}{3 \\cdot 1^2 + 2} = \\frac{1}{5} \\quad [5\\text{p.}]$$
                    <ul>
                        <li>$f(x) = 7 \\iff x^3 + 2x - 5 = 7 \\iff x^3 + 2x - 12 = 0 \\iff x_2 = 2$ (mivel $8 + 4 - 12 = 0$).</li>
                    </ul>
                    $$(f^{-1})'(7) = \\frac{1}{f'(2)} = \\frac{1}{3 \\cdot 2^2 + 2} = \\frac{1}{14} \\quad [5\\text{p.}]$$
                `
            },
            {
                id: "ai-inv-3",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 3. feladat (Arkusz szinusz vizsgálata és érintőegyenlete)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = \\pi + 3\\arcsin(2x - 1)$.</p>
                    <p><strong>(a)</strong> Határozza meg $D_f$-et, $R_f$-et és $f'(x)$-et (ahol létezik)!</p>
                    <p><strong>(b)</strong> Írja fel az $x_0 = \\frac{3}{4}$ pontbeli érintőegyenes egyenletét!</p>
                    <p><strong>(c)</strong> Indokolja, hogy $f$ invertálható $D_f$-en, és adja meg $f^{-1}(x)$-et, valamint $D_{f^{-1}}$-et és $R_{f^{-1}}$-et!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $-1 \\le 2x - 1 \\le 1 \\iff 0 \\le 2x \\le 2 \\implies D_f = [0, 1]$ [3p.].</p>
                    <p>Mivel $\\arcsin(2x - 1) \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, ezért $R_f = \\left[-\\frac{\\pi}{2}, \\frac{5\\pi}{2}\\right]$ [3p.].</p>
                    $$f'(x) = 3 \\cdot \\frac{1}{\\sqrt{1 - (2x - 1)^2}} \\cdot 2 = \\frac{6}{\\sqrt{1 - (2x - 1)^2}} = \\frac{3}{\\sqrt{x(1 - x)}}, \\qquad x \\in (0, 1) \\quad [3\\text{p.}]$$
                    <p><strong>(b)</strong> $f\\left(\\frac{3}{4}\\right) = \\pi + 3\\arcsin\\left(\\frac{1}{2}\\right) = \\pi + 3 \\cdot \\frac{\\pi}{6} = \\frac{3\\pi}{2}$, és $f'\\left(\\frac{3}{4}\\right) = \\frac{6}{\\sqrt{1 - 1/4}} = \\frac{12}{\\sqrt{3}} = 4\\sqrt{3}$.</p>
                    <p>Az érintőegyenes egyenlete: $y = \\frac{3\\pi}{2} + 4\\sqrt{3}\\left(x - \\frac{3}{4}\\right)$ [5p.].</p>
                    <p><strong>(c)</strong> $f$ folytonos $[0, 1]$-en és $f'(x) > 0$ a $(0, 1)$ intervallumon, így szigorúan monoton nő $D_f$-en, tehát invertálható [2p.].</p>
                    <p>Az $y = \\pi + 3\\arcsin(2x - 1)$ egyenletből:</p>
                    $$f^{-1}(x) = \\frac{1}{2}\\left(1 + \\sin\\frac{x - \\pi}{3}\\right), \\qquad D_{f^{-1}} = \\left[-\\frac{\\pi}{2}, \\frac{5\\pi}{2}\\right], \\qquad R_{f^{-1}} = [0, 1] \\quad [4\\text{p.}]$$
                `
            },
            {
                id: "ai-inv-4",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 4. feladat (Arkusz koszinusz szűkítése intervallumra)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = \\arccos\\left(\\frac{9}{x^2}\\right) + \\frac{\\pi}{4}$.</p>
                    <p><strong>(a)</strong> Határozza meg $D_f$-et és $R_f$-et!</p>
                    <p><strong>(b)</strong> Adja meg a $+6$ pontot tartalmazó azon legbővebb intervallumot, amelyen $f$ invertálható! Határozza meg ezen a szűkítésen $f^{-1}(x)$-et, $D_{f^{-1}}$-et és $R_{f^{-1}}$-et!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\left|\\frac{9}{x^2}\\right| \\le 1 \\iff x^2 \\ge 9 \\iff |x| \\ge 3 \\implies D_f = (-\\infty, -3] \\cup [3, +\\infty)$ [3p.].</p>
                    <p>Mivel $0 < \\frac{9}{x^2} \\le 1$, ezért $\\arccos\\left(\\frac{9}{x^2}\\right) \\in \\left[0, \\frac{\\pi}{2}\\right)$, így $R_f = \\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right)$ [4p.].</p>
                    <p><strong>(b)</strong> Deriváltja $|x| > 3$ esetén:</p>
                    $$f'(x) = \\frac{-1}{\\sqrt{1 - \\frac{81}{x^4}}} \\cdot \\left(-\\frac{18}{x^3}\\right) = \\frac{18}{x^3\\sqrt{1 - \\frac{81}{x^4}}}$$
                    <p>Ha $x \\in (3, +\\infty)$, akkor $f'(x) > 0$, és $f$ folytonos a $[3, +\\infty)$ intervallumon, így a $+6$-ot tartalmazó legbővebb invertálhatósági intervallum $I = [3, +\\infty)$ [5p.].</p>
                    <p>Az $y = \\arccos\\left(\\frac{9}{x^2}\\right) + \\frac{\\pi}{4}$ egyenletből ($x \\ge 3$):</p>
                    $$\\frac{9}{x^2} = \\cos\\left(y - \\frac{\\pi}{4}\\right) \\implies f^{-1}(x) = \\frac{3}{\\sqrt{\\cos\\left(x - \\frac{\\pi}{4}\\right)}}, \\qquad D_{f^{-1}} = \\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right), \\qquad R_{f^{-1}} = [3, +\\infty) \\quad [8\\text{p.}]$$
                `
            },
            {
                id: "ai-inv-5",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 5. feladat (Exponenciális-lineáris függvény inverzének deriváltja)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Tekintsük az $f(x) = e^{2x} + 3x - 1$ ($x \\in \\mathbb{R}$) függvényt.</p>
                    <p><strong>(a)</strong> Igazolja, hogy $f$ szigorúan monoton és invertálható $\\mathbb{R}$-en!</p>
                    <p><strong>(b)</strong> Számítsa ki az $(f^{-1})'(0)$ értéket, és írja fel az $y = f^{-1}(x)$ görbe $x_0 = 0$ abszcisszájú pontjához húzott érintőegyenes egyenletét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $f'(x) = 2e^{2x} + 3$. Mivel $e^{2x} > 0$ minden $x \\in \\mathbb{R}$-re, így $f'(x) > 3 > 0$, tehát $f$ szigorúan monoton növő és invertálható $\\mathbb{R}$-en [5p.].</p>
                    <p><strong>(b)</strong> Keressük meg $f^{-1}(0)$ értékét: $f(x) = 0 \\iff e^{2x} + 3x - 1 = 0$. Próbálgatással $x = 0$ megoldás, mert $e^0 + 0 - 1 = 0$ (az invertálhatóság miatt ez az egyetlen megoldás), tehát $f^{-1}(0) = 0$ [4p.].</p>
                    <p>Az inverz deriváltja a $0$ helyen:</p>
                    $$(f^{-1})'(0) = \\frac{1}{f'(0)} = \\frac{1}{2e^0 + 3} = \\frac{1}{5} \\quad [4\\text{p.}]$$
                    <p>Az érintőegyenes egyenlete az $(0, f^{-1}(0)) = (0, 0)$ pontban:</p>
                    $$y = f^{-1}(0) + (f^{-1})'(0)(x - 0) \\implies y = \\frac{1}{5}x \\quad [3\\text{p.}]$$
                `
            },
            {
                id: "ai-inv-6",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 6. feladat (Trigonometrikus függvény szűkítése és inverze)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = x + 2\\sin x$ ($x \\in \\mathbb{R}$).</p>
                    <p><strong>(a)</strong> Határozza meg a $0$ pontot tartalmazó azon legbővebb intervallumot, amelyen $f$ invertálható!</p>
                    <p><strong>(b)</strong> Ezen az intervallumon értelmezett $f^{-1}$ inverz függvényre számítsa ki $(f^{-1})'\\left(\\frac{\\pi}{3} + \\sqrt{3}\\right)$ értékét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $f'(x) = 1 + 2\\cos x$. A $0$ pontban $f'(0) = 3 > 0$, ezért keressük a $0$-t tartalmazó legbővebb intervallumot, amelyen $f'(x) \\ge 0$:</p>
                    $$1 + 2\\cos x \\ge 0 \\iff \\cos x \\ge -\\frac{1}{2} \\iff x \\in \\left[-\\frac{2\\pi}{3}, \\frac{2\\pi}{3}\\right]$$
                    <p>Mivel $f$ folytonos ezen a zárt intervallumon, és belsejében $f'(x) > 0$, így $f$ szigorúan monoton nő a $I = \\left[-\\frac{2\\pi}{3}, \\frac{2\\pi}{3}\\right]$ intervallumon, tehát ez a keresett legbővebb intervallum [10p.].</p>
                    <p><strong>(b)</strong> Keressük $x \\in I$-t úgy, hogy $f(x) = x + 2\\sin x = \\frac{\\pi}{3} + \\sqrt{3}$. Látható, hogy $x = \\frac{\\pi}{3} \\in I$ megoldás, mert $\\frac{\\pi}{3} + 2\\sin\\frac{\\pi}{3} = \\frac{\\pi}{3} + \\sqrt{3}$.</p>
                    $$(f^{-1})'\\left(\\frac{\\pi}{3} + \\sqrt{3}\\right) = \\frac{1}{f'\\left(\\frac{\\pi}{3}\\right)} = \\frac{1}{1 + 2\\cos\\frac{\\pi}{3}} = \\frac{1}{1 + 2 \\cdot \\frac{1}{2}} = \\frac{1}{2} \\quad [8\\text{p.}]$$
                `
            },
            {
                id: "ai-inv-7",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 7. feladat (IMSC: Polinomok invertálhatósága és inverz deriváltja)",
                points: "8 pont",
                imsc: true,
                statementHtml: `
                    <p>Van-e az $f(x) = x^4 - 6x^2 + 12x - 3$ és a $g(x) = x^3 - 6x^2 + 15x - 6$ függvények között olyan, amely invertálható a teljes $\\mathbb{R}$-en, és inverze deriválható az $a = 4$ helyen? Ha igen, válasszon egy ilyet, és adja meg az inverzének a $4$-beli deriváltját!</p>
                `,
                solutionHtml: `
                    <p>Vizsgáljuk meg mindkét függvény deriváltját:</p>
                    <ul>
                        <li>$f$ negyedfokú polinom, így $\\lim_{x \\to \\pm\\infty} f(x) = +\\infty$, tehát nem lehet kölcsönösen egyértelmű (nem invertálható) $\\mathbb{R}$-en.</li>
                        <li>$g'(x) = 3x^2 - 12x + 15 = 3(x - 2)^2 + 3 \\ge 3 > 0$ minden $x \\in \\mathbb{R}$-re. Így $g$ szigorúan monoton növő $\\mathbb{R}$-en, tehát <strong>invertálható</strong>, és $g'$ sehol sem $0$.</li>
                    </ul>
                    <p>Keressük meg $g^{-1}(4)$ értékét: $g(x) = 4 \\iff x^3 - 6x^2 + 15x - 10 = 0$. Próbálva $x = 1$-et: $1 - 6 + 15 - 10 = 0$, tehát $g(1) = 4$.</p>
                    $$(g^{-1})'(4) = \\frac{1}{g'(1)} = \\frac{1}{3 \\cdot 1^2 - 12 \\cdot 1 + 15} = \\frac{1}{6}$$
                `
            },
            {
                id: "ai-inv-8",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 8. feladat (Logaritmikus-polinomiális függvény inverze)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Tekintsük az $f(x) = 2x + \\ln(x - 1)$ függvényt a lehető legbővebb értelmezési tartományán.</p>
                    <p><strong>(a)</strong> Adja meg $D_f$-et és $R_f$-et, és igazolja, hogy $f$ invertálható!</p>
                    <p><strong>(b)</strong> Határozza meg $(f^{-1})'(4)$ értékét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $x - 1 > 0 \\iff D_f = (1, +\\infty)$. Deriváltja: $f'(x) = 2 + \\frac{1}{x - 1} > 2 > 0$ minden $x \\in (1, +\\infty)$-re, tehát $f$ szigorúan monoton nő, így invertálható [5p.].</p>
                    <p>Mivel $f$ folytonos $(1, +\\infty)$-en, $\\lim_{x \\to 1^+} f(x) = -\\infty$ és $\\lim_{x \\to +\\infty} f(x) = +\\infty$, így Bolzano-Darboux tétele szerint $R_f = \\mathbb{R}$ [4p.].</p>
                    <p><strong>(b)</strong> Keressük meg $f^{-1}(4)$ értékét: $2x + \\ln(x - 1) = 4$. Behelyettesítve $x = 2$-t: $2 \\cdot 2 + \\ln(2 - 1) = 4 + 0 = 4$, tehát $f(2) = 4$.</p>
                    $$(f^{-1})'(4) = \\frac{1}{f'(2)} = \\frac{1}{2 + \\frac{1}{2 - 1}} = \\frac{1}{3} \\quad [7\\text{p.}]$$
                `
            },
            {
                id: "ai-inv-9",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 9. feladat (Hiperbolikus függvény invertálása és deriváltja)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = 2\\operatorname{sh}(3x - 1) + 4$ ($x \\in \\mathbb{R}$).</p>
                    <p><strong>(a)</strong> Határozza meg $R_f$-et és $f'(x)$-et! Indokolja, hogy $f$ invertálható $\\mathbb{R}$-en!</p>
                    <p><strong>(b)</strong> Írja fel explicit alakban az $f^{-1}(x)$ inverz függvényt (logaritmus segítségével), és számítsa ki $(f^{-1})'(4)$ értékét kétféleképpen is (közvetlen deriválással és az inverz deriválási tételével)!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Mivel $\\operatorname{sh}: \\mathbb{R} \\to \\mathbb{R}$ értékkészlete $\\mathbb{R}$, így $R_f = \\mathbb{R}$ [2p.].</p>
                    <p>$f'(x) = 6\\operatorname{ch}(3x - 1) \\ge 6 > 0$, tehát $f$ szigorúan monoton nő $\\mathbb{R}$-en, így invertálható [4p.].</p>
                    <p><strong>(b)</strong> Az $y = 2\\operatorname{sh}(3x - 1) + 4$ egyenletből $\\operatorname{sh}(3x - 1) = \\frac{y - 4}{2}$. Használva az $\\operatorname{arsh}(t) = \\ln(t + \\sqrt{t^2 + 1})$ azonosságot:</p>
                    $$3x - 1 = \\ln\\left(\\frac{y - 4}{2} + \\sqrt{\\left(\\frac{y - 4}{2}\\right)^2 + 1}\\right) \\implies f^{-1}(x) = \\frac{1}{3}\\left(1 + \\ln\\left(\\frac{x - 4}{2} + \\sqrt{\\left(\\frac{x - 4}{2}\\right)^2 + 1}\\right)\\right) \\quad [6\\text{p.}]$$
                    <p><strong>1. mód (tétellel):</strong> $f(x) = 4 \\iff \\operatorname{sh}(3x - 1) = 0 \\iff x = \\frac{1}{3}$, így $(f^{-1})'(4) = \\frac{1}{f'(1/3)} = \\frac{1}{6\\operatorname{ch}(0)} = \\frac{1}{6}$ [3p.].</p>
                    <p><strong>2. mód (közvetlen deriválással):</strong> $(f^{-1})'(x) = \\frac{1}{3} \\cdot \\frac{1}{\\sqrt{\\left(\\frac{x - 4}{2}\\right)^2 + 1}} \\cdot \\frac{1}{2} = \\frac{1}{6\\sqrt{\\left(\\frac{x - 4}{2}\\right)^2 + 1}}$, ami $x = 4$-ben $\\frac{1}{6}$ [3p.].</p>
                `
            },
            {
                id: "ai-inv-10",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 10. feladat (Inverz függvény második deriváltja)",
                points: "16 pont",
                imsc: true,
                statementHtml: `
                    <p>Legyen $f$ kétszer differenciálható, szigorúan monoton függvény egy $I$ nyílt intervallumon, és tegyük fel, hogy $f'(x) \\ne 0$ minden $x \\in I$-re.</p>
                    <p><strong>(a)</strong> Igazolja az</p>
                    $$(f^{-1})''(y) = -\\frac{f''(f^{-1}(y))}{\\left(f'(f^{-1}(y))\\right)^3}$$
                    <p>képletet!</p>
                    <p><strong>(b)</strong> Alkalmazza a képletet az $f(x) = x^5 + x^3 + 2x$ függvény inverzének $(f^{-1})''(4)$ értékére!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Az első deriváltra ismert $(f^{-1})'(y) = \\frac{1}{f'(f^{-1}(y))} = \\left(f'(f^{-1}(y))\\right)^{-1}$. Deriváljuk ezt $y$ szerint az összetett függvény deriválási szabályával [8p.]:</p>
                    $$(f^{-1})''(y) = -1 \\cdot \\left(f'(f^{-1}(y))\\right)^{-2} \\cdot f''(f^{-1}(y)) \\cdot (f^{-1})'(y) = -\\frac{f''(f^{-1}(y))}{\\left(f'(f^{-1}(y))\\right)^2} \\cdot \\frac{1}{f'(f^{-1}(y))} = -\\frac{f''(f^{-1}(y))}{\\left(f'(f^{-1}(y))\\right)^3}$$
                    <p><strong>(b)</strong> Mivel $f'(x) = 5x^4 + 3x^2 + 2 \\ge 2 > 0$, $f$ invertálható, és $f(1) = 1 + 1 + 2 = 4 \\implies f^{-1}(4) = 1$ [3p.].</p>
                    <p>Továbbá $f'(1) = 5 + 3 + 2 = 10$, és $f''(x) = 20x^3 + 6x \\implies f''(1) = 26$. Behelyettesítve a képletbe [5p.]:</p>
                    $$(f^{-1})''(4) = -\\frac{f''(1)}{(f'(1))^3} = -\\frac{26}{10^3} = -\\frac{26}{1000} = -\\frac{13}{500}$$
                `
            }
        // ...
    ],

    lhospital_szabaly: [
        {
                id: "2024-zh2-a-3",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 3. feladat (2024. nov. 22.)",
                points: "9 + 17 = 26 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} \\frac{\\sin(5x)}{e^{2x} - 1} = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 1} \\left( \\frac{x}{x - 1} - \\frac{1}{\\ln(x)} \\right) = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$\\lim_{x \\to 0} \\frac{\\sin(5x)}{e^{2x} - 1} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{5\\cos(5x)}{2e^{2x}} = \\frac{5}{2}$$
                    <p><strong>(b)</strong></p>
                    $$\\lim_{x \\to 1} \\left( \\frac{x}{x - 1} - \\frac{1}{\\ln x} \\right) = \\lim_{x \\to 1} \\frac{x\\ln x - (x - 1)}{(x - 1)\\ln x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{\\ln x + 1 - 1}{\\ln x + \\frac{x - 1}{x}} =$$
                    $$= \\lim_{x \\to 1} \\frac{x\\ln x}{x\\ln x + x - 1} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{\\ln x + 1}{\\ln x + 1 + 1} = \\frac{1}{2}$$
                `
            },
            {
                id: "2024-zh2-b-3",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 3. feladat (2024. nov. 22.)",
                points: "9 + 17 = 26 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} \\frac{\\sin(3x)}{e^{5x} - 1} = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 1} \\left( \\frac{1}{\\ln(x)} - \\frac{x}{x - 1} \\right) = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$\\lim_{x \\to 0} \\frac{\\sin(3x)}{e^{5x} - 1} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{3\\cos(3x)}{5e^{5x}} = \\frac{3}{5}$$
                    <p><strong>(b)</strong></p>
                    $$\\lim_{x \\to 1} \\left( \\frac{1}{\\ln x} - \\frac{x}{x - 1} \\right) = \\lim_{x \\to 1} \\frac{x - 1 - x\\ln x}{(x - 1)\\ln x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{1 - \\ln x - 1}{\\ln x + \\frac{x - 1}{x}} =$$
                    $$= \\lim_{x \\to 1} \\frac{-x\\ln x}{x\\ln x + x - 1} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{-\\ln x - 1}{\\ln x + 1 + 1} = -\\frac{1}{2}$$
                `
            },
            {
                id: "2024-pzh2-a-3",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, α-variáns, 3. feladat (2024. dec. 4.)",
                points: "13 + 13 = 26 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 1} \\left( \\ln(x) \\cdot \\operatorname{tg}\\left(\\frac{\\pi}{2}x\\right) \\right) = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to \\infty} \\frac{e^x \\cdot \\operatorname{sh}(3x+1)}{\\operatorname{ch}(4x+2)} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$\\lim_{x \\to 1} \\left( \\ln(x) \\operatorname{tg}\\left(\\frac{\\pi}{2}x\\right) \\right) = \\lim_{x \\to 1} \\frac{\\ln(x)}{\\operatorname{ctg}\\left(\\frac{\\pi}{2}x\\right)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{\\frac{1}{x}}{-\\frac{1}{\\sin^2\\left(\\frac{\\pi}{2}x\\right)} \\cdot \\frac{\\pi}{2}} =$$
                    $$= \\lim_{x \\to 1} -\\frac{2\\sin^2\\left(\\frac{\\pi}{2}x\\right)}{\\pi x} = -\\frac{2\\sin^2(\\pi/2)}{\\pi} = -\\frac{2}{\\pi}$$
                    <p><strong>(b)</strong></p>
                    $$\\lim_{x \\to \\infty} \\frac{e^x \\operatorname{sh}(3x+1)}{\\operatorname{ch}(4x+2)} = \\lim_{x \\to \\infty} \\frac{e^x \\cdot (e^{3x+1} - e^{-3x-1})/2}{(e^{4x+2} + e^{-4x-2})/2} =$$
                    $$= \\lim_{x \\to \\infty} \\frac{e^{4x}}{e^{4x}} \\cdot \\frac{e - e^{-6x-1}}{e^2 + e^{-8x-2}} = \\frac{e}{e^2} = e^{-1}$$
                `
            },
            {
                id: "2024-pzh2-b-3",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, β-variáns, 3. feladat (2024. dec. 4.)",
                points: "13 + 13 = 26 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 1} \\left( \\operatorname{tg}\\left(\\frac{\\pi}{2}x\\right) \\cdot \\ln(x) \\right) = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to \\infty} \\frac{\\operatorname{sh}(4x-1)}{e^x \\cdot \\operatorname{ch}(3x+3)} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$\\lim_{x \\to 1} \\left( \\operatorname{tg}\\left(\\frac{\\pi}{2}x\\right) \\ln(x) \\right) = \\lim_{x \\to 1} \\frac{\\ln(x)}{\\operatorname{ctg}\\left(\\frac{\\pi}{2}x\\right)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{\\frac{1}{x}}{-\\frac{1}{\\sin^2\\left(\\frac{\\pi}{2}x\\right)} \\cdot \\frac{\\pi}{2}} =$$
                    $$= \\lim_{x \\to 1} -\\frac{2\\sin^2\\left(\\frac{\\pi}{2}x\\right)}{\\pi x} = -\\frac{2\\sin^2(\\pi/2)}{\\pi} = -\\frac{2}{\\pi}$$
                    <p><strong>(b)</strong></p>
                    $$\\lim_{x \\to \\infty} \\frac{\\operatorname{sh}(4x-1)}{e^x \\operatorname{ch}(3x+3)} = \\lim_{x \\to \\infty} \\frac{(e^{4x-1} - e^{-4x+1})/2}{e^x \\cdot (e^{3x+3} + e^{-3x-3})/2} =$$
                    $$= \\lim_{x \\to \\infty} \\frac{e^{4x}}{e^{4x}} \\cdot \\frac{e^{-1} - e^{-8x+1}}{e^3 + e^{-6x-3}} = \\frac{e^{-1}}{e^3} = e^{-4}$$
                `
            },
            {
                id: "2024-ppzh2-3",
                year: "2024",
                type: "Aláíráspótló ZH",
                title: "Aláíráspótló 2. zárthelyi, 3. feladat (2024. dec. 11.)",
                points: "13 + 13 = 26 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0^+} x^x = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0} \\frac{\\arcsin(5x^2)}{\\operatorname{tg}^2(x)} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\lim_{x \\to 0^+} x^x = \\lim_{x \\to 0^+} e^{x \\ln x} = e^0 = 1$, mivel:</p>
                    $$\\lim_{x \\to 0^+} x \\ln x = \\lim_{x \\to 0^+} \\frac{\\ln x}{1/x} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{\\frac{1}{x}}{-\\frac{1}{x^2}} = \\lim_{x \\to 0^+} (-x) = 0$$
                    <p><strong>(b)</strong></p>
                    $$\\lim_{x \\to 0} \\frac{\\arcsin(5x^2)}{\\operatorname{tg}^2(x)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{\\frac{1}{\\sqrt{1 - 25x^4}} \\cdot 10x}{2\\operatorname{tg}(x) \\cdot \\frac{1}{\\cos^2(x)}} =$$
                    $$= 5 \\lim_{x \\to 0} \\frac{x}{\\operatorname{tg} x} \\cdot \\lim_{x \\to 0} \\frac{\\cos^2 x}{\\sqrt{1 - 25x^4}} = 5 \\cdot 1 \\cdot 1 = 5$$
                    <p>(Ahol $\\lim_{x \\to 0} \\frac{x}{\\operatorname{tg} x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{1}{1/\\cos^2 x} = 1$.)</p>
                `
            },
            {
                id: "2022-zh2-a-2",
                year: "2022",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 2. feladat (2022. nov. 22.)",
                points: "26 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a következő határértékeket, ha léteznek!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0^+} (x^3 \\cdot \\ln^2 x)$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0^+} \\frac{\\ln^2 x}{x^2}$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to \\infty} \\frac{\\ln^2 x}{x^2}$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> [11p.]</p>
                    $$\\lim_{x \\to 0^+} (x^3 \\cdot \\ln^2 x) = \\lim_{x \\to 0^+} \\frac{\\ln^2 x}{x^{-3}} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{2\\ln x \\cdot \\frac{1}{x}}{-3x^{-4}} = \\lim_{x \\to 0^+} \\frac{2\\ln x}{-3x^{-3}} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{\\frac{2}{x}}{9x^{-4}} = \\lim_{x \\to 0^+} \\frac{2x^3}{9} = 0$$
                    <p><strong>(b)</strong> [4p.] (A megoldókulcsban a (b) és (c) betűjel fel van cserélve.)</p>
                    $$\\lim_{x \\to 0^+} \\frac{\\ln^2 x}{x^2} = \\infty$$
                    <p><strong>(c)</strong> [11p.]</p>
                    $$\\lim_{x \\to \\infty} \\frac{\\ln^2 x}{x^2} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to \\infty} \\frac{2\\ln x \\cdot \\frac{1}{x}}{2x} = \\lim_{x \\to \\infty} \\frac{\\ln x}{x^2} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to \\infty} \\frac{\\frac{1}{x}}{2x} = \\lim_{x \\to \\infty} \\frac{1}{2x^2} = 0$$
                `
            },
            {
                id: "2022-zh2-b-3",
                year: "2022",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 3. feladat (2022. nov. 22.)",
                points: "26 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a következő határértékeket, ha léteznek!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to \\infty} \\frac{\\ln^2 x}{x^3}$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0^+} \\frac{\\ln^2 x}{x^3}$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to 0^+} (x^2 \\cdot \\ln^2 x)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> [11p.]</p>
                    $$\\lim_{x \\to \\infty} \\frac{\\ln^2 x}{x^3} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to \\infty} \\frac{2\\ln x \\cdot \\frac{1}{x}}{3x^2} = \\lim_{x \\to \\infty} \\frac{2\\ln x}{3x^3} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to \\infty} \\frac{\\frac{2}{x}}{9x^2} = \\lim_{x \\to \\infty} \\frac{2}{9x^3} = 0$$
                    <p><strong>(b)</strong> [4p.]</p>
                    $$\\lim_{x \\to 0^+} \\frac{\\ln^2 x}{x^3} = \\infty$$
                    <p><strong>(c)</strong> [11p.]</p>
                    $$\\lim_{x \\to 0^+} (x^2 \\cdot \\ln^2 x) = \\lim_{x \\to 0^+} \\frac{\\ln^2 x}{x^{-2}} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{2\\ln x \\cdot \\frac{1}{x}}{-2x^{-3}} = \\lim_{x \\to 0^+} \\frac{2\\ln x}{-2x^{-2}} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{\\frac{2}{x}}{4x^{-3}} = \\lim_{x \\to 0^+} \\frac{x^2}{2} = 0$$
                `
            },
            {
                id: "2022-pzh2-a-1",
                year: "2022",
                type: "Pót-ZH",
                title: "2. pót-ZH, α/β-variáns, 1. / 2. feladat (2022. nov. 29.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a következő határértékeket, ha léteznek!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} \\frac{e^{-x} - 1}{\\operatorname{arctg} x}$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to \\infty} \\frac{e^{-x} - 1}{\\operatorname{arctg} x}$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to 1^+} \\left(\\ln(x - 1) \\cdot \\operatorname{ctg}\\left(\\frac{\\pi}{2}x\\right)\\right)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> [10p.]</p>
                    $$\\lim_{x \\to 0} \\frac{e^{-x} - 1}{\\operatorname{arctg} x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{-e^{-x}}{\\frac{1}{x^2 + 1}} = -1$$
                    <p><strong>(b)</strong> [5p.]</p>
                    $$\\lim_{x \\to \\infty} \\frac{e^{-x} - 1}{\\operatorname{arctg} x} = \\frac{0 - 1}{\\pi/2} = -\\frac{2}{\\pi}$$
                    <p><strong>(c)</strong> [10p.]</p>
                    $$\\lim_{x \\to 1^+} \\left(\\ln(x - 1) \\cdot \\operatorname{ctg}\\left(\\frac{\\pi}{2}x\\right)\\right) = \\lim_{x \\to 1^+} \\frac{\\ln(x - 1)}{\\operatorname{tg}\\left(\\frac{\\pi}{2}x\\right)} \\stackrel{\\frac{-\\infty}{-\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1^+} \\frac{\\frac{1}{x - 1}}{\\frac{1}{\\cos^2\\left(\\frac{\\pi}{2}x\\right)} \\cdot \\frac{\\pi}{2}} =$$
                    $$= \\lim_{x \\to 1^+} \\frac{2\\cos^2\\left(\\frac{\\pi}{2}x\\right)}{\\pi(x - 1)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1^+} \\frac{-4\\cos\\left(\\frac{\\pi}{2}x\\right) \\cdot \\sin\\left(\\frac{\\pi}{2}x\\right) \\cdot \\frac{\\pi}{2}}{\\pi} = 0$$
                `
            },
            {
                id: "2022-ppzh2-a-2",
                year: "2022",
                type: "Aláíráspótló ZH",
                title: "2. aláíráspótló ZH, α-variáns, 2. feladat (2022. dec. 14.)",
                points: "25 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a következő határértékeket, ha léteznek!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0^+} \\frac{\\ln(x + 1)}{\\sqrt{x}}$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0^+} (\\sin x \\cdot \\ln x)$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to \\infty} \\frac{\\sin x}{\\ln x}$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> [10p.]</p>
                    $$\\lim_{x \\to 0^+} \\frac{\\ln(x + 1)}{\\sqrt{x}} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{\\frac{1}{x + 1}}{\\frac{1}{2\\sqrt{x}}} = \\lim_{x \\to 0^+} \\frac{2\\sqrt{x}}{x + 1} = 0$$
                    <p><strong>(b)</strong> [10p.]</p>
                    $$\\lim_{x \\to 0^+} (\\sin x \\cdot \\ln x) = \\lim_{x \\to 0^+} \\frac{\\ln x}{\\frac{1}{\\sin x}} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{\\frac{1}{x}}{\\frac{-\\cos x}{\\sin^2 x}} = \\lim_{x \\to 0^+} -\\frac{\\sin x}{x} \\cdot \\operatorname{tg} x = -1 \\cdot 0 = 0$$
                    <p><strong>(c)</strong> [5p.] (korlátos $\\times$ nullához tartó)</p>
                    $$\\lim_{x \\to \\infty} \\frac{\\sin x}{\\ln x} = \\lim_{x \\to \\infty} \\left(\\sin x \\cdot \\frac{1}{\\ln x}\\right) = 0$$
                `
            },
            {
                id: "2021-zh2-a-5",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 5. feladat (2021. nov. 18.)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <p>Számolja ki az alábbi határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 2} \\frac{\\operatorname{sh}(x^2 - 4)}{\\operatorname{arsh}(x^2 - 2x)}$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0} \\left(\\frac{1}{e^{2x} - 1} - \\frac{1}{2x}\\right)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\frac{0}{0}$ típusú határérték [12p.]</p>
                    $$\\lim_{x \\to 2} \\frac{\\operatorname{sh}(x^2 - 4)}{\\operatorname{arsh}(x^2 - 2x)} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 2} \\frac{2x\\operatorname{ch}(x^2 - 4)}{\\frac{2x - 2}{\\sqrt{1 + (x^2 - 2x)^2}}} = \\frac{4 \\cdot 1}{2 / 1} = 2$$
                    <p><strong>(b)</strong> $\\infty - \\infty$ típusú határérték [12p.]</p>
                    $$\\lim_{x \\to 0} \\left(\\frac{1}{e^{2x} - 1} - \\frac{1}{2x}\\right) = \\lim_{x \\to 0} \\frac{2x - e^{2x} + 1}{2x(e^{2x} - 1)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{2 - 2e^{2x}}{2(e^{2x} - 1) + 4xe^{2x}} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{-4e^{2x}}{4e^{2x} + 4e^{2x} + 8xe^{2x}} = -\\frac{1}{2}$$
                `
            },
            {
                id: "2021-zh2-b-5",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 5. feladat (2021. nov. 18.)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <p>Számolja ki az alábbi határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 3} \\frac{\\operatorname{arsh}(x^2 - 9)}{\\operatorname{sh}(x^2 - 3x)}$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0} \\left(\\frac{1}{3x} - \\frac{1}{e^{3x} - 1}\\right)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\frac{0}{0}$ típusú határérték [12p.]</p>
                    $$\\lim_{x \\to 3} \\frac{\\operatorname{arsh}(x^2 - 9)}{\\operatorname{sh}(x^2 - 3x)} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 3} \\frac{\\frac{2x}{\\sqrt{1 + (x^2 - 9)^2}}}{(2x - 3)\\operatorname{ch}(x^2 - 3x)} = \\frac{6 / 1}{3 \\cdot 1} = 2$$
                    <p><strong>(b)</strong> $\\infty - \\infty$ típusú határérték [12p.]</p>
                    $$\\lim_{x \\to 0} \\left(\\frac{1}{3x} - \\frac{1}{e^{3x} - 1}\\right) = \\lim_{x \\to 0} \\frac{e^{3x} - 1 - 3x}{3x(e^{3x} - 1)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{3e^{3x} - 3}{3(e^{3x} - 1) + 9xe^{3x}} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{9e^{3x}}{9e^{3x} + 9e^{3x} + 27xe^{3x}} = \\frac{1}{2}$$
                `
            },
            {
                id: "2021-pzh2-a-5",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, α-variáns, 5. feladat (2021. nov. 30.)",
                points: "9 + 10 + 9 = 28 pont",
                imsc: false,
                statementHtml: `
                    <p>Számolja ki az alábbi határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} \\operatorname{ctg}(5x^3)\\operatorname{arctg}(2x^3)$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to -1^+} (x + 1)^{x^2 + 2x + 1}$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to \\infty} \\frac{\\operatorname{ch}(3x + 2)}{\\operatorname{ch}(5 - 3x)}$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\infty \\cdot 0$ típusú határérték [9p.]</p>
                    $$\\lim_{x \\to 0} \\operatorname{ctg}(5x^3)\\operatorname{arctg}(2x^3) = \\lim_{x \\to 0} \\frac{\\operatorname{arctg}(2x^3)}{\\operatorname{tg}(5x^3)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{\\frac{6x^2}{1 + 4x^6}}{\\frac{15x^2}{\\cos^2(5x^3)}} = \\frac{6}{15} = \\frac{2}{5}$$
                    <p><strong>(b)</strong> $0^0$ típusú határérték [10p.]</p>
                    $$\\lim_{x \\to -1^+} (x + 1)^{x^2 + 2x + 1} = e^{\\lim_{x \\to -1^+} (x^2 + 2x + 1)\\ln(x + 1)}$$
                    $$\\lim_{x \\to -1^+} (x + 1)^2 \\ln(x + 1) = \\lim_{x \\to -1^+} \\frac{\\ln(x + 1)}{\\frac{1}{(x + 1)^2}} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to -1^+} \\frac{\\frac{1}{x + 1}}{\\frac{-2}{(x + 1)^3}} = \\lim_{x \\to -1^+} -\\frac{(x + 1)^2}{2} = 0$$
                    <p>Tehát a keresett határérték $e^0 = 1$.</p>
                    <p><strong>(c)</strong> [9p.]</p>
                    $$\\lim_{x \\to \\infty} \\frac{\\operatorname{ch}(3x + 2)}{\\operatorname{ch}(5 - 3x)} = \\lim_{x \\to \\infty} \\frac{e^{3x + 2} + e^{-3x - 2}}{e^{5 - 3x} + e^{3x - 5}} = \\lim_{x \\to \\infty} \\frac{e^{3x}}{e^{3x}} \\cdot \\frac{e^2 + e^{-2 - 6x}}{e^{5 - 6x} + e^{-5}} = \\frac{e^2}{e^{-5}} = e^7$$
                `
            },
            {
                id: "2021-pzh2-b-5",
                year: "2021",
                type: "Pót-ZH",
                title: "2. pót-ZH, β-variáns, 5. feladat (2021. nov. 30.)",
                points: "9 + 10 + 9 = 28 pont",
                imsc: false,
                statementHtml: `
                    <p>Számolja ki az alábbi határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} \\operatorname{ctg}(3x^2)\\operatorname{arctg}(4x^2)$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 2^+} (x - 2)^{x^2 - 4x + 4}$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to \\infty} \\frac{\\operatorname{sh}(2x - 3)}{\\operatorname{ch}(2x + 3)}$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\infty \\cdot 0$ típusú határérték [9p.]</p>
                    $$\\lim_{x \\to 0} \\operatorname{ctg}(3x^2)\\operatorname{arctg}(4x^2) = \\lim_{x \\to 0} \\frac{\\operatorname{arctg}(4x^2)}{\\operatorname{tg}(3x^2)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{\\frac{8x}{1 + 16x^4}}{\\frac{6x}{\\cos^2(3x^2)}} = \\frac{8}{6} = \\frac{4}{3}$$
                    <p><strong>(b)</strong> $0^0$ típusú határérték [10p.]</p>
                    $$\\lim_{x \\to 2^+} (x - 2)^{x^2 - 4x + 4} = e^{\\lim_{x \\to 2^+} (x^2 - 4x + 4)\\ln(x - 2)}$$
                    $$\\lim_{x \\to 2^+} (x - 2)^2 \\ln(x - 2) = \\lim_{x \\to 2^+} \\frac{\\ln(x - 2)}{\\frac{1}{(x - 2)^2}} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 2^+} \\frac{\\frac{1}{x - 2}}{\\frac{-2}{(x - 2)^3}} = \\lim_{x \\to 2^+} -\\frac{(x - 2)^2}{2} = 0$$
                    <p>Tehát a keresett határérték $e^0 = 1$.</p>
                    <p><strong>(c)</strong> [9p.]</p>
                    $$\\lim_{x \\to \\infty} \\frac{\\operatorname{sh}(2x - 3)}{\\operatorname{ch}(2x + 3)} = \\lim_{x \\to \\infty} \\frac{e^{2x - 3} - e^{3 - 2x}}{e^{2x + 3} + e^{-2x - 3}} = \\lim_{x \\to \\infty} \\frac{e^{2x}}{e^{2x}} \\cdot \\frac{e^{-3} - e^{3 - 4x}}{e^3 + e^{-4x - 3}} = \\frac{e^{-3}}{e^3} = e^{-6}$$
                `
            },

            // ==========================================
            // FELADATGYŰJTEMÉNY (4.5. FEJEZET)
            // ==========================================
            {
                id: "gyujt-4-26",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.5. fejezet, 26. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} \\frac{\\operatorname{arctg} 2x^3}{\\operatorname{arsh} 5x^3} = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0} \\frac{\\arcsin 3x^2}{\\operatorname{tg}^2 x} = ?$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to \\infty} x^2 e^{-5x} = ?$</p>
                    <p><strong>(d)</strong> $\\lim_{x \\to 0^+} \\sqrt{x} \\ln x^7 = ?$</p>
                    <p><strong>(e)</strong> $\\lim_{x \\to 1} \\left(\\frac{x}{x - 1} - \\frac{1}{\\ln x}\\right) = ?$</p>
                    <p><strong>(f)</strong> $\\lim_{x \\to 0^+} x^{\\operatorname{tg} x} = ?$</p>
                    <p><strong>(g)</strong> $\\lim_{x \\to -\\infty} \\frac{e^{8x} - 2e^{-3x}}{e^{5x} + e^{-3x}} = ?$</p>
                    <p><strong>(h)</strong> $\\lim_{x \\to \\infty} \\frac{\\operatorname{sh}(3x - 2)}{\\operatorname{ch}(3x + 4)} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$\\lim_{x \\to 0} \\frac{\\operatorname{arctg} 2x^3}{\\operatorname{arsh} 5x^3} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{\\frac{1}{1 + (2x^3)^2} \\cdot 6x^2}{\\frac{1}{\\sqrt{1 + (5x^3)^2}} \\cdot 15x^2} = \\lim_{x \\to 0} \\frac{2}{5} \\cdot \\frac{\\sqrt{1 + 25x^6}}{1 + 4x^6} = \\frac{2}{5}$$
                    <p><strong>(b)</strong></p>
                    $$\\lim_{x \\to 0} \\frac{\\arcsin 3x^2}{\\operatorname{tg}^2 x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{\\frac{1}{\\sqrt{1 - (3x^2)^2}} \\cdot 6x}{2\\operatorname{tg} x \\cdot \\frac{1}{\\cos^2 x}} = \\lim_{x \\to 0} 3 \\cdot \\frac{1}{\\sqrt{1 - 9x^4}} \\cdot \\frac{x}{\\sin x} \\cdot \\cos^3 x = 3$$
                    <p><strong>(c)</strong></p>
                    $$\\lim_{x \\to \\infty} x^2 e^{-5x} = \\lim_{x \\to \\infty} \\frac{x^2}{e^{5x}} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to \\infty} \\frac{2x}{5e^{5x}} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to \\infty} \\frac{2}{25e^{5x}} = 0$$
                    <p><strong>(d)</strong></p>
                    $$\\lim_{x \\to 0^+} \\sqrt{x} \\ln x^7 = \\lim_{x \\to 0^+} \\frac{7\\ln x}{x^{-1/2}} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{7 \\cdot \\frac{1}{x}}{-\\frac{1}{2}x^{-3/2}} = \\lim_{x \\to 0^+} (-14\\sqrt{x}) = 0$$
                    <p><strong>(e)</strong></p>
                    $$\\lim_{x \\to 1} \\left(\\frac{x}{x - 1} - \\frac{1}{\\ln x}\\right) = \\lim_{x \\to 1} \\frac{x\\ln x - x + 1}{(x - 1)\\ln x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{\\ln x + x \\cdot \\frac{1}{x} - 1}{\\ln x + (x - 1)\\frac{1}{x}} =$$
                    $$= \\lim_{x \\to 1} \\frac{\\ln x}{\\ln x + 1 - \\frac{1}{x}} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{\\frac{1}{x}}{\\frac{1}{x} + \\frac{1}{x^2}} = \\frac{1}{2}$$
                    <p><strong>(f)</strong> $\\lim_{x \\to 0^+} x^{\\operatorname{tg} x} = \\lim_{x \\to 0^+} e^{\\ln x^{\\operatorname{tg} x}} = \\lim_{x \\to 0^+} e^{\\operatorname{tg} x \\cdot \\ln x} = e^0 = 1$, mert:</p>
                    $$\\lim_{x \\to 0^+} \\operatorname{tg} x \\cdot \\ln x = \\lim_{x \\to 0^+} \\frac{\\ln x}{\\operatorname{ctg} x} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{\\frac{1}{x}}{-\\frac{1}{\\sin^2 x}} = \\lim_{x \\to 0^+} -\\frac{\\sin x}{x} \\cdot \\sin x = 0$$
                    <p><strong>(g)</strong> A L'Hospital-szabály alkalmazása itt nem vezet eredményre, ezért kiemeléssel számolunk:</p>
                    $$\\lim_{x \\to -\\infty} \\frac{e^{8x} - 2e^{-3x}}{e^{5x} + e^{-3x}} = \\lim_{x \\to -\\infty} \\frac{e^{-3x}}{e^{-3x}} \\cdot \\frac{e^{11x} - 2}{e^{8x} + 1} = 1 \\cdot \\frac{0 - 2}{0 + 1} = -2$$
                    <p><strong>(h)</strong> Itt sem vezet eredményre a L'Hospital-szabály; a hiperbolikus függvények definíciójával:</p>
                    $$\\lim_{x \\to \\infty} \\frac{\\operatorname{sh}(3x - 2)}{\\operatorname{ch}(3x + 4)} = \\lim_{x \\to \\infty} \\frac{e^{3x - 2} - e^{-(3x - 2)}}{e^{3x + 4} + e^{-(3x + 4)}} = \\lim_{x \\to \\infty} \\frac{e^{3x}}{e^{3x}} \\cdot \\frac{e^{-2} - e^{-6x + 2}}{e^4 + e^{-6x - 4}} = \\frac{e^{-2}}{e^4} = e^{-6}$$
                `
            },

            // ==========================================
            // AI-GENERÁLT GYAKORLÓFELADATOK (10 DB, ZH SZINT)
            // ==========================================
            {
                id: "ai-lh-1",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 1. feladat (Alapvető 0/0 és ∞ - ∞ határértékek)",
                points: "9 + 17 = 26 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} \\frac{\\ln(1 + 4x)}{\\operatorname{tg}(3x)} = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0} \\left( \\frac{1}{\\sin x} - \\frac{1}{x} \\right) = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\frac{0}{0}$ típusú határérték [9p.]:</p>
                    $$\\lim_{x \\to 0} \\frac{\\ln(1 + 4x)}{\\operatorname{tg}(3x)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{\\frac{4}{1 + 4x}}{\\frac{3}{\\cos^2(3x)}} = \\frac{4/1}{3/1} = \\frac{4}{3}$$
                    <p><strong>(b)</strong> $\\infty - \\infty$ típusú határérték közös nevezőre hozással [17p.]:</p>
                    $$\\lim_{x \\to 0} \\left( \\frac{1}{\\sin x} - \\frac{1}{x} \\right) = \\lim_{x \\to 0} \\frac{x - \\sin x}{x \\sin x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{1 - \\cos x}{\\sin x + x \\cos x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}}$$
                    $$= \\lim_{x \\to 0} \\frac{\\sin x}{\\cos x + \\cos x - x \\sin x} = \\frac{0}{1 + 1 - 0} = 0$$
                `
            },
            {
                id: "ai-lh-2",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 2. feladat (0 · ∞ és hiperbolikus függvények)",
                points: "13 + 13 = 26 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0^+} \\left( \\ln(1 + x^2) \\cdot \\operatorname{ctg}(x^2) \\right) = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to \\infty} \\frac{e^{2x} \\cdot \\operatorname{ch}(3x - 2)}{\\operatorname{sh}(5x + 1)} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $0 \\cdot \\infty$ típusú határérték [13p.]:</p>
                    $$\\lim_{x \\to 0^+} \\left( \\ln(1 + x^2) \\operatorname{ctg}(x^2) \\right) = \\lim_{x \\to 0^+} \\frac{\\ln(1 + x^2)}{\\operatorname{tg}(x^2)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{\\frac{2x}{1 + x^2}}{\\frac{2x}{\\cos^2(x^2)}} = \\lim_{x \\to 0^+} \\frac{\\cos^2(x^2)}{1 + x^2} = 1$$
                    <p><strong>(b)</strong> A hiperbolikus függvények definíciójával és kiemeléssel [13p.]:</p>
                    $$\\lim_{x \\to \\infty} \\frac{e^{2x} \\cdot \\frac{e^{3x - 2} + e^{-3x + 2}}{2}}{\\frac{e^{5x + 1} - e^{-5x - 1}}{2}} = \\lim_{x \\to \\infty} \\frac{e^{5x}}{e^{5x}} \\cdot \\frac{e^{-2} + e^{-6x + 2}}{e^1 - e^{-10x - 1}} = \\frac{e^{-2}}{e} = e^{-3}$$
                `
            },
            {
                id: "ai-lh-3",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 3. feladat (1^∞ hatványkifejezés és arkusz függvény)",
                points: "13 + 13 = 26 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0} (1 + 3x)^{\\frac{2}{\\sin x}} = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0} \\frac{\\operatorname{arctg}(4x^2)}{1 - \\cos(2x)} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $1^\\infty$ típusú határérték: $(1 + 3x)^{\\frac{2}{\\sin x}} = e^{\\frac{2\\ln(1 + 3x)}{\\sin x}}$ [13p.]:</p>
                    $$\\lim_{x \\to 0} \\frac{2\\ln(1 + 3x)}{\\sin x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{2 \\cdot \\frac{3}{1 + 3x}}{\\cos x} = \\frac{6}{1} = 6$$
                    <p>Folytonosság miatt a határérték $e^6$.</p>
                    <p><strong>(b)</strong> $\\frac{0}{0}$ típusú határérték [13p.]:</p>
                    $$\\lim_{x \\to 0} \\frac{\\operatorname{arctg}(4x^2)}{1 - \\cos(2x)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{\\frac{8x}{1 + 16x^4}}{2\\sin(2x)} = \\lim_{x \\to 0} \\left( \\frac{2}{1 + 16x^4} \\cdot \\frac{2x}{\\sin(2x)} \\right) = 2 \\cdot 1 = 2$$
                `
            },
            {
                id: "ai-lh-4",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 4. feladat (Logaritmus és hatványfüggvény aránya)",
                points: "26 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a következő határértékeket, ha léteznek!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0^+} (x^4 \\cdot \\ln^3 x)$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to \\infty} \\frac{\\ln^3 x}{x}$</p>
                    <p><strong>(c)</strong> $\\lim_{x \\to 0^+} \\frac{\\ln^3 x}{x}$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $0 \\cdot (-\\infty)$ típus, háromszori L'Hospital-szabállyal [11p.]:</p>
                    $$\\lim_{x \\to 0^+} \\frac{\\ln^3 x}{x^{-4}} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0^+} \\frac{3\\ln^2 x \\cdot \\frac{1}{x}}{-4x^{-5}} = \\lim_{x \\to 0^+} \\frac{3\\ln^2 x}{-4x^{-4}} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0^+} \\frac{6\\ln x}{16x^{-4}} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0^+} \\frac{\\frac{6}{x}}{-64x^{-5}} = \\lim_{x \\to 0^+} \\left(-\\frac{3}{32}x^4\\right) = 0$$
                    <p><strong>(b)</strong> $\\frac{\\infty}{\\infty}$ típus, háromszori L'Hospital-szabállyal [11p.]:</p>
                    $$\\lim_{x \\to \\infty} \\frac{\\ln^3 x}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to \\infty} \\frac{3\\ln^2 x}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to \\infty} \\frac{6\\ln x}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to \\infty} \\frac{6}{x} = 0$$
                    <p><strong>(c)</strong> Közvetlenül ($-\\infty$ osztva $+0$-val) [4p.]:</p>
                    $$\\lim_{x \\to 0^+} \\frac{\\ln^3 x}{x} = -\\infty$$
                `
            },
            {
                id: "ai-lh-5",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 5. feladat (Areahiperbolikus függvények és exponenciális különbség)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <p>Számolja ki az alábbi határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 1} \\frac{\\operatorname{arsh}(x^2 - 1)}{\\operatorname{sh}(3x - 3)}$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to 0} \\left(\\frac{1}{4x} - \\frac{1}{e^{4x} - 1}\\right)$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\frac{0}{0}$ típusú határérték [12p.]:</p>
                    $$\\lim_{x \\to 1} \\frac{\\operatorname{arsh}(x^2 - 1)}{\\operatorname{sh}(3x - 3)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 1} \\frac{\\frac{2x}{\\sqrt{1 + (x^2 - 1)^2}}}{3\\operatorname{ch}(3x - 3)} = \\frac{2 / 1}{3 \\cdot 1} = \\frac{2}{3}$$
                    <p><strong>(b)</strong> $\\infty - \\infty$ típusú határérték [12p.]:</p>
                    $$\\lim_{x \\to 0} \\left(\\frac{1}{4x} - \\frac{1}{e^{4x} - 1}\\right) = \\lim_{x \\to 0} \\frac{e^{4x} - 1 - 4x}{4x(e^{4x} - 1)} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{4e^{4x} - 4}{4(e^{4x} - 1) + 16xe^{4x}} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}}$$
                    $$= \\lim_{x \\to 0} \\frac{16e^{4x}}{16e^{4x} + 16e^{4x} + 64xe^{4x}} = \\frac{16}{32} = \\frac{1}{2}$$
                `
            },
            {
                id: "ai-lh-6",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 6. feladat (0^0 és ∞^0 típusú hatványkifejezések)",
                points: "24 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to 0^+} (\\sin x)^x = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to +\\infty} (x^2 + 3x)^{\\frac{1}{x}} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $0^0$ típus: $(\\sin x)^x = e^{x \\ln(\\sin x)}$ [12p.].</p>
                    $$\\lim_{x \\to 0^+} x\\ln(\\sin x) = \\lim_{x \\to 0^+} \\frac{\\ln(\\sin x)}{1/x} \\stackrel{\\frac{-\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0^+} \\frac{\\frac{\\cos x}{\\sin x}}{-\\frac{1}{x^2}} = \\lim_{x \\to 0^+} \\left(-x \\cdot \\frac{x}{\\sin x} \\cdot \\cos x\\right) = 0 \\cdot 1 \\cdot 1 = 0$$
                    <p>Így a keresett határérték $e^0 = 1$.</p>
                    <p><strong>(b)</strong> $\\infty^0$ típus: $(x^2 + 3x)^{\\frac{1}{x}} = e^{\\frac{\\ln(x^2 + 3x)}{x}}$ [12p.].</p>
                    $$\\lim_{x \\to +\\infty} \\frac{\\ln(x^2 + 3x)}{x} \\stackrel{\\frac{\\infty}{\\infty}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to +\\infty} \\frac{\\frac{2x + 3}{x^2 + 3x}}{1} = 0$$
                    <p>Így a keresett határérték $e^0 = 1$.</p>
                `
            },
            {
                id: "ai-lh-7",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 7. feladat (1^∞ típusú határérték koszinusszal)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a</p>
                    $$\\lim_{x \\to 0} (\\cos(2x))^{\\frac{3}{x^2}}$$
                    <p>határértéket!</p>
                `,
                solutionHtml: `
                    <p>$1^\\infty$ típusú határérték, írjuk át exponenciális alakra: $(\\cos(2x))^{\\frac{3}{x^2}} = e^{\\frac{3\\ln(\\cos(2x))}{x^2}}$ [4p.].</p>
                    <p>Számoljuk ki a kitevő határértékét $\\frac{0}{0}$ típusú L'Hospital-szabállyal [9p.]:</p>
                    $$\\lim_{x \\to 0} \\frac{3\\ln(\\cos(2x))}{x^2} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{3 \\cdot \\frac{-2\\sin(2x)}{\\cos(2x)}}{2x} = \\lim_{x \\to 0} \\left( -6 \\cdot \\frac{\\sin(2x)}{2x} \\cdot \\frac{1}{\\cos(2x)} \\right) = -6 \\cdot 1 \\cdot 1 = -6$$
                    <p>Az exponenciális függvény folytonossága miatt a határérték $\\mathbf{e^{-6}}$ [3p.].</p>
                `
            },
            {
                id: "ai-lh-8",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 8. feladat (Mikor NEM alkalmazható a L'Hospital-szabály?)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a következő határértékeket (figyelve arra, hogy hol érdemes L'Hospital-szabályt használni, és hol vezet csak algebrai átalakítás eredményre)!</p>
                    <p><strong>(a)</strong> $\\lim_{x \\to +\\infty} \\frac{x + \\sin x}{x - \\cos x} = ?$</p>
                    <p><strong>(b)</strong> $\\lim_{x \\to -\\infty} \\frac{3e^{2x} - 5e^{-4x}}{2e^{3x} + e^{-4x}} = ?$</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Ha L'Hospital-szabályt próbálnánk alkalmazni, a $\\lim_{x \\to +\\infty} \\frac{1 + \\cos x}{1 + \\sin x}$ hányadosnak nem létezne határértéke (oszcillál), így a L'Hospital-szabály itt nem alkalmazható! Ehelyett osszunk $x$-szel [10p.]:</p>
                    $$\\lim_{x \\to +\\infty} \\frac{x + \\sin x}{x - \\cos x} = \\lim_{x \\to +\\infty} \\frac{1 + \\frac{\\sin x}{x}}{1 - \\frac{\\cos x}{x}} = \\frac{1 + 0}{1 - 0} = 1$$
                    <p>(mivel $\\frac{\\sin x}{x} \\to 0$ és $\\frac{\\cos x}{x} \\to 0$ korlátos $\\times$ nullához tartó szorzatként).</p>
                    <p><strong>(b)</strong> Itt a L'Hospital-szabály körbeforgáshoz vezetne. Emeljük ki a leggyorsabban növekvő $e^{-4x}$ tagot ($x \\to -\\infty$ miatt $e^{2x} \\to 0$ és $e^{3x} \\to 0$) [10p.]:</p>
                    $$\\lim_{x \\to -\\infty} \\frac{3e^{2x} - 5e^{-4x}}{2e^{3x} + e^{-4x}} = \\lim_{x \\to -\\infty} \\frac{e^{-4x}}{e^{-4x}} \\cdot \\frac{3e^{6x} - 5}{2e^{7x} + 1} = \\frac{0 - 5}{0 + 1} = -5$$
                `
            },
            {
                id: "ai-lh-9",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 9. feladat (Magasabb rendű L'Hospital: x - arctg x)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a</p>
                    $$\\lim_{x \\to 0} \\frac{x - \\operatorname{arctg} x}{x^3}$$
                    <p>határértéket!</p>
                `,
                solutionHtml: `
                    <p>$\\frac{0}{0}$ típusú határérték. Alkalmazzuk a L'Hospital-szabályt [10p.]:</p>
                    $$\\lim_{x \\to 0} \\frac{x - \\operatorname{arctg} x}{x^3} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{1 - \\frac{1}{1 + x^2}}{3x^2} = \\lim_{x \\to 0} \\frac{\\frac{x^2}{1 + x^2}}{3x^2}$$
                    <p>Egyszerűsítve $x^2$-tel ($x \\ne 0$ esetén) [6p.]:</p>
                    $$= \\lim_{x \\to 0} \\frac{1}{3(1 + x^2)} = \\frac{1}{3}$$
                `
            },
            {
                id: "ai-lh-10",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 10. feladat (Paraméteres határérték L'Hospital-szabállyal)",
                points: "18 pont",
                imsc: true,
                statementHtml: `
                    <p>Határozza meg az $a, b \\in \\mathbb{R}$ paraméterek értékét úgy, hogy</p>
                    $$\\lim_{x \\to 0} \\frac{e^{2x} - ax - b}{x^2} = 2$$
                    <p>teljesüljön!</p>
                `,
                solutionHtml: `
                    <p>Mivel a nevező $\\lim_{x \\to 0} x^2 = 0$, a véges határérték létezéséhez szükséges, hogy a számláló határértéke is $0$ legyen $x \\to 0$ esetén [5p.]:</p>
                    $$\\lim_{x \\to 0} (e^{2x} - ax - b) = 1 - 0 - b = 0 \\implies \\mathbf{b = 1}$$
                    <p>Behelyettesítve $b = 1$-et, $\\frac{0}{0}$ típusú határértéket kapunk, amire alkalmazzuk a L'Hospital-szabályt [7p.]:</p>
                    $$\\lim_{x \\to 0} \\frac{e^{2x} - ax - 1}{x^2} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{2e^{2x} - a}{2x}$$
                    <p>Ismét, mivel a nevező $2x \\to 0$, a számláló határértékének is $0$-nak kell lennie [3p.]:</p>
                    $$\\lim_{x \\to 0} (2e^{2x} - a) = 2 - a = 0 \\implies \\mathbf{a = 2}$$
                    <p>Ellenőrzés második L'Hospital-lépéssel ($a = 2, b = 1$ mellett) [3p.]:</p>
                    $$\\lim_{x \\to 0} \\frac{2e^{2x} - 2}{2x} \\stackrel{\\frac{0}{0}}{\\underset{\\text{L'H}}{=}} \\lim_{x \\to 0} \\frac{4e^{2x}}{2} = 2$$
                    <p>Tehát $\\mathbf{a = 2}$ és $\\mathbf{b = 1}$.</p>
                `
            }
        // ...
    ],

    parameteres_gorbe_es_erinto: [
        {
                id: "2024-zh2-a-2",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, α-variáns, 2. feladat (2024. nov. 22.)",
                points: "15 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a $(x(t), y(t)) = (2t + 3, 2t^3 + 3t + 1), \\quad t \\in \\mathbb{R}$ paraméterezéssel megadott görbének a $t_0 = 1$ paraméterértékhez tartozó pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    $$x(1) = 5, \\quad y(1) = 6$$
                    $$\\dot{x}(t) = 2 \\implies \\dot{x}(1) = 2$$
                    $$\\dot{y}(t) = 6t^2 + 3 \\implies \\dot{y}(1) = 9$$
                    <p>Érintőegyenlet:</p>
                    $$y - 6 = \\frac{9}{2}(x - 5) \\quad \\text{vagy} \\quad y = \\frac{9}{2}x - \\frac{33}{2}$$
                `
            },
            {
                id: "2024-zh2-b-2",
                year: "2024",
                type: "Zárthelyi",
                title: "2. zárthelyi, β-variáns, 2. feladat (2024. nov. 22.)",
                points: "15 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a $(x(t), y(t)) = (2t + 1, 2t^3 + 3t + 3), \\quad t \\in \\mathbb{R}$ paraméterezéssel megadott görbének a $t_0 = 1$ paraméterértékhez tartozó pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    $$x(1) = 3, \\quad y(1) = 8$$
                    $$\\dot{x}(t) = 2 \\implies \\dot{x}(1) = 2$$
                    $$\\dot{y}(t) = 6t^2 + 3 \\implies \\dot{y}(1) = 9$$
                    <p>Érintőegyenlet:</p>
                    $$y - 8 = \\frac{9}{2}(x - 3) \\quad \\text{vagy} \\quad y = \\frac{9}{2}x - \\frac{11}{2}$$
                `
            },
            {
                id: "2024-pzh2-a-2",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, α-variáns, 2. feladat (2024. dec. 4.)",
                points: "15 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a $(x(t), y(t)) = (e^{2t} + 1, 3t^2 - 2t + 1), \\quad t \\in \\mathbb{R}$ paraméterezéssel megadott görbének a $t_0 = 0$ paraméterértékhez tartozó pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    $$x(0) = e^0 + 1 = 2, \\quad y(0) = 1$$
                    $$\\dot{x}(t) = 2e^{2t} \\implies \\dot{x}(0) = 2$$
                    $$\\dot{y}(t) = 6t - 2 \\implies \\dot{y}(0) = -2$$
                    <p>Érintőegyenlet:</p>
                    $$y - 1 = \\frac{-2}{2}(x - 2) = -(x - 2) \\quad \\text{vagy} \\quad y = -x + 3$$
                `
            },
            {
                id: "2024-pzh2-b-2",
                year: "2024",
                type: "Pót-ZH",
                title: "2. pót-/javító zárthelyi, β-variáns, 2. feladat (2024. dec. 4.)",
                points: "15 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a $(x(t), y(t)) = (3t^2 - 2t + 1, e^{2t} + 1), \\quad t \\in \\mathbb{R}$ paraméterezéssel megadott görbének a $t_0 = 0$ paraméterértékhez tartozó pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    $$x(0) = 1, \\quad y(0) = e^0 + 1 = 2$$
                    $$\\dot{x}(t) = 6t - 2 \\implies \\dot{x}(0) = -2$$
                    $$\\dot{y}(t) = 2e^{2t} \\implies \\dot{y}(0) = 2$$
                    <p>Érintőegyenlet:</p>
                    $$y - 2 = \\frac{2}{-2}(x - 1) = -(x - 1) \\quad \\text{vagy} \\quad y = -x + 3$$
                `
            },
            {
                id: "2024-ppzh2-2",
                year: "2024",
                type: "Aláíráspótló ZH",
                title: "Aláíráspótló 2. zárthelyi, 2. feladat (2024. dec. 11.)",
                points: "15 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a $(x(t), y(t)) = (t + e^t, t^2 + 3t + 1), \\quad t \\in \\mathbb{R}$ paraméterezéssel megadott görbének a $t_0 = 0$ paraméterértékhez tartozó pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    $$x(0) = 1, \\quad y(0) = 1$$
                    $$\\dot{x}(t) = 1 + e^t \\implies \\dot{x}(0) = 2$$
                    $$\\dot{y}(t) = 2t + 3 \\implies \\dot{y}(0) = 3$$
                    <p>Érintőegyenlet:</p>
                    $$y - 1 = \\frac{3}{2}(x - 1) \\quad \\text{vagy} \\quad y = \\frac{3}{2}x - \\frac{1}{2}$$
                `
            },
            {
                id: "2022-pzh2-a-4",
                year: "2022",
                type: "Pót-ZH",
                title: "2. pót-ZH, α-variáns, 4. feladat (2022. nov. 29.)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg annak az egyenesnek az egyenletét, mely érinti az</p>
                    $$\\begin{cases} x(t) = 2t + \\sin(\\pi t) \\\\ y(t) = 3t + 2\\cos(\\pi t) \\end{cases} \\quad (t \\in \\mathbb{R})$$
                    <p>paraméterezéssel megadott görbét a $t_0 = 1$ paraméterhez tartozó pontban!</p>
                `,
                solutionHtml: `
                    <p>A görbe pontja a $t_0 = 1$ paraméternél [5p.]:</p>
                    $$x(1) = 2 + \\sin \\pi = 2, \\quad y(1) = 3 + 2\\cos \\pi = 1$$
                    <p>A érintő irányvektora [8p.]:</p>
                    $$\\dot{x}(t) = 2 + \\pi\\cos(\\pi t) \\implies \\dot{x}(1) = 2 - \\pi$$
                    $$\\dot{y}(t) = 3 - 2\\pi\\sin(\\pi t) \\implies \\dot{y}(1) = 3$$
                    <p>Az érintő egyenlete [7p.]:</p>
                    $$y - 1 = \\frac{3}{2 - \\pi}(x - 2)$$
                `
            },
            {
                id: "2022-pzh2-b-1",
                year: "2022",
                type: "Pót-ZH",
                title: "2. pót-ZH, β-variáns, 1. feladat (2022. nov. 29.)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg annak az egyenesnek az egyenletét, mely érinti az</p>
                    $$\\begin{cases} x(t) = 2t + 3\\cos(\\pi t) \\\\ y(t) = 3t + 2\\sin(\\pi t) \\end{cases} \\quad (t \\in \\mathbb{R})$$
                    <p>paraméterezéssel megadott görbét a $t_0 = 1$ paraméterhez tartozó pontban!</p>
                `,
                solutionHtml: `
                    <p>A görbe pontja a $t_0 = 1$ paraméternél [5p.]:</p>
                    $$x(1) = 2 + 3\\cos \\pi = -1, \\quad y(1) = 3 + 2\\sin \\pi = 3$$
                    <p>A érintő irányvektora [8p.]:</p>
                    $$\\dot{x}(t) = 2 - 3\\pi\\sin(\\pi t) \\implies \\dot{x}(1) = 2$$
                    $$\\dot{y}(t) = 3 + 2\\pi\\cos(\\pi t) \\implies \\dot{y}(1) = 3 - 2\\pi$$
                    <p>Az érintő egyenlete [7p.]:</p>
                    $$y - 3 = \\frac{3 - 2\\pi}{2}(x + 1)$$
                `
            },

            // ==========================================
            // FELADATGYŰJTEMÉNY (4.9. FEJEZET)
            // ==========================================
            {
                id: "gyujt-4-40",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.9. fejezet, 40. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$x = t + \\sin 4t, \\qquad y = t + \\sin 2t$$
                    <p><strong>(a)</strong> Indokolja meg, hogy a fenti paraméteresen megadott görbének van $y = f(x)$ előállítása a $t_0 = \\frac{\\pi}{8}$ paraméterhez tartozó $x_0 = x(t_0)$ pont egy környezetében!</p>
                    <p><strong>(b)</strong> $f'(x_0) = ? \\quad f''(x_0) = ?$ Van-e lokális szélsőértéke, illetve inflexiója az $f$ függvénynek az $x_0$ pontban?</p>
                    <p><strong>(c)</strong> Írja fel a $t_0$ paraméterű pontban az érintő egyenes egyenletét! (Descartes-koordinátákkal.)</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\dot{x}(t) = 1 + 4\\cos 4t$, így $\\dot{x}\\left(\\frac{\\pi}{8}\\right) = 1 + 4\\cos\\frac{\\pi}{2} = 1 > 0$, és $\\dot{x}(t)$ folytonos, ezért létezik a $t_0 = \\frac{\\pi}{8}$ pontnak egy $\\left(\\frac{\\pi}{8} - \\delta, \\frac{\\pi}{8} + \\delta\\right)$ környezete, ahol $\\dot{x}(t) > 0$. Itt $x(t)$ szigorúan monoton nő, tehát létezik az inverze: $t = t(x)$, és így létezik az $f(x) = y(t(x))$ előállítás.</p>
                    <p><strong>(b)</strong> $\\dot{y}(t) = 1 + 2\\cos 2t$, így $\\dot{y}\\left(\\frac{\\pi}{8}\\right) = 1 + 2\\cos\\frac{\\pi}{4} = 1 + \\sqrt{2}$, valamint $x_0 = x\\left(\\frac{\\pi}{8}\\right) = \\frac{\\pi}{8} + \\sin\\frac{\\pi}{2} = 1 + \\frac{\\pi}{8}$.</p>
                    $$f'(x_0) = \\frac{\\dot{y}(t_0)}{\\dot{x}(t_0)} \\implies f'\\left(1 + \\frac{\\pi}{8}\\right) = \\frac{\\dot{y}(\\pi/8)}{\\dot{x}(\\pi/8)} = \\frac{1 + \\sqrt{2}}{1} = 1 + \\sqrt{2} > 0$$
                    <p>Tehát $f$ lokálisan nő $x_0$-ban (nincs lokális szélsőérték itt).</p>
                    <p>A második deriváltakhoz: $\\ddot{x}(t) = -16\\sin 4t \\implies \\ddot{x}\\left(\\frac{\\pi}{8}\\right) = -16$, és $\\ddot{y}(t) = -4\\sin 2t \\implies \\ddot{y}\\left(\\frac{\\pi}{8}\\right) = -\\frac{4}{\\sqrt{2}} = -2\\sqrt{2}$.</p>
                    $$f''\\left(1 + \\frac{\\pi}{8}\\right) = \\left.\\frac{\\ddot{y}\\dot{x} - \\dot{y}\\ddot{x}}{\\dot{x}^3}\\right|_{t_0} = \\frac{-2\\sqrt{2} \\cdot 1 - (1 + \\sqrt{2})(-16)}{1^3} = 16 + 14\\sqrt{2} > 0$$
                    <p>Nincs $x_0$-ban inflexiós pont, mert nem teljesül a szükséges feltétel ($f''(x_0) \\ne 0$).</p>
                    <p><strong>(c)</strong></p>
                    $$y_e = f(x_0) + f'(x_0)(x - x_0) = y(t_0) + \\frac{\\dot{y}(t_0)}{\\dot{x}(t_0)}(x - x(t_0)) = \\frac{\\pi}{8} + \\frac{1}{\\sqrt{2}} + (1 + \\sqrt{2})\\left(x - \\left(1 + \\frac{\\pi}{8}\\right)\\right)$$
                `
            },

            // ==========================================
            // AI-GENERÁLT GYAKORLÓFELADATOK (10 DB, ZH SZINT)
            // ==========================================
            {
                id: "ai-param-1",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 1. feladat (Polinomiális görbe érintőegyenlete)",
                points: "15 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a $(x(t), y(t)) = (t^2 + 4t - 1, 3t^3 - 2t + 5), \\quad t \\in \\mathbb{R}$ paraméterezéssel megadott görbének a $t_0 = 1$ paraméterértékhez tartozó pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    <p>A görbe pontja a $t_0 = 1$ paraméternél [4p.]:</p>
                    $$x(1) = 1 + 4 - 1 = 4, \\quad y(1) = 3 - 2 + 5 = 6$$
                    <p>A koordinátafüggvények deriváltjai [6p.]:</p>
                    $$\\dot{x}(t) = 2t + 4 \\implies \\dot{x}(1) = 6$$
                    $$\\dot{y}(t) = 9t^2 - 2 \\implies \\dot{y}(1) = 7$$
                    <p>Az érintő egyenlete [5p.]:</p>
                    $$y - 6 = \\frac{7}{6}(x - 4) \\quad \\text{vagy} \\quad y = \\frac{7}{6}x + \\frac{4}{3}$$
                `
            },
            {
                id: "ai-param-2",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 2. feladat (Exponenciális-trigonometrikus görbe érintője)",
                points: "15 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a $(x(t), y(t)) = (e^{3t} + 2t, 4\\cos t + 5\\sin t), \\quad t \\in \\mathbb{R}$ paraméterezéssel megadott görbének a $t_0 = 0$ paraméterértékhez tartozó pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    <p>A görbe pontja a $t_0 = 0$ paraméternél [4p.]:</p>
                    $$x(0) = e^0 + 0 = 1, \\quad y(0) = 4\\cos 0 + 5\\sin 0 = 4$$
                    <p>A koordinátafüggvények deriváltjai [6p.]:</p>
                    $$\\dot{x}(t) = 3e^{3t} + 2 \\implies \\dot{x}(0) = 5$$
                    $$\\dot{y}(t) = -4\\sin t + 5\\cos t \\implies \\dot{y}(0) = 5$$
                    <p>Az érintő egyenlete [5p.]:</p>
                    $$y - 4 = \\frac{5}{5}(x - 1) = x - 1 \\quad \\text{vagy} \\quad y = x + 3$$
                `
            },
            {
                id: "ai-param-3",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 3. feladat (Logaritmikus görbe érintője és normálisa)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Tekintsük az</p>
                    $$\\begin{cases} x(t) = \\ln(2t - 1) + t^2 \\\\ y(t) = 3t - \\frac{2}{t} \\end{cases} \\quad \\left(t > \\frac{1}{2}\\right)$$
                    <p>paraméteres görbét! Írja fel a $t_0 = 1$ paraméterhez tartozó pontban az érintő és a normális egyenletét!</p>
                `,
                solutionHtml: `
                    <p>A görbe pontja $t_0 = 1$-nél [4p.]:</p>
                    $$x(1) = \\ln(1) + 1 = 1, \\quad y(1) = 3 - 2 = 1$$
                    <p>A deriváltak $t_0 = 1$-ben [6p.]:</p>
                    $$\\dot{x}(t) = \\frac{2}{2t - 1} + 2t \\implies \\dot{x}(1) = 2 + 2 = 4$$
                    $$\\dot{y}(t) = 3 + \\frac{2}{t^2} \\implies \\dot{y}(1) = 3 + 2 = 5$$
                    <p>Az érintő egyenlete ($m_e = \\frac{5}{4}$) [4p.]:</p>
                    $$y - 1 = \\frac{5}{4}(x - 1) \\quad \\text{vagy} \\quad y = \\frac{5}{4}x - \\frac{1}{4}$$
                    <p>A normális egyenlete ($m_n = -\\frac{1}{m_e} = -\\frac{4}{5}$) [4p.]:</p>
                    $$y - 1 = -\\frac{4}{5}(x - 1) \\quad \\text{vagy} \\quad y = -\\frac{4}{5}x + \\frac{9}{5}$$
                `
            },
            {
                id: "ai-param-4",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 4. feladat (Trigonometrikus görbe érintője π-s paraméternél)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg annak az egyenesnek az egyenletét, amely érinti az</p>
                    $$\\begin{cases} x(t) = 4\\cos\\left(\\frac{\\pi}{2}t\\right) + t \\\\ y(t) = 3\\sin\\left(\\frac{\\pi}{2}t\\right) + t^2 \\end{cases} \\quad (t \\in \\mathbb{R})$$
                    <p>paraméterezéssel megadott görbét a $t_0 = 1$ paraméterhez tartozó pontban!</p>
                `,
                solutionHtml: `
                    <p>A görbe pontja $t_0 = 1$-nél [5p.]:</p>
                    $$x(1) = 4\\cos\\frac{\\pi}{2} + 1 = 1, \\quad y(1) = 3\\sin\\frac{\\pi}{2} + 1 = 4$$
                    <p>A deriváltak $t_0 = 1$-ben [8p.]:</p>
                    $$\\dot{x}(t) = -2\\pi\\sin\\left(\\frac{\\pi}{2}t\\right) + 1 \\implies \\dot{x}(1) = 1 - 2\\pi$$
                    $$\\dot{y}(t) = \\frac{3\\pi}{2}\\cos\\left(\\frac{\\pi}{2}t\\right) + 2t \\implies \\dot{y}(1) = 2$$
                    <p>Az érintő egyenlete [7p.]:</p>
                    $$y - 4 = \\frac{2}{1 - 2\\pi}(x - 1)$$
                `
            },
            {
                id: "ai-param-5",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 5. feladat (Hiperbolikus görbe érintőegyenlete)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a $(x(t), y(t)) = (3\\operatorname{ch}(2t) + t, 4\\operatorname{sh}(2t) - 3t), \\quad t \\in \\mathbb{R}$ paraméterezéssel megadott görbe $t_0 = 0$ paraméterértékhez tartozó pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    <p>A görbe pontja $t_0 = 0$-ban [4p.]:</p>
                    $$x(0) = 3\\operatorname{ch}(0) + 0 = 3, \\quad y(0) = 4\\operatorname{sh}(0) - 0 = 0$$
                    <p>A deriváltak [6p.]:</p>
                    $$\\dot{x}(t) = 6\\operatorname{sh}(2t) + 1 \\implies \\dot{x}(0) = 1$$
                    $$\\dot{y}(t) = 8\\operatorname{ch}(2t) - 3 \\implies \\dot{y}(0) = 5$$
                    <p>Az érintő egyenlete [6p.]:</p>
                    $$y - 0 = \\frac{5}{1}(x - 3) \\quad \\text{vagy} \\quad y = 5x - 15$$
                `
            },
            {
                id: "ai-param-6",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 6. feladat (Adott koordinátájú ponthoz tartozó érintő)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Adja meg a</p>
                    $$\\begin{cases} x(t) = t^3 - 3t + 3 \\\\ y(t) = t^2 + 4t - 1 \\end{cases} \\quad (t \\in \\mathbb{R})$$
                    <p>paraméterezéssel megadott görbének a $P(1, 4)$ pontjában húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    <p>Először keressük meg a $P(1, 4)$ ponthoz tartozó $t_0$ paramétert [6p.]:</p>
                    $$y(t) = 4 \\iff t^2 + 4t - 5 = 0 \\iff (t - 1)(t + 5) = 0 \\implies t_1 = 1, \\; t_2 = -5$$
                    <p>Ellenőrizzük $x(t)$-t: $x(1) = 1 - 3 + 3 = 1$ (megfelel), míg $x(-5) = -125 + 15 + 3 = -107 \\ne 1$. Tehát $t_0 = 1$.</p>
                    <p>Az érintő irányvektora $t_0 = 1$-ben [6p.]:</p>
                    $$\\dot{x}(t) = 3t^2 - 3 \\implies \\dot{x}(1) = 0$$
                    $$\\dot{y}(t) = 2t + 4 \\implies \\dot{y}(1) = 6$$
                    <p>Mivel $\\dot{x}(1) = 0$ és $\\dot{y}(1) = 6 \\ne 0$, az érintő párhuzamos az $y$-tengellyel (függőleges érintő), így egyenlete [6p.]:</p>
                    $$x = 1$$
                `
            },
            {
                id: "ai-param-7",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 7. feladat (Vízszintes és függőleges érintők keresése)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg a</p>
                    $$\\begin{cases} x(t) = t^2 - 4t + 1 \\\\ y(t) = t^3 - 3t + 2 \\end{cases} \\quad (t \\in \\mathbb{R})$$
                    <p>paraméterezéssel megadott görbe összes olyan pontját, amelyben a görbe érintője párhuzamos az $x$-tengellyel, illetve az $y$-tengellyel! Írja fel ezeknek az érintőknek az egyenleteit is!</p>
                `,
                solutionHtml: `
                    <p>Számítsuk ki a deriváltakat: $\\dot{x}(t) = 2t - 4$ és $\\dot{y}(t) = 3t^2 - 3 = 3(t - 1)(t + 1)$. Látható, hogy $\\dot{x}(t)$ és $\\dot{y}(t)$ sehol nem tűnik el egyszerre, így a görbe mindenütt reguláris [4p.].</p>
                    <p><strong>1. Az $x$-tengellyel párhuzamos (vízszintes) érintők:</strong> $\\dot{y}(t) = 0 \\iff t_1 = 1$ vagy $t_2 = -1$ [8p.].</p>
                    <ul>
                        <li>$t_1 = 1$-nél a pont: $(x(1), y(1)) = (-2, 0)$, az érintő egyenlete: $y = 0$.</li>
                        <li>$t_2 = -1$-nél a pont: $(x(-1), y(-1)) = (6, 4)$, az érintő egyenlete: $y = 4$.</li>
                    </ul>
                    <p><strong>2. Az $y$-tengellyel párhuzamos (függőleges) érintő:</strong> $\\dot{x}(t) = 0 \\iff t_3 = 2$ [8p.].</p>
                    <ul>
                        <li>$t_3 = 2$-nél a pont: $(x(2), y(2)) = (-3, 4)$, az érintő egyenlete: $x = -3$.</li>
                    </ul>
                `
            },
            {
                id: "ai-param-8",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 8. feladat (Ciklois érintője és normálisa)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Tekintsük a ciklois</p>
                    $$\\begin{cases} x(t) = 2(t - \\sin t) \\\\ y(t) = 2(1 - \\cos t) \\end{cases} \\quad (t \\in (0, 2\\pi))$$
                    <p>paraméteres egyenletét! Adja meg a $t_0 = \\frac{\\pi}{2}$ paraméterhez tartozó pontban az érintő egyenletét!</p>
                `,
                solutionHtml: `
                    <p>A görbe pontja $t_0 = \\frac{\\pi}{2}$-ben [5p.]:</p>
                    $$x\\left(\\frac{\\pi}{2}\\right) = 2\\left(\\frac{\\pi}{2} - 1\\right) = \\pi - 2, \\quad y\\left(\\frac{\\pi}{2}\\right) = 2(1 - 0) = 2$$
                    <p>A deriváltak $t_0 = \\frac{\\pi}{2}$-ben [7p.]:</p>
                    $$\\dot{x}(t) = 2(1 - \\cos t) \\implies \\dot{x}\\left(\\frac{\\pi}{2}\\right) = 2(1 - 0) = 2$$
                    $$\\dot{y}(t) = 2\\sin t \\implies \\dot{y}\\left(\\frac{\\pi}{2}\\right) = 2 \\cdot 1 = 2$$
                    <p>Az érintő meredeksége $m = \\frac{2}{2} = 1$, egyenlete [6p.]:</p>
                    $$y - 2 = 1 \\cdot (x - (\\pi - 2)) \\quad \\text{vagy} \\quad y = x - \\pi + 4$$
                `
            },
            {
                id: "ai-param-9",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 9. feladat (Lokális y = f(x) előállítás, f'(x₀) és f''(x₀))",
                points: "22 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen</p>
                    $$x(t) = e^{2t} + t, \\qquad y(t) = e^{3t} - 2t \\quad (t \\in \\mathbb{R})$$
                    <p><strong>(a)</strong> Indokolja meg, hogy a görbének létezik $y = f(x)$ előállítása a $t_0 = 0$ paraméterhez tartozó $x_0 = x(0)$ pont egy környezetében!</p>
                    <p><strong>(b)</strong> Határozza meg $f'(x_0)$ és $f''(x_0)$ értékét, valamint a $t_0 = 0$-hoz tartozó érintő egyenletét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\dot{x}(t) = 2e^{2t} + 1 > 0$ minden $t \\in \\mathbb{R}$-re, így $x(t)$ szigorúan monoton növő és differenciálható $\\mathbb{R}$-en, tehát invertálható ($t = t(x)$), amivel $y = y(t(x)) = f(x)$ globálisan is létezik (így $x_0 = x(0) = 1$ környezetében is) [6p.].</p>
                    <p><strong>(b)</strong> Számoljuk ki a deriváltakat $t_0 = 0$-ban ($x_0 = 1, y(0) = 1$):</p>
                    $$\\dot{x}(0) = 3, \\quad \\ddot{x}(t) = 4e^{2t} \\implies \\ddot{x}(0) = 4$$
                    $$\\dot{y}(t) = 3e^{3t} - 2 \\implies \\dot{y}(0) = 1, \\quad \\ddot{y}(t) = 9e^{3t} \\implies \\ddot{y}(0) = 9$$
                    <p>Az első és második derivált $x_0 = 1$-ben [10p.]:</p>
                    $$f'(1) = \\frac{\\dot{y}(0)}{\\dot{x}(0)} = \\frac{1}{3}$$
                    $$f''(1) = \\frac{\\ddot{y}(0)\\dot{x}(0) - \\dot{y}(0)\\ddot{x}(0)}{(\\dot{x}(0))^3} = \\frac{9 \\cdot 3 - 1 \\cdot 4}{3^3} = \\frac{23}{27}$$
                    <p>Az érintő egyenlete [6p.]:</p>
                    $$y - 1 = \\frac{1}{3}(x - 1) \\quad \\text{vagy} \\quad y = \\frac{1}{3}x + \\frac{2}{3}$$
                `
            },
            {
                id: "ai-param-10",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 10. feladat (IMSC: Inflexiós pont és érintő paraméteres görbén)",
                points: "12 pont",
                imsc: true,
                statementHtml: `
                    <p>Tekintsük a</p>
                    $$\\begin{cases} x(t) = t + \\operatorname{arctg} t \\\\ y(t) = t - \\operatorname{arctg} t \\end{cases} \\quad (t \\in \\mathbb{R})$$
                    <p>paraméterezéssel megadott görbét!</p>
                    <p><strong>(a)</strong> Igazolja, hogy a görbe az $y = f(x)$ függvény grafikonja, és határozza meg $f'(x)$ és $f''(x)$ értékét a $t$ paraméter függvényében!</p>
                    <p><strong>(b)</strong> Határozza meg $f$ inflexiós pontját, és írja fel az itt húzható érintő egyenletét!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $\\dot{x}(t) = 1 + \\frac{1}{1 + t^2} = \\frac{2 + t^2}{1 + t^2} > 0$, és $\\lim_{t \\to \\pm\\infty} x(t) = \\pm\\infty$, így $x: \\mathbb{R} \\to \\mathbb{R}$ bijektív és inverze differenciálható, tehát létezik az $y = f(x)$ alak.</p>
                    <p>Deriváltak: $\\dot{y}(t) = 1 - \\frac{1}{1 + t^2} = \\frac{t^2}{1 + t^2}$, $\\ddot{x}(t) = -\\frac{2t}{(1 + t^2)^2}$, $\\ddot{y}(t) = \\frac{2t}{(1 + t^2)^2}$.</p>
                    $$f'(x(t)) = \\frac{\\dot{y}(t)}{\\dot{x}(t)} = \\frac{t^2}{2 + t^2}$$
                    $$f''(x(t)) = \\frac{\\ddot{y}\\dot{x} - \\dot{y}\\ddot{x}}{\\dot{x}^3} = \\frac{\\frac{2t}{(1+t^2)^2} \\cdot \\frac{2+t^2}{1+t^2} - \\frac{t^2}{1+t^2} \\cdot \\left(-\\frac{2t}{(1+t^2)^2}\\right)}{\\left(\\frac{2+t^2}{1+t^2}\\right)^3} = \\frac{4t}{(2 + t^2)^3}$$
                    <p><strong>(b)</strong> Mivel $f''(x(t)) = \\frac{4t}{(2 + t^2)^3}$ a $t_0 = 0$ helyen előjelet vált ($t < 0$-ra negatív, $t > 0$-ra pozitív), az inflexiós pont a $t_0 = 0$-hoz tartozó $(x(0), y(0)) = (0, 0)$ pont.</p>
                    <p>Itt $f'(0) = 0$, így az inflexiós érintő egyenlete: $\\mathbf{y = 0}$.</p>
                `
            }
        // ...
    ],

    szelsoertek_szamitas: [
        {
                id: "2022-pzh2-a-imsc",
                year: "2022",
                type: "Pót-ZH",
                title: "2. pót-ZH, α- és β-variáns, IMSC feladat (2022. nov. 29.)",
                points: "8 pont",
                imsc: true,
                statementHtml: `
                    <p>Két egymást merőlegesen metsző folyosó szélessége 216 centiméter, illetve 125 centiméter. Mekkora az a leghosszabb létra, amelyet (vízszintes helyzetben) az egyik folyosóról a másikra át lehet vinni?</p>
                `,
                solutionHtml: `
                    <p>A belső sarokhoz illesztett, a falakkal $\\alpha \\in \\left]0, \\frac{\\pi}{2}\\right[$ szöget bezáró szakasz hosszának minimumát keressük:</p>
                    $$f(\\alpha) = a + b = \\frac{125}{\\cos \\alpha} + \\frac{216}{\\sin \\alpha}$$
                    $$f'(\\alpha) = \\frac{125\\sin \\alpha}{\\cos^2 \\alpha} - \\frac{216\\cos \\alpha}{\\sin^2 \\alpha} = \\frac{125\\operatorname{tg}^3 \\alpha - 216}{\\sin^2 \\alpha / \\cos \\alpha} = 0 \\iff \\operatorname{tg} \\alpha = \\sqrt[3]{\\frac{216}{125}} = \\frac{6}{5}$$
                    <p>Ha $\\operatorname{tg} \\alpha < \\frac{6}{5}$, akkor $f'(\\alpha) < 0$ ($f$ szigorúan csökken), ha $\\operatorname{tg} \\alpha > \\frac{6}{5}$, akkor $f'(\\alpha) > 0$ ($f$ szigorúan nő), tehát $\\operatorname{tg} \\alpha = \\frac{6}{5}$ helyen globális minimum van.</p>
                    <p>Ekkor $\\frac{1}{\\cos^2 \\alpha} = 1 + \\operatorname{tg}^2 \\alpha = 1 + \\frac{36}{25} = \\frac{61}{25} \\implies a = 125\\sqrt{\\frac{61}{25}} = 25\\sqrt{61}$, valamint $\\frac{1}{\\sin^2 \\alpha} = 1 + \\frac{25}{36} = \\frac{61}{36} \\implies b = 216\\sqrt{\\frac{61}{36}} = 36\\sqrt{61}$.</p>
                    <p>A leghosszabb átvihető létra hossza: $f(\\alpha) = 25\\sqrt{61} + 36\\sqrt{61} = \\mathbf{61\\sqrt{61}\\text{ cm}}$.</p>
                `
            },
            {
                id: "2021-zh2-a-imsc",
                year: "2021",
                type: "Zárthelyi",
                title: "2. zárthelyi, α- és β-variáns, IMSC feladat (2021. nov. 18.)",
                points: "8 pont",
                imsc: true,
                statementHtml: `
                    <p>Olajat szeretnénk egy alul henger, felül félgömb alakú flakonba önteni, amihez összesen $30\\text{ dm}^2$ felületre elegendő műanyag áll rendelkezésre. Mekkora legyen a henger alapkörének sugara, hogy a lehető legtöbb olaj férjen a flakonba?</p>
                `,
                solutionHtml: `
                    <p>Legyen $r$ a henger sugara és $h$ a magassága! Ekkor a flakon térfogata, illetve felülete:</p>
                    $$V = r^2\\pi h + \\frac{2}{3}r^3\\pi, \\qquad A = r^2\\pi + 2rh\\pi + 2r^2\\pi = 3r^2\\pi + 2rh\\pi$$
                    <p>Mivel $A = 30\\text{ dm}^2$ ismert, a második egyenletből kifejezve $h$-t és beírva az elsőbe:</p>
                    $$V(r) = r^2\\pi \\cdot \\frac{A - 3r^2\\pi}{2r\\pi} + \\frac{2}{3}r^3\\pi = \\frac{Ar - 3r^3\\pi}{2} + \\frac{2}{3}r^3\\pi$$
                    <p>Deriválva:</p>
                    $$V'(r) = \\frac{A}{2} - \\frac{9r^2\\pi}{2} + 2r^2\\pi = \\frac{A}{2} - \\frac{5r^2\\pi}{2} = 0 \\implies r_0 = \\sqrt{\\frac{A}{5\\pi}} = \\sqrt{\\frac{6}{\\pi}}\\text{ dm}$$
                    <p>Mivel $V'(r) > 0$ ha $r < r_0$, és $V'(r) < 0$ ha $r > r_0$, a függvénynek valóban maximuma van az $r_0 = \\mathbf{\\sqrt{\\frac{6}{\\pi}}\\text{ dm}}$ helyen.</p>
                `
            },

            // ==========================================
            // FELADATGYŰJTEMÉNY (4.6. ÉS 4.7. FEJEZET)
            // ==========================================
            {
                id: "gyujt-4-27",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 27. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = (x - 3)^3 (x + 5)^4$</p>
                    <p><strong>(a)</strong> Adja meg azokat a legbővebb intervallumokat, melyeken a függvény szigorúan monoton!</p>
                    <p><strong>(b)</strong> Hol van lokális szélsőértéke?</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong></p>
                    $$f'(x) = 3(x - 3)^2(x + 5)^4 + (x - 3)^3 \\cdot 4(x + 5)^3 = (x - 3)^2(x + 5)^3(7x + 3)$$
                    <p>A derivált előjele az egyes intervallumokon:</p>
                    <ul>
                        <li>$(-\\infty, -5)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                        <li>$x = -5$: $f'(-5) = 0$</li>
                        <li>$\\left(-5, -\\frac{3}{7}\\right)$: $f'(x) < 0$ ($f$ szigorúan csökken)</li>
                        <li>$x = -\\frac{3}{7}$: $f'\\left(-\\frac{3}{7}\\right) = 0$</li>
                        <li>$\\left(-\\frac{3}{7}, 3\\right)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                        <li>$x = 3$: $f'(3) = 0$</li>
                        <li>$(3, +\\infty)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                    </ul>
                    <p>Mivel $f$ folytonos a végpontokban is, a legbővebb szigorúan monoton intervallumok: $f$ <strong>szigorúan monoton nő</strong> a $(-\\infty, -5]$ és a $\\left[-\\frac{3}{7}, +\\infty\\right)$ intervallumokon, és <strong>szigorúan monoton csökken</strong> a $\\left[-5, -\\frac{3}{7}\\right]$ intervallumon.</p>
                    <p><strong>(b)</strong></p>
                    <ul>
                        <li>$x = -5$-ben <strong>lokális maximum</strong> van, mert $f$ növekvőből csökkenőbe megy át ($f(-5) = 0$).</li>
                        <li>$x = -\\frac{3}{7}$-ben <strong>lokális minimum</strong> van, mert $f$ csökkenőből növekvőbe változik.</li>
                    </ul>
                `
            },
            {
                id: "gyujt-4-29",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.6. fejezet, 29. feladat",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x e^{-3x}$</p>
                    <p>Hol monoton növő, illetve csökkenő az $f$ függvény? Hol van lokális szélsőértéke?</p>
                `,
                solutionHtml: `
                    $$f'(x) = 1 \\cdot e^{-3x} + x e^{-3x}(-3) = (1 - 3x)e^{-3x} = 0 \\iff x = \\frac{1}{3}$$
                    <p>Mivel $e^{-3x} > 0$ minden $x \\in \\mathbb{R}$-re:</p>
                    <ul>
                        <li>Ha $x < \\frac{1}{3}$, akkor $f'(x) > 0$, így $f$ szigorúan monoton nő a $\\left(-\\infty, \\frac{1}{3}\\right]$ intervallumon.</li>
                        <li>Ha $x > \\frac{1}{3}$, akkor $f'(x) < 0$, így $f$ szigorúan monoton csökken a $\\left[\\frac{1}{3}, +\\infty\\right)$ intervallumon.</li>
                    </ul>
                    <p>Ezért az $x = \\frac{1}{3}$ helyen <strong>lokális maximuma</strong> van, melynek értéke $f\\left(\\frac{1}{3}\\right) = \\frac{1}{3}e^{-1}$.</p>
                `
            },
            {
                id: "gyujt-4-36",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.7. fejezet, 36. feladat (Abszolút szélsőérték)",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x^3 + \\frac{48}{x^2}$</p>
                    <p><strong>(a)</strong> Végezzen függvényvizsgálatot és vázlatosan ábrázolja a függvényt!</p>
                    <p><strong>(b)</strong> Beszélhetünk-e a függvény maximumáról illetve minimumáról az $[1, 3]$ intervallumon? Ha igen, akkor mennyi ezek értéke?</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> $D_f = \\mathbb{R} \\setminus \\{0\\}$. Határértékek: $\\lim_{x \\to 0} \\left(x^3 + \\frac{48}{x^2}\\right) = +\\infty$, $\\lim_{x \\to +\\infty} f(x) = +\\infty$, $\\lim_{x \\to -\\infty} f(x) = -\\infty$. Nem páros, nem páratlan, nem periodikus.</p>
                    <p>Nullahely: $f(x) = \\frac{x^5 + 48}{x^2} = 0 \\iff x = \\sqrt[5]{-48}$.</p>
                    $$f'(x) = 3x^2 - \\frac{96}{x^3} = \\frac{3(x^5 - 32)}{x^3} = 0 \\iff x = 2$$
                    <ul>
                        <li>$(-\\infty, 0)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                        <li>$x = 0$: szakadási hely</li>
                        <li>$(0, 2)$: $f'(x) < 0$ ($f$ szigorúan csökken)</li>
                        <li>$x = 2$: $f'(2) = 0$, <strong>lokális minimum</strong>, $f(2) = 20$</li>
                        <li>$(2, +\\infty)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                    </ul>
                    $$f''(x) = 6x + \\frac{288}{x^4} = \\frac{6(x^5 + 48)}{x^4} = 0 \\iff x = \\sqrt[5]{-48}$$
                    <p>$(-\\infty, \\sqrt[5]{-48})$-on konkáv, $x = \\sqrt[5]{-48}$-ban inflexiós pont ($f(\\sqrt[5]{-48}) = 0$), $(\\sqrt[5]{-48}, 0)$-n és $(0, +\\infty)$-n konvex.</p>
                    <p><strong>(b)</strong> Mivel $f$ folytonos a korlátos és zárt $[1, 3]$ intervallumon, Weierstrass II. tétele értelmében létezik abszolút minimuma és maximuma is. Mivel $f$ az intervallumon mindenütt deriválható, a szóbajöhető pontok a lokális szélsőérték ($x = 2$) és az intervallum végpontjai ($x = 1, x = 3$):</p>
                    $$f(1) = 1 + 48 = 49, \\qquad f(2) = 8 + 12 = 20, \\qquad f(3) = 27 + \\frac{48}{9} = 32\\frac{1}{3}$$
                    <p>Így $\\min_{x \\in [1, 3]} f(x) = \\mathbf{20}$ és $\\max_{x \\in [1, 3]} f(x) = \\mathbf{49}$.</p>
                `
            },
            {
                id: "gyujt-4-37",
                year: "Gyűjtemény",
                type: "Feladatgyűjtemény",
                title: "Feladatgyűjtemény – 4.7. fejezet, 37. feladat (Abszolút szélsőérték)",
                points: "Gyakorló",
                imsc: false,
                statementHtml: `
                    <p>$f(x) = x^2 e^{-3x}$</p>
                    <p>Van-e minimuma, illetve maximuma az $f$ függvénynek a $[0, 1]$ intervallumon? (Indokoljon!) Ha igen, határozza meg!</p>
                `,
                solutionHtml: `
                    <p><em>(A részletes indoklás AI által kiegészítve.)</em></p>
                    <p>Mivel $f$ elemi függvények szorzata, így folytonos a korlátos és zárt $[0, 1]$ intervallumon, ezért Weierstrass II. tétele alapján <strong>van</strong> abszolút minimuma és abszolút maximuma is az intervallumon.</p>
                    <p>Deriválva:</p>
                    $$f'(x) = 2x e^{-3x} + x^2 e^{-3x}(-3) = x e^{-3x}(2 - 3x) = 0 \\iff x = 0 \\quad \\text{vagy} \\quad x = \\frac{2}{3}$$
                    <p>A $[0, 1]$ intervallumba eső kritikus pont ($x = \\frac{2}{3}$) és a végpontok ($x = 0, x = 1$) függvényértékeinek összehasonlításával:</p>
                    $$f(0) = 0, \\qquad f\\left(\\frac{2}{3}\\right) = \\frac{4}{9}e^{-2} \\approx 0,0601, \\qquad f(1) = e^{-3} \\approx 0,0498$$
                    <p>Mivel $\\frac{4}{9}e^{-2} = \\frac{4e}{9}e^{-3} > e^{-3} > 0$ (hiszen $4e > 10 > 9$), ezért:</p>
                    $$\\min_{x \\in [0, 1]} f(x) = f(0) = \\mathbf{0}, \\qquad \\max_{x \\in [0, 1]} f(x) = f\\left(\\frac{2}{3}\\right) = \\mathbf{\\frac{4}{9}e^{-2}}$$
                `
            },

            // ==========================================
            // AI-GENERÁLT GYAKORLÓFELADATOK (10 DB, ZH SZINT)
            // ==========================================
            {
                id: "ai-extr-1",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 1. feladat (Polinom monotonitása és lokális szélsőértékei)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = (x - 2)^4 (x + 3)^3$ ($x \\in \\mathbb{R}$).</p>
                    <p><strong>(a)</strong> Adja meg azokat a legbővebb intervallumokat, amelyeken $f$ szigorúan monoton!</p>
                    <p><strong>(b)</strong> Határozza meg $f$ összes lokális szélsőértékhelyét és azok típusát (minimum vagy maximum)!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Számítsuk ki az első deriváltat [6p.]:</p>
                    $$f'(x) = 4(x - 2)^3(x + 3)^3 + (x - 2)^4 \\cdot 3(x + 3)^2 = (x - 2)^3(x + 3)^2(4x + 12 + 3x - 6) = (x - 2)^3(x + 3)^2(7x + 6)$$
                    <p>A derivált előjele az egyes intervallumokon ($x = -3$, $x = -\\frac{6}{7}$, $x = 2$ zérushelyek mellett) [6p.]:</p>
                    <ul>
                        <li>$(-\\infty, -3)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                        <li>$\\left(-3, -\\frac{6}{7}\\right)$: $f'(x) > 0$ ($f$ szigorúan nő; az $x = -3$ csak teraszpont!)</li>
                        <li>$\\left(-\\frac{6}{7}, 2\\right)$: $f'(x) < 0$ ($f$ szigorúan csökken)</li>
                        <li>$(2, +\\infty)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                    </ul>
                    <p>Mivel $f$ folytonos $\\mathbb{R}$-en, $f$ <strong>szigorúan monoton nő</strong> a $\\left(-\\infty, -\\frac{6}{7}\\right]$ és a $[2, +\\infty)$ intervallumokon, valamint <strong>szigorúan monoton csökken</strong> a $\\left[-\\frac{6}{7}, 2\\right]$ intervallumon.</p>
                    <p><strong>(b)</strong> Az előjelváltások alapján [4p.]:</p>
                    <ul>
                        <li>$x = -\\frac{6}{7}$-ben <strong>lokális maximum</strong> van.</li>
                        <li>$x = 2$-ben <strong>lokális minimum</strong> van ($f(2) = 0$).</li>
                        <li>$x = -3$-ban nincs szélsőérték (inflexiós teraszpont).</li>
                    </ul>
                `
            },
            {
                id: "ai-extr-2",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 2. feladat (Exponenciális szorzatfüggvény szélsőértéke)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = (x^2 - 3) e^{-x}$ ($x \\in \\mathbb{R}$).</p>
                    <p><strong>(a)</strong> Adja meg a függvény szigorúan monoton intervallumait!</p>
                    <p><strong>(b)</strong> Határozza meg a lokális szélsőértékhelyeket és a szélsőértékeket!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Deriváljuk a függvényt [6p.]:</p>
                    $$f'(x) = 2x e^{-x} - (x^2 - 3)e^{-x} = (-x^2 + 2x + 3)e^{-x} = -(x - 3)(x + 1)e^{-x}$$
                    <p>Mivel $e^{-x} > 0$ minden $x \\in \\mathbb{R}$-re, $f'(x)$ előjelét a $-(x - 3)(x + 1)$ parabola határozza meg [5p.]:</p>
                    <ul>
                        <li>$(-\\infty, -1)$: $f'(x) < 0$ ($f$ szigorúan csökken)</li>
                        <li>$(-1, 3)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                        <li>$(3, +\\infty)$: $f'(x) < 0$ ($f$ szigorúan csökken)</li>
                    </ul>
                    <p>A legbővebb szigorúan monoton intervallumok: csökken $(-\\infty, -1]$-en és $[3, +\\infty)$-en, nő $[-1, 3]$-on.</p>
                    <p><strong>(b)</strong> Lokális szélsőértékek [5p.]:</p>
                    <ul>
                        <li>$x = -1$-ben <strong>lokális minimum</strong> van, értéke $f(-1) = -2e$.</li>
                        <li>$x = 3$-ban <strong>lokális maximum</strong> van, értéke $f(3) = 6e^{-3}$.</li>
                    </ul>
                `
            },
            {
                id: "ai-extr-3",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 3. feladat (Abszolút szélsőérték zárt intervallumon)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Tekintsük az $f(x) = x^3 - 6x^2 + 9x + 2$ függvényt a $[0, 5]$ zárt intervallumon!</p>
                    <p><strong>(a)</strong> Indokolja meg, hogy $f$-nek létezik abszolút minimuma és abszolút maximuma a $[0, 5]$ intervallumon!</p>
                    <p><strong>(b)</strong> Határozza meg $\\min_{x \\in [0, 5]} f(x)$ és $\\max_{x \\in [0, 5]} f(x)$ értékét, valamint a felvételi helyeket!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Mivel $f$ polinom, folytonos a korlátos és zárt $[0, 5]$ intervallumon, így Weierstrass II. tétele szerint biztosan felveszi az abszolút minimumát és maximumát ezen az intervallumon [4p.].</p>
                    <p><strong>(b)</strong> Keressük meg a $(0, 5)$ nyílt intervallumba eső kritikus pontokat [6p.]:</p>
                    $$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3) = 0 \\iff x_1 = 1, \\; x_2 = 3$$
                    <p>Mindkét stacionárius pont beleesik a $[0, 5]$ intervallumba. Számítsuk ki a függvényértékeket a kritikus pontokban és a végpontokban [8p.]:</p>
                    <ul>
                        <li>$f(0) = 2$</li>
                        <li>$f(1) = 1 - 6 + 9 + 2 = 6$</li>
                        <li>$f(3) = 27 - 54 + 27 + 2 = 2$</li>
                        <li>$f(5) = 125 - 150 + 45 + 2 = 22$</li>
                    </ul>
                    <p>Összehasonlítva az értékeket: $\\min_{x \\in [0, 5]} f(x) = \\mathbf{2}$ (amelyet $x = 0$-ban és $x = 3$-ban is felvesz), valamint $\\max_{x \\in [0, 5]} f(x) = \\mathbf{22}$ (amelyet $x = 5$-ben vesz fel).</p>
                `
            },
            {
                id: "ai-extr-4",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 4. feladat (Logaritmikus függvény abszolút szélsőértéke)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Van-e abszolút minimuma és abszolút maximuma az</p>
                    $$f(x) = x - 2\\ln x$$
                    <p>függvénynek az $[1, e^2]$ intervallumon? (Indokoljon!) Ha igen, határozza meg ezeket az értékeket!</p>
                `,
                solutionHtml: `
                    <p>Az $f$ függvény elemi függvények különbsége, értelmezési tartománya $(0, +\\infty)$, így folytonos a korlátos és zárt $[1, e^2]$ intervallumon. Weierstrass II. tétele értelmében <strong>létezik</strong> abszolút minimuma és maximuma is [4p.].</p>
                    <p>Deriválva [6p.]:</p>
                    $$f'(x) = 1 - \\frac{2}{x} = \\frac{x - 2}{x} = 0 \\iff x = 2 \\in [1, e^2]$$
                    <p>A függvényértékek a végpontokban és a stacionárius pontban [8p.]:</p>
                    $$f(1) = 1 - 2\\ln 1 = 1, \\qquad f(2) = 2 - 2\\ln 2, \\qquad f(e^2) = e^2 - 4$$
                    <p>Mivel $2 < e < 3$, ezért $0 < \\ln 2 < 1$, így $0 < 2 - 2\\ln 2 < 1$, továbbá $e^2 > 7$, tehát $e^2 - 4 > 3 > 1$. Így:</p>
                    $$\\min_{x \\in [1, e^2]} f(x) = f(2) = \\mathbf{2 - 2\\ln 2}, \\qquad \\max_{x \\in [1, e^2]} f(x) = f(e^2) = \\mathbf{e^2 - 4}$$
                `
            },
            {
                id: "ai-extr-5",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 5. feladat (Racionális függvény lokális szélsőértékei)",
                points: "16 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg az</p>
                    $$f(x) = \\frac{x^2 + 3}{x - 1}$$
                    <p>függvény értelmezési tartományát, szigorúan monoton intervallumait és lokális szélsőértékeit!</p>
                `,
                solutionHtml: `
                    <p>Értelmezési tartomány: $D_f = \\mathbb{R} \\setminus \\{1\\}$ [2p.].</p>
                    <p>Deriváljuk hányadosszabállyal [6p.]:</p>
                    $$f'(x) = \\frac{2x(x - 1) - (x^2 + 3) \\cdot 1}{(x - 1)^2} = \\frac{x^2 - 2x - 3}{(x - 1)^2} = \\frac{(x - 3)(x + 1)}{(x - 1)^2}$$
                    <p>A nevező mindig pozitív ($x \\ne 1$), így $f'(x)$ előjelét a $(x - 3)(x + 1)$ számláló adja [4p.]:</p>
                    <ul>
                        <li>$(-\\infty, -1)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                        <li>$(-1, 1)$: $f'(x) < 0$ ($f$ szigorúan csökken)</li>
                        <li>$(1, 3)$: $f'(x) < 0$ ($f$ szigorúan csökken)</li>
                        <li>$(3, +\\infty)$: $f'(x) > 0$ ($f$ szigorúan nő)</li>
                    </ul>
                    <p>Lokális szélsőértékek [4p.]:</p>
                    <ul>
                        <li>$x = -1$-ben <strong>lokális maximum</strong> van, értéke $f(-1) = \\frac{4}{-2} = -2$.</li>
                        <li>$x = 3$-ban <strong>lokális minimum</strong> van, értéke $f(3) = \\frac{12}{2} = 6$.</li>
                    </ul>
                `
            },
            {
                id: "ai-extr-6",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 6. feladat (Nem differenciálható pont vizsgálata szélsőértékre)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Legyen $f(x) = \\sqrt[3]{(x - 1)^2} \\cdot (x - 4)$ ($x \\in \\mathbb{R}$).</p>
                    <p><strong>(a)</strong> Hol differenciálható az $f$ függvény, és mennyi ott a deriváltja?</p>
                    <p><strong>(b)</strong> Határozza meg $f$ lokális szélsőértékhelyeit és azok típusát!</p>
                `,
                solutionHtml: `
                    <p><strong>(a)</strong> Írjuk fel hatványalakban: $f(x) = (x - 1)^{2/3}(x - 4)$. Ez $x \\ne 1$ esetén mindenütt differenciálható [6p.]:</p>
                    $$f'(x) = \\frac{2}{3}(x - 1)^{-1/3}(x - 4) + (x - 1)^{2/3} = \\frac{2(x - 4) + 3(x - 1)}{3\\sqrt[3]{x - 1}} = \\frac{5x - 11}{3\\sqrt[3]{x - 1}}$$
                    <p>Az $x = 1$ helyen $\\lim_{x \\to 1^\\pm} \\frac{f(x) - f(1)}{x - 1} = \\lim_{x \\to 1^\\pm} \\frac{x - 4}{\\sqrt[3]{x - 1}} = \\mp\\infty$, tehát $x = 1$-ben nem differenciálható (csúcspont).</p>
                    <p><strong>(b)</strong> A kritikus pontok: $x_1 = 1$ (nem differenciálható) és $x_2 = \\frac{11}{5}$ ($f'(x_2) = 0$) [12p.]:</p>
                    <ul>
                        <li>$(-\\infty, 1)$: számláló negatív, nevező negatív $\\implies f'(x) > 0$ ($f$ szigorúan nő).</li>
                        <li>$\\left(1, \\frac{11}{5}\\right)$: számláló negatív, nevező pozitív $\\implies f'(x) < 0$ ($f$ szigorúan csökken).</li>
                        <li>$\\left(\\frac{11}{5}, +\\infty\\right)$: számláló pozitív, nevező pozitív $\\implies f'(x) > 0$ ($f$ szigorúan nő).</li>
                    </ul>
                    <p>Mivel $f$ folytonos $\\mathbb{R}$-en, $x = 1$-ben <strong>lokális maximum</strong> van ($f(1) = 0$), míg $x = \\frac{11}{5}$-ben <strong>lokális minimum</strong> van ($f(11/5) = -\\frac{9}{5}\\sqrt[3]{\\frac{36}{25}}$).</p>
                `
            },
            {
                id: "ai-extr-7",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 7. feladat (Trigonometrikus függvény szélsőértékei [0, 2π]-n)",
                points: "18 pont",
                imsc: false,
                statementHtml: `
                    <p>Határozza meg az $f(x) = x - 2\\sin x$ függvény abszolút minimumát és abszolút maximumát a $[0, 2\\pi]$ zárt intervallumon!</p>
                `,
                solutionHtml: `
                    <p>Mivel $f$ folytonos a korlátos és zárt $[0, 2\\pi]$ intervallumon, létezik abszolút minimuma és maximuma [3p.].</p>
                    <p>Deriváljuk a függvényt [6p.]:</p>
                    $$f'(x) = 1 - 2\\cos x = 0 \\iff \\cos x = \\frac{1}{2}$$
                    <p>A $[0, 2\\pi]$ intervallumban két megoldás van: $x_1 = \\frac{\\pi}{3}$ és $x_2 = \\frac{5\\pi}{3}$.</p>
                    <p>Számoljuk ki a függvényértékeket a kritikus pontokban és a végpontokban [9p.]:</p>
                    <ul>
                        <li>$f(0) = 0$</li>
                        <li>$f\\left(\\frac{\\pi}{3}\\right) = \\frac{\\pi}{3} - 2\\sin\\frac{\\pi}{3} = \\frac{\\pi}{3} - \\sqrt{3} < 0$ (mivel $\\frac{\\pi}{3} \\approx 1,05 < 1,73 \\approx \\sqrt{3}$)</li>
                        <li>$f\\left(\\frac{5\\pi}{3}\\right) = \\frac{5\\pi}{3} - 2\\sin\\frac{5\\pi}{3} = \\frac{5\\pi}{3} + \\sqrt{3} > 2\\pi$ (mivel $\\sqrt{3} > 1 > \\frac{\\pi}{3}$)</li>
                        <li>$f(2\\pi) = 2\\pi$</li>
                    </ul>
                    <p>Így $\\min_{x \\in [0, 2\\pi]} f(x) = \\mathbf{\\frac{\\pi}{3} - \\sqrt{3}}$ és $\\max_{x \\in [0, 2\\pi]} f(x) = \\mathbf{\\frac{5\\pi}{3} + \\sqrt{3}}$.</p>
                `
            },
            {
                id: "ai-extr-8",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 8. feladat (Geometriai szélsőérték: henger beírása gömbbe)",
                points: "20 pont",
                imsc: false,
                statementHtml: `
                    <p>Egy $R = 6\\text{ cm}$ sugarú gömbbe egyenes körhengert írunk. Mekkora legyen a henger magassága, hogy a térfogata a lehető legnagyobb legyen? Mennyi ez a maximális térfogat?</p>
                `,
                solutionHtml: `
                    <p>Legyen a henger magassága $h \\in (0, 2R)$, alapkörének sugara pedig $r$. A gömb középpontjából a henger alaplapjának széléhez húzott sugárra Pitagorasz tétele alapján [5p.]:</p>
                    $$r^2 + \\left(\\frac{h}{2}\\right)^2 = R^2 \\implies r^2 = R^2 - \\frac{h^2}{4}$$
                    <p>A henger térfogata $h$ függvényében [5p.]:</p>
                    $$V(h) = r^2\\pi h = \\pi\\left(R^2 h - \\frac{h^3}{4}\\right), \\qquad h \\in (0, 2R)$$
                    <p>Deriváljuk $V(h)$-t [6p.]:</p>
                    $$V'(h) = \\pi\\left(R^2 - \\frac{3h^2}{4}\\right) = 0 \\iff h^2 = \\frac{4R^2}{3} \\iff h_0 = \\frac{2R}{\\sqrt{3}}$$
                    <p>Mivel $V'(h) > 0$ ha $0 < h < h_0$, és $V'(h) < 0$ ha $h_0 < h < 2R$, ezért $h_0$-ban valóban globális maximum van. Behelyettesítve $R = 6\\text{ cm}$-t [4p.]:</p>
                    $$h_0 = \\frac{12}{\\sqrt{3}} = \\mathbf{4\\sqrt{3}\\text{ cm}}, \\qquad V_{\\max} = \\pi\\left(36 \\cdot 4\\sqrt{3} - \\frac{64 \\cdot 3\\sqrt{3}}{4}\\right) = \\pi(144\\sqrt{3} - 48\\sqrt{3}) = \\mathbf{96\\sqrt{3}\\pi\\text{ cm}^3}$$
                `
            },
            {
                id: "ai-extr-9",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 9. feladat (IMSC: Fény útja / legrövidebb idő, Snellius-törvény)",
                points: "8 pont",
                imsc: true,
                statementHtml: `
                    <p>Egy mentőautó egy egyenes országúton halad $v_1 = 90\\text{ km/h}$ sebességgel, és egy tőle $d = 3\\text{ km}$ távolságra (a mezőn beljebb) lévő tanyára kell eljutnia. Az út mentén egy adott $A$ ponttól mérve a tanya vetülete $L = 10\\text{ km}$-re van. A mezőn a mentőautó csak $v_2 = 54\\text{ km/h}$ sebességgel tud haladni. Az $A$ ponttól milyen $x$ távolságra térjen le az országútról a mezőre, hogy a lehető legrövidebb idő alatt érjen a tanyára?</p>
                `,
                solutionHtml: `
                    <p>Ha a letérés helye az $A$ ponttól $x \\in [0, 10]$ km-re van, akkor az úton $x$ km-t, a mezőn pedig $\\sqrt{(10 - x)^2 + 3^2}$ km-t tesz meg. A menetidő [3p.]:</p>
                    $$T(x) = \\frac{x}{90} + \\frac{\\sqrt{(10 - x)^2 + 9}}{54}$$
                    <p>Deriváljuk $T(x)$-et [3p.]:</p>
                    $$T'(x) = \\frac{1}{90} - \\frac{10 - x}{54\\sqrt{(10 - x)^2 + 9}} = 0 \\iff \\frac{10 - x}{\\sqrt{(10 - x)^2 + 9}} = \\frac{54}{90} = \\frac{3}{5}$$
                    <p>Négyzetre emelve ($10 - x > 0$): $25(10 - x)^2 = 9(10 - x)^2 + 81 \\iff 16(10 - x)^2 = 81 \\iff 10 - x = \\frac{9}{4} = 2,25$, ahonnan $\\mathbf{x = 7,75\\text{ km}}$ [2p.].</p>
                    <p>Mivel $T''(x) = \\frac{9}{54((10 - x)^2 + 9)^{3/2}} > 0$ mindenütt, $T(x)$ szigorúan konvex, így $x = 7,75\\text{ km}$-nél valóban globális minimum van.</p>
                `
            },
            {
                id: "ai-extr-10",
                year: "AI",
                type: "AI-generált",
                title: "AI-gyakorló – 10. feladat (IMSC: Kúpba írt leghosszabb térfogatú henger)",
                points: "8 pont",
                imsc: true,
                statementHtml: `
                    <p>Egy $R$ alapkörsugarú és $H$ magasságú egyenes körkúpba olyan egyenes körhengert írunk, amelynek alsó alaplapja a kúp alaplapján nyugszik, felső alaplapjának kerülete pedig érinti a kúp palástját. Mekkora legyen a henger sugara ($r$) és magassága ($h$), hogy a henger térfogata maximális legyen? A kúp térfogatának hányadrésze ez a maximális hengertérfogat?</p>
                `,
                solutionHtml: `
                    <p>A kúp tengelymetszetében a hasonló háromszögekből [2p.]:</p>
                    $$\\frac{H - h}{r} = \\frac{H}{R} \\implies h(r) = H\\left(1 - \\frac{r}{R}\\right), \\qquad r \\in (0, R)$$
                    <p>A henger térfogata $r$ függvényében [2p.]:</p>
                    $$V(r) = r^2\\pi h(r) = \\pi H\\left(r^2 - \\frac{r^3}{R}\\right)$$
                    <p>Deriválva [2p.]:</p>
                    $$V'(r) = \\pi H\\left(2r - \\frac{3r^2}{R}\\right) = \\pi H r\\left(2 - \\frac{3r}{R}\\right) = 0 \\iff r_0 = \\frac{2}{3}R$$
                    <p>Mivel $V'(r) > 0$ ha $0 < r < \\frac{2}{3}R$ és $V'(r) < 0$ ha $\\frac{2}{3}R < r < R$, ezért $r_0 = \\mathbf{\\frac{2}{3}R}$ és $h_0 = \\mathbf{\\frac{1}{3}H}$ mellett maximális a térfogat [2p.].</p>
                    <p>A maximális hengertérfogat: $V_{\\max} = \\left(\\frac{2}{3}R\\right)^2\\pi \\cdot \\frac{1}{3}H = \\frac{4}{27}R^2\\pi H = \\frac{4}{9} \\cdot \\left(\\frac{1}{3}R^2\\pi H\\right)$, tehát a kúp térfogatának $\\mathbf{\\frac{4}{9}}$ része.</p>
                `
            }
        // ...
    ]
};