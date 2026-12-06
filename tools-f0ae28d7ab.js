(function(){"use strict";var m={},c={};function r(n){if(c[n])return c[n].exports;var o={exports:{}};c[n]=o;m[n](o,o.exports,r);return o.exports}
m["./core"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bondTvm = exports.varName = exports.toolWord = exports.esc = exports.totals = exports.amortI = exports.amortN = exports.excelNpvTrap = exports.signChanges = exports.npvAt = exports.expand = exports.MAX_COUNT = exports.MAX_GROUPS = exports.pyOf = exports.tvmOf = exports.PPY = exports.money = exports.PRECISION = exports.irrShowable = exports.shows = exports.disp = exports.CALC_NAME = exports.CALC_IDS = exports.comma = void 0;
exports.fixed = fixed;
exports.group = group;
exports.typed = typed;
exports.parseNum = parseNum;
exports.inputText = inputText;
exports.tvmResidual = tvmResidual;
exports.tvmSolve = tvmSolve;
exports.tvmShown = tvmShown;
exports.tvmSteps = tvmSteps;
exports.answerDisplay = answerDisplay;
exports.tvmIssues = tvmIssues;
exports.tvmMistakes = tvmMistakes;
exports.irrOf = irrOf;
exports.payback = payback;
exports.npvSteps = npvSteps;
exports.npvMistakes = npvMistakes;
exports.schedule = schedule;
exports.calcAmort = calcAmort;
exports.priceSteps = priceSteps;
exports.sacSteps = sacSteps;
exports.keysHtml = keysHtml;
exports.keysPanel = keysPanel;
exports.tvmResults = tvmResults;
exports.growthTable = growthTable;
exports.tvmKeys = tvmKeys;
exports.bondSolve = bondSolve;
exports.bondResults = bondResults;
exports.mistakeText = mistakeText;
exports.npvResults = npvResults;
exports.amortResults = amortResults;
exports.scheduleCsv = scheduleCsv;
const comma = (lang) => lang === 'pt' || lang === 'es';
exports.comma = comma;
exports.CALC_IDS = ['hp12c', 'baii', 'hp10bii'];
exports.CALC_NAME = { hp12c: 'HP 12C', baii: 'BA II Plus', hp10bii: 'HP 10bII+' };
function fixed(x, d) {
    var _a;
    if (!isFinite(x))
        return 'NaN';
    const neg = x < 0;
    const s = Math.abs(x).toFixed(Math.min(d + 8, 20));
    const [int, frac = ''] = s.split('.');
    let digits = (int + frac.slice(0, d)).split('').map(Number);
    if (Number((_a = frac[d]) !== null && _a !== void 0 ? _a : '0') >= 5) {
        let k = digits.length - 1;
        while (k >= 0) {
            if (digits[k] < 9) {
                digits[k]++;
                break;
            }
            digits[k] = 0;
            k--;
        }
        if (k < 0)
            digits = [1, ...digits];
    }
    const all = digits.join('');
    const ip = all.slice(0, all.length - d) || '0', fp = all.slice(all.length - d);
    const out = d ? `${ip}.${fp}` : ip;
    return neg && /[1-9]/.test(out) ? `-${out}` : out;
}
function group(s, lang) {
    const neg = s.startsWith('-');
    const [int, frac] = s.replace('-', '').split('.');
    const g = int.replace(/\B(?=(\d{3})+(?!\d))/g, (0, exports.comma)(lang) ? '.' : ',');
    return `${neg ? '-' : ''}${g}${frac !== undefined ? ((0, exports.comma)(lang) ? ',' : '.') + frac : ''}`;
}
const disp = (x, lang) => group(fixed(x, 2), lang);
exports.disp = disp;
const shows = (x) => isFinite(x) && (x === 0 || Math.abs(x) >= 0.005) && Math.abs(x) < 1e8;
exports.shows = shows;
const dsp = (x, lang, label = '') => ((0, exports.shows)(x) ? `${label}${(0, exports.disp)(x, lang)}` : null);
const irrShowable = (irr) => isFinite(irr) && irr > -0.55 && irr < 9.9;
exports.irrShowable = irrShowable;
exports.PRECISION = { hp12c: 10, baii: 13, hp10bii: 12 };
const sig = (x, p) => Number(x.toPrecision(p));
const money = (x, lang, d = 2) => group(fixed(x, d), lang);
exports.money = money;
function typed(x) {
    const a = Math.abs(x);
    let s = a.toFixed(8).replace(/0+$/, '').replace(/\.$/, '');
    const digits = s.replace('.', '').replace(/^0+/, '').length;
    if (digits > 10)
        s = String(Number(a.toPrecision(10)));
    return s;
}
function parseNum(raw, lang) {
    let s = raw.trim().replace(/\s/g, '').replace(/^\+/, '').replace('−', '-');
    if (!s)
        return NaN;
    if ((0, exports.comma)(lang)) {
        if (s.includes(','))
            s = s.replace(/\./g, '').replace(',', '.');
        else if (/^-?\d{1,3}(\.\d{3})+$/.test(s))
            s = s.replace(/\./g, '');
    }
    else
        s = s.replace(/,/g, '');
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN;
}
function inputText(x, lang) {
    const s = String(Number(x.toPrecision(12)));
    return (0, exports.comma)(lang) ? s.replace('.', ',') : s;
}
exports.PPY = [12, 4, 2, 1];
const SIGN = {
    loan: { pv: 1, pmt: -1, fv: -1 },
    save: { pv: -1, pmt: -1, fv: 1 },
    bond: { pv: -1, pmt: 1, fv: 1 },
};
const tvmOf = (s) => ({
    n: s.nUnit === 'year' ? s.n * s.ppy : s.n,
    i: s.ratePer === 'year' ? s.rate / 100 / s.ppy : s.rate / 100,
    pv: SIGN[s.kind].pv * s.pv, pmt: SIGN[s.kind].pmt * s.pmt, fv: SIGN[s.kind].fv * s.fv, b: s.begin,
});
exports.tvmOf = tvmOf;
const pyOf = (s) => (s.ratePer === 'year' ? s.ppy : 1);
exports.pyOf = pyOf;
function tvmResidual(t) {
    if (Math.abs(t.i) < 1e-12)
        return t.pv + t.pmt * t.n + t.fv;
    const g = (1 + t.i) ** t.n;
    return t.pv * g + t.pmt * (1 + (t.b ? t.i : 0)) * (g - 1) / t.i + t.fv;
}
function tvmSolve(t, v) {
    const { n, i, pv, pmt, fv, b } = t;
    const g = (1 + i) ** n, a = Math.abs(i) < 1e-12 ? n : (g - 1) / i, k = 1 + (b ? i : 0);
    if (v === 'fv')
        return -(pv * g + pmt * k * a);
    if (v === 'pv')
        return -(fv + pmt * k * a) / g;
    if (v === 'pmt')
        return a === 0 ? NaN : -(pv * g + fv) / (k * a);
    if (v === 'n') {
        if (Math.abs(i) < 1e-12)
            return pmt === 0 ? NaN : -(pv + fv) / pmt;
        const num = pmt * k - fv * i, den = pmt * k + pv * i;
        const x = num / den;
        return x > 0 && isFinite(x) ? Math.log(x) / Math.log(1 + i) : NaN;
    }
    const f = (r) => tvmResidual(Object.assign(Object.assign({}, t), { i: r }));
    const pos = [1e-9, 1e-4, 1e-3, 0.002, 0.005, 0.01, 0.02, 0.03, 0.05, 0.08, 0.1, 0.15, 0.2, 0.3, 0.5, 0.75, 1, 2, 5, 10];
    const neg = [1e-9, -1e-4, -1e-3, -0.01, -0.05, -0.1, -0.2, -0.5, -0.9, -0.99];
    const pairs = [];
    for (let j = 0; j + 1 < pos.length; j++)
        pairs.push([pos[j], pos[j + 1]]);
    for (let j = 0; j + 1 < neg.length; j++)
        pairs.push([neg[j + 1], neg[j]]);
    for (const [lo0, hi0] of pairs) {
        let lo = lo0, hi = hi0, flo = f(lo), fhi = f(hi);
        if (!isFinite(flo) || !isFinite(fhi) || flo * fhi > 0)
            continue;
        for (let it = 0; it < 200; it++) {
            const m = (lo + hi) / 2, fm = f(m);
            if (flo * fm <= 0) {
                hi = m;
                fhi = fm;
            }
            else {
                lo = m;
                flo = fm;
            }
        }
        return (lo + hi) / 2;
    }
    return NaN;
}
function tvmShown(calc, s, value) {
    if (s.solve === 'rate')
        return value * 100 * (calc === 'hp12c' ? 1 : (0, exports.pyOf)(s));
    if (s.solve === 'n' && calc === 'hp12c') {
        const f = value - Math.floor(value);
        return f < 0.005 ? Math.floor(value) : Math.ceil(value);
    }
    return value;
}
const BA_LABEL = { n: 'N', rate: 'I/Y', pv: 'PV', pmt: 'PMT', fv: 'FV' };
const KEY = {
    baii: { n: 'N', rate: 'IY', pv: 'PV', pmt: 'PMT', fv: 'FV' },
    hp12c: { n: 'N', rate: 'I', pv: 'PV', pmt: 'PMT', fv: 'FV' },
    hp10bii: { n: 'N', rate: 'I/YR', pv: 'PV', pmt: 'PMT', fv: 'FV' },
};
const signed = (x, key) => `${typed(x)}${x < 0 ? ' CHS' : ''} ${key}`;
const tx = (lang, en, pt, es, ko) => ({ en, pt, es, ko })[lang];
const nt = (x, lang) => group(String(Number(x.toPrecision(12))), lang);
function tvmSteps(calc, s, lang) {
    const t = (0, exports.tvmOf)(s), py = (0, exports.pyOf)(s), out = [];
    const known = ['n', 'rate', 'pv', 'pmt', 'fv'].filter((v) => v !== s.solve);
    const value = tvmSolve(t, s.solve);
    const shown = tvmShown(calc, s, value);
    const amt = (v) => t[v];
    const say = {
        n: tx(lang, `Number of payments: ${nt(t.n, lang)}.`, `Número de pagamentos: ${nt(t.n, lang)}.`, `Número de pagos: ${nt(t.n, lang)}.`, `상환 횟수: ${nt(t.n, lang)}.`),
        rate: '',
        pv: tx(lang, `Present value${t.pv < 0 ? ', negative: money you put in' : t.pv > 0 ? ', positive: money you receive' : ''}.`, `Valor presente${t.pv < 0 ? ', negativo: dinheiro que sai do seu bolso' : t.pv > 0 ? ', positivo: dinheiro que você recebe' : ''}.`, `Valor presente${t.pv < 0 ? ', negativo: dinero que pones tú' : t.pv > 0 ? ', positivo: dinero que recibes' : ''}.`, `현재 가치${t.pv < 0 ? ', 음수: 내가 넣는 돈' : t.pv > 0 ? ', 양수: 내가 받는 돈' : ''}.`),
        pmt: tx(lang, `Payment${t.pmt < 0 ? ', negative: you pay it' : ', positive: you receive it'}.`, `Parcela${t.pmt < 0 ? ', negativa: você paga' : ', positiva: você recebe'}.`, `Pago${t.pmt < 0 ? ', negativo: lo pagas tú' : ', positivo: lo recibes'}.`, `상환액${t.pmt < 0 ? ', 음수: 내가 내는 돈' : ', 양수: 내가 받는 돈'}.`),
        fv: tx(lang, `Future value${t.fv < 0 ? ', negative: you pay it at the end' : ', positive: you receive it at the end'}.`, `Valor futuro${t.fv < 0 ? ', negativo: você paga no fim' : ', positivo: você recebe no fim'}.`, `Valor futuro${t.fv < 0 ? ', negativo: lo pagas al final' : ', positivo: lo recibes al final'}.`, `미래 가치${t.fv < 0 ? ', 음수: 마지막에 내가 내는 돈' : ', 양수: 마지막에 내가 받는 돈'}.`),
    };
    const pyText = s.ratePer === 'year'
        ? tx(lang, `${nt(py, lang)} payment${py === 1 ? '' : 's'} per year`, `${nt(py, lang)} pagamento${py === 1 ? '' : 's'} por ano`, `${nt(py, lang)} pago${py === 1 ? '' : 's'} por año`, `연 ${nt(py, lang)}회`)
        : tx(lang, '1, because the rate is per period', '1, porque a taxa é por período', '1, porque la tasa es por periodo', '1, 이자율이 기간당 값이므로');
    const solveSay = tx(lang, 'The answer.', 'A resposta.', 'La respuesta.', '답이에요.');
    if (calc === 'baii') {
        out.push({ keys: 's:FV', say: tx(lang, 'CLR TVM: N, I/Y, PV, PMT and FV back to 0.', 'CLR TVM: N, I/Y, PV, PMT e FV voltam a 0.', 'CLR TVM: N, I/Y, PV, PMT y FV vuelven a 0.', 'CLR TVM: N, I/Y, PV, PMT, FV를 0으로 되돌려요.'), display: (0, exports.disp)(0, lang) });
        out.push({ keys: `s:IY ${py} ENTER`, say: tx(lang, `P/Y = ${pyText} (C/Y follows).`, `P/Y = ${pyText} (o C/Y acompanha).`, `P/Y = ${pyText} (C/Y lo sigue).`, `P/Y = ${pyText}(C/Y도 따라 바뀌어요).`), display: `P/Y= ${(0, exports.disp)(py, lang)}` });
        out.push({ keys: 's:CPT', say: tx(lang, 'QUIT.', 'QUIT.', 'QUIT.', 'QUIT.'), display: (0, exports.disp)(0, lang) });
        out.push({ keys: 's:PMT', say: tx(lang, s.begin ? 'BGN worksheet: it shows END or BGN.' : 'BGN worksheet: it should show END. If it shows BGN, press 2ND SET.', s.begin ? 'Planilha BGN: mostra END ou BGN.' : 'Planilha BGN: deve mostrar END. Se mostrar BGN, aperte 2ND SET.', s.begin ? 'Hoja de trabajo BGN: muestra END o BGN.' : 'Hoja de trabajo BGN: debe mostrar END. Si muestra BGN, pulsa 2ND SET.', s.begin ? 'BGN 워크시트: END 또는 BGN이 보여요.' : 'BGN 워크시트: END가 보여야 해요. BGN이 보이면 2ND SET을 누르세요.'), display: 'END' });
        if (s.begin)
            out.push({ keys: 's:ENTER', say: tx(lang, 'SET until BGN shows: payments at the start of each period.', 'SET até aparecer BGN: pagamentos no início de cada período.', 'SET hasta que aparezca BGN: pagos al inicio de cada periodo.', 'BGN이 보일 때까지 SET: 매 기간 초에 상환해요.'), display: 'BGN' });
        out.push({ keys: 's:CPT', say: tx(lang, 'QUIT.', 'QUIT.', 'QUIT.', 'QUIT.'), display: (0, exports.disp)(0, lang) });
        for (const v of known) {
            if (v === 'n')
                out.push({ keys: `${typed(t.n)} N`, say: say.n, display: `N= ${(0, exports.disp)(t.n, lang)}` });
            else if (v === 'rate')
                out.push({ keys: `${typed(s.rate)} IY`, say: s.ratePer === 'year' ? tx(lang, 'The yearly rate in percent (the calculator divides by P/Y).', 'A taxa anual em porcentagem (a calculadora divide pelo P/Y).', 'La tasa anual en porcentaje (la calculadora la divide entre P/Y).', '연이율을 %로 입력해요(계산기가 P/Y로 나눠요).') : tx(lang, 'The rate per period in percent.', 'A taxa por período em porcentagem.', 'La tasa por periodo en porcentaje.', '기간당 이자율을 %로 입력해요.'), display: `I/Y= ${(0, exports.disp)(s.rate, lang)}` });
            else if (amt(v) !== 0)
                out.push({ keys: signed(amt(v), KEY.baii[v]), say: say[v], display: dsp(amt(v), lang, `${BA_LABEL[v]}= `) });
        }
        out.push({ keys: `CPT ${KEY.baii[s.solve]}`, say: solveSay, display: dsp(shown, lang, `${BA_LABEL[s.solve]}= `), answer: true });
        if (s.begin)
            out.push({ keys: 's:PMT s:ENTER s:CPT', say: tx(lang, 'Back to END for the next problem.', 'Volta para END para a próxima conta.', 'Vuelve a END para el siguiente problema.', '다음 문제를 위해 END로 돌아가요.'), display: (0, exports.shows)(shown) ? (0, exports.disp)(0, lang) : null });
        return out;
    }
    if (calc === 'hp12c') {
        out.push({ keys: 'f:XY', say: tx(lang, 'CLEAR FIN: n, i, PV, PMT and FV back to 0 (the display does not change).', 'CLEAR FIN: n, i, PV, PMT e FV voltam a 0 (o visor não muda).', 'CLEAR FIN: n, i, PV, PMT y FV vuelven a 0 (la pantalla no cambia).', 'CLEAR FIN: n, i, PV, PMT, FV를 0으로 되돌려요(디스플레이는 그대로예요).'), display: null, same: true });
        out.push({ keys: s.begin ? 'g:7' : 'g:8', say: s.begin ? tx(lang, 'BEG: payments at the start of each period (BEGIN shows on the display).', 'BEG: pagamentos no início de cada período (aparece BEGIN no visor).', 'BEG: pagos al inicio de cada periodo (aparece BEGIN en la pantalla).', 'BEG: 매 기간 초에 상환해요(디스플레이에 BEGIN이 보여요).') : tx(lang, 'END: payments at the end of each period (BEGIN must not show).', 'END: pagamentos no fim de cada período (o BEGIN não pode aparecer).', 'END: pagos al final de cada periodo (BEGIN no debe aparecer).', 'END: 매 기간 말에 상환해요(BEGIN이 보이면 안 돼요).'), display: null, same: true });
        for (const v of known) {
            if (v === 'n')
                out.push({ keys: `${typed(t.n)} N`, say: say.n, display: (0, exports.disp)(t.n, lang) });
            else if (v === 'rate') {
                if (s.ratePer === 'period' || s.ppy === 1)
                    out.push({ keys: `${typed(s.rate)} I`, say: tx(lang, 'The rate per period in percent.', 'A taxa por período em porcentagem.', 'La tasa por periodo en porcentaje.', '기간당 이자율을 %로 입력해요.'), display: (0, exports.disp)(t.i * 100, lang) });
                else if (s.ppy === 12)
                    out.push({ keys: `${typed(s.rate)} g:I`, say: tx(lang, '12÷: the yearly rate divided by 12, stored in i.', '12÷: a taxa anual dividida por 12, guardada em i.', '12÷: la tasa anual dividida entre 12, guardada en i.', '12÷: 연이율을 12로 나눠 i에 저장해요.'), display: (0, exports.disp)(t.i * 100, lang) });
                else
                    out.push({ keys: `${typed(s.rate)} ENTER ${s.ppy} DIV I`, say: tx(lang, `The yearly rate divided by ${s.ppy}: the rate per period, stored in i.`, `A taxa anual dividida por ${s.ppy}: a taxa por período, guardada em i.`, `La tasa anual dividida entre ${s.ppy}: la tasa por periodo, guardada en i.`, `연이율을 ${s.ppy}로 나눈 기간당 이자율을 i에 저장해요.`), display: (0, exports.disp)(t.i * 100, lang) });
            }
            else if (amt(v) !== 0)
                out.push({ keys: signed(amt(v), KEY.hp12c[v]), say: say[v], display: dsp(amt(v), lang) });
        }
        if (s.solve === 'rate') {
            const yearly = s.ratePer === 'year' && s.ppy > 1;
            out.push({ keys: 'I', say: tx(lang, 'The rate per period.', 'A taxa por período.', 'La tasa por periodo.', '기간당 이자율이에요.'), display: dsp(shown, lang), answer: !yearly });
            if (yearly)
                out.push({ keys: `${s.ppy} TIMES`, say: tx(lang, 'Times the payments per year: the yearly rate.', 'Vezes os pagamentos por ano: a taxa anual.', 'Por los pagos por año: la tasa anual.', '연간 상환 횟수를 곱하면 연이율이에요.'), display: dsp(shown * s.ppy, lang), answer: true });
        }
        else
            out.push({ keys: KEY.hp12c[s.solve], say: s.solve === 'n' ? tx(lang, 'The answer (the 12C rounds n up to a whole number).', 'A resposta (a 12C arredonda o n para cima, para um número inteiro).', 'La respuesta (la 12C redondea n hacia arriba a un número entero).', '답이에요(12C는 n을 정수로 올림해요).') : solveSay, display: dsp(shown, lang), answer: true });
        return out;
    }
    out.push({ keys: 'o:C', say: tx(lang, 'C ALL: clears the TVM values and sets END (P/YR is kept).', 'C ALL: limpa os valores do TVM e põe em END (o P/YR fica).', 'C ALL: borra los valores TVM y pone END (P/YR se mantiene).', 'C ALL: TVM 값을 지우고 END로 설정해요(P/YR은 그대로예요).'), display: (0, exports.disp)(0, lang) });
    out.push({ keys: `${py} o:PMT`, say: tx(lang, `P/YR = ${pyText}.`, `P/YR = ${pyText}.`, `P/YR = ${pyText}.`, `P/YR = ${pyText}.`), display: (0, exports.disp)(py, lang) });
    if (s.begin)
        out.push({ keys: 'o:MAR', say: tx(lang, 'BEG/END: BEGIN shows, payments at the start of each period.', 'BEG/END: aparece BEGIN, pagamentos no início de cada período.', 'BEG/END: aparece BEGIN, pagos al inicio de cada periodo.', 'BEG/END: BEGIN이 보이고, 매 기간 초에 상환해요.'), display: null, same: true });
    for (const v of known) {
        if (v === 'n')
            out.push({ keys: `${typed(t.n)} N`, say: say.n, display: (0, exports.disp)(t.n, lang) });
        else if (v === 'rate')
            out.push({ keys: `${typed(s.rate)} I/YR`, say: s.ratePer === 'year' ? tx(lang, 'The yearly rate in percent (the calculator divides by P/YR).', 'A taxa anual em porcentagem (a calculadora divide pelo P/YR).', 'La tasa anual en porcentaje (la calculadora la divide entre P/YR).', '연이율을 %로 입력해요(계산기가 P/YR로 나눠요).') : tx(lang, 'The rate per period in percent.', 'A taxa por período em porcentagem.', 'La tasa por periodo en porcentaje.', '기간당 이자율을 %로 입력해요.'), display: (0, exports.disp)(s.rate, lang) });
        else if (amt(v) !== 0)
            out.push({ keys: signed(amt(v), KEY.hp10bii[v]), say: say[v], display: dsp(amt(v), lang) });
    }
    out.push({ keys: KEY.hp10bii[s.solve], say: solveSay, display: dsp(shown, lang), answer: true });
    if (s.begin)
        out.push({ keys: 'o:MAR', say: tx(lang, 'Back to END for the next problem.', 'Volta para END para a próxima conta.', 'Vuelve a END para el siguiente problema.', '다음 문제를 위해 END로 돌아가요.'), display: null, same: true });
    return out;
}
function answerDisplay(calc, s, lang) {
    return tvmSteps(calc, s, lang).find((x) => x.answer).display;
}
function tvmIssues(s) {
    const t = (0, exports.tvmOf)(s), out = [];
    if (s.solve !== 'n' && (!Number.isInteger(Math.round(t.n * 1e9) / 1e9) || t.n < 1))
        out.push('n-int');
    if (t.n > 9999)
        out.push('n-range');
    const v = tvmSolve(t, s.solve);
    if (!isFinite(v))
        out.push('nosol');
    return out;
}
function tvmMistakes(calc, s) {
    const out = [];
    const nPay = (0, exports.tvmOf)(s).n;
    if (s.solve !== 'rate') {
        const py = (0, exports.pyOf)(s);
        let wrong;
        if (calc === 'baii')
            wrong = py !== 1 ? Object.assign(Object.assign({}, s), { ratePer: 'period' }) : Object.assign(Object.assign({}, s), { ratePer: 'year', ppy: 12, nUnit: 'pay', n: nPay });
        else if (calc === 'hp12c')
            wrong = py !== 1 ? Object.assign(Object.assign({}, s), { ratePer: 'period' }) : undefined;
        else
            wrong = py !== 12 ? Object.assign(Object.assign({}, s), { ratePer: 'year', ppy: 12, nUnit: 'pay', n: nPay }) : Object.assign(Object.assign({}, s), { ratePer: 'period' });
        if (wrong)
            out.push({ id: 'py', state: wrong });
    }
    out.push({ id: 'timing', state: Object.assign(Object.assign({}, s), { begin: !s.begin }) });
    if (s.solve !== 'n' && s.ppy > 1 && nPay % s.ppy === 0)
        out.push({ id: 'years', state: Object.assign(Object.assign({}, s), { nUnit: 'pay', n: nPay / s.ppy }) });
    const right = answerDisplay(calc, s, 'en');
    return out.filter((m) => { const d = answerDisplay(calc, m.state, 'en'); return d !== null && d !== right; });
}
exports.MAX_GROUPS = 20;
exports.MAX_COUNT = 99;
const expand = (s) => [s.cf0, ...s.flows.flatMap((f) => Array(f.k).fill(f.a))];
exports.expand = expand;
const npvAt = (r, cfs) => cfs.reduce((sum, c, t) => sum + c / (1 + r) ** t, 0);
exports.npvAt = npvAt;
const signChanges = (cfs) => {
    let n = 0, last = 0;
    for (const c of cfs) {
        if (c === 0)
            continue;
        if (last && Math.sign(c) !== last)
            n++;
        last = Math.sign(c);
    }
    return n;
};
exports.signChanges = signChanges;
function irrOf(cfs) {
    if ((0, exports.signChanges)(cfs) !== 1)
        return NaN;
    const f = (r) => (0, exports.npvAt)(r, cfs);
    let lo = -0.9999, hi = 1;
    while (f(lo) * f(hi) > 0 && hi < 1e6)
        hi *= 2;
    if (f(lo) * f(hi) > 0)
        return NaN;
    for (let it = 0; it < 300; it++) {
        const m = (lo + hi) / 2;
        if (f(lo) * f(m) <= 0)
            hi = m;
        else
            lo = m;
    }
    return (lo + hi) / 2;
}
function payback(cfs, r = 0) {
    const d = cfs.map((c, t) => c / (1 + r) ** t);
    let sum = d[0];
    if (sum >= 0)
        return 0;
    for (let t = 1; t < d.length; t++) {
        if (sum + d[t] >= 0 && d[t] > 0)
            return t - 1 + -sum / d[t];
        sum += d[t];
    }
    return NaN;
}
function npvSteps(calc, s, lang, o = {}) {
    var _a;
    const cfs = (0, exports.expand)(s), r = s.rate / 100;
    const rr = o.skipPyr ? r / o.skipPyr : r;
    const npv = (0, exports.npvAt)(rr, cfs), irr = irrOf(cfs);
    const irrShown = irr * 100 * ((_a = o.skipPyr) !== null && _a !== void 0 ? _a : 1);
    const out = [];
    const two = (j) => String(j).padStart(2, '0');
    const cf0say = tx(lang, `CF0, today${s.cf0 < 0 ? ': negative, money that goes out' : ''}.`, `CF0, hoje${s.cf0 < 0 ? ': negativo, dinheiro que sai' : ''}.`, `CF0, hoy${s.cf0 < 0 ? ': negativo, dinero que sale' : ''}.`, `CF0, 오늘${s.cf0 < 0 ? ': 음수, 나가는 돈' : ''}.`);
    const flowSay = (j, f) => {
        const first = 1 + s.flows.slice(0, j - 1).reduce((x, g) => x + g.k, 0), last = first + f.k - 1;
        return f.k === 1 ? tx(lang, `Period ${first}.`, `Período ${first}.`, `Periodo ${first}.`, `${first}기.`) : tx(lang, `Periods ${first} to ${last}.`, `Períodos ${first} a ${last}.`, `Periodos ${first} a ${last}.`, `${first}~${last}기.`);
    };
    const countSay = (f) => (f.k === 1 ? tx(lang, 'It happens once.', 'Acontece uma vez.', 'Ocurre una vez.', '한 번 있어요.') : tx(lang, `It happens ${f.k} times in a row.`, `Acontece ${f.k} vezes seguidas.`, `Ocurre ${f.k} veces seguidas.`, `${f.k}번 연속이에요.`));
    const irrSay = tx(lang, 'IRR in percent per period.', 'TIR em porcentagem por período.', 'TIR en porcentaje por periodo.', 'IRR, 기간당 %예요.');
    const irrOk = (0, exports.irrShowable)(irr) && (0, exports.shows)(irrShown);
    if (calc === 'baii') {
        out.push({ keys: 'CF s:CE_C', say: tx(lang, 'Cash-flow worksheet, then CLR WORK to erase old flows.', 'Planilha de fluxo de caixa e CLR WORK para apagar fluxos antigos.', 'Hoja de trabajo de flujo de caja y luego CLR WORK para borrar flujos anteriores.', '현금 흐름 워크시트를 열고 CLR WORK로 이전 흐름을 지워요.'), display: `CFo= ${(0, exports.disp)(0, lang)}` });
        out.push({ keys: `${typed(s.cf0)}${s.cf0 < 0 ? ' CHS' : ''} ENTER`, say: cf0say, display: `CFo= ${(0, exports.disp)(s.cf0, lang)}` });
        s.flows.forEach((f, j) => {
            out.push({ keys: `DOWN ${typed(f.a)}${f.a < 0 ? ' CHS' : ''} ENTER`, say: flowSay(j + 1, f), display: `C${two(j + 1)}= ${(0, exports.disp)(f.a, lang)}` });
            out.push({ keys: f.k === 1 ? 'DOWN' : `DOWN ${f.k} ENTER`, say: countSay(f), display: `F${two(j + 1)}= ${(0, exports.disp)(f.k, lang)}` });
        });
        out.push({ keys: `NPV ${typed(s.rate)} ENTER`, say: tx(lang, 'NPV worksheet: the discount rate I, in percent per period.', 'Planilha NPV: a taxa de desconto I, em porcentagem por período.', 'Hoja de trabajo NPV: la tasa de descuento I, en porcentaje por periodo.', 'NPV 워크시트: 할인율 I를 기간당 %로 입력해요.'), display: `I= ${(0, exports.disp)(s.rate, lang)}` });
        out.push({ keys: 'DOWN CPT', say: tx(lang, 'NPV.', 'VPL (NPV).', 'NPV.', 'NPV예요.'), display: dsp(npv, lang, 'NPV= ') });
        out.push({ keys: 'IRR CPT', say: irrSay, display: irrOk ? `IRR= ${(0, exports.disp)(irrShown, lang)}` : null });
        return out;
    }
    if (calc === 'hp12c') {
        out.push({ keys: 'f:CLX', say: tx(lang, 'CLEAR REG: erase old cash flows and registers.', 'CLEAR REG: apaga fluxos e registros antigos.', 'CLEAR REG: borra flujos y registros anteriores.', 'CLEAR REG: 이전 현금 흐름과 레지스터를 지워요.'), display: (0, exports.disp)(0, lang) });
        out.push({ keys: `${typed(s.cf0)}${s.cf0 < 0 ? ' CHS' : ''} g:PV`, say: cf0say, display: (0, exports.disp)(s.cf0, lang) });
        s.flows.forEach((f, j) => {
            out.push({ keys: `${typed(f.a)}${f.a < 0 ? ' CHS' : ''} g:PMT`, say: flowSay(j + 1, f), display: (0, exports.disp)(f.a, lang) });
            if (f.k > 1)
                out.push({ keys: `${f.k} g:FV`, say: tx(lang, `Nj: ${countSay(f)}`, `Nj: ${countSay(f)}`, `Nj: ${countSay(f)}`, `Nj: ${countSay(f)}`), display: (0, exports.disp)(f.k, lang) });
        });
        out.push({ keys: `${typed(s.rate)} I`, say: tx(lang, 'The discount rate in percent per period.', 'A taxa de desconto em porcentagem por período.', 'La tasa de descuento en porcentaje por periodo.', '할인율을 기간당 %로 입력해요.'), display: (0, exports.disp)(s.rate, lang) });
        out.push({ keys: 'f:PV', say: tx(lang, 'NPV.', 'VPL (NPV).', 'NPV.', 'NPV예요.'), display: dsp(npv, lang) });
        out.push({ keys: 'f:FV', say: irrSay, display: irrOk ? (0, exports.disp)(irrShown, lang) : null });
        return out;
    }
    out.push({ keys: 'o:C', say: tx(lang, 'C ALL: clears old cash flows.', 'C ALL: apaga fluxos antigos.', 'C ALL: borra los flujos anteriores.', 'C ALL: 이전 현금 흐름을 지워요.'), display: (0, exports.disp)(0, lang) });
    if (!o.skipPyr)
        out.push({ keys: '1 o:PMT', say: tx(lang, 'P/YR = 1: one cash flow per period, so IRR/YR is the rate per period.', 'P/YR = 1: um fluxo por período, e o IRR/YR é a taxa por período.', 'P/YR = 1: un flujo por periodo, así que IRR/YR es la tasa por periodo.', 'P/YR = 1: 기간마다 흐름이 하나라서 IRR/YR이 기간당 이자율이에요.'), display: (0, exports.disp)(1, lang) });
    out.push({ keys: `${typed(s.cf0)}${s.cf0 < 0 ? ' CHS' : ''} CFJ`, say: cf0say, display: (0, exports.disp)(s.cf0, lang) });
    s.flows.forEach((f, j) => {
        out.push({ keys: `${typed(f.a)}${f.a < 0 ? ' CHS' : ''} CFJ`, say: flowSay(j + 1, f), display: (0, exports.disp)(f.a, lang) });
        if (f.k > 1)
            out.push({ keys: `${f.k} o:CFJ`, say: tx(lang, `Nj: ${countSay(f)}`, `Nj: ${countSay(f)}`, `Nj: ${countSay(f)}`, `Nj: ${countSay(f)}`), display: (0, exports.disp)(f.k, lang) });
    });
    out.push({ keys: `${typed(s.rate)} I/YR`, say: tx(lang, 'The discount rate in percent per period.', 'A taxa de desconto em porcentagem por período.', 'La tasa de descuento en porcentaje por periodo.', '할인율을 기간당 %로 입력해요.'), display: (0, exports.disp)(s.rate, lang) });
    out.push({ keys: 'o:PRC', say: tx(lang, 'NPV.', 'VPL (NPV).', 'NPV.', 'NPV예요.'), display: dsp(npv, lang) });
    out.push({ keys: 'o:CST', say: tx(lang, 'IRR/YR: with P/YR = 1, the IRR per period.', 'IRR/YR: com P/YR = 1, a TIR por período.', 'IRR/YR: con P/YR = 1, la TIR por periodo.', 'IRR/YR: P/YR = 1이므로 기간당 IRR이에요.'), display: irrOk ? (0, exports.disp)(irrShown, lang) : null });
    return out;
}
function npvMistakes(calc, s, lang) {
    const out = [];
    const last = (st) => ({ npv: st[st.length - 2].display, irr: st[st.length - 1].display });
    const right = last(npvSteps(calc, s, lang));
    if (s.cf0 < 0)
        out.push(Object.assign({ id: 'cf0-sign' }, last(npvSteps(calc, Object.assign(Object.assign({}, s), { cf0: -s.cf0 }), lang))));
    if (s.flows.some((f) => f.k > 1))
        out.push(Object.assign({ id: 'counts' }, last(npvSteps(calc, Object.assign(Object.assign({}, s), { flows: s.flows.map((f) => (Object.assign(Object.assign({}, f), { k: 1 }))) }), lang))));
    if (calc === 'hp10bii')
        out.push(Object.assign({ id: 'pyr' }, last(npvSteps(calc, s, lang, { skipPyr: 12 }))));
    return out.filter((m) => m.npv !== null && m.npv !== right.npv);
}
const excelNpvTrap = (s) => (0, exports.npvAt)(s.rate / 100, (0, exports.expand)(s)) / (1 + s.rate / 100);
exports.excelNpvTrap = excelNpvTrap;
const amortN = (s) => (s.nUnit === 'year' ? s.n * 12 : s.n);
exports.amortN = amortN;
const amortI = (s) => (s.ratePer === 'year' ? s.rate / 1200 : s.rate / 100);
exports.amortI = amortI;
const r2 = (x) => Number(fixed(x, 2));
function schedule(s, sys = s.sys) {
    const n = (0, exports.amortN)(s), i = (0, exports.amortI)(s), rows = [];
    let bal = s.pv;
    const level = r2(Math.abs(i) < 1e-12 ? s.pv / n : s.pv * i / (1 - (1 + i) ** -n));
    for (let k = 1; k <= n; k++) {
        const int = r2(bal * i);
        let prin = sys === 'price' ? r2(level - int) : r2(bal - r2(s.pv * (n - k) / n));
        if (k === n)
            prin = r2(bal);
        bal = r2(bal - prin);
        rows.push({ k, pay: r2(prin + int), int, prin, bal });
    }
    return rows;
}
const totals = (rows) => {
    var _a, _b, _c, _d;
    return ({
        paid: r2(rows.reduce((x, r) => x + r.pay, 0)), int: r2(rows.reduce((x, r) => x + r.int, 0)),
        first: (_b = (_a = rows[0]) === null || _a === void 0 ? void 0 : _a.pay) !== null && _b !== void 0 ? _b : 0, last: (_d = (_c = rows[rows.length - 1]) === null || _c === void 0 ? void 0 : _c.pay) !== null && _d !== void 0 ? _d : 0,
    });
};
exports.totals = totals;
function calcAmort(s, from, to) {
    const i = (0, exports.amortI)(s), n = (0, exports.amortN)(s);
    const pmt = r2(Math.abs(i) < 1e-12 ? s.pv / n : s.pv * i / (1 - (1 + i) ** -n));
    let bal = s.pv, int = 0, prin = 0, intBefore = 0;
    for (let k = 1; k <= to; k++) {
        const ik = r2(bal * i), pk = pmt - ik;
        bal = bal - pk;
        if (k >= from) {
            int += ik;
            prin += pk;
        }
        else
            intBefore += ik;
    }
    return { pmt, int: -int, prin: -prin, bal, intBefore: -intBefore };
}
const tvmForAmort = (s) => ({
    kind: 'loan', solve: 'pmt', n: s.n, nUnit: s.nUnit, rate: s.rate, ratePer: s.ratePer, pv: s.pv, pmt: 0, fv: 0, ppy: 12, begin: false,
});
function priceSteps(calc, s, lang) {
    const out = tvmSteps(calc, tvmForAmort(s), lang);
    const { from: a, to: b } = s;
    const m = calcAmort(s, a, b);
    const range = a === b ? tx(lang, `payment ${a}`, `parcela ${a}`, `el pago ${a}`, `${a}회차`) : tx(lang, `payments ${a} to ${b}`, `parcelas ${a} a ${b}`, `los pagos ${a} a ${b}`, `${a}~${b}회차`);
    if (calc === 'baii') {
        out.push({ keys: `s:PV ${a} ENTER`, say: tx(lang, 'AMORT worksheet: P1, the first payment of the range.', 'Planilha AMORT: P1, a primeira parcela do intervalo.', 'Hoja de trabajo AMORT: P1, el primer pago del rango.', 'AMORT 워크시트: P1, 구간의 첫 회차예요.'), display: `P1= ${(0, exports.disp)(a, lang)}` });
        out.push({ keys: `DOWN ${b} ENTER`, say: tx(lang, 'P2, the last payment of the range.', 'P2, a última parcela do intervalo.', 'P2, el último pago del rango.', 'P2, 구간의 마지막 회차예요.'), display: `P2= ${(0, exports.disp)(b, lang)}` });
        out.push({ keys: 'DOWN', say: tx(lang, `Balance after payment ${b}.`, `Saldo devedor depois da parcela ${b}.`, `Saldo después del pago ${b}.`, `${b}회차 후 잔액이에요.`), display: `BAL= ${(0, exports.disp)(m.bal, lang)}` });
        out.push({ keys: 'DOWN', say: tx(lang, `Principal repaid in ${range}.`, `Amortização (principal) em ${range}.`, `Capital pagado en ${range}.`, `${range}에 갚은 원금이에요.`), display: `PRN= ${(0, exports.disp)(m.prin, lang)}` });
        out.push({ keys: 'DOWN', say: tx(lang, `Interest paid in ${range}.`, `Juros pagos em ${range}.`, `Interés pagado en ${range}.`, `${range}에 낸 이자예요.`), display: `INT= ${(0, exports.disp)(m.int, lang)}` });
        return out;
    }
    if (calc === 'hp12c') {
        if (a > 1)
            out.push({ keys: `${a - 1} f:N`, say: tx(lang, `AMORT: payments 1 to ${a - 1} first (AMORT always continues from the last payment amortized).`, `AMORT: primeiro as parcelas 1 a ${a - 1} (o AMORT sempre continua de onde parou).`, `AMORT: primero los pagos 1 a ${a - 1} (AMORT siempre sigue desde el último pago amortizado).`, `AMORT: 먼저 1~${a - 1}회차를 상각해요(AMORT는 항상 마지막으로 상각한 회차 다음부터 이어 가요).`), display: (0, exports.disp)(m.intBefore, lang) });
        out.push({ keys: `${b - a + 1} f:N`, say: tx(lang, `AMORT: interest paid in ${range}.`, `AMORT: juros pagos em ${range}.`, `AMORT: interés pagado en ${range}.`, `AMORT: ${range}에 낸 이자예요.`), display: (0, exports.disp)(m.int, lang) });
        out.push({ keys: 'XY', say: tx(lang, `x≷y: principal repaid in ${range}.`, `x≷y: amortização (principal) em ${range}.`, `x≷y: capital pagado en ${range}.`, `x≷y: ${range}에 갚은 원금이에요.`), display: (0, exports.disp)(m.prin, lang) });
        out.push({ keys: 'RCL PV', say: tx(lang, `RCL PV: the balance after payment ${b}.`, `RCL PV: o saldo devedor depois da parcela ${b}.`, `RCL PV: el saldo después del pago ${b}.`, `RCL PV: ${b}회차 후 잔액이에요.`), display: (0, exports.disp)(m.bal, lang) });
        return out;
    }
    out.push({ keys: `${a} INPUT ${b} o:FV`, say: tx(lang, `AMORT for ${range}.`, `AMORT das ${range}.`, `AMORT de ${range}.`, `${range} AMORT.`), display: `${a}- ${b}` });
    out.push({ keys: 'EQ', say: tx(lang, `Principal repaid in ${range}.`, `Amortização (principal) em ${range}.`, `Capital pagado en ${range}.`, `${range}에 갚은 원금이에요.`), display: (0, exports.disp)(m.prin, lang) });
    out.push({ keys: 'EQ', say: tx(lang, `Interest paid in ${range}.`, `Juros pagos em ${range}.`, `Interés pagado en ${range}.`, `${range}에 낸 이자예요.`), display: (0, exports.disp)(m.int, lang) });
    out.push({ keys: 'EQ', say: tx(lang, `Balance after payment ${b}.`, `Saldo devedor depois da parcela ${b}.`, `Saldo después del pago ${b}.`, `${b}회차 후 잔액이에요.`), display: (0, exports.disp)(m.bal, lang) });
    return out;
}
function sacSteps(calc, s, lang, k = s.from) {
    const n = (0, exports.amortN)(s), p = exports.PRECISION[calc];
    const a = sig(s.pv / n, p), prod = sig(a * (k - 1), p), bal = k > 1 ? sig(s.pv - prod, p) : s.pv;
    const rate = s.ratePer === 'year' ? (calc === 'hp12c' ? sig(s.rate / 12, p) : s.rate) : s.rate;
    const int = calc === 'hp12c' ? sig(bal * rate, p) / 100 : sig(sig(bal * rate, p) / (s.ratePer === 'year' ? 1200 : 100), p);
    const pay = sig(a + int, p);
    const rateKeys = s.ratePer === 'year' ? `${typed(s.rate)} ENTER 12 DIV` : typed(s.rate);
    const out = [];
    const sayA = tx(lang, 'Principal per month: the loan ÷ the number of payments.', 'Amortização mensal: o valor financiado ÷ o número de parcelas.', 'Capital por mes: el préstamo ÷ el número de pagos.', '월 원금: 대출금 ÷ 상환 횟수.');
    const sayStore = tx(lang, 'Keep it in memory 1.', 'Guarda na memória 1.', 'Guárdalo en la memoria 1.', '메모리 1에 저장해요.');
    const sayBal = tx(lang, `Balance before payment ${k}: the loan minus ${k - 1} principal payments.`, `Saldo antes da parcela ${k}: o valor financiado menos ${k - 1} amortizações.`, `Saldo antes del pago ${k}: el préstamo menos ${k - 1} pagos de capital.`, `${k}회차 전 잔액: 대출금에서 원금 상환 ${k - 1}회분을 빼요.`);
    const sayInt = tx(lang, `Interest of payment ${k}: the balance times the monthly rate.`, `Juros da parcela ${k}: o saldo vezes a taxa mensal.`, `Interés del pago ${k}: el saldo por la tasa mensual.`, `${k}회차 이자: 잔액 × 월 이자율.`);
    const sayPay = tx(lang, `Payment ${k}: principal + interest.`, `Parcela ${k}: amortização + juros.`, `Pago ${k}: capital + interés.`, `${k}회차 상환액: 원금 + 이자.`);
    if (calc === 'hp12c') {
        out.push({ keys: `${typed(s.pv)} ENTER ${n} DIV`, say: sayA, display: (0, exports.disp)(a, lang) });
        out.push({ keys: 'STO 1', say: sayStore, display: (0, exports.disp)(a, lang) });
        if (k > 1) {
            out.push({ keys: `${k - 1} TIMES`, say: tx(lang, `${k - 1} principal payments.`, `${k - 1} amortizações.`, `${k - 1} pagos de capital.`, `원금 상환 ${k - 1}회분.`), display: (0, exports.disp)(prod, lang) });
            out.push({ keys: `CHS ${typed(s.pv)} PLUS`, say: sayBal, display: (0, exports.disp)(bal, lang) });
        }
        else
            out.push({ keys: typed(s.pv), say: tx(lang, 'Balance before payment 1: the whole loan.', 'Saldo antes da parcela 1: o valor financiado inteiro.', 'Saldo antes del pago 1: todo el préstamo.', '1회차 전 잔액: 대출금 전체.'), display: (0, exports.disp)(s.pv, lang) });
        out.push({ keys: `${rateKeys} PCT`, say: sayInt, display: (0, exports.disp)(int, lang) });
        out.push({ keys: 'RCL 1 PLUS', say: sayPay, display: (0, exports.disp)(pay, lang) });
        return out;
    }
    const sto = calc === 'baii' ? 'STO 1' : 'o:RCL 1';
    const div = s.ratePer === 'year' ? 1200 : 100;
    out.push({ keys: `${typed(s.pv)} DIV ${n} EQ`, say: sayA, display: (0, exports.disp)(a, lang) });
    out.push({ keys: sto, say: sayStore, display: (0, exports.disp)(a, lang) });
    if (k > 1) {
        out.push({ keys: `TIMES ${k - 1} EQ`, say: tx(lang, `${k - 1} principal payments.`, `${k - 1} amortizações.`, `${k - 1} pagos de capital.`, `원금 상환 ${k - 1}회분.`), display: (0, exports.disp)(prod, lang) });
        out.push({ keys: `CHS PLUS ${typed(s.pv)} EQ`, say: sayBal, display: (0, exports.disp)(bal, lang) });
        out.push({ keys: `TIMES ${typed(s.rate)} DIV ${div} EQ`, say: sayInt, display: (0, exports.disp)(int, lang) });
    }
    else
        out.push({ keys: `${typed(s.pv)} TIMES ${typed(s.rate)} DIV ${div} EQ`, say: sayInt, display: (0, exports.disp)(int, lang) });
    out.push({ keys: 'PLUS RCL 1 EQ', say: sayPay, display: (0, exports.disp)(pay, lang) });
    return out;
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
exports.esc = esc;
const isNumTok = (t) => /^[0-9.]+$/.test(t);
function keysHtml(cfg, calc, keys) {
    return `<span class="keys">${keys.split(/\s+/).filter(Boolean).map((t) => {
        var _a;
        if (isNumTok(t))
            return `<span class="num">${(0, exports.esc)((0, exports.comma)(cfg.lang) ? t.replace('.', ',') : t)}</span>`;
        const c = (_a = cfg.caps[calc]) === null || _a === void 0 ? void 0 : _a[t];
        if (!c)
            throw new Error(`no key cap for ${calc} ${t}`);
        return c;
    }).join('')}</span>`;
}
const lcd = (d, lang, same = false) => (d !== null ? `<span class="lcd">${(0, exports.esc)(d)}</span>` : same ? `<span class="nochg">${tx(lang, 'no change', 'não muda', 'sin cambio', '변화 없음')}</span>` : '<span class="nochg">—</span>');
const W = {
    step: { en: 'Step', pt: 'Passo', es: 'Paso', ko: '단계' }, keys: { en: 'Keys', pt: 'Teclas', es: 'Teclas', ko: '키' }, display: { en: 'Display shows', pt: 'Mostrador', es: 'Pantalla', ko: '디스플레이' }, what: { en: 'What it does', pt: 'O que faz', es: 'Qué hace', ko: '설명' },
    keysFor: { en: 'Keys for these numbers on the', pt: 'Teclas para estes números na', es: 'Teclas para estos números en la', ko: '이 숫자를 위한 키:' },
    cta: { en: 'Press these keys on your phone: {app}, free on Android', pt: 'Repita estas teclas no celular: {app}, grátis para Android', es: 'Pulsa estas teclas en tu celular: {app}, gratis para Android', ko: '휴대폰에서 이 키를 눌러 보세요: {app}, Android 무료' },
    ctaBtn: { en: 'Open in Google Play', pt: 'Abrir no Google Play', es: 'Abrir en Google Play', ko: 'Google Play에서 열기' },
    ctaMore: { en: 'About the app', pt: 'Sobre o app', es: 'Sobre la app', ko: '앱 소개' },
    qr: { en: 'Scan to open on your phone', pt: 'Aponte a câmera do celular', es: 'Escanea para abrirlo en tu celular', ko: '휴대폰 카메라로 스캔하세요' },
    wrongTitle: { en: 'Your calculator shows something else?', pt: 'A sua calculadora mostra outro número?', es: '¿Tu calculadora muestra otra cosa?', ko: '내 계산기에는 다른 값이 나오나요?' },
    wrongIntro: { en: 'Each of these comes from keying these same numbers with one thing wrong:', pt: 'Cada um destes sai destes mesmos números com uma coisa errada:', es: 'Cada uno de estos sale de teclear estos mismos números con un detalle mal:', ko: '아래 값은 모두 같은 숫자를 넣으면서 한 가지만 틀렸을 때 나와요:' },
    youSee: { en: 'You see', pt: 'Você vê', es: 'Ves', ko: '보이는 값' }, why: { en: 'Why', pt: 'Por quê', es: 'Por qué', ko: '원인' },
    share: { en: 'Copy a link to these numbers', pt: 'Copiar o link com estes números', es: 'Copiar un enlace con estos números', ko: '이 숫자로 링크 복사' }, copied: { en: 'Link copied', pt: 'Link copiado', es: 'Enlace copiado', ko: '링크를 복사했어요' },
    csv: { en: 'Download the table (CSV)', pt: 'Baixar a tabela (CSV)', es: 'Descargar la tabla (CSV)', ko: '표 내려받기(CSV)' },
    noCalc: { en: 'Fix the highlighted field to see the answer.', pt: 'Corrija o campo destacado para ver a resposta.', es: 'Corrige el campo marcado para ver la respuesta.', ko: '표시된 칸을 고치면 답이 보여요.' },
    csvName: { en: 'amortization-schedule.csv', pt: 'planilha-financiamento.csv', es: 'tabla-de-amortizacion.csv', ko: 'amortization-schedule.csv' },
};
const w = (k, lang) => W[k][lang];
exports.toolWord = w;
function stepsTable(cfg, calc, steps) {
    const L = cfg.lang;
    const rows = steps.map((s, i) => `<tr><td class="n">${i + 1}</td><td>${keysHtml(cfg, calc, s.keys)}</td><td>${lcd(s.display, L, s.same)}</td><td>${(0, exports.esc)(s.say)}</td></tr>`).join('');
    return `<div class="tw"><table class="steps"><thead><tr><th>${w('step', L)}</th><th>${w('keys', L)}</th><th>${w('display', L)}</th><th>${w('what', L)}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function calcPicker(cfg, calc) {
    if (cfg.fixed)
        return '';
    const opts = exports.CALC_IDS.map((c) => `<label class="chip"><input type="radio" name="calc" value="${c}"${c === calc ? ' checked' : ''}><span>${exports.CALC_NAME[c]}</span></label>`).join('');
    return `<div class="seg" role="radiogroup" aria-label="${L(cfg, 'Calculator', 'Calculadora', 'Calculadora', '계산기')}">${opts}</div>`;
}
const L = (cfg, en, pt, es, ko) => ({ en, pt, es, ko })[cfg.lang];
function keysPanel(cfg, calc, steps, extra = '') {
    if (cfg.keysOnEdit)
        return `<section class="keyspanel"><p class="note">${(0, exports.esc)(L(cfg, `Change any number above: the keys for your numbers on the ${exports.CALC_NAME[calc]}, with the display after each step, appear here.`, `Mude qualquer número acima: as teclas para os seus números na ${exports.CALC_NAME[calc]}, com o visor a cada passo, aparecem aqui.`, `Cambia cualquier número de arriba: aquí aparecen las teclas para tus números en la ${exports.CALC_NAME[calc]}, con la pantalla después de cada paso.`, `위의 숫자를 아무거나 바꿔 보세요. ${exports.CALC_NAME[calc]}에서 내 숫자를 계산하는 키가 단계별 디스플레이 값과 함께 여기에 나와요.`))}</p></section>`;
    const app = cfg.apps[calc];
    const qr = cfg.qr[calc];
    const cta = `<aside class="practise tool-cta"><div><p class="hero-h">${(0, exports.esc)(W.cta[cfg.lang].replace('{app}', app.app))}</p>
<p><a class="play" href="${(0, exports.esc)(app.play)}" data-play>${w('ctaBtn', cfg.lang)}</a> <a class="more-link" href="${(0, exports.esc)(app.page)}">${w('ctaMore', cfg.lang)}</a></p><p class="ios" hidden>${L(cfg, 'Available on Android.', 'Disponível para Android.', 'Disponible para Android.', 'Android용이에요.')}</p></div>
${qr ? `<figure class="qr">${qr}<figcaption>${w('qr', cfg.lang)}</figcaption></figure>` : ''}</aside>`;
    return `<section class="keyspanel"><h2 class="kh">${w('keysFor', cfg.lang)} ${exports.CALC_NAME[calc]}</h2>${calcPicker(cfg, calc)}${stepsTable(cfg, calc, steps)}${extra}${cta}</section>`;
}
const card = (label, value, sub = '', main = false) => `<div class="card${main ? ' main' : ''}"><span class="cl">${(0, exports.esc)(label)}</span><span class="cv">${(0, exports.esc)(value)}</span>${sub ? `<span class="cs">${(0, exports.esc)(sub)}</span>` : ''}</div>`;
const VAR_NAME = {
    n: { en: 'Number of payments', pt: 'Número de pagamentos', es: 'Número de pagos', ko: '상환 횟수' },
    rate: { en: 'Interest rate', pt: 'Taxa de juros', es: 'Tasa de interés', ko: '이자율' },
    pv: { en: 'Present value', pt: 'Valor presente', es: 'Valor presente', ko: '현재 가치' },
    pmt: { en: 'Payment', pt: 'Parcela', es: 'Pago', ko: '상환액' },
    fv: { en: 'Future value', pt: 'Valor futuro', es: 'Valor futuro', ko: '미래 가치' },
};
const varName = (v, lang) => VAR_NAME[v][lang];
exports.varName = varName;
const perName = (ppy, lang) => { var _a; return ((_a = { 12: tx(lang, 'month', 'mês', 'mes', '월'), 4: tx(lang, 'quarter', 'trimestre', 'trimestre', '분기'), 2: tx(lang, 'half-year', 'semestre', 'semestre', '반기'), 1: tx(lang, 'year', 'ano', 'año', '년') }[ppy]) !== null && _a !== void 0 ? _a : ''); };
function tvmResults(cfg, s, calc) {
    const lang = cfg.lang, t = (0, exports.tvmOf)(s);
    const issues = tvmIssues(s);
    if (issues.includes('n-int') || issues.includes('n-range'))
        return `<p class="note">${(0, exports.esc)(L(cfg, 'The number of payments must be a whole number from 1 to 9,999 (with "years", years × payments per year).', 'O número de pagamentos deve ser um número inteiro de 1 a 9.999 (em "anos", anos × pagamentos por ano).', 'El número de pagos debe ser un número entero de 1 a 9.999 (con "años", años × pagos por año).', '상환 횟수는 1에서 9,999 사이의 정수여야 해요("년"이면 연수 × 연간 상환 횟수).'))}</p>`;
    if (issues.includes('nosol'))
        return `<p class="note">${(0, exports.esc)(L(cfg, 'These numbers have no solution: check that money goes in both directions (for a loan, the loan is received and the payments are paid; for savings, the deposits go in and the future value comes out). The calculator would show an error here.', 'Estes números não têm solução: confira se o dinheiro vai nos dois sentidos (num financiamento, o valor é recebido e as parcelas são pagas; numa aplicação, os depósitos entram e o valor futuro sai). A calculadora mostraria um erro.', 'Estos números no tienen solución: revisa que el dinero vaya en los dos sentidos (en un préstamo, el préstamo se recibe y los pagos se pagan; en un ahorro, los aportes entran y el valor futuro sale). La calculadora mostraría un error aquí.', '이 숫자로는 답이 없어요. 돈이 양쪽 방향으로 움직이는지 확인하세요(대출이면 대출금을 받고 상환액을 내요. 저축이면 적립금을 넣고 미래 가치를 받아요). 계산기라면 여기서 에러가 나와요.'))}</p>`;
    const v = tvmSolve(t, s.solve);
    const sgn = s.solve === 'n' || s.solve === 'rate' ? 1 : SIGN[s.kind][s.solve];
    const cards = [];
    const per = perName(s.ppy, lang);
    let headline, sub = '';
    if (s.solve === 'rate') {
        const iy = v * 100 * s.ppy, eff = ((1 + v) ** s.ppy - 1) * 100;
        headline = `${(0, exports.money)(v * 100, lang, 4)}% ${tx(lang, 'per', 'ao', 'por', '/')} ${per}`;
        sub = s.ppy > 1 ? tx(lang, `${(0, exports.money)(iy, lang, 4)}% a year (nominal), ${(0, exports.money)(eff, lang, 4)}% effective`, `${(0, exports.money)(iy, lang, 4)}% ao ano (nominal), ${(0, exports.money)(eff, lang, 4)}% efetiva`, `${(0, exports.money)(iy, lang, 4)}% al año (nominal), ${(0, exports.money)(eff, lang, 4)}% efectiva`, `연 ${(0, exports.money)(iy, lang, 4)}%(명목), 실효 ${(0, exports.money)(eff, lang, 4)}%`) : '';
    }
    else if (s.solve === 'n') {
        headline = `${(0, exports.money)(v, lang, 2)} ${tx(lang, 'payments', 'pagamentos', 'pagos', '회')}`;
        sub = s.ppy > 1 ? tx(lang, `${(0, exports.money)(v / s.ppy, lang, 2)} years`, `${(0, exports.money)(v / s.ppy, lang, 2)} anos`, `${(0, exports.money)(v / s.ppy, lang, 2)} años`, `${(0, exports.money)(v / s.ppy, lang, 2)}년`) : '';
    }
    else
        headline = (0, exports.money)(v * sgn, lang);
    cards.push(card((0, exports.varName)(s.solve, lang), headline, sub, true));
    const pmt = s.solve === 'pmt' ? v : t.pmt, n = s.solve === 'n' ? v : t.n;
    if (pmt !== 0 && s.solve !== 'rate') {
        const totalPay = Math.abs(pmt) * n;
        cards.push(card(tx(lang, 'Total of the payments', 'Soma das parcelas', 'Total de los pagos', '상환액 합계'), (0, exports.money)(totalPay, lang)));
        if (s.kind === 'loan') {
            const pv = s.solve === 'pv' ? v : t.pv, fv = s.solve === 'fv' ? v : t.fv;
            cards.push(card(tx(lang, 'Total interest', 'Total de juros', 'Interés total', '총이자'), (0, exports.money)(totalPay + Math.abs(fv) - Math.abs(pv), lang)));
        }
        else {
            const pv = s.solve === 'pv' ? v : t.pv, fv = s.solve === 'fv' ? v : t.fv;
            cards.push(card(tx(lang, 'Interest earned', 'Juros ganhos', 'Interés ganado', '받은 이자'), (0, exports.money)(Math.abs(fv) - totalPay - Math.abs(pv), lang)));
        }
    }
    if (s.solve !== 'rate' && s.ppy > 1) {
        const i = t.i;
        cards.push(card(tx(lang, 'Effective yearly rate', 'Taxa efetiva ao ano', 'Tasa efectiva anual', '실효 연이율'), `${(0, exports.money)(((1 + i) ** s.ppy - 1) * 100, lang, 2)}%`));
    }
    const neg = s.solve !== 'n' && s.solve !== 'rate' && v * sgn < 0;
    const warn = neg ? `<p class="note">${(0, exports.esc)(L(cfg, 'The answer is negative: with these numbers the money flows the other way. Check the Loan / Savings choice.', 'A resposta saiu negativa: com estes números o dinheiro vai no sentido contrário. Confira a escolha Financiamento / Aplicação.', 'La respuesta es negativa: con estos números el dinero va en el sentido contrario. Revisa si elegiste Préstamo o Ahorro.', '답이 음수예요. 이 숫자로는 돈이 반대 방향으로 움직여요. 대출 / 저축 선택을 확인하세요.'))}</p>` : '';
    return `<div class="cards-out">${cards.join('')}</div>${warn}${s.kind === 'save' && s.solve === 'fv' ? growthTable(cfg, s) : ''}${tvmKeys(cfg, s, calc)}`;
}
function growthTable(cfg, s) {
    const lang = cfg.lang, t = (0, exports.tvmOf)(s);
    if (t.n < 2)
        return '';
    const at = (k) => {
        const g = (1 + t.i) ** k, a = Math.abs(t.i) < 1e-12 ? k : (g - 1) / t.i;
        return -(t.pv * g + t.pmt * (1 + (t.b ? t.i : 0)) * a);
    };
    const ks = [];
    for (let k = s.ppy; k < t.n; k += s.ppy)
        ks.push(k);
    ks.push(t.n);
    const rows = ks.map((k) => {
        const inv = Math.abs(t.pv) + Math.abs(t.pmt) * k, bal = at(k);
        return `<tr><td class="n">${(0, exports.money)(k / s.ppy, lang, Number.isInteger(k / s.ppy) ? 0 : 2)}</td><td class="r">${(0, exports.money)(inv, lang)}</td><td class="r">${(0, exports.money)(bal - inv, lang)}</td><td class="r">${(0, exports.money)(bal, lang)}</td></tr>`;
    }).join('');
    return `<details class="sched"><summary>${tx(lang, 'Year by year', 'Ano a ano', 'Año por año', '연도별')}</summary><div class="tw"><table class="num-t"><thead><tr><th>${tx(lang, 'Year', 'Ano', 'Año', '연도')}</th><th>${tx(lang, 'Put in', 'Investido', 'Aportado', '넣은 돈')}</th><th>${tx(lang, 'Interest', 'Juros', 'Interés', '이자')}</th><th>${tx(lang, 'Balance', 'Saldo', 'Saldo', '잔액')}</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
}
function tvmKeys(cfg, s, calc) {
    const lang = cfg.lang;
    const steps = tvmSteps(calc, s, lang);
    const mistakes = tvmMistakes(calc, s);
    const wrongRows = mistakes.map((m) => {
        const shown = answerDisplay(calc, m.state, lang);
        return `<tr><td>${lcd(shown, lang)}</td><td data-l="${w('why', lang)}">${(0, exports.esc)(mistakeText(calc, s, m.id, lang))}</td></tr>`;
    }).join('');
    const wrong = mistakes.length ? `<h3>${w('wrongTitle', lang)}</h3><p>${w('wrongIntro', lang)}</p><div class="tw"><table class="traps"><thead><tr><th>${w('youSee', lang)}</th><th>${w('why', lang)}</th></tr></thead><tbody>${wrongRows}</tbody></table></div>` : '';
    return keysPanel(cfg, calc, steps, wrong);
}
const bondTvm = (b) => ({
    kind: 'bond', solve: b.solve === 'price' ? 'pv' : 'rate', n: b.years, nUnit: 'year', rate: b.ytm, ratePer: 'year',
    pv: b.price, pmt: b.face * b.coupon / 100 / b.freq, fv: b.face, ppy: b.freq, begin: false,
});
exports.bondTvm = bondTvm;
function bondSolve(b) {
    const t = (0, exports.tvmOf)((0, exports.bondTvm)(b));
    return b.solve === 'price' ? -tvmSolve(t, 'pv') : tvmSolve(t, 'rate') * 100 * b.freq;
}
function bondResults(cfg, b, calc) {
    const lang = cfg.lang, s = (0, exports.bondTvm)(b);
    const issues = tvmIssues(s);
    if (issues.includes('n-int') || issues.includes('n-range'))
        return `<p class="note">${(0, exports.esc)(L(cfg, 'Years to maturity must be a whole number of coupon periods (with semiannual coupons, steps of 0.5).', 'O prazo deve ser um número inteiro de períodos de cupom (com cupom semestral, de 0,5 em 0,5 ano).', 'Los años al vencimiento deben ser un número entero de periodos de cupón (con cupones semestrales, de 0,5 en 0,5).', '만기까지 연수는 이표 기간의 정수배여야 해요(반기 이표면 0.5 단위).'))}</p>`;
    const v = bondSolve(b);
    if (!isFinite(v) || v <= 0)
        return `<p class="note">${(0, exports.esc)(L(cfg, 'These numbers have no yield: the price must be positive and below the total of the coupons and the face value.', 'Estes números não têm taxa: o preço deve ser positivo e menor que a soma dos cupons e do valor de face.', 'Estos números no tienen rendimiento: el precio debe ser positivo y menor que el total de los cupones y el valor nominal.', '이 숫자로는 수익률이 없어요. 가격은 양수이고 이표 합계와 액면가를 더한 값보다 작아야 해요.'))}</p>`;
    const price = b.solve === 'price' ? v : b.price, ytm = b.solve === 'ytm' ? v : b.ytm;
    const yearly = b.face * b.coupon / 100;
    const cards = [
        card(b.solve === 'price' ? tx(lang, 'Price', 'Preço', 'Precio', '가격') : tx(lang, 'Yield to maturity', 'Taxa até o vencimento (YTM)', 'Rendimiento al vencimiento', '만기 수익률'), b.solve === 'price' ? (0, exports.money)(v, lang) : `${(0, exports.money)(v, lang, 4)}%`, b.solve === 'price' ? tx(lang, `${(0, exports.money)(v / b.face * 100, lang, 4)} per 100 of face value`, `${(0, exports.money)(v / b.face * 100, lang, 4)} por 100 de valor de face`, `${(0, exports.money)(v / b.face * 100, lang, 4)} por cada 100 de valor nominal`, `액면 100당 ${(0, exports.money)(v / b.face * 100, lang, 4)}`) : tx(lang, `a year, compounded ${b.freq === 2 ? 'semiannually' : 'yearly'}`, `ao ano, capitalizada ${b.freq === 2 ? 'semestralmente' : 'anualmente'}`, `al año, capitalizado ${b.freq === 2 ? 'semestralmente' : 'anualmente'}`, `연, ${b.freq === 2 ? '반기' : '연'} 복리`), true),
        card(tx(lang, 'Current yield', 'Rendimento corrente', 'Rendimiento corriente', '경상 수익률'), `${(0, exports.money)(yearly / price * 100, lang, 4)}%`, tx(lang, 'yearly coupons ÷ price', 'cupons do ano ÷ preço', 'cupones del año ÷ precio', '연 이표 ÷ 가격')),
        card(tx(lang, 'Coupon each period', 'Cupom por período', 'Cupón por periodo', '기간당 이표'), (0, exports.money)(yearly / b.freq, lang)),
        card(tx(lang, 'Trades at', 'Negociado', 'Cotiza', '거래'), Math.abs(price - b.face) < 0.005 ? tx(lang, 'par', 'ao par', 'a la par', '액면가') : price < b.face ? tx(lang, 'a discount', 'com desconto (deságio)', 'con descuento', '할인') : tx(lang, 'a premium', 'com prêmio (ágio)', 'con prima', '할증'), Math.abs(price - b.face) < 0.005 ? '' : tx(lang, `yield ${ytm > b.coupon ? 'above' : 'below'} the coupon rate`, `taxa ${ytm > b.coupon ? 'acima' : 'abaixo'} do cupom`, `rendimiento ${ytm > b.coupon ? 'por encima' : 'por debajo'} de la tasa del cupón`, `수익률이 표면 이율보다 ${ytm > b.coupon ? '높아요' : '낮아요'}`)),
    ];
    return `<div class="cards-out">${cards.join('')}</div>${tvmKeys(cfg, s, calc)}`;
}
function mistakeText(calc, s, id, lang) {
    const py = (0, exports.pyOf)(s);
    if (id === 'timing')
        return s.begin
            ? tx(lang, 'Payments were counted at the end of each period (END). These are at the start: switch to BEGIN.', 'As parcelas foram contadas no fim de cada período (END). Aqui elas são no início: mude para BEGIN.', 'Los pagos se contaron al final de cada periodo (END). Aquí son al inicio: cambia a BEGIN.', '상환을 매 기간 말(END)로 계산했어요. 이 문제는 기간 초예요. BEGIN으로 바꾸세요.')
            : tx(lang, 'BEGIN is still on from an earlier problem: the first payment is counted today. Switch back to END.', 'O BEGIN ficou ligado de uma conta anterior: a primeira parcela conta como paga hoje. Volte para END.', 'BEGIN quedó activado de un problema anterior: el primer pago cuenta como hecho hoy. Vuelve a END.', '이전 문제의 BEGIN이 켜진 채 남아서 첫 회차를 오늘 낸 것으로 계산했어요. END로 돌아가세요.');
    if (id === 'years')
        return tx(lang, 'N was entered in years. N counts payments: years × payments per year.', 'O n foi digitado em anos. O n conta pagamentos: anos × pagamentos por ano.', 'N se escribió en años. N cuenta pagos: años × pagos por año.', 'N을 연수로 입력했어요. N은 상환 횟수예요: 연수 × 연간 상환 횟수.');
    if (calc === 'baii')
        return py !== 1
            ? tx(lang, `P/Y is 1, so the yearly rate was charged on every payment. Set P/Y to ${py}.`, `O P/Y está em 1, e a taxa anual foi cobrada em cada parcela. Ponha o P/Y em ${py}.`, `P/Y está en 1, así que la tasa anual se cobró en cada pago. Pon P/Y en ${py}.`, `P/Y가 1이라서 매 회차에 연이율이 그대로 붙었어요. P/Y를 ${py}로 설정하세요.`)
            : tx(lang, 'P/Y is still 12 from an earlier problem, so the rate was divided by 12. Set P/Y to 1.', 'O P/Y ficou em 12 de uma conta anterior, e a taxa foi dividida por 12. Ponha o P/Y em 1.', 'P/Y quedó en 12 de un problema anterior, así que la tasa se dividió entre 12. Pon P/Y en 1.', '이전 문제의 P/Y 12가 남아서 이자율이 12로 나뉘었어요. P/Y를 1로 설정하세요.');
    if (calc === 'hp12c')
        return tx(lang, `The yearly rate went into i as it is. i is the rate per period: divide by ${s.ppy}${s.ppy === 12 ? ' (g 12÷ does it)' : ''}.`, `A taxa anual entrou direto no i. O i é a taxa por período: divida por ${s.ppy}${s.ppy === 12 ? ' (o g 12÷ faz isso)' : ''}.`, `La tasa anual entró en i tal cual. i es la tasa por periodo: divídela entre ${s.ppy}${s.ppy === 12 ? ' (g 12÷ lo hace)' : ''}.`, `연이율을 i에 그대로 넣었어요. i는 기간당 이자율이에요. ${s.ppy}로 나누세요${s.ppy === 12 ? '(g 12÷가 해 줘요)' : ''}.`);
    return py !== 12
        ? tx(lang, `P/YR is 12 (the factory setting, and C ALL keeps it), so the rate was divided by 12. Set P/YR to ${py}.`, `O P/YR está em 12 (o padrão de fábrica, e o C ALL não muda), e a taxa foi dividida por 12. Ponha o P/YR em ${py}.`, `P/YR está en 12 (el ajuste de fábrica, y C ALL lo mantiene), así que la tasa se dividió entre 12. Pon P/YR en ${py}.`, `P/YR이 12(공장 설정이고 C ALL로도 바뀌지 않아요)라서 이자율이 12로 나뉘었어요. P/YR을 ${py}로 설정하세요.`)
        : tx(lang, 'P/YR is 1 from an earlier problem, so the yearly rate was charged on every payment. Set P/YR to 12.', 'O P/YR ficou em 1 de uma conta anterior, e a taxa anual foi cobrada em cada parcela. Ponha o P/YR em 12.', 'P/YR quedó en 1 de un problema anterior, así que la tasa anual se cobró en cada pago. Pon P/YR en 12.', '이전 문제의 P/YR 1이 남아서 매 회차에 연이율이 그대로 붙었어요. P/YR을 12로 설정하세요.');
}
function npvResults(cfg, s, calc) {
    const lang = cfg.lang, cfs = (0, exports.expand)(s), r = s.rate / 100;
    const npv = (0, exports.npvAt)(r, cfs), irr = irrOf(cfs), changes = (0, exports.signChanges)(cfs);
    const pb = payback(cfs), dpb = payback(cfs, r);
    const inflows = cfs.slice(1).reduce((x, c, t) => x + (c > 0 ? c / (1 + r) ** (t + 1) : 0), 0);
    const pi = s.cf0 < 0 ? (npv - s.cf0) / -s.cf0 : NaN;
    const cards = [
        card(tx(lang, 'NPV', 'VPL', 'NPV', 'NPV'), (0, exports.money)(npv, lang), npv >= 0 ? tx(lang, `≥ 0: the flows earn at least ${nt(s.rate, lang)}% per period`, `≥ 0: os fluxos rendem pelo menos ${nt(s.rate, lang)}% por período`, `≥ 0: los flujos rinden al menos ${nt(s.rate, lang)}% por periodo`, `≥ 0: 흐름의 수익률이 기간당 ${nt(s.rate, lang)}% 이상`) : tx(lang, `< 0: the flows earn less than ${nt(s.rate, lang)}% per period`, `< 0: os fluxos rendem menos de ${nt(s.rate, lang)}% por período`, `< 0: los flujos rinden menos de ${nt(s.rate, lang)}% por periodo`, `< 0: 흐름의 수익률이 기간당 ${nt(s.rate, lang)}% 미만`), true),
        card(tx(lang, 'IRR', 'TIR', 'TIR (IRR)', 'IRR'), isFinite(irr) ? `${(0, exports.money)(irr * 100, lang, 2)}%` : '—', isFinite(irr) ? tx(lang, 'per period', 'por período', 'por periodo', '기간당') : changes === 0 ? tx(lang, 'needs both negative and positive flows', 'precisa de fluxos negativos e positivos', 'necesita flujos negativos y positivos', '음수 흐름과 양수 흐름이 모두 필요해요') : tx(lang, 'the signs change more than once: there may be several IRRs', 'o sinal muda mais de uma vez: pode haver várias TIRs', 'los signos cambian más de una vez: puede haber varias TIR', '부호가 두 번 이상 바뀌어서 IRR이 여러 개일 수 있어요')),
        card(tx(lang, 'Payback', 'Payback', 'Payback', '회수 기간'), isFinite(pb) ? `${(0, exports.money)(pb, lang, 2)} ${tx(lang, 'periods', 'períodos', 'periodos', '기간')}` : '—'),
        card(tx(lang, 'Discounted payback', 'Payback descontado', 'Payback descontado', '할인 회수 기간'), isFinite(dpb) ? `${(0, exports.money)(dpb, lang, 2)} ${tx(lang, 'periods', 'períodos', 'periodos', '기간')}` : '—'),
    ];
    if (isFinite(pi) && inflows > 0)
        cards.push(card(tx(lang, 'Profitability index', 'Índice de lucratividade', 'Índice de rentabilidad', '수익성 지수'), (0, exports.money)(pi, lang, 2)));
    const steps = npvSteps(calc, s, lang);
    const mistakes = npvMistakes(calc, s, lang);
    const text = {
        'cf0-sign': tx(lang, 'CF0 went in positive (the change-sign key was missed), so the investment counts as money received.', 'O CF0 entrou positivo (faltou a tecla de troca de sinal), e o investimento conta como dinheiro recebido.', 'CF0 entró positivo (faltó la tecla de cambio de signo), así que la inversión cuenta como dinero recibido.', 'CF0가 양수로 들어가서(부호 변경 키를 빠뜨림) 투자금이 받은 돈으로 계산됐어요.'),
        counts: tx(lang, 'Each repeated flow was entered once, without its count (Nj / F), so later flows move to earlier periods.', 'Cada fluxo repetido entrou uma vez só, sem a contagem (Nj / F), e os fluxos seguintes mudam de período.', 'Cada flujo repetido se escribió una sola vez, sin su cantidad (Nj / F), así que los flujos siguientes pasan a periodos anteriores.', '반복되는 흐름을 횟수(Nj / F) 없이 한 번만 넣어서 뒤의 흐름이 앞 기간으로 당겨졌어요.'),
        pyr: tx(lang, 'P/YR was left at 12: the rate is divided by 12 for NPV, and IRR/YR comes out 12 times the IRR per period.', 'O P/YR ficou em 12: a taxa é dividida por 12 no VPL, e o IRR/YR sai 12 vezes a TIR por período.', 'P/YR quedó en 12: la tasa se divide entre 12 para el NPV, e IRR/YR sale 12 veces la TIR por periodo.', 'P/YR이 12로 남아 있었어요. NPV에서는 이자율이 12로 나뉘고, IRR/YR은 기간당 IRR의 12배로 나와요.'),
    };
    const rows = mistakes.map((m) => `<tr><td>${lcd(m.npv, lang)}</td><td data-l="${w('why', lang)}">${(0, exports.esc)(text[m.id])}</td></tr>`);
    rows.push(`<tr><td>${lcd((0, exports.disp)((0, exports.excelNpvTrap)(s), lang), lang)}</td><td data-l="${w('why', lang)}">${(0, exports.esc)(tx(lang, 'Spreadsheet NPV() with CF0 inside the range: it discounts every flow one period too many. Use =NPV(rate, CF1:CFn) + CF0.', 'VPL() da planilha com o CF0 dentro do intervalo: ela desconta todos os fluxos um período a mais. Use =VPL(taxa; CF1:CFn) + CF0.', 'VNA() (NPV()) de la hoja de cálculo con CF0 dentro del rango: descuenta cada flujo un periodo de más. Usa =VNA(tasa; CF1:CFn) + CF0.', '스프레드시트 NPV()에 CF0를 범위 안에 넣었어요. 모든 흐름이 한 기간씩 더 할인돼요. =NPV(이자율, CF1:CFn) + CF0를 쓰세요.'))}</td></tr>`);
    const wrong = `<h3>${tx(lang, 'Got a different NPV?', 'Deu outro VPL?', '¿Te dio otro NPV?', 'NPV가 다르게 나왔나요?')}</h3><p>${w('wrongIntro', lang)}</p><div class="tw"><table class="traps"><thead><tr><th>${w('youSee', lang)}</th><th>${w('why', lang)}</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
    let cum = 0;
    const pvRows = cfs.map((c, t) => { const d = c / (1 + r) ** t; cum += d; return `<tr><td class="n">${t}</td><td class="r">${(0, exports.money)(c, lang)}</td><td class="r">${(0, exports.money)(d, lang)}</td><td class="r">${(0, exports.money)(cum, lang)}</td></tr>`; });
    const pvTable = `<details class="sched"><summary>${tx(lang, 'Present value of each period', 'Valor presente de cada período', 'Valor presente de cada periodo', '기간별 현재 가치')}</summary><div class="tw"><table class="num-t"><thead><tr><th>${tx(lang, 'Period', 'Período', 'Periodo', '기간')}</th><th>${tx(lang, 'Cash flow', 'Fluxo', 'Flujo de caja', '현금 흐름')}</th><th>${tx(lang, 'Present value', 'Valor presente', 'Valor presente', '현재 가치')}</th><th>${tx(lang, 'Running total', 'Acumulado', 'Acumulado', '누계')}</th></tr></thead><tbody>${pvRows.join('')}</tbody></table></div></details>`;
    return `<div class="cards-out">${cards.join('')}</div>${pvTable}${keysPanel(cfg, calc, steps, wrong)}`;
}
function amortResults(cfg, s, calc, all = false) {
    const lang = cfg.lang, n = (0, exports.amortN)(s);
    const price = schedule(s, 'price'), sac = schedule(s, 'sac');
    const tp = (0, exports.totals)(price), ts = (0, exports.totals)(sac);
    const nm = (sys) => (sys === 'price' ? tx(lang, 'Price (level payment)', 'Tabela Price', 'Cuota fija (francés)', '원리금 균등') : tx(lang, 'SAC (constant principal)', 'SAC', 'Capital constante (alemán)', '원금 균등'));
    const col = (sys, t) => `<div class="sys${s.sys === sys ? ' on' : ''}"><p class="sys-h">${nm(sys)}</p>
${card(sys === 'price' ? tx(lang, 'Monthly payment', 'Parcela', 'Pago mensual', '월 상환액') : tx(lang, 'First payment', 'Primeira parcela', 'Primer pago', '첫 회 상환액'), (0, exports.money)(t.first, lang), sys === 'sac' ? tx(lang, `falls to ${(0, exports.money)(t.last, lang)}`, `cai até ${(0, exports.money)(t.last, lang)}`, `baja hasta ${(0, exports.money)(t.last, lang)}`, `${(0, exports.money)(t.last, lang)}까지 줄어요`) : '', true)}
${card(tx(lang, 'Total interest', 'Total de juros', 'Interés total', '총이자'), (0, exports.money)(t.int, lang))}${card(tx(lang, 'Total paid', 'Total pago', 'Total pagado', '총상환액'), (0, exports.money)(t.paid, lang))}</div>`;
    const diff = tp.int - ts.int;
    const compare = `<p class="cmp">${(0, exports.esc)(tx(lang, `SAC pays ${(0, exports.money)(diff, lang)} less interest; Price starts ${(0, exports.money)(ts.first - tp.first, lang)} lower each month.`, `No SAC você paga ${(0, exports.money)(diff, lang)} a menos de juros; na Price a primeira parcela é ${(0, exports.money)(ts.first - tp.first, lang)} menor.`, `El capital constante paga ${(0, exports.money)(diff, lang)} menos de interés; la cuota fija empieza ${(0, exports.money)(ts.first - tp.first, lang)} más baja cada mes.`, `원금 균등은 이자를 ${(0, exports.money)(diff, lang)} 덜 내고, 원리금 균등은 첫 달 상환액이 ${(0, exports.money)(ts.first - tp.first, lang)} 더 낮게 시작해요.`))}</p>`;
    const rows = schedule(s);
    const cut = !all && rows.length > 14;
    const row = (r) => `<tr><td class="n">${r.k}</td><td class="r">${(0, exports.money)(r.pay, lang)}</td><td class="r">${(0, exports.money)(r.int, lang)}</td><td class="r">${(0, exports.money)(r.prin, lang)}</td><td class="r">${(0, exports.money)(r.bal, lang)}</td></tr>`;
    const body = cut
        ? rows.slice(0, 12).map(row).join('') + `<tr class="gap"><td colspan="5">⋯</td></tr>` + row(rows[rows.length - 1])
        : rows.map(row).join('');
    const table = `<div class="sched-h"><h2>${tx(lang, 'Month-by-month schedule', 'Planilha mês a mês', 'Tabla mes a mes', '월별 스케줄')}: ${nm(s.sys)}</h2><button type="button" class="btn-sm" data-csv>${w('csv', lang)}</button></div>
<div class="tw"><table class="num-t"><thead><tr><th>#</th><th>${tx(lang, 'Payment', 'Parcela', 'Pago', '상환액')}</th><th>${tx(lang, 'Interest', 'Juros', 'Interés', '이자')}</th><th>${tx(lang, 'Principal', 'Amortização', 'Capital', '원금')}</th><th>${tx(lang, 'Balance', 'Saldo devedor', 'Saldo', '잔액')}</th></tr></thead><tbody>${body}</tbody></table></div>
${cut ? `<p><button type="button" class="btn-sm" data-expand>${tx(lang, `Show all ${n} months`, `Mostrar os ${n} meses`, `Mostrar los ${n} meses`, `${n}개월 모두 보기`)}</button></p>` : ''}
<p class="fine">${(0, exports.esc)(tx(lang, 'Amounts are rounded to the cent each month and the last payment closes the balance, as bank schedules do. Taxes, insurance and fees are not included.', 'Valores arredondados ao centavo a cada mês, com a última parcela fechando o saldo, como nas planilhas dos bancos. Sem IOF, seguros e tarifas.', 'Los montos se redondean al centavo cada mes y el último pago cierra el saldo, como en las tablas de los bancos. No incluye impuestos, seguros ni comisiones.', '매달 금액을 반올림하고 마지막 회차로 잔액을 맞춰요. 은행 스케줄과 같은 방식이에요. 세금, 보험료, 수수료는 들어 있지 않아요.'))}</p>`;
    const steps = s.sys === 'price' ? priceSteps(calc, s, lang) : sacSteps(calc, s, lang);
    const note = s.sys === 'sac'
        ? `<p class="fine">${(0, exports.esc)(tx(lang, `SAC has no AMORT key on the calculator: these keys work out payment ${s.from} by hand. The calculator keeps every decimal, so its last digit can differ by a cent from the table.`, `O SAC não tem tecla própria na calculadora: estas teclas calculam a parcela ${s.from} na mão. A calculadora guarda todas as casas decimais, e o último dígito pode diferir em um centavo da tabela.`, `El capital constante no tiene tecla AMORT en la calculadora: estas teclas calculan el pago ${s.from} a mano. La calculadora guarda todos los decimales, así que su último dígito puede diferir en un centavo de la tabla.`, `원금 균등은 계산기에 AMORT 키가 없어서, 이 키로 ${s.from}회차를 직접 계산해요. 계산기는 모든 소수 자리를 유지하므로 마지막 자리가 표와 1 정도 다를 수 있어요.`))}</p>`
        : `<p class="fine">${(0, exports.esc)(tx(lang, 'AMORT rounds each amount to the display (2 decimals), like the table. Set the calculator to 2 decimals for the same last digit.', 'O AMORT arredonda cada valor para o visor (2 casas), como a tabela. Deixe a calculadora com 2 casas para o mesmo último dígito.', 'AMORT redondea cada monto a la pantalla (2 decimales), como la tabla. Pon la calculadora en 2 decimales para obtener el mismo último dígito.', 'AMORT는 표처럼 각 금액을 디스플레이 자릿수(소수 2자리)로 반올림해요. 마지막 자리까지 같게 하려면 계산기를 소수 2자리로 설정하세요.'))}</p>`;
    return `<div class="cols">${col('price', tp)}${col('sac', ts)}</div>${compare}${table}${keysPanel(cfg, calc, steps, note)}`;
}
function scheduleCsv(s, lang) {
    const sep = (0, exports.comma)(lang) ? ';' : ',';
    const f = (x) => ((0, exports.comma)(lang) ? fixed(x, 2).replace('.', ',') : fixed(x, 2));
    const head = { en: ['Payment', 'Amount', 'Interest', 'Principal', 'Balance'], pt: ['Parcela', 'Valor', 'Juros', 'Amortizacao', 'Saldo'], es: ['Pago', 'Monto', 'Interes', 'Capital', 'Saldo'], ko: ['회차', '상환액', '이자', '원금', '잔액'] }[lang];
    return [head.join(sep), ...schedule(s).map((r) => [r.k, f(r.pay), f(r.int), f(r.prin), f(r.bal)].join(sep))].join('\r\n') + '\r\n';
}

};
m["./forms"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tvmForm = tvmForm;
exports.flowRow = flowRow;
exports.npvForm = npvForm;
exports.amortForm = amortForm;
exports.bondForm = bondForm;
exports.readTvm = readTvm;
exports.readNpv = readNpv;
exports.readAmort = readAmort;
exports.readBond = readBond;
exports.toQuery = toQuery;
exports.fromQuery = fromQuery;
const core_1 = require("./core");
const t = (lang, en, pt, es, ko) => ({ en, pt, es, ko })[lang];
function field(name, label, value, extra = '', hint = '', solving = false) {
    return `<label class="fld${extra ? ' wide' : ''}${solving ? ' solving' : ''}" data-f="${name}"><span class="fl">${label}</span><span class="fi"><input name="${name}" inputmode="decimal" autocomplete="off" spellcheck="false" value="${(0, core_1.esc)(value)}"${solving ? ' disabled placeholder="?"' : ''}>${extra}</span>${hint ? `<span class="fh">${hint}</span>` : ''}</label>`;
}
function select(name, value, opts, label) {
    return `<select name="${name}" aria-label="${(0, core_1.esc)(label)}">${opts.map(([v, txt]) => `<option value="${v}"${v === value ? ' selected' : ''}>${(0, core_1.esc)(txt)}</option>`).join('')}</select>`;
}
function seg(name, value, opts, label) {
    return `<div class="seg" role="radiogroup" aria-label="${(0, core_1.esc)(label)}">${opts.map(([v, txt]) => `<label class="chip"><input type="radio" name="${name}" value="${v}"${v === value ? ' checked' : ''}><span>${txt}</span></label>`).join('')}</div>`;
}
const both = (loan, save) => `<span class="k-loan">${loan}</span><span class="k-save">${save}</span>`;
function tvmForm(s, lang) {
    const v = (x) => (0, core_1.inputText)(x, lang);
    const solveOpts = ['pmt', 'pv', 'fv', 'rate', 'n'].map((x) => [x, (0, core_1.varName)(x, lang)]);
    return `<div class="row">${seg('kind', s.kind, [['loan', t(lang, 'Loan', 'Financiamento', 'Préstamo', '대출')], ['save', t(lang, 'Savings / investment', 'Aplicação', 'Ahorro / inversión', '저축 / 투자')]], t(lang, 'Kind of problem', 'Tipo de conta', 'Tipo de problema', '문제 종류'))}</div>
<div class="row find"><span class="fl">${t(lang, 'Find', 'Calcular', 'Calcular', '구할 값')}</span>${seg('solve', s.solve, solveOpts, t(lang, 'Find', 'Calcular', 'Calcular', '구할 값'))}</div>
<div class="grid">
${field('pv', both(t(lang, 'Loan amount (PV)', 'Valor financiado (PV)', 'Monto del préstamo (PV)', '대출금(PV)'), t(lang, 'Amount today (PV)', 'Valor inicial (PV)', 'Monto de hoy (PV)', '현재 금액(PV)')), v(s.pv), '', '', s.solve === 'pv')}
${field('pmt', both(t(lang, 'Payment (PMT)', 'Parcela (PMT)', 'Pago (PMT)', '상환액(PMT)'), t(lang, 'Deposit each period (PMT)', 'Depósito por período (PMT)', 'Aporte por periodo (PMT)', '기간당 적립액(PMT)')), v(s.pmt), '', '', s.solve === 'pmt')}
${field('fv', both(t(lang, 'Balloon at the end, if any (FV)', 'Saldo no fim, se houver (FV)', 'Pago final al terminar, si hay (FV)', '만기 일시 상환액, 있으면(FV)'), t(lang, 'Future value (FV)', 'Valor futuro (FV)', 'Valor futuro (FV)', '미래 가치(FV)')), v(s.fv), '', '', s.solve === 'fv')}
${field('rate', t(lang, 'Interest rate (I/Y)', 'Taxa de juros (i)', 'Tasa de interés (I/Y)', '이자율(I/Y)'), v(s.rate), select('ratePer', s.ratePer, [['year', t(lang, '% a year', '% ao ano', '% al año', '연 %')], ['period', t(lang, '% per period', '% por período', '% por periodo', '기간당 %')]], t(lang, 'Rate unit', 'Unidade da taxa', 'Unidad de la tasa', '이자율 단위')), '', s.solve === 'rate')}
${field('n', t(lang, 'Term (N)', 'Prazo (n)', 'Plazo (N)', '기간(N)'), v(s.n), select('nUnit', s.nUnit, [['pay', t(lang, 'payments', 'pagamentos', 'pagos', '회')], ['year', t(lang, 'years', 'anos', 'años', '년')]], t(lang, 'Term unit', 'Unidade do prazo', 'Unidad del plazo', '기간 단위')), '', s.solve === 'n')}
<label class="fld"><span class="fl">${t(lang, 'Payments per year', 'Pagamentos por ano', 'Pagos por año', '연간 상환 횟수')}</span><span class="fi">${select('ppy', String(s.ppy), [['12', t(lang, '12 (monthly)', '12 (mensal)', '12 (mensual)', '12(매월)')], ['4', t(lang, '4 (quarterly)', '4 (trimestral)', '4 (trimestral)', '4(분기)')], ['2', t(lang, '2 (semiannual)', '2 (semestral)', '2 (semestral)', '2(반기)')], ['1', t(lang, '1 (yearly)', '1 (anual)', '1 (anual)', '1(매년)')]], t(lang, 'Payments per year', 'Pagamentos por ano', 'Pagos por año', '연간 상환 횟수'))}</span></label>
<label class="fld wide"><span class="fl">${t(lang, 'Payments are made', 'Pagamentos', 'Los pagos se hacen', '납입 시점')}</span><span class="fi">${select('begin', s.begin ? '1' : '0', [['0', t(lang, 'at the end of each period (END)', 'no fim de cada período (END)', 'al final de cada periodo (END)', '기간 말(END)')], ['1', t(lang, 'at the start, the first one today (BEGIN)', 'no início, a primeira hoje (BEGIN)', 'al inicio, el primero hoy (BEGIN)', '기간 초, 첫 회차는 오늘(BEGIN)')]], t(lang, 'Payment timing', 'Momento dos pagamentos', 'Momento de los pagos', '납입 시점'))}</span></label>
</div>`;
}
function flowRow(f, j, lang) {
    return `<li class="flow"><span class="fno">${t(lang, 'Flow', 'Fluxo', 'Flujo', '흐름')} ${j}</span><input name="a" inputmode="decimal" autocomplete="off" aria-label="${t(lang, `Cash flow ${j}`, `Fluxo ${j}`, `Flujo de caja ${j}`, `현금 흐름 ${j}`)}" value="${(0, core_1.esc)((0, core_1.inputText)(f.a, lang))}"><span class="x">×</span><input name="k" inputmode="numeric" autocomplete="off" aria-label="${t(lang, `Times in a row (flow ${j})`, `Vezes seguidas (fluxo ${j})`, `Veces seguidas (flujo ${j})`, `연속 횟수(흐름 ${j})`)}" value="${f.k}"><button type="button" class="rm" data-rm aria-label="${t(lang, `Remove flow ${j}`, `Remover o fluxo ${j}`, `Quitar el flujo ${j}`, `흐름 ${j} 삭제`)}">✕</button></li>`;
}
function npvForm(s, lang) {
    return `<div class="grid">
${field('rate', t(lang, 'Discount rate (% per period)', 'Taxa de desconto (% por período)', 'Tasa de descuento (% por periodo)', '할인율(기간당 %)'), (0, core_1.inputText)(s.rate, lang))}
${field('cf0', t(lang, 'Initial cash flow, CF0 (negative for an investment)', 'Fluxo inicial, CF0 (negativo num investimento)', 'Flujo de caja inicial, CF0 (negativo para una inversión)', '초기 현금 흐름 CF0(투자면 음수)'), (0, core_1.inputText)(s.cf0, lang))}
</div>
<p class="fl flows-h">${t(lang, 'Later cash flows, in order (amount × how many periods in a row)', 'Fluxos seguintes, em ordem (valor × quantos períodos seguidos)', 'Flujos de caja siguientes, en orden (monto × cuántos periodos seguidos)', '이후 현금 흐름, 순서대로(금액 × 연속 기간 수)')}</p>
<ol class="flows">${s.flows.map((f, j) => flowRow(f, j + 1, lang)).join('')}</ol>
<p><button type="button" class="btn-sm" data-add>${t(lang, '+ Add a cash flow', '+ Adicionar fluxo', '+ Agregar un flujo de caja', '+ 현금 흐름 추가')}</button> <span class="fh">${t(lang, `Up to ${core_1.MAX_GROUPS} flows, each repeated up to ${core_1.MAX_COUNT} times: limits all three calculators accept.`, `Até ${core_1.MAX_GROUPS} fluxos, cada um repetido até ${core_1.MAX_COUNT} vezes: limites que as três calculadoras aceitam.`, `Hasta ${core_1.MAX_GROUPS} flujos, cada uno repetido hasta ${core_1.MAX_COUNT} veces: límites que aceptan las tres calculadoras.`, `흐름 ${core_1.MAX_GROUPS}개까지, 각각 ${core_1.MAX_COUNT}번까지 반복: 세 계산기 모두 받는 한도예요.`)}</span></p>`;
}
function amortForm(s, lang) {
    const v = (x) => (0, core_1.inputText)(x, lang);
    return `<div class="grid">
${field('pv', t(lang, 'Loan amount', 'Valor financiado', 'Monto del préstamo', '대출금'), v(s.pv))}
${field('rate', t(lang, 'Interest rate', 'Taxa de juros', 'Tasa de interés', '이자율'), v(s.rate), select('ratePer', s.ratePer, [['period', t(lang, '% a month', '% ao mês', '% al mes', '월 %')], ['year', t(lang, '% a year', '% ao ano', '% al año', '연 %')]], t(lang, 'Rate unit', 'Unidade da taxa', 'Unidad de la tasa', '이자율 단위')))}
${field('n', t(lang, 'Term', 'Prazo', 'Plazo', '기간'), v(s.n), select('nUnit', s.nUnit, [['pay', t(lang, 'months', 'meses', 'meses', '개월')], ['year', t(lang, 'years', 'anos', 'años', '년')]], t(lang, 'Term unit', 'Unidade do prazo', 'Unidad del plazo', '기간 단위')))}
</div>
<div class="row"><span class="fl">${t(lang, 'Schedule and keys for', 'Planilha e teclas da', 'Tabla y teclas para', '스케줄과 키:')}</span>${seg('sys', s.sys, [['price', t(lang, 'Level payment (Price)', 'Tabela Price', 'Cuota fija (francés)', '원리금 균등')], ['sac', t(lang, 'Constant principal (SAC)', 'SAC', 'Capital constante (alemán)', '원금 균등')]], t(lang, 'Amortization system', 'Sistema de amortização', 'Sistema de amortización', '상환 방식'))}</div>
<div class="grid">
${field('from', t(lang, 'Keys for payments from', 'Teclas das parcelas de', 'Teclas para los pagos del', '키를 구할 첫 회차'), String(s.from))}
${field('to', t(lang, 'to', 'até', 'al', '마지막 회차'), String(s.to), '', t(lang, 'SAC: the keys work out the first one', 'SAC: as teclas calculam a primeira', 'Capital constante: las teclas calculan el primero', '원금 균등: 키는 첫 회차를 계산해요'))}
</div>`;
}
function bondForm(b, lang) {
    const v = (x) => (0, core_1.inputText)(x, lang);
    return `<div class="row find"><span class="fl">${t(lang, 'Find', 'Calcular', 'Calcular', '구할 값')}</span>${seg('solve', b.solve, [['price', t(lang, 'Price', 'Preço', 'Precio', '가격')], ['ytm', t(lang, 'Yield to maturity', 'Taxa (YTM)', 'Rendimiento al vencimiento', '만기 수익률')]], t(lang, 'Find', 'Calcular', 'Calcular', '구할 값'))}</div>
<div class="grid">
${field('face', t(lang, 'Face value', 'Valor de face', 'Valor nominal', '액면가'), v(b.face))}
${field('coupon', t(lang, 'Coupon rate (% a year)', 'Cupom (% ao ano)', 'Tasa del cupón (% al año)', '표면 이율(연 %)'), v(b.coupon))}
<label class="fld"><span class="fl">${t(lang, 'Coupons a year', 'Cupons por ano', 'Cupones por año', '연간 이표 횟수')}</span><span class="fi">${select('freq', String(b.freq), [['2', t(lang, '2 (semiannual)', '2 (semestral)', '2 (semestral)', '2(반기)')], ['1', t(lang, '1 (yearly)', '1 (anual)', '1 (anual)', '1(매년)')]], t(lang, 'Coupons a year', 'Cupons por ano', 'Cupones por año', '연간 이표 횟수'))}</span></label>
${field('years', t(lang, 'Years to maturity', 'Anos até o vencimento', 'Años al vencimiento', '만기까지 연수'), v(b.years))}
${field('price', t(lang, 'Price', 'Preço', 'Precio', '가격'), v(b.price), '', '', b.solve === 'price')}
${field('ytm', t(lang, 'Yield to maturity (% a year)', 'Taxa até o vencimento (% ao ano)', 'Rendimiento al vencimiento (% al año)', '만기 수익률(연 %)'), v(b.ytm), '', '', b.solve === 'ytm')}
</div>`;
}
const num = (get, name, lang, bad, ok, empty) => {
    const raw = get(name);
    const x = raw.trim() === '' && empty !== undefined ? empty : (0, core_1.parseNum)(raw, lang);
    if (!isFinite(x) || !ok(x))
        bad.push(name);
    return x;
};
const money = (x) => x >= 0 && x < 1e8;
const int = (lo, hi) => (x) => Number.isInteger(x) && x >= lo && x <= hi;
function readTvm(get, lang) {
    const bad = [];
    const solve = get('solve');
    const opt = (name, ok, empty) => (solve === name ? 0 : num(get, name, lang, bad, ok, empty));
    const ppy = Number(get('ppy'));
    const nUnit = get('nUnit') === 'year' ? 'year' : 'pay';
    const state = {
        kind: get('kind') === 'save' ? 'save' : 'loan', solve,
        n: opt('n', nUnit === 'year' ? (x) => x > 0 && Number.isInteger(x * ppy) && x * ppy <= 9999 : int(1, 9999)), nUnit,
        rate: opt('rate', (x) => x >= 0 && x < 1000), ratePer: get('ratePer') === 'period' ? 'period' : 'year',
        pv: opt('pv', money, 0), pmt: opt('pmt', money, 0), fv: opt('fv', money, 0),
        ppy: [12, 4, 2, 1].includes(ppy) ? ppy : 12, begin: get('begin') === '1',
    };
    return { state: bad.length ? null : state, bad };
}
function readNpv(get, rows, lang) {
    const bad = [];
    const rate = num(get, 'rate', lang, bad, (x) => x > -100 && x < 1000);
    const cf0 = num(get, 'cf0', lang, bad, (x) => Math.abs(x) < 1e8);
    const flows = rows.map((r, j) => {
        const a = r.a.trim() === '' ? 0 : (0, core_1.parseNum)(r.a, lang), k = r.k.trim() === '' ? 1 : (0, core_1.parseNum)(r.k, lang);
        if (!isFinite(a) || Math.abs(a) >= 1e8)
            bad.push(`a${j}`);
        if (!int(1, core_1.MAX_COUNT)(k))
            bad.push(`k${j}`);
        return { a, k };
    });
    if (!flows.length || flows.length > core_1.MAX_GROUPS)
        bad.push('flows');
    return { state: bad.length ? null : { cf0, flows, rate }, bad };
}
function readAmort(get, lang) {
    const bad = [];
    const nUnit = get('nUnit') === 'year' ? 'year' : 'pay';
    const s = {
        pv: num(get, 'pv', lang, bad, (x) => x > 0 && x < 1e8),
        rate: num(get, 'rate', lang, bad, (x) => x >= 0 && x < 100),
        ratePer: get('ratePer') === 'year' ? 'year' : 'period',
        n: num(get, 'n', lang, bad, nUnit === 'year' ? int(1, 50) : int(1, 600)), nUnit,
        sys: get('sys') === 'sac' ? 'sac' : 'price',
        from: 1, to: 1,
    };
    const n = isFinite(s.n) ? (0, core_1.amortN)(s) : 1;
    s.from = num(get, 'from', lang, bad, int(1, n));
    s.to = num(get, 'to', lang, bad, (x) => int(1, n)(x) && x >= s.from);
    return { state: bad.length ? null : s, bad };
}
function readBond(get, lang) {
    const bad = [];
    const solve = get('solve') === 'ytm' ? 'ytm' : 'price';
    const freq = get('freq') === '1' ? 1 : 2;
    const b = {
        face: num(get, 'face', lang, bad, (x) => x > 0 && x < 1e8),
        coupon: num(get, 'coupon', lang, bad, (x) => x >= 0 && x < 100),
        freq,
        years: num(get, 'years', lang, bad, (x) => x > 0 && Number.isInteger(Math.round(x * freq * 1e9) / 1e9) && x * freq <= 999),
        price: solve === 'price' ? 0 : num(get, 'price', lang, bad, (x) => x > 0 && x < 1e8),
        ytm: solve === 'ytm' ? 0 : num(get, 'ytm', lang, bad, (x) => x >= 0 && x < 100),
        solve,
    };
    return { state: bad.length ? null : b, bad };
}
function toQuery(tool, s, calc) {
    const p = [];
    const n = (x) => String(Number(x.toPrecision(12)));
    if (tool === 'tvm') {
        const x = s;
        p.push(['k', x.kind], ['s', x.solve], ['n', n(x.n)], ['nu', x.nUnit], ['r', n(x.rate)], ['rp', x.ratePer], ['pv', n(x.pv)], ['pmt', n(x.pmt)], ['fv', n(x.fv)], ['f', String(x.ppy)], ['b', x.begin ? '1' : '0']);
    }
    else if (tool === 'npv') {
        const x = s;
        p.push(['r', n(x.rate)], ['cf0', n(x.cf0)], ['cf', x.flows.map((f) => `${n(f.a)}*${f.k}`).join('_')]);
    }
    else if (tool === 'bond') {
        const x = s;
        p.push(['s', x.solve], ['face', n(x.face)], ['cp', n(x.coupon)], ['f', String(x.freq)], ['y', n(x.years)], ['p', n(x.price)], ['ytm', n(x.ytm)]);
    }
    else {
        const x = s;
        p.push(['pv', n(x.pv)], ['r', n(x.rate)], ['rp', x.ratePer], ['n', n(x.n)], ['nu', x.nUnit], ['sys', x.sys], ['a', String(x.from)], ['z', String(x.to)]);
    }
    if (calc)
        p.push(['c', calc]);
    return p.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
}
function fromQuery(tool, q, base) {
    const f = (k, d) => { const v = q.get(k); const x = v === null ? NaN : Number(v); return isFinite(x) ? x : d; };
    const one = (k, opts, d) => { const v = q.get(k); return v && opts.includes(v) ? v : d; };
    const c = q.get('c');
    const calc = c && core_1.CALC_IDS.includes(c) ? c : undefined;
    if (tool === 'tvm') {
        const b = base;
        return { calc, state: {
                kind: one('k', ['loan', 'save'], b.kind), solve: one('s', ['n', 'rate', 'pv', 'pmt', 'fv'], b.solve),
                n: f('n', b.n), nUnit: one('nu', ['pay', 'year'], b.nUnit), rate: f('r', b.rate), ratePer: one('rp', ['year', 'period'], b.ratePer),
                pv: f('pv', b.pv), pmt: f('pmt', b.pmt), fv: f('fv', b.fv), ppy: [12, 4, 2, 1].includes(f('f', b.ppy)) ? f('f', b.ppy) : b.ppy, begin: q.has('b') ? q.get('b') === '1' : b.begin,
            } };
    }
    if (tool === 'npv') {
        const b = base;
        const cf = q.get('cf');
        let flows = b.flows;
        if (cf) {
            const parsed = cf.split('_').map((x) => { const [a, k] = x.split('*'); return { a: Number(a), k: Number(k !== null && k !== void 0 ? k : '1') }; });
            if (parsed.length && parsed.length <= core_1.MAX_GROUPS && parsed.every((x) => isFinite(x.a) && Number.isInteger(x.k) && x.k >= 1 && x.k <= core_1.MAX_COUNT))
                flows = parsed;
        }
        return { calc, state: { rate: f('r', b.rate), cf0: f('cf0', b.cf0), flows } };
    }
    if (tool === 'bond') {
        const b = base;
        return { calc, state: {
                solve: one('s', ['price', 'ytm'], b.solve), face: f('face', b.face), coupon: f('cp', b.coupon), freq: [1, 2].includes(f('f', b.freq)) ? f('f', b.freq) : b.freq,
                years: f('y', b.years), price: f('p', b.price), ytm: f('ytm', b.ytm),
            } };
    }
    const b = base;
    return { calc, state: {
            pv: f('pv', b.pv), rate: f('r', b.rate), ratePer: one('rp', ['year', 'period'], b.ratePer), n: f('n', b.n), nUnit: one('nu', ['pay', 'year'], b.nUnit),
            sys: one('sys', ['price', 'sac'], b.sys), from: f('a', b.from), to: f('z', b.to),
        } };
}

};
m["./ui"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("./core");
const forms_1 = require("./forms");
function start() {
    var _a;
    const root = document.querySelector('[data-tool]');
    const bootEl = document.getElementById('tool-boot');
    if (!root || !bootEl)
        return;
    const boot = JSON.parse(bootEl.textContent || '{}');
    const { tool, cfg } = boot;
    const lang = cfg.lang;
    const form = root.querySelector('form');
    const out = root.querySelector('.tool-out');
    let calc = boot.calc;
    let all = false;
    let current = boot.state;
    const els = (name) => Array.from(form.querySelectorAll(`[name="${name}"]`));
    const get = (name) => {
        var _a, _b, _c, _d;
        const list = els(name);
        const radio = list.find((e) => e instanceof HTMLInputElement && e.type === 'radio');
        if (radio)
            return (_b = (_a = list.find((e) => e.checked)) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : '';
        return (_d = (_c = list[0]) === null || _c === void 0 ? void 0 : _c.value) !== null && _d !== void 0 ? _d : '';
    };
    const set = (name, value) => {
        for (const e of els(name)) {
            if (e instanceof HTMLInputElement && e.type === 'radio')
                e.checked = e.value === value;
            else
                e.value = value;
        }
    };
    function fill(s) {
        if (tool === 'tvm') {
            const x = s;
            set('kind', x.kind);
            set('solve', x.solve);
            set('ratePer', x.ratePer);
            set('nUnit', x.nUnit);
            set('ppy', String(x.ppy));
            set('begin', x.begin ? '1' : '0');
            for (const k of ['n', 'rate', 'pv', 'pmt', 'fv'])
                set(k, (0, core_1.inputText)(x[k], lang));
        }
        else if (tool === 'npv') {
            const x = s;
            set('rate', (0, core_1.inputText)(x.rate, lang));
            set('cf0', (0, core_1.inputText)(x.cf0, lang));
            form.querySelector('.flows').innerHTML = x.flows.map((f, j) => (0, forms_1.flowRow)(f, j + 1, lang)).join('');
        }
        else if (tool === 'bond') {
            const x = s;
            set('solve', x.solve);
            set('freq', String(x.freq));
            for (const k of ['face', 'coupon', 'years', 'price', 'ytm'])
                set(k, (0, core_1.inputText)(x[k], lang));
        }
        else {
            const x = s;
            set('pv', (0, core_1.inputText)(x.pv, lang));
            set('rate', (0, core_1.inputText)(x.rate, lang));
            set('ratePer', x.ratePer);
            set('n', (0, core_1.inputText)(x.n, lang));
            set('nUnit', x.nUnit);
            set('sys', x.sys);
            set('from', String(x.from));
            set('to', String(x.to));
        }
    }
    function read() {
        if (tool === 'tvm')
            return (0, forms_1.readTvm)(get, lang);
        if (tool === 'npv') {
            const rows = Array.from(form.querySelectorAll('.flow')).map((li) => ({
                a: li.querySelector('[name="a"]').value, k: li.querySelector('[name="k"]').value,
            }));
            return (0, forms_1.readNpv)(get, rows, lang);
        }
        if (tool === 'bond')
            return (0, forms_1.readBond)(get, lang);
        return (0, forms_1.readAmort)(get, lang);
    }
    function mark(bad) {
        var _a, _b;
        form.querySelectorAll('[aria-invalid]').forEach((e) => e.removeAttribute('aria-invalid'));
        for (const b of bad) {
            const m = /^([ak])(\d+)$/.exec(b);
            if (m && tool === 'npv')
                (_b = (_a = form.querySelectorAll('.flow')[Number(m[2])]) === null || _a === void 0 ? void 0 : _a.querySelector(`[name="${m[1]}"]`)) === null || _b === void 0 ? void 0 : _b.setAttribute('aria-invalid', 'true');
            else
                els(b).forEach((e) => e.setAttribute('aria-invalid', 'true'));
        }
    }
    let shown = '';
    function render() {
        if (!current)
            return;
        const html = tool === 'tvm' ? (0, core_1.tvmResults)(cfg, current, calc) : tool === 'npv' ? (0, core_1.npvResults)(cfg, current, calc)
            : tool === 'bond' ? (0, core_1.bondResults)(cfg, current, calc) : (0, core_1.amortResults)(cfg, current, calc, all);
        if (html === shown && !out.querySelector('.fixit'))
            return;
        shown = html;
        out.innerHTML = html;
        if (/iPhone|iPad|iPod/.test(navigator.userAgent || '')) {
            out.querySelectorAll('[data-play]').forEach((a) => { a.hidden = true; });
            out.querySelectorAll('.ios').forEach((p) => { p.hidden = false; });
        }
    }
    function update(remember = true) {
        var _a, _b;
        if (tool === 'tvm' || tool === 'bond') {
            const solve = get('solve');
            if (tool === 'tvm')
                root.dataset.kind = get('kind');
            form.querySelectorAll('[data-f]').forEach((f) => {
                const on = f.dataset.f === solve;
                f.classList.toggle('solving', on);
                const input = f.querySelector('input');
                if (input) {
                    input.disabled = on;
                    input.placeholder = on ? '?' : '';
                }
            });
        }
        if (remember)
            cfg.keysOnEdit = false;
        const r = read();
        mark(r.bad);
        if (!r.state) {
            (_a = out.querySelector('.cards-out, .cols')) === null || _a === void 0 ? void 0 : _a.classList.add('stale');
            const msg = (_b = out.querySelector('.fixit')) !== null && _b !== void 0 ? _b : out.insertAdjacentElement('afterbegin', Object.assign(document.createElement('p'), { className: 'note fixit' }));
            if (msg)
                msg.textContent = (0, core_1.toolWord)('noCalc', lang);
            return;
        }
        current = r.state;
        if (tool === 'tvm') {
            const s = Object.assign({}, current);
            const v = (0, core_1.tvmSolve)((0, core_1.tvmOf)(s), s.solve);
            if (isFinite(v)) {
                const val = s.solve === 'rate' ? Number((0, core_1.fixed)(v * 100 * (s.ratePer === 'year' ? s.ppy : 1), 4)) : s.solve === 'n' ? Number((0, core_1.fixed)(s.nUnit === 'year' ? v / s.ppy : v, 2)) : Number((0, core_1.fixed)(Math.abs(v), 2));
                s[s.solve] = val;
                set(s.solve, (0, core_1.inputText)(val, lang));
            }
            current = s;
        }
        else if (tool === 'bond') {
            const s = Object.assign({}, current);
            const v = (0, core_1.bondSolve)(s);
            if (isFinite(v) && v > 0) {
                s[s.solve] = Number((0, core_1.fixed)(v, s.solve === 'price' ? 2 : 4));
                set(s.solve, (0, core_1.inputText)(s[s.solve], lang));
            }
            current = s;
        }
        render();
        if (remember) {
            try {
                history.replaceState(null, '', `${location.pathname}?${(0, forms_1.toQuery)(tool, current, cfg.fixed ? undefined : calc)}${location.hash}`);
            }
            catch (_c) { }
        }
    }
    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('input', () => update());
    form.addEventListener('change', (e) => { const t = e.target; if (t instanceof HTMLSelectElement || t.type === 'radio')
        update(); });
    form.addEventListener('click', (e) => {
        var _a, _b;
        const b = e.target.closest('button');
        if (!b)
            return;
        if (b.hasAttribute('data-add')) {
            const list = form.querySelector('.flows');
            if (list.children.length >= 20)
                return;
            list.insertAdjacentHTML('beforeend', (0, forms_1.flowRow)({ a: 0, k: 1 }, list.children.length + 1, lang));
            (_b = (_a = list.lastElementChild) === null || _a === void 0 ? void 0 : _a.querySelector('input')) === null || _b === void 0 ? void 0 : _b.select();
            update();
        }
        else if (b.hasAttribute('data-rm')) {
            const list = form.querySelector('.flows');
            if (list.children.length <= 1)
                return;
            b.closest('li').remove();
            Array.from(list.children).forEach((li, j) => { const no = li.querySelector('.fno'); if (no)
                no.textContent = no.textContent.replace(/\d+$/, String(j + 1)); });
            update();
        }
    });
    (_a = root.querySelector('[data-share]')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', (e) => {
        const b = e.currentTarget;
        const url = location.href;
        const done = () => { const old = b.textContent; b.textContent = (0, core_1.toolWord)('copied', lang); setTimeout(() => { b.textContent = old; }, 1800); };
        if (navigator.clipboard)
            navigator.clipboard.writeText(url).then(done, () => window.prompt('', url));
        else
            window.prompt('', url);
    });
    out.addEventListener('change', (e) => {
        const t = e.target;
        if (t.name === 'calc') {
            calc = t.value;
            render();
            update();
        }
    });
    out.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b || !current)
            return;
        if (b.hasAttribute('data-expand')) {
            all = true;
            render();
        }
        else if (b.hasAttribute('data-csv')) {
            const blob = new Blob(['﻿' + (0, core_1.scheduleCsv)(current, lang)], { type: 'text/csv;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = (0, core_1.toolWord)('csvName', lang);
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }
    });
    const q = new URLSearchParams(location.search);
    if (Array.from(q.keys()).length) {
        const r = (0, forms_1.fromQuery)(tool, q, boot.state);
        if (r.calc && !cfg.fixed)
            calc = r.calc;
        cfg.keysOnEdit = false;
        fill(r.state);
        update(false);
    }
    else
        update(false);
}
if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start);
else
    start();

};
r("./ui");})();
