'use strict';
// Rows are numeric arrays in the original base.csv and credits.csv column order.
const ranges = [[5,24989,0,2760],[25013,49999,2760,2371],[50021,74959,5131,2260],[75011,99991,7391,2199],[100003,124991,9590,2142],[125003,149993,11732,2114],[150001,174991,13846,2068],[175003,199999,15914,2068],[200003,224993,17982,2036],[225023,249989,20018,2024],[250007,274993,22042,1994],[275003,299993,24036,1959],[300007,324997,25995,2009],[325001,349981,28004,1971],[350003,374993,29975,1927],[375017,399989,31902,1956],[400009,424997,33858,1919],[425003,449989,35777,1927],[450001,474983,37704,1913],[475037,499979,39617,1919],[500009,524999,41536,1904],[525001,549979,43440,1880],[550007,574969,45320,1881],[575009,599999,47201,1895],[600011,624997,49096,1888],[625007,649991,50984,1845],[650011,674987,52829,1855],[675029,699967,54684,1857],[700001,724993,56541,1875],[725009,749993,58416,1820],[750019,774997,60236,1865],[775007,799999,62101,1848],[800011,824983,63949,1845],[825001,849997,65794,1821],[850009,874987,67615,1831],[875011,899981,69446,1826],[900001,924997,71272,1833],[925019,949997,73105,1800],[950009,974999,74905,1819],[975011,999983,76724,1772]]; // first p, last p, preceding rows, rows in this file
const witnesses = {"29":[[4,-1,11,13,79,67,1,6,5,4]],"71":[[34,-1,29,59,181,89,15,46,31,5]],"191":[[61,-1,43,137,857,269,47,294,247,5]],"239":[[46,-1,61,137,941,419,38,261,223,5]],"461":[[16,-1,89,149,2389,1427,30,481,451,5],[192,1,107,157,1997,1361,25,318,293,5]],"599":[[171,1,151,587,2383,613,218,885,667,5],[194,1,83,179,4337,2011,48,1163,1115,5],[199,1,157,599,2293,601,221,846,625,5],[249,-1,127,571,2837,631,222,1103,881,5],[259,1,89,173,4049,2083,42,983,941,5]],"809":[[16,-1,101,743,6481,881,321,2800,2479,5],[102,-1,163,239,4019,2741,38,639,601,5],[291,-1,107,541,6133,1213,217,2460,2243,5],[336,-1,199,643,3299,1021,222,1139,917,5],[397,1,113,251,5813,2617,69,1598,1529,5],[474,1,139,359,4729,1831,110,1449,1339,5],[222,-1,97,137,6761,4787,20,987,967,4]],"1427":[[31,-1,239,439,8521,4639,100,1941,1841,5],[71,1,157,419,12973,4861,131,4056,3925,5],[94,1,167,1091,12197,1867,462,5165,4703,5],[151,-1,257,1103,7927,1847,423,3040,2617,5]],"1487":[[38,1,233,823,9491,2687,295,3402,3107,5],[199,1,229,661,9661,3347,216,3157,2941,5],[261,1,139,419,15919,5281,140,5319,5179,5],[278,1,173,569,12791,3889,198,4451,4253,5],[308,1,227,389,9749,5689,81,2030,1949,5],[324,-1,191,401,11587,5519,105,3034,2929,5]],"1619":[[96,1,157,751,16699,3491,297,6604,6307,5],[139,1,313,1571,8377,1669,629,3354,2725,5],[271,-1,139,1471,18869,1783,666,8543,7877,5],[289,-1,263,823,9973,3187,280,3393,3113,5]],"1871":[[32,1,191,1033,18329,3389,421,7470,7049,5],[69,1,179,947,19559,3697,384,7931,7547,5],[112,1,263,661,13313,5297,199,4008,3809,5],[126,1,163,929,21481,3769,383,8856,8473,5]],"2657":[[33,-1,397,1289,17783,5477,446,6153,5707,5],[51,1,389,1171,18149,6029,391,6060,5669,5],[116,1,499,1283,14149,5503,392,4323,3931,5],[161,-1,349,2011,20231,3511,831,8360,7529,5]],"3539":[[79,-1,457,1487,27407,8423,515,9492,8977,5],[376,-1,383,2593,32707,4831,1105,13938,12833,5],[387,-1,547,2521,22901,4969,987,8966,7979,5],[396,1,683,1483,18341,8447,400,4947,4547,5],[401,-1,659,3203,19009,3911,1272,7549,6277,5],[571,-1,373,1091,33587,11483,359,11052,10693,5],[616,-1,503,827,24907,15149,162,4879,4717,5],[1172,1,613,1123,20443,11159,255,4642,4387,5]],"3557":[[436,-1,409,2099,30941,6029,845,12456,11611,5],[489,1,379,809,33391,15643,215,8874,8659,5]],"3929":[[236,1,293,3023,52691,5107,1365,23792,22427,5],[436,-1,463,2819,33347,5477,1178,13935,12757,5],[664,-1,659,1453,23431,10627,397,6402,6005,5],[891,1,271,3271,56983,4721,1500,26131,24631,5],[1129,1,359,1423,43019,10853,532,16083,15551,5],[1327,1,541,3719,28549,4153,1589,12198,10609,5]],"4001":[[12,-1,587,3433,27271,4663,1423,11304,9881,5],[114,1,443,2389,36137,6701,973,14718,13745,5],[177,-1,751,1187,21317,13487,218,3915,3697,5],[444,1,599,1289,26729,12421,345,7154,6809,5],[539,1,601,863,26641,18553,131,4044,3913,5]],"4019":[[17,1,331,2399,48799,6733,1034,21033,19999,5],[417,1,313,3167,51613,5101,1427,23256,21829,5],[486,-1,619,1021,26099,15823,201,5138,4937,5],[557,-1,367,1847,44021,8747,740,17637,16897,5]],"5441":[[49,-1,647,3529,45757,8389,1441,18684,17243,5],[107,-1,773,1483,38299,19963,355,9168,8813,5]],"6199":[[164,1,641,3373,59951,11393,1366,24279,22913,5],[336,-1,439,1103,87539,34841,332,26349,26017,5]],"6203":[[36,-1,673,2213,57173,17387,770,19893,19123,5],[288,1,457,2591,84199,14851,1067,34674,33607,5],[366,1,433,1321,88867,29129,444,29869,29425,5]],"6547":[[124,1,1109,1217,38651,35221,54,1715,1661,5],[411,1,983,1307,43607,32797,162,5405,5243,5],[559,-1,433,1627,98999,26347,597,36326,35729,5],[581,1,367,5653,116803,7583,2643,54610,51967,5]],"8429":[[41,-1,983,1831,72277,38803,424,16737,16313,5],[177,1,593,6359,119813,11173,2883,54320,51437,5],[232,1,619,7333,114781,9689,3357,52546,49189,5],[339,-1,1151,1877,61729,37853,363,11938,11575,5],[521,-1,607,7529,117053,9437,3461,53808,50347,5]],"9281":[[76,-1,1303,3119,66107,27617,908,19245,18337,5],[162,-1,787,1723,109451,49993,468,29729,29261,5],[549,-1,503,7937,171253,10853,3717,80200,76483,5],[636,-1,643,5693,133967,15131,2525,59418,56893,5],[776,-1,1493,6637,57697,12979,2572,22359,19787,5]],"9857":[[58,-1,1303,2297,74567,42299,497,16134,15637,5],[94,-1,1423,1783,68279,54493,180,6893,6713,5],[139,-1,829,2293,117203,42373,732,37415,36683,5],[321,1,769,1789,126349,54311,510,36019,35509,5],[344,-1,491,2659,197887,36541,1084,80673,79589,5]]};
const step = 25000;
const blocks = window.paperFBlocks = [];
const loading = new Map();
const el = id => document.getElementById(id);
const fmt = n => n.toLocaleString('en-US');
const text = (id, value) => { el(id).textContent = value; };
const prime = n => {
  if (n < 2 || !Number.isSafeInteger(n)) return false;
  for (let i = 2; i*i <= n; i++) if (n % i === 0) return false;
  return true;
};
const maxStart = ranges.at(-1)[1];
const rowCount = ranges.at(-1)[2] + ranges.at(-1)[3];
let active = null;
let request = 0;

