window.APP_DIAGRAMS = {
  temp_u3: `<svg viewBox="0 0 320 120" role="img" aria-label="小于3月龄38度发热警示图">
    <rect x="0" y="0" width="320" height="120" rx="12" fill="var(--soft)"/>
    <rect x="28" y="42" width="142" height="28" rx="14" fill="var(--card)" stroke="var(--border)" stroke-width="2"/>
    <rect x="38" y="51" width="96" height="10" rx="5" fill="var(--err)"/>
    <line x1="134" y1="34" x2="134" y2="78" stroke="var(--err)" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="134" y="27" text-anchor="middle" fill="var(--err)" font-size="11.5" font-weight="700">38.0℃ 红线</text>
    <text x="99" y="96" text-anchor="middle" fill="var(--muted)" font-size="11">电子体温计（腋/耳/肛温）</text>
    <rect x="190" y="22" width="110" height="76" rx="12" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.5"/>
    <text x="245" y="47" text-anchor="middle" fill="var(--err)" font-size="13" font-weight="700">立刻去急诊</text>
    <text x="245" y="67" text-anchor="middle" fill="var(--text)" font-size="11">× 勿先喂退烧药</text>
    <text x="245" y="84" text-anchor="middle" fill="var(--text)" font-size="11">× 勿捂厚被子</text>
  </svg>`,

  breath: `<svg viewBox="0 0 320 132" role="img" aria-label="三凹征呼吸困难示意图">
    <rect x="0" y="0" width="320" height="132" rx="12" fill="var(--soft)"/>
    <!-- 头部与胸廓简图 -->
    <circle cx="96" cy="30" r="18" fill="var(--card)" stroke="var(--muted)" stroke-width="2"/>
    <path d="M84 46 C64 50,58 76,62 114 L130 114 C134 76,128 50,108 46 Z" fill="var(--card)" stroke="var(--muted)" stroke-width="2"/>
    <!-- 三凹征红点标注 -->
    <circle cx="96" cy="54" r="5" fill="var(--err)"/>
    <circle cx="76" cy="60" r="4.5" fill="var(--err)"/>
    <circle cx="116" cy="60" r="4.5" fill="var(--err)"/>
    <path d="M72 80 Q84 85 92 80 M100 80 Q108 85 120 80 M72 92 Q84 97 92 92 M100 92 Q108 97 120 92" stroke="var(--err)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <!-- 鼻翼扇动示意 -->
    <text x="96" y="34" text-anchor="middle" fill="var(--muted)" font-size="10">鼻翼</text>
    <!-- 指示线与右侧文字 -->
    <line x1="101" y1="54" x2="156" y2="34" stroke="var(--err)" stroke-width="1.4"/>
    <text x="162" y="38" fill="var(--err)" font-size="11.5" font-weight="700">① 胸骨上窝吸气内陷</text>
    <line x1="120" y1="60" x2="156" y2="60" stroke="var(--err)" stroke-width="1.4"/>
    <text x="162" y="64" fill="var(--err)" font-size="11.5" font-weight="700">② 锁骨上窝吸气凹陷</text>
    <line x1="122" y1="86" x2="156" y2="86" stroke="var(--err)" stroke-width="1.4"/>
    <text x="162" y="90" fill="var(--err)" font-size="11.5" font-weight="700">③ 肋间隙明显凹陷</text>
    <text x="162" y="112" fill="var(--text)" font-size="10.5">静息频率：&lt;2月≥60 · 2-12月≥50 · 1-3岁≥40</text>
  </svg>`,

  lethargy: `<svg viewBox="0 0 320 120" role="img" aria-label="精神状态好坏对比示意图">
    <rect x="0" y="0" width="320" height="120" rx="12" fill="var(--soft)"/>
    <!-- 左：正常状态 -->
    <rect x="14" y="14" width="138" height="92" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
    <circle cx="83" cy="48" r="21" fill="var(--card)" stroke="var(--ok)" stroke-width="2"/>
    <circle cx="76" cy="44" r="2.6" fill="var(--text)"/>
    <circle cx="90" cy="44" r="2.6" fill="var(--text)"/>
    <path d="M75 54 Q83 61 91 54" stroke="var(--ok)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <text x="83" y="84" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="700">✓ 相对安心观察</text>
    <text x="83" y="98" text-anchor="middle" fill="var(--text)" font-size="10.5">退烧后有眼神互动玩耍</text>
    <!-- 右：急症状态 -->
    <rect x="168" y="14" width="138" height="92" rx="10" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.5"/>
    <circle cx="237" cy="48" r="21" fill="var(--card)" stroke="var(--err)" stroke-width="2"/>
    <line x1="227" y1="45" x2="234" y2="45" stroke="var(--err)" stroke-width="2.2"/>
    <line x1="240" y1="45" x2="247" y2="45" stroke="var(--err)" stroke-width="2.2"/>
    <path d="M230 57 Q237 53 244 57" stroke="var(--err)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <text x="237" y="84" text-anchor="middle" fill="var(--err)" font-size="11.5" font-weight="700">! 立刻就医评估</text>
    <text x="237" y="98" text-anchor="middle" fill="var(--text)" font-size="10.5">软塌嗜睡叫不醒 / 尖叫</text>
  </svg>`,

  dehydration: `<svg viewBox="0 0 320 124" role="img" aria-label="脱水三信号示意图">
    <rect x="0" y="0" width="320" height="124" rx="12" fill="var(--soft)"/>
    <g transform="translate(14,16)">
      <rect x="0" y="0" width="90" height="92" rx="10" fill="var(--card)" stroke="var(--err)" stroke-width="1.5"/>
      <path d="M24 58 C24 34,42 22,58 26 C46 31,42 35,34 30 C46 28,68 36,68 58 Z" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.8"/>
      <text x="45" y="74" text-anchor="middle" fill="var(--err)" font-size="11" font-weight="700">前囟凹陷</text>
      <text x="45" y="86" text-anchor="middle" fill="var(--muted)" font-size="9.5">明显低于颅骨</text>
    </g>
    <g transform="translate(115,16)">
      <rect x="0" y="0" width="90" height="92" rx="10" fill="var(--card)" stroke="var(--err)" stroke-width="1.5"/>
      <path d="M22 30 L68 30 L62 60 Q45 64 28 60 Z" fill="var(--soft)" stroke="var(--muted)" stroke-width="1.8"/>
      <text x="45" y="49" text-anchor="middle" fill="var(--err)" font-size="11" font-weight="700">全干!</text>
      <text x="45" y="74" text-anchor="middle" fill="var(--err)" font-size="11" font-weight="700">6–8h 无尿</text>
      <text x="45" y="86" text-anchor="middle" fill="var(--muted)" font-size="9.5">尿色深黄极少</text>
    </g>
    <g transform="translate(216,16)">
      <rect x="0" y="0" width="90" height="92" rx="10" fill="var(--card)" stroke="var(--err)" stroke-width="1.5"/>
      <circle cx="45" cy="40" r="18" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.8"/>
      <path d="M36 37 L41 37 M49 37 L54 37 M38 48 Q45 45 52 48" stroke="var(--err)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <text x="45" y="74" text-anchor="middle" fill="var(--err)" font-size="11" font-weight="700">哭时无泪</text>
      <text x="45" y="86" text-anchor="middle" fill="var(--muted)" font-size="9.5">口唇干燥发黏</text>
    </g>
  </svg>`,

  seizure: `<svg viewBox="0 0 320 124" role="img" aria-label="热性惊厥正误处理图">
    <rect x="0" y="0" width="320" height="124" rx="12" fill="var(--soft)"/>
    <!-- 正确侧卧 -->
    <rect x="14" y="14" width="138" height="96" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
    <ellipse cx="83" cy="54" rx="34" ry="12" fill="var(--card)" stroke="var(--ok)" stroke-width="2"/>
    <circle cx="48" cy="46" r="11" fill="var(--card)" stroke="var(--ok)" stroke-width="2"/>
    <path d="M40 52 L44 55" stroke="var(--ok)" stroke-width="2"/>
    <text x="83" y="82" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="700">✓ 平坦侧卧 + 计时</text>
    <text x="83" y="98" text-anchor="middle" fill="var(--text)" font-size="10">防呕吐误吸 · 超5分打120</text>
    <!-- 错误做法 -->
    <rect x="168" y="14" width="138" height="96" rx="10" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.5"/>
    <circle cx="237" cy="46" r="18" fill="var(--card)" stroke="var(--err)" stroke-width="2"/>
    <line x1="224" y1="50" x2="250" y2="42" stroke="var(--err)" stroke-width="3" stroke-linecap="round"/>
    <path d="M225 34 L249 58 M249 34 L225 58" stroke="var(--err)" stroke-width="2.2" opacity="0.75"/>
    <text x="237" y="82" text-anchor="middle" fill="var(--err)" font-size="11.5" font-weight="700">× 绝不塞嘴 / 掐人中</text>
    <text x="237" y="98" text-anchor="middle" fill="var(--text)" font-size="10">× 不按压摇晃抽搐肢体</text>
  </svg>`,

  purpura: `<svg viewBox="0 0 320 124" role="img" aria-label="玻璃杯按压测试褪色与不褪色对比图">
    <rect x="0" y="0" width="320" height="124" rx="12" fill="var(--soft)"/>
    <!-- 左：褪色 -->
    <rect x="14" y="14" width="138" height="96" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    <rect x="34" y="28" width="98" height="36" rx="8" fill="var(--primary-soft)"/>
    <circle cx="52" cy="46" r="4" fill="var(--err)" opacity="0.65"/>
    <circle cx="114" cy="46" r="4" fill="var(--err)" opacity="0.65"/>
    <!-- 玻璃杯底 -->
    <circle cx="83" cy="46" r="18" fill="var(--card)" fill-opacity="0.88" stroke="var(--ok)" stroke-width="2"/>
    <text x="83" y="50" text-anchor="middle" fill="var(--muted)" font-size="10">变淡</text>
    <text x="83" y="82" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="700">✓ 按压褪色(多良性)</text>
    <text x="83" y="98" text-anchor="middle" fill="var(--muted)" font-size="10">透明玻璃杯压皮疹观察</text>
    <!-- 右：不褪色紫癜 -->
    <rect x="168" y="14" width="138" height="96" rx="10" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.5"/>
    <rect x="188" y="28" width="98" height="36" rx="8" fill="var(--primary-soft)"/>
    <circle cx="237" cy="46" r="18" fill="var(--card)" fill-opacity="0.72" stroke="var(--err)" stroke-width="2"/>
    <circle cx="230" cy="42" r="4.2" fill="#8b1e3f"/>
    <circle cx="243" cy="48" r="3.8" fill="#8b1e3f"/>
    <circle cx="235" cy="52" r="3.2" fill="#8b1e3f"/>
    <text x="237" y="82" text-anchor="middle" fill="var(--err)" font-size="11.5" font-weight="700">! 不褪色紫癜/急诊</text>
    <text x="237" y="98" text-anchor="middle" fill="var(--text)" font-size="10">透过杯底红紫点清晰仍在</text>
  </svg>`,

  vomit_stool: `<svg viewBox="0 0 320 120" role="img" aria-label="异常呕吐与大便警示色卡">
    <rect x="0" y="0" width="320" height="120" rx="12" fill="var(--soft)"/>
    <g transform="translate(14,16)">
      <rect x="0" y="0" width="90" height="88" rx="10" fill="var(--card)" stroke="var(--err)" stroke-width="1.5"/>
      <circle cx="26" cy="42" r="11" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.8"/>
      <path d="M38 42 Q58 24 78 56" stroke="var(--err)" stroke-width="3" fill="none" stroke-linecap="round"/>
      <text x="45" y="72" text-anchor="middle" fill="var(--err)" font-size="11" font-weight="700">喷射呕吐</text>
      <text x="45" y="83" text-anchor="middle" fill="var(--muted)" font-size="9.5">强力抛物线吐</text>
    </g>
    <g transform="translate(115,16)">
      <rect x="0" y="0" width="90" height="88" rx="10" fill="var(--card)" stroke="var(--err)" stroke-width="1.5"/>
      <rect x="20" y="20" width="50" height="32" rx="8" fill="#8ca83e" stroke="var(--border)" stroke-width="1"/>
      <text x="45" y="72" text-anchor="middle" fill="var(--err)" font-size="11" font-weight="700">黄绿胆汁</text>
      <text x="45" y="83" text-anchor="middle" fill="var(--muted)" font-size="9.5">警惕肠梗阻</text>
    </g>
    <g transform="translate(216,16)">
      <rect x="0" y="0" width="90" height="88" rx="10" fill="var(--card)" stroke="var(--err)" stroke-width="1.5"/>
      <rect x="20" y="20" width="50" height="32" rx="8" fill="#7d1f2a" stroke="var(--border)" stroke-width="1"/>
      <text x="45" y="72" text-anchor="middle" fill="var(--err)" font-size="11" font-weight="700">果酱/血便</text>
      <text x="45" y="83" text-anchor="middle" fill="var(--muted)" font-size="9.5">警惕肠套叠</text>
    </g>
  </svg>`,

  head_fall: `<svg viewBox="0 0 320 120" role="img" aria-label="高处坠落后瞳孔不等大警示图">
    <rect x="0" y="0" width="320" height="120" rx="12" fill="var(--soft)"/>
    <rect x="18" y="14" width="128" height="92" rx="10" fill="var(--err-soft)" stroke="var(--err)" stroke-width="1.5"/>
    <!-- 瞳孔不等大 -->
    <circle cx="58" cy="48" r="16" fill="var(--card)" stroke="var(--err)" stroke-width="1.8"/>
    <circle cx="58" cy="48" r="4" fill="var(--text)"/>
    <circle cx="106" cy="48" r="16" fill="var(--card)" stroke="var(--err)" stroke-width="1.8"/>
    <circle cx="106" cy="48" r="9.5" fill="var(--text)"/>
    <text x="82" y="82" text-anchor="middle" fill="var(--err)" font-size="11.5" font-weight="700">! 瞳孔明显不等大</text>
    <text x="82" y="96" text-anchor="middle" fill="var(--text)" font-size="10">立即急诊排查颅内伤</text>
    <!-- 48h 观察列表 -->
    <rect x="160" y="14" width="142" height="92" rx="10" fill="var(--card)" stroke="var(--border)" stroke-width="1.5"/>
    <text x="172" y="34" fill="var(--err)" font-size="11.5" font-weight="700">坠落后 48h 必盯信号：</text>
    <text x="172" y="53" fill="var(--text)" font-size="11">• 频繁呕吐 / 嗜睡难醒</text>
    <text x="172" y="71" fill="var(--text)" font-size="11">• 前囟鼓起膨隆 / 惊厥</text>
    <text x="172" y="89" fill="var(--text)" font-size="11">• 耳鼻流清液或血性液</text>
  </svg>`,

  choke_u1: `<svg viewBox="0 0 320 124" role="img" aria-label="1岁以下拍背压胸急救体位示意图">
    <rect x="0" y="0" width="320" height="124" rx="12" fill="var(--soft)"/>
    <rect x="14" y="14" width="138" height="96" rx="10" fill="var(--card)" stroke="var(--primary)" stroke-width="1.5"/>
    <line x1="36" y1="74" x2="128" y2="54" stroke="var(--muted)" stroke-width="6" stroke-linecap="round"/>
    <circle cx="42" cy="64" r="10" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/>
    <path d="M76 30 L76 49" stroke="var(--err)" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 43 L76 51 L82 43" stroke="var(--err)" stroke-width="2.2" fill="none"/>
    <text x="83" y="88" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">① 拍背 5 次</text>
    <text x="83" y="101" text-anchor="middle" fill="var(--muted)" font-size="9.5">头低臀高俯卧前臂</text>
    <rect x="168" y="14" width="138" height="96" rx="10" fill="var(--card)" stroke="var(--primary)" stroke-width="1.5"/>
    <line x1="190" y1="74" x2="282" y2="54" stroke="var(--muted)" stroke-width="6" stroke-linecap="round"/>
    <circle cx="196" cy="64" r="10" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/>
    <line x1="230" y1="30" x2="230" y2="50" stroke="var(--err)" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="237" y1="30" x2="237" y2="50" stroke="var(--err)" stroke-width="2.5" stroke-linecap="round"/>
    <text x="237" y="88" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">② 压胸 5 次</text>
    <text x="237" y="101" text-anchor="middle" fill="var(--muted)" font-size="9.5">仰卧双指按乳头连线下</text>
  </svg>`,

  choke_1p: `<svg viewBox="0 0 320 124" role="img" aria-label="1岁以上海姆立克急救示意图">
    <rect x="0" y="0" width="320" height="124" rx="12" fill="var(--soft)"/>
    <circle cx="102" cy="30" r="15" fill="var(--card)" stroke="var(--primary)" stroke-width="2"/>
    <rect x="82" y="47" width="40" height="58" rx="12" fill="var(--card)" stroke="var(--primary)" stroke-width="2"/>
    <!-- 肚脐与冲击点 -->
    <circle cx="102" cy="84" r="2.5" fill="var(--muted)"/>
    <circle cx="102" cy="70" r="6" fill="var(--err)"/>
    <path d="M102 68 Q94 56 102 48" stroke="var(--err)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M97 53 L102 47 L107 53" stroke="var(--err)" stroke-width="2" fill="none"/>
    <text x="150" y="34" fill="var(--primary)" font-size="12" font-weight="700">海姆立克急救法（≥1岁）</text>
    <text x="150" y="55" fill="var(--text)" font-size="11">1. 站/跪于孩子身后环抱</text>
    <text x="150" y="73" fill="var(--err)" font-size="11" font-weight="700">2. 拳眼抵“肚脐上两指”</text>
    <text x="150" y="91" fill="var(--text)" font-size="11">3. 快速向内向上冲击</text>
    <text x="150" y="108" fill="var(--muted)" font-size="10">同步让人打 120 · 禁盲抠喉</text>
  </svg>`
};
