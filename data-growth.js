window.APP_GROWTH = {
  WHO_MONTHS: [0, 1, 2, 3, 4, 5, 6, 9, 12, 15, 18, 24, 30, 36],

  // WHO Child Growth Standards: [P3, P15, P50, P85, P97] aligned to WHO_MONTHS
  WHO_CURVES: {
    boy: {
      weight: [
        [2.5, 2.9, 3.3, 3.9, 4.4],
        [3.4, 3.9, 4.5, 5.1, 5.8],
        [4.3, 4.9, 5.6, 6.3, 7.1],
        [5.0, 5.7, 6.4, 7.2, 8.0],
        [5.6, 6.2, 7.0, 7.8, 8.7],
        [6.0, 6.7, 7.5, 8.4, 9.3],
        [6.4, 7.1, 7.9, 8.8, 9.8],
        [7.1, 8.0, 8.9, 9.9, 11.0],
        [7.7, 8.6, 9.6, 10.8, 12.0],
        [8.3, 9.2, 10.3, 11.5, 12.8],
        [8.8, 9.8, 10.9, 12.2, 13.7],
        [9.7, 10.8, 12.2, 13.6, 15.3],
        [10.5, 11.8, 13.3, 15.0, 16.9],
        [11.3, 12.7, 14.3, 16.2, 18.3]
      ],
      height: [
        [46.1, 47.9, 49.9, 51.8, 53.7],
        [50.8, 52.7, 54.7, 56.7, 58.6],
        [54.4, 56.4, 58.4, 60.4, 62.4],
        [57.3, 59.4, 61.4, 63.5, 65.5],
        [59.7, 61.8, 63.9, 66.0, 68.0],
        [61.7, 63.8, 65.9, 68.0, 70.1],
        [63.3, 65.5, 67.6, 69.8, 71.9],
        [67.5, 69.7, 72.0, 74.2, 76.5],
        [71.0, 73.4, 75.7, 78.1, 80.5],
        [74.1, 76.6, 79.1, 81.7, 84.2],
        [76.9, 79.6, 82.3, 85.0, 87.7],
        [81.7, 84.8, 87.8, 90.9, 93.9],
        [85.1, 88.5, 91.9, 95.3, 98.7],
        [88.7, 92.4, 96.1, 99.8, 103.5]
      ],
      head: [
        [32.1, 33.3, 34.5, 35.7, 36.9],
        [35.1, 36.1, 37.3, 38.4, 39.5],
        [36.9, 38.0, 39.1, 40.3, 41.3],
        [38.3, 39.4, 40.5, 41.7, 42.7],
        [39.4, 40.5, 41.6, 42.8, 43.9],
        [40.3, 41.4, 42.6, 43.8, 44.8],
        [41.0, 42.1, 43.3, 44.5, 45.6],
        [42.6, 43.8, 45.0, 46.2, 47.4],
        [43.6, 44.8, 46.1, 47.3, 48.5],
        [44.3, 45.6, 46.8, 48.1, 49.3],
        [44.9, 46.1, 47.4, 48.7, 49.9],
        [45.7, 47.0, 48.3, 49.6, 50.8],
        [46.2, 47.5, 48.9, 50.2, 51.5],
        [46.8, 48.1, 49.5, 50.9, 52.1]
      ]
    },
    girl: {
      weight: [
        [2.4, 2.8, 3.2, 3.7, 4.2],
        [3.2, 3.6, 4.2, 4.8, 5.5],
        [3.9, 4.5, 5.1, 5.8, 6.6],
        [4.5, 5.2, 5.8, 6.6, 7.5],
        [5.0, 5.7, 6.4, 7.3, 8.2],
        [5.4, 6.1, 6.9, 7.8, 8.8],
        [5.7, 6.5, 7.3, 8.2, 9.3],
        [6.5, 7.3, 8.2, 9.3, 10.5],
        [7.0, 7.9, 8.9, 10.1, 11.5],
        [7.6, 8.5, 9.6, 10.9, 12.4],
        [8.1, 9.1, 10.2, 11.6, 13.2],
        [9.0, 10.2, 11.5, 13.0, 14.8],
        [10.0, 11.2, 12.7, 14.4, 16.5],
        [10.8, 12.2, 13.9, 15.8, 18.1]
      ],
      height: [
        [45.4, 47.3, 49.1, 51.0, 52.9],
        [49.8, 51.7, 53.7, 55.6, 57.6],
        [53.0, 55.0, 57.1, 59.1, 61.1],
        [55.6, 57.7, 59.8, 61.9, 64.0],
        [57.8, 59.9, 62.1, 64.3, 66.4],
        [59.6, 61.8, 64.0, 66.2, 68.5],
        [61.2, 63.5, 65.7, 68.0, 70.3],
        [65.3, 67.7, 70.1, 72.6, 75.0],
        [68.9, 71.4, 74.0, 76.6, 79.2],
        [72.0, 74.8, 77.5, 80.2, 83.0],
        [74.9, 77.8, 80.7, 83.6, 86.5],
        [80.0, 83.2, 86.4, 89.6, 92.9],
        [83.6, 87.1, 90.7, 94.2, 97.7],
        [87.4, 91.2, 95.1, 98.9, 102.7]
      ],
      head: [
        [31.5, 32.7, 33.9, 35.1, 36.2],
        [34.2, 35.3, 36.5, 37.6, 38.8],
        [36.0, 37.1, 38.3, 39.4, 40.5],
        [37.2, 38.4, 39.5, 40.7, 41.9],
        [38.2, 39.4, 40.6, 41.8, 43.0],
        [39.0, 40.2, 41.5, 42.7, 43.9],
        [39.7, 40.9, 42.2, 43.4, 44.6],
        [41.3, 42.5, 43.8, 45.0, 46.3],
        [42.3, 43.6, 44.9, 46.2, 47.5],
        [43.1, 44.3, 45.6, 46.9, 48.2],
        [43.6, 44.9, 46.2, 47.5, 48.8],
        [44.6, 45.9, 47.2, 48.6, 49.9],
        [45.3, 46.6, 47.9, 49.2, 50.6],
        [45.9, 47.2, 48.5, 49.8, 51.2]
      ]
    }
  },

  interpWHO(gender, metric, month) {
    const g = gender === 'girl' ? 'girl' : 'boy';
    const arr = (this.WHO_CURVES[g] && this.WHO_CURVES[g][metric]) || this.WHO_CURVES.boy.weight;
    const ms = this.WHO_MONTHS;
    const m = Math.max(0, Math.min(36, Number(month) || 0));
    if (m <= ms[0]) return arr[0].slice();
    const last = ms.length - 1;
    if (m >= ms[last]) return arr[last].slice();
    let idx = 0;
    for (let i = 0; i < last; i++) {
      if (m >= ms[i] && m <= ms[i + 1]) { idx = i; break; }
    }
    const t = (m - ms[idx]) / (ms[idx + 1] - ms[idx]);
    return arr[idx].map((v, k) => Number((v + (arr[idx + 1][k] - v) * t).toFixed(2)));
  },

  estimatePercentile(gender, metric, month, value) {
    const v = Number(value);
    if (!v || isNaN(v)) return null;
    const [p3, p15, p50, p85, p97] = this.interpWHO(gender, metric, month);
    if (v < p3) return { band: '<P3', tagCls: 'alert-warn', col: 'var(--warn)', note: `低于第 3 百分位（参考 P3≈${p3}），建议儿保结合出生史与曲线趋势评估。` };
    if (v < p15) return { band: 'P3–P15', tagCls: 'alert-info', col: 'var(--info)', note: `位于正常范围偏下区间（P50≈${p50}），沿自身百分位平稳增长即可。` };
    if (v <= p85) return { band: v <= p50 ? 'P15–P50' : 'P50–P85', tagCls: 'alert-ok', col: 'var(--ok)', note: `非常理想的核心区间（P50≈${p50}），继续保持当前养育节奏。` };
    if (v <= p97) return { band: 'P85–P97', tagCls: 'alert-info', col: 'var(--info)', note: `位于正常范围偏上区间（P50≈${p50}），注意身长体重比例匀称。` };
    return { band: '>P97', tagCls: 'alert-warn', col: 'var(--warn)', note: `高于第 97 百分位（参考 P97≈${p97}），建议儿保排查是否偏快增长或遗传身高体型。` };
  },

  renderWhoSvg(gender, metric, records, curMonth) {
    const g = gender === 'girl' ? 'girl' : 'boy';
    const ms = this.WHO_MONTHS;
    const curves = this.WHO_CURVES[g][metric];
    const pts = (records || []).filter(r => r && r[metric] != null && r[metric] !== '' && !isNaN(Number(r[metric]))).map(r => ({
      m: Math.max(0, Math.min(36, Number(r.month))),
      v: Number(r[metric])
    })).sort((a, b) => a.m - b.m);

    const allVals = [];
    curves.forEach(c => { allVals.push(c[0], c[4]); });
    pts.forEach(p => allVals.push(p.v));
    const minY = Math.floor((Math.min(...allVals) - 0.8) * 10) / 10;
    const maxY = Math.ceil((Math.max(...allVals) + 0.8) * 10) / 10;
    const spanY = Math.max(1, maxY - minY);

    const W = 380, H = 206, padL = 36, padR = 26, padT = 16, padB = 28;
    const innerW = W - padL - padR, innerH = H - padT - padB;
    const sx = m => padL + (m / 36) * innerW;
    const sy = v => padT + innerH - ((v - minY) / spanY) * innerH;

    const polyFor = k => ms.map((m, i) => `${sx(m).toFixed(1)},${sy(curves[i][k]).toFixed(1)}`).join(' ');
    const bandTop = ms.map((m, i) => `${sx(m).toFixed(1)},${sy(curves[i][3]).toFixed(1)}`);
    const bandBot = ms.slice().reverse().map((m, ri) => {
      const i = ms.length - 1 - ri;
      return `${sx(m).toFixed(1)},${sy(curves[i][1]).toFixed(1)}`;
    });
    const bandPath = `M${bandTop.join(' L')} L${bandBot.join(' L')} Z`;

    const yTicks = 4;
    const gridLines = [];
    for (let i = 0; i <= yTicks; i++) {
      const val = minY + (spanY * i) / yTicks;
      const y = sy(val);
      gridLines.push(`<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3"/>`);
      gridLines.push(`<text x="${padL - 5}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="9.5">${val.toFixed(metric === 'weight' ? 1 : 0)}</text>`);
    }

    const xTicks = [0, 6, 12, 18, 24, 30, 36];
    const xLabels = xTicks.map(m => `<text x="${sx(m).toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--muted)" font-size="9.5">${m}月</text>`).join('');
    const curX = curMonth != null ? `<line x1="${sx(Math.min(36, Math.max(0, curMonth))).toFixed(1)}" y1="${padT}" x2="${sx(Math.min(36, Math.max(0, curMonth))).toFixed(1)}" y2="${H - padB}" stroke="var(--primary)" stroke-width="1" stroke-dasharray="2 3" opacity="0.55"/>` : '';

    const babyLine = pts.length > 1 ? `<polyline points="${pts.map(p => `${sx(p.m).toFixed(1)},${sy(p.v).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--primary)" stroke-width="2.4" stroke-linejoin="round"/>` : '';
    const babyDots = pts.map((p, i) => `<circle cx="${sx(p.m).toFixed(1)}" cy="${sy(p.v).toFixed(1)}" r="${i === pts.length - 1 ? 5 : 3.6}" fill="var(--primary)" stroke="var(--card)" stroke-width="1.5"/>`).join('');

    const lastC = curves[curves.length - 1];
    const endLabels = [
      `<text x="${W - padR + 3}" y="${(sy(lastC[4]) + 3).toFixed(1)}" fill="var(--muted)" font-size="8.5">97</text>`,
      `<text x="${W - padR + 3}" y="${(sy(lastC[2]) + 3).toFixed(1)}" fill="var(--ok)" font-size="8.5" font-weight="700">50</text>`,
      `<text x="${W - padR + 3}" y="${(sy(lastC[0]) + 3).toFixed(1)}" fill="var(--muted)" font-size="8.5">3</text>`
    ].join('');

    const unit = metric === 'weight' ? 'kg' : 'cm';
    const mName = metric === 'weight' ? '体重' : metric === 'height' ? '身长/身高' : '头围';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="WHO ${g === 'girl' ? '女宝' : '男宝'}${mName}百分位曲线(${unit})">
      ${gridLines.join('')}
      <path d="${bandPath}" fill="var(--ok)" opacity="0.13"/>
      <polyline points="${polyFor(4)}" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.7"/>
      <polyline points="${polyFor(3)}" fill="none" stroke="var(--ok)" stroke-width="1" opacity="0.45"/>
      <polyline points="${polyFor(2)}" fill="none" stroke="var(--ok)" stroke-width="2"/>
      <polyline points="${polyFor(1)}" fill="none" stroke="var(--ok)" stroke-width="1" opacity="0.45"/>
      <polyline points="${polyFor(0)}" fill="none" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.7"/>
      ${curX}
      ${babyLine}
      ${babyDots}
      ${xLabels}
      ${endLabels}
      <text x="${padL}" y="11" fill="var(--muted)" font-size="9">WHO ${g === 'girl' ? '女宝' : '男宝'}${mName} (${unit}) · 绿带为 P15–P85</text>
    </svg>`;
  },

  // ID 与本地接种记录绑定。overlap 标识可能重叠的抗原和剂次，仅提示核对，不推断免疫状态。
  VACCINES: (() => {
    const rows = [];
    function add(id, month, name, fee, note, overlap = [], ageLabel = '', through = month) {
      rows.push({id:'v_'+id, month, through, name, fee, note, overlap,
        ageLabel:ageLabel || (month === 0 ? '出生' : month >= 36 ? month/12+' 岁' : month+' 月龄')});
    }
    const free = '免费', paid = '自费', local = '因地而异';
    add('hepb1',0,'乙肝 第 1 剂',free,'出生后 24 小时内。');
    add('bcg',0,'卡介苗',free,'出生时接种。');
    add('hepb2',1,'乙肝 第 2 剂',free,'');
    add('hepb3',6,'乙肝 第 3 剂',free,'');

    add('ipv1',2,'脊灰 IPV 第 1 剂',free,'注射灭活疫苗。',['polio1']);
    add('ipv2',3,'脊灰 IPV 第 2 剂',free,'注射灭活疫苗。',['polio2']);
    add('bopv3',4,'脊灰 bOPV 第 3 剂',free,'口服减毒活疫苗。',['polio3']);
    add('ipv3',4,'脊灰 IPV 第 3 剂',paid,'注射替代口服，部分地区免费。',['polio3']);
    add('ipv4',18,'脊灰 IPV 第 4 剂',paid,'全程灭活方案可在 18 月龄或 4 岁加强，按产品及门诊安排择一。部分地区免费。',['polio4'],'18 月龄或 4 岁');
    add('bopv4',48,'脊灰 bOPV 第 4 剂',free,'常规口服加强。已按程序完成 4 剂含 IPV 疫苗者无需再口服。',['polio4']);

    [2,4,6,18,72].forEach((month,i) => {
      const n = i+1;
      add('dtap'+n,month,'百白破 第 '+n+' 剂',free,n===5?'6 岁加强，注意核对既往接种史。':'',['dtap'+n]);
    });
    [2,3,4,18].forEach((month,i)=>{
      const n = i+1;
      add('pent'+n,month,'五联 第 '+n+' 剂',paid,'含百白破、脊灰 IPV 和 Hib。',['dtap'+n,'polio'+n,'hib'+n]);
      add('quad'+n,month,'四联 第 '+n+' 剂',paid,'含百白破和 Hib，不含脊灰。',['dtap'+n,'hib'+n]);
      add('hib'+n,month,'Hib 单苗 第 '+n+' 剂',paid,'b 型流感嗜血杆菌疫苗。剂数随起始年龄和产品而变。',['hib'+n]);
    });

    add('rv1',1,'轮状病毒 第 1 剂',paid,'五价口服首剂为 6–12 周龄。其他产品程序不同。',[],'6–12 周龄',3);
    add('rv2',2,'五价轮状病毒 第 2 剂',paid,'按首剂日期计算，不固定在某个月龄。',[],'距首剂 4–10 周',5);
    add('rv3',3,'五价轮状病毒 第 3 剂',paid,'距第 2 剂 4–10 周，须在 32 周龄内完成。',[],'最晚 32 周龄',7);
    [2,4,6,12].forEach((month,i)=>add('pcv'+(i+1),month,'13 价肺炎球菌疫苗 第 '+(i+1)+' 剂',paid,
      i===3?'加强剂。':'婴儿期起种示例，按产品和起种年龄核对。',[],i===3?'12–15 月龄':'',i===3?15:month));
    add('mena1',6,'A 群流脑多糖 第 1 剂',free,'',['men1']);
    add('mena2',9,'A 群流脑多糖 第 2 剂',free,'与第 1 剂间隔至少 3 个月。',['men2']);
    add('menac',36,'A+C 群流脑多糖 第 1 剂',free,'',['men3']);
    add('menac2',72,'A+C 群流脑多糖 第 2 剂',free,'与上一剂至少间隔 3 年。',['men4']);
    add('menc1',3,'流脑结合疫苗 · 基础免疫',paid,'AC 或 ACYW135 结合疫苗可有不同起种年龄和剂数。按门诊确认的基础免疫全程记录。',['men1','men2'],'按产品核对',9);
    add('menc2',36,'流脑疫苗 · 自费加强选择',paid,'可咨询四价流脑疫苗，是否替代本次 A+C 群疫苗以门诊核定为准。',['men3']);
    add('flu1',6,'流感疫苗 · 首剂',paid,'满 6 月龄可咨询。每年按当季通知接种，部分地区免费。',[],'6 月龄起');
    add('flu2',7,'流感灭活疫苗 · 首次接种第 2 剂',paid,'首次接种需两剂时，间隔至少 4 周。',[],'首剂后至少 4 周');
    add('ev71_1',6,'手足口病 EV71 第 1 剂',paid,'仅针对 EV71。');
    add('ev71_2',7,'手足口病 EV71 第 2 剂',paid,'与第 1 剂间隔 1 个月。');
    add('mmr1',8,'麻腮风 第 1 剂',free,'');
    add('mmr2',18,'麻腮风 第 2 剂',free,'');
    add('je1',8,'乙脑减毒活疫苗 第 1 剂',free,'减毒方案共 2 剂。',['je1','je2']);
    add('je2',24,'乙脑减毒活疫苗 第 2 剂',free,'',['je3']);
    [8,8,24,72].forEach((month,i)=>add('jei'+(i+1),month,'乙脑灭活疫苗 第 '+(i+1)+' 剂',local,
      i===1?'与首剂间隔 7–10 天。':'灭活方案共 4 剂，与减毒方案择一。',['je'+(i+1)]));
    add('var1',12,'水痘疫苗 第 1 剂',local,'部分地区免费，接种时间按当地安排。',[],'12–18 月龄',18);
    add('var2',48,'水痘疫苗 第 2 剂',local,'此处以 4 岁为例，具体年龄按当地程序。');
    add('hepa',18,'甲肝减毒活疫苗',free,'单剂方案。',['ha1','ha2']);
    add('hai1',18,'甲肝灭活疫苗 第 1 剂',local,'灭活方案共 2 剂，与减毒方案择一。',['ha1']);
    add('hai2',24,'甲肝灭活疫苗 第 2 剂',local,'与首剂至少间隔 6 个月，按门诊预约接种。',['ha2']);
    return rows.sort((a,b)=>a.month-b.month || a.ageLabel.localeCompare(b.ageLabel,'zh-CN'));
  })(),

  VACCINE_CARE_TIPS: [
    '接种后务必在门诊留观 30 分钟，无异常再离开。',
    '当天可正常洗澡但避开针眼用力搓洗；出现轻微红肿硬结前 24h 可冷敷，48h 后仍硬可温敷。',
    '常见低热（＜38.5℃）与哭闹多 1–2 天自愈；多喝奶/水，高热或精神萎靡随时就医。',
    '具体排期以当地社区接种本与医生核对为准；早产儿一般按实际出生月龄接种。'
  ],

  FEVER_MEDS: [
    { key: 'acet_drop', name: '对乙酰氨基酚滴剂', spec: '100 mg/ml（泰诺林滴剂等常见规格）', conc: 100, minM: 3, mgLo: 10, mgHi: 15, maxMg: 500, intervalH: 4, intervalTxt: '间隔 4–6 小时，24h 不超过 4–5 次' },
    { key: 'acet_susp', name: '对乙酰氨基酚混悬液', spec: '32 mg/ml（160mg/5ml 常见规格）', conc: 32, minM: 3, mgLo: 10, mgHi: 15, maxMg: 500, intervalH: 4, intervalTxt: '间隔 4–6 小时，24h 不超过 4–5 次' },
    { key: 'ibu_drop', name: '布洛芬混悬滴剂', spec: '40 mg/ml（美林滴剂常见规格）', conc: 40, minM: 6, mgLo: 5, mgHi: 10, maxMg: 400, intervalH: 6, intervalTxt: '间隔 6–8 小时，24h 不超过 4 次' },
    { key: 'ibu_susp', name: '布洛芬混悬液', spec: '20 mg/ml（100mg/5ml 常见规格）', conc: 20, minM: 6, mgLo: 5, mgHi: 10, maxMg: 400, intervalH: 6, intervalTxt: '间隔 6–8 小时，24h 不超过 4 次' }
  ],

  calcFeverDose(weightKg, actualMonth, medKey) {
    const m = Number(actualMonth) || 1;
    const med = this.FEVER_MEDS.find(x => x.key === medKey) || this.FEVER_MEDS[0];
    if (m < 3) {
      return { blocked: true, reason: '＜3 月龄发热 ≥38.0℃ 必须立刻急诊评估，严禁自行先喂退烧药掩盖病情！', med };
    }
    if (m < med.minM) {
      return { blocked: true, reason: `6 月龄以下严禁使用布洛芬！第 ${m} 月龄仅可遵医嘱选用单一成分对乙酰氨基酚。`, med };
    }
    const w = parseFloat(weightKg);
    if (!w || isNaN(w) || w < 2 || w > 40) {
      return { needWeight: true, med };
    }
    const mgLo = Math.min(w * med.mgLo, med.maxMg);
    const mgHi = Math.min(w * med.mgHi, med.maxMg);
    const mlLo = (mgLo / med.conc).toFixed(1);
    const mlHi = (mgHi / med.conc).toFixed(1);
    return {
      blocked: false,
      med,
      weight: w,
      mgLo: Math.round(mgLo),
      mgHi: Math.round(mgHi),
      mlLo,
      mlHi
    };
  }
};