function loadRows(n) {
  if (blocks[n]) return Promise.resolve(blocks[n]);
  if (loading.has(n)) return loading.get(n);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'rows/' + String(n).padStart(2,'0') + '.js';
    script.onload = () => {
      loading.delete(n);
      script.remove();
      const rows = blocks[n];
      if (rows && rows.length === ranges[n][3] && rows[0][0] === ranges[n][0]
          && rows.at(-1)[0] === ranges[n][1]) resolve(rows);
      else { delete blocks[n]; reject(new Error('Unexpected data')); }
    };
    script.onerror = () => {
      loading.delete(n);
      script.remove();
      reject(new Error('Data unavailable'));
    };
    document.head.append(script);
  });
  loading.set(n, promise);
  return promise;
}

function certificate(row) {
  if (row.length !== 10 || !row.every(Number.isSafeInteger)) throw new Error('Bad input');
  const [p,P,t,y,L,Z,fl,fr,bl,br] = row;
  const F = fl+fr, B = bl+br;
  let f = 0, g = 0;
  const ids = new Set();
  const products = [];
  if (!(prime(p) && prime(P) && p >= 5 && p <= maxStart && P > p && P <= 1000003 &&
        P*P-p*p === 6*(L+1) && t >= 3 && t <= y && y < p &&
        t**3 < P*P && P*P <= (t+1)**3 &&
        BigInt(y)**5n <= BigInt(p)**4n && BigInt(p)**4n < BigInt(y+1)**5n &&
        Z > 0 && Z <= L && Math.min(fl,fr,bl,br) >= 0 && fl+bl <= Z && fr+br <= Z)) {
    throw new Error('Inconsistent counts or cutoffs');
  }
  for (let i=p+2; i<P; i+=2) if (prime(i)) throw new Error('Nonconsecutive primes');
  for (const [j,sigma,s,q,r,v,d,e,h,credit] of witnesses[p] || []) {
    const m = p*p + 5 + 6*j;
    if (!(j>=0 && j<L && !ids.has(j) && Math.abs(sigma)===1 &&
        s*r===m+sigma && q*v===m-sigma && t<s && s<q && q<=p && P<=v && v<r &&
        s<=y && [s,q,r,v].every(prime) && 2*d===q-s && 2*e===r-v &&
        h===e-d && s*e-d*v===sigma && credit===(q>y ? 5 : 4))) {
      throw new Error('Inconsistent product witness');
    }
    ids.add(j);
    if (credit===4) f++; else g++;
    const sr = fmt(s)+' × '+fmt(r)+' = '+fmt(m+sigma);
    const qv = fmt(q)+' × '+fmt(v)+' = '+fmt(m-sigma);
    products.push([fmt(j),sigma<0 ? sr : qv,sigma<0 ? qv : sr,credit]);
  }
  const lower = Z-F-B+f+g;
  if (!(F < Z+f && g <= B && 5*B+4*F <= 4*(Z+f)+5*g && lower > 0)) {
    throw new Error('Failed certificate');
  }
  return {p,P,t,y,L,Z,fl,fr,bl,br,F,B,f,g,products,lower};
}

