// SUBJ02(고조파·전력품질) 답안지용 SVG 도식 - diagrams.js 이후에 로드되어 window.EXAM_SVGS 에 병합됨
window.EXAM_SVGS = Object.assign(window.EXAM_SVGS || {}, {
  // 비선형부하 고조파 발생원리 (사인파 전원 - 방형파 부하전류 - 고조파 성분)
  svg_h_generation: `
    <svg viewBox="0 0 420 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="96" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;고조파 전류 발생원리 : 비선형 부하(정류기)&gt;</text>
      <line x1="10" y1="52" x2="130" y2="52" stroke="#64748b" stroke-width="0.8"/>
      <path d="M10 52 Q 40 14 70 52 T 130 52" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <path d="M10 52 L10 30 L40 30 L40 52 L70 52 L70 74 L100 74 L100 52 L130 52" fill="none" stroke="#dc2626" stroke-width="1.4"/>
      <text x="70" y="90" text-anchor="middle" font-size="7.2" font-weight="700">① 정현파 전압(청) / ② 비정현 부하전류(적)</text>
      <text x="142" y="56" font-size="14" font-weight="800" fill="#334155">=</text>
      <line x1="160" y1="52" x2="270" y2="52" stroke="#64748b" stroke-width="0.8"/>
      <path d="M160 52 Q 190 14 220 52 T 270 52" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="215" y="90" text-anchor="middle" font-size="7.2" font-weight="700">기본파(60Hz) I₁</text>
      <text x="280" y="56" font-size="14" font-weight="800" fill="#334155">+</text>
      <line x1="295" y1="52" x2="410" y2="52" stroke="#64748b" stroke-width="0.8"/>
      <path d="M295 52 Q 302 28 310 52 T 325 52 T 340 52 T 355 52 T 370 52 T 385 52 T 400 52" fill="none" stroke="#7c3aed" stroke-width="1.4"/>
      <text x="352" y="90" text-anchor="middle" font-size="7.2" font-weight="700">고조파 I₃, I₅, I₇ … (n=mP±1)</text>
    </svg>`,

  // 3고조파 중성선 합성 (영상분)
  svg_h_neutral_sum: `
    <svg viewBox="0 0 420 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="96" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;3상4선식 중성선의 영상분(3고조파) 전류 합성&gt;</text>
      <g font-size="7.4" font-weight="700">
        <text x="8" y="31">R상 I₃=Im·sin3ωt</text>
        <text x="8" y="47">S상 I₃=Im·sin3(ωt-120°)=Im·sin3ωt</text>
        <text x="8" y="63">T상 I₃=Im·sin3(ωt-240°)=Im·sin3ωt</text>
        <text x="8" y="85" fill="#b91c1c" font-weight="800">N상 합성 I_N = 3·Im·sin3ωt  (동위상 → 산술합 3배)</text>
      </g>
      <line x1="215" y1="28" x2="330" y2="28" stroke="#2563eb" stroke-width="1.4"/><polygon points="330,25 338,28 330,31" fill="#2563eb"/>
      <line x1="215" y1="44" x2="330" y2="44" stroke="#2563eb" stroke-width="1.4"/><polygon points="330,41 338,44 330,47" fill="#2563eb"/>
      <line x1="215" y1="60" x2="330" y2="60" stroke="#2563eb" stroke-width="1.4"/><polygon points="330,57 338,60 330,63" fill="#2563eb"/>
      <rect x="342" y="22" width="68" height="44" rx="3" fill="#fef3c7" stroke="#d97706"/>
      <text x="376" y="38" text-anchor="middle" font-size="7.4" font-weight="800">비선형 부하</text>
      <text x="376" y="52" text-anchor="middle" font-size="7" font-weight="700">(SMPS 등)</text>
      <line x1="338" y1="76" x2="215" y2="76" stroke="#dc2626" stroke-width="2.2"/><polygon points="215,72 207,76 215,80" fill="#dc2626"/>
      <text x="395" y="80" text-anchor="end" font-size="7" font-weight="800" fill="#dc2626">중성선 3I₃</text>
    </svg>`,

  // 콘덴서-계통 병렬공진 등가회로
  svg_h_resonance: `
    <svg viewBox="0 0 420 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="96" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;고조파 등가회로와 병렬공진 (nX_L = X_C/n)&gt;</text>
      <circle cx="40" cy="55" r="15" fill="#fff" stroke="#334155" stroke-width="1.4"/>
      <text x="40" y="58" text-anchor="middle" font-size="8" font-weight="800">I_n</text>
      <text x="40" y="84" text-anchor="middle" font-size="7" font-weight="700">고조파 발생부하</text>
      <line x1="40" y1="40" x2="40" y2="28" stroke="#334155"/><line x1="40" y1="28" x2="360" y2="28" stroke="#334155"/>
      <line x1="40" y1="70" x2="40" y2="78" stroke="#334155"/><line x1="40" y1="78" x2="360" y2="78" stroke="#334155"/>
      <line x1="150" y1="28" x2="150" y2="42" stroke="#334155"/>
      <rect x="140" y="42" width="20" height="22" fill="#e0f2fe" stroke="#0369a1"/>
      <text x="150" y="57" text-anchor="middle" font-size="7.6" font-weight="800">nX₀</text>
      <line x1="150" y1="64" x2="150" y2="78" stroke="#334155"/>
      <text x="150" y="92" text-anchor="middle" font-size="7" font-weight="700">전원(계통) I_no</text>
      <line x1="270" y1="28" x2="270" y2="38" stroke="#334155"/>
      <rect x="260" y="38" width="20" height="14" fill="#fef9c3" stroke="#a16207"/>
      <text x="270" y="48" text-anchor="middle" font-size="7.4" font-weight="800">nX_L</text>
      <line x1="262" y1="60" x2="278" y2="60" stroke="#334155" stroke-width="1.6"/><line x1="262" y1="65" x2="278" y2="65" stroke="#334155" stroke-width="1.6"/>
      <line x1="270" y1="52" x2="270" y2="60" stroke="#334155"/><line x1="270" y1="65" x2="270" y2="78" stroke="#334155"/>
      <text x="270" y="92" text-anchor="middle" font-size="7" font-weight="700">콘덴서 회로 I_nc (-X_C/n)</text>
      <text x="395" y="48" text-anchor="end" font-size="7" font-weight="800" fill="#b91c1c">nX_L - X_C/n = 0</text>
      <text x="395" y="60" text-anchor="end" font-size="7" font-weight="800" fill="#b91c1c">→ 직렬공진(흡수)</text>
      <text x="395" y="74" text-anchor="end" font-size="7" font-weight="800" fill="#b91c1c">nX₀+(nX_L-X_C/n)≈0 → 병렬공진(확대)</text>
    </svg>`,

  // 능동필터 구성
  svg_h_active_filter: `
    <svg viewBox="0 0 420 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="96" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;능동필터(Active Filter) 구성 및 동작원리&gt;</text>
      <circle cx="30" cy="42" r="12" fill="#fff" stroke="#334155" stroke-width="1.4"/><circle cx="40" cy="42" r="12" fill="#fff" stroke="#334155" stroke-width="1.4"/>
      <text x="35" y="70" text-anchor="middle" font-size="7" font-weight="700">전원 I_s</text>
      <line x1="52" y1="42" x2="330" y2="42" stroke="#334155" stroke-width="1.4"/>
      <rect x="330" y="30" width="80" height="24" rx="3" fill="#fef3c7" stroke="#d97706"/>
      <text x="370" y="45" text-anchor="middle" font-size="7.6" font-weight="800">고조파 부하 I_L=I₁+I_H</text>
      <circle cx="270" cy="42" r="3" fill="#334155"/>
      <line x1="270" y1="42" x2="270" y2="62" stroke="#334155"/>
      <rect x="190" y="62" width="160" height="30" rx="3" fill="#dbeafe" stroke="#1d4ed8"/>
      <text x="270" y="74" text-anchor="middle" font-size="7.6" font-weight="800">인버터(IGBT) + DC 콘덴서</text>
      <text x="270" y="86" text-anchor="middle" font-size="7.2" font-weight="700">보상전류 I_e = -I_H (역위상)</text>
      <rect x="95" y="62" width="70" height="24" rx="3" fill="#ede9fe" stroke="#6d28d9"/>
      <text x="130" y="77" text-anchor="middle" font-size="7.4" font-weight="800">검출·제어부(CT)</text>
      <line x1="165" y1="74" x2="190" y2="74" stroke="#6d28d9" stroke-width="1.2"/>
      <text x="150" y="36" text-anchor="middle" font-size="7.2" font-weight="800" fill="#047857">I_s = I_L + I_e = I₁ (정현파)</text>
    </svg>`,

  // ITIC(CBEMA) 곡선 및 전원 외란 영역 (SUBJ02_07)
  svg_pq_itic_curve: `
    <svg viewBox="0 0 420 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="106" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;전자기기의 ITIC(CBEMA) 곡선 및 전원 교란 영역&gt;</text>
      <line x1="46" y1="22" x2="46" y2="92" stroke="#334155" stroke-width="1.2"/>
      <line x1="46" y1="92" x2="395" y2="92" stroke="#334155" stroke-width="1.2"/>
      <line x1="46" y1="58" x2="395" y2="58" stroke="#94a3b8" stroke-dasharray="3,2" stroke-width="0.9"/>
      <text x="42" y="27" text-anchor="end" font-size="6.8" font-weight="700">500%</text>
      <text x="42" y="42" text-anchor="end" font-size="6.8" font-weight="700">200%</text>
      <text x="42" y="61" text-anchor="end" font-size="6.8" font-weight="700" fill="#1d4ed8">100%</text>
      <text x="42" y="76" text-anchor="end" font-size="6.8" font-weight="700">70%</text>
      <text x="42" y="92" text-anchor="end" font-size="6.8" font-weight="700">0%</text>
      <path d="M120 24 L152 44 L178 50 L248 50 L248 53 L390 53" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <path d="M210 92 L210 73 L272 73 L272 67 L390 67" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <text x="155" y="33" font-size="7" font-weight="800" fill="#dc2626">임펄스·Transient</text>
      <text x="275" y="36" font-size="7.4" font-weight="800" fill="#b91c1c">금지구역 (소손·파괴)</text>
      <text x="275" y="47" font-size="6.8" font-weight="700" fill="#b91c1c">[Swell 110~120%]</text>
      <text x="125" y="66" text-anchor="middle" font-size="7.2" font-weight="800" fill="#047857">정상 기능 구역 (중단 없음)</text>
      <text x="325" y="83" text-anchor="middle" font-size="7" font-weight="800" fill="#1d4ed8">기능 중단 영역 [Sag · 순시정전]</text>
      <text x="152" y="102" text-anchor="middle" font-size="6.6" font-weight="700">1ms</text>
      <text x="210" y="102" text-anchor="middle" font-size="6.6" font-weight="700">20ms(1c)</text>
      <text x="272" y="102" text-anchor="middle" font-size="6.6" font-weight="700">0.5s</text>
      <text x="355" y="102" text-anchor="middle" font-size="6.6" font-weight="700">Steady State</text>
    </svg>`,

  // 순시전압강하(Sag) 및 DVR 보상 구성도 (SUBJ02_08)
  svg_pq_sag_dvr: `
    <svg viewBox="0 0 420 105" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="101" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;순시전압강하(Voltage Sag) 파형 및 동적전압강하보상기(DVR) 원리&gt;</text>
      <line x1="12" y1="54" x2="178" y2="54" stroke="#64748b" stroke-width="0.8"/>
      <path d="M14 54 Q24 24 34 54 T54 54 Q64 42 74 54 T94 54 T114 54 Q124 24 134 54 T154 54 T174 54" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="94" y="34" text-anchor="middle" font-size="7" font-weight="800" fill="#dc2626">Sag (0.1~0.9pu, 0.5c~1분)</text>
      <text x="94" y="92" text-anchor="middle" font-size="7" font-weight="700">단시간 정전(&lt;0.1pu)과 구분</text>
      <line x1="190" y1="22" x2="190" y2="96" stroke="#cbd5e1" stroke-dasharray="3,2"/>
      <circle cx="216" cy="40" r="11" fill="#fff" stroke="#334155" stroke-width="1.3"/>
      <text x="216" y="43" text-anchor="middle" font-size="7.5" font-weight="800">Vs</text>
      <line x1="227" y1="40" x2="290" y2="40" stroke="#334155" stroke-width="1.4"/>
      <rect x="290" y="31" width="38" height="18" rx="2" fill="#fef3c7" stroke="#d97706"/>
      <text x="309" y="43" text-anchor="middle" font-size="7" font-weight="800">직렬TR</text>
      <line x1="328" y1="40" x2="365" y2="40" stroke="#334155" stroke-width="1.4"/>
      <rect x="365" y="30" width="44" height="20" rx="2" fill="#dcfce7" stroke="#15803d"/>
      <text x="387" y="43" text-anchor="middle" font-size="7.2" font-weight="800">중요부하</text>
      <rect x="242" y="64" width="46" height="22" rx="2" fill="#dbeafe" stroke="#1d4ed8"/>
      <text x="265" y="78" text-anchor="middle" font-size="7" font-weight="800">DC+인버터</text>
      <line x1="288" y1="75" x2="309" y2="75" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="309" y1="75" x2="309" y2="49" stroke="#1d4ed8" stroke-width="1.2"/>
      <text x="358" y="76" text-anchor="middle" font-size="7" font-weight="800" fill="#1d4ed8">Vo = Vs + Vc (정전압 유지)</text>
    </svg>`,

  // 플리커(ΔV10) 및 SVC(FC-TCR) 보상 구성도 (SUBJ02_09)
  svg_pq_flicker_svc: `
    <svg viewBox="0 0 420 105" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="101" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;플리커 시감도계수(10Hz 최대) 및 무효전력 보상(SVC : FC-TCR)&gt;</text>
      <line x1="28" y1="24" x2="28" y2="82" stroke="#334155" stroke-width="1.2"/>
      <line x1="28" y1="82" x2="182" y2="82" stroke="#334155" stroke-width="1.2"/>
      <path d="M30 80 Q95 76 128 28 Q148 48 168 62" fill="none" stroke="#ca8a04" stroke-width="1.8"/>
      <line x1="128" y1="28" x2="128" y2="82" stroke="#94a3b8" stroke-dasharray="2,2"/>
      <text x="128" y="92" text-anchor="middle" font-size="6.8" font-weight="800" fill="#b45309">10Hz (a_f=1.0)</text>
      <text x="80" y="42" text-anchor="middle" font-size="7" font-weight="700">ΔV₁₀=√Σ(a_f·ΔVn)²</text>
      <line x1="194" y1="22" x2="194" y2="96" stroke="#cbd5e1" stroke-dasharray="3,2"/>
      <circle cx="218" cy="36" r="10" fill="#fff" stroke="#334155" stroke-width="1.3"/>
      <text x="218" y="39" text-anchor="middle" font-size="7.2" font-weight="800">전원</text>
      <line x1="228" y1="36" x2="352" y2="36" stroke="#334155" stroke-width="1.4"/>
      <rect x="352" y="26" width="56" height="20" rx="2" fill="#fee2e2" stroke="#dc2626"/>
      <text x="380" y="39" text-anchor="middle" font-size="7" font-weight="800">아크로·변동부하</text>
      <line x1="274" y1="36" x2="274" y2="54" stroke="#334155"/>
      <rect x="252" y="54" width="44" height="22" rx="2" fill="#dbeafe" stroke="#1d4ed8"/>
      <text x="274" y="68" text-anchor="middle" font-size="7" font-weight="800">FC (진상Qc)</text>
      <line x1="322" y1="36" x2="322" y2="54" stroke="#334155"/>
      <rect x="300" y="54" width="52" height="22" rx="2" fill="#fef3c7" stroke="#d97706"/>
      <text x="326" y="68" text-anchor="middle" font-size="7" font-weight="800">TCR (위상제어)</text>
      <text x="305" y="92" text-anchor="middle" font-size="7" font-weight="800" fill="#1d4ed8">Q_s = Q_L + Q_T 일정유지 (ΔV≈Xs·ΔQ/E 억제)</text>
    </svg>`,

  // 정전유도·전자유도 및 차폐선 등가회로 (SUBJ02_10)
  svg_pq_inductive: `
    <svg viewBox="0 0 420 105" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="101" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;정전유도·전자유도 및 차폐선 차폐계수(λ) 등가회로&gt;</text>
      <text x="95" y="27" text-anchor="middle" font-size="7.4" font-weight="800" fill="#1d4ed8">① 정전유도 (상호 C)</text>
      <circle cx="32" cy="40" r="6" fill="#fff" stroke="#334155"/><text x="32" y="42" text-anchor="middle" font-size="6.5">Ea</text>
      <circle cx="32" cy="58" r="6" fill="#fff" stroke="#334155"/><text x="32" y="60" text-anchor="middle" font-size="6.5">Eb</text>
      <circle cx="32" cy="76" r="6" fill="#fff" stroke="#334155"/><text x="32" y="78" text-anchor="middle" font-size="6.5">Ec</text>
      <line x1="38" y1="40" x2="120" y2="58" stroke="#64748b" stroke-dasharray="2,1"/>
      <line x1="38" y1="58" x2="120" y2="58" stroke="#64748b" stroke-dasharray="2,1"/>
      <line x1="38" y1="76" x2="120" y2="58" stroke="#64748b" stroke-dasharray="2,1"/>
      <circle cx="128" cy="58" r="7" fill="#fef3c7" stroke="#d97706"/><text x="128" y="60" text-anchor="middle" font-size="6.8" font-weight="800">Es</text>
      <line x1="128" y1="65" x2="128" y2="84" stroke="#334155"/>
      <text x="155" y="60" font-size="6.8" font-weight="700">Ca,Cb,Cc</text>
      <text x="95" y="96" text-anchor="middle" font-size="6.8" font-weight="700">Es=Σ(CiEi)/(ΣCi+Cs)</text>
      <line x1="195" y1="22" x2="195" y2="96" stroke="#cbd5e1" stroke-dasharray="3,2"/>
      <text x="308" y="27" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">② 전자유도 및 차폐선 (상호 M, λ)</text>
      <line x1="220" y1="40" x2="390" y2="40" stroke="#dc2626" stroke-width="1.6"/>
      <text x="305" y="36" text-anchor="middle" font-size="6.8" font-weight="800" fill="#dc2626">전력선 (영상전류 3I₀) → Z₁s, Z₁₂</text>
      <line x1="230" y1="58" x2="380" y2="58" stroke="#047857" stroke-width="1.6" stroke-dasharray="4,2"/>
      <text x="305" y="54" text-anchor="middle" font-size="6.8" font-weight="800" fill="#047857">차폐선 (양단접지, Zs, Z₂s)</text>
      <line x1="220" y1="76" x2="390" y2="76" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="305" y="72" text-anchor="middle" font-size="6.8" font-weight="800" fill="#1d4ed8">통신선 (유도전압 V₂ = -Z₁₂·3I₀·λ)</text>
      <text x="308" y="96" text-anchor="middle" font-size="6.8" font-weight="800">λ = |1 - (Z₁s·Z₂s)/(Zs·Z₁₂)| (최대 40% 경감)</text>
    </svg>`,

  // 노멀/커먼 모드 노이즈 및 Noise Cut Transformer (SUBJ02_11)
  svg_pq_noise_nct: `
    <svg viewBox="0 0 420 105" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="101" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="210" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;노이즈 침입모드(Normal / Common) 및 Noise Cut Transformer(NCT) 구조&gt;</text>
      <text x="92" y="28" text-anchor="middle" font-size="7.2" font-weight="800" fill="#1d4ed8">Normal(선간) vs Common(대지간)</text>
      <rect x="16" y="34" width="38" height="24" rx="2" fill="#fff" stroke="#334155"/><text x="35" y="49" text-anchor="middle" font-size="7" font-weight="700">전원</text>
      <line x1="54" y1="40" x2="132" y2="40" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="54" y1="52" x2="132" y2="52" stroke="#dc2626" stroke-width="1.4"/>
      <rect x="132" y="34" width="42" height="24" rx="2" fill="#fef3c7" stroke="#d97706"/><text x="153" y="49" text-anchor="middle" font-size="7" font-weight="700">기기</text>
      <text x="92" y="72" text-anchor="middle" font-size="6.8" font-weight="700">• Normal: 10~30kHz, 선간 반대위상</text>
      <text x="92" y="84" text-anchor="middle" font-size="6.8" font-weight="800" fill="#dc2626">• Common: 30kHz~10MHz, 기생C→GND</text>
      <line x1="194" y1="22" x2="194" y2="96" stroke="#cbd5e1" stroke-dasharray="3,2"/>
      <text x="308" y="28" text-anchor="middle" font-size="7.4" font-weight="800" fill="#047857">Noise Cut Transformer (다중 정전차폐)</text>
      <rect x="224" y="36" width="32" height="36" rx="2" fill="#e0f2fe" stroke="#0369a1"/><text x="240" y="57" text-anchor="middle" font-size="7" font-weight="800">1차</text>
      <line x1="268" y1="32" x2="268" y2="76" stroke="#ca8a04" stroke-width="1.8" stroke-dasharray="3,2"/>
      <line x1="274" y1="32" x2="274" y2="76" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="3,2"/>
      <line x1="280" y1="32" x2="280" y2="76" stroke="#ca8a04" stroke-width="1.8" stroke-dasharray="3,2"/>
      <rect x="292" y="36" width="32" height="36" rx="2" fill="#dcfce7" stroke="#15803d"/><text x="308" y="57" text-anchor="middle" font-size="7" font-weight="800">2차</text>
      <text x="366" y="46" text-anchor="middle" font-size="6.8" font-weight="700">1·2차 다중차폐</text>
      <text x="366" y="58" text-anchor="middle" font-size="6.8" font-weight="700">+ 코일 분리</text>
      <text x="366" y="70" text-anchor="middle" font-size="6.8" font-weight="800" fill="#047857">Common/Normal</text>
      <text x="308" y="92" text-anchor="middle" font-size="7" font-weight="800">외함·차폐판 접지 → 1·2차 정전·전자결합 차단</text>
    </svg>`
});
