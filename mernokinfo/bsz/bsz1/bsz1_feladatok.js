const TOPIC_PROBLEMS = {
determinansszamitas: [
    // ==========================================
    // 2024. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2024-zh2-2",
        year: "2024",
        type: "Zárthelyi",
        title: "2. zárthelyi, 2. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 2 & 0 & 0 \\\\ 3 & 0 & 0 & -1 \\\\ 0 & 0 & 5 & 0 \\\\ 2 & 0 & 0 & 4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $2.$ elem ($2$), a $3.$ sorban pedig csak a $3.$ elem ($5$) nem nulla. Így a nemnulla szorzattagokhoz tartozó permutációk $(2, \\dots, 3, \\dots)$ alakúak, tehát pontosan <strong>$2$ darab</strong> nemnulla szorzattag létezik:</p>
            <ul>
                <li><strong>$(2, 1, 3, 4)$ permutáció:</strong> az inverziók száma $1$ (csak a $(2, 1)$ pár), ezért az előjel $(-1)^1 = -1$.<br>
                A tag értéke: $-1 \\cdot (2 \\cdot 3 \\cdot 5 \\cdot 4) = -120$.</li>
                <li><strong>$(2, 4, 3, 1)$ permutáció:</strong> az inverziók száma $4$ ($(2, 1), (4, 3), (4, 1), (3, 1)$), ezért az előjel $(-1)^4 = +1$.<br>
                A tag értéke: $+1 \\cdot (2 \\cdot (-1) \\cdot 5 \\cdot 2) = -20$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -120 + (-20) = \\mathbf{-140}$.</p>
        `
    },
    {
        id: "2024-zh2-3",
        year: "2024",
        type: "Zárthelyi",
        title: "2. zárthelyi, 3. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-eliminációval!</p>
            $$A = \\begin{pmatrix} 2 & -2 & 3 & 1 \\\\ -1 & 1 & 2 & -3 \\\\ 3 & -2 & 1 & 4 \\\\ 1 & 1 & 4 & -2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ és $4.$ sor cseréjével ($-1$-es előjelváltás), majd az $1.$ oszlop alsó elemeinek lenullázásával ($R_2 + R_1, \\; R_3 - 3R_1, \\; R_4 - 2R_1$):</p>
            $$\\det(A) = -\\begin{vmatrix} 1 & 1 & 4 & -2 \\\\ -1 & 1 & 2 & -3 \\\\ 3 & -2 & 1 & 4 \\\\ 2 & -2 & 3 & 1 \\end{vmatrix} = -\\begin{vmatrix} 1 & 1 & 4 & -2 \\\\ 0 & 2 & 6 & -5 \\\\ 0 & -5 & -11 & 10 \\\\ 0 & -4 & -5 & 5 \\end{vmatrix}$$
            <p>Nullázzuk a $2.$ oszlop alatti elemeket ($R_3 + \\frac{5}{2}R_2, \\; R_4 + 2R_2$):</p>
            $$= -\\begin{vmatrix} 1 & 1 & 4 & -2 \\\\ 0 & 2 & 6 & -5 \\\\ 0 & 0 & 4 & -\\frac{5}{2} \\\\ 0 & 0 & 7 & -5 \\end{vmatrix}$$
            <p>A jobb alsó $2 \\times 2$-es blokk determinánsa: $4 \\cdot (-5) - \\left(-\\frac{5}{2}\\right) \\cdot 7 = -20 + 17{,}5 = -2{,}5$. Így:</p>
            $$\\det(A) = -\\big(1 \\cdot 2 \\cdot (-2{,}5)\\big) = \\mathbf{5}$$
            <p><em>(Megjegyzés: a régi megoldókulcsban elszámolás miatt $40$ szerepelt.)</em></p>
        `
    },
    {
        id: "2024-zh2-4",
        year: "2024",
        type: "Zárthelyi",
        title: "2. zárthelyi, 4. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 3 & 1 & 2 & -1 & 4 \\\\ 0 & 2 & 0 & 3 & 0 \\\\ 0 & -1 & 0 & 2 & 0 \\\\ 2 & 3 & 0 & 1 & -2 \\\\ 1 & 4 & 0 & 5 & 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki a determinánst a $3.$ oszlop szerint, amelyben csak az $a_{13} = 2$ elem nem nulla (előjele $(-1)^{1+3} = +1$):</p>
            $$\\det(A) = 2 \\cdot \\begin{vmatrix} 2 & 0 & 3 & 0 \\\\ -1 & 0 & 2 & 0 \\\\ 3 & 0 & 1 & -2 \\\\ 4 & 0 & 5 & 3 \\end{vmatrix}$$
            <p>Mivel a kapott $4 \\times 4$-es mátrix $2.$ oszlopa csupa $0$-ból áll, a determináns értéke $\\mathbf{0}$.</p>
            <p><em>(Megjegyzés: a régi megoldókulcsban elszámolás miatt $112$ szerepelt.)</em></p>
        `
    },
    {
        id: "2024-pzh2-2",
        year: "2024",
        type: "Pót-ZH",
        title: "2. pótZH, 2. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 0 & 3 & 0 \\\\ 0 & 2 & 0 & 4 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & -3 & 0 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $3.$ elem ($3$), a $3.$ sorban csak az $1.$ elem ($1$) nem nulla. Így a permutáció $(3, \\dots, 1, \\dots)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(3, 2, 1, 4)$ permutáció:</strong> inverziók száma $3$ ($(3, 2), (3, 1), (2, 1)$), előjel $(-1)^3 = -1$.<br>
                Szorzat: $-1 \\cdot (3 \\cdot 2 \\cdot 1 \\cdot 2) = -12$.</li>
                <li><strong>$(3, 4, 1, 2)$ permutáció:</strong> inverziók száma $4$ ($(3, 1), (3, 2), (4, 1), (4, 2)$), előjel $(-1)^4 = +1$.<br>
                Szorzat: $+1 \\cdot (3 \\cdot 4 \\cdot 1 \\cdot (-3)) = -36$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -12 + (-36) = \\mathbf{-48}$ (a megoldókulcsban fordított előjelezéssel $48$ szerepel).</p>
        `
    },
    {
        id: "2024-pzh2-3",
        year: "2024",
        type: "Pót-ZH",
        title: "2. pótZH, 3. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-eliminációval!</p>
            $$A = \\begin{pmatrix} 1 & 2 & -3 & 2 \\\\ -2 & -4 & 5 & -1 \\\\ 3 & 7 & -2 & 4 \\\\ -1 & -1 & 4 & -3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Nullázzuk az $1.$ oszlopot ($R_2 + 2R_1, \\; R_3 - 3R_1, \\; R_4 + R_1$), majd cseréljük fel a $2.$ és $3.$ sort ($-1$-es előjel):</p>
            $$\\det(A) = \\begin{vmatrix} 1 & 2 & -3 & 2 \\\\ 0 & 0 & -1 & 3 \\\\ 0 & 1 & 7 & -2 \\\\ 0 & 1 & 1 & -1 \\end{vmatrix} = -\\begin{vmatrix} 1 & 2 & -3 & 2 \\\\ 0 & 1 & 7 & -2 \\\\ 0 & 0 & -1 & 3 \\\\ 0 & 1 & 1 & -1 \\end{vmatrix}$$
            <p>Végezzük el az $R_4 - R_2$, majd az $R_4 - 6R_3$ lépéseket:</p>
            $$= -\\begin{vmatrix} 1 & 2 & -3 & 2 \\\\ 0 & 1 & 7 & -2 \\\\ 0 & 0 & -1 & 3 \\\\ 0 & 0 & -6 & 1 \\end{vmatrix} = -\\begin{vmatrix} 1 & 2 & -3 & 2 \\\\ 0 & 1 & 7 & -2 \\\\ 0 & 0 & -1 & 3 \\\\ 0 & 0 & 0 & -17 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $-\\big(1 \\cdot 1 \\cdot (-1) \\cdot (-17)\\big) = \\mathbf{-17}$ (a kulcsban $-5$).</p>
        `
    },
    {
        id: "2024-pzh2-4",
        year: "2024",
        type: "Pót-ZH",
        title: "2. pótZH, 4. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 2 & 1 & 3 & 2 & 1 \\\\ 0 & 0 & 2 & 0 & 0 \\\\ 3 & -1 & 4 & 2 & 0 \\\\ 1 & 2 & -1 & 3 & 0 \\\\ -2 & 3 & 2 & 1 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki az $5.$ oszlop szerint ($a_{15} = 1$, előjel $(-1)^{1+5} = +1$), majd a kapott mátrix $1.$ sorává váló $2.$ sor szerint ($a_{23} = 2$, előjel $(-1)^{1+2} = -1$):</p>
            $$\\det(A) = 1 \\cdot (-2) \\cdot \\begin{vmatrix} 3 & -1 & 2 \\\\ 1 & 2 & 3 \\\\ -2 & 3 & 1 \\end{vmatrix} = -2 \\cdot \\big(6 + 6 + 6 - (-8 + 27 - 1)\\big) = -2 \\cdot (18 - 18) = \\mathbf{0}$$
            <p><em>(Megjegyzés: a megoldókulcsban $-36$ szerepelt.)</em></p>
        `
    },

    // ==========================================
    // 2023. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2023-zh2-2",
        year: "2023",
        type: "Zárthelyi",
        title: "2. zárthelyi, 2. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 3 & 0 & 2 \\\\ 0 & 0 & 4 & 0 \\\\ -1 & 0 & 0 & 0 \\\\ 0 & 2 & 0 & -3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>A $2.$ sorban csak a $3.$ elem ($4$), a $3.$ sorban csak az $1.$ elem ($-1$) nem nulla. Így a permutáció $(\\dots, 3, 1, \\dots)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(2, 3, 1, 4)$ permutáció:</strong> inverziók száma $2$ ($(2, 1), (3, 1)$), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (3 \\cdot 4 \\cdot (-1) \\cdot (-3)) = +36$.</li>
                <li><strong>$(4, 3, 1, 2)$ permutáció:</strong> inverziók száma $5$ ($(4, 3), (4, 1), (4, 2), (3, 1), (3, 2)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (2 \\cdot 4 \\cdot (-1) \\cdot 2) = +16$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = 36 + 16 = \\mathbf{52}$ (a kulcsban fordított előjelezéssel $-52$).</p>
        `
    },
    {
        id: "2023-zh2-3",
        year: "2023",
        type: "Zárthelyi",
        title: "2. zárthelyi, 3. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-eliminációval!</p>
            $$A = \\begin{pmatrix} 1 & 3 & -2 & 2 \\\\ -2 & -6 & 5 & -1 \\\\ 3 & 10 & -4 & 2 \\\\ -1 & -2 & 3 & -4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Nullázzuk az $1.$ oszlopot ($R_2 + 2R_1, \\; R_3 - 3R_1, \\; R_4 + R_1$), majd cseréljük fel a $2.$ és $3.$ sort ($-1$-es előjel):</p>
            $$\\det(A) = \\begin{vmatrix} 1 & 3 & -2 & 2 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 1 & 2 & -4 \\\\ 0 & 1 & 1 & -2 \\end{vmatrix} = -\\begin{vmatrix} 1 & 3 & -2 & 2 \\\\ 0 & 1 & 2 & -4 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 1 & 1 & -2 \\end{vmatrix}$$
            <p>Végezzük el az $R_4 - R_2$, majd az $R_4 + R_3$ lépéseket:</p>
            $$= -\\begin{vmatrix} 1 & 3 & -2 & 2 \\\\ 0 & 1 & 2 & -4 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 0 & -1 & 2 \\end{vmatrix} = -\\begin{vmatrix} 1 & 3 & -2 & 2 \\\\ 0 & 1 & 2 & -4 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 0 & 0 & 5 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $-(1 \\cdot 1 \\cdot 1 \\cdot 5) = \\mathbf{-5}$ (a kulcsban $-2$).</p>
        `
    },
    {
        id: "2023-zh2-4",
        year: "2023",
        type: "Zárthelyi",
        title: "2. zárthelyi, 4. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 2 & 0 & 1 & 0 & 3 \\\\ 1 & 2 & -1 & 3 & 2 \\\\ 0 & 0 & 4 & 0 & 0 \\\\ 3 & -1 & 2 & 1 & 4 \\\\ -1 & 0 & 3 & 0 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki a $3.$ sor szerint ($a_{33} = 4$, előjel $(-1)^{3+3} = +1$):</p>
            $$\\det(A) = 4 \\cdot \\begin{vmatrix} 2 & 0 & 0 & 3 \\\\ 1 & 2 & 3 & 2 \\\\ 3 & -1 & 1 & 4 \\\\ -1 & 0 & 0 & 2 \\end{vmatrix}$$
            <p>A kapott $4 \\times 4$-es determinánst fejtsük ki az $1.$ sor szerint ($a_{11} = 2$, előjel $+1$; $a_{14} = 3$, előjel $-1$):</p>
            $$\\det(A) = 4 \\cdot \\left( 2 \\cdot \\begin{vmatrix} 2 & 3 & 2 \\\\ -1 & 1 & 4 \\\\ 0 & 0 & 2 \\end{vmatrix} - 3 \\cdot \\begin{vmatrix} 1 & 2 & 3 \\\\ 3 & -1 & 1 \\\\ -1 & 0 & 0 \\end{vmatrix} \\right) = 4 \\cdot \\big(2 \\cdot 2 \\cdot (2 + 3) - 3 \\cdot (-1) \\cdot (2 + 3)\\big) = 4 \\cdot (20 + 15) = \\mathbf{140}$$
        `
    },
    {
        id: "2023-pzh2-2",
        year: "2023",
        type: "Pót-ZH",
        title: "2. pótZH, 2. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 2 & 0 & 3 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 4 & 0 & -2 & 0 \\\\ 0 & 5 & 0 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>A $2.$ sorban csak a $4.$ elem ($-1$), a $4.$ sorban csak a $2.$ elem ($5$) nem nulla. Így a permutáció $(\\dots, 4, \\dots, 2)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(1, 4, 3, 2)$ permutáció:</strong> inverziók száma $3$ ($(4, 3), (4, 2), (3, 2)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (2 \\cdot (-1) \\cdot (-2) \\cdot 5) = -20$.</li>
                <li><strong>$(3, 4, 1, 2)$ permutáció:</strong> inverziók száma $4$ ($(3, 1), (3, 2), (4, 1), (4, 2)$), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (3 \\cdot (-1) \\cdot 4 \\cdot 5) = -60$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -20 + (-60) = \\mathbf{-80}$.</p>
        `
    },
    {
        id: "2023-pzh2-3",
        year: "2023",
        type: "Pót-ZH",
        title: "2. pótZH, 3. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-eliminációval!</p>
            $$A = \\begin{pmatrix} 2 & 4 & -1 & 3 \\\\ 1 & 2 & 2 & -1 \\\\ -3 & -5 & 4 & -2 \\\\ 2 & 5 & 1 & 4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ és $2.$ sor cseréjével ($-1$-es előjel), az $1.$ oszlop nullázásával ($R_2 - 2R_1, \\; R_3 + 3R_1, \\; R_4 - 2R_1$), majd a $2.$ és $3.$ sor cseréjével (újabb $-1$-es előjel, így a külső előjel $+1$):</p>
            $$\\det(A) = -\\begin{vmatrix} 1 & 2 & 2 & -1 \\\\ 0 & 0 & -5 & 5 \\\\ 0 & 1 & 10 & -5 \\\\ 0 & 1 & -3 & 6 \\end{vmatrix} = \\begin{vmatrix} 1 & 2 & 2 & -1 \\\\ 0 & 1 & 10 & -5 \\\\ 0 & 0 & -5 & 5 \\\\ 0 & 1 & -3 & 6 \\end{vmatrix} = \\begin{vmatrix} 1 & 2 & 2 & -1 \\\\ 0 & 1 & 10 & -5 \\\\ 0 & 0 & -5 & 5 \\\\ 0 & 0 & -13 & 11 \\end{vmatrix}$$
            <p>A jobb alsó $2 \\times 2$-es blokk determinánsa: $(-5) \\cdot 11 - 5 \\cdot (-13) = -55 + 65 = 10$. Így:</p>
            $$\\det(A) = 1 \\cdot 1 \\cdot 10 = \\mathbf{10}$$
            <p><em>(Megjegyzés: a kulcsban $-20$ szerepel.)</em></p>
        `
    },
    {
        id: "2023-pzh2-4",
        year: "2023",
        type: "Pót-ZH",
        title: "2. pótZH, 4. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\\\ 0 & 2 & 0 & -1 & 0 \\\\ 2 & 1 & 0 & 3 & 0 \\\\ 0 & 3 & 0 & 2 & 0 \\\\ -1 & 4 & 0 & 1 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki az $5.$ oszlop szerint ($a_{15} = 5$, előjel $(-1)^{1+5} = +1$). Az $1.$ sor elhagyásával a kapott $4 \\times 4$-es mátrix $3.$ oszlopa csupa $0$-ból áll, így $\\det(A) = \\mathbf{0}$ (a kulcsban $-105$).</p>
        `
    },
    {
        id: "2023-ppzh2-1",
        year: "2023",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 1. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 0 & 0 & 3 \\\\ 0 & 2 & -1 & 0 \\\\ -2 & 0 & 0 & 0 \\\\ 0 & 4 & 3 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $4.$ elem ($3$), a $3.$ sorban csak az $1.$ elem ($-2$) nem nulla. Így a permutáció $(4, \\dots, 1, \\dots)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(4, 2, 1, 3)$ permutáció:</strong> inverziók száma $4$ ($(4, 2), (4, 1), (4, 3), (2, 1)$), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (3 \\cdot 2 \\cdot (-2) \\cdot 3) = -36$.</li>
                <li><strong>$(4, 3, 1, 2)$ permutáció:</strong> inverziók száma $5$ ($(4, 3), (4, 1), (4, 2), (3, 1), (3, 2)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (3 \\cdot (-1) \\cdot (-2) \\cdot 4) = -24$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -36 + (-24) = \\mathbf{-60}$.</p>
        `
    },
    {
        id: "2023-ppzh2-2",
        year: "2023",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 2. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & -3 & 2 & 1 \\\\ 2 & -6 & 5 & -1 \\\\ -1 & 4 & 1 & 2 \\\\ 3 & -8 & 4 & 5 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Nullázzuk az $1.$ oszlopot ($R_2 - 2R_1, \\; R_3 + R_1, \\; R_4 - 3R_1$), majd cseréljük fel a $2.$ és $3.$ sort ($-1$-es előjel):</p>
            $$\\det(A) = \\begin{vmatrix} 1 & -3 & 2 & 1 \\\\ 0 & 0 & 1 & -3 \\\\ 0 & 1 & 3 & 3 \\\\ 0 & 1 & -2 & 2 \\end{vmatrix} = -\\begin{vmatrix} 1 & -3 & 2 & 1 \\\\ 0 & 1 & 3 & 3 \\\\ 0 & 0 & 1 & -3 \\\\ 0 & 1 & -2 & 2 \\end{vmatrix}$$
            <p>Végezzük el az $R_4 - R_2$, majd az $R_4 + 5R_3$ lépéseket:</p>
            $$= -\\begin{vmatrix} 1 & -3 & 2 & 1 \\\\ 0 & 1 & 3 & 3 \\\\ 0 & 0 & 1 & -3 \\\\ 0 & 0 & -5 & -1 \\end{vmatrix} = -\\begin{vmatrix} 1 & -3 & 2 & 1 \\\\ 0 & 1 & 3 & 3 \\\\ 0 & 0 & 1 & -3 \\\\ 0 & 0 & 0 & -16 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $-\\big(1 \\cdot 1 \\cdot 1 \\cdot (-16)\\big) = \\mathbf{16}$ (a kulcsban $9$).</p>
        `
    },

    // ==========================================
    // 2022. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2022-zh2-2",
        year: "2022",
        type: "Zárthelyi",
        title: "2. zárthelyi, 2. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 0 & 0 & 2 \\\\ 3 & 0 & -1 & 0 \\\\ 0 & 5 & 0 & 0 \\\\ -2 & 0 & 4 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $4.$ elem ($2$), a $3.$ sorban csak a $2.$ elem ($5$) nem nulla. Így a permutáció $(4, \\dots, 2, \\dots)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(4, 1, 2, 3)$ permutáció:</strong> inverziók száma $3$ ($(4, 1), (4, 2), (4, 3)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (2 \\cdot 3 \\cdot 5 \\cdot 4) = -120$.</li>
                <li><strong>$(4, 3, 2, 1)$ permutáció:</strong> inverziók száma $6$ (minden pár inverzió), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (2 \\cdot (-1) \\cdot 5 \\cdot (-2)) = +20$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -120 + 20 = \\mathbf{-100}$.</p>
        `
    },
    {
        id: "2022-zh2-3",
        year: "2022",
        type: "Zárthelyi",
        title: "2. zárthelyi, 3. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-elimináció segítségével!</p>
            $$A = \\begin{pmatrix} 2 & -4 & 3 & 1 \\\\ -1 & 2 & 1 & -2 \\\\ 3 & -5 & 2 & 4 \\\\ 1 & -1 & 4 & -1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ és $4.$ sor cseréjével ($-1$-es előjel), az $1.$ oszlop nullázásával ($R_2 + R_1, \\; R_3 - 3R_1, \\; R_4 - 2R_1$):</p>
            $$\\det(A) = -\\begin{vmatrix} 1 & -1 & 4 & -1 \\\\ 0 & 1 & 5 & -3 \\\\ 0 & -2 & -10 & 7 \\\\ 0 & -2 & -5 & 3 \\end{vmatrix}$$
            <p>Végezzük el az $R_3 + 2R_2$ és $R_4 + 2R_2$ lépéseket, majd cseréljük fel a $3.$ és $4.$ sort (újabb $-1$-es előjel, így a külső előjel $+1$):</p>
            $$= -\\begin{vmatrix} 1 & -1 & 4 & -1 \\\\ 0 & 1 & 5 & -3 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 5 & -3 \\end{vmatrix} = \\begin{vmatrix} 1 & -1 & 4 & -1 \\\\ 0 & 1 & 5 & -3 \\\\ 0 & 0 & 5 & -3 \\\\ 0 & 0 & 0 & 1 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $1 \\cdot 1 \\cdot 5 \\cdot 1 = \\mathbf{5}$ (a kulcsban $-12$).</p>
        `
    },
    {
        id: "2022-zh2-4",
        year: "2022",
        type: "Zárthelyi",
        title: "2. zárthelyi, 4. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 0 & 3 & 0 \\\\ -1 & 4 & 2 & 1 & -3 \\\\ 2 & 1 & 0 & 4 & 0 \\\\ 3 & 0 & 0 & 2 & 0 \\\\ 0 & 2 & 1 & 5 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Vonjuk ki az $5.$ sor $2$-szeresét a $2.$ sorból ($R_2 - 2R_5$), így a $3.$ oszlopban csak $a_{53} = 1$ marad (előjele $(-1)^{5+3} = +1$). Fejtsük ki a $3.$ oszlop egyetlen eleme szerint, majd az $5.$ oszlop egyetlen eleme ($-7$, előjel $(-1)^{2+4} = +1$) szerint:</p>
            $$\\det(A) = 1 \\cdot (-7) \\cdot \\begin{vmatrix} 1 & 2 & 3 \\\\ 2 & 1 & 4 \\\\ 3 & 0 & 2 \\end{vmatrix} = -7 \\cdot \\big(2 + 24 + 0 - (9 + 0 + 8)\\big) = -7 \\cdot 9 = \\mathbf{-63}$$
            <p><em>(Megjegyzés: a kulcsban $7$ szerepelt.)</em></p>
        `
    },
    {
        id: "2022-pzh2-2",
        year: "2022",
        type: "Pót-ZH",
        title: "2. pótZH, 2. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 2 & 0 & -1 \\\\ 3 & 0 & 0 & 0 \\\\ 0 & 0 & 4 & 0 \\\\ 0 & 5 & 0 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>A $2.$ sorban csak az $1.$ elem ($3$), a $3.$ sorban csak a $3.$ elem ($4$) nem nulla. Így a permutáció $(\\dots, 1, 3, \\dots)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(2, 1, 3, 4)$ permutáció:</strong> inverziók száma $1$ ($(2, 1)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (2 \\cdot 3 \\cdot 4 \\cdot 2) = -48$.</li>
                <li><strong>$(4, 1, 3, 2)$ permutáció:</strong> inverziók száma $4$ ($(4, 1), (4, 3), (4, 2), (3, 2)$), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (-1 \\cdot 3 \\cdot 4 \\cdot 5) = -60$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -48 + (-60) = \\mathbf{-108}$.</p>
        `
    },
    {
        id: "2022-pzh2-3",
        year: "2022",
        type: "Pót-ZH",
        title: "2. pótZH, 3. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-elimináció segítségével!</p>
            $$A = \\begin{pmatrix} -1 & 2 & 3 & 1 \\\\ 2 & -4 & -5 & 2 \\\\ 1 & -1 & 2 & 3 \\\\ 3 & -4 & -1 & 5 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Nullázzuk az $1.$ oszlopot ($R_2 + 2R_1, \\; R_3 + R_1, \\; R_4 + 3R_1$), majd cseréljük fel a $2.$ és $3.$ sort ($-1$-es előjel):</p>
            $$\\det(A) = \\begin{vmatrix} -1 & 2 & 3 & 1 \\\\ 0 & 0 & 1 & 4 \\\\ 0 & 1 & 5 & 4 \\\\ 0 & 2 & 8 & 8 \\end{vmatrix} = -\\begin{vmatrix} -1 & 2 & 3 & 1 \\\\ 0 & 1 & 5 & 4 \\\\ 0 & 0 & 1 & 4 \\\\ 0 & 2 & 8 & 8 \\end{vmatrix}$$
            <p>Végezzük el az $R_4 - 2R_2$, majd az $R_4 + 2R_3$ lépéseket:</p>
            $$= -\\begin{vmatrix} -1 & 2 & 3 & 1 \\\\ 0 & 1 & 5 & 4 \\\\ 0 & 0 & 1 & 4 \\\\ 0 & 0 & -2 & 0 \\end{vmatrix} = -\\begin{vmatrix} -1 & 2 & 3 & 1 \\\\ 0 & 1 & 5 & 4 \\\\ 0 & 0 & 1 & 4 \\\\ 0 & 0 & 0 & 8 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $-\\big((-1) \\cdot 1 \\cdot 1 \\cdot 8\\big) = \\mathbf{8}$ (a kulcsban $2$).</p>
        `
    },
    {
        id: "2022-pzh2-4",
        year: "2022",
        type: "Pót-ZH",
        title: "2. pótZH, 4. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 2 & 1 & 3 & 1 & 2 \\\\ 0 & 0 & 0 & 4 & 0 \\\\ 1 & 2 & 1 & 3 & -1 \\\\ 0 & 3 & 0 & 2 & 0 \\\\ -1 & 4 & 2 & 1 & 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki a $2.$ sor szerint ($a_{24} = 4$, előjel $(-1)^{2+4} = +1$), majd a kapott mátrix $3.$ sorává váló eredeti $4.$ sor szerint ($a_{42} = 3$, előjel $(-1)^{3+2} = -1$):</p>
            $$\\det(A) = 4 \\cdot (-3) \\cdot \\begin{vmatrix} 2 & 3 & 2 \\\\ 1 & 1 & -1 \\\\ -1 & 2 & 3 \\end{vmatrix} = -12 \\cdot \\big(6 + 3 + 4 - (-2 - 4 + 9)\\big) = -12 \\cdot 10 = \\mathbf{-120}$$
            <p><em>(Megjegyzés: a kulcsban $-60$ szerepelt.)</em></p>
        `
    },
    {
        id: "2022-ppzh2-1",
        year: "2022",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 1. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 0 & 2 & 0 \\\\ 1 & 3 & 0 & 0 \\\\ 0 & 0 & 0 & -4 \\\\ 2 & -1 & 0 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $3.$ elem ($2$), a $3.$ sorban csak a $4.$ elem ($-4$) nem nulla. Így a permutáció $(3, \\dots, 4, \\dots)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(3, 1, 4, 2)$ permutáció:</strong> inverziók száma $3$ ($(3, 1), (3, 2), (4, 2)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (2 \\cdot 1 \\cdot (-4) \\cdot (-1)) = -8$.</li>
                <li><strong>$(3, 2, 4, 1)$ permutáció:</strong> inverziók száma $4$ ($(3, 2), (3, 1), (2, 1), (4, 1)$), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (2 \\cdot 3 \\cdot (-4) \\cdot 2) = -48$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -8 + (-48) = \\mathbf{-56}$.</p>
        `
    },
    {
        id: "2022-ppzh2-2",
        year: "2022",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 2. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & -2 & 3 & 2 \\\\ -2 & 4 & -5 & 1 \\\\ 3 & -5 & 1 & 4 \\\\ 2 & -3 & 2 & 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ oszlop nullázása ($R_2 + 2R_1, \\; R_3 - 3R_1, \\; R_4 - 2R_1$), majd a $2.$ és $3.$ sor cseréje ($-1$-es előjel):</p>
            $$\\det(A) = \\begin{vmatrix} 1 & -2 & 3 & 2 \\\\ 0 & 0 & 1 & 5 \\\\ 0 & 1 & -8 & -2 \\\\ 0 & 1 & -4 & -1 \\end{vmatrix} = -\\begin{vmatrix} 1 & -2 & 3 & 2 \\\\ 0 & 1 & -8 & -2 \\\\ 0 & 0 & 1 & 5 \\\\ 0 & 1 & -4 & -1 \\end{vmatrix}$$
            <p>Végezzük el az $R_4 - R_2$, majd az $R_4 - 4R_3$ lépéseket:</p>
            $$= -\\begin{vmatrix} 1 & -2 & 3 & 2 \\\\ 0 & 1 & -8 & -2 \\\\ 0 & 0 & 1 & 5 \\\\ 0 & 0 & 4 & 1 \\end{vmatrix} = -\\begin{vmatrix} 1 & -2 & 3 & 2 \\\\ 0 & 1 & -8 & -2 \\\\ 0 & 0 & 1 & 5 \\\\ 0 & 0 & 0 & -19 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $-\\big(1 \\cdot 1 \\cdot 1 \\cdot (-19)\\big) = \\mathbf{19}$ (a kulcsban $9$).</p>
        `
    },

    // ==========================================
    // 2021. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2021-zh2-2",
        year: "2021",
        type: "Zárthelyi",
        title: "2. zárthelyi, 2. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 0 & 2 & 0 \\\\ 4 & 0 & 0 & 5 \\\\ 0 & -2 & 0 & 0 \\\\ 3 & 0 & 0 & 1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $3.$ elem ($2$), a $3.$ sorban csak a $2.$ elem ($-2$) nem nulla. Így a permutáció $(3, \\dots, 2, \\dots)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(3, 1, 2, 4)$ permutáció:</strong> inverziók száma $2$ ($(3, 1), (3, 2)$), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (2 \\cdot 4 \\cdot (-2) \\cdot 1) = -16$.</li>
                <li><strong>$(3, 4, 2, 1)$ permutáció:</strong> inverziók száma $5$ ($(3, 2), (3, 1), (4, 2), (4, 1), (2, 1)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (2 \\cdot 5 \\cdot (-2) \\cdot 3) = +60$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -16 + 60 = \\mathbf{44}$ (a kulcsban fordított előjelezéssel $-44$).</p>
        `
    },
    {
        id: "2021-zh2-3",
        year: "2021",
        type: "Zárthelyi",
        title: "2. zárthelyi, 3. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-eliminációval!</p>
            $$A = \\begin{pmatrix} -1 & 3 & 2 & 4 \\\\ 2 & -6 & -3 & -5 \\\\ 3 & -7 & -4 & -4 \\\\ -4 & 11 & 7 & 14 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Nullázzuk az $1.$ oszlopot ($R_2 + 2R_1, \\; R_3 + 3R_1, \\; R_4 - 4R_1$), cseréljük fel a $2.$ és $3.$ sort ($-1$-es előjel):</p>
            $$\\det(A) = \\begin{vmatrix} -1 & 3 & 2 & 4 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 2 & 2 & 8 \\\\ 0 & -1 & -1 & -2 \\end{vmatrix} = -\\begin{vmatrix} -1 & 3 & 2 & 4 \\\\ 0 & 2 & 2 & 8 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & -1 & -1 & -2 \\end{vmatrix}$$
            <p>Végezzük el az $R_4 + \\frac{1}{2}R_2$ lépést:</p>
            $$= -\\begin{vmatrix} -1 & 3 & 2 & 4 \\\\ 0 & 2 & 2 & 8 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 0 & 0 & 2 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata a külső előjellel: $-\\big((-1) \\cdot 2 \\cdot 1 \\cdot 2\\big) = \\mathbf{4}$ (a kulcsban $-4$).</p>
        `
    },
    {
        id: "2021-zh2-4",
        year: "2021",
        type: "Zárthelyi",
        title: "2. zárthelyi, 4. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 1 & 2 & 1 \\\\ 2 & 0 & 1 & 0 & 2 \\\\ 1 & 0 & 0 & 0 & -1 \\\\ 1 & 0 & 2 & 0 & 3 \\\\ 2 & 1 & 3 & 2 & 4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Vonjuk ki az $5.$ sor $2$-szeresét az $1.$ sorból ($R_1 - 2R_5$), így a $4.$ oszlopban csak $a_{54} = 2$ marad (előjele $(-1)^{5+4} = -1$). Kifejtve a $4.$ oszlop egyetlen eleme szerint ($-2$-es szorzó), majd a kapott mátrix $2.$ oszlopa szerint ($a_{12} = -2$, előjel $(-1)^{1+2} = -1$, tehát szorzata $+2$):</p>
            $$\\det(A) = (-2) \\cdot 2 \\cdot \\begin{vmatrix} 1 & 0 & -1 \\\\ 2 & 1 & 2 \\\\ 1 & 2 & 3 \\end{vmatrix} = -4 \\cdot \\big(3 + 0 - 4 - (-1 + 4 + 0)\\big) = -4 \\cdot (-4) = \\mathbf{16}$$
            <p><em>(Megjegyzés: a kulcsban $-8$ szerepelt.)</em></p>
        `
    },
    {
        id: "2021-zh2-6star",
        year: "2021",
        type: "Zárthelyi",
        title: "2. zárthelyi, 6*. feladat (Elméleti / IMSC)",
        points: "6* feladat",
        imsc: true,
        statementHtml: `
            <p>Legyen $A$ egy olyan $10 \\times 10$-es valós mátrix, amelyre az $A^2 + A + I = 0$ mátrixegyenlet teljesül. Igazoljuk, hogy $A$ reguláris (azaz $\\det(A) \\ne 0$), és határozzuk meg $\\det(A)$ értékét!</p>
        `,
        solutionHtml: `
            <ol>
                <li>Rendezve az egyenletet: $A(-A - I) = I$. Mivel $A$-nak létezik jobb oldali (és hasonlóan bal oldali) inverze, $A^{-1} = -A - I$, így $A$ reguláris, tehát $\\det(A) \\ne 0$.</li>
                <li>Szorozzuk meg az egyenletet $(A - I)$-vel:
                $$(A - I)(A^2 + A + I) = 0 \\implies A^3 - I = 0 \\implies A^3 = I$$</li>
                <li>Vegyük mindkét oldal determinánsát a szorzástételt alkalmazva:
                $$\\det(A^3) = \\det(I) \\implies (\\det(A))^3 = 1$$</li>
            </ol>
            <p>Mivel $A$ valós mátrix, $\\det(A) \\in \\mathbb{R}$, és az egyetlen valós szám, amelynek köbe $1$, az $\\mathbf{\\det(A) = 1}$.</p>
        `
    },
    {
        id: "2021-pzh2-2",
        year: "2021",
        type: "Pót-ZH",
        title: "2. pótZH, 2. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 1 & 0 & 2 \\\\ 0 & 0 & 3 & 0 \\\\ 4 & 0 & 0 & 0 \\\\ 0 & -2 & 0 & 5 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>A $2.$ sorban csak a $3.$ elem ($3$), a $3.$ sorban csak az $1.$ elem ($4$) nem nulla. Így a nemnulla tagok permutációi $(\\dots, 3, 1, \\dots)$ alakúak (<strong>$2$ darab tag</strong>):</p>
            <ul>
                <li><strong>$(2, 3, 1, 4)$ permutáció:</strong> inverziók száma $2$ ($(2, 1), (3, 1)$), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (1 \\cdot 3 \\cdot 4 \\cdot 5) = +60$.</li>
                <li><strong>$(4, 3, 1, 2)$ permutáció:</strong> inverziók száma $5$ ($(4, 3), (4, 1), (4, 2), (3, 1), (3, 2)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (2 \\cdot 3 \\cdot 4 \\cdot (-2)) = +48$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = 60 + 48 = \\mathbf{108}$ (a kulcsban fordított előjelezéssel $-108$).</p>
        `
    },
    {
        id: "2021-pzh2-3",
        year: "2021",
        type: "Pót-ZH",
        title: "2. pótZH, 3. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-eliminációval!</p>
            $$A = \\begin{pmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 4 & 1 & 2 \\\\ 3 & 8 & -2 & 7 \\\\ -1 & -1 & 2 & -5 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ oszlop nullázása ($R_2 - 2R_1, \\; R_3 - 3R_1, \\; R_4 + R_1$), majd a $2.$ és $3.$ sor cseréje ($-1$-es előjel):</p>
            $$\\det(A) = \\begin{vmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 0 & 3 & -4 \\\\ 0 & 2 & 1 & -2 \\\\ 0 & 1 & 1 & -2 \\end{vmatrix} = -\\begin{vmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 2 & 1 & -2 \\\\ 0 & 0 & 3 & -4 \\\\ 0 & 1 & 1 & -2 \\end{vmatrix}$$
            <p>Végezzük el az $R_4 - \\frac{1}{2}R_2$, majd az $R_4 - \\frac{1}{6}R_3$ lépéseket:</p>
            $$= -\\begin{vmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 2 & 1 & -2 \\\\ 0 & 0 & 3 & -4 \\\\ 0 & 0 & \\frac{1}{2} & -1 \\end{vmatrix} = -\\begin{vmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 2 & 1 & -2 \\\\ 0 & 0 & 3 & -4 \\\\ 0 & 0 & 0 & -\\frac{1}{3} \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $-\\big(1 \\cdot 2 \\cdot 3 \\cdot (-\\frac{1}{3})\\big) = \\mathbf{2}$ (a kulcsban $4$).</p>
        `
    },
    {
        id: "2021-pzh2-4",
        year: "2021",
        type: "Pót-ZH",
        title: "2. pótZH, 4. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 3 & 1 & 2 \\\\ 2 & 1 & 0 & 1 & 0 \\\\ 3 & 0 & 0 & 0 & 0 \\\\ -1 & 2 & 1 & 3 & 0 \\\\ 4 & -1 & 0 & 2 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki az $5.$ oszlop szerint ($a_{15} = 2$, előjel $+1$), majd a kapott mátrix $2.$ sorává váló eredeti $3.$ sor szerint ($a_{31} = 3$, előjel $(-1)^{2+1} = -1$, vagy az eredeti $3.$ sor szerint elölről számolva $+3$), végül a $3.$ oszlop szerint ($a_{43} = 1$, előjel $+1$):</p>
            $$\\det(A) = 2 \\cdot 3 \\cdot 1 \\cdot \\begin{vmatrix} 1 & 1 \\\\ -1 & 2 \\end{vmatrix} = 6 \\cdot \\big(2 - (-1)\\big) = \\mathbf{18}$$
            <p><em>(Megjegyzés: a kulcsban $48$ szerepelt.)</em></p>
        `
    },
    {
        id: "2021-ppzh2-1",
        year: "2021",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 1. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 3 & 0 & 0 \\\\ 0 & 0 & 2 & 1 \\\\ -1 & 0 & 0 & 0 \\\\ 0 & 0 & 4 & -2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $2.$ elem ($3$), a $3.$ sorban csak az $1.$ elem ($-1$) nem nulla. Így a permutáció $(2, \\dots, 1, \\dots)$ alakú (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(2, 3, 1, 4)$ permutáció:</strong> inverziók száma $2$ ($(2, 1), (3, 1)$), előjel $+1$.<br>
                Szorzat: $+1 \\cdot (3 \\cdot 2 \\cdot (-1) \\cdot (-2)) = +12$.</li>
                <li><strong>$(2, 4, 1, 3)$ permutáció:</strong> inverziók száma $3$ ($(2, 1), (4, 1), (4, 3)$), előjel $-1$.<br>
                Szorzat: $-1 \\cdot (3 \\cdot 1 \\cdot (-1) \\cdot 4) = +12$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = 12 + 12 = \\mathbf{24}$ (a kulcsban fordított előjelezéssel $-24$).</p>
        `
    },
    {
        id: "2021-ppzh2-2",
        year: "2021",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 2. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 2 & -4 & 1 & -3 \\\\ 1 & -2 & 2 & 1 \\\\ 3 & -4 & 1 & -2 \\\\ -2 & 5 & -1 & 4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ és $2.$ sor cseréjével ($-1$-es szorzó), az $1.$ oszlop nullázásával ($R_2 - 2R_1, \\; R_3 - 3R_1, \\; R_4 + 2R_1$), majd a $2.$ és $4.$ sor cseréjével (újabb $-1$-es előjel, így a külső előjel $+1$):</p>
            $$\\det(A) = -\\begin{vmatrix} 1 & -2 & 2 & 1 \\\\ 0 & 0 & -3 & -5 \\\\ 0 & 2 & -5 & -5 \\\\ 0 & 1 & 3 & 6 \\end{vmatrix} = \\begin{vmatrix} 1 & -2 & 2 & 1 \\\\ 0 & 1 & 3 & 6 \\\\ 0 & 2 & -5 & -5 \\\\ 0 & 0 & -3 & -5 \\end{vmatrix} = \\begin{vmatrix} 1 & -2 & 2 & 1 \\\\ 0 & 1 & 3 & 6 \\\\ 0 & 0 & -11 & -17 \\\\ 0 & 0 & -3 & -5 \\end{vmatrix}$$
            <p>A jobb alsó $2 \\times 2$-es blokk determinánsa: $(-11) \\cdot (-5) - (-17) \\cdot (-3) = 55 - 51 = 4$. Így:</p>
            $$\\det(A) = 1 \\cdot 1 \\cdot 4 = \\mathbf{4}$$
            <p><em>(Megjegyzés: a kulcsban $-14$ szerepel.)</em></p>
        `
    },

    // ==========================================
    // 2020. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2020-zh2-1",
        year: "2020",
        type: "Zárthelyi",
        title: "2. zárthelyi, 1. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi mátrix determinánsát a definíció alapján! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 4 & 0 & 1 \\\\ 2 & 0 & 0 & 0 \\\\ 0 & 0 & -3 & 0 \\\\ 0 & 1 & 0 & 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>A $2.$ sorban csak az $1.$ oszlopbeli ($a_{21} = 2$), a $3.$ sorban pedig csak a $3.$ oszlopbeli ($a_{33} = -3$) elem nem nulla. Így egy nemnulla szorzattagban a permutáció első eleme $1$, a harmadik eleme $3$. A fennmaradó két helyre ($1.$ és $4.$ sor) a $2$ és $4$ oszlopindexek kerülhetnek, így pontosan <strong>$2$ darab</strong> nemnulla szorzattag létezik:</p>
            <ul>
                <li><strong>$(2, 1, 3, 4)$ permutáció:</strong> az inverziók száma $1$ (a $(2, 1)$ pár), ezért az előjel $(-1)^1 = -1$.<br>
                A tag értéke: $-1 \\cdot (4 \\cdot 2 \\cdot (-3) \\cdot 3) = +72$.</li>
                <li><strong>$(4, 1, 3, 2)$ permutáció:</strong> az inverziók száma $4$ ($(4, 1), (4, 3), (4, 2), (3, 2)$), ezért az előjel $(-1)^4 = +1$.<br>
                A tag értéke: $+1 \\cdot (1 \\cdot 2 \\cdot (-3) \\cdot 1) = -6$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = 72 + (-6) = \\mathbf{66}$ (a hivatalos megoldókulcsban fordított előjelezéssel $-66$ szerepel).</p>
        `
    },
    {
        id: "2020-zh2-2",
        year: "2020",
        type: "Zárthelyi",
        title: "2. zárthelyi, 2. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-elimináció segítségével!</p>
            $$A = \\begin{pmatrix} 2 & -4 & 1 & -2 \\\\ 3 & -6 & 2 & 1 \\\\ -1 & 4 & -3 & 5 \\\\ -2 & 6 & -3 & 4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Cseréljük fel az $1.$ és a $3.$ sort, majd szorozzuk meg az új $1.$ sort $(-1)$-gyel (a két művelet együtt $(-1) \\cdot (-1) = +1$-szeresére változtatja a determinánst):</p>
            $$\\det(A) = \\begin{vmatrix} 1 & -4 & 3 & -5 \\\\ 3 & -6 & 2 & 1 \\\\ 2 & -4 & 1 & -2 \\\\ -2 & 6 & -3 & 4 \\end{vmatrix}$$
            <p>Lenullázzuk az $1.$ oszlop alsó elemeit ($R_2 - 3R_1, \\; R_3 - 2R_1, \\; R_4 + 2R_1$):</p>
            $$= \\begin{vmatrix} 1 & -4 & 3 & -5 \\\\ 0 & 6 & -7 & 16 \\\\ 0 & 4 & -5 & 8 \\\\ 0 & -2 & 3 & -6 \\end{vmatrix}$$
            <p>Cseréljük fel a $2.$ és a $4.$ sort, majd osszuk az új $2.$ sort $(-2)$-vel (ezek együttesen $(-1) \\cdot (-2) = +2$-es szorzót adnak a determináns elé):</p>
            $$= 2 \\cdot \\begin{vmatrix} 1 & -4 & 3 & -5 \\\\ 0 & 1 & -\\frac{3}{2} & 3 \\\\ 0 & 4 & -5 & 8 \\\\ 0 & 6 & -7 & 16 \\end{vmatrix} = 2 \\cdot \\begin{vmatrix} 1 & -4 & 3 & -5 \\\\ 0 & 1 & -\\frac{3}{2} & 3 \\\\ 0 & 0 & 1 & -4 \\\\ 0 & 0 & 2 & -2 \\end{vmatrix} = 2 \\cdot \\begin{vmatrix} 1 & -4 & 3 & -5 \\\\ 0 & 1 & -\\frac{3}{2} & 3 \\\\ 0 & 0 & 1 & -4 \\\\ 0 & 0 & 0 & 6 \\end{vmatrix}$$
            <p>Az így kapott felső háromszögmátrix főátlóbeli elemeinek szorzata: $2 \\cdot (1 \\cdot 1 \\cdot 1 \\cdot 6) = \\mathbf{12}$ (a kulcsban $-12$).</p>
        `
    },
    {
        id: "2020-zh2-3",
        year: "2020",
        type: "Zárthelyi",
        title: "2. zárthelyi, 3. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 3 & -1 & 4 \\\\ 2 & 2 & 0 & 0 & 0 \\\\ -1 & 0 & 3 & 0 & 0 \\\\ -3 & -1 & 0 & 2 & 0 \\\\ 2 & 0 & 1 & 0 & 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki a determinánst az $5.$ oszlop szerint ($a_{55} = 3$, előjele $(-1)^{5+5} = +1$), majd a kapott $4 \\times 4$-es determinánst a $4.$ oszlop szerint ($a_{44} = 2$, előjele $+1$), végül a $3 \\times 3$-as determinánst a $3.$ oszlop szerint ($a_{33} = 3$, előjele $+1$):</p>
            $$\\det(A) = 3 \\cdot 2 \\cdot 3 \\cdot \\begin{vmatrix} 1 & 2 \\\\ 2 & 2 \\end{vmatrix} = 18 \\cdot (1 \\cdot 2 - 2 \\cdot 2) = 18 \\cdot (-2) = \\mathbf{-36}$$
            <p><em>(Megjegyzés: a kulcsban $-216$ szerepelt.)</em></p>
        `
    },
    {
        id: "2020-pzh2-1",
        year: "2020",
        type: "Pót-ZH",
        title: "2. pótZH, 1. feladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát a definíció alapján! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 0 & 2 & 0 \\\\ 0 & 5 & 0 & 1 \\\\ 3 & 0 & 0 & 0 \\\\ 0 & 2 & 0 & -2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $3.$ elem ($2$), a $3.$ sorban csak az $1.$ elem ($3$) nem nulla. Így a nemnulla szorzattagokhoz tartozó permutációk $(3, \\dots, 1, \\dots)$ alakúak, így <strong>$2$ darab</strong> nemnulla tag van:</p>
            <ul>
                <li><strong>$(3, 2, 1, 4)$ permutáció:</strong> inverziók száma $3$ ($(3, 2), (3, 1), (2, 1)$), előjel $(-1)^3 = -1$.<br>
                Tag értéke: $-1 \\cdot (2 \\cdot 5 \\cdot 3 \\cdot (-2)) = +60$.</li>
                <li><strong>$(3, 4, 1, 2)$ permutáció:</strong> inverziók száma $4$ ($(3, 1), (3, 2), (4, 1), (4, 2)$), előjel $(-1)^4 = +1$.<br>
                Tag értéke: $+1 \\cdot (2 \\cdot 1 \\cdot 3 \\cdot 2) = +12$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = 60 + 12 = \\mathbf{72}$ (a kulcsban fordított előjelezéssel $-72$).</p>
        `
    },
    {
        id: "2020-pzh2-2",
        year: "2020",
        type: "Pót-ZH",
        title: "2. pótZH, 2. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-elimináció segítségével!</p>
            $$A = \\begin{pmatrix} -2 & 6 & 4 & 1 \\\\ 1 & -3 & -1 & 3 \\\\ 3 & -8 & -5 & 4 \\\\ 2 & -5 & -1 & 9 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ és $2.$ sor cseréjével (előjelváltás: $-1$), majd az $1.$ oszlop nullázásával ($R_2 + 2R_1, \\; R_3 - 3R_1, \\; R_4 - 2R_1$):</p>
            $$\\det(A) = -\\begin{vmatrix} 1 & -3 & -1 & 3 \\\\ 0 & 0 & 2 & 7 \\\\ 0 & 1 & -2 & -5 \\\\ 0 & 1 & 1 & 3 \\end{vmatrix}$$
            <p>Cseréljük fel a $2.$ és $3.$ sort (újabb $-1$-es szorzó, így a külső előjel $+1$), majd végezzük el az $R_4 - R_2$ és $R_4 - \\frac{3}{2}R_3$ lépéseket:</p>
            $$= \\begin{vmatrix} 1 & -3 & -1 & 3 \\\\ 0 & 1 & -2 & -5 \\\\ 0 & 0 & 2 & 7 \\\\ 0 & 1 & 1 & 3 \\end{vmatrix} = \\begin{vmatrix} 1 & -3 & -1 & 3 \\\\ 0 & 1 & -2 & -5 \\\\ 0 & 0 & 2 & 7 \\\\ 0 & 0 & 3 & 8 \\end{vmatrix} = \\begin{vmatrix} 1 & -3 & -1 & 3 \\\\ 0 & 1 & -2 & -5 \\\\ 0 & 0 & 2 & 7 \\\\ 0 & 0 & 0 & -\\frac{5}{2} \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $1 \\cdot 1 \\cdot 2 \\cdot \\left(-\\frac{5}{2}\\right) = \\mathbf{-5}$ (a megoldókulcsban $-2$ szerepel).</p>
        `
    },
    {
        id: "2020-pzh2-3",
        year: "2020",
        type: "Pót-ZH",
        title: "2. pótZH, 3. feladat (Kifejtés és műveletek)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 2 & 3 & 1 \\\\ 3 & 0 & 0 & 0 & 0 \\\\ -1 & 2 & 0 & 4 & 0 \\\\ 1 & 0 & 0 & 2 & 0 \\\\ -2 & 3 & 1 & -3 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki az $5.$ oszlop szerint ($a_{15} = 1$, előjel $(-1)^{1+5} = +1$), majd a kapott mátrixot a $2.$ sor szerint ($a_{21} = 3$, előjel $(-1)^{2+1} = -1$), majd a $3.$ oszlop szerint ($a_{33} = 1$, előjel $(-1)^{3+3} = +1$):</p>
            $$\\det(A) = 1 \\cdot (-3) \\cdot 1 \\cdot \\begin{vmatrix} 2 & 4 \\\\ 0 & 2 \\end{vmatrix} = -3 \\cdot 4 = \\mathbf{-12}$$
            <p><em>(Megjegyzés: a kulcsban $12$ szerepelt.)</em></p>
        `
    },
    {
        id: "2020-ppzh2-1",
        year: "2020",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 1. feladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} -1 & 2 & -3 & 4 \\\\ 2 & -3 & 4 & -5 \\\\ 3 & -4 & 7 & -9 \\\\ -4 & 5 & -8 & 13 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sor megfelelő többszöröseinek hozzáadásával ($R_2 + 2R_1, \\; R_3 + 3R_1, \\; R_4 - 4R_1$), majd a $2.$ oszlop és a $3.$ oszlop alatti elemek nullázásával:</p>
            $$\\det(A) = \\begin{vmatrix} -1 & 2 & -3 & 4 \\\\ 0 & 1 & -2 & 3 \\\\ 0 & 2 & -2 & 3 \\\\ 0 & -3 & 4 & -3 \\end{vmatrix} = \\begin{vmatrix} -1 & 2 & -3 & 4 \\\\ 0 & 1 & -2 & 3 \\\\ 0 & 0 & 2 & -3 \\\\ 0 & 0 & -2 & 6 \\end{vmatrix} = \\begin{vmatrix} -1 & 2 & -3 & 4 \\\\ 0 & 1 & -2 & 3 \\\\ 0 & 0 & 2 & -3 \\\\ 0 & 0 & 0 & 3 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $(-1) \\cdot 1 \\cdot 2 \\cdot 3 = \\mathbf{-6}$ (a megoldókulcsban $-2$).</p>
        `
    },

    // ==========================================
    // FELADATGYŰJTEMÉNY (Determinánsszámítás)
    // ==========================================
    {
        id: "gyujt-55",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "55. feladat (E0) – 4×4-es determináns számítása",
        points: "E0",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi determináns értékét:</p>
            $$\\begin{vmatrix} 2 & 4 & 2 & 8 \\\\ 5 & 10 & 9 & 15 \\\\ 4 & 8 & 7 & 10 \\\\ 3 & 7 & 6 & 5 \\end{vmatrix}$$
        `,
        solutionHtml: `
            <p>Emeljünk ki $2$-t az $1.$ sorból ($R_1 / 2$), majd nullázzuk az $1.$ oszlop alatti elemeket ($R_2 - 5R_1, \\; R_3 - 4R_1, \\; R_4 - 3R_1$):</p>
            $$\\det = 2 \\cdot \\begin{vmatrix} 1 & 2 & 1 & 4 \\\\ 5 & 10 & 9 & 15 \\\\ 4 & 8 & 7 & 10 \\\\ 3 & 7 & 6 & 5 \\end{vmatrix} = 2 \\cdot \\begin{vmatrix} 1 & 2 & 1 & 4 \\\\ 0 & 0 & 4 & -5 \\\\ 0 & 0 & 3 & -6 \\\\ 0 & 1 & 3 & -7 \\end{vmatrix}$$
            <p>Cseréljük fel a $2.$ és a $4.$ sort ($-1$-es előjelváltás):</p>
            $$= -2 \\cdot \\begin{vmatrix} 1 & 2 & 1 & 4 \\\\ 0 & 1 & 3 & -7 \\\\ 0 & 0 & 3 & -6 \\\\ 0 & 0 & 4 & -5 \\end{vmatrix}$$
            <p>A jobb alsó $2 \\times 2$-es blokk determinánsa: $3 \\cdot (-5) - (-6) \\cdot 4 = -15 + 24 = 9$. Így a determináns értéke:</p>
            $$\\det = -2 \\cdot (1 \\cdot 1 \\cdot 9) = \\mathbf{-18}$$
        `
    },
    {
        id: "gyujt-56",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "56. feladat (E0) – Kifejtés és sorműveletek",
        points: "E0",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát:</p>
            $$\\begin{pmatrix} 2 & 0 & 0 & 1 \\\\ 3 & 2 & 0 & 0 \\\\ 4 & 3 & 2 & 0 \\\\ 5 & 4 & 3 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Fejtsük ki a determinánst az $1.$ sor szerint ($a_{11} = 2$, előjel $+1$; $a_{14} = 1$, előjel $(-1)^{1+4} = -1$):</p>
            $$\\det = 2 \\cdot \\begin{vmatrix} 2 & 0 & 0 \\\\ 3 & 2 & 0 \\\\ 4 & 3 & 2 \\end{vmatrix} - 1 \\cdot \\begin{vmatrix} 3 & 2 & 0 \\\\ 4 & 3 & 2 \\\\ 5 & 4 & 3 \\end{vmatrix}$$
            <p>Az első rész egy alsó háromszögmátrix, determinánsa $2 \\cdot 2 \\cdot 2 = 8$. A második $3 \\times 3$-as determinánsnál vonjuk ki az $1.$ sort a $2.$ sorból ($R_2 - R_1$) és a $2.$ sort a $3.$ sorból ($R_3 - R_2$):</p>
            $$\\begin{vmatrix} 3 & 2 & 0 \\\\ 1 & 1 & 2 \\\\ 1 & 1 & 1 \\end{vmatrix} \\xrightarrow{R_3 - R_2} \\begin{vmatrix} 3 & 2 & 0 \\\\ 1 & 1 & 2 \\\\ 0 & 0 & -1 \\end{vmatrix} = -1 \\cdot (3 \\cdot 1 - 2 \\cdot 1) = -1$$
            <p>Így a teljes determináns: $2 \\cdot 8 - 1 \\cdot (-1) = 16 + 1 = \\mathbf{17}$.</p>
        `
    },
    {
        id: "gyujt-58",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "58. feladat (M0) – Paralelepipedon térfogata",
        points: "M0",
        imsc: false,
        statementHtml: `
            <p>Legyen egy paralelepipedon egyik csúcsa az origó, az ezzel szomszédos három csúcsa pedig $A(0; 1; -2)$, $B(1; 1; 5)$, illetve $C(1; 3; -1)$. Határozzuk meg a paralelepipedon térfogatát!</p>
        `,
        solutionHtml: `
            <p>Az origóból kiinduló élvektorok által kifeszített paralelepipedon térfogata megegyezik a vektorokból alkotott mátrix determinánsának abszolút értékével:</p>
            $$\\det \\begin{pmatrix} 0 & 1 & -2 \\\\ 1 & 1 & 5 \\\\ 1 & 3 & -1 \\end{pmatrix} = 0 + 5 - 6 - (-2 + 0 - 1) = -1 - (-3) = 2$$
            <p>Tehát a paralelepipedon térfogata $V = |2| = \\mathbf{2}$.</p>
        `
    },
    {
        id: "gyujt-60b",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "60. b) feladat (M1) – Mátrixszorzat determinánsa",
        points: "M1",
        imsc: false,
        statementHtml: `
            <p>A $4 \\times 4$-es $A$ és $B$ mátrixok $i$-edik sorának és $j$-edik oszlopának kereszteződésében álló elemet jelölje $a_{i,j}$, illetve $b_{i,j}$ minden $1 \\le i, j \\le 4$ esetén. Tegyük fel, hogy</p>
            $$a_{i,j} = \\begin{cases} i + j, & \\text{ha } j = 1, 2, \\\\ 9 - i - j, & \\text{ha } j = 3, 4; \\end{cases} \\qquad b_{i,j} = \\begin{cases} j, & \\text{ha } i = 1, 3, \\\\ 1 - j, & \\text{ha } i = 2, 4, \\end{cases}$$
            <p>minden $1 \\le i, j \\le 4$ esetén. Határozzuk meg a $B \\cdot A$ mátrix determinánsát!</p>
        `,
        solutionHtml: `
            <p>A determinánsok szorzástétele miatt $\\det(B \\cdot A) = \\det(B) \\cdot \\det(A)$. Vizsgáljuk meg a $B$ mátrixot:</p>
            $$B = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 0 & -1 & -2 & -3 \\\\ 1 & 2 & 3 & 4 \\\\ 0 & -1 & -2 & -3 \\end{pmatrix}$$
            <p>Mivel $B$-nek két egyforma sora van ($1.$ és $3.$ sor), ezért $\\det(B) = 0$. Következésképpen:</p>
            $$\\det(B \\cdot A) = 0 \\cdot \\det(A) = \\mathbf{0}$$
        `
    },
    {
        id: "gyujt-61",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "61. feladat (M1) – Hatványmátrix determinánsa",
        points: "M1",
        imsc: false,
        statementHtml: `
            <p>Döntsük el az alábbi állításokról, hogy teljesülnek-e tetszőleges $A$ négyzetes mátrixra! ($E$-vel jelöltük az egységmátrixot.)</p>
            <ol type="a">
                <li>Ha van olyan $k \\ge 1$ egész szám, amelyre $A^k = E$, akkor $\\det A = 1$ vagy $\\det A = -1$.</li>
                <li>Ha $\\det A = 1$ vagy $\\det A = -1$, akkor van olyan $k \\ge 1$ egész szám, amelyre $A^k = E$.</li>
            </ol>
        `,
        solutionHtml: `
            <ol type="a">
                <li><strong>Igaz.</strong> A szorzástételből $(\\det A)^k = \\det(A^k) = \\det E = 1$. Mivel $\\det A$ valós szám, és egy valós szám $k$-adik hatványa csak akkor lehet $1$, ha az alap $1$ vagy $-1$, ezért $\\det A \\in \\{1, -1\\}$.</li>
                <li><strong>Hamis.</strong> Ellenpélda: legyen $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$. Ekkor $\\det A = 1$, de teljes indukcióval $A^k = \\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix} \\ne E$ minden $k \\ge 1$ esetén.</li>
            </ol>
        `
    },
    {
        id: "gyujt-62",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "62. feladat (SM2) – 100. hatvány és determináns előjele",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Létezik-e olyan $2 \\times 2$-es valós $A$ mátrix, melyre $A^{100} = \\begin{pmatrix} 3 & 6 \\\\ 5 & 4 \\end{pmatrix}$?</p>
        `,
        solutionHtml: `
            <p><strong>Nem létezik.</strong> Ha lenne ilyen valós $A$ mátrix, akkor a szorzástétel alapján:</p>
            $$(\\det A)^{100} = \\det(A^{100}) = \\begin{vmatrix} 3 & 6 \\\\ 5 & 4 \\end{vmatrix} = 3 \\cdot 4 - 6 \\cdot 5 = 12 - 30 = -18$$
            <p>Mivel $A$ elemei valósak, $\\det A \\in \\mathbb{R}$, így a páros ($100.$) hatványa nemnegatív ($(\\det A)^{100} \\ge 0$), ami ellentmond annak, hogy $-18 &lt; 0$.</p>
        `
    },
    {
        id: "gyujt-63",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "63. feladat (SM2) – Racionális mátrix 100. hatványa",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Létezik-e olyan $2 \\times 2$-es $A$ mátrix, melynek minden eleme racionális és melyre</p>
            $$A^{100} = \\begin{pmatrix} 3 & 6 \\\\ 5 & 11 \\end{pmatrix}?$$
        `,
        solutionHtml: `
            <p><strong>Nem létezik.</strong> Ha $A$ minden eleme racionális, akkor $\\det A \\in \\mathbb{Q}$ is racionális szám. Ekkor a szorzástételből:</p>
            $$(\\det A)^{100} = \\det(A^{100}) = \\begin{vmatrix} 3 & 6 \\\\ 5 & 11 \\end{vmatrix} = 3 \\cdot 11 - 6 \\cdot 5 = 33 - 30 = 3$$
            <p>Viszont nincs olyan racionális szám, amelynek $100.$ hatványa $3$ lenne (hiszen $\\sqrt[100]{3}$ irracionális), így nem létezik ilyen mátrix.</p>
        `
    },
    {
        id: "gyujt-66",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "66. feladat (SM1) – Sorszorzás és skalárszoros determinánsa",
        points: "SM1",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ nem $0$ determinánsú $9 \\times 9$-es mátrix, $A'$ pedig az a mátrix, amit $A$ első sorának $\\lambda$-val való szorzásával kapunk. Mennyi lehet $\\lambda$ értéke, ha tudjuk, hogy $\\det(A') = \\det(\\lambda A)$?</p>
        `,
        solutionHtml: `
            <p>Egy sor $\\lambda$-val való szorzása a determinánst $\\lambda$-szorosára változtatja: $\\det(A') = \\lambda \\det(A)$.</p>
            <p>A teljes $9 \\times 9$-es mátrix $\\lambda$-val való szorzásakor mind a $9$ sort megszorozzuk $\\lambda$-val, így $\\det(\\lambda A) = \\lambda^9 \\det(A)$. Tehát:</p>
            $$\\lambda \\det(A) = \\lambda^9 \\det(A)$$
            <p>Mivel $\\det(A) \\ne 0$, oszthatunk vele: $\\lambda^9 - \\lambda = 0 \\implies \\lambda(\\lambda^8 - 1) = 0$. A valós megoldások: <strong>$\\lambda \\in \\{0, 1, -1\\}$</strong>.</p>
        `
    },
    {
        id: "gyujt-67",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "67. feladat (S1) – Mátrix skalárszorosának determinánsa",
        points: "S1",
        imsc: false,
        statementHtml: `
            <p>Egy nem $0$ determinánsú $n \\times n$-es négyzetes mátrix minden elemét megszorozzuk $c$-vel. Mennyi lehet $c$ értéke, ha a mátrix determinánsa változatlan marad?</p>
        `,
        solutionHtml: `
            <p>Ha egy $n \\times n$-es $A$ mátrix minden elemét $c$-vel szorozzuk, akkor $\\det(cA) = c^n \\det(A)$. A feltétel szerint:</p>
            $$c^n \\det(A) = \\det(A)$$
            <p>Mivel $\\det(A) \\ne 0$, egyszerűsítve $c^n = 1$ adódik. Így ha $n$ páratlan, akkor <strong>$c = 1$</strong>; ha $n$ páros, akkor <strong>$c = 1$ vagy $c = -1$</strong>.</p>
        `
    },
    {
        id: "gyujt-68",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "68. feladat (SE2) – Számtani sorozatú sorokból álló mátrix",
        points: "SE2",
        imsc: false,
        statementHtml: `
            <p>Egy legalább $3 \\times 3$-as, négyzetes mátrix minden sora számtani sorozat. Mennyi lehet a determinánsa?</p>
        `,
        solutionHtml: `
            <p>Minden számtani sorozatban a $3.$ elem az első két elemből lineárisan kifejezhető: ha az $i$-edik sor első eleme $a_i$ és differenciája $d_i$, akkor az első három oszlop elemei $(a_i, \\; a_i + d_i, \\; a_i + 2d_i)$.</p>
            <p>Ezért az első három oszlop között fennáll a $C_3 = 2C_2 - C_1$ lineáris összefüggés, vagyis az első három oszlop lineárisan összefüggő. Így a determináns értéke minden esetben <strong>$0$</strong>.</p>
        `
    },
    {
        id: "gyujt-69",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "69. feladat (M2) – Definíció szerinti nemnulla szorzattagok",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi determináns definíció szerinti kiszámításakor keletkező összes nemnulla szorzatot és ezek előjelét!</p>
            $$\\begin{vmatrix} 6 & 0 & 0 & 6 & 2 \\\\ 3 & 1 & 0 & 5 & 7 \\\\ 0 & 0 & 8 & 0 & 0 \\\\ 0 & 0 & 3 & 1 & 2 \\\\ 5 & 0 & 8 & 0 & 0 \\end{vmatrix}$$
        `,
        solutionHtml: `
            <p>Vizsgáljuk a ritka sorokat és oszlopokat a permutáció rögzítéséhez:</p>
            <ul>
                <li>A $3.$ sorban csak a $3.$ elem ($8$) nem nulla, így $p(3) = 3$.</li>
                <li>Ekkor az $5.$ sorban már csak az $1.$ elem ($5$) választható, így $p(5) = 1$.</li>
                <li>A $2.$ oszlopban már csak a $2.$ sor eleme ($1$) nem nulla, így $p(2) = 2$.</li>
            </ul>
            <p>A fennmaradó $1.$ és $4.$ sorba a $4$ és $5$ oszlopok kerülhetnek, tehát <strong>$2$ nemnulla szorzattag</strong> létezik:</p>
            <ol>
                <li><strong>$p = (4, 2, 3, 5, 1)$ permutáció:</strong><br>
                Inverziók: $(4, 2), (4, 3), (4, 1), (2, 1), (3, 1), (5, 1)$ — összesen $6$ darab, így az előjel $(-1)^6 = \\mathbf{+1}$.<br>
                A szorzat értéke: $6 \\cdot 1 \\cdot 8 \\cdot 2 \\cdot 5 = \\mathbf{480}$.</li>
                <li><strong>$p = (5, 2, 3, 4, 1)$ permutáció:</strong><br>
                Inverziók: $(5, 2), (5, 3), (5, 4), (5, 1), (2, 1), (3, 1), (4, 1)$ — összesen $7$ darab, így az előjel $(-1)^7 = \\mathbf{-1}$.<br>
                A szorzat értéke: $2 \\cdot 1 \\cdot 8 \\cdot 1 \\cdot 5 = \\mathbf{80}$ (előjellel együtt $-80$).</li>
            </ol>
        `
    },
    {
        id: "gyujt-70",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "70. feladat (M2) – 5×5-ös determináns definíció alapján",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Számítsuk ki az alábbi determináns értékét a determináns definíciója szerint! (A megoldásban tehát ne használjunk semmilyen, a determinánsra vonatkozó tételt vagy azonosságot, pusztán a definícióra alapozva határozzuk meg az értékét.)</p>
            $$\\begin{vmatrix} 0 & 0 & 3 & 0 & 8 \\\\ 2 & 1 & 0 & \\sqrt{5} & 0 \\\\ 2 & 0 & 0 & \\sqrt{5} & 0 \\\\ 2 & 0 & 0 & 0 & 4 \\\\ 0 & 2 & 3 & 0 & 0 \\end{vmatrix}$$
        `,
        solutionHtml: `
            <p>Kövessük végig a lehetséges permutációkat a ritka sorok/oszlopok mentén:</p>
            <ul>
                <li>A $3.$ oszlopban csak az $1.$ ($3$) és az $5.$ ($3$) sorban van nemnulla elem.</li>
                <li>A $2.$ oszlopban csak a $2.$ ($1$) és az $5.$ ($2$) sorban van nemnulla elem.</li>
                <li>A $4.$ oszlopban csak a $2.$ ($\\sqrt{5}$) és a $3.$ ($\\sqrt{5}$) sorban van nemnulla elem.</li>
            </ul>
            <p><strong>1. eset: $p(5) = 3$</strong> (az $5.$ sor a $3.$ oszlopot választja). Ekkor a $3.$ oszlop foglalt, így az $1.$ sorból csak $p(1) = 5$ lehet. Emiatt a $4.$ sorból csak $p(4) = 1$ marad. A $2.$ és $3.$ sorra a $2$ és $4$ oszlopok jutnak, de a $3.$ sor $2.$ oszlopa $0$, ezért $p(3) = 4$ és $p(2) = 2$.<br>
            Permutáció: <strong>$(5, 2, 4, 1, 3)$</strong>.<br>
            Inverziók száma: $(5,2), (5,4), (5,1), (5,3), (2,1), (4,1), (4,3)$ $\\implies 7$ inverzió, előjel $(-1)^7 = -1$.<br>
            Tag értéke: $-1 \\cdot (8 \\cdot 1 \\cdot \\sqrt{5} \\cdot 2 \\cdot 3) = -48\\sqrt{5}$.</p>
            <p><strong>2. eset: $p(5) = 2$</strong> (az $5.$ sor a $2.$ oszlopot választja). Ekkor a $2.$ oszlop foglalt, így a $2.$ sorban csak $p(2) = 4$ lehet ($2.$ oszlop már foglalt). Ekkor a $4.$ oszlop is foglalt, ezért a $3.$ sorból csak $p(3) = 1$ marad. Ezzel az $1.$ oszlop is foglalt, tehát a $4.$ sorban csak $p(4) = 5$, végül az $1.$ sorban $p(1) = 3$ választható.<br>
            Permutáció: <strong>$(3, 4, 1, 5, 2)$</strong>.<br>
            Inverziók száma: $(3,1), (3,2), (4,1), (4,2), (5,2)$ $\\implies 5$ inverzió, előjel $(-1)^5 = -1$.<br>
            Tag értéke: $-1 \\cdot (3 \\cdot \\sqrt{5} \\cdot 2 \\cdot 4 \\cdot 2) = -48\\sqrt{5}$.</p>
            <p>Más nemnulla szorzattag nincs, így a determináns értéke: $-48\\sqrt{5} - 48\\sqrt{5} = \\mathbf{-96\\sqrt{5}}$.</p>
        `
    },
    {
        id: "gyujt-73",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "73. feladat (M2) – Paraméteres determináns",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi determináns értékét a $c$ paraméter függvényében:</p>
            $$\\begin{vmatrix} c & 2 & 3 \\\\ 1 & 1 & 5 \\\\ 2 & 3 & 2c \\end{vmatrix}$$
        `,
        solutionHtml: `
            <p>Alkalmazzuk a Sarrus-szabályt a $3 \\times 3$-as determinánsra:</p>
            $$\\det = (c \\cdot 1 \\cdot 2c + 2 \\cdot 5 \\cdot 2 + 3 \\cdot 1 \\cdot 3) - (3 \\cdot 1 \\cdot 2 + 2 \\cdot 1 \\cdot 2c + c \\cdot 5 \\cdot 3)$$
            $$= (2c^2 + 20 + 9) - (6 + 4c + 15c) = \\mathbf{2c^2 - 19c + 23}$$
        `
    },
    {
        id: "gyujt-87",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "87. feladat (M2) – Közös képvektor és det(A - B)",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Legyen $\\underline{x} \\in \\mathbb{R}^n$ tetszőleges, nullvektortól különböző vektor, $A$ és $B$ pedig olyan $n \\times n$-es mátrixok, melyekre teljesül, hogy $A\\underline{x} = B\\underline{x}$. Igaz-e, hogy ekkor biztosan teljesül, hogy $\\det(A - B) = 0$?</p>
        `,
        solutionHtml: `
            <p><strong>Igaz.</strong> Az $A\\underline{x} = B\\underline{x}$ egyenlet átrendezésével $(A - B)\\underline{x} = \\underline{0}$ adódik.</p>
            <p>Ez azt jelenti, hogy az $(A - B)\\underline{x} = \\underline{0}$ homogén lineáris egyenletrendszernek van nemtriviális ($\\underline{x} \\ne \\underline{0}$) megoldása. Ez pontosan akkor lehetséges, ha az együtthatómátrix szinguláris, azaz <strong>$\\det(A - B) = 0$</strong>.</p>
        `
    },
    {
        id: "gyujt-90",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "90. feladat (M2) – Ciklikus eltolás paritása",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Legyen $\\sigma = (\\sigma(1), \\sigma(2), \\dots, \\sigma(100))$ az $1, 2, \\dots, 100$ elemek egy permutációja. Definiáljuk $\\sigma'$-t a következőképp:</p>
            $$\\sigma'(i) = \\begin{cases} \\sigma(i+1), & \\text{ha } 1 \\le i \\le 99, \\\\ \\sigma(1), & \\text{ha } i = 100. \\end{cases}$$
            <p>Mutassuk meg, hogy $I(\\sigma)$ és $I(\\sigma')$ ellenkező paritású!</p>
        `,
        solutionHtml: `
            <p>A $\\sigma'$ permutációt úgy kapjuk meg $\\sigma$-ból, hogy az első elemet, $\\sigma(1)$-et egymás után felcseréljük a tőle jobbra álló összes elemmel ($99$ darab szomszédos cserével a legvégére mozgatjuk).</p>
            <p>Mivel minden egyes szomszédos elemcsere pontosan $1$-gyel növeli vagy csökkenti az inverziók számát (tehát megváltoztatja annak paritását), és $99$ (páratlan számú) ilyen lépést hajtottunk végre, ezért $I(\\sigma)$ és $I(\\sigma')$ <strong>ellenkező paritásúak</strong>.</p>
        `
    },
    {
        id: "gyujt-91",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "91. feladat (SM3) – Pascal-háromszög mátrix determinánsa",
        points: "SM3",
        imsc: false,
        statementHtml: `
            <p>Az $n \\times n$-es $A$ mátrix első sorának és első oszlopának minden eleme $1$. A mátrix minden, nem az első sorban és nem az első oszlopban álló eleme a tőle balra és a felette található két elem összege (képlettel: $a_{i,j} = a_{i-1,j} + a_{i,j-1}$ minden $2 \\le i, j \\le n$ esetén). Mutassuk meg, hogy $\\det A = 1$!</p>
        `,
        solutionHtml: `
            <p>Alkalmazzunk sorműveleteket alulról felfelé haladva: vonjuk ki az $n$-edik sorból az $(n-1)$-ediket, majd az $(n-1)$-edikből az $(n-2)$-ediket, és így tovább, egészen a $2.$ sorból az $1.$ sort ($R_i - R_{i-1}$ minden $i = n, n-1, \\dots, 2$-re).</p>
            <p>A képzési szabály miatt $a_{i,j} - a_{i-1,j} = a_{i,j-1}$ (az első oszlopban pedig $1 - 1 = 0$), így az új mátrix első oszlopa $(1, 0, \\dots, 0)^T$, a jobb alsó $(n-1) \\times (n-1)$-es részmátrixa pedig pontosan az $(n-1) \\times (n-1)$-es Pascal-mátrix lesz.</p>
            <p>Az $1.$ oszlop szerint kifejtve a determináns változatlan marad, így $n$ szerinti teljes indukcióval $\\det A_n = \\det A_{n-1} = \\dots = \\det A_1 = \\mathbf{1}$.</p>
        `
    },
    {
        id: "gyujt-92",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "92. feladat (SE3) – Főátlóban 0, kívül 1 mátrix determinánsa",
        points: "SE3",
        imsc: false,
        statementHtml: `
            <p>Legyen $M$ az az $n \\times n$-es mátrix, melynek főátlójában minden elem $0$, főátlóján kívül pedig minden elem $1$. Határozzuk meg $M$ determinánsát!</p>
        `,
        solutionHtml: `
            <p>Adjuk hozzá az $1.$ sorhoz az összes többi sort ($R_1 + R_2 + \\dots + R_n$). Ekkor az $1.$ sor minden eleme $(n - 1)$ lesz, amelyet kiemelhetünk a determináns elé:</p>
            $$\\det(M) = (n - 1) \\cdot \\begin{vmatrix} 1 & 1 & 1 & \\dots & 1 \\\\ 1 & 0 & 1 & \\dots & 1 \\\\ 1 & 1 & 0 & \\dots & 1 \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & 1 & 1 & \\dots & 0 \\end{vmatrix}$$
            <p>Most vonjuk ki az $1.$ sort az összes többi sorból ($R_i - R_1$ minden $i = 2, \\dots, n$-re). Így egy felső háromszögmátrixot kapunk, amelynek főátlójában az első elem $1$, a többi $(n - 1)$ darab elem pedig $-1$:</p>
            $$\\det(M) = (n - 1) \\cdot \\begin{vmatrix} 1 & 1 & 1 & \\dots & 1 \\\\ 0 & -1 & 0 & \\dots & 0 \\\\ 0 & 0 & -1 & \\dots & 0 \\\\ \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & 0 & \\dots & -1 \\end{vmatrix} = \\mathbf{(-1)^{n-1}(n - 1)}$$
        `
    },
    {
        id: "gyujt-98",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "98. feladat (S3) – Kommutáló mátrixok egyenlősége",
        points: "S3",
        imsc: false,
        statementHtml: `
            <p>Legyenek $A$ és $B$ olyan négyzetes mátrixok, melyekre $A^2 = B^2$, $AB = BA$ és $A + B$ determinánsa nem $0$. Igaz-e, hogy ilyenkor $A = B$?</p>
        `,
        solutionHtml: `
            <p><strong>Igaz.</strong> Mivel $A$ és $B$ felcserélhető ($AB = BA$), a nevezetes szorzat analógiájára fennáll az alábbi azonosság:</p>
            $$(A + B)(A - B) = A^2 - AB + BA - B^2 = A^2 - B^2 = 0$$
            <p>Mivel $\\det(A + B) \\ne 0$, létezik az $(A + B)^{-1}$ inverz mátrix. Szorozzuk meg az egyenletet balról $(A + B)^{-1}$-gyel:</p>
            $$A - B = (A + B)^{-1} \\cdot 0 = 0 \\implies \\mathbf{A = B}$$
        `
    },
    {
        id: "gyujt-100",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "100. feladat (SM3) – 5×5-ös mátrix 6 egyessel",
        points: "SM3",
        imsc: false,
        statementHtml: `
            <p>Egy $5 \\times 5$-ös mátrixban $6$ egyes és $19$ nulla szerepel. Mutassuk meg, hogy a determinánsa $0$, $1$ vagy $-1$!</p>
        `,
        solutionHtml: `
            <p>A skatulyaelv szerint ha $6$ darab $1$-es van az $5$ sorban, akkor van olyan sor, amelyben legalább két $1$-es áll. Mivel összesen $6$ egyes van, a maradék $4$ sorban legfeljebb $6 - 2 = 4$ egyes szerepelhet.</p>
            <ul>
                <li>Ha valamelyik másik sorban $0$ egyes van, akkor az a sor csupa nulla, tehát $\\det A = 0$.</li>
                <li>Ellenkező esetben az adott sorban pontosan két $1$-es van, a másik négy sor mindegyikében pedig pontosan egy $1$-es. Ekkor a determináns definíciója szerinti $5!$ szorzattag közül legfeljebb egyetlen tag lehet nemnulla (hiszen a négy egy-egyes sor egyértelműen rögzíti saját oszlopát, és az ötödik sorban csak az egyetlen szabadon maradt oszlop választható), amelynek értéke $+1$, $-1$ vagy $0$.</li>
            </ul>
            <p>Tehát $\\det A \\in \\{-1, 0, 1\\}$.</p>
        `
    },
    {
        id: "gyujt-101",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "101. feladat (S3) – 5×5-ös mátrix 7 egyessel",
        points: "S3",
        imsc: false,
        statementHtml: `
            <p>Egy $5 \\times 5$-ös mátrixban $7$ egyes és $18$ nulla szerepel. Mutassuk meg, hogy a determinánsa $0$, $1$ vagy $-1$!</p>
        `,
        solutionHtml: `
            <p>A skatulyaelv alapján van olyan sor, amelyben legalább két $1$-es áll. Ha van csupa nulla sor, akkor $\\det A = 0$. Ha nincs csupa nulla sor, akkor a $7$ darab $1$-es soronkénti eloszlása csak $(3, 1, 1, 1, 1)$ vagy $(2, 2, 1, 1, 1)$ lehet:</p>
            <ul>
                <li>A $(3, 1, 1, 1, 1)$ esetben a négy egy-egyes sor legfeljebb $4$ oszlopot fed le, így az ötödik (három-egyes) sorból legfeljebb egy szabad oszlop választható — azaz legfeljebb $1$ nemnulla szorzattag van.</li>
                <li>A $(2, 2, 1, 1, 1)$ esetben a három egy-egyes sor rögzít legfeljebb $3$ oszlopot. A fennmaradó két (két-egyes) sor csak akkor adhatna $2$ nemnulla szorzattagot, ha mindkét sor ugyanabban a két szabad oszlopban tartalmazná az $1$-eseit. Ekkor viszont ez a két sor megegyezne egymással, ami miatt $\\det A = 0$!</li>
            </ul>
            <p>Ha pedig a két sor nem egyezik meg, akkor legfeljebb $1$ nemnulla szorzattag keletkezik, így $\\det A \\in \\{-1, 0, 1\\}$.</p>
        `
    },
    {
        id: "gyujt-102",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "102. feladat (3) – 5×5-ös mátrix 8 egyessel és 2-es determinánssal",
        points: "3",
        imsc: false,
        statementHtml: `
            <p>Adjunk példát olyan $5 \\times 5$-ös mátrixra, melyben $8$ egyes és $17$ nulla szerepel, a determinánsa pedig $2$!</p>
        `,
        solutionHtml: `
            <p>Legyen a mátrix blokkdiagonális: a bal felső sarokban egy $3 \\times 3$-as, két-egyes sorokból álló mátrix (determinánsa $2$), a jobb alsó sarokban pedig egy $2 \\times 2$-es egységmátrix:</p>
            $$A = \\begin{pmatrix} 1 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 1 & 0 & 0 \\\\ 1 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 0 & 1 \\end{pmatrix}$$
            <p>Az egyesek száma $2 + 2 + 2 + 1 + 1 = 8$, a nullák száma $25 - 8 = 17$, és a determináns értéke:</p>
            $$\\det A = \\begin{vmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{vmatrix} \\cdot \\begin{vmatrix} 1 & 0 \\\\ 0 & 1 \\end{vmatrix} = (1 + 1 + 0 - 0) \\cdot 1 = \\mathbf{2}$$
        `
    },
    {
        id: "gyujt-103",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "103. feladat (SM2) – Paritási vizsgálat",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Egy $5 \\times 5$-ös mátrixban háromszor szerepel a $0$, négyszer az $1$ és tizennyolcszor a $2$. Mutassuk meg, hogy a mátrix determinánsa nem $1$!</p>
        `,
        solutionHtml: `
            <p>A skatulyaelv szerint mivel csak $4$ darab páratlan elem (azaz $1$-es) van a mátrixban, az $5$ sor közül legalább egy sorban kizárólag páros elemek ($0$ vagy $2$) szerepelnek.</p>
            <p>A determináns definíciója szerint minden egyes szorzattag tartalmaz pontosan egy elemet ebből a csupa páros sorból, így minden szorzattag páros. Páros számok előjeles összege pedig mindig páros, ezért $\\det A$ páros szám, így <strong>nem lehet $1$</strong>.</p>
        `
    },
    {
        id: "gyujt-104",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "104. feladat (S2) – Mátrix 1 nullával és ±1 elemekkel",
        points: "S2",
        imsc: false,
        statementHtml: `
            <p>Egy $5 \\times 5$-ös mátrixban egyszer szerepel a $0$, minden más elem $1$ vagy $-1$. Mutassuk meg, hogy a mátrix determinánsa nem $1$ és nem $-1$!</p>
        `,
        solutionHtml: `
            <p>Alkalmazzunk olyan sor- és oszlopcseréket, hogy a $0$ a bal felső sarokba kerüljön (ez csak előjelet válthat). A maradék $24$ helyen $\\pm 1$ áll. A sorműveletek szabályai szerint az $1.$ sor kivételével minden sorból vonjuk ki vagy adjuk hozzá az $1.$ sort úgy, hogy az $1.$ oszlop $2$–$5.$ elemei $0$-k legyenek (mivel az $1.$ oszlopban az $1.$ elem $0$, a többi $\\pm 1$, így az $1.$ oszlopban $a_{i1} \\in \\{1, -1\\}$, ezért az $R_i \\mp a_{i1} R_1$ műveletekkel az új $2$–$5.$ sorok minden eleme $0, 2$ vagy $-2$ lesz!).</p>
            <p>A keletkező $5 \\times 5$-ös mátrixnak az $1.$ oszlopát kivéve a $2$–$5.$ sorok összes eleme páros, tehát minden $4 \\times 4$-es részmátrixában minden elem osztható $2$-vel. Így az $1.$ oszlop szerint kifejtve $\\det A$ osztható $2^4 = 16$-tal, következésképpen <strong>nem lehet $1$ és nem lehet $-1$</strong>.</p>
        `
    },
    {
        id: "gyujt-105",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "105. feladat (S2) – 5×5-ös mátrix 3 nullával és 22 egyessel",
        points: "S2",
        imsc: false,
        statementHtml: `
            <p>Létezik-e olyan nem nulla determinánsú $5 \\times 5$-ös mátrix, melyben $3$ nulla és $22$ egyes szerepel?</p>
        `,
        solutionHtml: `
            <p><strong>Nem létezik.</strong> Az $5$ sorban összesen $3$ darab $0$ helyezkedik el, ezért a skatulyaelv szerint legalább $5 - 3 = 2$ olyan sor van, amelyben egyáltalán nincs $0$.</p>
            <p>Ebben a két sorban minden elem $1$-es, tehát a mátrixnak van két egyforma sora, ami miatt a determinánsa minden esetben <strong>$0$</strong>.</p>
        `
    },
    {
        id: "gyujt-106",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "106. feladat (SM2) – Minden előjeles aldetermináns 0",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Létezik-e olyan $5 \\times 5$-ös mátrix, melynek egyetlen eleme sem $0$ és minden előjeles aldeterminánsa $0$?</p>
        `,
        solutionHtml: `
            <p><strong>Igen, létezik.</strong> Legyen például $A$ az az $5 \\times 5$-ös mátrix, amelynek minden eleme $1$.</p>
            <p>Ekkor egyetlen eleme sem $0$, és bármelyik sorát és oszlopát elhagyva olyan $4 \\times 4$-es részmátrixot kapunk, amelynek minden eleme $1$ (van két egyforma sora), így minden előjeles aldeterminánsa $0$.</p>
        `
    },
    {
        id: "gyujt-107",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "107. feladat (SM3) – Pontosan egy nemnulla előjeles aldetermináns",
        points: "SM3",
        imsc: false,
        statementHtml: `
            <p>Létezik-e olyan $5 \\times 5$-ös mátrix, melynek egyetlen eleme sem $0$ és pontosan egy olyan előjeles aldeterminánsa van, mely nem $0$?</p>
        `,
        solutionHtml: `
            <p><strong>Nem létezik.</strong> Tegyük fel indirekt módon, hogy létezik ilyen $A$ mátrix, és az egyetlen nemnulla előjeles aldeterminánsa az $(1, 1)$-es elemhez tartozik ($A_{11} \\ne 0$, minden más $A_{ij} = 0$). Ekkor az $A_{11}$ részmátrix ($4 \\times 4$-es) sorai és oszlopai lineárisan függetlenek, így $r(A) \\ge 4$.</p>
            <p>Másrészt $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$. Mivel $\\operatorname{adj}(A)$-nak csak a bal felső eleme ($A_{11}$) nem nulla, az $A \\cdot \\operatorname{adj}(A)$ szorzat első oszlopa $A_{11} \\cdot \\underline{a}_1$ (ahol $\\underline{a}_1$ az $A$ első oszlopa, amelynek minden eleme nem nulla). Viszont $\\det(A) \\cdot I$ első oszlopában a $2$–$5.$ elemek $0$-k, ami ellentmond annak, hogy $A_{11} \\ne 0$ és $a_{i1} \\ne 0$.</p>
        `
    },
    {
        id: "gyujt-108",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "108. feladat (SM3) – 30 nemnulla szorzattag és nullák száma",
        points: "SM3",
        imsc: false,
        statementHtml: `
            <p>Egy $5 \\times 5$-ös mátrix determinánsának definíció szerinti kiszámításakor $30$ nullától különböző szorzatot kapunk. Igaz-e, hogy ekkor a mátrix legfeljebb $15$ nullát tartalmaz?</p>
        `,
        solutionHtml: `
            <p><strong>Igaz.</strong> Sőt, még kevesebb nullát tartalmazhat: ha a mátrixban legalább $15$ nulla van, akkor a nemnulla elemek száma legfeljebb $25 - 15 = 10$.</p>
            <p>Jelölje $k_i$ az $i$-edik sorban lévő nemnulla elemek számát ($i = 1, \\dots, 5$). Ekkor a nemnulla szorzattagok száma legfeljebb $k_1 \\cdot k_2 \\cdot k_3 \\cdot k_4 \\cdot k_5$, ahol $\\sum_{i=1}^5 k_i \\le 10$.</p>
            <p>A számtani-mértani közép egyenlőtlensége (vagy az egész számok szorzatának maximuma) szerint $\\sum k_i = 10$ mellett a szorzat maximuma $2^5 = 32$, amely csak $k_1 = k_2 = k_3 = k_4 = k_5 = 2$ esetén érhető el. Ha $15$ nulla van ($\\sum k_i = 10$), a $(2, 2, 2, 2, 2)$ eloszlásnál viszont $32$ nemnulla tagot kapnánk (vagy ha van közös oszlop, akkor legfeljebb $24$-et vagy $16$-ot — sosem pontosan $30$-at!). Ha pedig $\\ge 16$ nulla van ($\\sum k_i \\le 9$), a szorzat maximuma $2^4 \\cdot 1 = 16 &lt; 30$. Így $30$ nemnulla taghoz legfeljebb $14 &lt; 15$ nulla tartozhat.</p>
        `
    },
    {
        id: "gyujt-109",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "109. feladat (SM3) – Egy elem megváltoztatása 0 determinánsért",
        points: "SM3",
        imsc: false,
        statementHtml: `
            <p>Egy $n \\times n$-es mátrix determinánsa nem $0$. Igaz-e, hogy van olyan eleme, melyet alkalmasan megváltoztatva a kapott mátrix determinánsa $0$ lesz?</p>
        `,
        solutionHtml: `
            <p><strong>Igaz.</strong> Legyen az $A$ mátrix $(1, 1)$-es eleméhez tartozó előjeles aldetermináns $A_{11}$. Az $1.$ sor szerinti kifejtési tétel szerint:</p>
            $$\\det(A) = a_{11} A_{11} + a_{12} A_{12} + \\dots + a_{1n} A_{1n}$$
            <p>Mivel $\\det(A) \\ne 0$, nem lehet minden $A_{1j} = 0$. Válasszunk ki egy olyan $j$-t, amelyre $A_{1j} \\ne 0$, és cseréljük le az $a_{1j}$ elemet a</p>
            $$a'_{1j} = a_{1j} - \\frac{\\det(A)}{A_{1j}}$$
            <p>értékre. Ekkor az új mátrix determinánsa pontosan $\\det(A) - A_{1j} \\cdot \\frac{\\det(A)}{A_{1j}} = \\mathbf{0}$ lesz.</p>
        `
    },
    {
        id: "gyujt-111",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "111. feladat (SM4) – Minden előjeles aldetermináns egyenlő",
        points: "SM4",
        imsc: false,
        statementHtml: `
            <p>Egy $n \\times n$-es ($n \\ge 2$) $A$ mátrixnak minden előjeles aldeterminánsa ugyanannyi. Mutassuk meg, hogy $\\det A = 0$!</p>
        `,
        solutionHtml: `
            <p>Jelölje $c$ az előjeles aldeterminánsok közös értékét ($A_{ij} = c$ minden $1 \\le i, j \\le n$-re). Ekkor az adjungált mátrix minden eleme $c$.</p>
            <p>Ha $c = 0$, akkor az $1.$ sor szerinti kifejtésből $\\det A = \\sum_{j=1}^n a_{1j} \\cdot 0 = 0$.</p>
            <p>Ha $c \\ne 0$, alkalmazzuk a ferde kifejtési tételt az $1.$ sor elemeire és a $2.$ sor előjeles aldeterminánsaira (mivel $n \\ge 2$, létezik $2.$ sor):</p>
            $$0 = \\sum_{j=1}^n a_{1j} A_{2j} = c \\sum_{j=1}^n a_{1j} \\implies \\sum_{j=1}^n a_{1j} = 0$$
            <p>Így az $1.$ sor szerinti rendes kifejtésből is $\\det A = \\sum_{j=1}^n a_{1j} A_{1j} = c \\sum_{j=1}^n a_{1j} = c \\cdot 0 = \\mathbf{0}$.</p>
        `
    },
    {
        id: "gyujt-112",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "112. feladat (SM3) – Bármely elemet 0-ra cserélve változatlan determináns",
        points: "SM3",
        imsc: false,
        statementHtml: `
            <p>Egy $n \\times n$-es ($n \\ge 2$) $A$ mátrixra teljesül, hogy bármely elemét $0$-ra kicserélve a determinánsa nem változik. Mutassuk meg, hogy $\\det A = 0$!</p>
        `,
        solutionHtml: `
            <p>Ha az $a_{ij}$ elemet $0$-ra cseréljük, a determináns értéke $a_{ij} A_{ij}$-vel változik meg (a $j$-edik oszlop vagy $i$-edik sor szerinti kifejtés miatt). A feltétel szerint ez a változás minden $(i, j)$ párra $0$, azaz:</p>
            $$a_{ij} A_{ij} = 0 \\quad \\text{minden } 1 \\le i, j \\le n \\text{ esetén.}$$
            <p>Ebből azonnal következik, hogy a determináns az $1.$ sor szerinti kifejtés alapján:</p>
            $$\\det A = \\sum_{j=1}^n a_{1j} A_{1j} = \\sum_{j=1}^n 0 = \\mathbf{0}$$
        `
    },
    {
        id: "gyujt-113",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "113. feladat (S4) – Bármely két elemet kicserélve változatlan determináns",
        points: "S4",
        imsc: false,
        statementHtml: `
            <p>Egy $n \\times n$-es ($n \\ge 2$) $A$ mátrixra teljesül, hogy bármely két elemét kicserélve a determinánsa nem változik. Mutassuk meg, hogy $\\det A = 0$!</p>
        `,
        solutionHtml: `
            <p>Ha a mátrix minden eleme egyenlő egymással, akkor mivel $n \\ge 2$, az első két sora megegyezik, így $\\det A = 0$.</p>
            <p>Tegyük fel, hogy van két különböző elem a mátrixban! Tekintsük az $1.$ és $2.$ sort. Ha a $j$-edik oszlopban $a_{1j}$ és $a_{2j}$ elemet felcseréljük, az új determináns (a $j$-edik oszlop szerinti kifejtéssel):</p>
            $$\\det A' = \\det A - a_{1j} A_{1j} - a_{2j} A_{2j} + a_{2j} A_{1j} + a_{1j} A_{2j} = \\det A - (a_{1j} - a_{2j})(A_{1j} - A_{2j})$$
            <p>Mivel $\\det A' = \\det A$, ezért $(a_{1j} - a_{2j})(A_{1j} - A_{2j}) = 0$, azaz ha $a_{1j} \\ne a_{2j}$, akkor $A_{1j} = A_{2j}$.</p>
            <p>Hasonlóan, ha $a_{1j}$ és $a_{1k}$ elemet cseréljük fel ($j \\ne k$), akkor $(a_{1j} - a_{1k})(A_{1j} - A_{1k}) = 0$. Ebből következik, hogy ha $A$ nem konstans mátrix, akkor minden előjeles aldeterminánsa egyenlő ($A_{ij} = c$), amiből a 111. feladat szerint $\\det A = \\mathbf{0}$.</p>
        `
    },

    // ==========================================
    // AI GYAKORLÓ (ZH-szintű generált feladatok)
    // ==========================================
    {
        id: "ai-gen-1",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "1. gyakorlófeladat (Definíció szerinti számítás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 0 & -2 & 0 \\\\ 4 & 0 & 0 & 3 \\\\ 0 & 1 & 0 & 0 \\\\ -1 & 0 & 0 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Az $1.$ sorban csak a $3.$ elem ($-2$), a $3.$ sorban pedig csak a $2.$ elem ($1$) nem nulla. Így a nemnulla szorzattagokhoz tartozó permutációk $(3, \\dots, 2, \\dots)$ alakúak, tehát pontosan <strong>$2$ darab</strong> nemnulla szorzattag létezik:</p>
            <ul>
                <li><strong>$(3, 1, 2, 4)$ permutáció:</strong> az inverziók száma $2$ ($(3, 1), (3, 2)$), ezért az előjel $(-1)^2 = +1$.<br>
                A tag értéke: $+1 \\cdot (-2 \\cdot 4 \\cdot 1 \\cdot 2) = -16$.</li>
                <li><strong>$(3, 4, 2, 1)$ permutáció:</strong> az inverziók száma $5$ ($(3, 2), (3, 1), (4, 2), (4, 1), (2, 1)$), ezért az előjel $(-1)^5 = -1$.<br>
                A tag értéke: $-1 \\cdot (-2 \\cdot 3 \\cdot 1 \\cdot (-1)) = -6$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = -16 + (-6) = \\mathbf{-22}$.</p>
        `
    },
    {
        id: "ai-gen-2",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "2. gyakorlófeladat (Definíció szerinti számítás – 5×5)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a definíció alapján az alábbi $5 \\times 5$-ös mátrix determinánsát! (A nemnulla szorzattagok számát és azok előjelét is indokoljuk!)</p>
            $$A = \\begin{pmatrix} 0 & 0 & 0 & 3 & 0 \\\\ 2 & 0 & -1 & 0 & 0 \\\\ 0 & 4 & 0 & 0 & 0 \\\\ 1 & 0 & 3 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & -2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>A ritka sorokat megvizsgálva: az $1.$ sorban csak a $4.$ elem ($3$), a $3.$ sorban csak a $2.$ elem ($4$), az $5.$ sorban pedig csak az $5.$ elem ($-2$) nem nulla. Így a permutáció $(4, \\dots, 2, \\dots, 5)$ alakú, és csak a $2.$ és $4.$ sor választhat az $1.$ és $3.$ oszlopok közül (<strong>$2$ nemnulla tag</strong>):</p>
            <ul>
                <li><strong>$(4, 1, 2, 3, 5)$ permutáció:</strong> inverziók száma $3$ ($(4, 1), (4, 2), (4, 3)$), előjel $(-1)^3 = -1$.<br>
                Szorzat: $-1 \\cdot (3 \\cdot 2 \\cdot 4 \\cdot 3 \\cdot (-2)) = +144$.</li>
                <li><strong>$(4, 3, 2, 1, 5)$ permutáció:</strong> inverziók száma $6$ ($(4, 3), (4, 2), (4, 1), (3, 2), (3, 1), (2, 1)$), előjel $(-1)^6 = +1$.<br>
                Szorzat: $+1 \\cdot (3 \\cdot (-1) \\cdot 4 \\cdot 1 \\cdot (-2)) = +24$.</li>
            </ul>
            <p>Összegezve: $\\det(A) = 144 + 24 = \\mathbf{168}$.</p>
        `
    },
    {
        id: "ai-gen-3",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "3. gyakorlófeladat (Gauss-elimináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-eliminációval!</p>
            $$A = \\begin{pmatrix} 2 & -4 & 1 & 3 \\\\ -1 & 2 & 2 & -4 \\\\ 3 & -5 & 4 & 2 \\\\ 1 & -1 & 3 & -2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Cseréljük fel az $1.$ és a $4.$ sort ($-1$-es előjel), majd nullázzuk ki az $1.$ oszlopot ($R_2 + R_1, \\; R_3 - 3R_1, \\; R_4 - 2R_1$):</p>
            $$\\det(A) = -\\begin{vmatrix} 1 & -1 & 3 & -2 \\\\ -1 & 2 & 2 & -4 \\\\ 3 & -5 & 4 & 2 \\\\ 2 & -4 & 1 & 3 \\end{vmatrix} = -\\begin{vmatrix} 1 & -1 & 3 & -2 \\\\ 0 & 1 & 5 & -6 \\\\ 0 & -2 & -5 & 8 \\\\ 0 & -2 & -5 & 7 \\end{vmatrix}$$
            <p>Nullázzuk a $2.$ oszlop alatti elemeket ($R_3 + 2R_2, \\; R_4 + 2R_2$), majd vonjuk ki a $3.$ sort a $4.$ sorból ($R_4 - R_3$):</p>
            $$= -\\begin{vmatrix} 1 & -1 & 3 & -2 \\\\ 0 & 1 & 5 & -6 \\\\ 0 & 0 & 5 & -4 \\\\ 0 & 0 & 5 & -5 \\end{vmatrix} = -\\begin{vmatrix} 1 & -1 & 3 & -2 \\\\ 0 & 1 & 5 & -6 \\\\ 0 & 0 & 5 & -4 \\\\ 0 & 0 & 0 & -1 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata a külső előjellel: $-\\big(1 \\cdot 1 \\cdot 5 \\cdot (-1)\\big) = \\mathbf{5}$.</p>
        `
    },
    {
        id: "ai-gen-4",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "4. gyakorlófeladat (Gauss-elimináció törtek nélkül)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát Gauss-elimináció segítségével!</p>
            $$A = \\begin{pmatrix} 3 & 6 & -2 & 1 \\\\ 1 & 2 & 1 & -2 \\\\ -2 & -3 & 4 & 3 \\\\ 4 & 9 & -1 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Cseréljük fel az $1.$ és $2.$ sort ($-1$-es előjel), nullázzuk az $1.$ oszlopot ($R_2 - 3R_1, \\; R_3 + 2R_1, \\; R_4 - 4R_1$), majd cseréljük fel a $2.$ és $3.$ sort (újabb $-1$-es előjel, így a külső előjel $+1$):</p>
            $$\\det(A) = -\\begin{vmatrix} 1 & 2 & 1 & -2 \\\\ 0 & 0 & -5 & 7 \\\\ 0 & 1 & 6 & -1 \\\\ 0 & 1 & -5 & 10 \\end{vmatrix} = \\begin{vmatrix} 1 & 2 & 1 & -2 \\\\ 0 & 1 & 6 & -1 \\\\ 0 & 0 & -5 & 7 \\\\ 0 & 1 & -5 & 10 \\end{vmatrix}$$
            <p>Végezzük el az $R_4 - R_2$ lépést:</p>
            $$= \\begin{vmatrix} 1 & 2 & 1 & -2 \\\\ 0 & 1 & 6 & -1 \\\\ 0 & 0 & -5 & 7 \\\\ 0 & 0 & -11 & 11 \\end{vmatrix}$$
            <p>A jobb alsó $2 \\times 2$-es blokk determinánsa: $(-5) \\cdot 11 - 7 \\cdot (-11) = -55 + 77 = 22$. Így $\\det(A) = 1 \\cdot 1 \\cdot 22 = \\mathbf{22}$.</p>
        `
    },
    {
        id: "ai-gen-5",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "5. gyakorlófeladat (Kifejtés és sorműveletek – 5×5)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi $5 \\times 5$-ös mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 2 & 1 & 4 & -1 & 3 \\\\ 0 & 3 & 0 & 2 & 0 \\\\ 1 & 2 & 0 & 3 & -2 \\\\ 0 & -1 & 0 & 4 & 0 \\\\ 3 & 0 & 2 & 1 & 1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Nullázzuk ki az $1.$ sor $3.$ oszlopbeli elemét az $5.$ sor segítségével ($R_1 - 2R_5$), így a $3.$ oszlopban csak $a_{53} = 2$ marad (előjele $(-1)^{5+3} = +1$). Fejtsük ki a $3.$ oszlop szerint:</p>
            $$\\det(A) = 2 \\cdot \\begin{vmatrix} -4 & 1 & -3 & 1 \\\\ 0 & 3 & 2 & 0 \\\\ 1 & 2 & 3 & -2 \\\\ 0 & -1 & 4 & 0 \\end{vmatrix}$$
            <p>A kapott $4 \\times 4$-es determinánst fejtsük ki a $4.$ oszlop szerint ($a_{14} = 1$, előjel $(-1)^{1+4} = -1$; $a_{34} = -2$, előjel $(-1)^{3+4} = -1$):</p>
            $$\\det(A) = 2 \\cdot \\left( -1 \\cdot \\begin{vmatrix} 0 & 3 & 2 \\\\ 1 & 2 & 3 \\\\ 0 & -1 & 4 \\end{vmatrix} + 2 \\cdot \\begin{vmatrix} -4 & 1 & -3 \\\\ 0 & 3 & 2 \\\\ 0 & -1 & 4 \\end{vmatrix} \\right)$$
            <p>Az első $3 \\times 3$-as determináns az $1.$ oszlop szerint kifejtve: $-1 \\cdot (12 + 2) = -14$. A második az $1.$ oszlop szerint kifejtve: $-4 \\cdot (12 + 2) = -56$. Így:</p>
            $$\\det(A) = 2 \\cdot \\big(-1 \\cdot (-14) + 2 \\cdot (-56)\\big) = 2 \\cdot (14 - 112) = 2 \\cdot (-98) = \\mathbf{-196}$$
        `
    },
    {
        id: "ai-gen-6",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "6. gyakorlófeladat (Sávos / lépcsős 5×5-ös determináns)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix determinánsát!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\\\ -1 & 0 & 3 & 4 & 5 \\\\ -1 & -2 & 0 & 4 & 5 \\\\ -1 & -2 & -3 & 0 & 5 \\\\ -1 & -2 & -3 & -4 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Adjuk hozzá az $1.$ sort az összes többi sorhoz ($R_i + R_1$ minden $i = 2, 3, 4, 5$-re). Ezzel azonnal egy felső háromszögmátrixot kapunk:</p>
            $$\\det(A) = \\begin{vmatrix} 1 & 2 & 3 & 4 & 5 \\\\ 0 & 2 & 6 & 8 & 10 \\\\ 0 & 0 & 3 & 8 & 10 \\\\ 0 & 0 & 0 & 4 & 10 \\\\ 0 & 0 & 0 & 0 & 5 \\end{vmatrix}$$
            <p>A főátló elemeinek szorzata: $1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 = 5! = \\mathbf{120}$.</p>
        `
    },
    {
        id: "ai-gen-7",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "7. gyakorlófeladat (Paraméteres determináns és regularitás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Mely $p \\in \\mathbb{R}$ valós paraméterek esetén reguláris az alábbi mátrix?</p>
            $$A = \\begin{pmatrix} p & 1 & 1 & 1 \\\\ 1 & p & 1 & 1 \\\\ 1 & 1 & p & 1 \\\\ 1 & 1 & 1 & p \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Adjuk hozzá az $1.$ sorhoz a $2., 3.$ és $4.$ sort ($R_1 + R_2 + R_3 + R_4$), majd emeljük ki az $1.$ sorból a $(p + 3)$ közös tényezőt:</p>
            $$\\det(A) = (p + 3) \\cdot \\begin{vmatrix} 1 & 1 & 1 & 1 \\\\ 1 & p & 1 & 1 \\\\ 1 & 1 & p & 1 \\\\ 1 & 1 & 1 & p \\end{vmatrix}$$
            <p>Most vonjuk ki az $1.$ sort a $2., 3.$ és $4.$ sorból ($R_i - R_1$ minden $i = 2, 3, 4$-re):</p>
            $$\\det(A) = (p + 3) \\cdot \\begin{vmatrix} 1 & 1 & 1 & 1 \\\\ 0 & p - 1 & 0 & 0 \\\\ 0 & 0 & p - 1 & 0 \\\\ 0 & 0 & 0 & p - 1 \\end{vmatrix} = (p + 3)(p - 1)^3$$
            <p>A mátrix pontosan akkor reguláris, ha $\\det(A) \\ne 0$, tehát minden <strong>$p \\in \\mathbb{R} \\setminus \\{-3, 1\\}$</strong> esetén.</p>
        `
    },
    {
        id: "ai-gen-8",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "8. gyakorlófeladat (Mátrixműveletek és inverz determinánsa)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Legyenek $A$ és $B$ olyan $4 \\times 4$-es valós mátrixok, amelyekre $\\det(A) = -3$ és $\\det(B) = 2$. Határozzuk meg a</p>
            $$M = 2 \\cdot A^T \\cdot B^{-1} \\cdot A^2$$
            <p>mátrix determinánsát!</p>
        `,
        solutionHtml: `
            <p>Alkalmazzuk a determináns alaptulajdonságait (skalárszoros kiemelése $4 \\times 4$-es mátrixnál, szorzástétel, transzponált és inverz determinánsa):</p>
            <ul>
                <li>$\\det(2X) = 2^4 \\det(X) = 16 \\det(X)$</li>
                <li>$\\det(A^T) = \\det(A) = -3$</li>
                <li>$\\det(B^{-1}) = \\frac{1}{\\det(B)} = \\frac{1}{2}$</li>
                <li>$\\det(A^2) = (\\det(A))^2 = (-3)^2 = 9$</li>
            </ul>
            <p>Ezeket összeszorozva:</p>
            $$\\det(M) = 16 \\cdot (-3) \\cdot \\frac{1}{2} \\cdot 9 = 8 \\cdot (-27) = \\mathbf{-216}$$
        `
    },
    {
        id: "ai-gen-9",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "9. gyakorlófeladat (Ferdeszimmetrikus mátrix determinánsa)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ egy olyan $7 \\times 7$-es valós ferdeszimmetrikus mátrix (azaz $A^T = -A$). Igazoljuk, hogy $\\det(A) = 0$!</p>
        `,
        solutionHtml: `
            <p>Vegyük az $A^T = -A$ mátrixegyenlet mindkét oldalának determinánsát!</p>
            <ul>
                <li>A bal oldalon a transzponálás nem változtatja meg a determinánst: $\\det(A^T) = \\det(A)$.</li>
                <li>A jobb oldalon a $7 \\times 7$-es mátrix minden elemét $(-1)$-gyel szorozzuk meg, így mind a $7$ sorból kiemelhető a $(-1)$: $\\det(-A) = (-1)^7 \\det(A) = -\\det(A)$.</li>
            </ul>
            <p>A két oldalt egyenlővé téve:</p>
            $$\\det(A) = -\\det(A) \\implies 2\\det(A) = 0 \\implies \\mathbf{\\det(A) = 0}$$
        `
    },
    {
        id: "ai-gen-10",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "10. gyakorlófeladat (Mátrixegyenlet és regularitás – IMSC)",
        points: "6* feladat",
        imsc: true,
        statementHtml: `
            <p>Legyen $A$ egy olyan $n \\times n$-es valós mátrix, amelyre teljesül az $A^3 - 2A^2 + 3A - 4I = 0$ mátrixegyenlet. Igazoljuk, hogy $A$ és $A - I$ is reguláris!</p>
        `,
        solutionHtml: `
            <ol>
                <li><strong>$A$ regularitása:</strong> Rendezzük át az egyenletet úgy, hogy a konstans tagot a jobb oldalra visszük, a bal oldalból pedig kiemeljük $A$-t:
                $$A(A^2 - 2A + 3I) = 4I \\implies A \\cdot \\left(\\frac{1}{4}(A^2 - 2A + 3I)\\right) = I$$
                Mivel $A$-nak létezik jobb oldali (és felcserélhetőség miatt bal oldali) inverze, $A$ reguláris ($\\det A \\ne 0$).</li>
                <li><strong>$(A - I)$ regularitása:</strong> Osszuk el a $p(x) = x^3 - 2x^2 + 3x - 4$ polinomot $(x - 1)$-gyel (vagy rendezzük át $(A - I)$ hatványai szerint):
                $$A^3 - 2A^2 + 3A - 4I = (A - I)(A^2 - A + 2I) - 2I = 0$$
                Átrendezve:
                $$(A - I) \\cdot \\left(\\frac{1}{2}(A^2 - A + 2I)\\right) = I$$
                Tehát $(A - I)$-nek is létezik inverze, így $\\mathbf{A - I}$ is reguláris.</li>
            </ol>
        `
    }
],
linearis_egyenletrendszerek: [
    // ==========================================
    // ZÁRTHELYI ÉS PÓT-ZH FELADATOK
    // ==========================================
    {
        id: "2024-zh2-2",
        year: "2024",
        type: "Zárthelyi",
        title: "2. zárthelyi, 2. feladat (2024. nov. 26.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>A $p$ valós paraméter minden értékére döntsük el, hogy az alábbi egyenletrendszer megoldható-e és ha igen, adjuk is meg az összes megoldását.</p>
            $$\\begin{aligned}
            x_1 - 4x_3 &= 3 \\\\
            2x_1 - 8x_3 + 5x_4 - 10x_5 &= 26 \\\\
            5x_1 - 2x_2 - 26x_3 + 2x_4 &= 13 \\\\
            -3x_1 - 3x_2 + 3x_3 + 6x_4 + p \\cdot x_5 &= 0
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 0 & -4 & 0 & 0 & 3 \\\\ 2 & 0 & -8 & 5 & -10 & 26 \\\\ 5 & -2 & -26 & 2 & 0 & 13 \\\\ -3 & -3 & 3 & 6 & p & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{ccccc|c} 1 & 0 & -4 & 0 & 0 & 3 \\\\ 0 & -2 & -6 & 2 & 0 & -2 \\\\ 0 & 0 & 0 & 5 & -10 & 20 \\\\ 0 & -3 & -9 & 6 & p & 9 \\end{array}\\right) \\sim$$
            $$\\sim \\left(\\begin{array}{ccccc|c} 1 & 0 & -4 & 0 & 0 & 3 \\\\ 0 & 1 & 3 & -1 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & -2 & 4 \\\\ 0 & 0 & 0 & 3 & p & 12 \\end{array}\\right) \\sim \\left(\\begin{array}{ccccc|c} 1 & 0 & -4 & 0 & 0 & 3 \\\\ 0 & 1 & 3 & -1 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & -2 & 4 \\\\ 0 & 0 & 0 & 0 & p+6 & 0 \\end{array}\\right)$$
            <p><strong>1. eset: $p \\ne -6$</strong></p>
            <p>A negyedik sort $(p+6)$-tal osztva, majd a redukált lépcsős alakig folytatva:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 0 & -4 & 0 & 0 & 3 \\\\ 0 & 1 & 3 & 0 & 0 & 5 \\\\ 0 & 0 & 0 & 1 & 0 & 4 \\\\ 0 & 0 & 0 & 0 & 1 & 0 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_3 = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            <p>$x_1 = 3 + 4\\alpha, \\quad x_2 = 5 - 3\\alpha, \\quad x_3 = \\alpha, \\quad x_4 = 4, \\quad x_5 = 0 \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $p = -6$</strong></p>
            <p>A negyedik sor csupa nulla sor, elhagyható. A redukált lépcsős alak:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 0 & -4 & 0 & 0 & 3 \\\\ 0 & 1 & 3 & 0 & -2 & 5 \\\\ 0 & 0 & 0 & 1 & -2 & 4 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_3 = \\alpha \\in \\mathbb{R}, \\; x_5 = \\beta \\in \\mathbb{R}$ szabad paraméterek):</p>
            <p>$x_1 = 3 + 4\\alpha, \\quad x_2 = 5 - 3\\alpha + 2\\beta, \\quad x_3 = \\alpha, \\quad x_4 = 4 + 2\\beta, \\quad x_5 = \\beta \\quad (\\alpha, \\beta \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "2024-pzh2-2",
        year: "2024",
        type: "Pót-ZH",
        title: "PótZH (2. ZH pótlása), 2. feladat (2024. dec. 9.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p><strong>(a)</strong> A $p$ és $q$ valós paraméterek minden értékére adjuk meg az alábbi egyenletrendszer megoldásainak számát.</p>
            <p><strong>(b)</strong> Ha $p$-nek és $q$-nak van olyan értéke, amelyre az egyenletrendszernek végtelen sok megoldása van, akkor a $p$ és $q$ ezen értékeire adjuk meg az összes megoldást.</p>
            $$\\begin{aligned}
            x_1 - 2x_2 + 5x_3 &= -4 \\\\
            x_1 - 4x_2 + 15x_3 + 5x_4 &= -13 \\\\
            x_1 + 9x_3 - 2x_4 &= 2 \\\\
            x_1 - 5x_2 + 2x_3 + p \\cdot x_4 &= q
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -2 & 5 & 0 & -4 \\\\ 1 & -4 & 15 & 5 & -13 \\\\ 1 & 0 & 9 & -2 & 2 \\\\ 1 & -5 & 2 & p & q \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 5 & 0 & -4 \\\\ 0 & -2 & 10 & 5 & -9 \\\\ 0 & 2 & 4 & -2 & 6 \\\\ 0 & -3 & -3 & p & q+4 \\end{array}\\right)$$
            <p>Cseréljük fel a 2. és 3. sort, és osszuk a 2. sort $2$-vel:</p>
            $$\\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 5 & 0 & -4 \\\\ 0 & 1 & 2 & -1 & 3 \\\\ 0 & -2 & 10 & 5 & -9 \\\\ 0 & -3 & -3 & p & q+4 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 5 & 0 & -4 \\\\ 0 & 1 & 2 & -1 & 3 \\\\ 0 & 0 & 14 & 3 & -3 \\\\ 0 & 0 & 3 & p-3 & q+13 \\end{array}\\right)$$
            <p>A 3. sor $\\frac{3}{14}$-szeresét kivonva a 4. sorból:</p>
            $$\\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 5 & 0 & -4 \\\\ 0 & 1 & 2 & -1 & 3 \\\\ 0 & 0 & 14 & 3 & -3 \\\\ 0 & 0 & 0 & p - \\frac{51}{14} & q + \\frac{191}{14} \\end{array}\\right)$$
            <p><strong>(a) Megoldások száma:</strong></p>
            <ul>
                <li>Ha $p \\ne \\frac{51}{14}$ (és $q \\in \\mathbb{R}$ tetszőleges): $4$ vezéregyes keletkezik $\\implies$ <strong>$1$ (egyértelmű) megoldás</strong> van.</li>
                <li>Ha $p = \\frac{51}{14}$ és $q = -\\frac{191}{14}$: az utolsó sor csupa nulla sor, $3$ vezéregyes marad $\\implies$ <strong>végtelen sok megoldás</strong> van.</li>
                <li>Ha $p = \\frac{51}{14}$ és $q \\ne -\\frac{191}{14}$: tilos sor keletkezik $\\implies$ <strong>$0$ (nincs) megoldás</strong>.</li>
            </ul>
            <p><strong>(b) Az összes megoldás $p = \\frac{51}{14}, \\; q = -\\frac{191}{14}$ esetén:</strong></p>
            <p>Legyen $x_4 = \\alpha \\in \\mathbb{R}$ szabad paraméter. Ekkor a 3. sorból $x_3 = -\\frac{3}{14} - \\frac{3}{14}\\alpha$, a 2. sorból $x_2 = 3 + \\alpha - 2x_3 = \\frac{24}{7} + \\frac{10}{7}\\alpha$, az 1. sorból pedig $x_1 = -4 + 2x_2 - 5x_3 = \\frac{55}{14} + \\frac{55}{14}\\alpha$ ($\\alpha \\in \\mathbb{R}$).</p>
        `
    },
    {
        id: "2024-ppzh2-2",
        year: "2024",
        type: "Pótpót-ZH",
        title: "PótpótZH (2. ZH pótlása), 2. feladat (2024. dec. 16.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p><strong>(a)</strong> Döntsük el, hogy az alábbi egyenletrendszer megoldható-e és ha igen, adjuk is meg az összes megoldását.</p>
            <p><strong>(b)</strong> Cseréljük ki mindhárom egyenletben az egyenlőség jobb oldalán álló számot nullára és oldjuk meg a feladatot a kapott egyenletrendszerre is.</p>
            $$\\begin{aligned}
            10x_1 + 40x_2 + 30x_3 + 100x_4 &= 170 \\\\
            4x_1 + 16x_2 + 9x_3 + 31x_4 &= 56 \\\\
            2x_1 + 8x_2 + 11x_3 + 35x_4 &= 50
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p><strong>(a)</strong> Osszuk az első egyenletet $10$-zel, majd végezzük el a Gauss-eliminációt:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 4 & 3 & 10 & 17 \\\\ 4 & 16 & 9 & 31 & 56 \\\\ 2 & 8 & 11 & 35 & 50 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 4 & 3 & 10 & 17 \\\\ 0 & 0 & -3 & -9 & -12 \\\\ 0 & 0 & 5 & 15 & 16 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 4 & 3 & 10 & 17 \\\\ 0 & 0 & 1 & 3 & 4 \\\\ 0 & 0 & 0 & 0 & -4 \\end{array}\\right)$$
            <p>Az utolsó sorban tilos sor keletkezett ($0 = -4$), így az eredeti egyenletrendszernek <strong>nincs megoldása</strong>.</p>
            <p><strong>(b)</strong> Ha a jobb oldalon csupa $0$ áll, ugyanazokkal a lépésekkel a következő redukált lépcsős alakra jutunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 4 & 3 & 10 & 0 \\\\ 0 & 0 & 1 & 3 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 4 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 3 & 0 \\end{array}\\right)$$
            <p>A homogén egyenletrendszer megoldható, végtelen sok megoldása van ($x_2 = \\alpha \\in \\mathbb{R}, \\; x_4 = \\beta \\in \\mathbb{R}$ szabad paraméterek):</p>
            <p>$x_1 = -4\\alpha - \\beta, \\quad x_2 = \\alpha, \\quad x_3 = -3\\beta, \\quad x_4 = \\beta \\quad (\\alpha, \\beta \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "2023-zh2-1",
        year: "2023",
        type: "Zárthelyi",
        title: "2. zárthelyi, 1. feladat (2023. dec. 1.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>A $p$ és $q$ valós paraméterek minden értékére adjuk meg az alábbi egyenletrendszer megoldásainak számát.</p>
            $$\\begin{aligned}
            -x_1 - 4x_2 + 3x_3 + 5x_4 &= 0 \\\\
            2x_1 + 5x_2 - 24x_3 + (3p-1)x_4 &= 0 \\\\
            3x_1 + 17x_2 + 22x_3 + (q-5p)x_4 &= 0
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p><strong>1. módszer (Elméleti érvelés):</strong></p>
            <p>A rendszer homogén, így $x_1 = x_2 = x_3 = x_4 = 0$ biztosan megoldás (tehát a rendszer megoldható). Mivel az egyenletek száma ($3$) kisebb, mint az ismeretlenek száma ($4$), az egyenletrendszer nem lehet egyértelműen megoldható. Következésképp a $p$ és $q$ <strong>minden valós értékére végtelen sok megoldása van</strong>.</p>
            <p><strong>2. módszer (Gauss-eliminációval):</strong></p>
            $$\\left(\\begin{array}{cccc|c} -1 & -4 & 3 & 5 & 0 \\\\ 2 & 5 & -24 & 3p-1 & 0 \\\\ 3 & 17 & 22 & q-5p & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 4 & -3 & -5 & 0 \\\\ 0 & -3 & -18 & 3p+9 & 0 \\\\ 0 & 5 & 31 & q-5p+15 & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 4 & -3 & -5 & 0 \\\\ 0 & 1 & 6 & -p-3 & 0 \\\\ 0 & 0 & 1 & q+30 & 0 \\end{array}\\right)$$
            <p>A lépcsős alakban nincs tilos sor, és a 4. oszlopban nincs vezéregyes ($x_4 = \\alpha \\in \\mathbb{R}$ szabad paraméter), ezért <strong>minden $p, q \\in \\mathbb{R}$ esetén végtelen sok megoldás van</strong>.</p>
        `
    },
    {
        id: "2023-pzh2-1",
        year: "2023",
        type: "Pót-ZH",
        title: "2. pótZH, 1. feladat (2023. dec. 11.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Létezik-e az alábbi egyenletrendszernek olyan megoldása, melyre $x_1 = 3(x_4)^3 - 2x_4 + 1$?</p>
            $$\\begin{aligned}
            x_1 + 3x_2 + 2x_3 + 4x_4 &= 2 \\\\
            2x_1 + 7x_2 + 5x_3 + 10x_4 &= 6 \\\\
            -x_1 - 2x_2 - x_3 + 5x_4 &= 7
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 3 & 2 & 4 & 2 \\\\ 2 & 7 & 5 & 10 & 6 \\\\ -1 & -2 & -1 & 5 & 7 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 3 & 2 & 4 & 2 \\\\ 0 & 1 & 1 & 2 & 2 \\\\ 0 & 1 & 1 & 9 & 9 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 3 & 2 & 4 & 2 \\\\ 0 & 1 & 1 & 2 & 2 \\\\ 0 & 0 & 0 & 1 & 1 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 0 & -1 & 0 & -2 \\\\ 0 & 1 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & 1 \\end{array}\\right)$$
            <p>A redukált lépcsős alak alapján az összes megoldás ($x_3 = \\alpha \\in \\mathbb{R}$ szabad paraméterrel):</p>
            <p>$x_1 = \\alpha - 2, \\quad x_2 = -\\alpha, \\quad x_3 = \\alpha, \\quad x_4 = 1$.</p>
            <p>Behelyettesítve a mellékfeltételbe: $\\alpha - 2 = 3 \\cdot 1^3 - 2 \\cdot 1 + 1 = 2 \\implies \\alpha = 4$.</p>
            <p>Mivel $\\alpha \\in \\mathbb{R}$ tetszőleges lehet, $\\alpha = 4$ választható, tehát <strong>igen, létezik ilyen megoldás</strong> (a $(2, -4, 4, 1)^T$ vektor).</p>
        `
    },
    {
        id: "2023-ppzh2-1",
        year: "2023",
        type: "Pótpót-ZH",
        title: "PótpótZH (2. ZH pótlása), 1. feladat (2023. dec. 18.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Az alábbi egyenletrendszernek megoldása $x_1 = x_2 = x_3 = x_4 = 1$, nincs viszont olyan megoldása, melyben valamelyik változó értéke $2$ lenne. Adjuk meg az egyenletrendszer összes megoldását.</p>
            $$\\begin{aligned}
            x_1 + 2x_2 + 2x_3 - 2x_4 &= 3 \\\\
            2x_1 + 3x_2 - 2x_3 + x_4 &= 4 \\\\
            x_1 - 2x_2 - x_3 + 3x_4 &= 1 \\\\
            3x_1 + 3x_2 + x_3 + x_4 &= 8
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p><strong>Okos észrevétel:</strong> Ha az egyenletrendszernek végtelen sok megoldása lenne, akkor legalább egy szabad paraméter ($\\alpha \\in \\mathbb{R}$) szerepelne a megoldásokban, amelynek értékét úgy megválasztva, hogy az adott változó $2$ legyen, kapnánk olyan megoldást, ahol valamelyik változó $2$. Mivel ilyen megoldás nincs, az egyenletrendszernek <strong>csak egyetlen megoldása van</strong>, amely a megadott $(1, 1, 1, 1)^T$.</p>
            <p><strong>Ellenőrzés Gauss-eliminációval:</strong></p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & 2 & -2 & 3 \\\\ 2 & 3 & -2 & 1 & 4 \\\\ 1 & -2 & -1 & 3 & 1 \\\\ 3 & 3 & 1 & 1 & 8 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & 2 & -2 & 3 \\\\ 0 & -1 & -6 & 5 & -2 \\\\ 0 & -4 & -3 & 5 & -2 \\\\ 0 & -3 & -5 & 7 & -1 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & 2 & -2 & 3 \\\\ 0 & 1 & 6 & -5 & 2 \\\\ 0 & 0 & 21 & -15 & 6 \\\\ 0 & 0 & 13 & -8 & 5 \\end{array}\\right)$$
            <p>A 3. és 4. sorból $7x_3 - 5x_4 = 2$ és $13x_3 - 8x_4 = 5$, aminek egyértelmű megoldása $x_3 = 1, x_4 = 1$, innen $x_2 = 1, x_1 = 1$. Így az egyetlen megoldás: $x_1 = 1, x_2 = 1, x_3 = 1, x_4 = 1$.</p>
        `
    },
    {
        id: "2022-zh2-1",
        year: "2022",
        type: "Zárthelyi",
        title: "2. zárthelyi, 1. feladat (2022. dec. 2.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Döntsük el, hogy a $p$ valós paraméter milyen értékeire van megoldása az alábbi egyenletrendszernek. Ha van megoldás, adjuk is meg az összeset.</p>
            $$\\begin{aligned}
            -x_1 + 3x_2 - 2x_3 + x_4 &= 0 \\\\
            4x_1 - 12x_2 + 13x_3 - 4x_4 &= 15 \\\\
            3x_1 - 9x_2 + 2x_3 + (p-3)x_4 &= p^2 - 2p - 12
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Gauss-eliminációt alkalmazva:</p>
            $$\\left(\\begin{array}{cccc|c} -1 & 3 & -2 & 1 & 0 \\\\ 4 & -12 & 13 & -4 & 15 \\\\ 3 & -9 & 2 & p-3 & p^2-2p-12 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -3 & 2 & -1 & 0 \\\\ 0 & 0 & 5 & 0 & 15 \\\\ 0 & 0 & -4 & p & p^2-2p-12 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -3 & 2 & -1 & 0 \\\\ 0 & 0 & 1 & 0 & 3 \\\\ 0 & 0 & 0 & p & p^2-2p \\end{array}\\right)$$
            <p><strong>1. eset: $p \\ne 0$</strong></p>
            <p>A harmadik sort $p$-vel osztva, majd a redukált lépcsős alakig folytatva:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -3 & 2 & -1 & 0 \\\\ 0 & 0 & 1 & 0 & 3 \\\\ 0 & 0 & 0 & 1 & p-2 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -3 & 0 & 0 & p-8 \\\\ 0 & 0 & 1 & 0 & 3 \\\\ 0 & 0 & 0 & 1 & p-2 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_2 = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            <p>$x_1 = p - 8 + 3\\alpha, \\quad x_2 = \\alpha, \\quad x_3 = 3, \\quad x_4 = p - 2 \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $p = 0$</strong></p>
            <p>A harmadik sor csupa nulla sor, elhagyható:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -3 & 2 & -1 & 0 \\\\ 0 & 0 & 1 & 0 & 3 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -3 & 0 & -1 & -6 \\\\ 0 & 0 & 1 & 0 & 3 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_2 = \\alpha \\in \\mathbb{R}$ és $x_4 = \\beta \\in \\mathbb{R}$ szabad paraméterek):</p>
            <p>$x_1 = -6 + 3\\alpha + \\beta, \\quad x_2 = \\alpha, \\quad x_3 = 3, \\quad x_4 = \\beta \\quad (\\alpha, \\beta \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "2022-pzh2-2",
        year: "2022",
        type: "Pót-ZH",
        title: "2. pótZH, 2. feladat (2022. dec. 12.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi egyenletrendszer megoldásainak számát a $p, q$ valós paraméterek minden értékére. (Magukat a megoldásokat tehát nem kell megadni.)</p>
            $$\\begin{aligned}
            x_1 + 2x_2 + 4x_3 &= 8 \\\\
            x_1 + 3x_2 + p \\cdot x_3 &= 9 \\\\
            x_1 + q \\cdot x_2 + 4x_3 &= p + 4
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 2 & 4 & 8 \\\\ 1 & 3 & p & 9 \\\\ 1 & q & 4 & p+4 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 4 & 8 \\\\ 0 & 1 & p-4 & 1 \\\\ 0 & q-2 & 0 & p-4 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 4 & 8 \\\\ 0 & 1 & p-4 & 1 \\\\ 0 & 0 & (4-p)(q-2) & (p-4)-(q-2) \\end{array}\\right)$$
            <ul>
                <li><strong>Ha $p \\ne 4$ és $q \\ne 2$:</strong> $(4-p)(q-2) \\ne 0$, így leoszthatunk vele, minden oszlopban lesz vezéregyes $\\implies$ <strong>$1$ (egyértelmű) megoldás</strong> van.</li>
                <li><strong>Ha $p = 4$ és $q = 2$:</strong> az utolsó sor csupa nulla sorrá válik, így $2$ vezéregyes marad $\\implies$ <strong>végtelen sok megoldás</strong> van.</li>
                <li><strong>Ha $p = 4$ és $q \\ne 2$, VAGY $p \\ne 4$ és $q = 2$:</strong> a bal oldalon csupa nulla áll, a jobb oldalon viszont $(p-4)-(q-2) \\ne 0$, azaz tilos sor keletkezik $\\implies$ <strong>nincs megoldás ($0$ megoldás)</strong>.</li>
            </ul>
        `
    },
    {
        id: "2022-ppzh2-2",
        year: "2022",
        type: "Pótpót-ZH",
        title: "PótpótZH (2. ZH pótlása), 2. feladat (2022. dec. 19.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert a $p$ valós paraméter minden értékére.</p>
            $$\\begin{aligned}
            x_1 + 2x_2 + 4x_3 &= 6 \\\\
            2x_1 + 6x_2 + p \\cdot x_3 &= 12 \\\\
            x_1 + 8x_2 + 6x_3 &= 6
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss-eliminációt:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 2 & 4 & 6 \\\\ 2 & 6 & p & 12 \\\\ 1 & 8 & 6 & 6 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 4 & 6 \\\\ 0 & 2 & p-8 & 0 \\\\ 0 & 6 & 2 & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 4 & 6 \\\\ 0 & 1 & \\frac{p-8}{2} & 0 \\\\ 0 & 1 & \\frac{1}{3} & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 4 & 6 \\\\ 0 & 1 & \\frac{1}{3} & 0 \\\\ 0 & 0 & \\frac{3p-26}{6} & 0 \\end{array}\\right)$$
            <ul>
                <li><strong>Ha $p \\ne \\frac{26}{3}$:</strong> a harmadik sort oszthatjuk $\\frac{3p-26}{6}$-tal, így $x_3 = 0$, innen $x_2 = 0$, és az első sorból $x_1 = 6$.<br>
                Egyértelmű megoldás: $x_1 = 6, \\quad x_2 = 0, \\quad x_3 = 0$.</li>
                <li><strong>Ha $p = \\frac{26}{3}$:</strong> a harmadik sor csupa nulla sor, elhagyható. A redukált lépcsős alak:
                $$\\left(\\begin{array}{ccc|c} 1 & 0 & \\frac{10}{3} & 6 \\\\ 0 & 1 & \\frac{1}{3} & 0 \\end{array}\\right)$$
                Végtelen sok megoldás van ($x_3 = \\alpha \\in \\mathbb{R}$ szabad paraméter):<br>
                $x_1 = 6 - \\frac{10}{3}\\alpha, \\quad x_2 = -\\frac{1}{3}\\alpha, \\quad x_3 = \\alpha \\quad (\\alpha \\in \\mathbb{R})$.</li>
            </ul>
        `
    },
    {
        id: "2021-zh2-6star",
        year: "2021",
        type: "Zárthelyi",
        title: "2. zárthelyi, 6*. feladat (2021. dec. 2.)",
        points: "6* feladat",
        imsc: true,
        statementHtml: `
            <p>Egy lineáris egyenletrendszerről tudjuk, hogy van olyan megoldása, amiben a változók összege $2020$, de olyan megoldása már nincs, amiben a változók összege $2021$. Eldönthető-e ennyi információ alapján, hogy ugyanennek a lineáris egyenletrendszernek van-e olyan megoldása, amiben a változók összege $2022$?</p>
        `,
        solutionHtml: `
            <p><strong>Válasz:</strong> Igen, eldönthető: <strong>nincs ilyen megoldás</strong>.</p>
            <p><strong>Indoklás (Gauss-eliminációval):</strong> Egészítsük ki az egyenletrendszert az $x_1 + x_2 + \\dots + x_n = p$ egyenlettel. A feladat szerint $p = 2020$ esetén van megoldás, $p = 2021$ esetén nincs. Futtassuk a Gauss-eliminációt a $p$ paraméterrel: a jobb oldali oszlop minden eleme végig $u \\cdot p + v$ alakú lineáris kifejezés marad. Mivel $p = 2021$-re tilos sor keletkezik, ebben a sorban $u_0 \\cdot 2021 + v_0 \\ne 0$, viszont $u_0 \\cdot 2020 + v_0 = 0$ (mert $p = 2020$-ra megoldható). Ebből $u_0 \\ne 0$, így $u_0 \\cdot 2022 + v_0 = 2u_0 \\ne 0$, tehát $p = 2022$ esetén is tilos sor keletkezik.</p>
            <p><em>(Alternatív bizonyítás: Ha lenne $\\underline{x}_0$ megoldás $2020$-as összeggel és $\\underline{x}_2$ megoldás $2022$-es összeggel, akkor az $\\underline{x}_1 = \\frac{1}{2}(\\underline{x}_0 + \\underline{x}_2)$ vektor is megoldása lenne az $A\\underline{x} = \\underline{b}$ rendszernek, és koordinátáinak összege $\\frac{2020+2022}{2} = 2021$ lenne, ami ellentmondás.)</em></p>
        `
    },
    {
        id: "2021-pzh2-2",
        year: "2021",
        type: "Pót-ZH",
        title: "PótZH (2. ZH pótlása), 2. feladat (2021. dec. 13.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Döntsük el, hogy a $p$ valós paraméter mely értékeire van megoldása az alábbi egyenletrendszernek. Ha van megoldás, adjuk is meg az összeset.</p>
            $$\\begin{aligned}
            px_1 + px_2 + px_3 &= p \\\\
            2x_1 + 6x_2 + 10x_3 &= 6 \\\\
            3x_1 + 3x_2 + (p+3)x_3 &= 3
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrix:</p>
            $$\\left(\\begin{array}{ccc|c} p & p & p & p \\\\ 2 & 6 & 10 & 6 \\\\ 3 & 3 & p+3 & 3 \\end{array}\\right)$$
            <p><strong>1. eset: $p = 0$</strong></p>
            <p>Ekkor az első sor csupa nulla sor, így törölhető. A megmaradó rendszerre Gauss-eliminációt alkalmazva:</p>
            $$\\left(\\begin{array}{ccc|c} 2 & 6 & 10 & 6 \\\\ 3 & 3 & 3 & 3 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 3 & 5 & 3 \\\\ 1 & 1 & 1 & 1 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 3 & 5 & 3 \\\\ 0 & -2 & -4 & -2 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 3 & 5 & 3 \\\\ 0 & 1 & 2 & 1 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 0 & -1 & 0 \\\\ 0 & 1 & 2 & 1 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_3 = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            <p>$x_1 = \\alpha, \\quad x_2 = 1 - 2\\alpha, \\quad x_3 = \\alpha \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $p \\ne 0$</strong></p>
            <p>Az első sort oszthatjuk $p$-vel:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 2 & 6 & 10 & 6 \\\\ 3 & 3 & p+3 & 3 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 0 & 4 & 8 & 4 \\\\ 0 & 0 & p & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 0 & 1 & 2 & 1 \\\\ 0 & 0 & 1 & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{array}\\right)$$
            <p>Egyértelmű megoldás van: $x_1 = 0, \\quad x_2 = 1, \\quad x_3 = 0$.</p>
        `
    },
    {
        id: "2021-ppzh2-1",
        year: "2021",
        type: "Pótpót-ZH",
        title: "PótpótZH (2. ZH pótlása), 1. feladat (2021. dec. 20.)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert.</p>
            $$\\begin{aligned}
            x_1 + 2x_2 + 3x_3 + 9x_4 &= 6 \\\\
            2x_1 + 3x_2 + 5x_3 + 6x_4 &= 10 \\\\
            x_1 + 5x_2 + 2x_3 + 5x_4 &= 8 \\\\
            4x_1 + 9x_2 + 9x_3 + 8x_4 &= 21
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & 3 & 9 & 6 \\\\ 2 & 3 & 5 & 6 & 10 \\\\ 1 & 5 & 2 & 5 & 8 \\\\ 4 & 9 & 9 & 8 & 21 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & 3 & 9 & 6 \\\\ 0 & -1 & -1 & -12 & -2 \\\\ 0 & 3 & -1 & -4 & 2 \\\\ 0 & 1 & -3 & -28 & -3 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & 3 & 9 & 6 \\\\ 0 & 1 & 1 & 12 & 2 \\\\ 0 & 0 & -4 & -40 & -4 \\\\ 0 & 0 & -4 & -40 & -5 \\end{array}\\right)$$
            <p>A negyedik sorból kivonva a harmadik sort:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & 3 & 9 & 6 \\\\ 0 & 1 & 1 & 12 & 2 \\\\ 0 & 0 & 1 & 10 & 1 \\\\ 0 & 0 & 0 & 0 & -1 \\end{array}\\right)$$
            <p>Az utolsó sorban tilos sor keletkezett ($0 = -1$), így az egyenletrendszernek <strong>nincs megoldása</strong>.</p>
        `
    },

    // ==========================================
    // FELADATGYŰJTEMÉNY (42 – 54. FELADATOK)
    // ==========================================
    {
        id: "gyujt-42",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 42. feladat (E0)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert Gauss-eliminációval.</p>
            $$\\begin{aligned}
            2x + 4y + 3z &= 5 \\\\
            3x + 5y + 7z &= 9 \\\\
            2x + 2y + 8z &= 8
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{ccc|c} 2 & 4 & 3 & 5 \\\\ 3 & 5 & 7 & 9 \\\\ 2 & 2 & 8 & 8 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 4 & 4 \\\\ 2 & 4 & 3 & 5 \\\\ 3 & 5 & 7 & 9 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 4 & 4 \\\\ 0 & 2 & -5 & -3 \\\\ 0 & 2 & -5 & -3 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 4 & 4 \\\\ 0 & 1 & -\\frac{5}{2} & -\\frac{3}{2} \\\\ 0 & 0 & 0 & 0 \\end{array}\\right)$$
            <p>Az utolsó sor elhagyható, a redukált lépcsős alak:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 0 & \\frac{13}{2} & \\frac{11}{2} \\\\ 0 & 1 & -\\frac{5}{2} & -\\frac{3}{2} \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($z = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            <p>$x = \\frac{11}{2} - \\frac{13}{2}\\alpha, \\quad y = -\\frac{3}{2} + \\frac{5}{2}\\alpha, \\quad z = \\alpha \\quad (\\alpha \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "gyujt-43",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 43. feladat (E1)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert a $t$ valós paraméter minden lehetséges értékére.</p>
            $$\\begin{aligned}
            x + 2y + z &= 4 \\\\
            3x + 2y + 3z &= 8 \\\\
            x - 2y + tz &= 10
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 2 & 1 & 4 \\\\ 3 & 2 & 3 & 8 \\\\ 1 & -2 & t & 10 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 1 & 4 \\\\ 0 & -4 & 0 & -4 \\\\ 0 & -4 & t-1 & 6 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 1 & 4 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & t-1 & 10 \\end{array}\\right)$$
            <ul>
                <li><strong>Ha $t = 1$:</strong> az utolsó sor tilos sor ($0 = 10$), így <strong>nincs megoldás</strong>.</li>
                <li><strong>Ha $t \\ne 1$:</strong> a harmadik sorból $z = \\frac{10}{t-1}$, a másodikból $y = 1$, az elsőből pedig $x = 4 - 2y - z = 2 - \\frac{10}{t-1} = \\frac{2t-12}{t-1}$.<br>
                Egyértelmű megoldás: $x = \\frac{2t-12}{t-1}, \\quad y = 1, \\quad z = \\frac{10}{t-1}$.</li>
            </ul>
        `
    },
    {
        id: "gyujt-44",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 44. feladat (E1)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert a $c$ valós paraméter minden lehetséges értékére.</p>
            $$\\begin{aligned}
            2x + 4y + 6z &= 6 \\\\
            2x + 5y + cz &= 6 \\\\
            3x + 6y + 10z &= 7
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Osszuk az első egyenletet $2$-vel, majd végezzük el a Gauss-eliminációt:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 2 & 3 & 3 \\\\ 2 & 5 & c & 6 \\\\ 3 & 6 & 10 & 7 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 3 & 3 \\\\ 0 & 1 & c-6 & 0 \\\\ 0 & 0 & 1 & -2 \\end{array}\\right)$$
            <p>Látható, hogy a $c$ paraméter értékétől függetlenül mindhárom főátlóbeli elem nem nulla (a 3. sorból $z = -2$), így <strong>minden $c \\in \\mathbb{R}$ értékre egyértelmű megoldás van</strong>:</p>
            <p>$z = -2$, a második sorból $y = -(c-6)(-2) = 2c - 12$, az első sorból pedig $x = 3 - 2(2c - 12) - 3(-2) = 33 - 4c$.</p>
        `
    },
    {
        id: "gyujt-45",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 45. feladat (E1)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert a $c$ valós paraméter minden lehetséges értékére.</p>
            $$\\begin{aligned}
            3x + 6y + 6z &= 9 \\\\
            2x + 4y + cz &= 6 \\\\
            2x + 3y + 9z &= 8
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Osszuk az első egyenletet $3$-mal, majd végezzük el a Gauss-eliminációt:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 2 & 2 & 3 \\\\ 2 & 4 & c & 6 \\\\ 2 & 3 & 9 & 8 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 2 & 3 \\\\ 0 & 0 & c-4 & 0 \\\\ 0 & -1 & 5 & 2 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & 2 & 3 \\\\ 0 & 1 & -5 & -2 \\\\ 0 & 0 & c-4 & 0 \\end{array}\\right)$$
            <ul>
                <li><strong>Ha $c \\ne 4$:</strong> a harmadik sorból $z = 0$, a másodikból $y = -2$, az elsőből $x = 3 - 2(-2) = 7$.<br>
                Egyértelmű megoldás: $x = 7, \\quad y = -2, \\quad z = 0$.</li>
                <li><strong>Ha $c = 4$:</strong> a harmadik sor csupa nulla sor, elhagyható. A redukált lépcsős alak:
                $$\\left(\\begin{array}{ccc|c} 1 & 0 & 12 & 7 \\\\ 0 & 1 & -5 & -2 \\end{array}\\right)$$
                Végtelen sok megoldás van ($z = \\alpha \\in \\mathbb{R}$ szabad paraméter):<br>
                $x = 7 - 12\\alpha, \\quad y = -2 + 5\\alpha, \\quad z = \\alpha \\quad (\\alpha \\in \\mathbb{R})$.</li>
            </ul>
        `
    },
    {
        id: "gyujt-46",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 46. feladat (E1)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi három sík közös pontjainak számát a $p$ paraméter minden lehetséges értékére.</p>
            $$\\begin{aligned}
            5x + 6y + 7z &= 3 \\\\
            2x + 3y + pz &= 9 \\\\
            4x + 4y + 9z &= 8
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A három sík közös pontjai a három egyenletből álló lineáris egyenletrendszer megoldásainak felelnek meg. Gauss-eliminációval:</p>
            $$\\left(\\begin{array}{ccc|c} 5 & 6 & 7 & 3 \\\\ 2 & 3 & p & 9 \\\\ 4 & 4 & 9 & 8 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & -2 & -6 \\\\ 2 & 3 & p & 9 \\\\ 1 & 1 & \\frac{9}{4} & 2 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & -2 & -6 \\\\ 0 & -1 & p+4 & 21 \\\\ 0 & -1 & \\frac{17}{4} & 8 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & -2 & -6 \\\\ 0 & 1 & -\\frac{17}{4} & -8 \\\\ 0 & 0 & p - \\frac{1}{4} & 13 \\end{array}\\right)$$
            <ul>
                <li><strong>Ha $p = \\frac{1}{4}$:</strong> az utolsó sor tilos sor ($0 = 13$), így a három síknak <strong>$0$ közös pontja</strong> van.</li>
                <li><strong>Ha $p \\ne \\frac{1}{4}$:</strong> $3$ vezéregyes keletkezik, így az egyenletrendszer egyértelműen megoldható, azaz <strong>pontosan $1$ közös pontjuk</strong> van.</li>
            </ul>
        `
    },
    {
        id: "gyujt-47",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 47. feladat (SM1)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Milyen $s$, illetve $t$ értékek mellett lesz az alábbi egyenletrendszernek pontosan egy megoldása?</p>
            $$\\begin{aligned}
            x + y + 2z &= 2 \\\\
            -3x + 2y - z &= 2 \\\\
            x - y + 3tz &= 2s
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss-eliminációt a kibővített együtthatómátrixon:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 2 \\\\ -3 & 2 & -1 & 2 \\\\ 1 & -1 & 3t & 2s \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 2 \\\\ 0 & 5 & 5 & 8 \\\\ 0 & -2 & 3t-2 & 2s-2 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 2 \\\\ 0 & 1 & 1 & \\frac{8}{5} \\\\ 0 & 0 & 3t & 2s + \\frac{6}{5} \\end{array}\\right)$$
            <p>Az egyenletrendszernek pontosan akkor van egyetlen megoldása, ha mindhárom ismeretlen oszlopában van vezéregyes, azaz a harmadik sorban $z$ együtthatója nem nulla ($3t \\ne 0$). A jobb oldalon álló $2s + \\frac{6}{5}$ kifejezés értéke ekkor nem befolyásolja a megoldhatóságot.</p>
            <p>Tehát pontosan akkor van egy megoldása, ha <strong>$t \\ne 0$ és $s \\in \\mathbb{R}$ tetszőleges</strong>.</p>
        `
    },
    {
        id: "gyujt-48",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 48. feladat (M1)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Milyen $a$ és $b$ értékek mellett lesz pontosan három megoldása az alábbi egyenletrendszernek?</p>
            $$\\begin{aligned}
            2x + 3y + 3z &= 8 \\\\
            4x + 2y - 2z &= 8 \\\\
            4x + 2y - az &= 9 \\\\
            4x + 2y - bz &= 10
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p><strong>Válasz:</strong> <strong>Nincsenek ilyen $a$ és $b$ értékek</strong> (egyetlen valós lineáris egyenletrendszernek sem lehet pontosan $3$ megoldása).</p>
            <p><strong>Indoklás:</strong> A valós számok teste feletti lineáris egyenletrendszerek megoldásszámára vonatkozó alaptétel szerint egy egyenletrendszernek vagy <strong>$0$</strong>, vagy <strong>$1$</strong>, vagy <strong>végtelen sok</strong> megoldása van — pontosan három megoldása soha nem lehet.</p>
            <p><em>(Megjegyzés: Gauss-eliminációval is ellenőrizhető, hogy a 2., 3. és 4. sorból $(2-a)z = 1$ és $(2-b)z = 2$ adódik, ami $a \\ne 2$ és $b = 2a - 2$ esetén $1$ megoldást ad, minden más esetben pedig $0$ megoldást.)</em></p>
        `
    },
    {
        id: "gyujt-49",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 49. feladat (E1)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>A $t$ valós paraméter mely értékére lesz az alábbi egyenletrendszernek</p>
            <p><strong>a)</strong> pontosan egy megoldása?</p>
            <p><strong>b)</strong> pontosan két megoldása?</p>
            $$\\begin{aligned}
            -x + 2y + 4z &= 3 \\\\
            3x + y + 2z &= 5 \\\\
            x - y + 3tz &= 9
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss-eliminációt:</p>
            $$\\left(\\begin{array}{ccc|c} -1 & 2 & 4 & 3 \\\\ 3 & 1 & 2 & 5 \\\\ 1 & -1 & 3t & 9 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & -2 & -4 & -3 \\\\ 0 & 7 & 14 & 14 \\\\ 0 & 1 & 3t+4 & 12 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & -2 & -4 & -3 \\\\ 0 & 1 & 2 & 2 \\\\ 0 & 0 & 3t+2 & 10 \\end{array}\\right)$$
            <p><strong>a)</strong> Pontosan akkor van <strong>egy megoldása</strong>, ha a 3. sorban $z$ együtthatója nem nulla: $3t + 2 \\ne 0 \\iff \\mathbf{t \\ne -\\frac{2}{3}}$.</p>
            <p><strong>b)</strong> <strong>Nincs ilyen $t$ érték</strong>, mert valós együtthatós lineáris egyenletrendszernek nem lehet pontosan két megoldása (ha $t = -\\frac{2}{3}$, tilos sor keletkezik, így $0$ megoldás van).</p>
        `
    },
    {
        id: "gyujt-50",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 50. feladat (E1)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>A $t$ valós paraméter mely értékére lesz az alábbi egyenletrendszernek</p>
            <p><strong>a)</strong> pontosan egy megoldása?</p>
            <p><strong>b)</strong> legalább egy megoldása?</p>
            $$\\begin{aligned}
            x + y + 2z &= 4 \\\\
            2x + 2y + 3z &= 6 \\\\
            3x - y + tz &= 10
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 4 \\\\ 2 & 2 & 3 & 6 \\\\ 3 & -1 & t & 10 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 4 \\\\ 0 & 0 & -1 & -2 \\\\ 0 & -4 & t-6 & -2 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 4 \\\\ 0 & 1 & \\frac{6-t}{4} & \\frac{1}{2} \\\\ 0 & 0 & 1 & 2 \\end{array}\\right)$$
            <p>Látható, hogy a $t$ paraméter csak a második sor második elemében szerepel, a főátló elemei $(1, 1, 1)$ a $t$ értékétől függetlenül mind nem nullák! Így mindkét kérdésre ugyanaz a válasz:</p>
            <p><strong>a)</strong> <strong>Minden $t \\in \\mathbb{R}$</strong> valós paraméterre pontosan egy megoldása van.</p>
            <p><strong>b)</strong> <strong>Minden $t \\in \\mathbb{R}$</strong> valós paraméterre legalább egy (valójában pontosan egy) megoldása van.</p>
        `
    },
    {
        id: "gyujt-51",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 51. feladat (SM2)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert a $c$ valós paraméter minden értékére.</p>
            $$\\begin{aligned}
            x + 2y + z &= 3 \\\\
            2x + 5y + 3z + 4w &= 8 \\\\
            3x + 6y + cz + cw &= c + 6
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & 1 & 0 & 3 \\\\ 2 & 5 & 3 & 4 & 8 \\\\ 3 & 6 & c & c & c+6 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & 1 & 0 & 3 \\\\ 0 & 1 & 1 & 4 & 2 \\\\ 0 & 0 & c-3 & c & c-3 \\end{array}\\right)$$
            <p><strong>1. eset: $c \\ne 3$</strong></p>
            <p>A harmadik sort $(c-3)$-mal osztva, majd a redukált lépcsős alakig folytatva:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & 1 & 0 & 3 \\\\ 0 & 1 & 1 & 4 & 2 \\\\ 0 & 0 & 1 & \\frac{c}{c-3} & 1 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 0 & 0 & \\frac{24-7c}{c-3} & 0 \\\\ 0 & 1 & 0 & \\frac{3c-12}{c-3} & 1 \\\\ 0 & 0 & 1 & \\frac{c}{c-3} & 1 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($w = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            <p>$x = \\frac{7c-24}{c-3}\\alpha, \\quad y = 1 - \\frac{3(c-4)}{c-3}\\alpha, \\quad z = 1 - \\frac{c}{c-3}\\alpha, \\quad w = \\alpha \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $c = 3$</strong></p>
            <p>A harmadik sorból $3w = 0 \\implies w = 0$. Visszahelyettesítve ($z = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & 1 & 0 & 3 \\\\ 0 & 1 & 1 & 4 & 2 \\\\ 0 & 0 & 0 & 1 & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 0 & -1 & 0 & -1 \\\\ 0 & 1 & 1 & 0 & 2 \\\\ 0 & 0 & 0 & 1 & 0 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van: $x = \\alpha - 1, \\quad y = 2 - \\alpha, \\quad z = \\alpha, \\quad w = 0 \\quad (\\alpha \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "gyujt-52",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 52. feladat (SM2)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert a $c$ valós paraméter minden értékére.</p>
            $$\\begin{aligned}
            x + y + 2z &= 2 \\\\
            2x + y + cz + 2w &= c \\\\
            4x + 2y + cz + cw &= c
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 1 & 2 & 0 & 2 \\\\ 2 & 1 & c & 2 & c \\\\ 4 & 2 & c & c & c \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 1 & 2 & 0 & 2 \\\\ 0 & -1 & c-4 & 2 & c-4 \\\\ 0 & -2 & c-8 & c & c-8 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 1 & 2 & 0 & 2 \\\\ 0 & 1 & 4-c & -2 & 4-c \\\\ 0 & 0 & -c & c-4 & -c \\end{array}\\right)$$
            <p><strong>1. eset: $c = 0$</strong></p>
            <p>A harmadik sorból $-4w = 0 \\implies w = 0$. A redukált lépcsős alak:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 1 & 2 & 0 & 2 \\\\ 0 & 1 & 4 & -2 & 4 \\\\ 0 & 0 & 0 & 1 & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 0 & -2 & 0 & -2 \\\\ 0 & 1 & 4 & 0 & 4 \\\\ 0 & 0 & 0 & 1 & 0 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($z = \\alpha \\in \\mathbb{R}$ szabad paraméter):<br>
            $x = 2\\alpha - 2, \\quad y = 4 - 4\\alpha, \\quad z = \\alpha, \\quad w = 0 \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $c \\ne 0$</strong></p>
            <p>A harmadik sort $(-c)$-vel osztva, majd a redukált lépcsős alakig folytatva ($w = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 1 & 2 & 0 & 2 \\\\ 0 & 1 & 4-c & -2 & 4-c \\\\ 0 & 0 & 1 & \\frac{4-c}{c} & 1 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 0 & 0 & \\frac{c^2-4c+8}{c} & 0 \\\\ 0 & 1 & 0 & \\frac{-c^2+6c-16}{c} & 0 \\\\ 0 & 0 & 1 & \\frac{4-c}{c} & 1 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van:<br>
            $x = -\\frac{c^2-4c+8}{c}\\alpha, \\quad y = \\frac{c^2-6c+16}{c}\\alpha, \\quad z = 1 + \\frac{c-4}{c}\\alpha, \\quad w = \\alpha \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><em>(Megjegyzés: $c = 4$ esetén ez egyszerűsödik az $x = -2\\alpha, \\; y = 2\\alpha, \\; z = 1, \\; w = \\alpha$ alakra.)</em></p>
        `
    },
    {
        id: "gyujt-53",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 53. feladat (SM2)",
        points: "Gyakorló",
        imsc: false,
        statementHtml: `
            <p>Döntsük el, hogy a $p$ és $q$ valós paraméterek milyen értékeire van megoldása az alábbi egyenletrendszernek. Ha van megoldás, adjuk is meg az összeset.</p>
            $$\\begin{aligned}
            x_1 + 3x_2 + 5x_3 + x_4 - 4x_5 &= 3 \\\\
            2x_1 + 11x_2 + 12x_4 - 3x_5 &= 11 \\\\
            4x_1 + 9x_2 + 26x_3 - 2x_4 + p \\cdot x_5 &= 9 \\\\
            3x_1 + 13x_2 + 7x_3 + 11x_4 + q \\cdot x_5 &= 13
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 3 & 5 & 1 & -4 & 3 \\\\ 2 & 11 & 0 & 12 & -3 & 11 \\\\ 4 & 9 & 26 & -2 & p & 9 \\\\ 3 & 13 & 7 & 11 & q & 13 \\end{array}\\right) \\sim \\left(\\begin{array}{ccccc|c} 1 & 3 & 5 & 1 & -4 & 3 \\\\ 0 & 5 & -10 & 10 & 5 & 5 \\\\ 0 & -3 & 6 & -6 & p+16 & -3 \\\\ 0 & 4 & -8 & 8 & q+12 & 4 \\end{array}\\right)$$
            <p>Osszuk a 2. sort $5$-tel, majd elimináljunk alatta:</p>
            $$\\sim \\left(\\begin{array}{ccccc|c} 1 & 3 & 5 & 1 & -4 & 3 \\\\ 0 & 1 & -2 & 2 & 1 & 1 \\\\ 0 & 0 & 0 & 0 & p+19 & 0 \\\\ 0 & 0 & 0 & 0 & q+8 & 0 \\end{array}\\right)$$
            <p>Mivel a jobb oldalon a 3. és 4. sorban is $0$ áll, soha nem keletkezik tilos sor, tehát <strong>a $p$ és $q$ minden valós értékére van megoldás</strong>.</p>
            <p><strong>1. eset: $p \\ne -19$ vagy $q \\ne -8$ (legalább az egyik együttható nem nulla)</strong></p>
            <p>Ekkor a két alsó egyenletből $x_5 = 0$ következik. A redukált lépcsős alak:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 0 & 11 & -5 & 0 & 0 \\\\ 0 & 1 & -2 & 2 & 0 & 1 \\\\ 0 & 0 & 0 & 0 & 1 & 0 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_3 = \\alpha \\in \\mathbb{R}, \\; x_4 = \\beta \\in \\mathbb{R}$ szabad paraméterek):<br>
            $x_1 = -11\\alpha + 5\\beta, \\quad x_2 = 1 + 2\\alpha - 2\\beta, \\quad x_3 = \\alpha, \\quad x_4 = \\beta, \\quad x_5 = 0 \\quad (\\alpha, \\beta \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $p = -19$ és $q = -8$</strong></p>
            <p>Mindkét alsó sor csupa nulla sor, elhagyható. A redukált lépcsős alak:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 0 & 11 & -5 & -7 & 0 \\\\ 0 & 1 & -2 & 2 & 1 & 1 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_3 = \\alpha, \\; x_4 = \\beta, \\; x_5 = \\gamma \\in \\mathbb{R}$ szabad paraméterek):<br>
            $x_1 = -11\\alpha + 5\\beta + 7\\gamma, \\quad x_2 = 1 + 2\\alpha - 2\\beta - \\gamma, \\quad x_3 = \\alpha, \\quad x_4 = \\beta, \\quad x_5 = \\gamma \\quad (\\alpha, \\beta, \\gamma \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "gyujt-54",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "Feladatgyűjtemény – 54. feladat (S3)",
        points: "Gyakorló",
        imsc: true,
        statementHtml: `
            <p>Egy egyenletrendszer Gauss-eliminációval történő megoldása során nem keletkezik tilos sor és a keletkező redukált lépcsős alaknak van olyan oszlopa, ahol az elemek összege $0$. Mutassuk meg, hogy létezik megoldása annak az egyenletrendszernek, melyet az eredetiből úgy kapunk, hogy minden egyenletben minden ismeretlen együtthatójához hozzáadunk egyet.</p>
        `,
        solutionHtml: `
            <p><strong>Bizonyítás:</strong></p>
            <p>Legyen az eredeti egyenletrendszer $A\\underline{x} = \\underline{b}$, ahol $A \\in \\mathbb{R}^{m \\times n}$ és $\\underline{b} \\in \\mathbb{R}^m$. Mivel a Gauss-elimináció során nem keletkezik tilos sor, az eredeti egyenletrendszer megoldható.</p>
            <p>Tekintsük a redukált lépcsős alakot: $R\\underline{x} = \\underline{b}'$, amelynek pontosan ugyanaz a megoldáshalmaza, mint az eredeti $A\\underline{x} = \\underline{b}$ rendszernek (hiszen az elemi sorátalakítások ekvivalensek). Mivel $R$ redukált lépcsős alakú, minden vezéregyes oszlopában pontosan egy $1$-es áll, a többi elem $0$, így a vezéregyes oszlopok elemösszege $1 \\ne 0$. Ezért az az oszlop (legyen ez a $j$-edik oszlop), amelyben az elemek összege $0$, biztosan <strong>nem vezéregyes oszlop</strong>, azaz az $x_j$ ismeretlen szabad paraméter.</p>
            <p>Válasszuk meg az eredeti rendszer egy $\\underline{x}^* = (x_1^*, \\dots, x_n^*)^T$ megoldását úgy, hogy minden szabad paraméter értékét $0$-nak vesszük, kivéve az $x_j$ paramétert, amelyet $x_j^* = 1$-nek választunk. Ekkor a redukált lépcsős alak $i$-edik egyenletéből a hozzá tartozó $k_i$-edik vezéregyes ismeretlen értéke: $x_{k_i}^* = b'_i - r_{i,j} \\cdot 1 = b'_i - r_{i,j}$.</p>
            <p>Számítsuk ki ennek a megoldásnak a koordinátaösszegét (mivel a $j$-ediken kívüli szabad változók $0$-k):</p>
            $$\\sum_{k=1}^n x_k^* = x_j^* + \\sum_{i=1}^r x_{k_i}^* = 1 + \\sum_{i=1}^r (b'_i - r_{i,j}) = 1 + \\sum_{i=1}^r b'_i - \\underbrace{\\sum_{i=1}^r r_{i,j}}_{=\\,0} = 1 + \\sum_{i=1}^r b'_i$$
            <p>Mivel $\\sum_{i=1}^r b'_i$ rögzített konstans, és $x_j^*$ értékét $1$ helyett tetszőleges $\\alpha \\in \\mathbb{R}$-nek választhatjuk, az $x_j^* = \\alpha$ választással a megoldás koordinátaösszege $\\alpha + \\sum_{i=1}^r b'_i$ lesz. Válasszuk $\\alpha = -\\sum_{i=1}^r b'_i$-t! Ekkor kapunk az eredeti $A\\underline{x} = \\underline{b}$ rendszernek egy olyan $\\underline{x}_0$ megoldását, amelyre:</p>
            $$x_{0,1} + x_{0,2} + \\dots + x_{0,n} = 0$$
            <p>Nézzük meg, mit ad ez a $\\underline{x}_0$ vektor a módosított egyenletrendszerre! A módosított rendszer minden egyenletében az $i$-edik sor bal oldala:</p>
            $$\\sum_{k=1}^n (a_{i,k} + 1) x_{0,k} = \\sum_{k=1}^n a_{i,k} x_{0,k} + \\sum_{k=1}^n x_{0,k} = b_i + 0 = b_i$$
            <p>Tehát $\\underline{x}_0$ megoldása a módosított egyenletrendszernek is, amivel az állítást igazoltuk.</p>
        `
    },

    // ==========================================
    // AI-GENERÁLT ZH NEHÉZSÉGŰ FELADATOK (1 – 10)
    // ==========================================
    {
        id: "ai-1",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 1. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>A $p$ valós paraméter minden értékére döntsük el, hogy az alábbi egyenletrendszer megoldható-e és ha igen, adjuk is meg az összes megoldását.</p>
            $$\\begin{aligned}
            x_1 + 2x_2 - x_3 &= 4 \\\\
            2x_1 + 4x_2 - 2x_3 + 3x_4 - 6x_5 &= 17 \\\\
            -x_1 - 3x_2 + 4x_3 + x_4 &= -4 \\\\
            3x_1 + 5x_2 + 5x_4 + p \\cdot x_5 &= 24
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrixra Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 2 & -1 & 0 & 0 & 4 \\\\ 2 & 4 & -2 & 3 & -6 & 17 \\\\ -1 & -3 & 4 & 1 & 0 & -4 \\\\ 3 & 5 & 0 & 5 & p & 24 \\end{array}\\right) \\sim \\left(\\begin{array}{ccccc|c} 1 & 2 & -1 & 0 & 0 & 4 \\\\ 0 & -1 & 3 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 3 & -6 & 9 \\\\ 0 & -1 & 3 & 5 & p & 12 \\end{array}\\right) \\sim$$
            $$\\sim \\left(\\begin{array}{ccccc|c} 1 & 2 & -1 & 0 & 0 & 4 \\\\ 0 & 1 & -3 & -1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & -2 & 3 \\\\ 0 & 0 & 0 & 4 & p & 12 \\end{array}\\right) \\sim \\left(\\begin{array}{ccccc|c} 1 & 2 & -1 & 0 & 0 & 4 \\\\ 0 & 1 & -3 & -1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & -2 & 3 \\\\ 0 & 0 & 0 & 0 & p+8 & 0 \\end{array}\\right)$$
            <p><strong>1. eset: $p \\ne -8$</strong></p>
            <p>A negyedik sort $(p+8)$-cal osztva, majd a redukált lépcsős alakig folytatva:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 0 & 5 & 0 & 0 & -2 \\\\ 0 & 1 & -3 & 0 & 0 & 3 \\\\ 0 & 0 & 0 & 1 & 0 & 3 \\\\ 0 & 0 & 0 & 0 & 1 & 0 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_3 = \\alpha \\in \\mathbb{R}$ szabad paraméter):<br>
            $x_1 = -2 - 5\\alpha, \\quad x_2 = 3 + 3\\alpha, \\quad x_3 = \\alpha, \\quad x_4 = 3, \\quad x_5 = 0 \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $p = -8$</strong></p>
            <p>A negyedik sor csupa nulla sor, elhagyható. A redukált lépcsős alak:</p>
            $$\\left(\\begin{array}{ccccc|c} 1 & 0 & 5 & 0 & 4 & -2 \\\\ 0 & 1 & -3 & 0 & -2 & 3 \\\\ 0 & 0 & 0 & 1 & -2 & 3 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_3 = \\alpha \\in \\mathbb{R}, \\; x_5 = \\beta \\in \\mathbb{R}$ szabad paraméterek):<br>
            $x_1 = -2 - 5\\alpha - 4\\beta, \\quad x_2 = 3 + 3\\alpha + 2\\beta, \\quad x_3 = \\alpha, \\quad x_4 = 3 + 2\\beta, \\quad x_5 = \\beta \\quad (\\alpha, \\beta \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "ai-2",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 2. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p><strong>(a)</strong> A $p$ és $q$ valós paraméterek minden értékére adjuk meg az alábbi egyenletrendszer megoldásainak számát.</p>
            <p><strong>(b)</strong> Ha $p$-nek és $q$-nak van olyan értéke, amelyre az egyenletrendszernek végtelen sok megoldása van, akkor a $p$ és $q$ ezen értékeire adjuk meg az összes megoldást.</p>
            $$\\begin{aligned}
            x_1 - 3x_2 + 2x_3 + x_4 &= 5 \\\\
            2x_1 - 5x_2 + 7x_3 &= 12 \\\\
            -x_1 + 5x_2 + 6x_3 - 5x_4 &= 1 \\\\
            3x_1 - 8x_2 + 13x_3 + p \\cdot x_4 &= q
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Gauss-eliminációt alkalmazunk a kibővített együtthatómátrixra:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -3 & 2 & 1 & 5 \\\\ 2 & -5 & 7 & 0 & 12 \\\\ -1 & 5 & 6 & -5 & 1 \\\\ 3 & -8 & 13 & p & q \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -3 & 2 & 1 & 5 \\\\ 0 & 1 & 3 & -2 & 2 \\\\ 0 & 2 & 8 & -4 & 6 \\\\ 0 & 1 & 7 & p-3 & q-15 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -3 & 2 & 1 & 5 \\\\ 0 & 1 & 3 & -2 & 2 \\\\ 0 & 0 & 2 & 0 & 2 \\\\ 0 & 0 & 4 & p-1 & q-17 \\end{array}\\right)$$
            <p>A 3. sort $2$-vel osztva, majd $4$-szeresét kivonva a 4. sorból:</p>
            $$\\sim \\left(\\begin{array}{cccc|c} 1 & -3 & 2 & 1 & 5 \\\\ 0 & 1 & 3 & -2 & 2 \\\\ 0 & 0 & 1 & 0 & 1 \\\\ 0 & 0 & 0 & p-1 & q-21 \\end{array}\\right)$$
            <p><strong>(a) Megoldások száma:</strong></p>
            <ul>
                <li>Ha $p \\ne 1$ (és $q \\in \\mathbb{R}$ tetszőleges): $4$ vezéregyes van $\\implies$ <strong>$1$ (egyértelmű) megoldás</strong>.</li>
                <li>Ha $p = 1$ és $q = 21$: az utolsó sor csupa nulla sor, $3$ vezéregyes marad $\\implies$ <strong>végtelen sok megoldás</strong>.</li>
                <li>Ha $p = 1$ és $q \\ne 21$: tilos sor keletkezik $\\implies$ <strong>$0$ (nincs) megoldás</strong>.</li>
            </ul>
            <p><strong>(b) Az összes megoldás $p = 1, \\; q = 21$ esetén:</strong></p>
            <p>A 3. sorból $x_3 = 1$. Legyen $x_4 = \\alpha \\in \\mathbb{R}$ szabad paraméter. Ekkor a 2. sorból $x_2 = 2 - 3(1) + 2\\alpha = 2\\alpha - 1$, az 1. sorból pedig $x_1 = 5 + 3(2\\alpha - 1) - 2(1) - \\alpha = 5\\alpha$ ($\\alpha \\in \\mathbb{R}$).</p>
        `
    },
    {
        id: "ai-3",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 3. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Döntsük el, hogy a $p$ valós paraméter milyen értékeire van megoldása az alábbi egyenletrendszernek. Ha van megoldás, adjuk is meg az összeset.</p>
            $$\\begin{aligned}
            x_1 - 2x_2 + 3x_3 - x_4 &= 2 \\\\
            3x_1 - 6x_2 + 11x_3 - 3x_4 &= 10 \\\\
            -2x_1 + 4x_2 - 2x_3 + (p+2)x_4 &= p^2 - 3p + 4
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -2 & 3 & -1 & 2 \\\\ 3 & -6 & 11 & -3 & 10 \\\\ -2 & 4 & -2 & p+2 & p^2-3p+4 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 3 & -1 & 2 \\\\ 0 & 0 & 2 & 0 & 4 \\\\ 0 & 0 & 4 & p & p^2-3p+8 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 3 & -1 & 2 \\\\ 0 & 0 & 1 & 0 & 2 \\\\ 0 & 0 & 0 & p & p^2-3p \\end{array}\\right)$$
            <p>Mivel a jobb oldalon $p^2 - 3p = p(p-3)$ áll, $p = 0$ esetén is $0 = 0$ adódik, így <strong>minden $p \\in \\mathbb{R}$ értékre van megoldás</strong>.</p>
            <p><strong>1. eset: $p \\ne 0$</strong></p>
            <p>A harmadik sort $p$-vel osztva, majd a redukált lépcsős alakig folytatva ($x_2 = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -2 & 0 & 0 & p-7 \\\\ 0 & 0 & 1 & 0 & 2 \\\\ 0 & 0 & 0 & 1 & p-3 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van:<br>
            $x_1 = p - 7 + 2\\alpha, \\quad x_2 = \\alpha, \\quad x_3 = 2, \\quad x_4 = p - 3 \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $p = 0$</strong></p>
            <p>A harmadik sor csupa nulla sor, elhagyható ($x_2 = \\alpha \\in \\mathbb{R}, \\; x_4 = \\beta \\in \\mathbb{R}$ szabad paraméterek):</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -2 & 0 & -1 & -4 \\\\ 0 & 0 & 1 & 0 & 2 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van:<br>
            $x_1 = -4 + 2\\alpha + \\beta, \\quad x_2 = \\alpha, \\quad x_3 = 2, \\quad x_4 = \\beta \\quad (\\alpha, \\beta \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "ai-4",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 4. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Létezik-e az alábbi egyenletrendszernek olyan megoldása, melyre $x_1 + x_2 = (x_4)^2 - 3x_4 + 2$?</p>
            $$\\begin{aligned}
            x_1 + 2x_2 - x_3 + 3x_4 &= 5 \\\\
            2x_1 + 5x_2 - 3x_3 + 8x_4 &= 13 \\\\
            -x_1 - x_2 - x_4 &= -2
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss-eliminációt:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & -1 & 3 & 5 \\\\ 2 & 5 & -3 & 8 & 13 \\\\ -1 & -1 & 0 & -1 & -2 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & -1 & 3 & 5 \\\\ 0 & 1 & -1 & 2 & 3 \\\\ 0 & 1 & -1 & 2 & 3 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 0 & 1 & -1 & -1 \\\\ 0 & 1 & -1 & 2 & 3 \\\\ 0 & 0 & 0 & 0 & 0 \\end{array}\\right)$$
            <p>A redukált lépcsős alakból az összes megoldás ($x_3 = \\alpha \\in \\mathbb{R}, \\; x_4 = \\beta \\in \\mathbb{R}$ szabad paraméterekkel):</p>
            <p>$x_1 = -1 - \\alpha + \\beta, \\quad x_2 = 3 + \\alpha - 2\\beta, \\quad x_3 = \\alpha, \\quad x_4 = \\beta$.</p>
            <p>Innen $x_1 + x_2 = (-1 - \\alpha + \\beta) + (3 + \\alpha - 2\\beta) = 2 - \\beta$. Helyettesítsük be a mellékfeltételbe:</p>
            $$2 - \\beta = \\beta^2 - 3\\beta + 2 \\iff \\beta^2 - 2\\beta = 0 \\iff \\beta(\\beta - 2) = 0$$
            <p>A $\\beta = 0$ vagy $\\beta = 2$ választással (és tetszőleges $\\alpha \\in \\mathbb{R}$-rel, például $\\alpha = 0, \\beta = 0$ esetén a $(-1, 3, 0, 0)^T$ vektorral) teljesül a feltétel, tehát <strong>igen, létezik ilyen megoldás</strong>.</p>
        `
    },
    {
        id: "ai-5",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 5. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Döntsük el, hogy a $p$ valós paraméter mely értékeire van megoldása az alábbi egyenletrendszernek. Ha van megoldás, adjuk is meg az összeset.</p>
            $$\\begin{aligned}
            px_1 + 2px_2 - px_3 &= 3p \\\\
            2x_1 + 5x_2 - x_3 &= 8 \\\\
            x_1 + 2x_2 + (p-1)x_3 &= 3
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>A kibővített együtthatómátrix:</p>
            $$\\left(\\begin{array}{ccc|c} p & 2p & -p & 3p \\\\ 2 & 5 & -1 & 8 \\\\ 1 & 2 & p-1 & 3 \\end{array}\\right)$$
            <p><strong>1. eset: $p = 0$</strong></p>
            <p>Az első sor csupa nulla sor, így törölhető. A megmaradó két egyenletre Gauss-eliminációt alkalmazva:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 2 & 5 & -1 & 8 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 1 & 2 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 0 & -3 & -1 \\\\ 0 & 1 & 1 & 2 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_3 = \\alpha \\in \\mathbb{R}$ szabad paraméter):<br>
            $x_1 = -1 + 3\\alpha, \\quad x_2 = 2 - \\alpha, \\quad x_3 = \\alpha \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $p \\ne 0$</strong></p>
            <p>Az első sort oszthatjuk $p$-vel:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 2 & 5 & -1 & 8 \\\\ 1 & 2 & p-1 & 3 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 0 & p & 0 \\end{array}\\right)$$
            <p>Mivel $p \\ne 0$, a harmadik sorból $x_3 = 0$, a másodikból $x_2 = 2$, az elsőből $x_1 = 3 - 2(2) = -1$.<br>
            Egyértelmű megoldás van: $x_1 = -1, \\quad x_2 = 2, \\quad x_3 = 0$.</p>
        `
    },
    {
        id: "ai-6",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 6. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p><strong>(a)</strong> Döntsük el, hogy az alábbi egyenletrendszer megoldható-e és ha igen, adjuk is meg az összes megoldását.</p>
            <p><strong>(b)</strong> Cseréljük ki mindhárom egyenletben a jobb oldalon álló számot $0$-ra, és oldjuk meg a kapott homogén egyenletrendszert is.</p>
            $$\\begin{aligned}
            3x_1 - 6x_2 + 9x_3 + 12x_4 &= 15 \\\\
            2x_1 - 4x_2 + 5x_3 + 7x_4 &= 8 \\\\
            4x_1 - 8x_2 + 13x_3 + 17x_4 &= 23
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p><strong>(a)</strong> Osszuk az első egyenletet $3$-mal, majd végezzük el a Gauss-eliminációt:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -2 & 3 & 4 & 5 \\\\ 2 & -4 & 5 & 7 & 8 \\\\ 4 & -8 & 13 & 17 & 23 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 3 & 4 & 5 \\\\ 0 & 0 & -1 & -1 & -2 \\\\ 0 & 0 & 1 & 1 & 3 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 3 & 4 & 5 \\\\ 0 & 0 & 1 & 1 & 2 \\\\ 0 & 0 & 0 & 0 & 1 \\end{array}\\right)$$
            <p>Az utolsó sorban tilos sor keletkezett ($0 = 1$), ezért az egyenletrendszernek <strong>nincs megoldása</strong>.</p>
            <p><strong>(b)</strong> Ha a jobb oldalon csupa $0$ áll, ugyanazokkal a lépésekkel a következő redukált lépcsős alakra jutunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -2 & 3 & 4 & 0 \\\\ 0 & 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -2 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & 0 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van ($x_2 = \\alpha \\in \\mathbb{R}, \\; x_4 = \\beta \\in \\mathbb{R}$ szabad paraméterek):<br>
            $x_1 = 2\\alpha - \\beta, \\quad x_2 = \\alpha, \\quad x_3 = -\\beta, \\quad x_4 = \\beta \\quad (\\alpha, \\beta \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "ai-7",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 7. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi egyenletrendszer megoldásainak számát a $p, q$ valós paraméterek minden értékére. (Magukat a megoldásokat nem kell megadni.)</p>
            $$\\begin{aligned}
            x_1 - x_2 + 2x_3 &= 4 \\\\
            2x_1 - x_2 + p \\cdot x_3 &= 11 \\\\
            3x_1 + q \\cdot x_2 + 6x_3 &= p + 8
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss-eliminációt a kibővített együtthatómátrixon:</p>
            $$\\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 4 \\\\ 2 & -1 & p & 11 \\\\ 3 & q & 6 & p+8 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 4 \\\\ 0 & 1 & p-4 & 3 \\\\ 0 & q+3 & 0 & p-4 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 4 \\\\ 0 & 1 & p-4 & 3 \\\\ 0 & 0 & (4-p)(q+3) & (p-4) - 3(q+3) \\end{array}\\right)$$
            <ul>
                <li><strong>Ha $p \\ne 4$ és $q \\ne -3$:</strong> $(4-p)(q+3) \\ne 0$, így leoszthatunk vele, $3$ vezéregyes keletkezik $\\implies$ <strong>$1$ (egyértelmű) megoldás</strong> van.</li>
                <li><strong>Ha $p = 4$ és $q = -3$:</strong> az utolsó sor bal és jobb oldala is $0$ ($0 = 0$), így $2$ vezéregyes marad $\\implies$ <strong>végtelen sok megoldás</strong> van.</li>
                <li><strong>Ha $p = 4$ és $q \\ne -3$, VAGY $p \\ne 4$ és $q = -3$:</strong> a bal oldalon $0$ áll, míg a jobb oldalon $(p-4) - 3(q+3) \\ne 0$, azaz tilos sor keletkezik $\\implies$ <strong>$0$ (nincs) megoldás</strong>.</li>
            </ul>
        `
    },
    {
        id: "ai-8",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 8. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az alábbi egyenletrendszert a $c$ valós paraméter minden értékére.</p>
            $$\\begin{aligned}
            x_1 - x_2 + 2x_3 + x_4 &= 3 \\\\
            2x_1 - x_2 + 5x_3 + 4x_4 &= 8 \\\\
            3x_1 - 3x_2 + cx_3 + (c-3)x_4 &= c + 3
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p>Gauss-eliminációt alkalmazunk:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 2 & -1 & 5 & 4 & 8 \\\\ 3 & -3 & c & c-3 & c+3 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 0 & 1 & 1 & 2 & 2 \\\\ 0 & 0 & c-6 & c-6 & c-6 \\end{array}\\right)$$
            <p><strong>1. eset: $c \\ne 6$</strong></p>
            <p>A harmadik sort $(c-6)$-tal osztva, majd a redukált lépcsős alakig folytatva ($x_4 = \\alpha \\in \\mathbb{R}$ szabad paraméter):</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 0 & 1 & 1 & 2 & 2 \\\\ 0 & 0 & 1 & 1 & 1 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 0 & 0 & 0 & 2 \\\\ 0 & 1 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 & 1 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van:<br>
            $x_1 = 2, \\quad x_2 = 1 - \\alpha, \\quad x_3 = 1 - \\alpha, \\quad x_4 = \\alpha \\quad (\\alpha \\in \\mathbb{R})$.</p>
            <p><strong>2. eset: $c = 6$</strong></p>
            <p>A harmadik sor csupa nulla sor, elhagyható ($x_3 = \\alpha \\in \\mathbb{R}, \\; x_4 = \\beta \\in \\mathbb{R}$ szabad paraméterek):</p>
            $$\\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & 3 \\\\ 0 & 1 & 1 & 2 & 2 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 0 & 3 & 3 & 5 \\\\ 0 & 1 & 1 & 2 & 2 \\end{array}\\right)$$
            <p>Végtelen sok megoldás van:<br>
            $x_1 = 5 - 3\\alpha - 3\\beta, \\quad x_2 = 2 - \\alpha - 2\\beta, \\quad x_3 = \\alpha, \\quad x_4 = \\beta \\quad (\\alpha, \\beta \\in \\mathbb{R})$.</p>
        `
    },
    {
        id: "ai-9",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 9. feladat",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Az alábbi egyenletrendszernek megoldása $x_1 = 2, \\; x_2 = -1, \\; x_3 = 0, \\; x_4 = 3$, nincs viszont olyan megoldása, melyre $x_1 + x_2 + x_3 + x_4 = 5$. Adjuk meg az egyenletrendszer összes megoldását.</p>
            $$\\begin{aligned}
            x_1 + 2x_2 - x_3 + x_4 &= 3 \\\\
            2x_1 + 3x_2 + x_3 + 2x_4 &= 7 \\\\
            -x_1 - x_2 + 3x_3 + 2x_4 &= 5 \\\\
            3x_1 + 5x_2 + 2x_3 + 4x_4 &= 13
            \\end{aligned}$$
        `,
        solutionHtml: `
            <p><strong>Okos érvelés (és ellenőrzés):</strong> Ellenőrizzük a sorok összefüggését: az első és második egyenlet összege $(x_1 + 2x_2 - x_3 + x_4) + (2x_1 + 3x_2 + x_3 + 2x_4) = 3x_1 + 5x_2 + 3x_4 = 10$. Ha ezt kivonjuk a negyedik egyenletből, kapjuk, hogy $2x_3 + x_4 = 3$.<br>
            Továbbá Gauss-eliminációval:</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\\\ 2 & 3 & 1 & 2 & 7 \\\\ -1 & -1 & 3 & 2 & 5 \\\\ 3 & 5 & 2 & 4 & 13 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\\\ 0 & -1 & 3 & 0 & 1 \\\\ 0 & 1 & 2 & 3 & 8 \\\\ 0 & -1 & 5 & 1 & 4 \\end{array}\\right) \\sim \\left(\\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\\\ 0 & 1 & -3 & 0 & -1 \\\\ 0 & 0 & 5 & 3 & 9 \\\\ 0 & 0 & 2 & 1 & 3 \\end{array}\\right)$$
            <p>A 3. és 4. sorból $5x_3 + 3x_4 = 9$ és $2x_3 + x_4 = 3$, amelynek egyértelmű megoldása $x_3 = 0, \\; x_4 = 3$. Ebből $x_2 = -1$ és $x_1 = 2$. Tehát a rendszernek <strong>egyetlen megoldása van</strong>: $(2, -1, 0, 3)^T$.</p>
        `
    },
    {
        id: "ai-10",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "AI-generált ZH-feladat – 10. feladat (6*)",
        points: "6* feladat",
        imsc: true,
        statementHtml: `
            <p>Egy $n$ ismeretlenes lineáris egyenletrendszerről tudjuk, hogy a $(1, 2, \\dots, n)^T$ vektor megoldása, és van olyan megoldása is, amelyben az első két ismeretlen összege $5$ ($x_1 + x_2 = 5$). Bizonyítsuk be, hogy minden valós $c \\in \\mathbb{R}$ számhoz létezik olyan megoldása az egyenletrendszernek, amelyben $x_1 + x_2 = c$.</p>
        `,
        solutionHtml: `
            <p><strong>Bizonyítás:</strong></p>
            <p>Legyen az egyenletrendszer mátrixos alakja $A\\underline{x} = \\underline{b}$. A feladat feltételei szerint létezik két megoldás: $\\underline{u} = (1, 2, \\dots, n)^T$, amelyre $u_1 + u_2 = 1 + 2 = 3$, valamint egy $\\underline{v} = (v_1, v_2, \\dots, v_n)^T$ megoldás, amelyre $v_1 + v_2 = 5$.</p>
            <p>Tekintsük tetszőleges $\\lambda \\in \\mathbb{R}$ valós számra az alábbi lineáris kombinációt:</p>
            $$\\underline{w}(\\lambda) = (1 - \\lambda)\\underline{u} + \\lambda\\underline{v}$$
            <p>Ellenőrizzük, hogy $\\underline{w}(\\lambda)$ minden $\\lambda \\in \\mathbb{R}$ esetén megoldása az egyenletrendszernek:</p>
            $$A\\underline{w}(\\lambda) = (1 - \\lambda)A\\underline{u} + \\lambda A\\underline{v} = (1 - \\lambda)\\underline{b} + \\lambda\\underline{b} = \\underline{b}$$
            <p>Számítsuk ki a $\\underline{w}(\\lambda)$ megoldás első két koordinátájának összegét:</p>
            $$w_1(\\lambda) + w_2(\\lambda) = (1 - \\lambda)(u_1 + u_2) + \\lambda(v_1 + v_2) = 3(1 - \\lambda) + 5\\lambda = 3 + 2\\lambda$$
            <p>Tetszőleges adott $c \\in \\mathbb{R}$ esetén válasszuk a $\\lambda = \\frac{c - 3}{2} \\in \\mathbb{R}$ értéket! Ekkor $\\underline{w}\\left(\\frac{c-3}{2}\\right)$ megoldása az egyenletrendszernek, és első két koordinátájának összege pontosan $3 + 2 \\cdot \\frac{c - 3}{2} = c$, amivel az állítást igazoltuk.</p>
        `
    }
],
matrixmuveletek: [
    // ==========================================
    // 2024. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2024-zh2-5",
        year: "2024",
        type: "Zárthelyi",
        title: "2. zárthelyi, 5. feladat (Inverz mátrix és mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi $A$ mátrix inverzét, majd oldjuk meg az $A \\cdot X - 2B = C$ mátrixegyenletet!</p>
            $$A = \\begin{pmatrix} 1 & 3 & 2 \\\\ 2 & 7 & 5 \\\\ 1 & 4 & 4 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & 0 \\\\ -1 & 2 \\\\ 0 & 1 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 0 & 2 \\\\ 3 & -1 \\\\ 2 & 1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss–Jordan-eliminációt az $(A \\mid I)$ bővített mátrixon:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 3 & 2 & 1 & 0 & 0 \\\\ 2 & 7 & 5 & 0 & 1 & 0 \\\\ 1 & 4 & 4 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 3 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 3 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{array}\\right)$$
            <p>Visszafelé eliminálva ($R_2 - R_3, \\; R_1 - 2R_3$, majd $R_1 - 3R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 - R_3 \\\\ R_1 - 2R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 3 & 0 & -1 & 2 & -2 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{array}\\right) \\xrightarrow{R_1 - 3R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 8 & -4 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{array}\\right)$$
            <p>Így $A^{-1} = \\begin{pmatrix} 8 & -4 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$. Az egyenletet rendezve $A \\cdot X = 2B + C$, majd balról szorozva $A^{-1}$-gyel:</p>
            $$2B + C = \\begin{pmatrix} 2 & 0 \\\\ -2 & 4 \\\\ 0 & 2 \\end{pmatrix} + \\begin{pmatrix} 0 & 2 \\\\ 3 & -1 \\\\ 2 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 1 & 3 \\\\ 2 & 3 \\end{pmatrix}$$
            $$X = A^{-1}(2B + C) = \\begin{pmatrix} 8 & -4 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix} \\begin{pmatrix} 2 & 2 \\\\ 1 & 3 \\\\ 2 & 3 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 14 & 7 \\\\ -6 & -3 \\\\ 3 & 2 \\end{pmatrix}}$$
        `
    },
    {
        id: "2024-pzh2-5",
        year: "2024",
        type: "Pót-ZH",
        title: "2. pótZH, 5. feladat (Inverz mátrix és mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi $A$ mátrix inverzét, majd oldjuk meg az $X \\cdot A + B = 2C$ mátrixegyenletet!</p>
            $$A = \\begin{pmatrix} 1 & -2 & 1 \\\\ -1 & 3 & -2 \\\\ 2 & -5 & 4 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & -3 & 4 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 2 & 0 & 1 \\\\ 1 & -1 & 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Gauss–Jordan-elimináció az $(A \\mid I)$ mátrixon:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & -2 & 1 & 1 & 0 & 0 \\\\ -1 & 3 & -2 & 0 & 1 & 0 \\\\ 2 & -5 & 4 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 + R_1 \\\\ R_3 - 2R_1}} \\left(\\begin{array}{ccc|ccc} 1 & -2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & 1 & 1 & 0 \\\\ 0 & -1 & 2 & -2 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 + R_2} \\left(\\begin{array}{ccc|ccc} 1 & -2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & -1 & 1 & 1 \\end{array}\\right)$$
            <p>Visszafelé ($R_2 + R_3, \\; R_1 - R_3$, majd $R_1 + 2R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 + R_3 \\\\ R_1 - R_3}} \\left(\\begin{array}{ccc|ccc} 1 & -2 & 0 & 2 & -1 & -1 \\\\ 0 & 1 & 0 & 0 & 2 & 1 \\\\ 0 & 0 & 1 & -1 & 1 & 1 \\end{array}\\right) \\xrightarrow{R_1 + 2R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 2 & 3 & 1 \\\\ 0 & 1 & 0 & 0 & 2 & 1 \\\\ 0 & 0 & 1 & -1 & 1 & 1 \\end{array}\\right)$$
            <p>Tehát $A^{-1} = \\begin{pmatrix} 2 & 3 & 1 \\\\ 0 & 2 & 1 \\\\ -1 & 1 & 1 \\end{pmatrix}$. Az egyenlet átrendezve $X \\cdot A = 2C - B$:</p>
            $$2C - B = \\begin{pmatrix} 4 & 0 & 2 \\\\ 2 & -2 & 6 \\end{pmatrix} - \\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & -3 & 4 \\end{pmatrix} = \\begin{pmatrix} 3 & -2 & 3 \\\\ 2 & 1 & 2 \\end{pmatrix}$$
            <p>Jobbról szorozva $A^{-1}$-gyel:</p>
            $$X = (2C - B)A^{-1} = \\begin{pmatrix} 3 & -2 & 3 \\\\ 2 & 1 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & 3 & 1 \\\\ 0 & 2 & 1 \\\\ -1 & 1 & 1 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 3 & 8 & 4 \\\\ 2 & 10 & 5 \\end{pmatrix}}$$
        `
    },

    // ==========================================
    // 2023. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2023-zh2-5",
        year: "2023",
        type: "Zárthelyi",
        title: "2. zárthelyi, 5. feladat (Inverz mátrix és mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az $A$ mátrix inverzét, majd oldjuk meg az $X \\cdot A - B = C$ mátrixegyenletet!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 3 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & 0 & -2 \\\\ 2 & -1 & 3 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 2 & 3 & 4 \\\\ -1 & 4 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Gauss–Jordan-elimináció az $(A \\mid I)$ mátrixon:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 2 & 5 & 3 & 0 & 1 & 0 \\\\ 1 & 3 & 3 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -1 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{array}\\right)$$
            <p>Visszafelé ($R_2 - R_3, \\; R_1 - R_3$, majd $R_1 - 2R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 - R_3 \\\\ R_1 - R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 0 & 0 & 1 & -1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{array}\\right) \\xrightarrow{R_1 - 2R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 6 & -3 & 1 \\\\ 0 & 1 & 0 & -3 & 2 & -1 \\\\ 0 & 0 & 1 & 1 & -1 & 1 \\end{array}\\right)$$
            <p>Tehát $A^{-1} = \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$. Az egyenletből $X \\cdot A = B + C$, ahol:</p>
            $$B + C = \\begin{pmatrix} 3 & 3 & 2 \\\\ 1 & 3 & 3 \\end{pmatrix}$$
            <p>Jobbról szorozva $A^{-1}$-gyel:</p>
            $$X = (B + C)A^{-1} = \\begin{pmatrix} 3 & 3 & 2 \\\\ 1 & 3 & 3 \\end{pmatrix} \\begin{pmatrix} 6 & -3 & 1 \\\\ -3 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 11 & -5 & 2 \\\\ 0 & 0 & 1 \\end{pmatrix}}$$
        `
    },
    {
        id: "2023-pzh2-5",
        year: "2023",
        type: "Pót-ZH",
        title: "2. pótZH, 5. feladat (Inverz mátrix számítása)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix inverzét!</p>
            $$A = \\begin{pmatrix} 2 & 1 & -1 \\\\ 1 & 1 & 0 \\\\ 3 & 2 & -1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk fel az $(A \\mid I)$ mátrixot, cseréljük fel az $1.$ és $2.$ sort, majd elimináljunk:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 1 & 0 & 0 & 1 & 0 \\\\ 2 & 1 & -1 & 1 & 0 & 0 \\\\ 3 & 2 & -1 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - 3R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 0 & 0 & 1 & 0 \\\\ 0 & -1 & -1 & 1 & -2 & 0 \\\\ 0 & -1 & -1 & 0 & -3 & 1 \\end{array}\\right) \\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 0 & 0 & 1 & 0 \\\\ 0 & -1 & -1 & 1 & -2 & 0 \\\\ 0 & 0 & 0 & -1 & -1 & 1 \\end{array}\\right)$$
            <p>Mivel a bal oldalon csupa nulla sor keletkezett (az eredeti mátrixban a $3.$ sor az első két sor összege), $\\det(A) = 0$, így a mátrix <strong>nem invertálható</strong> (szinguláris).</p>
        `
    },
    {
        id: "2023-ppzh2-3",
        year: "2023",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 3. feladat (Mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az $A \\cdot X \\cdot B = C$ egyenletet az $X$ mátrixra, ha</p>
            $$A = \\begin{pmatrix} 2 & 3 \\\\ 1 & 2 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 3 & 4 \\\\ 2 & 3 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Mindkét mátrix determinánsa $1$: $\\det(A) = 4 - 3 = 1, \\; \\det(B) = 9 - 8 = 1$, így a $2 \\times 2$-es inverzképlettel az inverzeik:</p>
            $$A^{-1} = \\begin{pmatrix} 2 & -3 \\\\ -1 & 2 \\end{pmatrix}, \\qquad B^{-1} = \\begin{pmatrix} 3 & -4 \\\\ -2 & 3 \\end{pmatrix}$$
            <p>Szorozzuk meg az egyenletet balról $A^{-1}$-gyel, jobbról pedig $B^{-1}$-gyel: $X = A^{-1} \\cdot C \\cdot B^{-1}$. Először számítsuk ki $A^{-1} \\cdot C$-t:</p>
            $$A^{-1} \\cdot C = \\begin{pmatrix} 2 & -3 \\\\ -1 & 2 \\end{pmatrix} \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} = \\begin{pmatrix} 2 - 9 & 4 - 12 \\\\ -1 + 6 & -2 + 8 \\end{pmatrix} = \\begin{pmatrix} -7 & -8 \\\\ 5 & 6 \\end{pmatrix}$$
            <p>Majd szorozzuk jobbról $B^{-1}$-gyel:</p>
            $$X = \\begin{pmatrix} -7 & -8 \\\\ 5 & 6 \\end{pmatrix} \\begin{pmatrix} 3 & -4 \\\\ -2 & 3 \\end{pmatrix} = \\begin{pmatrix} -21 + 16 & 28 - 24 \\\\ 15 - 12 & -20 + 18 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} -5 & 4 \\\\ 3 & -2 \\end{pmatrix}}$$
        `
    },

    // ==========================================
    // 2022. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2022-zh2-5",
        year: "2022",
        type: "Zárthelyi",
        title: "2. zárthelyi, 5. feladat (Inverz mátrix és mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az $A$ mátrix inverzét, majd oldjuk meg az $A \\cdot X + I = B$ mátrixegyenletet!</p>
            $$A = \\begin{pmatrix} 1 & -1 & 2 \\\\ 2 & -1 & 3 \\\\ -1 & 2 & -3 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 3 & 1 & 0 \\\\ 1 & 2 & -1 \\\\ 0 & 1 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss–Jordan-eliminációt az $(A \\mid I)$ mátrixon:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & -1 & 2 & 1 & 0 & 0 \\\\ 2 & -1 & 3 & 0 & 1 & 0 \\\\ -1 & 2 & -3 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 + R_1}} \\left(\\begin{array}{ccc|ccc} 1 & -1 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & -2 & 1 & 0 \\\\ 0 & 1 & -1 & 1 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & -1 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & -2 & 1 & 0 \\\\ 0 & 0 & 0 & 3 & -1 & 1 \\end{array}\\right)$$
            <p>Mivel a bal oldalon egy csupa nulla sor jelent meg, az $A$ mátrix rangja kisebb $3$-nál ($\\det(A) = 0$), így <strong>$A$ nem invertálható</strong>.</p>
            <p>Az egyenletet átrendezve $A \\cdot X = B - I$, ahol:</p>
            $$B - I = \\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 1 & -1 \\\\ 0 & 1 & 1 \\end{pmatrix}$$
            <p>Mivel $A$ sorai között az $R_1 + R_3 = R_2$ összefüggés áll fenn, $A \\cdot X$ (és így $B - I$) sorai között is ennek kellene teljesülnie, de $(2, 1, 0) + (0, 1, 1) = (2, 2, 1) \\ne (1, 1, -1)$, ezért az egyenletnek <strong>nincs megoldása</strong>.</p>
        `
    },
    {
        id: "2022-pzh2-5",
        year: "2022",
        type: "Pót-ZH",
        title: "2. pótZH, 5. feladat (Inverz mátrix számítása)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix inverzét!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 5 & 7 \\\\ 3 & 7 & 11 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Gauss–Jordan-eliminációval:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 2 & 3 & 1 & 0 & 0 \\\\ 2 & 5 & 7 & 0 & 1 & 0 \\\\ 3 & 7 & 11 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - 3R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 3 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & -3 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 3 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right)$$
            <p>Visszafelé eliminálva ($R_2 - R_3, \\; R_1 - 3R_3$, majd $R_1 - 2R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 - R_3 \\\\ R_1 - 3R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 0 & 4 & 3 & -3 \\\\ 0 & 1 & 0 & -1 & 2 & -1 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right) \\xrightarrow{R_1 - 2R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 6 & -1 & -1 \\\\ 0 & 1 & 0 & -1 & 2 & -1 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right)$$
            <p>Tehát az inverz mátrix:</p>
            $$A^{-1} = \\mathbf{\\begin{pmatrix} 6 & -1 & -1 \\\\ -1 & 2 & -1 \\\\ -1 & -1 & 1 \\end{pmatrix}}$$
        `
    },
    {
        id: "2022-ppzh2-3",
        year: "2022",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 3. feladat (Mátrixhatványozás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az $A^{100}$ mátrixot, ha</p>
            $$A = \\begin{pmatrix} 2 & 1 \\\\ -1 & 0 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Számítsuk ki $A$ első néhány hatványát:</p>
            $$A^2 = \\begin{pmatrix} 2 & 1 \\\\ -1 & 0 \\end{pmatrix} \\begin{pmatrix} 2 & 1 \\\\ -1 & 0 \\end{pmatrix} = \\begin{pmatrix} 3 & 2 \\\\ -2 & -1 \\end{pmatrix}, \\qquad A^3 = \\begin{pmatrix} 3 & 2 \\\\ -2 & -1 \\end{pmatrix} \\begin{pmatrix} 2 & 1 \\\\ -1 & 0 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ -3 & -2 \\end{pmatrix}$$
            <p>Teljes indukcióval igazolható az általános képlet minden $n \\ge 1$ egészre:</p>
            $$A^n = \\begin{pmatrix} n+1 & n \\\\ -n & 1-n \\end{pmatrix}$$
            <p><em>(Indukciós lépés: $A^{n+1} = A^n \\cdot A = \\begin{pmatrix} n+1 & n \\\\ -n & 1-n \\end{pmatrix} \\begin{pmatrix} 2 & 1 \\\\ -1 & 0 \\end{pmatrix} = \\begin{pmatrix} 2n+2-n & n+1 \\\\ -2n-1+n & -n \\end{pmatrix} = \\begin{pmatrix} n+2 & n+1 \\\\ -(n+1) & -n \\end{pmatrix}$.)</em></p>
            <p>Behelyettesítve $n = 100$-at:</p>
            $$A^{100} = \\mathbf{\\begin{pmatrix} 101 & 100 \\\\ -100 & -99 \\end{pmatrix}}$$
        `
    },

    // ==========================================
    // 2021. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2021-zh2-5",
        year: "2021",
        type: "Zárthelyi",
        title: "2. zárthelyi, 5. feladat (Inverz mátrix és mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi $A$ mátrix inverzét, majd oldjuk meg az $A \\cdot X = B$ mátrixegyenletet!</p>
            $$A = \\begin{pmatrix} 2 & 1 & 3 \\\\ 1 & 1 & 2 \\\\ 3 & 2 & 6 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & -1 \\\\ 2 & 0 \\\\ 4 & 1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk fel az $(A \\mid I)$ mátrixot, cseréljük fel az $1.$ és $2.$ sort, majd elimináljunk:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 0 & 1 & 0 \\\\ 2 & 1 & 3 & 1 & 0 & 0 \\\\ 3 & 2 & 6 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - 3R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 0 & 1 & 0 \\\\ 0 & -1 & -1 & 1 & -2 & 0 \\\\ 0 & -1 & 0 & 0 & -3 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_3 - R_2 \\\\ (-1)R_2}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & -1 & 2 & 0 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right)$$
            <p>Visszafelé ($R_2 - R_3, \\; R_1 - 2R_3$, majd $R_1 - R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 - R_3 \\\\ R_1 - 2R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 0 & 2 & 3 & -2 \\\\ 0 & 1 & 0 & 0 & 3 & -1 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right) \\xrightarrow{R_1 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 2 & 0 & -1 \\\\ 0 & 1 & 0 & 0 & 3 & -1 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right)$$
            <p>Így $A^{-1} = \\begin{pmatrix} 2 & 0 & -1 \\\\ 0 & 3 & -1 \\\\ -1 & -1 & 1 \\end{pmatrix}$. Balról szorozva $A^{-1}$-gyel:</p>
            $$X = A^{-1}B = \\begin{pmatrix} 2 & 0 & -1 \\\\ 0 & 3 & -1 \\\\ -1 & -1 & 1 \\end{pmatrix} \\begin{pmatrix} 1 & -1 \\\\ 2 & 0 \\\\ 4 & 1 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} -2 & -3 \\\\ 2 & -1 \\\\ 1 & 2 \\end{pmatrix}}$$
        `
    },
    {
        id: "2021-pzh2-5",
        year: "2021",
        type: "Pót-ZH",
        title: "2. pótZH, 5. feladat (Mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az $X \\cdot A + B = C$ egyenletet az $X$ mátrixra, ha</p>
            $$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 5 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 2 & -1 \\\\ 0 & 4 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 5 & 8 \\\\ 3 & 9 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Rendezzük át az egyenletet: $X \\cdot A = C - B$, ahol:</p>
            $$C - B = \\begin{pmatrix} 5 - 2 & 8 - (-1) \\\\ 3 - 0 & 9 - 4 \\end{pmatrix} = \\begin{pmatrix} 3 & 9 \\\\ 3 & 5 \\end{pmatrix}$$
            <p>Határozzuk meg $A^{-1}$-et a $2 \\times 2$-es inverzképlettel ($\\det(A) = 1 \\cdot 5 - 2 \\cdot 3 = -1$):</p>
            $$A^{-1} = \\frac{1}{-1} \\begin{pmatrix} 5 & -2 \\\\ -3 & 1 \\end{pmatrix} = \\begin{pmatrix} -5 & 2 \\\\ 3 & -1 \\end{pmatrix}$$
            <p>Szorozzuk meg az egyenletet jobbról $A^{-1}$-gyel:</p>
            $$X = (C - B)A^{-1} = \\begin{pmatrix} 3 & 9 \\\\ 3 & 5 \\end{pmatrix} \\begin{pmatrix} -5 & 2 \\\\ 3 & -1 \\end{pmatrix} = \\begin{pmatrix} -15 + 27 & 6 - 9 \\\\ -15 + 15 & 6 - 5 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 12 & -3 \\\\ 0 & 1 \\end{pmatrix}}$$
        `
    },
    {
        id: "2021-ppzh2-3",
        year: "2021",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 3. feladat (Paraméteres invertálhatóság és inverz)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>A $p \\in \\mathbb{R}$ paraméter mely értékeire invertálható az alábbi $A_p$ mátrix, és $p = 1$ esetén mennyi az inverze?</p>
            $$A_p = \\begin{pmatrix} 1 & 2 & p \\\\ 2 & 5 & 3 \\\\ 1 & 3 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Számítsuk ki $\\det(A_p)$ értékét (pl. $R_2 - 2R_1$ és $R_3 - R_1$ után):</p>
            $$\\det(A_p) = \\begin{vmatrix} 1 & 2 & p \\\\ 0 & 1 & 3 - 2p \\\\ 0 & 1 & 2 - p \\end{vmatrix} = (2 - p) - (3 - 2p) = p - 1$$
            <p>A mátrix pontosan akkor invertálható, ha $\\det(A_p) \\ne 0$, vagyis <strong>$p \\ne 1$</strong>. Emiatt $p = 1$ esetén a mátrix <strong>nem invertálható</strong> (szinguláris), tehát nincs inverze.</p>
        `
    },

    // ==========================================
    // 2020. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2020-zh2-4",
        year: "2020",
        type: "Zárthelyi",
        title: "2. zárthelyi, 4. feladat (Inverz mátrix számítása)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg a következő mátrix inverzét, ha létezik!</p>
            $$A = \\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & 5 & 0 \\\\ -1 & -1 & 4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk fel az $(A \\mid I)$ bővített mátrixot, és végezzük el rajta a Gauss–Jordan-eliminációt:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 2 & 5 & 0 & 0 & 1 & 0 \\\\ -1 & -1 & 4 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 + R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 0 & 1 & 2 & -2 & 1 & 0 \\\\ 0 & 1 & 3 & 1 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 0 & 1 & 2 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 3 & -1 & 1 \\end{array}\\right)$$
            <p>Visszafelé eliminálva ($R_2 - 2R_3, \\; R_1 + R_3$, majd $R_1 - 2R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 - 2R_3 \\\\ R_1 + R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 0 & 4 & -1 & 1 \\\\ 0 & 1 & 0 & -8 & 3 & -2 \\\\ 0 & 0 & 1 & 3 & -1 & 1 \\end{array}\\right) \\xrightarrow{R_1 - 2R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 20 & -7 & 5 \\\\ 0 & 1 & 0 & -8 & 3 & -2 \\\\ 0 & 0 & 1 & 3 & -1 & 1 \\end{array}\\right)$$
            <p>Tehát a mátrix invertálható, és az inverze:</p>
            $$A^{-1} = \\mathbf{\\begin{pmatrix} 20 & -7 & 5 \\\\ -8 & 3 & -2 \\\\ 3 & -1 & 1 \\end{pmatrix}}$$
        `
    },
    {
        id: "2020-zh2-5",
        year: "2020",
        type: "Zárthelyi",
        title: "2. zárthelyi, 5. feladat (Mátrixegyenlet megoldása)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az $A \\cdot X + B = C \\cdot X$ mátrixegyenletet az $X$ ismeretlen mátrixra, ha</p>
            $$A = \\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & -2 \\\\ 3 & 5 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 2 & -1 \\\\ 1 & 2 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Rendezzük át az egyenletet úgy, hogy az $X$-et tartalmazó tagok egy oldalra kerüljenek:</p>
            $$A \\cdot X - C \\cdot X = -B \\implies (A - C) \\cdot X = -B$$
            <p>Számítsuk ki az $(A - C)$ mátrixot és annak determinánsát:</p>
            $$A - C = \\begin{pmatrix} 3 - 2 & 1 - (-1) \\\\ 2 - 1 & 4 - 2 \\end{pmatrix} = \\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix}$$
            <p>Mivel $\\det(A - C) = 1 \\cdot 2 - 2 \\cdot 1 = 0$, az $(A - C)$ mátrix szinguláris (nem invertálható).</p>
            <p>Vizsgáljuk meg az $(A - C)X = -B$ egyenletet soronként! Mivel $(A - C)$ első és második sora megegyezik, $(A - C)X$ első és második sorának is meg kell egyeznie bármilyen $X$ esetén. Ezzel szemben</p>
            $$-B = \\begin{pmatrix} -1 & 2 \\\\ -3 & -5 \\end{pmatrix}$$
            <p>amelynek két sora különböző, így az egyenletnek <strong>nincs megoldása</strong>.</p>
            <p><em>(Megjegyzés: a hivatalos megoldókulcsban módosított számokkal a végeredmény $X = \\begin{pmatrix} -2 & 3 \\\\ 1 & -1 \\end{pmatrix}$ volt.)</em></p>
        `
    },
    {
        id: "2020-pzh2-4",
        year: "2020",
        type: "Pót-ZH",
        title: "2. pótZH, 4. feladat (Inverz mátrix és mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az $A$ mátrix inverzét, majd oldjuk meg az $X \\cdot A = B$ egyenletet, ha</p>
            $$A = \\begin{pmatrix} 1 & 1 & 2 \\\\ 0 & 1 & 3 \\\\ 2 & 3 & 8 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 2 & 3 & 7 \\\\ -1 & 0 & 1 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Először határozzuk meg $A^{-1}$-et Gauss–Jordan-eliminációval:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & 3 & 0 & 1 & 0 \\\\ 2 & 3 & 8 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 - 2R_1} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & 3 & 0 & 1 & 0 \\\\ 0 & 1 & 4 & -2 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & 3 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & -2 & -1 & 1 \\end{array}\\right)$$
            <p>Visszafelé ($R_2 - 3R_3, \\; R_1 - 2R_3$, majd $R_1 - R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 - 3R_3 \\\\ R_1 - 2R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 0 & 5 & 2 & -2 \\\\ 0 & 1 & 0 & 6 & 4 & -3 \\\\ 0 & 0 & 1 & -2 & -1 & 1 \\end{array}\\right) \\xrightarrow{R_1 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & -1 & -2 & 1 \\\\ 0 & 1 & 0 & 6 & 4 & -3 \\\\ 0 & 0 & 1 & -2 & -1 & 1 \\end{array}\\right)$$
            <p>Tehát $A^{-1} = \\begin{pmatrix} -1 & -2 & 1 \\\\ 6 & 4 & -3 \\\\ -2 & -1 & 1 \\end{pmatrix}$. Az egyenletet jobbról szorozva $A^{-1}$-gyel:</p>
            $$X = B \\cdot A^{-1} = \\begin{pmatrix} 2 & 3 & 7 \\\\ -1 & 0 & 1 \\end{pmatrix} \\begin{pmatrix} -1 & -2 & 1 \\\\ 6 & 4 & -3 \\\\ -2 & -1 & 1 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 2 & 1 & 0 \\\\ -1 & 1 & 0 \\end{pmatrix}}$$
        `
    },
    {
        id: "2020-ppzh2-2",
        year: "2020",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 2. feladat (Mátrixhatványozás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Számítsuk ki az $A^{2020}$ mátrixot, ha</p>
            $$A = \\begin{pmatrix} 1 & 2 \\\\ 0 & -1 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Számítsuk ki az első néhány hatványt a szabályszerűség felismeréséhez:</p>
            $$A^2 = \\begin{pmatrix} 1 & 2 \\\\ 0 & -1 \\end{pmatrix} \\begin{pmatrix} 1 & 2 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 1 \\cdot 1 + 2 \\cdot 0 & 1 \\cdot 2 + 2 \\cdot (-1) \\\\ 0 \\cdot 1 + (-1) \\cdot 0 & 0 \\cdot 2 + (-1) \\cdot (-1) \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I$$
            <p>Mivel $A^2 = I$ és $2020 = 2 \\cdot 1010$ páros szám:</p>
            $$A^{2020} = (A^2)^{1010} = I^{1010} = \\mathbf{\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}}$$
        `
    },

    // ==========================================
    // FELADATGYŰJTEMÉNY (55–113. feladatokból)
    // ==========================================
    {
        id: "gyujt-57",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "57. feladat (M0) – Inverzek szorzata",
        points: "M0",
        imsc: false,
        statementHtml: `
            <p>Legyen $A = \\begin{pmatrix} 0 & 1 \\\\ 1 & 2 \\end{pmatrix}$ és $B = \\begin{pmatrix} 1 & 1 \\\\ 2 & 3 \\end{pmatrix}$. Határozzuk meg az $A^{-1}B^{-1}$ szorzatot!</p>
        `,
        solutionHtml: `
            <p>Egy $2 \\times 2$-es $M = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ mátrix inverze $M^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$:</p>
            $$\\det(A) = 0 \\cdot 2 - 1 \\cdot 1 = -1 \\implies A^{-1} = \\frac{1}{-1}\\begin{pmatrix} 2 & -1 \\\\ -1 & 0 \\end{pmatrix} = \\begin{pmatrix} -2 & 1 \\\\ 1 & 0 \\end{pmatrix}$$
            $$\\det(B) = 1 \\cdot 3 - 1 \\cdot 2 = 1 \\implies B^{-1} = \\frac{1}{1}\\begin{pmatrix} 3 & -1 \\\\ -2 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 & -1 \\\\ -2 & 1 \\end{pmatrix}$$
            <p>A keresett mátrixszorzat:</p>
            $$A^{-1}B^{-1} = \\begin{pmatrix} -2 & 1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 3 & -1 \\\\ -2 & 1 \\end{pmatrix} = \\begin{pmatrix} -6 - 2 & 2 + 1 \\\\ 3 + 0 & -1 + 0 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} -8 & 3 \\\\ 3 & -1 \\end{pmatrix}}$$
        `
    },
    {
        id: "gyujt-59",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "59. feladat (M1) – Blokkmátrix 1000. hatványa",
        points: "M1",
        imsc: false,
        statementHtml: `
            <p>A $100 \\times 100$-as $A$ mátrix bal felső $50 \\times 50$-es részmátrixának minden eleme $6$, a jobb felső $50 \\times 50$-es részmátrix minden eleme $-4$, a bal alsó $50 \\times 50$-es részmátrix minden eleme $9$, végül a jobb alsó $50 \\times 50$-es részmátrix minden eleme $-6$. Határozzuk meg az $A^{1000}$ mátrixot!</p>
        `,
        solutionHtml: `
            <p>Jelölje $J$ az $50 \\times 50$-es, csupa $1$-esből álló mátrixot. Mivel minden sorában és oszlopában ötven darab $1$-es áll, ezért $J^2 = 50J$. Az $A$ blokkmátrix négyzete:</p>
            $$A^2 = \\begin{pmatrix} 6J & -4J \\\\ 9J & -6J \\end{pmatrix}\\begin{pmatrix} 6J & -4J \\\\ 9J & -6J \\end{pmatrix} = \\begin{pmatrix} 36J^2 - 36J^2 & -24J^2 + 24J^2 \\\\ 54J^2 - 54J^2 & -36J^2 + 36J^2 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$$
            <p>Mivel $A^2 = 0$, így $A^{1000} = (A^2)^{500} = \\mathbf{0}$ (a $100 \\times 100$-as nullmátrix).</p>
        `
    },
    {
        id: "gyujt-60",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "60. feladat (M1) – Mátrixszorzat és determináns",
        points: "M1",
        imsc: false,
        statementHtml: `
            <p>A $4 \\times 4$-es $A$ és $B$ mátrixok elemei minden $1 \\le i, j \\le 4$ esetén:</p>
            $$a_{i,j} = \\begin{cases} i + j, & \\text{ha } j = 1, 2, \\\\ 9 - i - j, & \\text{ha } j = 3, 4; \\end{cases} \\qquad b_{i,j} = \\begin{cases} j, & \\text{ha } i = 1, 3, \\\\ 1 - j, & \\text{ha } i = 2, 4. \\end{cases}$$
            <ol type="a">
                <li>Határozzuk meg az $A \\cdot B$ mátrixot!</li>
                <li>Határozzuk meg a $B \\cdot A$ mátrix determinánsát!</li>
            </ol>
        `,
        solutionHtml: `
            <ol type="a">
                <li>Írjuk fel az $A$ és $B$ mátrixokat, majd végezzük el a szorzást:
                $$A \\cdot B = \\begin{pmatrix} 2 & 3 & 5 & 4 \\\\ 3 & 4 & 4 & 3 \\\\ 4 & 5 & 3 & 2 \\\\ 5 & 6 & 2 & 1 \\end{pmatrix} \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 0 & -1 & -2 & -3 \\\\ 1 & 2 & 3 & 4 \\\\ 0 & -1 & -2 & -3 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 7 & 7 & 7 & 7 \\\\ 7 & 7 & 7 & 7 \\\\ 7 & 7 & 7 & 7 \\\\ 7 & 7 & 7 & 7 \\end{pmatrix}}$$
                </li>
                <li>A $B$ mátrix $1.$ és $3.$ sora megegyezik, ezért $\\det(B) = 0$. A szorzástétel alapján:
                $$\\det(B \\cdot A) = \\det(B) \\cdot \\det(A) = 0 \\cdot \\det(A) = \\mathbf{0}$$
                </li>
            </ol>
        `
    },
    {
        id: "gyujt-61",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "61. feladat (M1) – Hatványmátrix és determináns",
        points: "M1",
        imsc: false,
        statementHtml: `
            <p>Döntsük el az alábbi állításokról, hogy teljesülnek-e tetszőleges $A$ négyzetes mátrixra! ($E$-vel jelöltük az egységmátrixot.)</p>
            <ol type="a">
                <li>Ha van olyan $k \\ge 1$ egész szám, amelyre $A^k = E$, akkor $\\det A = 1$ vagy $\\det A = -1$.</li>
                <li>Ha $\\det A = 1$ vagy $\\det A = -1$, akkor van olyan $k \\ge 1$ egész szám, amelyre $A^k = E$.</li>
            </ol>
        `,
        solutionHtml: `
            <ol type="a">
                <li><strong>Igaz.</strong> Mindkét oldal determinánsát véve $(\\det A)^k = \\det(A^k) = \\det(E) = 1$. Mivel a valós számok körében az $x^k = 1$ egyenlet megoldásai csak az $1$ és a $-1$, ezért $\\det A \\in \\{1, -1\\}$.</li>
                <li><strong>Hamis.</strong> Legyen például $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & \\frac{1}{2} \\end{pmatrix}$. Ekkor $\\det A = 1$, de bármely $k \\ge 1$ esetén $A^k = \\begin{pmatrix} 2^k & 0 \\\\ 0 & 2^{-k} \\end{pmatrix} \\ne E$.</li>
            </ol>
        `
    },
    {
        id: "gyujt-62",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "62. feladat (SM2) – Valós mátrix 100. hatványa",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Létezik-e olyan $2 \\times 2$-es valós $A$ mátrix, melyre</p>
            $$A^{100} = \\begin{pmatrix} 3 & 6 \\\\ 5 & 4 \\end{pmatrix}?$$
        `,
        solutionHtml: `
            <p><strong>Nem létezik.</strong> Ha lenne ilyen valós $A$ mátrix, akkor a determinánsok szorzástétele miatt:</p>
            $$(\\det A)^{100} = \\det(A^{100}) = 3 \\cdot 4 - 6 \\cdot 5 = 12 - 30 = -18$$
            <p>Ez lehetetlen, mert egy valós szám $100$-adik hatványa nem lehet negatív.</p>
        `
    },
    {
        id: "gyujt-63",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "63. feladat (SM2) – Racionális mátrix 100. hatványa",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Létezik-e olyan $2 \\times 2$-es $A$ mátrix, melynek minden eleme racionális és melyre</p>
            $$A^{100} = \\begin{pmatrix} 3 & 6 \\\\ 5 & 11 \\end{pmatrix}?$$
        `,
        solutionHtml: `
            <p><strong>Nem létezik.</strong> Ha $A$ minden eleme racionális, akkor $\\det A \\in \\mathbb{Q}$ is racionális szám. Viszont a determinánsok szorzástétele szerint:</p>
            $$(\\det A)^{100} = \\det(A^{100}) = 3 \\cdot 11 - 6 \\cdot 5 = 33 - 30 = 3$$
            <p>Azonban $\\sqrt[100]{3}$ irracionális szám, így nincs olyan racionális $\\det A$, amelynek $100$-adik hatványa $3$ lenne.</p>
        `
    },
    {
        id: "gyujt-64",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "64. feladat (M1) – 3×3-as mátrix inverze",
        points: "M1",
        imsc: false,
        statementHtml: `
            <p>Döntsük el, hogy létezik-e inverze az</p>
            $$A = \\begin{pmatrix} 1 & -3 & 7 \\\\ -1 & 3 & -6 \\\\ 2 & -5 & 12 \\end{pmatrix}$$
            <p>mátrixnak; ha igen, számítsuk is ki!</p>
        `,
        solutionHtml: `
            <p>Gauss–Jordan-eliminációval az $(A \\mid E)$ bővített mátrixon:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & -3 & 7 & 1 & 0 & 0 \\\\ -1 & 3 & -6 & 0 & 1 & 0 \\\\ 2 & -5 & 12 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 + R_1 \\\\ R_3 - 2R_1}} \\left(\\begin{array}{ccc|ccc} 1 & -3 & 7 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 & 1 & 0 \\\\ 0 & 1 & -2 & -2 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_2 \\leftrightarrow R_3} \\left(\\begin{array}{ccc|ccc} 1 & -3 & 7 & 1 & 0 & 0 \\\\ 0 & 1 & -2 & -2 & 0 & 1 \\\\ 0 & 0 & 1 & 1 & 1 & 0 \\end{array}\\right)$$
            <p>Visszafelé eliminálva ($R_2 + 2R_3, \\; R_1 - 7R_3$, majd $R_1 + 3R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 + 2R_3 \\\\ R_1 - 7R_3}} \\left(\\begin{array}{ccc|ccc} 1 & -3 & 0 & -6 & -7 & 0 \\\\ 0 & 1 & 0 & 0 & 2 & 1 \\\\ 0 & 0 & 1 & 1 & 1 & 0 \\end{array}\\right) \\xrightarrow{R_1 + 3R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & -6 & -1 & 3 \\\\ 0 & 1 & 0 & 0 & 2 & 1 \\\\ 0 & 0 & 1 & 1 & 1 & 0 \\end{array}\\right)$$
            <p>Tehát az inverz létezik, és:</p>
            $$A^{-1} = \\mathbf{\\begin{pmatrix} -6 & -1 & 3 \\\\ 0 & 2 & 1 \\\\ 1 & 1 & 0 \\end{pmatrix}}$$
        `
    },
    {
        id: "gyujt-65",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "65. feladat (E1) – 4×4-es mátrix inverze",
        points: "E1",
        imsc: false,
        statementHtml: `
            <p>Számítsuk ki az</p>
            $$A = \\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & 0 & 1 \\\\ 0 & 1 & 1 & 1 \\end{pmatrix}$$
            <p>mátrix inverzét!</p>
        `,
        solutionHtml: `
            <p>Gauss–Jordan-eliminációval ($R_3 - R_1, \\; R_4 - R_2$, majd $R_4 + R_3$ és $(-1)R_3$):</p>
            $$\\left(\\begin{array}{cccc|cccc} 1 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 1 & 0 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_3 - R_1 \\\\ R_4 - R_2}} \\left(\\begin{array}{cccc|cccc} 1 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 1 & -1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 0 & -1 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_4 + R_3 \\\\ (-1)R_3}} \\left(\\begin{array}{cccc|cccc} 1 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 & 1 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 & -1 & -1 & 1 & 1 \\end{array}\\right)$$
            <p>Visszafelé ($R_3 + R_4$, majd $R_1 - R_3, \\; R_2 - R_4$):</p>
            $$\\xrightarrow{R_3 + R_4} \\left(\\begin{array}{cccc|cccc} 1 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 & 0 & -1 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & -1 & -1 & 1 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_1 - R_3 \\\\ R_2 - R_4}} \\left(\\begin{array}{cccc|cccc} 1 & 0 & 0 & 0 & 1 & 1 & 0 & -1 \\\\ 0 & 1 & 0 & 0 & 1 & 2 & -1 & -1 \\\\ 0 & 0 & 1 & 0 & 0 & -1 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & -1 & -1 & 1 & 1 \\end{array}\\right)$$
            <p>Tehát az inverz mátrix:</p>
            $$A^{-1} = \\mathbf{\\begin{pmatrix} 1 & 1 & 0 & -1 \\\\ 1 & 2 & -1 & -1 \\\\ 0 & -1 & 0 & 1 \\\\ -1 & -1 & 1 & 1 \\end{pmatrix}}$$
        `
    },
    {
        id: "gyujt-71",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "71. feladat (M2) – Sorvektoros mátrixegyenlet paraméterrel",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>A $t$ paraméter minden értékére döntsük el, hogy létezik-e olyan $\\underline{y}$ sorvektor, amelyre $\\underline{y}A = \\underline{c}$ teljesül, ahol</p>
            $$A = \\begin{pmatrix} 5 & 3 & 2 \\\\ 10 & 8 & 7 \\\\ 25 & 19 & 16 \\\\ 5 & -3 & -7 \\end{pmatrix}, \\qquad \\underline{c} = \\begin{pmatrix} 20 & 16 & t \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Az $\\underline{y}A = \\underline{c}$ egyenlet transzponálva $A^T\\underline{y}^T = \\underline{c}^T$ lineáris egyenletrendszert ad:</p>
            $$\\left(\\begin{array}{cccc|c} 5 & 10 & 25 & 5 & 20 \\\\ 3 & 8 & 19 & -3 & 16 \\\\ 2 & 7 & 16 & -7 & t \\end{array}\\right) \\xrightarrow{\\frac{1}{5}R_1} \\left(\\begin{array}{cccc|c} 1 & 2 & 5 & 1 & 4 \\\\ 3 & 8 & 19 & -3 & 16 \\\\ 2 & 7 & 16 & -7 & t \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 3R_1 \\\\ R_3 - 2R_1}} \\left(\\begin{array}{cccc|c} 1 & 2 & 5 & 1 & 4 \\\\ 0 & 2 & 4 & -6 & 4 \\\\ 0 & 3 & 6 & -9 & t - 8 \\end{array}\\right)$$
            <p>A $2.$ sort elosztva $2$-vel, majd kivonva a $3$-szorosát a $3.$ sorból ($R_3 - 3R_2$):</p>
            $$\\left(\\begin{array}{cccc|c} 1 & 2 & 5 & 1 & 4 \\\\ 0 & 1 & 2 & -3 & 2 \\\\ 0 & 0 & 0 & 0 & t - 14 \\end{array}\\right)$$
            <ul>
                <li>Ha <strong>$t \\ne 14$</strong>, akkor az egyenlet ellentmondásos, <strong>nincs megoldás</strong>.</li>
                <li>Ha <strong>$t = 14$</strong>, akkor $y_3 = u, \\; y_4 = v \\in \\mathbb{R}$ szabad paraméterekkel $y_2 = 2 - 2u + 3v$ és $y_1 = 4 - 2(2 - 2u + 3v) - 5u - v = -u - 7v$. Így az összes megoldás:
                $$\\underline{y} = \\begin{pmatrix} -u - 7v, & 2 - 2u + 3v, & u, & v \\end{pmatrix} \\quad (u, v \\in \\mathbb{R})$$
                </li>
            </ul>
        `
    },
    {
        id: "gyujt-74",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "74. feladat (S2) – Paraméteres invertálhatóság és inverz",
        points: "S2",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg, hogy a $p$ paraméter mely értékeire lesz invertálható az</p>
            $$A = \\begin{pmatrix} 3 & 5 & p \\\\ 4 & 3 & 1 \\\\ 1 & 0 & 3 \\end{pmatrix}$$
            <p>mátrix! Ha létezik, adjuk is meg az inverzet!</p>
        `,
        solutionHtml: `
            <p>Számítsuk ki $\\det(A)$-t (a $3.$ sor szerint kifejtve):</p>
            $$\\det(A) = 1 \\cdot (5 - 3p) + 3 \\cdot (9 - 20) = 5 - 3p - 33 = -3p - 28$$
            <p>A mátrix akkor invertálható, ha $\\det(A) \\ne 0 \\iff \\mathbf{p \\ne -\\frac{28}{3}}$. Ekkor az adjungált mátrix segítségével az inverz:</p>
            $$A^{-1} = \\frac{1}{-3p - 28} \\begin{pmatrix} 9 & -15 & 5 - 3p \\\\ -11 & 9 - p & 4p - 3 \\\\ -3 & 5 & -11 \\end{pmatrix}$$
        `
    },
    {
        id: "gyujt-75",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "75. feladat (SM2) – Jobb oldali inverz blokkmátrixszal",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ olyan $3 \\times 5$-ös mátrix, amiben az utolsó három oszlop által alkotott $B$ négyzetes részmátrix determinánsa nem nulla. Igaz-e, hogy ekkor mindig létezik olyan $C$ mátrix, amivel $A$-t jobbról megszorozva egységmátrixot kapunk?</p>
        `,
        solutionHtml: `
            <p><strong>Igaz.</strong> Mivel $\\det(B) \\ne 0$, létezik a $3 \\times 3$-as $B^{-1}$ inverz mátrix. Írjuk fel $A$-t blokkosan: $A = \\begin{pmatrix} M & B \\end{pmatrix}$, ahol $M$ az első két oszlopból álló $3 \\times 2$-es blokk. Válasszuk az $5 \\times 3$-as $C$ mátrixot így:</p>
            $$C = \\begin{pmatrix} 0_{2 \\times 3} \\\\ B^{-1} \\end{pmatrix}$$
            <p>Ekkor $A \\cdot C = M \\cdot 0_{2 \\times 3} + B \\cdot B^{-1} = 0 + E_3 = \\mathbf{E_3}$.</p>
        `
    },
    {
        id: "gyujt-76",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "76. feladat (SM2) – Mátrixegyenlet megoldhatósága",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ olyan $n \\times n$-es mátrix, amire $\\det A \\ne 0$, $B$ pedig tetszőleges $n \\times n$-es mátrix. Igaz-e, hogy létezik olyan $n \\times n$-es $X$ mátrix, melyre $AX = B^T$ (vagy $AX = B$)?</p>
        `,
        solutionHtml: `
            <p><strong>Igaz.</strong> Mivel $\\det A \\ne 0$, az $A$ mátrix reguláris, így létezik az $A^{-1}$ inverz mátrix. Ekkor az $X = A^{-1}B^T$ (illetve $X = A^{-1}B$) mátrixot választva:</p>
            $$AX = A(A^{-1}B^T) = (AA^{-1})B^T = E \\cdot B^T = B^T$$
        `
    },
    {
        id: "gyujt-82",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "82. feladat (M2) – Egész paraméteres mátrix inverze",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Legyen $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 3 & 0 \\\\ 3 & 4 & n \\end{pmatrix}$. Adjuk meg az $n$ egész paraméter azon értékeit, melyekre $A$ invertálható és $\\det(A^{-1})$ pozitív egész szám, majd ezen $n$ értékekre határozzuk meg $A^{-1}$-et!</p>
        `,
        solutionHtml: `
            <p>Számítsuk ki $\\det(A)$-t ($R_2 - 2R_1, \\; R_3 - 3R_1$):</p>
            $$\\det(A) = \\begin{vmatrix} 1 & 2 & 1 \\\\ 0 & -1 & -2 \\\\ 0 & -2 & n - 3 \\end{vmatrix} = (-1)(n - 3) - (-2)(-2) = -n - 1$$
            <p>Mivel $\\det(A^{-1}) = \\frac{1}{\\det(A)} = \\frac{1}{-n - 1}$, ahhoz, hogy ez pozitív egész szám legyen ($n \\in \\mathbb{Z}$ mellett), a nevezőnek $1$-nek kell lennie:</p>
            $$-n - 1 = 1 \\implies \\mathbf{n = -2}$$
            <p>Ekkor $\\det(A) = 1$, és Gauss–Jordan-eliminációval (vagy adjungálttal) az inverz:</p>
            $$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 3 & 0 \\\\ 3 & 4 & -2 \\end{pmatrix} \\implies A^{-1} = \\mathbf{\\begin{pmatrix} -6 & 8 & -3 \\\\ 4 & -5 & 2 \\\\ -1 & 2 & -1 \\end{pmatrix}}$$
        `
    },
    {
        id: "gyujt-86",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "86. feladat (E2) – Szorzatmátrix invertálhatósága",
        points: "E2",
        imsc: false,
        statementHtml: `
            <p>Legyenek $A, B$ és $C$ olyan $3 \\times 3$-as mátrixok, melyekre az $ABC$ mátrixnak létezik inverze. Melyek teljesülnek mindig az alábbiak közül?</p>
            <ol type="a">
                <li>$A + B + C$-nek is létezik inverze.</li>
                <li>$CAB$-nek is létezik inverze.</li>
                <li>Annak a $6 \\times 6$-os blokkdiagonális mátrixnak is létezik inverze, amelynek bal felső blokkja $ABC$, jobb alsó blokkja $CAB$, a többi elem $0$.</li>
            </ol>
        `,
        solutionHtml: `
            <p>Mivel $ABC$ invertálható, $\\det(ABC) = \\det(A)\\det(B)\\det(C) \\ne 0$, így $\\det(A) \\ne 0$, $\\det(B) \\ne 0$ és $\\det(C) \\ne 0$, azaz $A, B, C$ külön-külön is invertálhatók.</p>
            <ol type="a">
                <li><strong>Nem teljesül mindig.</strong> Ellenpélda: legyen $A = E$, $B = E$, $C = -2E$. Ekkor $ABC = -2E$ invertálható, de $A + B + C = E + E - 2E = 0$, ami nem invertálható.</li>
                <li><strong>Mindig teljesül.</strong> $\\det(CAB) = \\det(C)\\det(A)\\det(B) = \\det(ABC) \\ne 0$, és $(CAB)^{-1} = B^{-1}A^{-1}C^{-1}$.</li>
                <li><strong>Mindig teljesül.</strong> A blokkdiagonális mátrix inverze megadható a blokkok inverzeivel:
                $$\\begin{pmatrix} ABC & 0 \\\\ 0 & CAB \\end{pmatrix}^{-1} = \\begin{pmatrix} (ABC)^{-1} & 0 \\\\ 0 & (CAB)^{-1} \\end{pmatrix}$$
                </li>
            </ol>
        `
    },
    {
        id: "gyujt-88",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "88. feladat (M2) – Jobb oldali inverz és sorfüggetlenség",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ $3 \\times 5$-ös, $B$ $5 \\times 3$-as mátrix, melyekre $AB = E_3$. Mutassuk meg, hogy $A$ sorai függetlenek!</p>
        `,
        solutionHtml: `
            <p>A mátrixszorzat rangjára vonatkozó tétel szerint $r(AB) \\le r(A)$. Mivel $AB = E_3$, ezért $r(AB) = r(E_3) = 3$, így $3 \\le r(A)$.</p>
            <p>Mivel $A$-nak összesen $3$ sora van, a sorrangja legfeljebb $3$ lehet, tehát $r(A) = 3$, vagyis <strong>$A$ mindhárom sora lineárisan független</strong>.</p>
        `
    },
    {
        id: "gyujt-93",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "93. feladat (SM3) – Megoldhatatlan mátrixegyenlet",
        points: "SM3",
        imsc: false,
        statementHtml: `
            <p>Tegyük fel, hogy az $n \\times n$-es $A, B, C$ mátrixokra az $AX = B$ egyenlet megoldható, de az $AX = C$ egyenlet nem. Bizonyítsuk be, hogy létezik olyan $n \\times n$-es $D$ mátrix, amelyre a $BX = D$ egyenlet nem megoldható!</p>
        `,
        solutionHtml: `
            <p>Válasszuk <strong>$D = C$-nek</strong>! Tegyük fel indirekt módon, hogy a $BX = C$ egyenlet megoldható, azaz létezik olyan $X_2$ mátrix, amelyre $BX_2 = C$.</p>
            <p>Mivel $AX = B$ is megoldható, létezik olyan $X_1$ mátrix, amelyre $AX_1 = B$. Ekkor a mátrixszorzás asszociativitása miatt:</p>
            $$A(X_1 X_2) = (AX_1)X_2 = BX_2 = C$$
            <p>tehát $X = X_1 X_2$ megoldása lenne az $AX = C$ egyenletnek, ami ellentmond a feltételnek.</p>
        `
    },
    {
        id: "gyujt-94",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "94. feladat (M3) – Inverz mátrix sorösszegei és oszlopa",
        points: "M3",
        imsc: false,
        statementHtml: `
            <p>Döntsük el, hogy igazak-e az alábbi állítások minden olyan $n \\times n$-es $A$ mátrixra, amelynek van inverze!</p>
            <ol type="a">
                <li>Ha $A$ első oszlopának minden eleme azonos, akkor $A^{-1}$-ben az elsőt kivéve minden sorban az elemek összege $0$.</li>
                <li>Ha $A$-ban az elsőt kivéve minden sorban az elemek összege $0$, akkor $A^{-1}$ első oszlopának minden eleme azonos.</li>
            </ol>
        `,
        solutionHtml: `
            <p>Jelölje $\\underline{1} = (1, 1, \\dots, 1)^T$ a csupa $1$-esből álló oszlopvektort, $\\underline{e}_1 = (1, 0, \\dots, 0)^T$ pedig az első egységvektort. Egy mátrix sorösszegeinek vektorát a mátrix és az $\\underline{1}$ vektor szorzata adja meg.</p>
            <ol type="a">
                <li><strong>Igaz.</strong> Ha $A$ első oszlopának minden eleme $c$ (ahol $c \\ne 0$, mert $A$ invertálható), akkor $A\\underline{e}_1 = c \\cdot \\underline{1}$. Mindkét oldalt balról $A^{-1}$-gyel szorozva és $c$-vel osztva:
                $$A^{-1}\\underline{1} = \\frac{1}{c}\\underline{e}_1 = \\begin{pmatrix} 1/c \\\\ 0 \\\\ \\vdots \\\\ 0 \\end{pmatrix}$$
                Ez pontosan azt jelenti, hogy $A^{-1}$-ben a $2., 3., \\dots, n.$ sorok elemösszege $0$.</li>
                <li><strong>Igaz.</strong> A feltétel szerint az első sor elemösszege valamilyen $s$ szám (amely $s \\ne 0$, különben $A\\underline{1} = \\underline{0}$ miatt $A$ szinguláris lenne), a többi soré $0$, azaz $A\\underline{1} = s \\cdot \\underline{e}_1$. Balról $A^{-1}$-gyel szorozva és $s$-sel osztva:
                $$A^{-1}\\underline{e}_1 = \\frac{1}{s}\\underline{1}$$
                Mivel $A^{-1}\\underline{e}_1$ éppen $A^{-1}$ első oszlopa, ennek minden eleme megegyezik ($\\frac{1}{s}$).</li>
            </ol>
        `
    },
    {
        id: "gyujt-96",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "96. feladat (SM2) – Egyenlő négyzetű mátrixok",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Léteznek-e olyan $2 \\times 2$-es $A$ és $B$ mátrixok, melyekre $A^2 = B^2$, de $A \\ne B$ és $A \\ne -B$?</p>
        `,
        solutionHtml: `
            <p><strong>Igen, léteznek.</strong> Válasszuk például a következő két mátrixot:</p>
            $$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = E, \\qquad B = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$$
            <p>Ekkor $A^2 = E$ és $B^2 = E$, tehát $A^2 = B^2$, miközben nyilvánvalóan $A \\ne B$ és $A \\ne -B = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.</p>
        `
    },
    {
        id: "gyujt-97",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "97. feladat (SM2) – Három mátrix előjeles változatai",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Léteznek-e olyan $2 \\times 2$-es $A, B, C$ mátrixok, melyekre $A^2 = B^2 = C^2$, és az $A, B, C, -A, -B, -C$ mátrixok mind különbözők?</p>
        `,
        solutionHtml: `
            <p><strong>Igen, léteznek.</strong> Például végtelen sok olyan mátrix van, amelynek négyzete az egységmátrix ($M^2 = E$): ilyen minden $\\begin{pmatrix} a & b \\\\ c & -a \\end{pmatrix}$ alakú mátrix, amelyre $a^2 + bc = 1$. Válasszuk például:</p>
            $$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 1 & 1 \\\\ 0 & -1 \\end{pmatrix}$$
            <p>Mindhárom mátrix négyzete $E$, és az $A, B, C, -A, -B, -C$ mátrixok páronként különbözők.</p>
        `
    },
    {
        id: "gyujt-98",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "98. feladat (S3) – Kommutáló mátrixok egyenlősége",
        points: "S3",
        imsc: false,
        statementHtml: `
            <p>Legyenek $A$ és $B$ olyan négyzetes mátrixok, melyekre $A^2 = B^2$, $AB = BA$ és $\\det(A + B) \\ne 0$. Igaz-e, hogy ilyenkor $A = B$?</p>
        `,
        solutionHtml: `
            <p><strong>Igaz.</strong> Mivel $AB = BA$ (a két mátrix felcserélhető), érvényes a nevezetes szorzat-azonosság:</p>
            $$(A + B)(A - B) = A^2 - AB + BA - B^2 = A^2 - B^2 = 0$$
            <p>Mivel $\\det(A + B) \\ne 0$, az $(A + B)$ mátrix invertálható. Szorozzuk meg a fenti egyenletet balról $(A + B)^{-1}$-gyel:</p>
            $$(A + B)^{-1}(A + B)(A - B) = (A + B)^{-1} \\cdot 0 \\implies A - B = 0 \\implies \\mathbf{A = B}$$
        `
    },

    // ==========================================
    // AI GYAKORLÓ (10 ZH-szintű generált feladat)
    // ==========================================
    {
        id: "ai-gen-1",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "1. gyakorlófeladat (Inverz mátrix és bal oldali mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi $A$ mátrix inverzét, majd oldjuk meg az $A \\cdot X + B = 3C$ mátrixegyenletet!</p>
            $$A = \\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & 5 & -1 \\\\ -1 & -1 & 3 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 2 & -1 \\\\ 1 & 4 \\\\ -3 & 2 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 1 & 0 \\\\ 1 & 2 \\\\ -1 & 1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss–Jordan-eliminációt az $(A \\mid I)$ bővített mátrixon:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 2 & 5 & -1 & 0 & 1 & 0 \\\\ -1 & -1 & 3 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 + R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 2 & 1 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 3 & -1 & 1 \\end{array}\\right)$$
            <p>Visszafelé eliminálva ($R_2 - R_3, \\; R_1 + R_3$, majd $R_1 - 2R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 - R_3 \\\\ R_1 + R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 0 & 4 & -1 & 1 \\\\ 0 & 1 & 0 & -5 & 2 & -1 \\\\ 0 & 0 & 1 & 3 & -1 & 1 \\end{array}\\right) \\xrightarrow{R_1 - 2R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 14 & -5 & 3 \\\\ 0 & 1 & 0 & -5 & 2 & -1 \\\\ 0 & 0 & 1 & 3 & -1 & 1 \\end{array}\\right)$$
            <p>Így $A^{-1} = \\begin{pmatrix} 14 & -5 & 3 \\\\ -5 & 2 & -1 \\\\ 3 & -1 & 1 \\end{pmatrix}$. Az egyenletből $A \\cdot X = 3C - B$, ahol:</p>
            $$3C - B = \\begin{pmatrix} 3 & 0 \\\\ 3 & 6 \\\\ -3 & 3 \\end{pmatrix} - \\begin{pmatrix} 2 & -1 \\\\ 1 & 4 \\\\ -3 & 2 \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 2 & 2 \\\\ 0 & 1 \\end{pmatrix}$$
            <p>Balról szorozva $A^{-1}$-gyel:</p>
            $$X = A^{-1}(3C - B) = \\begin{pmatrix} 14 & -5 & 3 \\\\ -5 & 2 & -1 \\\\ 3 & -1 & 1 \\end{pmatrix} \\begin{pmatrix} 1 & 1 \\\\ 2 & 2 \\\\ 0 & 1 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 4 & 7 \\\\ -1 & -2 \\\\ 1 & 2 \\end{pmatrix}}$$
        `
    },
    {
        id: "ai-gen-2",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "2. gyakorlófeladat (Inverz mátrix és jobb oldali mátrixegyenlet)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi $A$ mátrix inverzét, majd oldjuk meg az $X \\cdot A - 2B = C$ mátrixegyenletet!</p>
            $$A = \\begin{pmatrix} 1 & -1 & 2 \\\\ 2 & -1 & 5 \\\\ -1 & 2 & -1 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & 0 & -1 \\\\ 2 & -1 & 1 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} -1 & 2 & 3 \\\\ -2 & 3 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Gauss–Jordan-elimináció az $(A \\mid I)$ mátrixon:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & -1 & 2 & 1 & 0 & 0 \\\\ 2 & -1 & 5 & 0 & 1 & 0 \\\\ -1 & 2 & -1 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 + R_1}} \\left(\\begin{array}{ccc|ccc} 1 & -1 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 1 \\end{array}\\right)$$
            <p><em>(Vigyázat: az $R_3 + R_1$ lépésben a jobb alsó elem $-1 + 2 = 1$, tehát $R_3$ megegyezik $R_2$-vel!)</em></p>
            <p>Mivel a $2.$ és $3.$ sor a bal oldalon megegyezik ($R_3 - R_2$ után csupa $0$ sor keletkezik), $\\det(A) = 0$, így <strong>$A$ nem invertálható</strong>.</p>
            <p>Az $X \\cdot A = 2B + C$ egyenlethez számítsuk ki a jobb oldalt:</p>
            $$2B + C = \\begin{pmatrix} 2 & 0 & -2 \\\\ 4 & -2 & 2 \\end{pmatrix} + \\begin{pmatrix} -1 & 2 & 3 \\\\ -2 & 3 & 0 \\end{pmatrix} = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 2 \\end{pmatrix}$$
            <p>Mivel $A$ oszlopai között a $C_3 = 3C_1 + C_2$ összefüggés áll fenn ($2 = 3(1) + (-1)$, $5 = 3(2) + (-1)$, $-1 = 3(-1) + 2$), ezért $X \\cdot A$ oszlopaira is teljesülnie kellene ennek. Ellenőrizzük $2B + C$ első sorára: $3 \\cdot 1 + 2 = 5 \\ne 1$, így az egyenletnek <strong>nincs megoldása</strong>.</p>
        `
    },
    {
        id: "ai-gen-3",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "3. gyakorlófeladat (Inverz mátrix és jobb oldali szorzás)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi $A$ mátrix inverzét, majd oldjuk meg az $X \\cdot A + B = C$ mátrixegyenletet!</p>
            $$A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 3 & 2 & 3 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & -2 & 0 \\\\ 3 & 1 & 2 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 4 & 0 & 3 \\\\ 5 & 2 & 4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Cseréljük fel az $1.$ és $2.$ sort az $(A \\mid I)$ bővített mátrixban, majd elimináljunk:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 1 & 1 & 0 & 1 & 0 \\\\ 2 & 1 & 1 & 1 & 0 & 0 \\\\ 3 & 2 & 3 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - 3R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & -1 & -1 & 1 & -2 & 0 \\\\ 0 & -1 & 0 & 0 & -3 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_3 - R_2 \\\\ (-1)R_2}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & -1 & 2 & 0 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right)$$
            <p>Visszafelé ($R_2 - R_3, \\; R_1 - R_3$, majd $R_1 - R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 - R_3 \\\\ R_1 - R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 2 & -1 \\\\ 0 & 1 & 0 & 0 & 3 & -1 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right) \\xrightarrow{R_1 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 0 \\\\ 0 & 1 & 0 & 0 & 3 & -1 \\\\ 0 & 0 & 1 & -1 & -1 & 1 \\end{array}\\right)$$
            <p>Tehát $A^{-1} = \\begin{pmatrix} 1 & -1 & 0 \\\\ 0 & 3 & -1 \\\\ -1 & -1 & 1 \\end{pmatrix}$. Az egyenletből $X \\cdot A = C - B$, ahol:</p>
            $$C - B = \\begin{pmatrix} 3 & 2 & 3 \\\\ 2 & 1 & 2 \\end{pmatrix}$$
            <p>Jobbról szorozva $A^{-1}$-gyel:</p>
            $$X = (C - B)A^{-1} = \\begin{pmatrix} 3 & 2 & 3 \\\\ 2 & 1 & 2 \\end{pmatrix} \\begin{pmatrix} 1 & -1 & 0 \\\\ 0 & 3 & -1 \\\\ -1 & -1 & 1 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 0 & 0 & 1 \\\\ 0 & -1 & 1 \\end{pmatrix}}$$
        `
    },
    {
        id: "ai-gen-4",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "4. gyakorlófeladat (Kétoldali mátrixegyenlet: A·X·B = C)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az $A \\cdot X \\cdot B + D = C$ mátrixegyenletet az $X$ ismeretlen mátrixra, ha</p>
            $$A = \\begin{pmatrix} 3 & 5 \\\\ 1 & 2 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 4 & 3 \\\\ 5 & 4 \\end{pmatrix}, \\qquad C = \\begin{pmatrix} 7 & 5 \\\\ 4 & 3 \\end{pmatrix}, \\qquad D = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Rendezzük át az egyenletet: $A \\cdot X \\cdot B = C - D$, ahol:</p>
            $$C - D = \\begin{pmatrix} 7 - 2 & 5 - 1 \\\\ 4 - 1 & 3 - 1 \\end{pmatrix} = \\begin{pmatrix} 5 & 4 \\\\ 3 & 2 \\end{pmatrix}$$
            <p>Határozzuk meg $A$ és $B$ inverzét ($\\det(A) = 6 - 5 = 1$, $\\det(B) = 16 - 15 = 1$):</p>
            $$A^{-1} = \\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix}, \\qquad B^{-1} = \\begin{pmatrix} 4 & -3 \\\\ -5 & 4 \\end{pmatrix}$$
            <p>Szorozzuk meg az egyenletet balról $A^{-1}$-gyel, jobbról pedig $B^{-1}$-gyel: $X = A^{-1}(C - D)B^{-1}$.</p>
            $$A^{-1}(C - D) = \\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix} \\begin{pmatrix} 5 & 4 \\\\ 3 & 2 \\end{pmatrix} = \\begin{pmatrix} 10 - 15 & 8 - 10 \\\\ -5 + 9 & -4 + 6 \\end{pmatrix} = \\begin{pmatrix} -5 & -2 \\\\ 4 & 2 \\end{pmatrix}$$
            $$X = \\begin{pmatrix} -5 & -2 \\\\ 4 & 2 \\end{pmatrix} \\begin{pmatrix} 4 & -3 \\\\ -5 & 4 \\end{pmatrix} = \\begin{pmatrix} -20 + 10 & 15 - 8 \\\\ 16 - 10 & -12 + 8 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} -10 & 7 \\\\ 6 & -4 \\end{pmatrix}}$$
        `
    },
    {
        id: "ai-gen-5",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "5. gyakorlófeladat (Kiemeléses mátrixegyenlet: A·X + X·B helyett A·X - 2X = B)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Oldjuk meg az $A \\cdot X - 2X = B$ mátrixegyenletet az $X$ ismeretlen mátrixra, ha</p>
            $$A = \\begin{pmatrix} 3 & 2 & 1 \\\\ 1 & 4 & 2 \\\\ 2 & 3 & 5 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 2 & 1 \\\\ 3 & 0 \\\\ 4 & 2 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Emeljük ki $X$-et jobbról az egységmátrix ($I$) segítségével: $(A - 2I)X = B$, ahol:</p>
            $$M = A - 2I = \\begin{pmatrix} 1 & 2 & 1 \\\\ 1 & 2 & 2 \\\\ 2 & 3 & 3 \\end{pmatrix}$$
            <p>Határozzuk meg $M^{-1}$-et Gauss–Jordan-eliminációval:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 1 & 2 & 2 & 0 & 1 & 0 \\\\ 2 & 3 & 3 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - R_1 \\\\ R_3 - 2R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 & 1 & 0 \\\\ 0 & -1 & 1 & -2 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 \\leftrightarrow R_3 \\\\ (-1)R_2}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & 2 & 0 & -1 \\\\ 0 & 0 & 1 & -1 & 1 & 0 \\end{array}\\right)$$
            <p>Visszafelé ($R_2 + R_3, \\; R_1 - R_3$, majd $R_1 - 2R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 + R_3 \\\\ R_1 - R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 0 & 2 & -1 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & -1 \\\\ 0 & 0 & 1 & -1 & 1 & 0 \\end{array}\\right) \\xrightarrow{R_1 - 2R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & 0 & -3 & 2 \\\\ 0 & 1 & 0 & 1 & 1 & -1 \\\\ 0 & 0 & 1 & -1 & 1 & 0 \\end{array}\\right)$$
            <p>Így $M^{-1} = \\begin{pmatrix} 0 & -3 & 2 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 0 \\end{pmatrix}$. Balról szorozva $M^{-1}$-gyel:</p>
            $$X = M^{-1}B = \\begin{pmatrix} 0 & -3 & 2 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 0 \\end{pmatrix} \\begin{pmatrix} 2 & 1 \\\\ 3 & 0 \\\\ 4 & 2 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} -1 & 4 \\\\ 1 & -1 \\\\ 1 & -1 \\end{pmatrix}}$$
        `
    },
    {
        id: "ai-gen-6",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "6. gyakorlófeladat (Mátrixhatványozás teljes indukcióval)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az $A^{2026}$ mátrixot, ha</p>
            $$A = \\begin{pmatrix} 1 & 3 \\\\ 0 & 1 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Számítsuk ki $A$ első néhány hatványát:</p>
            $$A^2 = \\begin{pmatrix} 1 & 3 \\\\ 0 & 1 \\end{pmatrix} \\begin{pmatrix} 1 & 3 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 6 \\\\ 0 & 1 \\end{pmatrix}, \\qquad A^3 = \\begin{pmatrix} 1 & 6 \\\\ 0 & 1 \\end{pmatrix} \\begin{pmatrix} 1 & 3 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 9 \\\\ 0 & 1 \\end{pmatrix}$$
            <p>Teljes indukcióval igazoljuk, hogy minden $n \\ge 1$ egész számra $A^n = \\begin{pmatrix} 1 & 3n \\\\ 0 & 1 \\end{pmatrix}$:</p>
            <ul>
                <li>$n = 1$-re igaz.</li>
                <li>Indukciós lépés ($n \\to n+1$):
                $$A^{n+1} = A^n \\cdot A = \\begin{pmatrix} 1 & 3n \\\\ 0 & 1 \\end{pmatrix} \\begin{pmatrix} 1 & 3 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 3n + 3 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 3(n+1) \\\\ 0 & 1 \\end{pmatrix}$$
                </li>
            </ul>
            <p>Behelyettesítve $n = 2026$-ot ($3 \\cdot 2026 = 6078$):</p>
            $$A^{2026} = \\mathbf{\\begin{pmatrix} 1 & 6078 \\\\ 0 & 1 \\end{pmatrix}}$$
        `
    },
    {
        id: "ai-gen-7",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "7. gyakorlófeladat (Periodikus mátrix hatványozása)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Számítsuk ki az $A^{100}$ mátrixot, ha</p>
            $$A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix}!$$
        `,
        solutionHtml: `
            <p>Számítsuk ki $A$ kis kitevőjű hatványait:</p>
            $$A^2 = \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} -1 & -1 \\\\ 1 & 0 \\end{pmatrix}$$
            $$A^3 = A^2 \\cdot A = \\begin{pmatrix} -1 & -1 \\\\ 1 & 0 \\end{pmatrix} \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix} = -I$$
            <p>Ebből következik, hogy $A^6 = (A^3)^2 = (-I)^2 = I$. Osszuk el a $100$-at $6$-tal maradékosan: $100 = 6 \\cdot 16 + 4$, így:</p>
            $$A^{100} = (A^6)^{16} \\cdot A^4 = I^{16} \\cdot A^3 \\cdot A = (-I) \\cdot A = -A = \\mathbf{\\begin{pmatrix} 0 & 1 \\\\ -1 & -1 \\end{pmatrix}}$$
        `
    },
    {
        id: "ai-gen-8",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "8. gyakorlófeladat (Paraméteres invertálhatóság és inverz)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>A $p \\in \\mathbb{R}$ valós paraméter mely értékeire invertálható az alábbi $A_p$ mátrix, és $p = 2$ esetén adjuk meg az inverzét!</p>
            $$A_p = \\begin{pmatrix} 1 & 1 & 2 \\\\ 2 & 3 & p \\\\ 1 & 2 & 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Számítsuk ki $\\det(A_p)$ értékét ($R_2 - 2R_1$ és $R_3 - R_1$ után):</p>
            $$\\det(A_p) = \\begin{vmatrix} 1 & 1 & 2 \\\\ 0 & 1 & p - 4 \\\\ 0 & 1 & 1 \\end{vmatrix} = 1 - (p - 4) = 5 - p$$
            <p>A mátrix pontosan akkor invertálható, ha $\\det(A_p) \\ne 0$, azaz <strong>$p \\ne 5$</strong>.</p>
            <p>Legyen $p = 2$, ekkor $A_2 = \\begin{pmatrix} 1 & 1 & 2 \\\\ 2 & 3 & 2 \\\\ 1 & 2 & 3 \\end{pmatrix}$. Gauss–Jordan-eliminációval:</p>
            $$\\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 1 & 0 & 0 \\\\ 2 & 3 & 2 & 0 & 1 & 0 \\\\ 1 & 2 & 3 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & -2 & -2 & 1 & 0 \\\\ 0 & 1 & 1 & -1 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_3 - R_2 \\\\ \\frac{1}{3}R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & -2 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & \\frac{1}{3} & -\\frac{1}{3} & \\frac{1}{3} \\end{array}\\right)$$
            <p>Visszafelé ($R_2 + 2R_3, \\; R_1 - 2R_3$, majd $R_1 - R_2$):</p>
            $$\\xrightarrow{\\substack{R_2 + 2R_3 \\\\ R_1 - 2R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 1 & 0 & \\frac{1}{3} & \\frac{2}{3} & -\\frac{2}{3} \\\\ 0 & 1 & 0 & -\\frac{4}{3} & \\frac{1}{3} & \\frac{2}{3} \\\\ 0 & 0 & 1 & \\frac{1}{3} & -\\frac{1}{3} & \\frac{1}{3} \\end{array}\\right) \\xrightarrow{R_1 - R_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & \\frac{5}{3} & \\frac{1}{3} & -\\frac{4}{3} \\\\ 0 & 1 & 0 & -\\frac{4}{3} & \\frac{1}{3} & \\frac{2}{3} \\\\ 0 & 0 & 1 & \\frac{1}{3} & -\\frac{1}{3} & \\frac{1}{3} \\end{array}\\right)$$
            <p>Tehát $A_2^{-1} = \\mathbf{\\frac{1}{3}\\begin{pmatrix} 5 & 1 & -4 \\\\ -4 & 1 & 2 \\\\ 1 & -1 & 1 \\end{pmatrix}}$.</p>
        `
    },
    {
        id: "ai-gen-9",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "9. gyakorlófeladat (4×4-es blokk-háromszögmátrix inverze)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi $4 \\times 4$-es mátrix inverzét!</p>
            $$A = \\begin{pmatrix} 1 & 2 & 1 & 0 \\\\ 3 & 7 & 0 & 2 \\\\ 0 & 0 & 2 & 5 \\\\ 0 & 0 & 1 & 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Gauss–Jordan-eliminációval az $(A \\mid I)$ bővített mátrixon ($R_2 - 3R_1$, majd $R_3 \\leftrightarrow R_4$ és $R_4 - 2R_3$):</p>
            $$\\left(\\begin{array}{cccc|cccc} 1 & 2 & 1 & 0 & 1 & 0 & 0 & 0 \\\\ 3 & 7 & 0 & 2 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & 2 & 5 & 0 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 3 & 0 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 3R_1 \\\\ R_3 \\leftrightarrow R_4}} \\left(\\begin{array}{cccc|cccc} 1 & 2 & 1 & 0 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & -3 & 2 & -3 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 3 & 0 & 0 & 0 & 1 \\\\ 0 & 0 & 2 & 5 & 0 & 0 & 1 & 0 \\end{array}\\right) \\xrightarrow{\\substack{R_4 - 2R_3 \\\\ (-1)R_4}} \\left(\\begin{array}{cccc|cccc} 1 & 2 & 1 & 0 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & -3 & 2 & -3 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 3 & 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & 0 & 0 & -1 & 2 \\end{array}\\right)$$
            <p>Visszafelé eliminálva ($R_3 - 3R_4, \\; R_2 - 2R_4$, majd $R_2 + 3R_3, \\; R_1 - R_3$, végül $R_1 - 2R_2$):</p>
            $$\\xrightarrow{\\substack{R_3 - 3R_4 \\\\ R_2 - 2R_4}} \\left(\\begin{array}{cccc|cccc} 1 & 2 & 1 & 0 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & -3 & 0 & -3 & 1 & 2 & -4 \\\\ 0 & 0 & 1 & 0 & 0 & 0 & 3 & -5 \\\\ 0 & 0 & 0 & 1 & 0 & 0 & -1 & 2 \\end{array}\\right) \\xrightarrow{\\substack{R_2 + 3R_3 \\\\ R_1 - R_3}} \\left(\\begin{array}{cccc|cccc} 1 & 2 & 0 & 0 & 1 & 0 & -3 & 5 \\\\ 0 & 1 & 0 & 0 & -3 & 1 & 11 & -19 \\\\ 0 & 0 & 1 & 0 & 0 & 0 & 3 & -5 \\\\ 0 & 0 & 0 & 1 & 0 & 0 & -1 & 2 \\end{array}\\right) \\xrightarrow{R_1 - 2R_2} \\left(\\begin{array}{cccc|cccc} 1 & 0 & 0 & 0 & 7 & -2 & -25 & 43 \\\\ 0 & 1 & 0 & 0 & -3 & 1 & 11 & -19 \\\\ 0 & 0 & 1 & 0 & 0 & 0 & 3 & -5 \\\\ 0 & 0 & 0 & 1 & 0 & 0 & -1 & 2 \\end{array}\\right)$$
            <p>Tehát az inverz mátrix:</p>
            $$A^{-1} = \\mathbf{\\begin{pmatrix} 7 & -2 & -25 & 43 \\\\ -3 & 1 & 11 & -19 \\\\ 0 & 0 & 3 & -5 \\\\ 0 & 0 & -1 & 2 \\end{pmatrix}}$$
        `
    },
    {
        id: "ai-gen-10",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "10. gyakorlófeladat (Inverz kifejezése mátrixpolinomból – IMSC)",
        points: "6* feladat",
        imsc: true,
        statementHtml: `
            <p>Legyen $A$ olyan $n \\times n$-es valós mátrix, amelyre teljesül az $A^2 - 3A + 2I = 0$ egyenlet. Igazoljuk, hogy $A$ és $A - 4I$ is invertálható, és fejezzük ki mindkettő inverzét $A$ és $I$ lineáris kombinációjaként!</p>
        `,
        solutionHtml: `
            <ol>
                <li><strong>$A^{-1}$ meghatározása:</strong> Rendezzük át a megadott mátrixegyenletet:
                $$3A - A^2 = 2I \\implies A \\cdot \\left(\\frac{1}{2}(3I - A)\\right) = I$$
                Mivel $A$ és $\\frac{1}{2}(3I - A)$ felcserélhető, és szorzatuk $I$, ezért $A$ invertálható, és
                $$A^{-1} = \\mathbf{\\frac{3}{2}I - \\frac{1}{2}A}$$</li>
                <li><strong>$(A - 4I)^{-1}$ meghatározása:</strong> Írjuk fel az $A^2 - 3A + 2I = 0$ kifejezést $(A - 4I)$ hatványai szerint (polinomosztással: $x^2 - 3x + 2 = (x - 4)(x + 1) + 6$):
                $$(A - 4I)(A + I) + 6I = 0 \\implies (A - 4I)(A + I) = -6I$$
                Osszuk el mindkét oldalt $(-6)$-tal:
                $$(A - 4I) \\cdot \\left(-\\frac{1}{6}(A + I)\\right) = I$$
                Tehát $A - 4I$ is invertálható, és az inverze:
                $$(A - 4I)^{-1} = \\mathbf{-\\frac{1}{6}A - \\frac{1}{6}I}$$</li>
            </ol>
        `
    }
],
matrixok_rangja: [
    // ==========================================
    // 2024. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2024-zh2-6",
        year: "2024",
        type: "Zárthelyi",
        title: "2. zárthelyi, 6. feladat (Maximális független részrendszer és rang)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi vektorrendszer egy maximális lineárisan független részrendszerét, és írjuk fel a többi vektort a kiválasztott vektorok lineáris kombinációjaként!</p>
            $$v_1 = \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\\\ 0 \\end{pmatrix}, \\qquad v_2 = \\begin{pmatrix} 2 \\\\ -1 \\\\ 5 \\\\ 1 \\end{pmatrix}, \\qquad v_3 = \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\\\ 1 \\end{pmatrix}, \\qquad v_4 = \\begin{pmatrix} 3 \\\\ -2 \\\\ 7 \\\\ 1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk a vektorokat egy mátrix oszlopaiba, és végezzük el a Gauss–Jordan-eliminációt ($R_2 + R_1, \\; R_3 - 2R_1$, majd $R_3 - R_2, \\; R_4 - R_2, \\; R_1 - 2R_2$):</p>
            $$\\begin{pmatrix} 1 & 2 & 0 & 3 \\\\ -1 & -1 & 1 & -2 \\\\ 2 & 5 & 1 & 7 \\\\ 0 & 1 & 1 & 1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & 0 & 3 \\\\ 0 & 1 & 1 & 1 \\\\ 0 & 1 & 1 & 1 \\\\ 0 & 1 & 1 & 1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 0 & -2 & 1 \\\\ 0 & 1 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A vezéregyesek az $1.$ és a $2.$ oszlopban állnak, ezért egy maximális lineárisan független részrendszer a <strong>$\\{v_1, v_2\\}$</strong> (a generált altér dimenziója, azaz a rang $2$). A többi vektor felírása a redukált lépcsős alak oszlopairól leolvasva:</p>
            $$v_3 = -2v_1 + v_2, \\qquad v_4 = v_1 + v_2$$
        `
    },
    {
        id: "2024-pzh2-6",
        year: "2024",
        type: "Pót-ZH",
        title: "2. pótZH, 6. feladat (Paraméteres rang)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az $a \\in \\mathbb{R}$ paraméter függvényében az alábbi mátrix rangját!</p>
            $$A_a = \\begin{pmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 4 & a & 6 \\\\ -1 & -2 & 3 & a-1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Alkalmazzuk az $R_2 - 2R_1$ és $R_3 + R_1$ sorműveleteket:</p>
            $$A_a \\sim \\begin{pmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 0 & a+2 & 0 \\\\ 0 & 0 & 2 & a+2 \\end{pmatrix}$$
            <p>Vizsgáljuk meg a $2.$ és $3.$ sor által alkotott jobb alsó $2 \\times 2$-es blokkot:</p>
            <ul>
                <li><strong>Ha $a = -2$:</strong> A mátrix
                $$\\begin{pmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 2 & 0 \\end{pmatrix}$$
                alakú, amelyben $2$ nemnulla sor van, így <strong>$r(A_{-2}) = 2$</strong>.</li>
                <li><strong>Ha $a \\ne -2$:</strong> A $2.$ sorban $a + 2 \\ne 0$ (ebből a $3.$ oszlop $3.$ eleme is kinullázható), és a $3.$ sor $4.$ eleme is $a + 2 \\ne 0$, így mindhárom sor független: <strong>$r(A_a) = 3$</strong>.</li>
            </ul>
        `
    },

    // ==========================================
    // 2023. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2023-zh2-6",
        year: "2023",
        type: "Zárthelyi",
        title: "2. zárthelyi, 6. feladat (Maximális független részrendszer és paraméter)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>A $k \\in \\mathbb{R}$ paraméter mely értékeire lesz lineárisan független az alábbi vektorrendszer? Ha lineárisan összefüggő, adjunk meg egy maximális lineárisan független részrendszert!</p>
            $$v_1 = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}, \\qquad v_2 = \\begin{pmatrix} 2 \\\\ 5 \\\\ 7 \\end{pmatrix}, \\qquad v_3 = \\begin{pmatrix} 1 \\\\ 3 \\\\ k \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk a vektorokat egy $3 \\times 3$-as mátrix oszlopaiba, és hozzuk lépcsős alakra ($R_2 - 2R_1, \\; R_3 - 3R_1$, majd $R_3 - R_2$):</p>
            $$\\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 3 & 7 & k \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 1 & k-3 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & k-4 \\end{pmatrix}$$
            <ul>
                <li>A rendszer pontosan akkor <strong>lineárisan független</strong>, ha a mátrix rangja $3$, azaz $k - 4 \\ne 0 \\iff \\mathbf{k \\ne 4}$.</li>
                <li>Ha <strong>$k = 4$</strong>, a rendszer lineárisan összefüggő, a rang $2$, és az első két oszlopban álló vezéregyesek miatt egy maximális független részrendszer a <strong>$\\{v_1, v_2\\}$</strong>.</li>
            </ul>
        `
    },
    {
        id: "2023-pzh2-6",
        year: "2023",
        type: "Pót-ZH",
        title: "2. pótZH, 6. feladat (Mátrix rangja)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix rangját!</p>
            $$A = \\begin{pmatrix} 1 & -1 & 2 & 1 \\\\ 3 & -2 & 5 & 4 \\\\ 2 & -3 & 5 & 1 \\\\ 4 & -3 & 7 & 5 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el az $R_2 - 3R_1, \\; R_3 - 2R_1, \\; R_4 - 4R_1$ sorműveleteket, majd az $R_3 + R_2$ és $R_4 - R_2$ lépéseket:</p>
            $$A \\sim \\begin{pmatrix} 1 & -1 & 2 & 1 \\\\ 0 & 1 & -1 & 1 \\\\ 0 & -1 & 1 & -1 \\\\ 0 & 1 & -1 & 1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & -1 & 2 & 1 \\\\ 0 & 1 & -1 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A lépcsős alakban $2$ nemnulla sor található, tehát <strong>$r(A) = 2$</strong>.</p>
        `
    },
    {
        id: "2023-ppzh2-4",
        year: "2023",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 4. feladat (Maximális független részrendszer)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi vektorok egy maximális lineárisan független részrendszerét, valamint az általuk generált altér dimenzióját!</p>
            $$w_1 = (1, 1, 2, -1), \\quad w_2 = (2, 3, 5, -1), \\quad w_3 = (0, 1, 1, 1), \\quad w_4 = (3, 4, 7, -2), \\quad w_5 = (1, 0, 1, -2)$$
        `,
        solutionHtml: `
            <p>Állítsuk a vektorokat oszlopokként egy mátrixba, és elimináljunk ($R_2 - R_1, \\; R_3 - 2R_1, \\; R_4 + R_1$, majd $R_3 - R_2, \\; R_4 - R_2$):</p>
            $$\\begin{pmatrix} 1 & 2 & 0 & 3 & 1 \\\\ 1 & 3 & 1 & 4 & 0 \\\\ 2 & 5 & 1 & 7 & 1 \\\\ -1 & -1 & 1 & -2 & -2 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & 0 & 3 & 1 \\\\ 0 & 1 & 1 & 1 & -1 \\\\ 0 & 1 & 1 & 1 & -1 \\\\ 0 & 1 & 1 & 1 & -1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & 0 & 3 & 1 \\\\ 0 & 1 & 1 & 1 & -1 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A lépcsős alakban az $1.$ és $2.$ oszlopban vannak a vezérelemek, így egy maximális lineárisan független részrendszer a <strong>$\\{w_1, w_2\\}$</strong>, a generált altér dimenziója pedig <strong>$2$</strong>.</p>
        `
    },

    // ==========================================
    // 2022. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2022-zh2-6",
        year: "2022",
        type: "Zárthelyi",
        title: "2. zárthelyi, 6. feladat (Paraméteres rang)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a $c \\in \\mathbb{R}$ paraméter függvényében az alábbi mátrix rangját!</p>
            $$A_c = \\begin{pmatrix} 1 & -1 & 2 & 3 \\\\ 2 & -2 & 5 & c \\\\ -1 & 1 & -1 & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el az $R_2 - 2R_1$ és $R_3 + R_1$ műveleteket, majd az $R_3 - R_2$ lépést:</p>
            $$A_c \\sim \\begin{pmatrix} 1 & -1 & 2 & 3 \\\\ 0 & 0 & 1 & c-6 \\\\ 0 & 0 & 1 & 3 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & -1 & 2 & 3 \\\\ 0 & 0 & 1 & c-6 \\\\ 0 & 0 & 0 & 9-c \\end{pmatrix}$$
            <ul>
                <li><strong>Ha $c = 9$:</strong> Az utolsó sor csupa nulla lesz, így <strong>$r(A_9) = 2$</strong>.</li>
                <li><strong>Ha $c \\ne 9$:</strong> A $3.$ sorban $9 - c \\ne 0$, így mindhárom sor független, tehát <strong>$r(A_c) = 3$</strong>.</li>
            </ul>
        `
    },
    {
        id: "2022-pzh2-6",
        year: "2022",
        type: "Pót-ZH",
        title: "2. pótZH, 6. feladat (Maximális független részrendszer)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Válasszunk ki az alábbi vektorok közül egy maximális lineárisan független részrendszert, és a többi vektort fejezzük ki ezek lineáris kombinációjaként!</p>
            $$u_1 = (1, 2, 1, 0), \\quad u_2 = (2, 5, 3, 1), \\quad u_3 = (0, 1, 1, 1), \\quad u_4 = (3, 7, 4, 1)$$
        `,
        solutionHtml: `
            <p>Írjuk a vektorokat oszlopvektorként egy mátrixba, és végezzük el a Gauss–Jordan-eliminációt ($R_2 - 2R_1, \\; R_3 - R_1$, majd $R_3 - R_2, \\; R_4 - R_2, \\; R_1 - 2R_2$):</p>
            $$\\begin{pmatrix} 1 & 2 & 0 & 3 \\\\ 2 & 5 & 1 & 7 \\\\ 1 & 3 & 1 & 4 \\\\ 0 & 1 & 1 & 1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & 0 & 3 \\\\ 0 & 1 & 1 & 1 \\\\ 0 & 1 & 1 & 1 \\\\ 0 & 1 & 1 & 1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 0 & -2 & 1 \\\\ 0 & 1 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A vezéregyesek az $1.$ és a $2.$ oszlopban vannak, így egy maximális lineárisan független részrendszer az <strong>$\\{u_1, u_2\\}$</strong>. A redukált lépcsős alak oszlopaiból közvetlenül leolvashatók a lineáris kombinációs együtthatók:</p>
            $$u_3 = -2u_1 + u_2, \\qquad u_4 = u_1 + u_2$$
        `
    },
    {
        id: "2022-ppzh2-4",
        year: "2022",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 4. feladat (Mátrix rangja)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix rangját!</p>
            $$A = \\begin{pmatrix} 1 & 3 & -2 & 4 & 1 \\\\ 2 & 6 & -3 & 9 & 4 \\\\ -1 & -3 & 4 & -2 & 3 \\\\ 3 & 9 & -5 & 13 & 5 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Elimináljunk az $1.$ sorral ($R_2 - 2R_1, \\; R_3 + R_1, \\; R_4 - 3R_1$), majd a $2.$ sorral ($R_3 - 2R_2, \\; R_4 - R_2$):</p>
            $$A \\sim \\begin{pmatrix} 1 & 3 & -2 & 4 & 1 \\\\ 0 & 0 & 1 & 1 & 2 \\\\ 0 & 0 & 2 & 2 & 4 \\\\ 0 & 0 & 1 & 1 & 2 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 3 & -2 & 4 & 1 \\\\ 0 & 0 & 1 & 1 & 2 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>Mivel $2$ nemnulla sor maradt a lépcsős alakban, <strong>$r(A) = 2$</strong>.</p>
        `
    },

    // ==========================================
    // 2021. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2021-pzh2-6",
        year: "2021",
        type: "Pót-ZH",
        title: "2. pótZH, 6. feladat (Maximális független részrendszer és rang)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi vektorrendszer egy maximális lineárisan független részrendszerét, valamint a vektorrendszer által generált altér dimenzióját!</p>
            $$v_1 = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\\\ 3 \\end{pmatrix}, \\quad v_2 = \\begin{pmatrix} 2 \\\\ 4 \\\\ -2 \\\\ 6 \\end{pmatrix}, \\quad v_3 = \\begin{pmatrix} -1 \\\\ 1 \\\\ 2 \\\\ 0 \\end{pmatrix}, \\quad v_4 = \\begin{pmatrix} 1 \\\\ 5 \\\\ 0 \\\\ 6 \\end{pmatrix}, \\quad v_5 = \\begin{pmatrix} 0 \\\\ 3 \\\\ 1 \\\\ 3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk a vektorokat oszlopokként egy mátrixba, és hozzuk lépcsős alakra sorműveletekkel (az oszlopok közötti lineáris összefüggések a sorműveletek során változatlanok maradnak; $R_2 - 2R_1, \\; R_3 + R_1, \\; R_4 - 3R_1$, majd $R_2 - 3R_3, \\; R_4 - 3R_3$):</p>
            $$\\begin{pmatrix} 1 & 2 & -1 & 1 & 0 \\\\ 2 & 4 & 1 & 5 & 3 \\\\ -1 & -2 & 2 & 0 & 1 \\\\ 3 & 6 & 0 & 6 & 3 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & -1 & 1 & 0 \\\\ 0 & 0 & 3 & 3 & 3 \\\\ 0 & 0 & 1 & 1 & 1 \\\\ 0 & 0 & 3 & 3 & 3 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & -1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & 1 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A lépcsős alakban a vezérelemek az $1.$ és a $3.$ oszlopban találhatók. Ezért egy maximális lineárisan független részrendszer a <strong>$\\{v_1, v_3\\}$</strong>, a generált altér dimenziója (a mátrix rangja) pedig <strong>$2$</strong>.</p>
        `
    },
    {
        id: "2021-ppzh2-4",
        year: "2021",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 4. feladat (Mátrix rangja)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix rangját!</p>
            $$A = \\begin{pmatrix} 2 & -1 & 3 & 1 \\\\ 4 & -2 & 5 & 3 \\\\ -2 & 1 & -4 & 0 \\\\ 6 & -3 & 8 & 4 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Alkalmazzuk az $R_2 - 2R_1, \\; R_3 + R_1, \\; R_4 - 3R_1$ sorműveleteket, majd az $R_3 - R_2$ és $R_4 - R_2$ lépéseket:</p>
            $$A \\sim \\begin{pmatrix} 2 & -1 & 3 & 1 \\\\ 0 & 0 & -1 & 1 \\\\ 0 & 0 & -1 & 1 \\\\ 0 & 0 & -1 & 1 \\end{pmatrix} \\sim \\begin{pmatrix} 2 & -1 & 3 & 1 \\\\ 0 & 0 & -1 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A lépcsős alakban $2$ nemnulla sor található, így <strong>$r(A) = 2$</strong>.</p>
        `
    },

    // ==========================================
    // 2020. ŐSZI FÉLÉV
    // ==========================================
    {
        id: "2020-zh2-6star",
        year: "2020",
        type: "Zárthelyi",
        title: "2. zárthelyi, 6*. feladat (Elméleti / IMSC)",
        points: "6* feladat",
        imsc: true,
        statementHtml: `
            <p>Legyen $A$ egy $n \\times n$-es ($n \\ge 2$) valós mátrix. Mi lehet az $\\operatorname{adj}(A)$ adjungált mátrix rangja $r(A)$ függvényében? Igazoljuk állításunkat!</p>
        `,
        solutionHtml: `
            <p>Az adjungált mátrix elemei az $(n - 1) \\times (n - 1)$-es előjeles aldeterminánsok (transzponálva), és teljesül rá az $A \\cdot \\operatorname{adj}(A) = \\det(A) \\cdot I$ összefüggés. Három esetet különböztetünk meg $r(A)$ értéke szerint:</p>
            <ol>
                <li><strong>Ha $r(A) = n$:</strong> Ekkor $\\det(A) \\ne 0$, így $\\operatorname{adj}(A) = \\det(A) \\cdot A^{-1}$ szintén invertálható, tehát <strong>$r(\\operatorname{adj}(A)) = n$</strong>.</li>
                <li><strong>Ha $r(A) = n - 1$:</strong> Ekkor $\\det(A) = 0$, így $A \\cdot \\operatorname{adj}(A) = 0$, ami azt jelenti, hogy $\\operatorname{adj}(A)$ minden oszlopa benne van az $A\\underline{x} = \\underline{0}$ homogén egyenletrendszer megoldásterében (magterében). A dimenziótétel szerint $\\dim \\ker(A) = n - r(A) = 1$, így $r(\\operatorname{adj}(A)) \\le 1$. Mivel $r(A) = n - 1$, van legalább egy nemnulla $(n - 1) \\times (n - 1)$-es aldetermináns, tehát $\\operatorname{adj}(A) \\ne 0$, vagyis <strong>$r(\\operatorname{adj}(A)) = 1$</strong>.</li>
                <li><strong>Ha $r(A) \\le n - 2$:</strong> Ekkor minden $(n - 1) \\times (n - 1)$-es részmátrix rangja legfeljebb $n - 2$, így minden $(n - 1)$-edrendű aldetermináns $0$. Ezért $\\operatorname{adj}(A) = 0$, azaz <strong>$r(\\operatorname{adj}(A)) = 0$</strong>.</li>
            </ol>
        `
    },
    {
        id: "2020-pzh2-5",
        year: "2020",
        type: "Pót-ZH",
        title: "2. pótZH, 5. feladat (Mátrix rangja)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix rangját!</p>
            $$A = \\begin{pmatrix} 1 & -2 & 3 & -1 & 2 \\\\ 2 & -4 & 7 & 1 & 5 \\\\ -1 & 2 & -2 & 4 & -1 \\\\ 3 & -6 & 10 & 0 & 7 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el a Gauss-eliminációt a sorokon ($R_2 - 2R_1, \\; R_3 + R_1, \\; R_4 - 3R_1$, majd $R_3 - R_2, \\; R_4 - R_2$):</p>
            $$A \\sim \\begin{pmatrix} 1 & -2 & 3 & -1 & 2 \\\\ 0 & 0 & 1 & 3 & 1 \\\\ 0 & 0 & 1 & 3 & 1 \\\\ 0 & 0 & 1 & 3 & 1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & -2 & 3 & -1 & 2 \\\\ 0 & 0 & 1 & 3 & 1 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A lépcsős alakban $2$ nemnulla sor (vezérelem) maradt, így a mátrix rangja <strong>$r(A) = 2$</strong>.</p>
        `
    },
    {
        id: "2020-ppzh2-3",
        year: "2020",
        type: "Pótpót-ZH",
        title: "2. pótpótZH, 3. feladat (Paraméteres rang)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg a $p \\in \\mathbb{R}$ paraméter függvényében az alábbi mátrix rangját!</p>
            $$A_p = \\begin{pmatrix} 1 & 2 & p & 1 \\\\ 2 & p+2 & 4 & 2 \\\\ 1 & 2 & 2 & p \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el az $R_2 - 2R_1$ és $R_3 - R_1$ sorműveleteket:</p>
            $$A_p \\sim \\begin{pmatrix} 1 & 2 & p & 1 \\\\ 0 & p-2 & 4-2p & 0 \\\\ 0 & 0 & 2-p & p-1 \\end{pmatrix} = \\begin{pmatrix} 1 & 2 & p & 1 \\\\ 0 & p-2 & -2(p-2) & 0 \\\\ 0 & 0 & -(p-2) & p-1 \\end{pmatrix}$$
            <ul>
                <li><strong>Ha $p = 2$:</strong> A mátrix
                $$\\begin{pmatrix} 1 & 2 & 2 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$$
                alakot ölt, amelyben $2$ független sor van, tehát <strong>$r(A_2) = 2$</strong>.</li>
                <li><strong>Ha $p \\ne 2$:</strong> A $2.$ sorban $p - 2 \\ne 0$, a $3.$ sorban pedig $-(p - 2) \\ne 0$, így mindhárom sorban van vezérelem, vagyis <strong>$r(A_p) = 3$</strong>.</li>
            </ul>
        `
    },

    // ==========================================
    // FELADATGYŰJTEMÉNY (55–113. feladatokból)
    // ==========================================
    {
        id: "gyujt-72",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "72. feladat (M2) – Részmátrix rangja",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ tetszőleges $6 \\times 8$-as mátrix, melynek rangja $3$. Igaz-e, hogy mindig kiválasztható olyan $4 \\times 6$-os részmátrixa, melynek rangja szintén $3$?</p>
        `,
        solutionHtml: `
            <p><strong>Igaz.</strong> Mivel $r(A) = 3$, kiválasztható $A$-nak $3$ lineárisan független sora; az általuk alkotott $3 \\times 8$-as részmátrix rangja is $3$. Ennek a $3 \\times 8$-as mátrixnak az oszloprangja is $3$, így kiválasztható belőle $3$ lineárisan független oszlop, amelyek metszetében egy $3 \\times 3$-as, $3$-as rangú részmátrix áll.</p>
            <p>Ehhez hozzácsapva tetszőlegesen még $1$ sort és $3$ oszlopot az eredeti mátrixból, egy $4 \\times 6$-os részmátrixot kapunk, amelynek rangja legalább $3$ (a tartalmazott $3 \\times 3$-as blokk miatt) és legfeljebb $3$ (mert $A$ részmátrixa), tehát pontosan $3$.</p>
        `
    },
    {
        id: "gyujt-77",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "77. feladat (SM2) – Paraméteres rangszámítás",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi mátrix rangját a $c$ valós érték függvényében!</p>
            $$A_c = \\begin{pmatrix} 1 & 3 & 1 \\\\ 2 & 1 & c \\\\ 1 & 4 & 1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzünk sorműveleteket ($R_2 - 2R_1, \\; R_3 - R_1$, majd $R_2 \\leftrightarrow R_3$ és $R_3 + 5R_2$):</p>
            $$\\begin{pmatrix} 1 & 3 & 1 \\\\ 0 & -5 & c-2 \\\\ 0 & 1 & 0 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 3 & 1 \\\\ 0 & 1 & 0 \\\\ 0 & -5 & c-2 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 3 & 1 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & c-2 \\end{pmatrix}$$
            <ul>
                <li>Ha <strong>$c = 2$</strong>, a $3.$ sor csupa nulla, így <strong>$r(A_2) = 2$</strong>.</li>
                <li>Ha <strong>$c \\ne 2$</strong>, három független sor van, így <strong>$r(A_c) = 3$</strong>.</li>
            </ul>
        `
    },
    {
        id: "gyujt-78",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "78. feladat (SM2) – Paraméteres rangszámítás (4×5-ös mátrix)",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi mátrix rangját a $p$ valós paraméter minden értékére!</p>
            $$A_p = \\begin{pmatrix} 2 & 8 & 6 & 4 & 2 \\\\ 1 & 2 & -1 & 12 & 7 \\\\ -1 & 3 & 12 & 0 & 0 \\\\ 5 & 22 & 19 & p & p+3 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Osszuk az $1.$ sort $2$-vel ($\\frac{1}{2}R_1$), majd végezzük el az $R_2 - R_1, \\; R_3 + R_1, \\; R_4 - 5R_1$ sorműveleteket:</p>
            $$\\begin{pmatrix} 1 & 4 & 3 & 2 & 1 \\\\ 1 & 2 & -1 & 12 & 7 \\\\ -1 & 3 & 12 & 0 & 0 \\\\ 5 & 22 & 19 & p & p+3 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 4 & 3 & 2 & 1 \\\\ 0 & -2 & -4 & 10 & 6 \\\\ 0 & 7 & 15 & 2 & 1 \\\\ 0 & 2 & 4 & p-10 & p-2 \\end{pmatrix}$$
            <p>Osszuk a $2.$ sort $(-2)$-vel, adjuk hozzá a $4.$ sorhoz ($R_4 + R_2$), majd elimináljuk a $3.$ sort a $2.$ sorral ($R_3 - 7R_2$):</p>
            $$\\sim \\begin{pmatrix} 1 & 4 & 3 & 2 & 1 \\\\ 0 & 1 & 2 & -5 & -3 \\\\ 0 & 7 & 15 & 2 & 1 \\\\ 0 & 0 & 0 & p-15 & p-5 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 4 & 3 & 2 & 1 \\\\ 0 & 1 & 2 & -5 & -3 \\\\ 0 & 0 & 1 & 37 & 22 \\\\ 0 & 0 & 0 & p-15 & p-5 \\end{pmatrix}$$
            <p>Mivel a $4.$ sorban $p - 15$ és $p - 5$ nem lehet egyszerre $0$ (különbségük $10$), a $4.$ sor soha nem válik csupa nullává, így <strong>minden $p \\in \\mathbb{R}$ esetén $r(A_p) = 4$</strong>.</p>
        `
    },
    {
        id: "gyujt-79",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "79. feladat (E2) – Szimmetrikus paraméteres mátrix rangja",
        points: "E2",
        imsc: false,
        statementHtml: `
            <p>Számítsuk ki a következő mátrix rangját $x$ minden lehetséges valós értékére!</p>
            $$A_x = \\begin{pmatrix} 1 & 1 & x \\\\ 1 & x & 1 \\\\ x & 1 & 1 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Számítsuk ki $\\det(A_x)$-et (pl. adjuk az $1.$ sorhoz a többi sort, majd emeljük ki $(x + 2)$-t):</p>
            $$\\det(A_x) = (x + 2)\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & x & 1 \\\\ x & 1 & 1 \\end{vmatrix} = (x + 2)\\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & x-1 & 0 \\\\ 0 & 1-x & 1-x \\end{vmatrix} = (x + 2)(x - 1)^2$$
            <ul>
                <li>Ha <strong>$x \\ne 1$ és $x \\ne -2$</strong>, akkor $\\det(A_x) \\ne 0$, tehát <strong>$r(A_x) = 3$</strong>.</li>
                <li>Ha <strong>$x = -2$</strong>, akkor $\\begin{pmatrix} 1 & 1 & -2 \\\\ 1 & -2 & 1 \\\\ -2 & 1 & 1 \\end{pmatrix}$ első két sora független, a $3.$ sor az első kettő összegének $(-1)$-szerese, így <strong>$r(A_{-2}) = 2$</strong>.</li>
                <li>Ha <strong>$x = 1$</strong>, minden elem $1$, így a mátrix minden sora azonos: <strong>$r(A_1) = 1$</strong>.</li>
            </ul>
        `
    },
    {
        id: "gyujt-80",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "80. feladat (E2) – Paraméteres rangszámítás",
        points: "E2",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi mátrix rangját a $t$ valós paraméter minden lehetséges értékére!</p>
            $$A_t = \\begin{pmatrix} 1 & 2 & 1 \\\\ 3 & 2 & 3 \\\\ 1 & -2 & t \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzünk sorműveleteket ($R_2 - 3R_1, \\; R_3 - R_1$, majd $R_3 - R_2$):</p>
            $$\\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & -4 & 0 \\\\ 0 & -4 & t-1 \\end{pmatrix} \\xrightarrow{R_3 - R_2} \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & -4 & 0 \\\\ 0 & 0 & t-1 \\end{pmatrix}$$
            <ul>
                <li>Ha <strong>$t = 1$</strong>, a $3.$ sor nullázódik, így <strong>$r(A_1) = 2$</strong>.</li>
                <li>Ha <strong>$t \\ne 1$</strong>, mindhárom sorban van vezérelem, így <strong>$r(A_t) = 3$</strong>.</li>
            </ul>
        `
    },
    {
        id: "gyujt-81",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "81. feladat (E2) – Paraméteres rangszámítás (3×4-es mátrix)",
        points: "E2",
        imsc: false,
        statementHtml: `
            <p>Számítsuk ki a következő mátrix rangját $x$ minden lehetséges valós értékére!</p>
            $$A_x = \\begin{pmatrix} 1 & -1 & 3 & x \\\\ 1 & -5 & 1 & 3x \\\\ 8 & -6 & 25 & 2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Elimináljunk az $1.$ sorral ($R_2 - R_1, \\; R_3 - 8R_1$), majd végezzük el az $R_2 + 2R_3$ és $R_2 \\leftrightarrow R_3$ lépéseket:</p>
            $$\\begin{pmatrix} 1 & -1 & 3 & x \\\\ 0 & -4 & -2 & 2x \\\\ 0 & 2 & 1 & 2-8x \\end{pmatrix} \\xrightarrow{R_2 + 2R_3} \\begin{pmatrix} 1 & -1 & 3 & x \\\\ 0 & 0 & 0 & 4-14x \\\\ 0 & 2 & 1 & 2-8x \\end{pmatrix} \\xrightarrow{R_2 \\leftrightarrow R_3} \\begin{pmatrix} 1 & -1 & 3 & x \\\\ 0 & 2 & 1 & 2-8x \\\\ 0 & 0 & 0 & 4-14x \\end{pmatrix}$$
            <ul>
                <li>Ha <strong>$x = \\frac{2}{7}$</strong>, akkor $4 - 14x = 0$, így a $3.$ sor csupa nulla, és <strong>$r(A_{2/7}) = 2$</strong>.</li>
                <li>Ha <strong>$x \\ne \\frac{2}{7}$</strong>, akkor $4 - 14x \\ne 0$, így mindhárom sor független, és <strong>$r(A_x) = 3$</strong>.</li>
            </ul>
        `
    },
    {
        id: "gyujt-83",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "83. feladat (M2) – Kifeszítés és rang",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ egy $50 \\times 100$-as mátrix. Tegyük fel, hogy bárhogyan is választjuk a $\\underline{b} \\in \\mathbb{R}^{50}$ vektort, mindig található olyan $\\underline{x} \\in \\mathbb{R}^{100}$ vektor, amelyre $A \\cdot \\underline{x} = \\underline{b}$. Határozzuk meg $A$ rangját!</p>
        `,
        solutionHtml: `
            <p>Az $A \\cdot \\underline{x}$ szorzat $A$ oszlopvektorainak lineáris kombinációja. A feltétel szerint $A$ oszlopai kifeszítik a teljes $\\mathbb{R}^{50}$ teret, így az oszloptér dimenziója (azaz $A$ oszloprangja, ami egyenlő a rangjával) <strong>$r(A) = 50$</strong>.</p>
        `
    },
    {
        id: "gyujt-84",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "84. feladat (M2) – Rang növelése elemek megváltoztatásával",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Egy $10 \\times 10$-es mátrix rangja $3$. Mutassuk meg, hogy legalább $7$ elemét meg kell változtatnunk ahhoz, hogy a kapott mátrix rangja $10$ legyen!</p>
        `,
        solutionHtml: `
            <p>Egyetlen elem megváltoztatása egy mátrixban legfeljebb $1$-gyel növelheti a rangot (mivel a módosított mátrix felírható az eredeti mátrix és egyetlen nemnulla elemet tartalmazó, $1$-es rangú mátrix összegeként, és $r(A + E_{ij}) \\le r(A) + r(E_{ij}) = r(A) + 1$).</p>
            <p>Ahhoz, hogy a rang $3$-ról $10$-re nőjön, a növekedés legalább $10 - 3 = 7$, ezért <strong>legalább $7$ elemet</strong> meg kell változtatni.</p>
        `
    },
    {
        id: "gyujt-85",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "85. feladat (M2) – Lépcsős alak rangja paraméterrel",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Megválasztható-e a $p$ paraméter értéke úgy, hogy az alábbi mátrix rangja $3$ legyen? Ha igen, hogyan?</p>
            $$A_p = \\begin{pmatrix} 3 & 8 & 6 & 9 & 4 & 11 \\\\ 0 & 5 & 7 & 2 & 1 & 10 \\\\ 0 & 0 & p & p & 0 & 0 \\\\ 0 & 0 & 0 & 0 & p & 0 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p><strong>Nem választható meg így.</strong> A mátrix lépcsős alakú: az $1.$ sor főeleme $3 \\ne 0$, a $2.$ soré $5 \\ne 0$.</p>
            <ul>
                <li>Ha $p = 0$, akkor mind a $3.$, mind a $4.$ sor csupa nullává válik, így a rang $2$ lesz.</li>
                <li>Ha $p \\ne 0$, akkor a $3.$ sorban és a $4.$ sorban is megjelenik egy-egy vezérelem (a $3.$, illetve az $5.$ oszlopban), így a rang $4$ lesz.</li>
            </ul>
            <p>Tehát $r(A_p)$ csak $2$ vagy $4$ lehet, <strong>$3$ soha</strong>.</p>
        `
    },
    {
        id: "gyujt-88",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "88. feladat (M2) – Jobb oldali inverz és sorfüggetlenség",
        points: "M2",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ $3 \\times 5$-ös, $B$ $5 \\times 3$-as mátrix, melyekre teljesül, hogy $AB$ a $3 \\times 3$-as egységmátrix. Mutassuk meg, hogy $A$ sorai függetlenek!</p>
        `,
        solutionHtml: `
            <p>Mátrixszorzat rangjára teljesül az $r(AB) \\le r(A)$ egyenlőtlenség. Mivel $r(AB) = r(E_3) = 3$, így $3 \\le r(A)$.</p>
            <p>Másrészt $A$-nak $3$ sora van, ezért $r(A) \\le 3$, amiből <strong>$r(A) = 3$</strong> következik, tehát $A$ mindhárom sora lineárisan független.</p>
        `
    },
    {
        id: "gyujt-89",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "89. feladat (SM2) – Idempotens mátrix lehetséges rangjai",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ olyan $2 \\times 2$-es mátrix, melyre $A^2 = A$. Mennyi lehet $A$ rangja?</p>
        `,
        solutionHtml: `
            <p>Az $A$ mátrix $2 \\times 2$-es, így $r(A) \\in \\{0, 1, 2\\}$, és <strong>mindhárom érték lehetséges</strong>:</p>
            <ul>
                <li><strong>$r(A) = 0$:</strong> például $A = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$ esetén $A^2 = A$.</li>
                <li><strong>$r(A) = 1$:</strong> például $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$ esetén $A^2 = A$.</li>
                <li><strong>$r(A) = 2$:</strong> például $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ esetén $A^2 = A$.</li>
            </ul>
        `
    },
    {
        id: "gyujt-95",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "95. feladat (SM2) – AB és BA rangjának összehasonlítása",
        points: "SM2",
        imsc: false,
        statementHtml: `
            <p>Igaz-e, hogy tetszőleges $A$ és $B$ $n \\times n$-es mátrixokra $AB$ és $BA$ rangja azonos?</p>
        `,
        solutionHtml: `
            <p><strong>Hamis.</strong> Legyen például $n = 2$ és</p>
            $$A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$$
            <p>Ekkor $AB = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$, aminek rangja $0$, míg $BA = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$, aminek rangja $1$.</p>
        `
    },
    {
        id: "gyujt-99",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "99. feladat (S2) – Nullablokkot tartalmazó mátrix rangja",
        points: "S2",
        imsc: false,
        statementHtml: `
            <p>Egy $10 \\times 10$-es mátrix első hat sorában az első öt elem (összesen tehát $30$ elem) $0$. Megadható-e a többi elem úgy, hogy a mátrix rangja $10$ legyen?</p>
        `,
        solutionHtml: `
            <p><strong>Nem adható meg.</strong> Az első $6$ sor a bal oldali $5$ koordinátán csupa $0$-t tartalmaz, így ezek a sorvektorok egy legfeljebb $5$ dimenziós altérben helyezkednek el (csak az utolsó $5$ koordinátájuk lehet nemnulla). Emiatt az első $6$ sor biztosan lineárisan összefüggő, így a mátrix rangja legfeljebb $9$ lehet, soha nem érheti el a $10$-et.</p>
        `
    },
    {
        id: "gyujt-110",
        year: "Gyűjtemény",
        type: "Feladatgyűjtemény",
        title: "110. feladat (SM3) – Rang csökkentése elemek megváltoztatásával",
        points: "SM3",
        imsc: false,
        statementHtml: `
            <p>Egy $6 \\times 6$-os mátrix rangja $4$. Elérhető-e két alkalmas elem megváltoztatásával, hogy a rangja $2$ legyen?</p>
        `,
        solutionHtml: `
            <p><strong>Igen, elérhető.</strong> Például ha a mátrix egy diagonális mátrix, amelynek főátlójában négy darab $1$-es és két darab $0$ áll ($A = \\operatorname{diag}(1, 1, 1, 1, 0, 0)$), akkor $r(A) = 4$.</p>
            <p>Ha a főátló két $1$-es elemét $0$-ra változtatjuk, a kapott mátrix $A' = \\operatorname{diag}(1, 1, 0, 0, 0, 0)$ lesz, amelynek rangja $2$. <em>(Általánosan: két elem megváltoztatása legfeljebb $2$-vel csökkentheti a rangot, és ez a korlát éles.)</em></p>
        `
    },

    // ==========================================
    // GYAKORLÓ FELADATOK (ZH nehézségű)
    // ==========================================
    {
        id: "gyak-1",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "1. gyakorló feladat (Maximális független részrendszer és kifejezés)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi vektorrendszer egy maximális lineárisan független részrendszerét, és írjuk fel a többi vektort a kiválasztott vektorok lineáris kombinációjaként!</p>
            $$v_1 = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\\\ 1 \\end{pmatrix}, \\quad v_2 = \\begin{pmatrix} 2 \\\\ 5 \\\\ -1 \\\\ 4 \\end{pmatrix}, \\quad v_3 = \\begin{pmatrix} -1 \\\\ 0 \\\\ 3 \\\\ 3 \\end{pmatrix}, \\quad v_4 = \\begin{pmatrix} 3 \\\\ 6 \\\\ -3 \\\\ 3 \\end{pmatrix}, \\quad v_5 = \\begin{pmatrix} 1 \\\\ 4 \\\\ 1 \\\\ 7 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk a vektorokat egy mátrix oszlopaiba, és végezzük el a Gauss–Jordan-eliminációt ($R_2 - 2R_1, \\; R_3 + R_1, \\; R_4 - R_1$):</p>
            $$\\begin{pmatrix} 1 & 2 & -1 & 3 & 1 \\\\ 2 & 5 & 0 & 6 & 4 \\\\ -1 & -1 & 3 & -3 & 1 \\\\ 1 & 4 & 3 & 3 & 7 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & -1 & 3 & 1 \\\\ 0 & 1 & 2 & 0 & 2 \\\\ 0 & 1 & 2 & 0 & 2 \\\\ 0 & 2 & 4 & 0 & 6 \\end{pmatrix}$$
            <p>Elimináljunk a $2.$ sorral ($R_3 - R_2, \\; R_4 - 2R_2$, majd $\\frac{1}{2}R_4$ és $R_1 - 2R_2, \\; R_1 + 5R_4, \\; R_2 - 2R_4$):</p>
            $$\\sim \\begin{pmatrix} 1 & 2 & -1 & 3 & 1 \\\\ 0 & 1 & 2 & 0 & 2 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 2 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 0 & -5 & 3 & 0 \\\\ 0 & 1 & 2 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A vezéregyesek az $1.$, $2.$ és $5.$ oszlopban állnak, ezért egy maximális lineárisan független részrendszer a <strong>$\\{v_1, v_2, v_5\\}$</strong> (a generált altér dimenziója $3$). A többi vektor felírása:</p>
            $$v_3 = -5v_1 + 2v_2, \\qquad v_4 = 3v_1$$
        `
    },
    {
        id: "gyak-2",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "2. gyakorló feladat (Paraméteres rangszámítás 4×4-es mátrixra)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az $a \\in \\mathbb{R}$ paraméter függvényében az alábbi mátrix rangját!</p>
            $$A_a = \\begin{pmatrix} 1 & 1 & 2 & a \\\\ 2 & a+1 & 4 & 2a \\\\ 1 & 1 & a & 2 \\\\ 3 & a+2 & 6 & 3a \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el az $R_2 - 2R_1, \\; R_3 - R_1, \\; R_4 - 3R_1$ sorműveleteket:</p>
            $$A_a \\sim \\begin{pmatrix} 1 & 1 & 2 & a \\\\ 0 & a-1 & 0 & 0 \\\\ 0 & 0 & a-2 & 2-a \\\\ 0 & a-1 & 0 & 0 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 1 & 2 & a \\\\ 0 & a-1 & 0 & 0 \\\\ 0 & 0 & a-2 & -(a-2) \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A $4.$ sor minden $a$ esetén csupa nulla, így a rang legfeljebb $3$:</p>
            <ul>
                <li><strong>Ha $a = 1$:</strong> A $2.$ sor nullázódik, míg a $3.$ sorban $-1 \\ne 0$, így <strong>$r(A_1) = 2$</strong>.</li>
                <li><strong>Ha $a = 2$:</strong> A $3.$ sor nullázódik, míg a $2.$ sorban $1 \\ne 0$, így <strong>$r(A_2) = 2$</strong>.</li>
                <li><strong>Ha $a \\ne 1$ és $a \\ne 2$:</strong> Az első három sor mindegyikében van nemnulla vezérelem, így <strong>$r(A_a) = 3$</strong>.</li>
            </ul>
        `
    },
    {
        id: "gyak-3",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "3. gyakorló feladat (Vektorrendszer függetlensége paraméterrel)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>A $p \\in \\mathbb{R}$ paraméter mely értékeire lesz lineárisan független az alábbi vektorrendszer? Ha lineárisan összefüggő, adjunk meg egy maximális lineárisan független részrendszert!</p>
            $$u_1 = \\begin{pmatrix} 1 \\\\ 3 \\\\ 2 \\\\ 1 \\end{pmatrix}, \\qquad u_2 = \\begin{pmatrix} 2 \\\\ 7 \\\\ 5 \\\\ 4 \\end{pmatrix}, \\qquad u_3 = \\begin{pmatrix} 1 \\\\ 4 \\\\ 3 \\\\ p \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk a vektorokat egy $4 \\times 3$-as mátrix oszlopaiba, és hozzuk lépcsős alakra ($R_2 - 3R_1, \\; R_3 - 2R_1, \\; R_4 - R_1$):</p>
            $$\\begin{pmatrix} 1 & 2 & 1 \\\\ 3 & 7 & 4 \\\\ 2 & 5 & 3 \\\\ 1 & 4 & p \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 2 & p-1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & p-3 \\\\ 0 & 0 & 0 \\end{pmatrix}$$
            <ul>
                <li>A vektorrendszer pontosan akkor <strong>lineárisan független</strong>, ha a rang $3$, azaz $p - 3 \\ne 0 \\iff \\mathbf{p \\ne 3}$.</li>
                <li>Ha <strong>$p = 3$</strong>, a rendszer összefüggő, a rang $2$, és az első két oszlopban álló vezéregyesek miatt egy maximális lineárisan független részrendszer az <strong>$\\{u_1, u_2\\}$</strong> (ekkor $u_3 = -u_1 + u_2$).</li>
            </ul>
        `
    },
    {
        id: "gyak-4",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "4. gyakorló feladat (Kétparaméteres mátrix rangja)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az $a, b \\in \\mathbb{R}$ paraméterek függvényében az alábbi mátrix rangját!</p>
            $$M_{a,b} = \\begin{pmatrix} 1 & -2 & 1 & 4 \\\\ 2 & -4 & a & 8 \\\\ -1 & 2 & 3 & b \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el az $R_2 - 2R_1$ és $R_3 + R_1$ sorműveleteket:</p>
            $$M_{a,b} \\sim \\begin{pmatrix} 1 & -2 & 1 & 4 \\\\ 0 & 0 & a-2 & 0 \\\\ 0 & 0 & 4 & b+4 \\end{pmatrix}$$
            <p>Vizsgáljuk a $2.$ és $3.$ sort:</p>
            <ul>
                <li><strong>Ha $a = 2$ és $b = -4$:</strong> Mind a $2.$, mind a $3.$ sor csupa nulla lesz, így <strong>$r(M_{2,-4}) = 1$</strong>.</li>
                <li><strong>Ha $a = 2$ és $b \\ne -4$:</strong> A $2.$ sor csupa nulla, de a $3.$ sor nemnulla, így <strong>$r(M_{2,b}) = 2$</strong>.</li>
                <li><strong>Ha $a \\ne 2$ és $b = -4$:</strong> A $2.$ sorban $a - 2 \\ne 0$, a $3.$ sor $4.$ eleme $0$, így a $3.$ oszlopból a $3.$ sor kinullázható: <strong>$r(M_{a,-4}) = 2$</strong>.</li>
                <li><strong>Ha $a \\ne 2$ és $b \\ne -4$:</strong> A $2.$ sorban $a - 2 \\ne 0$, a $3.$ sor utolsó elemében pedig $b + 4 \\ne 0$, így mindhárom sor független: <strong>$r(M_{a,b}) = 3$</strong>.</li>
            </ul>
        `
    },
    {
        id: "gyak-5",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "5. gyakorló feladat (Sorvektorok maximális független részrendszere)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Adjuk meg az alábbi sorvektorok egy maximális lineárisan független részrendszerét, és határozzuk meg az általuk kifeszített altér dimenzióját!</p>
            $$s_1 = (2, -1, 3, 1, 4), \\quad s_2 = (4, -2, 6, 2, 8), \\quad s_3 = (1, 0, 2, -1, 3), \\quad s_4 = (3, -1, 5, 0, 7), \\quad s_5 = (0, 1, 1, -3, 2)$$
        `,
        solutionHtml: `
            <p>Állítsuk a vektorokat oszlopokként egy mátrixba (hogy az elemi sorműveletek megőrizzék az oszlopok közti lineáris összefüggéseket), és hozzuk lépcsős alakra ($R_1 \\leftrightarrow R_2$ előjellel, majd elimináció):</p>
            $$\\begin{pmatrix} 2 & 4 & 1 & 3 & 0 \\\\ -1 & -2 & 0 & -1 & 1 \\\\ 3 & 6 & 2 & 5 & 1 \\\\ 1 & 2 & -1 & 0 & -3 \\\\ 4 & 8 & 3 & 7 & 2 \\end{pmatrix} \\xrightarrow{R_1 \\leftrightarrow R_4} \\begin{pmatrix} 1 & 2 & -1 & 0 & -3 \\\\ -1 & -2 & 0 & -1 & 1 \\\\ 3 & 6 & 2 & 5 & 1 \\\\ 2 & 4 & 1 & 3 & 0 \\\\ 4 & 8 & 3 & 7 & 2 \\end{pmatrix}$$
            <p>Elimináljunk az $1.$ sorral ($R_2 + R_1, \\; R_3 - 3R_1, \\; R_4 - 2R_1, \\; R_5 - 4R_1$):</p>
            $$\\sim \\begin{pmatrix} 1 & 2 & -1 & 0 & -3 \\\\ 0 & 0 & -1 & -1 & -2 \\\\ 0 & 0 & 5 & 5 & 10 \\\\ 0 & 0 & 3 & 3 & 6 \\\\ 0 & 0 & 7 & 7 & 14 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & -1 & 0 & -3 \\\\ 0 & 0 & 1 & 1 & 2 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A vezérelemek az $1.$ és a $3.$ oszlopban állnak, ezért egy maximális lineárisan független részrendszer az <strong>$\\{s_1, s_3\\}$</strong>, az általuk kifeszített altér dimenziója pedig <strong>$2$</strong>.</p>
        `
    },
    {
        id: "gyak-6",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "6. gyakorló feladat (Nagyobb méretű mátrix rangja)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az alábbi $4 \\times 5$-ös mátrix rangját!</p>
            $$A = \\begin{pmatrix} 1 & -2 & 4 & -1 & 3 \\\\ 2 & -3 & 9 & 1 & 7 \\\\ -1 & 4 & -2 & 7 & -1 \\\\ 3 & -5 & 13 & 0 & 10 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Végezzük el az $R_2 - 2R_1, \\; R_3 + R_1, \\; R_4 - 3R_1$ sorműveleteket:</p>
            $$A \\sim \\begin{pmatrix} 1 & -2 & 4 & -1 & 3 \\\\ 0 & 1 & 1 & 3 & 1 \\\\ 0 & 2 & 2 & 6 & 2 \\\\ 0 & 1 & 1 & 3 & 1 \\end{pmatrix}$$
            <p>A $3.$ sor a $2.$ sor kétszerese, a $4.$ sor pedig megegyezik a $2.$ sorral ($R_3 - 2R_2, \\; R_4 - R_2$):</p>
            $$A \\sim \\begin{pmatrix} 1 & -2 & 4 & -1 & 3 \\\\ 0 & 1 & 1 & 3 & 1 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}$$
            <p>A lépcsős alakban $2$ nemnulla sor található, tehát <strong>$r(A) = 2$</strong>.</p>
        `
    },
    {
        id: "gyak-7",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "7. gyakorló feladat (Mátrixszorzat rangja és blokkmátrix)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Legyen $A$ egy $4 \\times 3$-as mátrix, amelynek oszlopai lineárisan függetlenek, és legyen $B$ egy $3 \\times 5$-ös mátrix, amelyre $r(B) = 2$. Mennyi lehet az $A \\cdot B$ szorzatmátrix rangja? Válaszát indokolja!</p>
        `,
        solutionHtml: `
            <p>Mivel $A$ $4 \\times 3$-as és $3$ oszlopa lineárisan független, $r(A) = 3$. Ennek megfelelően létezik olyan $C$ $3 \\times 4$-es bal inverze (például egy alkalmas $3 \\times 3$-as reguláris részmátrix inverzének kiegészítése nullákkal), amelyre $C \\cdot A = E_3$.</p>
            <p>A szorzat rangjára vonatkozó egyenlőtlenség alapján:</p>
            <ul>
                <li>Egyrészt $r(AB) \\le r(B) = 2$.</li>
                <li>Másrészt $2 = r(B) = r(E_3 B) = r(CAB) \\le r(AB)$.</li>
            </ul>
            <p>A két egyenlőtlenségből következik, hogy <strong>$r(AB) = 2$</strong> egyértelműen meghatározott.</p>
        `
    },
    {
        id: "gyak-8",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "8. gyakorló feladat (Vektor felírása bázisban / lineáris kombináció)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Igazoljuk, hogy az alábbi $v_1, v_2, v_3$ vektorok lineárisan függetlenek, majd határozzuk meg, hogy a $c \\in \\mathbb{R}$ paraméter mely értékére esik a $w$ vektor a $\\langle v_1, v_2, v_3 \\rangle$ altérbe, és erre az értékre írjuk fel $w$-t $v_1, v_2, v_3$ lineáris kombinációjaként!</p>
            $$v_1 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 2 \\end{pmatrix}, \\quad v_2 = \\begin{pmatrix} 2 \\\\ 3 \\\\ 1 \\\\ 5 \\end{pmatrix}, \\quad v_3 = \\begin{pmatrix} -1 \\\\ 0 \\\\ 2 \\\\ 1 \\end{pmatrix}, \\qquad w = \\begin{pmatrix} 2 \\\\ 4 \\\\ 3 \\\\ c \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Írjuk a vektorokat egy $4 \\times 4$-es mátrix oszlopaiba, és végezzük el a Gauss–Jordan-eliminációt ($R_2 - R_1, \\; R_4 - 2R_1$):</p>
            $$\\begin{pmatrix} 1 & 2 & -1 & 2 \\\\ 1 & 3 & 0 & 4 \\\\ 0 & 1 & 2 & 3 \\\\ 2 & 5 & 1 & c \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & -1 & 2 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 1 & 2 & 3 \\\\ 0 & 1 & 3 & c-4 \\end{pmatrix}$$
            <p>Folytassuk az eliminációt ($R_3 - R_2, \\; R_4 - R_2$, majd $R_4 - 2R_3$):</p>
            $$\\sim \\begin{pmatrix} 1 & 2 & -1 & 2 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 2 & c-6 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 2 & -1 & 2 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & c-8 \\end{pmatrix}$$
            <ul>
                <li>Az első három oszlopban $3$ vezéregyes van, tehát <strong>$v_1, v_2, v_3$ lineárisan függetlenek</strong>.</li>
                <li>A $w$ vektor pontosan akkor lineáris kombinációja $v_1, v_2, v_3$-nak, ha a bővített mátrix rangja is $3$, azaz $c - 8 = 0 \\iff \\mathbf{c = 8}$.</li>
                <li>Ha $c = 8$, folytassuk a redukált lépcsős alakig ($R_2 - R_3, \\; R_1 + R_3$, majd $R_1 - 2R_2$):
                $$\\sim \\begin{pmatrix} 1 & 2 & 0 & 3 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$$
                tehát <strong>$w = v_1 + v_2 + v_3$</strong>.</li>
            </ul>
        `
    },
    {
        id: "gyak-9",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "9. gyakorló feladat (Négyzetes paraméteres mátrix rangja)",
        points: "10 pont",
        imsc: false,
        statementHtml: `
            <p>Határozzuk meg az $m \\in \\mathbb{R}$ paraméter minden lehetséges értékére az alábbi mátrix rangját!</p>
            $$B_m = \\begin{pmatrix} m & 1 & 1 \\\\ 1 & m & 1 \\\\ 1 & 1 & m^2 \\end{pmatrix}$$
        `,
        solutionHtml: `
            <p>Cseréljük fel az $1.$ és a $2.$ sort ($R_1 \\leftrightarrow R_2$), majd végezzük el az $R_2 - mR_1$ és $R_3 - R_1$ műveleteket:</p>
            $$B_m \\sim \\begin{pmatrix} 1 & m & 1 \\\\ m & 1 & 1 \\\\ 1 & 1 & m^2 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & m & 1 \\\\ 0 & 1-m^2 & 1-m \\\\ 0 & 1-m & m^2-1 \\end{pmatrix}$$
            <p>Adjuk a $3.$ sorhoz a $2.$ sort ($R_3 + R_2$), és emeljük ki az $(1 - m)$ tényezőket:</p>
            $$\\sim \\begin{pmatrix} 1 & m & 1 \\\\ 0 & (1-m)(1+m) & 1-m \\\\ 0 & (1-m)(2+m) & m(m-1) \\end{pmatrix}$$
            <ul>
                <li><strong>Ha $m = 1$:</strong> A $2.$ és a $3.$ sor is csupa nulla lesz, így <strong>$r(B_1) = 1$</strong>.</li>
                <li><strong>Ha $m \\ne 1$:</strong> Osszuk el a $2.$ és a $3.$ sort $(1 - m)$-mel:
                $$\\sim \\begin{pmatrix} 1 & m & 1 \\\\ 0 & m+1 & 1 \\\\ 0 & m+2 & -m \\end{pmatrix}$$
                A jobb alsó $2 \\times 2$-es blokk determinánsa: $-m(m + 1) - (m + 2) = -m^2 - 2m - 2 = -(m + 1)^2 - 1$. Ez minden valós $m$-re szigorúan negatív (nem nulla), így a $2.$ és a $3.$ sor mindig független, tehát <strong>minden $m \\ne 1$ esetén $r(B_m) = 3$</strong>.</li>
            </ul>
        `
    },
    {
        id: "gyak-10",
        year: "AI Gyakorló",
        type: "AI-generált",
        title: "10. gyakorló feladat (Elméleti / IMSC – Frobenius-egyenlőtlenség speciális esete)",
        points: "6* feladat",
        imsc: true,
        statementHtml: `
            <p>Legyen $A$ egy $n \\times n$-es valós mátrix, amelyre $A^2 = 0$. Igazoljuk, hogy $r(A) \\le \\lfloor \\frac{n}{2} \\rfloor$, és adjunk példát minden $n \\ge 2$ esetén olyan $A$ mátrixra, amelyre az egyenlőség teljesül!</p>
        `,
        solutionHtml: `
            <p>Az $A^2 = A \\cdot A = 0$ feltétel azt jelenti, hogy $A$ minden oszlopvektora benne van az $A\\underline{x} = \\underline{0}$ homogén egyenletrendszer megoldásterében (magterében), vagyis $\\operatorname{Im}(A) \\subseteq \\ker(A)$.</p>
            <p>Ebből a dimenziókra következik, hogy:</p>
            $$r(A) = \\dim \\operatorname{Im}(A) \\le \\dim \\ker(A)$$
            <p>A dimenziótétel szerint $\\dim \\operatorname{Im}(A) + \\dim \\ker(A) = n$, azaz $r(A) + \\dim \\ker(A) = n$. Behelyettesítve a fenti becslést:</p>
            $$2r(A) \\le r(A) + \\dim \\ker(A) = n \\implies r(A) \\le \\frac{n}{2}$$
            <p>Mivel $r(A)$ egész szám, <strong>$r(A) \\le \\lfloor \\frac{n}{2} \\rfloor$</strong>.</p>
            <p><strong>Példa az egyenlőségre:</strong> Legyen $k = \\lfloor \\frac{n}{2} \\rfloor$, és definiáljuk az $A = (a_{ij})_{n \\times n}$ mátrixot úgy, hogy $a_{i, i+k} = 1$ minden $1 \\le i \\le k$ esetén, az összes többi elem pedig $0$. Ekkor $A$-nak $k$ darab független sora (és oszlopa) van, így $r(A) = k = \\lfloor \\frac{n}{2} \\rfloor$, valamint $A^2 = 0$ (mivel $i + 2k > n$).</p>
        `
    }
]
};