function addRow(table, values, header=false) {
  const row = document.createElement('tr');
  values.forEach((value,n) => {
    const cell = document.createElement(header || n===0 ? 'th' : 'td');
    if (header) cell.scope = 'col';
    else if (n===0) cell.scope = 'row';
    cell.textContent = value;
    row.append(cell);
  });
  table.append(row);
}
function render(c, pos) {
  const {p,P,t,y,L,Z,fl,fr,bl,br,F,B,f,g,products,lower} = c;
  text('result-heading','p = '+fmt(p)+' · P = '+fmt(P));
  text('position','Row '+fmt(pos+1)+' of '+fmt(rowCount));
  text('bound',fmt(lower));
  text('units',lower===1 ? 'twin-prime pair' : 'twin-prime pairs');
  text('interval','Open interval ('+fmt(p*p)+', '+fmt(P*P)+')');
  text('numbers',[Z,F,B].map(fmt).join(' − ')+' + '+f+' + '+g+' = '+fmt(lower));
  text('cells',fmt(L)); text('survive',fmt(Z)); text('initial',fmt(t)); text('second',fmt(y));
  const counts = el('endpoint-data');
  counts.replaceChildren();
  addRow(counts,['F · (t, y]',fmt(fl),fmt(fr),fmt(F)]);
  addRow(counts,['B · (y, p]',fmt(bl),fmt(br),fmt(B)]);
  const wrap = el('witness-table');
  wrap.replaceChildren();
  text('witness-note','f = '+f+' (credit 4) · g = '+g+' (credit 5). '+
       (products.length ? 'Each row below accounts for one correction.' :
         'No supplementary witness was used in this interval.'));
  if (products.length) {
    const table = document.createElement('table');
    table.setAttribute('aria-label','Product witnesses for p = '+p);
    const head = document.createElement('thead'), body = document.createElement('tbody');
    addRow(head,['Cell j','Left endpoint','Right endpoint','Credit'],true);
    for (const values of products) addRow(body, values);
    table.append(head,body);
    wrap.append(table);
  }
  const checks = el('checks');
  checks.replaceChildren();
  const formulas = [
    ['F < Z + f',fmt(F)+' < '+fmt(Z+f)],
    ['g ≤ B',fmt(g)+' ≤ '+fmt(B)],
    ['5B + 4F ≤ 4(Z + f) + 5g',fmt(5*B+4*F)+' ≤ '+fmt(4*(Z+f)+5*g)],
    ['Z − F − B + f + g > 0',fmt(lower)+' > 0']
  ];
  for (const parts of formulas) for (const value of parts) {
    const node = document.createElement('span');
    node.textContent = value; checks.append(node);
  }
  text('pass','All four inequalities hold for p = '+fmt(p)+'.');
  el('result').hidden = false;
}
function message(value,error=false) {
  const target = el('message');
  target.classList.toggle('error',error);
  target.textContent = value;
}
function navigation(busy=false) {
  el('prev').disabled = busy || active === null || active.previous === undefined;
  el('next').disabled = busy || active === null || active.next === undefined;
}
function inputError(value) {
  el('prime').setAttribute('aria-invalid','true');
  message(value+(active ? ' Showing p = '+fmt(active.p)+'.' : ''),true);
  navigation();
}
async function lookup(value,update=true) {
  const turn = ++request;
  const raw = String(value).trim();
  const p = Number(raw);
  if (!/^(?:\d{1,7}|\d{1,3}(?:,\d{3}){1,2})$/.test(raw)) {
    return inputError('Enter a whole number from 5 to 1,000,000.');
  }
  if (raw.includes(',')) return lookup(raw.replaceAll(',',''),update);
  if (p<5 || p>1000000) return inputError('The table covers prime starts from 5 to 1,000,000.');
  if (!prime(p)) {
    let near = p;
    while (near>5 && !prime(near)) near--;
    return inputError(fmt(p)+' is not prime. Try '+fmt(near)+'.');
  }
  el('prime').removeAttribute('aria-invalid');
  navigation(true);
  message('Loading p = '+fmt(p)+'…');
  try {
    const n = Math.floor(p/step);
    const block = await loadRows(n);
    if (turn !== request) return;
    const i = block.findIndex(row => row[0]===p);
    if (i<0) throw new Error('Missing row');
    const c = certificate(block[i]);
    active = {p,previous:block[i-1]?.[0] ?? ranges[n-1]?.[1],
              next:block[i+1]?.[0] ?? ranges[n+1]?.[0]};
    render(c,ranges[n][2]+i);
    el('prime').value = p;
    message('Checked p = '+fmt(p)+' · Lower bound '+fmt(c.lower)+'.');
    if (update) {
      const url = new URL(window.location.href);
      url.searchParams.set('p',p);
      url.hash = '';
      if (url.href!==window.location.href) {
        // Some file:// viewers disable history updates.
        try { window.history.pushState(null,'',url); } catch {}
      }
    }
  } catch (err) {
    if (turn !== request) return;
    active = null;
    el('result').hidden = true;
    message('Unable to load and verify this row. Retry or check the source files below.',true);
  } finally { if (turn === request) navigation(); }
}
function fromURL() {
  const q = new URL(window.location.href).searchParams.get('p') ?? '29';
  el('prime').value = q;
  lookup(q,false);
}
el('find').addEventListener('submit', event => {
  event.preventDefault(); lookup(el('prime').value);
});
el('prev').addEventListener('click', () => lookup(active.previous));
el('next').addEventListener('click', () => lookup(active.next));
window.addEventListener('popstate',fromURL);
fromURL();
