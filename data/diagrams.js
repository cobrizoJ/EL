// Technical Engineering SVG Library for Exam Answer Sheets (Works offline & via file://)
// All SVGs use tight edge-to-edge viewBoxes and responsive 100% width scaling with zero empty margins.
window.EXAM_SVGS = {
  // 1. 구내 전력간선 개념도 (Topic 1 Q1)
  svg_feeder_concept: `
    <svg viewBox="4 8 406 98" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
        </marker>
        <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
      </defs>
      <!-- 특고압 인입 -->
      <text x="8" y="22" font-size="9.5" font-weight="700" fill="#475569">특고압 인입</text>
      <line x1="8" y1="30" x2="62" y2="30" stroke="#475569" stroke-width="1.6" stroke-dasharray="6,3" marker-end="url(#arr)"/>
      <!-- 변압기 / 배전반 박스 -->
      <rect x="65" y="12" width="88" height="62" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="88" cy="42" r="11" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="100" cy="42" r="11" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <text x="80" y="67" font-size="8.8" font-weight="800" fill="#1e293b">TR</text>
      <rect x="118" y="16" width="30" height="54" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="121" y="46" font-size="9" font-weight="800" fill="#1e3a8a">배전반</text>
      <!-- 발전기 G -->
      <circle cx="88" cy="92" r="11" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
      <text x="84" y="96" font-size="10" font-weight="800" fill="#92400e">G</text>
      <polyline points="99,92 133,92 133,70" fill="none" stroke="#b45309" stroke-width="1.5" marker-end="url(#arr)"/>
      <!-- 전력간선 (굵은 청색 실선) -->
      <line x1="148" y1="28" x2="255" y2="28" stroke="#1d4ed8" stroke-width="2.8" marker-end="url(#arrBlue)"/>
      <line x1="148" y1="58" x2="255" y2="58" stroke="#1d4ed8" stroke-width="2.8" marker-end="url(#arrBlue)"/>
      <rect x="170" y="34" width="64" height="17" rx="3" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="202" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4ed8">전력간선</text>
      <!-- 동력제어반 & 분전반 -->
      <rect x="258" y="16" width="56" height="24" rx="2" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.5"/>
      <text x="286" y="31" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0f172a">동력제어반</text>
      <rect x="258" y="48" width="56" height="24" rx="2" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="258" y1="72" x2="314" y2="48" stroke="#1e293b" stroke-width="1"/>
      <text x="286" y="64" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">분전반</text>
      <!-- 분기회로 (점선) -->
      <line x1="314" y1="22" x2="372" y2="22" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="314" y1="36" x2="372" y2="36" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>
      <circle cx="384" cy="22" r="9.5" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
      <text x="384" y="25.5" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">M</text>
      <circle cx="384" cy="39" r="9.5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="384" y="42.5" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">H</text>
      <line x1="314" y1="60" x2="396" y2="60" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>
      <circle cx="344" cy="60" r="6.5" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
      <circle cx="369" cy="60" r="6.5" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
      <circle cx="394" cy="60" r="6.5" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
      <text x="364" y="80" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">분기회로 (전등·콘센트)</text>
      <!-- 범례 -->
      <line x1="170" y1="94" x2="202" y2="94" stroke="#1d4ed8" stroke-width="2.8"/>
      <text x="207" y="97" font-size="8.8" font-weight="800" fill="#1e3a8a">구내전력간선</text>
      <line x1="286" y1="94" x2="316" y2="94" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>
      <text x="321" y="97" font-size="8.8" font-weight="700" fill="#475569">분기회로</text>
    </svg>`,

  // 2. 공동주택 세대수별 수용률 그래프 (Topic 1 Q1)
  svg_demand_factor_curve: `
    <svg viewBox="8 2 394 118" xmlns="http://www.w3.org/2000/svg">
      <text x="205" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">&lt;공동주택 세대수별 간선 수용률[%] 적용 그래프 (고층 / 괄호: 저층)&gt;</text>
      <!-- 축 -->
      <line x1="46" y1="22" x2="46" y2="98" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="46" y1="98" x2="396" y2="98" stroke="#1e293b" stroke-width="1.6"/>
      <text x="12" y="32" font-size="8.5" font-weight="700" fill="#475569">100%</text>
      <text x="16" y="68" font-size="8.5" font-weight="700" fill="#475569">50%</text>
      <text x="16" y="86" font-size="8.5" font-weight="700" fill="#475569">40%</text>
      <!-- 막대 & 곡선 (5구간 풀폭 배치) -->
      <rect x="66" y="28" width="38" height="70" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.3"/>
      <rect x="136" y="59" width="38" height="39" fill="#93c5fd" stroke="#2563eb" stroke-width="1.3"/>
      <rect x="206" y="66" width="38" height="32" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.3"/>
      <rect x="276" y="69" width="38" height="29" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.3"/>
      <rect x="344" y="72" width="38" height="26" fill="#2563eb" stroke="#1e40af" stroke-width="1.3"/>
      <polyline points="85,28 155,59 225,66 295,69 363,72" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <circle cx="85" cy="28" r="3.2" fill="#dc2626"/>
      <circle cx="155" cy="59" r="3.2" fill="#dc2626"/>
      <circle cx="225" cy="66" r="3.2" fill="#dc2626"/>
      <circle cx="295" cy="69" r="3.2" fill="#dc2626"/>
      <circle cx="363" cy="72" r="3.2" fill="#dc2626"/>
      <!-- 수치 라벨 -->
      <text x="85" y="24" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e3a8a">100%</text>
      <text x="155" y="54" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">55%(50)</text>
      <text x="225" y="61" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">45%(40)</text>
      <text x="295" y="64" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">42%(37)</text>
      <text x="363" y="67" text-anchor="middle" font-size="8.8" font-weight="800" fill="#dc2626">40%(35)</text>
      <!-- X축 라벨 -->
      <text x="85" y="112" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">1~4세대</text>
      <text x="155" y="112" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">16~20세대</text>
      <text x="225" y="112" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">50~100세대</text>
      <text x="295" y="112" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">400~550세대</text>
      <text x="363" y="112" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">850세대 초과</text>
    </svg>`,

  // 3. KDS 32 25 10 간선 설계 순서도 (Topic 1 Q2 - 와이드 풀폭 레이아웃)
  svg_kds_flowchart: `
    <svg viewBox="4 2 472 214" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="kdsArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
        </marker>
        <marker id="kdsRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
      </defs>
      <g font-size="9.2" font-weight="700" text-anchor="middle" fill="#0f172a">
        <rect x="76" y="4" width="328" height="19" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
        <text x="240" y="17">1. 부하목록 작성(용량·역률·수용률) → 2. 설계전류(IB) 산출</text>
        <line x1="240" y1="23" x2="240" y2="30" stroke="#1e293b" stroke-width="1.4" marker-end="url(#kdsArr)"/>

        <rect x="76" y="31" width="328" height="19" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
        <text x="240" y="44">3. 배선방식 결정 및 보정계수 반영 연속허용전류(IZ) 산출</text>
        <line x1="240" y1="50" x2="240" y2="57" stroke="#1e293b" stroke-width="1.4" marker-end="url(#kdsArr)"/>

        <rect x="68" y="58" width="344" height="22" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.7"/>
        <text x="240" y="72.5" fill="#1e3a8a" font-weight="800">4. 도체 단면적 및 과전류보호장치 정격 선정 (IB ≤ In ≤ IZ, I2 ≤ 1.45IZ)</text>
        <line x1="240" y1="80" x2="240" y2="87" stroke="#1e293b" stroke-width="1.4" marker-end="url(#kdsArr)"/>

        <rect x="76" y="88" width="328" height="21" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <text x="240" y="102" fill="#92400e" font-weight="800">5. 허용 전압강하 검증 (배선길이, 저압 3%·5% / 고압 6%·8%)</text>
        <!-- Feedback 1 (Right) -->
        <polyline points="404,98.5 454,98.5 454,69 414,69" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#kdsRed)"/>
        <text x="462" y="87" font-size="8.5" font-weight="800" fill="#dc2626">No(초과)</text>

        <line x1="240" y1="109" x2="240" y2="116" stroke="#1e293b" stroke-width="1.4" marker-end="url(#kdsArr)"/>
        <rect x="76" y="117" width="328" height="19" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
        <text x="240" y="130">6. 단락전류·지락전류(IS) 및 고장루프 임피던스 계산</text>
        <line x1="240" y1="136" x2="240" y2="143" stroke="#1e293b" stroke-width="1.4" marker-end="url(#kdsArr)"/>

        <rect x="76" y="144" width="328" height="21" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <text x="240" y="158" fill="#92400e" font-weight="800">7. 보호장치 협조 및 열적강도 평가 조정 (δ = IS/In, tn &lt; tz)</text>
        <!-- Feedback 2 (Left) -->
        <polyline points="76,154.5 26,154.5 26,69 66,69" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#kdsRed)"/>
        <text x="38" y="115" font-size="8.5" font-weight="800" fill="#dc2626">No(미달)</text>

        <line x1="240" y1="165" x2="240" y2="172" stroke="#1e293b" stroke-width="1.4" marker-end="url(#kdsArr)"/>
        <rect x="76" y="173" width="328" height="19" rx="3" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
        <text x="240" y="186" fill="#065f46" font-weight="800">8. 최종 도체 단면적 및 과전류보호장치 정격 확정</text>
        <line x1="240" y1="192" x2="240" y2="198" stroke="#1e293b" stroke-width="1.4" marker-end="url(#kdsArr)"/>

        <rect x="76" y="199" width="328" height="15" rx="3" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.4"/>
        <text x="240" y="210" font-size="8.6">9. 감전에 대한 보호 검증 및 대책 결정 (자동전원차단, RCD, 등전위본딩)</text>
      </g>
    </svg>`,

  // 4. IB <= In <= IZ 과부하 보호협조 수직선 다이어그램 (Topic 1 Q2)
  svg_ib_in_iz_coord: `
    <svg viewBox="14 2 336 98" xmlns="http://www.w3.org/2000/svg">
      <text x="182" y="14" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">&lt;도체 허용전류(IZ)와 보호장치(In, I2) 정격 협조 수직선도&gt;</text>
      <line x1="20" y1="54" x2="344" y2="54" stroke="#1e293b" stroke-width="2"/>
      <polygon points="344,54 335,49.5 335,58.5" fill="#1e293b"/>
      <text x="346" y="70" text-anchor="end" font-size="8.5" font-weight="800" fill="#475569">전류[A]</text>
      <!-- 눈금 포인트: IB, In, IZ, I2, 1.45IZ -->
      <line x1="55" y1="41" x2="55" y2="67" stroke="#2563eb" stroke-width="2.2"/>
      <text x="55" y="36" text-anchor="middle" font-size="9.8" font-weight="800" fill="#1d4ed8">IB</text>
      <text x="55" y="79" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">설계전류</text>

      <line x1="120" y1="41" x2="120" y2="67" stroke="#059669" stroke-width="2.2"/>
      <text x="120" y="36" text-anchor="middle" font-size="9.8" font-weight="800" fill="#059669">In</text>
      <text x="120" y="79" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">차단기정격</text>

      <line x1="188" y1="39" x2="188" y2="69" stroke="#0f172a" stroke-width="2.5"/>
      <text x="188" y="35" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">IZ</text>
      <text x="188" y="79" text-anchor="middle" font-size="8.2" fill="#0f172a" font-weight="800">도체허용전류</text>

      <line x1="250" y1="41" x2="250" y2="67" stroke="#d97706" stroke-width="2.2"/>
      <text x="250" y="36" text-anchor="middle" font-size="9.8" font-weight="800" fill="#b45309">I2</text>
      <text x="250" y="79" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">규약동작전류</text>

      <line x1="308" y1="39" x2="308" y2="69" stroke="#dc2626" stroke-width="2.4"/>
      <text x="308" y="35" text-anchor="middle" font-size="9.8" font-weight="800" fill="#dc2626">1.45 IZ</text>
      <text x="308" y="79" text-anchor="middle" font-size="8.2" fill="#dc2626" font-weight="800">과부하한계</text>

      <!-- 구간 브라켓 -->
      <path d="M 55,89 L 188,89" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="121" y="97" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1d4ed8">조건①: IB ≤ In ≤ IZ</text>
      <path d="M 250,89 L 308,89" stroke="#dc2626" stroke-width="1.6"/>
      <text x="279" y="97" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">조건②: I2 ≤ 1.45IZ</text>
    </svg>`,

  // 5. 단락전류 열적강도 특성 곡선 (Topic 1 Q2)
  svg_short_circuit_thermal: `
    <svg viewBox="12 2 312 108" xmlns="http://www.w3.org/2000/svg">
      <text x="168" y="13" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">&lt;도체 단락 열적강도(k²S²) 및 차단시간(tn &lt; tz) 협조 곡선&gt;</text>
      <line x1="44" y1="20" x2="44" y2="94" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="44" y1="94" x2="318" y2="94" stroke="#1e293b" stroke-width="1.6"/>
      <text x="16" y="30" font-size="8.5" font-weight="800" fill="#1e293b">시간 t</text>
      <text x="292" y="106" font-size="8.5" font-weight="800" fill="#1e293b">전류 I</text>
      <!-- 도체 허용 열적한계 곡선 (I²t = k²S²) -->
      <path d="M 75,22 Q 150,62 296,78" fill="none" stroke="#dc2626" stroke-width="2.1" stroke-dasharray="5,3"/>
      <text x="236" y="52" text-anchor="middle" font-size="8.6" font-weight="800" fill="#dc2626">도체 열적한계 (I²t = k²S²)</text>
      <!-- 차단기 동작특성 곡선 -->
      <path d="M 65,24 L 65,48 Q 115,52 155,74 L 290,74" fill="none" stroke="#1d4ed8" stroke-width="2.1"/>
      <text x="112" y="44" font-size="8.6" font-weight="800" fill="#1d4ed8">차단기 동작특성</text>
      <!-- 단락전류 IS 지점 비교 (tn < tz) -->
      <line x1="195" y1="59" x2="195" y2="94" stroke="#059669" stroke-width="1.4" stroke-dasharray="2,2"/>
      <circle cx="195" cy="60" r="3.4" fill="#dc2626"/>
      <circle cx="195" cy="74" r="3.4" fill="#1d4ed8"/>
      <text x="195" y="105" text-anchor="middle" font-size="8.6" font-weight="800" fill="#065f46">단락전류 IS</text>
      <text x="210" y="64" font-size="8.4" font-weight="800" fill="#dc2626">tz (도체 허용시간)</text>
      <text x="208" y="86" font-size="8.4" font-weight="800" fill="#1d4ed8">tn (차단시간) → tn &lt; tz 만족</text>
    </svg>`,

  // 6. 전압강하 벡터도 (Topic 2 Q1)
  svg_vdrop_phasor: `
    <svg viewBox="8 3 326 111" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="vArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
        </marker>
        <marker id="vBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
        <marker id="vRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
      </defs>
      <text x="12" y="15" font-size="9.2" font-weight="800" fill="#1e293b">&lt;전압강하 벡터도 (Es = Er + I(R+jX))&gt;</text>
      <text x="12" y="76" font-size="9.5" font-weight="800" fill="#1e293b">O</text>
      <!-- 수전단 전압 Er (수평) -->
      <line x1="24" y1="72" x2="180" y2="72" stroke="#1e293b" stroke-width="2.1" marker-end="url(#vArr)"/>
      <text x="102" y="66" font-size="10.2" font-weight="800" fill="#1e293b">Er (수전단전압)</text>
      <!-- 전류 I (뒤진 역률각 θr) -->
      <line x1="24" y1="72" x2="118" y2="106" stroke="#475569" stroke-width="1.6" marker-end="url(#vArr)"/>
      <text x="124" y="110" font-size="9.5" font-weight="800" fill="#475569">I (부하전류)</text>
      <path d="M 56,72 A 32,32 0 0,1 53,83" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <text x="62" y="84" font-size="8.8" font-weight="800" fill="#1e293b">θr</text>
      <!-- IR (I와 평행) -->
      <line x1="180" y1="72" x2="242" y2="94" stroke="#2563eb" stroke-width="1.8" marker-end="url(#vBlue)"/>
      <text x="200" y="95" font-size="9" font-weight="800" fill="#1d4ed8">IR</text>
      <!-- jIX (IR에 수직) -->
      <line x1="242" y1="94" x2="270" y2="20" stroke="#2563eb" stroke-width="1.8" marker-end="url(#vBlue)"/>
      <text x="240" y="55" font-size="9" font-weight="800" fill="#1d4ed8">jIX</text>
      <!-- 송전단 전압 Es -->
      <line x1="24" y1="72" x2="270" y2="20" stroke="#dc2626" stroke-width="2.2" marker-end="url(#vRed)"/>
      <text x="138" y="39" font-size="10.5" font-weight="800" fill="#dc2626">Es (송전단전압)</text>
      <!-- 수평 투영 보조선 -->
      <line x1="180" y1="72" x2="326" y2="72" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="242" y1="72" x2="242" y2="94" stroke="#64748b" stroke-width="1.2" stroke-dasharray="2,2"/>
      <line x1="270" y1="20" x2="270" y2="72" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="2,2"/>
      <text x="211" y="68" text-anchor="middle" font-size="8.3" font-weight="800" fill="#1d4ed8">IRcosθr</text>
      <text x="284" y="85" text-anchor="middle" font-size="8.3" font-weight="800" fill="#dc2626">IXsinθr</text>
      <text x="302" y="48" font-size="8.3" font-weight="700" fill="#475569">IXcosθr</text>
    </svg>`,

  // 7. 전압과 건설비 U자형 곡선 그래프 (Topic 2 Q1)
  svg_voltage_cost_curve: `
    <svg viewBox="10 2 324 122" xmlns="http://www.w3.org/2000/svg">
      <text x="172" y="13" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">&lt;배전전압과 건설비(전선비·절연비) 경제적 전압 선정 곡선&gt;</text>
      <line x1="42" y1="20" x2="42" y2="102" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="42" y1="102" x2="326" y2="102" stroke="#1e293b" stroke-width="1.6"/>
      <text x="13" y="34" font-size="8.5" font-weight="800" fill="#1e293b">건설비</text>
      <text x="300" y="115" font-size="8.5" font-weight="800" fill="#1e293b">전압(V)</text>
      <!-- 전선비용 (우하향) -->
      <path d="M 58,36 Q 135,84 298,93" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="280" y="87" font-size="8.6" font-weight="800" fill="#1d4ed8">전선비용(↘)</text>
      <!-- 절연비용 (우상향) -->
      <path d="M 58,92 Q 170,84 290,30" fill="none" stroke="#d97706" stroke-width="2"/>
      <text x="268" y="27" font-size="8.6" font-weight="800" fill="#b45309">절연·기기비(↗)</text>
      <!-- 총공사비 (U자 곡선) -->
      <path d="M 58,24 Q 172,72 292,22" fill="none" stroke="#dc2626" stroke-width="2.4"/>
      <text x="115" y="31" font-size="9.2" font-weight="800" fill="#dc2626">총 공사비</text>
      <!-- 경제적 전압 수직 점선 & 화살표 -->
      <line x1="175" y1="48" x2="175" y2="102" stroke="#059669" stroke-width="1.6" stroke-dasharray="3,2"/>
      <circle cx="175" cy="48" r="3.8" fill="#dc2626"/>
      <polygon points="175,103 171,111 179,111" fill="#059669"/>
      <text x="175" y="121" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">경제적인 전압 (최소점)</text>
    </svg>`,

  // 8. 4대 배전방식 인라인 결선도 4종 (Topic 2 Q2 - 표 셀 100% 확장형)
  svg_1p2w: `
    <svg viewBox="6 4 100 54" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22" cy="32" r="11" fill="#f8fafc" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M 16,32 Q 19,26 22,32 T 28,32" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
      <polyline points="22,21 22,12 98,12" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <polyline points="22,43 22,52 98,52" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="82" y1="14" x2="82" y2="50" stroke="#dc2626" stroke-width="1.4"/>
      <text x="87" y="35" font-size="10" font-weight="800" fill="#dc2626">V</text>
      <text x="54" y="10" font-size="8.8" font-weight="800" fill="#1d4ed8">I →</text>
    </svg>`,

  svg_1p3w: `
    <svg viewBox="3 4 106 56" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22" cy="20" r="8" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="22" cy="44" r="8" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="22" y1="8" x2="102" y2="8" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="10" y1="32" x2="102" y2="32" stroke="#059669" stroke-width="1.5"/>
      <line x1="22" y1="56" x2="102" y2="56" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="22" y1="8" x2="22" y2="12" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="22" y1="28" x2="22" y2="36" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="22" y1="52" x2="22" y2="56" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="10" y1="32" x2="10" y2="48" stroke="#059669" stroke-width="1.4"/>
      <line x1="5" y1="48" x2="15" y2="48" stroke="#059669" stroke-width="1.4"/>
      <text x="62" y="23" font-size="8.5" font-weight="800" fill="#1d4ed8">V/2</text>
      <text x="62" y="47" font-size="8.5" font-weight="800" fill="#1d4ed8">V/2</text>
      <line x1="93" y1="10" x2="93" y2="54" stroke="#dc2626" stroke-width="1.4"/>
      <text x="97" y="35" font-size="9.5" font-weight="800" fill="#dc2626">V</text>
    </svg>`,

  svg_3p3w: `
    <svg viewBox="6 4 102 54" xmlns="http://www.w3.org/2000/svg">
      <polygon points="24,14 10,46 38,46" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="24" y1="14" x2="102" y2="14" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="38" y1="46" x2="52" y2="32" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="52" y1="32" x2="102" y2="32" stroke="#1e293b" stroke-width="1.5"/>
      <polyline points="10,46 10,52 102,52" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="88" y1="15" x2="88" y2="51" stroke="#dc2626" stroke-width="1.4"/>
      <text x="92" y="36" font-size="9.5" font-weight="800" fill="#dc2626">V</text>
      <text x="58" y="11" font-size="8.5" font-weight="800" fill="#1d4ed8">I →</text>
    </svg>`,

  svg_3p4w: `
    <svg viewBox="6 6 106 54" xmlns="http://www.w3.org/2000/svg">
      <line x1="22" y1="32" x2="22" y2="10" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="22" y1="32" x2="10" y2="50" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="22" y1="32" x2="34" y2="50" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="22" cy="32" r="2.4" fill="#059669"/>
      <line x1="22" y1="10" x2="102" y2="10" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="22" y1="32" x2="102" y2="32" stroke="#059669" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="34" y1="50" x2="102" y2="44" stroke="#1e293b" stroke-width="1.5"/>
      <polyline points="10,50 10,56 102,56" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <text x="62" y="25" font-size="8.2" font-weight="800" fill="#059669">220V</text>
      <line x1="90" y1="11" x2="90" y2="43" stroke="#dc2626" stroke-width="1.4"/>
      <text x="93" y="29" font-size="8.5" font-weight="800" fill="#dc2626">380</text>
    </svg>`,

  // 9. LVDC vs AC 배전망 손실 비교 계통도 (Topic 2 Q2)
  svg_lvdc_vs_ac_bus: `
    <svg viewBox="2 4 376 112" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: AC Bus -->
      <rect x="4" y="6" width="180" height="108" rx="5" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
      <text x="94" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">기존 교류배전망 (다단계 손실 12~20%)</text>
      <line x1="92" y1="30" x2="92" y2="104" stroke="#dc2626" stroke-width="3"/>
      <text x="92" y="29" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">AC Bus</text>
      <rect x="12" y="36" width="48" height="18" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="36" y="48" text-anchor="middle" font-size="8" font-weight="700">PV(DC)</text>
      <text x="74" y="48" text-anchor="middle" font-size="7.2" fill="#dc2626" font-weight="800">DC/AC</text>
      <line x1="60" y1="45" x2="92" y2="45" stroke="#1e293b" stroke-width="1.2"/>

      <rect x="12" y="72" width="48" height="18" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="36" y="84" text-anchor="middle" font-size="8" font-weight="700">ESS(DC)</text>
      <text x="74" y="84" text-anchor="middle" font-size="7.2" fill="#dc2626" font-weight="800">UPS변환</text>
      <line x1="60" y1="81" x2="92" y2="81" stroke="#1e293b" stroke-width="1.2"/>

      <line x1="92" y1="54" x2="124" y2="54" stroke="#1e293b" stroke-width="1.2"/>
      <text x="108" y="50" text-anchor="middle" font-size="7" fill="#dc2626" font-weight="800">AC/DC</text>
      <rect x="124" y="44" width="52" height="20" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="150" y="57" text-anchor="middle" font-size="8" font-weight="700">LED·서버</text>

      <line x1="92" y1="88" x2="124" y2="88" stroke="#1e293b" stroke-width="1.2"/>
      <rect x="124" y="78" width="52" height="20" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="150" y="91" text-anchor="middle" font-size="8" font-weight="700">EV 충전</text>

      <!-- Right: DC Bus -->
      <rect x="194" y="6" width="182" height="108" rx="5" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
      <text x="285" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">구내 직류배전망 (1단계 손실 3~6%)</text>
      <line x1="284" y1="30" x2="284" y2="104" stroke="#1d4ed8" stroke-width="3.2"/>
      <text x="284" y="29" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1d4ed8">DC Bus</text>

      <rect x="202" y="36" width="50" height="18" rx="2" fill="#fff" stroke="#1d4ed8"/>
      <text x="227" y="48" text-anchor="middle" font-size="8" font-weight="700">PV(DC)</text>
      <line x1="252" y1="45" x2="284" y2="45" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="268" y="42" text-anchor="middle" font-size="7" fill="#059669" font-weight="800">DC/DC</text>

      <rect x="202" y="72" width="50" height="18" rx="2" fill="#ecfdf5" stroke="#059669"/>
      <text x="227" y="84" text-anchor="middle" font-size="8" font-weight="800" fill="#065f46">ESS직결</text>
      <line x1="252" y1="81" x2="284" y2="81" stroke="#059669" stroke-width="1.8"/>

      <line x1="284" y1="54" x2="316" y2="54" stroke="#1d4ed8" stroke-width="1.4"/>
      <rect x="316" y="44" width="52" height="20" rx="2" fill="#fff" stroke="#1d4ed8"/>
      <text x="342" y="57" text-anchor="middle" font-size="8" font-weight="800" fill="#1e3a8a">IDC·LED</text>

      <line x1="284" y1="88" x2="316" y2="88" stroke="#1d4ed8" stroke-width="1.4"/>
      <rect x="316" y="78" width="52" height="20" rx="2" fill="#fff" stroke="#1d4ed8"/>
      <text x="342" y="91" text-anchor="middle" font-size="8" font-weight="800" fill="#1e3a8a">EV(DC)</text>
    </svg>`,

  // 10. EPRI 디지털(DC) 부하 예측 변화 곡선 (Topic 2 Q2)
  svg_epri_dc_load_graph: `
    <svg viewBox="10 2 336 120" xmlns="http://www.w3.org/2000/svg">
      <text x="178" y="13" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">&lt;디지털(DC) 및 아날로그(AC) 부하 변화 그래프 (EPRI)&gt;</text>
      <line x1="42" y1="22" x2="42" y2="104" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="42" y1="104" x2="338" y2="104" stroke="#1e293b" stroke-width="1.6"/>
      <text x="13" y="34" font-size="8.4" font-weight="800" fill="#475569">P[kWh]</text>
      <!-- 총 부하 증가 곡선 -->
      <path d="M 58,78 Q 165,36 292,26" fill="none" stroke="#1d4ed8" stroke-width="2.3"/>
      <text x="178" y="32" font-size="8.8" font-weight="800" fill="#1d4ed8">총 부하 (디지털 DC 증가)</text>
      <!-- 아날로그 AC 부하 곡선 -->
      <path d="M 58,78 Q 170,48 292,82" fill="none" stroke="#64748b" stroke-width="1.9" stroke-dasharray="4,2"/>
      <text x="184" y="76" font-size="8.5" font-weight="700" fill="#475569">아날로그(AC) 감소</text>
      <!-- 2000년 13% vs 2020년 50% 이상 화살표 -->
      <line x1="172" y1="49" x2="172" y2="62" stroke="#d97706" stroke-width="1.8"/>
      <text x="172" y="45" text-anchor="middle" font-size="8.4" font-weight="800" fill="#b45309">13%</text>
      <line x1="292" y1="26" x2="292" y2="82" stroke="#dc2626" stroke-width="2.2"/>
      <text x="320" y="56" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">DC 50%↑</text>
      <!-- 연도 -->
      <text x="60" y="117" text-anchor="middle" font-size="8.6" font-weight="700">1980년</text>
      <text x="172" y="117" text-anchor="middle" font-size="8.6" font-weight="700">2000년</text>
      <text x="292" y="117" text-anchor="middle" font-size="8.6" font-weight="800" fill="#dc2626">2020년~현재</text>
    </svg>`,

  // 11. 간선 4대 배선방식 인라인 계통도 4종 (Topic 3 Q1 - 표 셀 100% 확장형)
  svg_topo_tree: `
    <svg viewBox="10 3 74 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="68" width="44" height="13" fill="#dbeafe" stroke="#1e293b" stroke-width="1.4"/>
      <text x="56" y="78" text-anchor="middle" font-size="7.8" font-weight="800">배전반</text>
      <polyline points="34,74 18,74 18,12 46,12" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="18" y1="30" x2="46" y2="30" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="18" y1="48" x2="46" y2="48" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="46" y="6" width="30" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="46" y="24" width="30" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="46" y="42" width="30" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
    </svg>`,

  svg_topo_tree_par: `
    <svg viewBox="10 3 74 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="68" width="44" height="13" fill="#dbeafe" stroke="#1e293b" stroke-width="1.4"/>
      <text x="56" y="78" text-anchor="middle" font-size="7.8" font-weight="800">배전반</text>
      <polyline points="34,72 14,72 14,10 46,10" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="14" y1="24" x2="46" y2="24" stroke="#1d4ed8" stroke-width="1.6"/>
      <polyline points="34,77 24,77 24,40 46,40" fill="none" stroke="#059669" stroke-width="1.6"/>
      <line x1="24" y1="54" x2="46" y2="54" stroke="#059669" stroke-width="1.6"/>
      <rect x="46" y="5" width="30" height="10" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>
      <rect x="46" y="19" width="30" height="10" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>
      <rect x="46" y="35" width="30" height="10" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>
      <rect x="46" y="49" width="30" height="10" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>
    </svg>`,

  svg_topo_par: `
    <svg viewBox="8 3 76 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="68" width="44" height="13" fill="#dbeafe" stroke="#1e293b" stroke-width="1.4"/>
      <text x="56" y="78" text-anchor="middle" font-size="7.8" font-weight="800">배전반</text>
      <polyline points="34,71 12,71 12,12 46,12" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
      <polyline points="34,75 20,75 20,30 46,30" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
      <polyline points="34,79 28,79 28,48 46,48" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
      <rect x="46" y="6" width="30" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="46" y="24" width="30" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="46" y="42" width="30" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
    </svg>`,

  svg_topo_loop: `
    <svg viewBox="8 3 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="68" width="44" height="13" fill="#dbeafe" stroke="#1e293b" stroke-width="1.4"/>
      <text x="48" y="78" text-anchor="middle" font-size="7.8" font-weight="800">배전반</text>
      <polyline points="26,74 12,74 12,12 84,12 84,74 70,74" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="12" y1="30" x2="84" y2="30" stroke="#1d4ed8" stroke-width="1.4"/>
      <line x1="12" y1="48" x2="84" y2="48" stroke="#1d4ed8" stroke-width="1.4"/>
      <rect x="34" y="6" width="28" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="34" y="24" width="28" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="34" y="42" width="28" height="11" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
    </svg>`,

  // 12. KEC 232 배선설비 3대 분류 트리 및 단면 (Topic 3 Q1)
  svg_kec232_tree: `
    <svg viewBox="4 4 362 104" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="114" height="20" rx="3" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
      <text x="63" y="19" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">1. 전선보호 시스템</text>
      <rect x="10" y="31" width="106" height="22" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="63" y="45" text-anchor="middle" font-size="8.3" font-weight="700">전선관(수지·금속·가요)</text>
      <rect x="10" y="57" width="106" height="22" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="63" y="71" text-anchor="middle" font-size="8.3" font-weight="700">트렁킹(몰드·트렌치)</text>
      <rect x="10" y="83" width="106" height="22" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="63" y="97" text-anchor="middle" font-size="8.3" font-weight="700">덕팅(금속·플로어·셀룰러)</text>

      <rect x="128" y="6" width="114" height="20" rx="3" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="185" y="19" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">2. 배선지지 시스템</text>
      <rect x="132" y="31" width="106" height="22" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="185" y="45" text-anchor="middle" font-size="8.3" font-weight="700">케이블트레이(래더 등)</text>
      <rect x="132" y="57" width="106" height="22" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="185" y="71" text-anchor="middle" font-size="8.3" font-weight="700">케이블공사(직매·수직)</text>
      <rect x="132" y="83" width="106" height="22" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="185" y="97" text-anchor="middle" font-size="8.3" font-weight="700">애자공사(나전선 가능)</text>

      <rect x="250" y="6" width="114" height="20" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="307" y="19" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">3. 기타 시스템</text>
      <rect x="254" y="31" width="106" height="22" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="307" y="45" text-anchor="middle" font-size="8.3" font-weight="700">부스바트렁킹(버스덕트)</text>
      <rect x="254" y="57" width="106" height="22" rx="2" fill="#fff" stroke="#1e293b"/>
      <text x="307" y="71" text-anchor="middle" font-size="8.3" font-weight="700">파워트랙(라이팅덕트)</text>
      <circle cx="272" cy="94" r="10" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="269" cy="96" r="2.8" fill="#1d4ed8"/><circle cx="275" cy="96" r="2.8" fill="#1d4ed8"/><circle cx="272" cy="91" r="2.8" fill="#1d4ed8"/>
      <text x="287" y="97" font-size="7.8" font-weight="800" fill="#1e293b">전선관(절연전선 O)</text>
    </svg>`,

  // 13. 전선관 3종 시공 상세도 (Topic 3 Q2)
  svg_conduit_3types: `
    <svg viewBox="2 2 381 108" xmlns="http://www.w3.org/2000/svg">
      <!-- ① 금속관 풀박스 노출배관 -->
      <rect x="4" y="4" width="122" height="104" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="65" y="16" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e293b">① 금속관 노출배관</text>
      <line x1="10" y1="24" x2="120" y2="24" stroke="#64748b" stroke-width="2"/>
      <rect x="24" y="42" width="28" height="24" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>
      <text x="38" y="57" text-anchor="middle" font-size="7.4" font-weight="800">풀박스</text>
      <line x1="30" y1="24" x2="30" y2="42" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="46" y1="24" x2="46" y2="42" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="52" y1="50" x2="118" y2="50" stroke="#1e293b" stroke-width="3.2"/>
      <line x1="72" y1="24" x2="72" y2="54" stroke="#dc2626" stroke-width="1.3"/>
      <line x1="108" y1="24" x2="108" y2="54" stroke="#dc2626" stroke-width="1.3"/>
      <text x="65" y="78" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">박스 500mm / 지지 ≤2.0m</text>
      <text x="65" y="94" text-anchor="middle" font-size="7.8" font-weight="800" fill="#059669">부싱 + 본딩접지 필수</text>

      <!-- ② 합성수지관 박스 접속 -->
      <rect x="131" y="4" width="122" height="104" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="192" y="16" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e293b">② 합성수지관 매입</text>
      <rect x="142" y="28" width="28" height="26" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="156" y="44" text-anchor="middle" font-size="7.8" font-weight="700">Box</text>
      <path d="M 156,54 Q 156,74 176,74 L 242,74" fill="none" stroke="#2563eb" stroke-width="5"/>
      <rect x="196" y="69" width="12" height="10" fill="#93c5fd" stroke="#1e3a8a"/>
      <text x="202" y="65" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1e3a8a">커플링</text>
      <text x="192" y="91" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">지지 ≤1.5m / 삽입 ≥1.2D</text>
      <text x="192" y="102" text-anchor="middle" font-size="7.4" fill="#475569">(접착제 사용 시 ≥0.8D)</text>

      <!-- ③ 가요전선관 진동·등기구 -->
      <rect x="258" y="4" width="123" height="104" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="319" y="16" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e293b">③ 금속제 가요전선관</text>
      <circle cx="282" cy="48" r="13" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="282" y="52" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065f46">M</text>
      <path d="M 295,48 C 308,48 308,68 322,68 L 370,68" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-dasharray="3,1.5"/>
      <text x="336" y="44" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1d4ed8">동력말단: 방수형</text>
      <text x="320" y="88" text-anchor="middle" font-size="7.8" font-weight="800" fill="#b45309">천장조명: 비방수형</text>
      <text x="320" y="101" text-anchor="middle" font-size="7.4" fill="#475569">2종 원칙 (조건부 1종)</text>
    </svg>`,

  // 14. 합성수지관 화재대비 KEC 개정 전/후 비교도 (Topic 3 Q2)
  svg_cd_pipe_fire_revision: `
    <svg viewBox="2 4 376 124" xmlns="http://www.w3.org/2000/svg">
      <!-- 좌측: 유해가스/열방출량 막대그래프 -->
      <rect x="4" y="6" width="142" height="120" rx="4" fill="#fffbeb" stroke="#fcd34d"/>
      <text x="75" y="19" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">&lt;화재 시 열방출량(MJ)&gt;</text>
      <line x1="22" y1="102" x2="134" y2="102" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="30" y="34" width="22" height="68" fill="#ef4444"/>
      <text x="41" y="30" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">4,820</text>
      <text x="41" y="114" text-anchor="middle" font-size="8.2" font-weight="800">CD관</text>

      <rect x="66" y="41" width="22" height="61" fill="#f97316"/>
      <text x="77" y="37" text-anchor="middle" font-size="7.8" font-weight="800" fill="#c2410c">4,293</text>
      <text x="77" y="114" text-anchor="middle" font-size="8.2" font-weight="800">PVC</text>

      <rect x="102" y="97" width="22" height="5" fill="#10b981"/>
      <text x="113" y="93" text-anchor="middle" font-size="7.8" font-weight="800" fill="#059669">196</text>
      <text x="113" y="114" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">금속관</text>

      <!-- 우측: 개정 후 건축물 이중천장/벽체/바닥 단면도 -->
      <rect x="152" y="6" width="224" height="120" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="264" y="19" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">&lt;KEC 개정 후 건축물 부위별 허용기준&gt;</text>
      <polygon points="170,42 190,26 338,26 358,42" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="188" y="33" width="152" height="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
      <text x="264" y="54" text-anchor="middle" font-size="8.2" font-weight="800" fill="#dc2626">이중천장: 합성수지관 금지 → 불연(금속관)</text>
      <rect x="174" y="42" width="14" height="54" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
      <rect x="340" y="42" width="14" height="54" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
      <text x="264" y="74" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1d4ed8">벽체: KS F ISO 1182 불연마감 내부 난연CD 가능</text>
      <rect x="170" y="96" width="188" height="14" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="198" y1="103" x2="330" y2="103" stroke="#059669" stroke-width="3.2"/>
      <text x="264" y="121" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">바닥 콘크리트 직매: 난연성 CD관 가능 (일반 금지)</text>
    </svg>`,

  // 15. 케이블트레이 수평/수직 × 다심/단심 4분할 포설 단면도 (Topic 4 Q1)
  svg_tray_4layouts: `
    <svg viewBox="2 2 381 124" xmlns="http://www.w3.org/2000/svg">
      <!-- 1. 수평 다심 -->
      <rect x="4" y="4" width="184" height="58" rx="3" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="96" y="15" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">① 수평트레이 - 다심(단층)</text>
      <rect x="12" y="18" width="6" height="40" fill="#94a3b8"/>
      <polyline points="32,24 32,32 128,32 128,24" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="44" cy="27" r="4.5" fill="#bfdbfe" stroke="#1d4ed8"/><circle cx="55" cy="27" r="4.5" fill="#bfdbfe" stroke="#1d4ed8"/><circle cx="66" cy="27" r="4.5" fill="#bfdbfe" stroke="#1d4ed8"/>
      <polyline points="32,46 32,54 128,54 128,46" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="44" cy="49" r="4.5" fill="#bfdbfe" stroke="#1d4ed8"/><circle cx="55" cy="49" r="4.5" fill="#bfdbfe" stroke="#1d4ed8"/>
      <text x="25" y="43" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">≥20</text>
      <text x="156" y="45" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">층간 ≥300mm</text>

      <!-- 2. 수평 단심 (삼각포설) -->
      <rect x="194" y="4" width="187" height="58" rx="3" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="287" y="15" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">② 수평트레이 - 단심(삼각묶음)</text>
      <rect x="202" y="18" width="6" height="40" fill="#94a3b8"/>
      <polyline points="222,38 222,48 345,48 345,38" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="240" cy="44" r="3.8" fill="#fde68a" stroke="#b45309"/><circle cx="248" cy="44" r="3.8" fill="#fde68a" stroke="#b45309"/><circle cx="244" cy="37" r="3.8" fill="#fde68a" stroke="#b45309"/>
      <circle cx="286" cy="44" r="3.8" fill="#fde68a" stroke="#b45309"/><circle cx="294" cy="44" r="3.8" fill="#fde68a" stroke="#b45309"/><circle cx="290" cy="37" r="3.8" fill="#fde68a" stroke="#b45309"/>
      <line x1="252" y1="30" x2="282" y2="30" stroke="#dc2626" stroke-width="1.4"/>
      <text x="267" y="27" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">묶음간격 ≥2De</text>
      <text x="345" y="32" text-anchor="middle" font-size="7.4" font-weight="700" fill="#475569">벽≥20 / 층≥300</text>

      <!-- 3. 수직 다심 -->
      <rect x="4" y="66" width="184" height="58" rx="3" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="96" y="77" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">③ 수직트레이 - 다심(단층)</text>
      <rect x="12" y="80" width="6" height="38" fill="#94a3b8"/>
      <line x1="42" y1="80" x2="42" y2="118" stroke="#1e293b" stroke-width="2"/>
      <circle cx="48" cy="88" r="4.2" fill="#a7f3d0" stroke="#059669"/><circle cx="48" cy="99" r="4.2" fill="#a7f3d0" stroke="#059669"/><circle cx="48" cy="110" r="4.2" fill="#a7f3d0" stroke="#059669"/>
      <line x1="112" y1="80" x2="112" y2="118" stroke="#1e293b" stroke-width="2"/>
      <circle cx="118" cy="88" r="4.2" fill="#a7f3d0" stroke="#059669"/><circle cx="118" cy="99" r="4.2" fill="#a7f3d0" stroke="#059669"/>
      <text x="30" y="102" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">≥0.3De</text>
      <text x="80" y="102" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">≥225mm</text>

      <!-- 4. 수직 단심 -->
      <rect x="194" y="66" width="187" height="58" rx="3" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="287" y="77" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">④ 수직트레이 - 단심(단층/삼각)</text>
      <rect x="202" y="80" width="6" height="38" fill="#94a3b8"/>
      <line x1="234" y1="80" x2="234" y2="118" stroke="#1e293b" stroke-width="2"/>
      <circle cx="240" cy="86" r="3.5" fill="#fde68a" stroke="#b45309"/><circle cx="240" cy="93" r="3.5" fill="#fde68a" stroke="#b45309"/><circle cx="246" cy="89" r="3.5" fill="#fde68a" stroke="#b45309"/>
      <circle cx="240" cy="110" r="3.5" fill="#fde68a" stroke="#b45309"/><circle cx="240" cy="117" r="3.5" fill="#fde68a" stroke="#b45309"/><circle cx="246" cy="113" r="3.5" fill="#fde68a" stroke="#b45309"/>
      <text x="315" y="96" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">벽면 ≥0.3De / 묶음 ≥2De</text>
      <text x="315" y="111" text-anchor="middle" font-size="8" font-weight="800" fill="#1e3a8a">트레이 간격 ≥225mm</text>
    </svg>`,

  // 16. 3대 배선설비 인라인 단면 아이콘 3종 (Topic 4 Q2 - 표 셀 100% 확장형)
  svg_sec_conduit: `
    <svg viewBox="16 5 88 44" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="27" r="18" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <circle cx="32" cy="32" r="5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.3"/>
      <circle cx="44" cy="32" r="5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.3"/>
      <circle cx="38" cy="21" r="5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.3"/>
      <text x="63" y="24" font-size="8.5" font-weight="800" fill="#1e293b">전선관</text>
      <text x="63" y="36" font-size="8" font-weight="700" fill="#1d4ed8">절연전선</text>
    </svg>`,

  svg_sec_tray: `
    <svg viewBox="8 4 86 40" xmlns="http://www.w3.org/2000/svg">
      <polyline points="12,18 12,38 88,38 88,18" fill="none" stroke="#1e293b" stroke-width="2.2"/>
      <circle cx="26" cy="31" r="5.5" fill="#a7f3d0" stroke="#059669" stroke-width="1.4"/>
      <circle cx="40" cy="31" r="5.5" fill="#a7f3d0" stroke="#059669" stroke-width="1.4"/>
      <circle cx="54" cy="31" r="5.5" fill="#a7f3d0" stroke="#059669" stroke-width="1.4"/>
      <circle cx="68" cy="31" r="5.5" fill="#a7f3d0" stroke="#059669" stroke-width="1.4"/>
      <text x="50" y="14" text-anchor="middle" font-size="8.4" font-weight="800" fill="#065f46">사다리형 트레이</text>
    </svg>`,

  svg_sec_busduct: `
    <svg viewBox="10 3 90 42" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="82" height="28" rx="2" fill="#f1f5f9" stroke="#1e293b" stroke-width="2"/>
      <rect x="24" y="19" width="10" height="18" fill="#f59e0b" stroke="#92400e"/>
      <rect x="42" y="19" width="10" height="18" fill="#f59e0b" stroke="#92400e"/>
      <rect x="60" y="19" width="10" height="18" fill="#f59e0b" stroke="#92400e"/>
      <rect x="78" y="19" width="8" height="18" fill="#93c5fd" stroke="#1d4ed8"/>
      <text x="55" y="11" text-anchor="middle" font-size="8.2" font-weight="800" fill="#92400e">Cu / Al 부스바</text>
    </svg>`,

  // 17. 사용전류별 시공방식 경제성 차트 + 600A Cu/Al 교차 그래프 (Topic 4 Q2)
  svg_econ_current_bars: `
    <svg viewBox="2 2 381 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="234" height="116" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="121" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e293b">&lt;사용전류별 시공방식 경제성 영역&gt;</text>
      <line x1="48" y1="24" x2="48" y2="96" stroke="#94a3b8" stroke-width="1.1"/>
      <line x1="88" y1="24" x2="88" y2="96" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="2,2"/>
      <line x1="128" y1="24" x2="128" y2="96" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="2,2"/>
      <line x1="184" y1="24" x2="184" y2="96" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="2,2"/>
      <line x1="48" y1="96" x2="230" y2="96" stroke="#1e293b" stroke-width="1.5"/>
      <text x="26" y="40" text-anchor="middle" font-size="8.2" font-weight="800">전선관</text>
      <rect x="48" y="31" width="80" height="11" fill="#3b82f6"/>
      <rect x="128" y="31" width="22" height="11" fill="none" stroke="#3b82f6" stroke-dasharray="3,2"/>
      <text x="26" y="62" text-anchor="middle" font-size="8.2" font-weight="800">트레이</text>
      <rect x="74" y="53" width="14" height="11" fill="none" stroke="#059669" stroke-dasharray="3,2"/>
      <rect x="88" y="53" width="96" height="11" fill="#10b981"/>
      <text x="26" y="84" text-anchor="middle" font-size="8.2" font-weight="800">버스덕트</text>
      <rect x="156" y="75" width="28" height="11" fill="none" stroke="#dc2626" stroke-dasharray="3,2"/>
      <rect x="184" y="75" width="44" height="11" fill="#ef4444"/>
      <text x="48" y="110" text-anchor="middle" font-size="8" font-weight="700">0</text>
      <text x="88" y="110" text-anchor="middle" font-size="8" font-weight="800" fill="#1d4ed8">100A</text>
      <text x="128" y="110" text-anchor="middle" font-size="8" font-weight="800" fill="#059669">250A</text>
      <text x="184" y="110" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">1,000A</text>

      <rect x="242" y="4" width="139" height="116" rx="4" fill="#fffbeb" stroke="#fcd34d"/>
      <text x="311" y="17" text-anchor="middle" font-size="8.4" font-weight="800" fill="#92400e">&lt;버스덕트 Cu / Al 경제성&gt;</text>
      <rect x="256" y="28" width="110" height="66" fill="#fff" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="272" y1="28" x2="324" y2="94" stroke="#d97706" stroke-width="1.9"/>
      <line x1="324" y1="28" x2="272" y2="94" stroke="#2563eb" stroke-width="1.9"/>
      <text x="273" y="64" text-anchor="middle" font-size="8.6" font-weight="800" fill="#b45309">Cu 유리</text>
      <text x="344" y="64" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1d4ed8">Al 유리</text>
      <line x1="298" y1="61" x2="298" y2="94" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="2,2"/>
      <text x="298" y="108" text-anchor="middle" font-size="8.4" font-weight="800" fill="#dc2626">600A 분기점</text>
    </svg>`,

  // 18. 구내 실무 하이브리드 적용 단선계통도 (Topic 4 Q2)
  svg_hybrid_riser_diagram: `
    <svg viewBox="16 12 358 102" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="40" r="13" fill="#fff" stroke="#1e293b" stroke-width="1.7"/>
      <circle cx="38" cy="56" r="13" fill="#fff" stroke="#1e293b" stroke-width="1.7"/>
      <text x="38" y="84" text-anchor="middle" font-size="8.3" font-weight="800" fill="#1e293b">TR 1,000kVA</text>
      <text x="38" y="96" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">(In=1,519A)</text>
      <line x1="51" y1="48" x2="128" y2="48" stroke="#dc2626" stroke-width="4.2"/>
      <text x="90" y="34" text-anchor="middle" font-size="8.3" font-weight="800" fill="#dc2626">버스덕트 2,000A</text>
      <text x="90" y="64" text-anchor="middle" font-size="7.8" font-weight="700" fill="#991b1b">(또는 트렌치)</text>
      <rect x="128" y="16" width="54" height="92" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.7"/>
      <text x="155" y="34" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">저압배전반</text>
      <text x="155" y="50" text-anchor="middle" font-size="8.2" font-weight="700">ACB</text>
      <text x="155" y="72" text-anchor="middle" font-size="8">MCCB 1</text>
      <text x="155" y="92" text-anchor="middle" font-size="8">MCCB 2</text>
      <line x1="182" y1="42" x2="262" y2="42" stroke="#059669" stroke-width="2.6"/>
      <line x1="182" y1="78" x2="262" y2="78" stroke="#059669" stroke-width="2.6"/>
      <rect x="192" y="94" width="62" height="16" rx="3" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="223" y="105" text-anchor="middle" font-size="8" font-weight="800" fill="#065f46">케이블트레이</text>
      <rect x="262" y="30" width="42" height="22" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="283" y="44" text-anchor="middle" font-size="8" font-weight="700">소방반</text>
      <rect x="262" y="66" width="42" height="22" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="283" y="80" text-anchor="middle" font-size="8" font-weight="700">동력반</text>
      <line x1="304" y1="41" x2="342" y2="41" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="304" y1="77" x2="342" y2="77" stroke="#2563eb" stroke-width="1.6"/>
      <rect x="306" y="94" width="46" height="16" rx="3" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="329" y="105" text-anchor="middle" font-size="8" font-weight="800" fill="#1d4ed8">전선관</text>
      <rect x="342" y="30" width="28" height="22" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
      <text x="356" y="44" text-anchor="middle" font-size="7.8" font-weight="700">제어</text>
      <rect x="342" y="66" width="28" height="22" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
      <text x="356" y="80" text-anchor="middle" font-size="7.8" font-weight="700">MCC</text>
    </svg>`,

  // 19. 지중전선로 3대 시공방식 단면도 (Topic 5 Q1)
  svg_underground_3methods: `
    <svg viewBox="2 2 381 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="122" height="106" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="65" y="16" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e293b">① 직매식 (트라프)</text>
      <line x1="12" y1="26" x2="118" y2="26" stroke="#1e293b" stroke-width="2"/>
      <rect x="34" y="26" width="52" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.3"/>
      <polyline points="42,72 42,84 78,84 78,72" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="38,72 60,64 82,72" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.2"/>
      <circle cx="53" cy="78" r="4" fill="#1d4ed8"/><circle cx="63" cy="78" r="4" fill="#1d4ed8"/>
      <text x="103" y="58" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">1.0m</text>
      <text x="103" y="70" text-anchor="middle" font-size="7.4" fill="#475569">(0.6m)</text>
      <text x="65" y="102" text-anchor="middle" font-size="7.8" font-weight="800" fill="#92400e">모래 + 트라프 방호</text>

      <rect x="131" y="4" width="122" height="106" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="192" y="16" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">② 관로식 (관로+맨홀)</text>
      <line x1="139" y1="26" x2="245" y2="26" stroke="#1e293b" stroke-width="2"/>
      <rect x="156" y="26" width="64" height="62" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
      <circle cx="176" cy="56" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="200" cy="56" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="176" cy="74" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="176" cy="74" r="3" fill="#dc2626"/>
      <circle cx="200" cy="74" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="234" y="58" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">1.0m</text>
      <text x="192" y="102" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1d4ed8">맨홀 100~200m 간격</text>

      <rect x="258" y="4" width="123" height="106" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="319" y="16" text-anchor="middle" font-size="8.5" font-weight="800" fill="#065f46">③ 암거식 (전력구)</text>
      <line x1="266" y1="26" x2="372" y2="26" stroke="#1e293b" stroke-width="2"/>
      <rect x="280" y="32" width="78" height="56" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <rect x="286" y="38" width="66" height="44" fill="#fff" stroke="#475569"/>
      <line x1="286" y1="52" x2="310" y2="52" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="293" cy="48" r="3" fill="#059669"/><circle cx="301" cy="48" r="3" fill="#059669"/>
      <line x1="286" y1="68" x2="310" y2="68" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="293" cy="64" r="3" fill="#dc2626"/><circle cx="301" cy="64" r="3" fill="#dc2626"/>
      <text x="319" y="102" text-anchor="middle" font-size="7.8" font-weight="800" fill="#065f46">난연조치·자동소화설비</text>
    </svg>`,

  // 20. 지하 공동구 4구획 단면 구조도 (Topic 5 Q2)
  svg_utility_tunnel_sec: `
    <svg viewBox="14 2 336 104" xmlns="http://www.w3.org/2000/svg">
      <text x="182" y="13" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">&lt;지하 공동구 수용시설 구획 단면도 (KDS 32 45 20)&gt;</text>
      <rect x="16" y="19" width="332" height="85" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <rect x="24" y="25" width="150" height="34" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
      <line x1="24" y1="39" x2="54" y2="39" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="24" y1="50" x2="54" y2="50" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="33" cy="35" r="2.8" fill="#dc2626"/><circle cx="41" cy="35" r="2.8" fill="#dc2626"/>
      <text x="108" y="46" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e3a8a">전력구 (케이블·조명·자탐)</text>
      <rect x="182" y="25" width="158" height="34" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
      <text x="261" y="46" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065f46">통신구 (통신·LCX·CCTV)</text>
      <rect x="24" y="64" width="150" height="34" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
      <circle cx="56" cy="81" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="114" y="84" text-anchor="middle" font-size="8.6" font-weight="800" fill="#991b1b">가스관 (방폭조명)</text>
      <rect x="182" y="64" width="158" height="34" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
      <circle cx="216" cy="81" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
      <text x="278" y="84" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e293b">상수·하수관 (배수펌프)</text>
    </svg>`,

  // 21. 공동구 케이블 연소방지도료 도포 규격 상세도 (Topic 5 Q2)
  svg_utility_tunnel_fire: `
    <svg viewBox="6 3 368 113" xmlns="http://www.w3.org/2000/svg">
      <text x="190" y="14" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">&lt;공동구 케이블 연소방지도료(두께 ≥1mm) 도포 기준도&gt;</text>
      <rect x="8" y="21" width="364" height="45" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
      <line x1="20" y1="42" x2="360" y2="42" stroke="#475569" stroke-width="3.2"/>
      <rect x="56" y="37" width="268" height="10" rx="2" fill="#ef4444"/>
      <rect x="171" y="26" width="38" height="29" rx="3" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
      <text x="190" y="44" text-anchor="middle" font-size="8" font-weight="800" fill="#92400e">위험부</text>
      <text x="112" y="34" text-anchor="middle" font-size="8.2" font-weight="800" fill="#dc2626">← 양쪽 전력 20m↑ (통신 10m↑)</text>
      <text x="268" y="34" text-anchor="middle" font-size="8.2" font-weight="800" fill="#dc2626">양쪽 전력 20m↑ (통신 10m↑) →</text>
      <text x="190" y="62" text-anchor="middle" font-size="7.8" font-weight="700" fill="#7f1d1d">* 위험부: 분기구, 인입·인출구, 분전반, 케이블 연결부</text>

      <rect x="8" y="71" width="228" height="43" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <line x1="18" y1="92" x2="226" y2="92" stroke="#475569" stroke-width="3.2"/>
      <rect x="34" y="87" width="30" height="10" fill="#ef4444"/>
      <rect x="156" y="87" width="30" height="10" fill="#ef4444"/>
      <text x="110" y="85" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">수평 20m마다</text>
      <text x="49" y="108" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">3m 도포</text>
      <text x="171" y="108" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">3m 도포</text>

      <rect x="242" y="71" width="130" height="43" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <line x1="256" y1="106" x2="294" y2="78" stroke="#ef4444" stroke-width="5.2"/>
      <text x="330" y="90" text-anchor="middle" font-size="8.2" font-weight="800" fill="#dc2626">수직(≥45°)</text>
      <text x="330" y="104" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">접속부 전량</text>
    </svg>`,

  // 22. KEC 배선의 대표 공사방법 10가지 (A1~G) 요약 단면도 (Topic 6 Q1)
  svg_kec_10_install_methods: `
    <svg viewBox="4 2 432 118" xmlns="http://www.w3.org/2000/svg">
      <text x="220" y="13" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">&lt;KEC(IEC 60364-5-52) 대표 배선공사방법 10가지(A1~G) 및 방열 특성&gt;</text>
      <!-- 1. A1/A2 단열벽 -->
      <rect x="6" y="20" width="82" height="94" rx="3" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
      <text x="47" y="32" text-anchor="middle" font-size="8.4" font-weight="800" fill="#991b1b">A1 · A2 (단열벽)</text>
      <rect x="18" y="38" width="58" height="42" fill="#fee2e2" stroke="#dc2626" stroke-dasharray="3,2"/>
      <circle cx="35" cy="59" r="10" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="32" cy="59" r="2.3" fill="#1e293b"/><circle cx="38" cy="59" r="2.3" fill="#1e293b"/>
      <circle cx="59" cy="59" r="10" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="59" cy="59" r="5.5" fill="none" stroke="#dc2626" stroke-width="1.2"/>
      <text x="47" y="92" text-anchor="middle" font-size="7.6" font-weight="700" fill="#7f1d1d">단심(A1)·다심(A2)</text>
      <text x="47" y="106" text-anchor="middle" font-size="7.5" font-weight="800" fill="#dc2626">열방산 최악(IZ 최소)</text>

      <!-- 2. B1/B2 벽면 전선관 -->
      <rect x="93" y="20" width="82" height="94" rx="3" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="134" y="32" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">B1 · B2 (벽면관)</text>
      <line x1="108" y1="38" x2="108" y2="80" stroke="#475569" stroke-width="3"/>
      <circle cx="122" cy="50" r="9" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="119" cy="50" r="2" fill="#1d4ed8"/><circle cx="125" cy="50" r="2" fill="#1d4ed8"/>
      <circle cx="122" cy="70" r="9" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="122" cy="70" r="5" fill="none" stroke="#1d4ed8" stroke-width="1.2"/>
      <text x="152" y="53" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1e3a8a">B1:단심</text>
      <text x="152" y="73" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1e3a8a">B2:다심</text>
      <text x="134" y="92" text-anchor="middle" font-size="7.6" font-weight="700" fill="#475569">조영재 벽면 배관</text>
      <text x="134" y="106" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1e3a8a">기중 30℃ 기준</text>

      <!-- 3. C 벽면 노출 케이블 -->
      <rect x="180" y="20" width="76" height="94" rx="3" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
      <text x="218" y="32" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">C (벽면노출)</text>
      <line x1="198" y1="38" x2="198" y2="80" stroke="#475569" stroke-width="3"/>
      <circle cx="207" cy="52" r="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
      <circle cx="207" cy="65" r="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="230" y="60" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1e3a8a">밀착</text>
      <text x="218" y="92" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1e293b">벽·천장 직접고정</text>
      <text x="218" y="106" text-anchor="middle" font-size="7.5" font-weight="800" fill="#2563eb">단심·다심 노출</text>

      <!-- 4. D1/D2 지중매설 -->
      <rect x="261" y="20" width="82" height="94" rx="3" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
      <text x="302" y="32" text-anchor="middle" font-size="8.4" font-weight="800" fill="#92400e">D1 · D2 (지중)</text>
      <line x1="270" y1="42" x2="334" y2="42" stroke="#92400e" stroke-width="2"/>
      <circle cx="286" cy="62" r="10" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="286" cy="62" r="4.5" fill="#d97706"/>
      <circle cx="318" cy="62" r="5.5" fill="#d97706" stroke="#1e293b" stroke-width="1.2"/>
      <text x="286" y="80" text-anchor="middle" font-size="7.4" font-weight="800" fill="#92400e">D1(관로)</text>
      <text x="318" y="80" text-anchor="middle" font-size="7.4" font-weight="800" fill="#92400e">D2(직매)</text>
      <text x="302" y="93" text-anchor="middle" font-size="7.5" font-weight="700" fill="#78350f">지중 20℃ 기준</text>
      <text x="302" y="106" text-anchor="middle" font-size="7.5" font-weight="800" fill="#b45309">열저항 2.5K·m/W</text>

      <!-- 5. E/F/G 자유공기중 -->
      <rect x="348" y="20" width="86" height="94" rx="3" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.3"/>
      <text x="391" y="32" text-anchor="middle" font-size="8.4" font-weight="800" fill="#065f46">E · F · G (기중)</text>
      <line x1="358" y1="54" x2="424" y2="54" stroke="#059669" stroke-width="1.8"/>
      <circle cx="368" cy="48" r="4.8" fill="#10b981" stroke="#064e3b"/>
      <circle cx="388" cy="49" r="3.5" fill="#059669"/><circle cx="395" cy="49" r="3.5" fill="#059669"/><circle cx="391.5" cy="43" r="3.5" fill="#059669"/>
      <circle cx="410" cy="48" r="3.5" fill="#047857"/><circle cx="420" cy="48" r="3.5" fill="#047857"/>
      <text x="368" y="67" text-anchor="middle" font-size="7.3" font-weight="800" fill="#065f46">E(다심)</text>
      <text x="392" y="67" text-anchor="middle" font-size="7.3" font-weight="800" fill="#065f46">F(단심)</text>
      <text x="416" y="67" text-anchor="middle" font-size="7.3" font-weight="800" fill="#065f46">G(이격)</text>
      <text x="391" y="92" text-anchor="middle" font-size="7.5" font-weight="700" fill="#064e3b">천공트레이·래더</text>
      <text x="391" y="106" text-anchor="middle" font-size="7.5" font-weight="800" fill="#059669">열방산 최우수(IZ 최대)</text>
    </svg>`,

  // 23. 전동기 기동특성 vs MCCB 동작특성 vs 전선 허용특성 보호협조 곡선 (Topic 6 Q2)
  svg_motor_mcc_tcc_curve: `
    <svg viewBox="6 2 418 134" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrTcc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
        </marker>
      </defs>
      <text x="215" y="13" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e293b">&lt;기동부하(전동기) 시간-전류 특성 및 MCCB·케이블 보호협조 곡선&gt;</text>
      <!-- Axes -->
      <line x1="46" y1="114" x2="46" y2="20" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arrTcc)"/>
      <line x1="46" y1="114" x2="292" y2="114" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arrTcc)"/>
      <text x="24" y="30" font-size="8.2" font-weight="800" fill="#1e293b">시간(t)</text>
      <text x="275" y="128" font-size="8.2" font-weight="800" fill="#1e293b">전류(I)</text>
      <!-- TN / TS horizontal dashed -->
      <line x1="46" y1="54" x2="148" y2="54" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,2"/>
      <text x="28" y="57" font-size="8" font-weight="800" fill="#1d4ed8">TN</text>
      <line x1="46" y1="68" x2="148" y2="68" stroke="#d97706" stroke-width="1.1" stroke-dasharray="3,2"/>
      <text x="28" y="71" font-size="8" font-weight="800" fill="#b45309">TS</text>

      <!-- Curve 1: Motor Starting Current (Amber/Orange) -->
      <path d="M 78,24 L 78,56 Q 78,68 148,68 L 148,100 L 182,106 L 148,109" fill="none" stroke="#d97706" stroke-width="2.2"/>
      <!-- Curve 2: MCCB Trip Curve (Blue) -->
      <path d="M 102,24 Q 106,48 148,54 Q 178,58 198,64 L 198,104 L 266,107" fill="none" stroke="#2563eb" stroke-width="2.3"/>
      <!-- Curve 3: Cable Thermal Limit Curve (Green Dashed) -->
      <path d="M 126,24 Q 156,58 268,94" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="5,3"/>

      <!-- Vertical current guide lines -->
      <line x1="78" y1="56" x2="78" y2="114" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="102" y1="24" x2="102" y2="114" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="126" y1="24" x2="126" y2="114" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="148" y1="68" x2="148" y2="114" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="182" y1="106" x2="182" y2="114" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="198" y1="104" x2="198" y2="114" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>

      <text x="76" y="126" text-anchor="middle" font-size="7.8" font-weight="800" fill="#92400e">IB(Im)</text>
      <text x="103" y="126" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1d4ed8">IN</text>
      <text x="126" y="126" text-anchor="middle" font-size="7.8" font-weight="800" fill="#059669">IZ</text>
      <text x="150" y="126" text-anchor="middle" font-size="7.8" font-weight="700" fill="#475569">Ims</text>
      <text x="180" y="126" text-anchor="middle" font-size="7.8" font-weight="700" fill="#dc2626">Imi</text>
      <text x="202" y="126" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1d4ed8">It</text>

      <!-- Right Legend & Key Conditions Box -->
      <rect x="298" y="22" width="122" height="104" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <line x1="305" y1="35" x2="323" y2="35" stroke="#d97706" stroke-width="2.2"/>
      <text x="327" y="38" font-size="7.8" font-weight="800" fill="#92400e">전동기 기동특성</text>
      <line x1="305" y1="50" x2="323" y2="50" stroke="#2563eb" stroke-width="2.2"/>
      <text x="327" y="53" font-size="7.8" font-weight="800" fill="#1e3a8a">MCCB 동작특성</text>
      <line x1="305" y1="65" x2="323" y2="65" stroke="#059669" stroke-width="2.2" stroke-dasharray="4,2"/>
      <text x="327" y="68" font-size="7.8" font-weight="800" fill="#065f46">전선 허용특성</text>
      <line x1="304" y1="76" x2="414" y2="76" stroke="#cbd5e1"/>
      <text x="306" y="89" font-size="7.6" font-weight="800" fill="#dc2626">① 기동시간: TS &lt; TN</text>
      <text x="306" y="102" font-size="7.6" font-weight="800" fill="#dc2626">② 돌입전류: Imi &lt; It</text>
      <text x="306" y="115" font-size="7.6" font-weight="800" fill="#1e3a8a">③ 과부하: IB ≤ IN ≤ IZ</text>
    </svg>`,

  // 24. 차단기(MCCB) 정격 선정 → 케이블(IZ) 굵기 선정 실무 연계 흐름도 (Topic 6 Q2)
  svg_mcc_cable_dual_flow: `
    <svg viewBox="4 2 432 126" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrDual" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
      </defs>
      <!-- Left Column: Step A - MCCB Sizing -->
      <rect x="8" y="6" width="194" height="118" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <rect x="14" y="12" width="182" height="18" rx="3" fill="#1d4ed8"/>
      <text x="105" y="24" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">[1단계] MCCB 정격전류(IN) 선정</text>
      <rect x="16" y="35" width="178" height="18" rx="2" fill="#fff" stroke="#93c5fd"/>
      <text x="105" y="47" text-anchor="middle" font-size="7.9" font-weight="700" fill="#0f172a">① 상시 부하전류: IN ≥ IB</text>
      <rect x="16" y="57" width="178" height="18" rx="2" fill="#fff" stroke="#93c5fd"/>
      <text x="105" y="69" text-anchor="middle" font-size="7.9" font-weight="700" fill="#0f172a">② 기동전류-시간: IN ≥ (Im × β) / δ</text>
      <rect x="16" y="79" width="178" height="18" rx="2" fill="#fff" stroke="#93c5fd"/>
      <text x="105" y="91" text-anchor="middle" font-size="7.9" font-weight="700" fill="#0f172a">③ 기동돌입전류: IN ≥ (Ims·k / δ&quot;)·α</text>
      <rect x="16" y="101" width="178" height="17" rx="2" fill="#dbeafe" stroke="#1d4ed8"/>
      <text x="105" y="113" text-anchor="middle" font-size="8" font-weight="800" fill="#1e3a8a">⇒ ①·②·③ 최대값 이상 표준 IN 결정</text>

      <!-- Connecting Arrow -->
      <path d="M 202,109 L 220,109 L 220,44 L 234,44" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrDual)"/>

      <!-- Right Column: Step B - Cable Sizing -->
      <rect x="236" y="6" width="196" height="118" rx="4" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
      <rect x="242" y="12" width="184" height="18" rx="3" fill="#059669"/>
      <text x="334" y="24" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">[2단계] 케이블 단면적(IZ) 선정</text>
      <rect x="244" y="35" width="180" height="18" rx="2" fill="#fff" stroke="#6ee7b7"/>
      <text x="334" y="47" text-anchor="middle" font-size="7.9" font-weight="700" fill="#0f172a">① 연속허용전류: IB ≤ IN ≤ IZ (보정 후)</text>
      <rect x="244" y="57" width="180" height="18" rx="2" fill="#fff" stroke="#6ee7b7"/>
      <text x="334" y="69" text-anchor="middle" font-size="7.9" font-weight="800" fill="#dc2626">② 규약동작 협조: I2 ≤ 1.45 IZ (실무 1.25IN≤IZ)</text>
      <rect x="244" y="79" width="180" height="18" rx="2" fill="#fff" stroke="#6ee7b7"/>
      <text x="334" y="91" text-anchor="middle" font-size="7.9" font-weight="700" fill="#0f172a">③ 허용 전압강하 &amp; ④ 열적·기계적 강도</text>
      <rect x="244" y="101" width="180" height="17" rx="2" fill="#d1fae5" stroke="#059669"/>
      <text x="334" y="113" text-anchor="middle" font-size="8" font-weight="800" fill="#065f46">⇒ ①~④ 모두 만족하는 최대 굵기 선정</text>
    </svg>`,

  // 25. 풀박스(Pull Box) 직선 관통 및 직각 굴곡 규격 산정 상세도 (Topic 7 Q1)
  svg_pullbox_sizing: `
    <svg viewBox="4 2 424 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: Straight Pull (직선 관통) -->
      <rect x="6" y="4" width="202" height="114" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="107" y="17" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">① 직선 관통 시 (A ≥ 8·d1)</text>
      <!-- Conduits Top & Bottom -->
      <rect x="58" y="23" width="14" height="14" fill="#dbeafe" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="88" y="23" width="10" height="14" fill="#dbeafe" stroke="#1e293b" stroke-width="1.3"/>
      <text x="65" y="21" text-anchor="middle" font-size="7.5" font-weight="800" fill="#dc2626">d1(최대)</text>
      <text x="95" y="21" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">d2</text>
      <rect x="44" y="37" width="72" height="54" fill="#fff" stroke="#1e293b" stroke-width="1.7"/>
      <line x1="65" y1="37" x2="65" y2="91" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="93" y1="37" x2="93" y2="91" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
      <rect x="58" y="91" width="14" height="13" fill="#dbeafe" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="88" y="91" width="10" height="13" fill="#dbeafe" stroke="#1e293b" stroke-width="1.3"/>
      <!-- Dimension A & B -->
      <line x1="124" y1="37" x2="124" y2="91" stroke="#dc2626" stroke-width="1.4"/>
      <text x="163" y="56" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">길이 A ≥ 8·d1</text>
      <text x="163" y="72" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1e293b">폭 B = 25 +</text>
      <text x="163" y="84" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1e293b">Σ(di + 25)</text>
      <text x="80" y="113" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e3a8a">폭 B (로크너트 여유 가산)</text>

      <!-- Right: Angle Pull (직각 굴곡) -->
      <rect x="216" y="4" width="208" height="114" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="320" y="17" text-anchor="middle" font-size="8.6" font-weight="800" fill="#065f46">② 직각 굴곡 시 (A ≥ 6·d1 + l2 + l3)</text>
      <!-- Top conduits -->
      <rect x="282" y="24" width="13" height="13" fill="#d1fae5" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="301" y="24" width="10" height="13" fill="#d1fae5" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="317" y="24" width="10" height="13" fill="#d1fae5" stroke="#1e293b" stroke-width="1.3"/>
      <!-- Side conduits -->
      <rect x="242" y="56" width="13" height="13" fill="#d1fae5" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="242" y="73" width="13" height="10" fill="#d1fae5" stroke="#1e293b" stroke-width="1.3"/>
      <!-- Box -->
      <rect x="255" y="37" width="84" height="58" fill="#fff" stroke="#1e293b" stroke-width="1.7"/>
      <path d="M 288,37 Q 288,62 255,62" fill="none" stroke="#059669" stroke-width="2"/>
      <line x1="255" y1="62" x2="288" y2="37" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="2,2"/>
      <text x="268" y="49" font-size="7.6" font-weight="800" fill="#dc2626">L≥6d1</text>
      <text x="381" y="55" text-anchor="middle" font-size="7.8" font-weight="800" fill="#065f46">A = 6·d1 + Σli</text>
      <text x="381" y="70" text-anchor="middle" font-size="7.6" font-weight="800" fill="#dc2626">간격 L ≥ 6·d1</text>
      <text x="381" y="85" text-anchor="middle" font-size="7.4" font-weight="700" fill="#475569">높이 C: 폭 B 동일</text>
      <text x="320" y="112" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e293b">* 설치위치: 직선 30m 이상 또는 굴곡 3개소 이상</text>
    </svg>`,

  // 26. 전기 샤프트(EPS·TPS) 평면 치수 산정 및 면적 비율(0.15%) 도식 (Topic 7 Q2)
  svg_eps_area_layout: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: EPS Layout Formula -->
      <rect x="6" y="4" width="246" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="129" y="17" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">&lt;EPS실 내부 기기배치 치수 산정 평면도&gt;</text>
      <!-- EPS Room Wall -->
      <rect x="22" y="25" width="212" height="60" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <!-- Equipment along top wall -->
      <rect x="28" y="28" width="38" height="16" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
      <text x="47" y="39" text-anchor="middle" font-size="7.5" font-weight="800" fill="#065f46">MC(통신)</text>
      <rect x="72" y="28" width="34" height="16" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
      <text x="89" y="39" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1e3a8a">C(단자반)</text>
      <rect x="112" y="28" width="44" height="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="134" y="39" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1e3a8a">L(분전반)</text>
      <rect x="162" y="28" width="44" height="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
      <text x="184" y="39" text-anchor="middle" font-size="7.5" font-weight="800" fill="#92400e">ML(간선)</text>
      <!-- Maintenance Clearance -->
      <line x1="134" y1="45" x2="134" y2="83" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
      <text x="134" y="68" text-anchor="middle" font-size="7.8" font-weight="800" fill="#dc2626">점검공간 ≥ 600~1,200mm (문턱 ≥100mm)</text>
      <!-- Width Formula -->
      <text x="129" y="100" text-anchor="middle" font-size="8" font-weight="800" fill="#0f172a">일렬배치 폭 = L + C + ML + MC + 1,000 [mm]</text>
      <text x="129" y="112" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">대면배치 폭 = [(ML+L) 또는 (MC+C)] + 600 [mm]</text>

      <!-- Right: Statistical Area Curve (0.15%) -->
      <rect x="258" y="4" width="170" height="112" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
      <text x="343" y="17" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">&lt;통계적 EPS 계획 면적&gt;</text>
      <line x1="282" y1="90" x2="282" y2="28" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="282" y1="90" x2="416" y2="90" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="286" y1="86" x2="408" y2="34" stroke="#dc2626" stroke-width="2.2"/>
      <circle cx="315" cy="74" r="2.5" fill="#1e3a8a"/><circle cx="348" cy="59" r="2.5" fill="#1e3a8a"/><circle cx="384" cy="44" r="2.5" fill="#1e3a8a"/>
      <text x="352" y="46" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">바닥면적 × 0.15%</text>
      <text x="270" y="58" text-anchor="middle" font-size="7.3" font-weight="700" fill="#475569">EPS</text>
      <text x="270" y="68" text-anchor="middle" font-size="7.3" font-weight="700" fill="#475569">면적</text>
      <text x="350" y="103" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e293b">건축물 층 바닥면적 [m²]</text>
      <text x="343" y="113" text-anchor="middle" font-size="7.3" font-weight="800" fill="#1d4ed8">* 보·기둥 제외 유효면적 기준</text>
    </svg>`,

  // 27. 분전반 공급범위(반경 20~30m) 및 취부높이(상단 1.8m) 기준도 (Topic 7 Q2)
  svg_panelboard_placement: `
    <svg viewBox="4 2 424 112" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: Supply Radius -->
      <rect x="6" y="4" width="194" height="106" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="103" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e293b">&lt;분전반 1면 적정 공급범위&gt;</text>
      <rect x="24" y="34" width="158" height="52" fill="#fff" stroke="#475569" stroke-width="1.5"/>
      <circle cx="68" cy="60" r="34" fill="rgba(59,130,246,0.12)" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
      <circle cx="136" cy="60" r="34" fill="rgba(59,130,246,0.12)" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3,2"/>
      <rect x="62" y="54" width="12" height="12" fill="#1d4ed8"/>
      <rect x="130" y="54" width="12" height="12" fill="#1d4ed8"/>
      <line x1="68" y1="60" x2="98" y2="44" stroke="#dc2626" stroke-width="1.5"/>
      <text x="86" y="43" font-size="7.6" font-weight="800" fill="#dc2626">R=20~30m</text>
      <text x="103" y="103" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1e3a8a">약 1,000m² 이하 (초고층 600m²)</text>

      <!-- Right: Mounting Heights (1.8m / 1.4m / 1.0m) -->
      <rect x="206" y="4" width="218" height="106" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="315" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e293b">&lt;분전반 취부높이 3방식 및 이격거리&gt;</text>
      <line x1="216" y1="92" x2="414" y2="92" stroke="#1e293b" stroke-width="1.8"/>
      <!-- (a) Top 1.8m -->
      <line x1="224" y1="32" x2="282" y2="32" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
      <rect x="228" y="32" width="18" height="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
      <rect x="252" y="32" width="14" height="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="249" y="29" text-anchor="middle" font-size="7.3" font-weight="800" fill="#dc2626">간격≥60mm</text>
      <text x="275" y="66" font-size="7.6" font-weight="800" fill="#dc2626">1.8m</text>
      <text x="250" y="104" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e3a8a">(a) 상단기준(일반)</text>
      <!-- (b) Center 1.4m -->
      <line x1="296" y1="50" x2="346" y2="50" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/>
      <rect x="300" y="36" width="16" height="28" fill="#fff" stroke="#475569" stroke-width="1.4"/>
      <rect x="320" y="41" width="13" height="18" fill="#fff" stroke="#475569" stroke-width="1.4"/>
      <text x="342" y="74" font-size="7.5" font-weight="700" fill="#1e3a8a">1.4m</text>
      <text x="320" y="104" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">(b) 중앙기준</text>
      <!-- (c) Bottom 1.0m -->
      <line x1="362" y1="64" x2="412" y2="64" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,2"/>
      <rect x="366" y="38" width="16" height="26" fill="#fff" stroke="#475569" stroke-width="1.4"/>
      <rect x="386" y="46" width="13" height="18" fill="#fff" stroke="#475569" stroke-width="1.4"/>
      <text x="406" y="81" font-size="7.5" font-weight="700" fill="#065f46">1.0m</text>
      <text x="386" y="104" text-anchor="middle" font-size="7.5" font-weight="700" fill="#475569">(c) 하단기준</text>
    </svg>`,

  // 28. 단락전자력(평행도체) · 3심 케이블 단락기계력(T, Q) · 와류손 개념도 (Topic 8 Q1)
  svg_short_circuit_force_3core: `
    <svg viewBox="4 2 428 116" xmlns="http://www.w3.org/2000/svg">
      <!-- 1. Parallel Conductor Electromagnetic Force -->
      <rect x="6" y="4" width="138" height="110" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
      <text x="75" y="17" text-anchor="middle" font-size="8.3" font-weight="800" fill="#991b1b">① 평행도체 단락전자력(F)</text>
      <circle cx="46" cy="48" r="11" fill="#fff" stroke="#dc2626" stroke-width="1.6"/>
      <circle cx="46" cy="48" r="2.5" fill="#dc2626"/>
      <circle cx="104" cy="48" r="11" fill="#fff" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="100" y1="44" x2="108" y2="52" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="108" y1="44" x2="100" y2="52" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="34" y1="48" x2="18" y2="48" stroke="#dc2626" stroke-width="2"/>
      <line x1="116" y1="48" x2="132" y2="48" stroke="#dc2626" stroke-width="2"/>
      <line x1="46" y1="66" x2="104" y2="66" stroke="#1e293b" stroke-width="1.2"/>
      <text x="75" y="76" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e293b">중심간격 D [m]</text>
      <text x="75" y="92" text-anchor="middle" font-size="7.5" font-weight="700" fill="#7f1d1d">반대방향 전류 → 반발력</text>
      <text x="75" y="106" text-anchor="middle" font-size="7.6" font-weight="800" fill="#dc2626">F = K·2.04×10⁻⁸·Im²/D</text>

      <!-- 2. 3-Core Triplex Mechanical Force -->
      <rect x="150" y="4" width="138" height="110" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
      <text x="219" y="17" text-anchor="middle" font-size="8.3" font-weight="800" fill="#1e3a8a">② 3심 케이블 단락기계력</text>
      <circle cx="204" cy="52" r="20" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="204" cy="41" r="6.5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
      <circle cx="195" cy="57" r="6.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
      <circle cx="213" cy="57" r="6.5" fill="#d1fae5" stroke="#059669" stroke-width="1.3"/>
      <path d="M 230,40 A 16,16 0 0 1 230,66" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <text x="258" y="48" text-anchor="middle" font-size="7.6" font-weight="800" fill="#dc2626">비틀림 Q</text>
      <text x="258" y="64" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1d4ed8">축장력 T</text>
      <text x="219" y="92" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1e293b">트리플렉스 꼬임 피치(P)</text>
      <text x="219" y="106" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1e3a8a">반경 r · 전자력 F 작용</text>

      <!-- 3. Eddy Current Heating near Steel -->
      <rect x="294" y="4" width="136" height="110" rx="4" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
      <text x="362" y="17" text-anchor="middle" font-size="8.3" font-weight="800" fill="#92400e">③ 자성체(철) 와류손 발열</text>
      <rect x="312" y="64" width="100" height="12" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
      <circle cx="362" cy="40" r="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <ellipse cx="362" cy="40" rx="22" ry="13" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
      <ellipse cx="362" cy="70" rx="18" ry="4" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="362" y="92" text-anchor="middle" font-size="7.5" font-weight="800" fill="#dc2626">단심케이블 철재 ≥100mm 이격</text>
      <text x="362" y="106" text-anchor="middle" font-size="7.4" font-weight="700" fill="#92400e">바닥밀폐형 트레이 사용금지</text>
    </svg>`,

  // 29. 케이블(스네이크·조가선) vs 버스덕트(Expansion Joint·스프링행거) 신축·진동 대책도 (Topic 8 Q2)
  svg_expansion_spring_hanger: `
    <svg viewBox="4 2 428 116" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: Cable Snake Laying & Vertical Cleat -->
      <rect x="6" y="4" width="206" height="110" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
      <text x="109" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">&lt;케이블 열신축 · 자중 · 공진 대책&gt;</text>
      <!-- Snake Laying -->
      <path d="M 18,44 Q 44,28 70,44 T 122,44 T 174,44" fill="none" stroke="#1d4ed8" stroke-width="3"/>
      <text x="96" y="62" text-anchor="middle" font-size="7.7" font-weight="800" fill="#1e3a8a">수평: 스네이크(Snake) 포설 → 열신축 흡수</text>
      <line x1="16" y1="70" x2="202" y2="70" stroke="#cbd5e1"/>
      <text x="109" y="86" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0f172a">• 수직: 클리트 다점 지지 / 초고층 인류클램프·Al도체</text>
      <text x="109" y="102" text-anchor="middle" font-size="7.6" font-weight="800" fill="#dc2626">• 진동: 건물 주기 T1=(0.06~0.10)H 비공진 간격 고정</text>

      <!-- Right: Bus-Duct Expansion Joint & Spring Hanger -->
      <rect x="220" y="4" width="210" height="110" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.3"/>
      <text x="325" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="#065f46">&lt;버스덕트 Expansion Joint · 스프링행거&gt;</text>
      <!-- Horizontal Expansion Joint -->
      <rect x="232" y="28" width="44" height="16" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="276" y="25" width="24" height="22" rx="2" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <line x1="282" y1="27" x2="282" y2="45" stroke="#d97706" stroke-width="1.2"/>
      <line x1="288" y1="27" x2="288" y2="45" stroke="#d97706" stroke-width="1.2"/>
      <line x1="294" y1="27" x2="294" y2="45" stroke="#d97706" stroke-width="1.2"/>
      <rect x="300" y="28" width="44" height="16" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.4"/>
      <text x="288" y="58" text-anchor="middle" font-size="7.5" font-weight="800" fill="#92400e">Expansion Joint(신축흡수)</text>
      <!-- Vertical Spring Hanger -->
      <rect x="378" y="24" width="18" height="68" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="358" y1="74" x2="418" y2="74" stroke="#475569" stroke-width="2.5"/>
      <rect x="366" y="54" width="8" height="18" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/>
      <rect x="400" y="54" width="8" height="18" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/>
      <text x="387" y="103" text-anchor="middle" font-size="7.5" font-weight="800" fill="#065f46">Spring Hanger</text>
      <text x="288" y="84" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f172a">층 관통부 스프링지지대</text>
      <text x="288" y="98" text-anchor="middle" font-size="7.5" font-weight="800" fill="#059669">자중 분산 + 수직진동 감쇠</text>
    </svg>`,

  // 30. 단거리 배전선로 등가회로 및 전압강하 벡터도 (Topic 9 Q1)
  svg_vdrop_equiv_phasor: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrVd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
        </marker>
        <marker id="arrVdRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
      </defs>
      <!-- Left: Equivalent Circuit -->
      <rect x="6" y="4" width="168" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="90" y="17" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">&lt;단거리 선로 등가회로&gt;</text>
      <line x1="22" y1="40" x2="50" y2="40" stroke="#1e293b" stroke-width="1.6"/>
      <polyline points="50,40 54,35 60,45 66,35 72,45 76,40" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="63" y="31" text-anchor="middle" font-size="8" font-weight="800" fill="#dc2626">R</text>
      <line x1="76" y1="40" x2="90" y2="40" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M 90,40 Q 95,30 100,40 Q 105,30 110,40 Q 115,30 120,40" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <text x="105" y="31" text-anchor="middle" font-size="8" font-weight="800" fill="#1d4ed8">jX</text>
      <line x1="120" y1="40" x2="152" y2="40" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="142" y="52" width="22" height="26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="153" y="68" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e3a8a">부하</text>
      <line x1="152" y1="40" x2="152" y2="52" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="152" y1="78" x2="152" y2="90" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="22" y1="90" x2="152" y2="90" stroke="#1e293b" stroke-width="1.6"/>
      <text x="28" y="68" font-size="8.4" font-weight="800" fill="#dc2626">Es</text>
      <text x="128" y="68" font-size="8.4" font-weight="800" fill="#1d4ed8">Er</text>
      <text x="90" y="108" text-anchor="middle" font-size="7.6" font-weight="700" fill="#475569">전류 I = I(cosθr - j sinθr)</text>

      <!-- Right: Phasor Diagram -->
      <rect x="180" y="4" width="248" height="112" rx="4" fill="#fff" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="304" y="17" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">&lt;전압강하 벡터도 (수전단 Er 기준)&gt;</text>
      <!-- Origin O -->
      <text x="190" y="77" font-size="8" font-weight="800" fill="#1e293b">O</text>
      <!-- Er horizontal -->
      <line x1="200" y1="74" x2="306" y2="74" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arrVd)"/>
      <text x="252" y="69" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1d4ed8">Er (기준)</text>
      <!-- Current I lagging by theta_r -->
      <line x1="200" y1="74" x2="262" y2="104" stroke="#059669" stroke-width="1.7" marker-end="url(#arrVd)"/>
      <text x="269" y="108" font-size="8.2" font-weight="800" fill="#059669">I</text>
      <text x="226" y="85" font-size="7.6" font-weight="700" fill="#065f46">θr</text>
      <!-- IR parallel to I -->
      <line x1="306" y1="74" x2="346" y2="93" stroke="#d97706" stroke-width="1.7"/>
      <text x="322" y="94" font-size="7.6" font-weight="800" fill="#b45309">IR</text>
      <!-- jIX perpendicular to I -->
      <line x1="346" y1="93" x2="378" y2="30" stroke="#7c3aed" stroke-width="1.7"/>
      <text x="372" y="64" font-size="7.6" font-weight="800" fill="#6d28d9">jIX</text>
      <!-- Es from O to tip -->
      <line x1="200" y1="74" x2="376" y2="31" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrVdRed)"/>
      <text x="282" y="46" font-size="8.4" font-weight="800" fill="#dc2626">Es (상차각 δ)</text>
      <!-- Projection on Er axis -->
      <line x1="306" y1="74" x2="378" y2="74" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="378" y1="30" x2="378" y2="74" stroke="#64748b" stroke-width="1.2" stroke-dasharray="2,2"/>
      <text x="352" y="85" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">IRcosθr + IXsinθr</text>
      <text x="401" y="54" text-anchor="middle" font-size="7.1" font-weight="700" fill="#475569">IXcosθr</text>
      <text x="401" y="64" text-anchor="middle" font-size="7.1" font-weight="700" fill="#475569">-IRsinθr</text>
    </svg>`,

  // 31. 초고층 건축물(50층·200m↑) 분산 변전실 및 수직간선 계통도 (Topic 9 Q2)
  svg_highrise_substation_riser: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="420" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="216" y="17" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e293b">&lt;초고층 건축물(50층·200m 이상) 변전실 분산배치 및 수직간선 구성도&gt;</text>
      <!-- High-rise Tower Silhouette (Horizontal Schematic for Wide Fit) -->
      <rect x="18" y="26" width="86" height="80" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="61" y="42" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">지하 주변전실</text>
      <text x="61" y="56" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f172a">• 22.9kV 특고압 수전</text>
      <text x="61" y="69" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f172a">• 저층부 저압공급</text>
      <text x="61" y="82" text-anchor="middle" font-size="7.5" font-weight="800" fill="#dc2626">• 침수방지/차수판</text>
      <text x="61" y="96" text-anchor="middle" font-size="7.4" fill="#475569">(B1~15F 담당)</text>

      <!-- High Voltage Riser & Busduct Arrow -->
      <line x1="104" y1="48" x2="162" y2="48" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="104" y1="78" x2="162" y2="78" stroke="#059669" stroke-width="2.6"/>
      <text x="133" y="42" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">특고압 Al케이블</text>
      <text x="133" y="92" text-anchor="middle" font-size="7.4" font-weight="800" fill="#065f46">저압 버스덕트</text>

      <!-- Mid-level Substation -->
      <rect x="162" y="26" width="96" height="80" rx="3" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="210" y="42" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">중간층 변전실(피난·기계층)</text>
      <text x="210" y="56" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f172a">• 30층 초과 시 분산배치</text>
      <text x="210" y="69" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f172a">• 몰드 TR + 플러그인 BD</text>
      <text x="210" y="82" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1d4ed8">• 전압강하·손실 대폭저감</text>
      <text x="210" y="96" text-anchor="middle" font-size="7.4" fill="#475569">(16F~35F 담당)</text>

      <!-- Riser to Upper Substation -->
      <line x1="258" y1="48" x2="314" y2="48" stroke="#dc2626" stroke-width="2.6"/>
      <text x="286" y="42" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">스프링지지·클리트</text>
      <text x="286" y="64" text-anchor="middle" font-size="7.3" font-weight="700" fill="#475569">자중·층간변위</text>
      <text x="286" y="75" text-anchor="middle" font-size="7.3" font-weight="700" fill="#475569">흡수 대책</text>

      <!-- Upper Substation -->
      <rect x="314" y="26" width="102" height="80" rx="3" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
      <text x="365" y="42" text-anchor="middle" font-size="8.2" font-weight="800" fill="#92400e">상부층 변전실·비상전원</text>
      <text x="365" y="56" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f172a">• 고층 공조·승강기 동력</text>
      <text x="365" y="69" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0f172a">• 최상층 I빔 현수지지</text>
      <text x="365" y="82" text-anchor="middle" font-size="7.5" font-weight="800" fill="#dc2626">• 내진 스토퍼·방화구획</text>
      <text x="365" y="96" text-anchor="middle" font-size="7.4" fill="#475569">(36F~50F↑ 담당)</text>
    </svg>`,

  // 32. 초고층 수직간선 신뢰성(이중화) 3방식 결선 비교도 (Topic 9 Q2)
  svg_feeder_redundancy_3types: `
    <svg viewBox="4 2 428 114" xmlns="http://www.w3.org/2000/svg">
      <!-- 1. Loop Type -->
      <rect x="6" y="4" width="136" height="106" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <text x="74" y="17" text-anchor="middle" font-size="8.3" font-weight="800" fill="#1e3a8a">① Loop 방식 (By-pass)</text>
      <polyline points="42,92 42,30 64,30" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <polyline points="106,92 106,30 84,30" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="66" cy="30" r="2.5" fill="#fff" stroke="#dc2626" stroke-width="1.4"/>
      <circle cx="82" cy="30" r="2.5" fill="#fff" stroke="#dc2626" stroke-width="1.4"/>
      <line x1="67" y1="28" x2="80" y2="23" stroke="#dc2626" stroke-width="1.5"/>
      <text x="74" y="22" text-anchor="middle" font-size="7" font-weight="800" fill="#dc2626">평시 OFF</text>
      <rect x="52" y="44" width="14" height="9" fill="#dbeafe" stroke="#1e293b"/>
      <rect x="82" y="44" width="14" height="9" fill="#dbeafe" stroke="#1e293b"/>
      <rect x="52" y="62" width="14" height="9" fill="#dbeafe" stroke="#1e293b"/>
      <rect x="82" y="62" width="14" height="9" fill="#dbeafe" stroke="#1e293b"/>
      <text x="74" y="88" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0f172a">사고 시 상단 S/W 투입</text>
      <text x="74" y="102" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1d4ed8">간선·차단기 2배 용량</text>

      <!-- 2. Back-up Type -->
      <rect x="148" y="4" width="138" height="106" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.3"/>
      <text x="217" y="17" text-anchor="middle" font-size="8.3" font-weight="800" fill="#065f46">② Back-up 방식 (경제적)</text>
      <line x1="182" y1="90" x2="182" y2="28" stroke="#059669" stroke-width="2"/>
      <line x1="252" y1="90" x2="252" y2="28" stroke="#059669" stroke-width="2"/>
      <rect x="205" y="32" width="24" height="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
      <line x1="182" y1="38" x2="205" y2="38" stroke="#d97706" stroke-width="1.5"/>
      <line x1="229" y1="38" x2="252" y2="38" stroke="#d97706" stroke-width="1.5"/>
      <text x="217" y="41" text-anchor="middle" font-size="6.8" font-weight="800" fill="#92400e">절체SW</text>
      <rect x="190" y="58" width="14" height="9" fill="#fff" stroke="#1e293b"/>
      <rect x="230" y="58" width="14" height="9" fill="#fff" stroke="#1e293b"/>
      <text x="217" y="88" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0f172a">중요부하만 양측 절체접속</text>
      <text x="217" y="102" text-anchor="middle" font-size="7.5" font-weight="800" fill="#059669">가장 경제적 이중화</text>

      <!-- 3. Main + Reserve Line Type -->
      <rect x="292" y="4" width="136" height="106" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
      <text x="360" y="17" text-anchor="middle" font-size="8.3" font-weight="800" fill="#991b1b">③ 본선·예비선 방식 (최고)</text>
      <line x1="316" y1="90" x2="316" y2="28" stroke="#dc2626" stroke-width="2"/>
      <line x1="328" y1="90" x2="328" y2="28" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3,2"/>
      <line x1="392" y1="90" x2="392" y2="28" stroke="#dc2626" stroke-width="2"/>
      <line x1="404" y1="90" x2="404" y2="28" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3,2"/>
      <rect x="342" y="38" width="16" height="10" fill="#fee2e2" stroke="#991b1b"/>
      <line x1="316" y1="41" x2="342" y2="41" stroke="#dc2626" stroke-width="1.3"/>
      <line x1="328" y1="45" x2="342" y2="45" stroke="#2563eb" stroke-width="1.3"/>
      <rect x="364" y="58" width="16" height="10" fill="#fee2e2" stroke="#991b1b"/>
      <line x1="392" y1="61" x2="380" y2="61" stroke="#dc2626" stroke-width="1.3"/>
      <line x1="404" y1="65" x2="380" y2="65" stroke="#2563eb" stroke-width="1.3"/>
      <text x="360" y="88" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0f172a">전 부하 본선+예비선 2회선</text>
      <text x="360" y="102" text-anchor="middle" font-size="7.5" font-weight="800" fill="#dc2626">신뢰도 최고 / 별도 샤프트</text>
    </svg>`,

  // ===================== SUBJ02. 전력품질 (고조파 · 전력품질) =====================

  // 33. 고조파 발생원리 파형 및 차수별 크기 (SUBJ02 T1 Q1)
  svg_harmonic_gen_waveform: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="140" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="76" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">(a) 사인파 전원 · 방형파 부하</text>
      <line x1="14" y1="62" x2="138" y2="62" stroke="#94a3b8" stroke-width="1"/>
      <rect x="30" y="36" width="36" height="26" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.4"/>
      <rect x="86" y="62" width="36" height="26" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.4"/>
      <path d="M18,62 C31,14 65,14 76,62 C87,110 121,110 134,62" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <text x="76" y="102" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1d4ed8">① 사인파(전원)</text>
      <text x="76" y="112" text-anchor="middle" font-size="7.6" font-weight="700" fill="#dc2626">② 방형파(부하, 사이리스터)</text>

      <rect x="150" y="4" width="132" height="112" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="216" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#991b1b">(b) 고조파 전류 (①-②)</text>
      <line x1="158" y1="62" x2="276" y2="62" stroke="#94a3b8" stroke-width="1"/>
      <path d="M160,62 C166,40 170,36 176,48 L180,62 L184,48 C190,36 194,40 200,62 C206,84 210,88 216,76 L220,62 L224,76 C230,88 234,84 240,62" fill="none" stroke="#dc2626" stroke-width="2"/>
      <path d="M240,62 C246,40 250,36 256,48 L260,62 L264,48 C268,40 272,44 274,62" fill="none" stroke="#dc2626" stroke-width="2"/>
      <text x="216" y="102" text-anchor="middle" font-size="7.6" font-weight="800" fill="#991b1b">전원 정현파에 중첩되는 왜형분</text>
      <text x="216" y="112" text-anchor="middle" font-size="7.6" font-weight="700" fill="#7f1d1d">= 기본파 정수배 주파수 성분</text>

      <rect x="286" y="4" width="144" height="112" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="358" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">(c) 차수별 크기 In = Kn·I1/n</text>
      <line x1="300" y1="92" x2="420" y2="92" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="306" y="32" width="18" height="60" fill="#2563eb"/>
      <rect x="334" y="72" width="18" height="20" fill="#60a5fa"/>
      <rect x="362" y="80" width="18" height="12" fill="#93c5fd"/>
      <rect x="390" y="83" width="18" height="9" fill="#bfdbfe" stroke="#93c5fd"/>
      <text x="315" y="28" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e3a8a">1</text>
      <text x="343" y="68" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e3a8a">1/3</text>
      <text x="371" y="76" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e3a8a">1/5</text>
      <text x="399" y="79" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e3a8a">1/7</text>
      <text x="315" y="102" text-anchor="middle" font-size="7.4" font-weight="700">n=1</text>
      <text x="343" y="102" text-anchor="middle" font-size="7.4" font-weight="700">n=3</text>
      <text x="371" y="102" text-anchor="middle" font-size="7.4" font-weight="700">n=5</text>
      <text x="399" y="102" text-anchor="middle" font-size="7.4" font-weight="700">n=7</text>
      <text x="358" y="112" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">발생차수 n = mP ± 1 (6P: 5,7,11,13)</text>
    </svg>`,

  // 34. 수동필터(단일동조) vs 능동필터 구성도 (SUBJ02 T1 Q2)
  svg_passive_active_filter: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="200" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="106" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">① 수동필터 (단일동조 + 고차수)</text>
      <line x1="14" y1="28" x2="198" y2="28" stroke="#1e293b" stroke-width="2"/>
      <text x="16" y="25" font-size="7.4" font-weight="700" fill="#475569">모선</text>
      <g stroke="#1e293b" stroke-width="1.4" fill="none">
        <line x1="40" y1="28" x2="40" y2="38"/><line x1="32" y1="38" x2="48" y2="38"/><line x1="32" y1="42" x2="48" y2="42"/>
        <line x1="40" y1="42" x2="40" y2="48"/><path d="M40,48 q6,3 0,6 q6,3 0,6 q6,3 0,6"/>
        <polyline points="40,66 40,70 36,72 44,76 36,80 44,84 40,86 40,92"/>
        <line x1="34" y1="92" x2="46" y2="92"/>
        <line x1="74" y1="28" x2="74" y2="38"/><line x1="66" y1="38" x2="82" y2="38"/><line x1="66" y1="42" x2="82" y2="42"/>
        <line x1="74" y1="42" x2="74" y2="48"/><path d="M74,48 q6,3 0,6 q6,3 0,6 q6,3 0,6"/>
        <line x1="74" y1="66" x2="74" y2="92"/><line x1="68" y1="92" x2="80" y2="92"/>
      </g>
      <text x="40" y="104" text-anchor="middle" font-size="7.4" font-weight="800" fill="#1d4ed8">5차 BPF</text>
      <text x="74" y="104" text-anchor="middle" font-size="7.4" font-weight="800" fill="#1d4ed8">7차</text>
      <text x="57" y="113" text-anchor="middle" font-size="7.2" font-weight="700" fill="#475569">C - L - R 직렬</text>
      <line x1="104" y1="96" x2="198" y2="96" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="104" y1="96" x2="104" y2="36" stroke="#1e293b" stroke-width="1.2"/>
      <path d="M110,40 Q140,92 150,92 Q160,92 190,40" fill="none" stroke="#dc2626" stroke-width="2"/>
      <line x1="150" y1="92" x2="150" y2="96" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>
      <text x="150" y="88" text-anchor="middle" font-size="7.2" font-weight="800" fill="#dc2626">Zn = Rn (fn)</text>
      <text x="118" y="106" font-size="7.2" font-weight="700" fill="#475569">용량성</text>
      <text x="176" y="106" font-size="7.2" font-weight="700" fill="#475569">유도성</text>
      <text x="150" y="50" text-anchor="middle" font-size="7.2" font-weight="800" fill="#1e3a8a">|Z| 특성</text>

      <rect x="212" y="4" width="218" height="112" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="321" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#065f46">② 능동필터 (역위상 전류 주입)</text>
      <rect x="220" y="30" width="38" height="22" rx="2" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="239" y="44" text-anchor="middle" font-size="7.6" font-weight="800">전원 TR</text>
      <line x1="258" y1="41" x2="376" y2="41" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="350" cy="41" r="5" fill="none" stroke="#7c3aed" stroke-width="1.4"/>
      <text x="350" y="32" text-anchor="middle" font-size="7.2" font-weight="800" fill="#6d28d9">CT</text>
      <rect x="376" y="30" width="46" height="22" rx="2" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
      <text x="399" y="44" text-anchor="middle" font-size="7.6" font-weight="800" fill="#92400e">비선형부하</text>
      <text x="282" y="36" font-size="7.4" font-weight="800" fill="#1d4ed8">Ic(정현파)</text>
      <text x="362" y="62" font-size="7.4" font-weight="800" fill="#b45309">IL = I1 + IH</text>
      <line x1="300" y1="41" x2="300" y2="70" stroke="#059669" stroke-width="1.8"/>
      <rect x="252" y="70" width="112" height="34" rx="3" fill="#fff" stroke="#059669" stroke-width="1.5"/>
      <text x="308" y="83" text-anchor="middle" font-size="7.6" font-weight="800" fill="#065f46">검출부 + PWM 인버터 + C</text>
      <text x="308" y="96" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">Ie = -IH (역위상) 주입</text>
      <line x1="350" y1="46" x2="350" y2="70" stroke="#7c3aed" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="321" y="112" text-anchor="middle" font-size="7.3" font-weight="700" fill="#064e3b">25차 이하 동시 억제 · 역률제어 · 손실 5~10%</text>
    </svg>`,

  // 35. 선형 2D 전력삼각형 vs 비선형 3D 전력벡터 (SUBJ02 T2)
  svg_power_vector_3d: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="150" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="81" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">선형부하 (2D 전력삼각형)</text>
      <line x1="24" y1="92" x2="124" y2="92" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="124" y1="92" x2="124" y2="38" stroke="#d97706" stroke-width="2.2"/>
      <line x1="24" y1="92" x2="124" y2="38" stroke="#dc2626" stroke-width="2.2"/>
      <text x="74" y="104" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1d4ed8">P [kW]</text>
      <text x="132" y="68" font-size="7.8" font-weight="800" fill="#b45309">Q</text>
      <text x="62" y="60" font-size="7.8" font-weight="800" fill="#dc2626">S</text>
      <text x="44" y="88" font-size="7.4" font-weight="700">θ</text>
      <text x="81" y="113" text-anchor="middle" font-size="7.4" font-weight="800" fill="#0f172a">pf = P/S = cosθ</text>

      <rect x="162" y="4" width="268" height="112" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="296" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">비선형부하 (3D 전력벡터, IEEE 519)</text>
      <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2" fill="none">
        <polyline points="290,92 290,48 182,48"/><polyline points="290,48 330,24 222,24 182,48"/>
        <line x1="330" y1="24" x2="330" y2="68"/><polyline points="290,92 330,68 222,68"/><line x1="222" y1="68" x2="222" y2="24"/>
      </g>
      <line x1="182" y1="92" x2="290" y2="92" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="182" y1="92" x2="182" y2="48" stroke="#d97706" stroke-width="2.2"/>
      <line x1="182" y1="92" x2="222" y2="68" stroke="#7c3aed" stroke-width="2.2"/>
      <line x1="182" y1="92" x2="330" y2="24" stroke="#dc2626" stroke-width="2.4"/>
      <text x="236" y="104" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1d4ed8">P (유효)</text>
      <text x="168" y="64" font-size="7.6" font-weight="800" fill="#b45309">Q</text>
      <text x="208" y="80" font-size="7.6" font-weight="800" fill="#6d28d9">H(D)</text>
      <text x="290" y="34" font-size="7.6" font-weight="800" fill="#dc2626">S'</text>
      <text x="380" y="44" text-anchor="middle" font-size="7.4" font-weight="800" fill="#0f172a">S' = √(P²+Q²+H²)</text>
      <text x="380" y="60" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1e3a8a">TPF = DPF × DistPF</text>
      <text x="380" y="76" text-anchor="middle" font-size="7.2" font-weight="700" fill="#dc2626">cosθ' ≅ cosθ/√(1+THDi²)</text>
      <text x="296" y="113" text-anchor="middle" font-size="7.3" font-weight="700" fill="#475569">H: 고조파 왜곡무효전력 → 진상콘덴서로 보상 불가</text>
    </svg>`,

  // 36. 유도전동기 HVF 출력감소 곡선 (SUBJ02 T2)
  svg_hvf_derating_curve: `
    <svg viewBox="4 2 428 116" xmlns="http://www.w3.org/2000/svg">
      <text x="160" y="13" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e293b">&lt;유도전동기 HVF - Derating Factor (NEMA MG1)&gt;</text>
      <line x1="40" y1="100" x2="40" y2="18" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="40" y1="100" x2="304" y2="100" stroke="#1e293b" stroke-width="1.5"/>
      <g font-size="7.2" font-weight="700" fill="#475569">
        <text x="16" y="23">1.0</text><text x="16" y="43">0.9</text><text x="16" y="63">0.8</text><text x="16" y="83">0.7</text>
        <text x="36" y="110">0</text><text x="99" y="110">0.03</text><text x="142" y="110">0.05</text><text x="207" y="110">0.08</text><text x="251" y="110">0.10</text><text x="294" y="110">0.12</text>
      </g>
      <path d="M40,20 L105,20 Q150,24 213,40 Q240,48 257,56 Q280,66 300,80" fill="none" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="105" y1="20" x2="105" y2="100" stroke="#059669" stroke-width="1" stroke-dasharray="3,2"/>
      <line x1="148" y1="26" x2="148" y2="100" stroke="#d97706" stroke-width="1" stroke-dasharray="3,2"/>
      <text x="72" y="34" font-size="7.4" font-weight="800" fill="#059669">≤3% 영향없음</text>
      <text x="152" y="22" font-size="7.4" font-weight="800" fill="#b45309">5%: 0.97</text>
      <rect x="312" y="20" width="114" height="80" rx="4" fill="#fffbeb" stroke="#fcd34d"/>
      <text x="369" y="34" text-anchor="middle" font-size="7.8" font-weight="800" fill="#92400e">HVF = √Σ(Vn²/n)</text>
      <text x="369" y="48" text-anchor="middle" font-size="7.2" font-weight="700">n = 5,7,11,13… (3n 제외)</text>
      <text x="369" y="62" text-anchor="middle" font-size="7.2" font-weight="700">역상분 → 맥동토크</text>
      <text x="369" y="76" text-anchor="middle" font-size="7.2" font-weight="800" fill="#dc2626">3% 초과 시 출력감소</text>
      <text x="369" y="90" text-anchor="middle" font-size="7.2" font-weight="800" fill="#1d4ed8">관리목표 5% 이하</text>
    </svg>`,

  // 37. 대칭분 고조파(정상·역상·영상) 상회전 (SUBJ02 T3)
  svg_harmonic_sequence_3types: `
    <svg viewBox="4 2 428 116" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arrSeq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#1e293b"/></marker></defs>
      <rect x="6" y="4" width="138" height="110" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="75" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">정상분 3n+1 (4·7·10·13)</text>
      <g stroke="#059669" stroke-width="2" marker-end="url(#arrSeq)"><line x1="75" y1="56" x2="75" y2="28"/><line x1="75" y1="56" x2="99" y2="70"/><line x1="75" y1="56" x2="51" y2="70"/></g>
      <text x="80" y="30" font-size="7.4" font-weight="800">a</text><text x="100" y="78" font-size="7.4" font-weight="800">c</text><text x="44" y="78" font-size="7.4" font-weight="800">b</text>
      <text x="75" y="92" text-anchor="middle" font-size="7.2" font-weight="700">기본파와 동일 상회전</text>
      <text x="75" y="106" text-anchor="middle" font-size="7.2" font-weight="800" fill="#065f46">실효치↑ → 발열·손실</text>

      <rect x="148" y="4" width="138" height="110" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="217" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">역상분 3n-1 (2·5·8·11)</text>
      <g stroke="#2563eb" stroke-width="2" marker-end="url(#arrSeq)"><line x1="217" y1="56" x2="217" y2="28"/><line x1="217" y1="56" x2="241" y2="70"/><line x1="217" y1="56" x2="193" y2="70"/></g>
      <text x="222" y="30" font-size="7.4" font-weight="800">a</text><text x="242" y="78" font-size="7.4" font-weight="800">b</text><text x="186" y="78" font-size="7.4" font-weight="800">c</text>
      <text x="217" y="92" text-anchor="middle" font-size="7.2" font-weight="700">기본파와 반대 상회전</text>
      <text x="217" y="106" text-anchor="middle" font-size="7.2" font-weight="800" fill="#dc2626">역상토크 → 진동·출력저하</text>

      <rect x="290" y="4" width="140" height="110" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="360" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#991b1b">영상분 3n (3·6·9·12)</text>
      <g stroke="#dc2626" stroke-width="2" marker-end="url(#arrSeq)"><line x1="352" y1="62" x2="352" y2="28"/><line x1="360" y1="62" x2="360" y2="28"/><line x1="368" y1="62" x2="368" y2="28"/></g>
      <text x="360" y="74" text-anchor="middle" font-size="7.4" font-weight="800">a = b = c (동상)</text>
      <text x="360" y="92" text-anchor="middle" font-size="7.2" font-weight="700">3×120° = 360° → 상쇄 불가</text>
      <text x="360" y="106" text-anchor="middle" font-size="7.2" font-weight="800" fill="#991b1b">중성선 3배 · Δ권선 순환</text>
    </svg>`,

  // 38. 변압기 영상고조파 순환 및 THDF 출력저감 (SUBJ02 T3)
  svg_kfactor_transformer: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arrKf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/></marker></defs>
      <rect x="6" y="4" width="216" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="114" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">Δ-Y 변압기 영상고조파 거동</text>
      <polygon points="50,34 26,76 74,76" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M50,44 L38,68 L62,68 Z" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#arrKf)"/>
      <text x="50" y="90" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">1차 Δ 순환 → 과열</text>
      <g stroke="#1e293b" stroke-width="1.8"><line x1="130" y1="56" x2="130" y2="32"/><line x1="130" y1="56" x2="110" y2="70"/><line x1="130" y1="56" x2="150" y2="70"/><line x1="130" y1="56" x2="130" y2="80"/></g>
      <line x1="124" y1="80" x2="136" y2="80" stroke="#1e293b" stroke-width="1.5"/>
      <text x="138" y="78" font-size="7.2" font-weight="700">N</text>
      <line x1="150" y1="40" x2="208" y2="40" stroke="#475569" stroke-width="1.4"/>
      <rect x="180" y="46" width="34" height="26" rx="2" fill="#fef3c7" stroke="#d97706"/>
      <text x="197" y="62" text-anchor="middle" font-size="7.2" font-weight="800" fill="#92400e">비선형</text>
      <path d="M197,72 L197,92 L130,92 L130,84" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrKf)"/>
      <text x="166" y="104" text-anchor="middle" font-size="7.3" font-weight="800" fill="#dc2626">3I₀ 중성점 유입 → 중성점 과열</text>
      <text x="80" y="112" font-size="7.2" font-weight="700" fill="#475569">와류손 ∝ h² · 히스테리시스 ∝ f</text>

      <rect x="228" y="4" width="202" height="112" rx="4" fill="#fffbeb" stroke="#fcd34d"/>
      <text x="329" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#92400e">THDF 출력저감 (K=13, PEC-R=0.14)</text>
      <line x1="246" y1="96" x2="420" y2="96" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="262" y="30" width="44" height="66" fill="#93c5fd" stroke="#1d4ed8"/>
      <rect x="340" y="54" width="44" height="42" fill="#fca5a5" stroke="#dc2626"/>
      <text x="284" y="26" text-anchor="middle" font-size="7.6" font-weight="800" fill="#1e3a8a">1,000 kVA</text>
      <text x="362" y="50" text-anchor="middle" font-size="7.6" font-weight="800" fill="#dc2626">636 kVA</text>
      <text x="284" y="106" text-anchor="middle" font-size="7.2" font-weight="700">정격</text>
      <text x="362" y="106" text-anchor="middle" font-size="7.2" font-weight="700">실효출력(63.6%)</text>
      <text x="398" y="40" text-anchor="middle" font-size="7" font-weight="800" fill="#0f172a">THDF=</text>
      <text x="398" y="50" text-anchor="middle" font-size="7" font-weight="800" fill="#0f172a">√(1.14/2.82)</text>
    </svg>`,

  // 39. 3상4선식 중성선 제3고조파 중첩 (SUBJ02 T4)
  svg_neutral_third_harmonic: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="160" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="86" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">기본파(120° 위상차)</text>
      <path d="M16,46 C26,26 40,26 48,46 C56,66 70,66 80,46" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <path d="M26,46 C36,26 50,26 58,46 C66,66 80,66 90,46" fill="none" stroke="#059669" stroke-width="1.6"/>
      <path d="M36,46 C46,26 60,26 68,46 C76,66 90,66 100,46" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <text x="126" y="44" font-size="7.4" font-weight="800">R·S·T</text>
      <line x1="16" y1="90" x2="100" y2="90" stroke="#0f172a" stroke-width="2"/>
      <text x="126" y="93" font-size="7.6" font-weight="800">N = 0</text>
      <text x="86" y="110" text-anchor="middle" font-size="7.3" font-weight="700" fill="#475569">벡터합 상쇄 (평형부하)</text>

      <rect x="170" y="4" width="260" height="112" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="300" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#991b1b">제3고조파(동상) → 중성선 스칼라합 300%</text>
      <g fill="none" stroke-width="1.5">
        <path d="M182,32 c5,-8 10,-8 15,0 c5,8 10,8 15,0 c5,-8 10,-8 15,0 c5,8 10,8 15,0" stroke="#dc2626"/>
        <path d="M182,48 c5,-8 10,-8 15,0 c5,8 10,8 15,0 c5,-8 10,-8 15,0 c5,8 10,8 15,0" stroke="#059669"/>
        <path d="M182,64 c5,-8 10,-8 15,0 c5,8 10,8 15,0 c5,-8 10,-8 15,0 c5,8 10,8 15,0" stroke="#2563eb"/>
      </g>
      <text x="248" y="35" font-size="7.2" font-weight="800" fill="#dc2626">IR3 = 1A</text>
      <text x="248" y="51" font-size="7.2" font-weight="800" fill="#059669">IS3 = 1A</text>
      <text x="248" y="67" font-size="7.2" font-weight="800" fill="#2563eb">IT3 = 1A</text>
      <path d="M182,94 c5,-22 10,-22 15,0 c5,22 10,22 15,0 c5,-22 10,-22 15,0 c5,22 10,22 15,0" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <text x="248" y="97" font-size="7.6" font-weight="800" fill="#0f172a">IN = 3A</text>
      <rect x="300" y="26" width="124" height="78" rx="3" fill="#fff" stroke="#fca5a5"/>
      <text x="362" y="40" text-anchor="middle" font-size="7.4" font-weight="800" fill="#991b1b">sin3(ωt-120°) = sin3ωt</text>
      <text x="362" y="56" text-anchor="middle" font-size="7.2" font-weight="700">① 중성선 과열·CB 오트립</text>
      <text x="362" y="70" text-anchor="middle" font-size="7.2" font-weight="700">② VN-G = IN(R+j3XL) 상승</text>
      <text x="362" y="84" text-anchor="middle" font-size="7.2" font-weight="700">③ 통신선 전자유도</text>
      <text x="362" y="98" text-anchor="middle" font-size="7.2" font-weight="700">④ 왜곡무효전력 역률저하</text>
    </svg>`,

  // 40. NCE(영상전류제거장치) 및 Zig-Zag 결선 (SUBJ02 T4)
  svg_nce_zigzag: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arrNce" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/></marker></defs>
      <rect x="6" y="4" width="270" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="141" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e293b">NCE 설치 계통도 (부하측 말단 병렬)</text>
      <rect x="14" y="30" width="40" height="44" rx="2" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="34" y="50" text-anchor="middle" font-size="7.4" font-weight="800" fill="#1e3a8a">Δ-Y</text>
      <text x="34" y="62" text-anchor="middle" font-size="7.4" font-weight="800" fill="#1e3a8a">TR</text>
      <g stroke="#1e293b" stroke-width="1.4"><line x1="54" y1="36" x2="200" y2="36"/><line x1="54" y1="46" x2="200" y2="46"/><line x1="54" y1="56" x2="200" y2="56"/></g>
      <line x1="54" y1="66" x2="200" y2="66" stroke="#0f172a" stroke-width="2"/>
      <text x="100" y="31" font-size="7.2" font-weight="700" fill="#475569">간선 A·B·C</text>
      <text x="96" y="76" font-size="7.4" font-weight="800" fill="#059669">간선 N: 3I₀ ≈ 0</text>
      <rect x="200" y="28" width="30" height="46" rx="2" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="215" y="54" text-anchor="middle" font-size="7.2" font-weight="800">Panel</text>
      <rect x="240" y="30" width="30" height="42" rx="2" fill="#fef3c7" stroke="#d97706"/>
      <text x="255" y="49" text-anchor="middle" font-size="6.8" font-weight="800" fill="#92400e">단상</text>
      <text x="255" y="59" text-anchor="middle" font-size="6.8" font-weight="800" fill="#92400e">SMPS</text>
      <line x1="230" y1="51" x2="240" y2="51" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="194" y="86" width="42" height="22" rx="2" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
      <text x="215" y="100" text-anchor="middle" font-size="7.6" font-weight="800" fill="#991b1b">NCE</text>
      <line x1="215" y1="74" x2="215" y2="86" stroke="#dc2626" stroke-width="1.6"/>
      <path d="M248,72 L248,96 L238,96" fill="none" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrNce)"/>
      <text x="100" y="96" font-size="7.2" font-weight="800" fill="#dc2626">영상분 NCE로 By-pass</text>
      <text x="100" y="108" font-size="7" font-weight="700" fill="#475569">용량 IN×2 · 3P 고속 MCCB</text>

      <rect x="282" y="4" width="148" height="112" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="356" y="16" text-anchor="middle" font-size="8.4" font-weight="800" fill="#1e3a8a">Zig-Zag 권선 원리</text>
      <g fill="#cbd5e1" stroke="#475569"><rect x="298" y="26" width="10" height="66"/><rect x="351" y="26" width="10" height="66"/><rect x="404" y="26" width="10" height="66"/></g>
      <g fill="none" stroke-width="1.6">
        <path d="M296,34 h14 M296,40 h14 M296,46 h14" stroke="#dc2626"/><path d="M296,70 h14 M296,76 h14 M296,82 h14" stroke="#2563eb"/>
        <path d="M349,34 h14 M349,40 h14 M349,46 h14" stroke="#059669"/><path d="M349,70 h14 M349,76 h14 M349,82 h14" stroke="#dc2626"/>
        <path d="M402,34 h14 M402,40 h14 M402,46 h14" stroke="#2563eb"/><path d="M402,70 h14 M402,76 h14 M402,82 h14" stroke="#059669"/>
      </g>
      <text x="356" y="58" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0f172a">각 다리 2권선 역방향</text>
      <text x="356" y="104" text-anchor="middle" font-size="7.2" font-weight="800" fill="#dc2626">영상 기자력 상쇄 (Z₀ 극소)</text>
      <text x="356" y="113" text-anchor="middle" font-size="7" font-weight="700" fill="#1e3a8a">정상·역상분은 통과</text>
    </svg>`,

  // 41. 고조파 전류 분류 등가회로 및 콘덴서 4가지 패턴 (SUBJ02 T4)
  svg_cap_resonance_patterns: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="140" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="76" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e293b">고조파 분류 등가회로</text>
      <line x1="20" y1="30" x2="132" y2="30" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="20" y1="96" x2="132" y2="96" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="30" cy="63" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
      <text x="30" y="66" text-anchor="middle" font-size="7.4" font-weight="800" fill="#92400e">In</text>
      <line x1="30" y1="30" x2="30" y2="54" stroke="#1e293b" stroke-width="1.4"/><line x1="30" y1="72" x2="30" y2="96" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="64" y="48" width="18" height="30" fill="#dbeafe" stroke="#1d4ed8"/>
      <line x1="73" y1="30" x2="73" y2="48" stroke="#1e293b" stroke-width="1.4"/><line x1="73" y1="78" x2="73" y2="96" stroke="#1e293b" stroke-width="1.4"/>
      <text x="73" y="44" text-anchor="middle" font-size="7.2" font-weight="800" fill="#1d4ed8">nX₀</text>
      <rect x="104" y="48" width="18" height="30" fill="#fee2e2" stroke="#dc2626"/>
      <line x1="113" y1="30" x2="113" y2="48" stroke="#1e293b" stroke-width="1.4"/><line x1="113" y1="78" x2="113" y2="96" stroke="#1e293b" stroke-width="1.4"/>
      <text x="113" y="44" text-anchor="middle" font-size="6.6" font-weight="800" fill="#dc2626">nXL-Xc/n</text>
      <text x="73" y="90" text-anchor="middle" font-size="7.2" font-weight="800" fill="#1d4ed8">Ino</text>
      <text x="113" y="90" text-anchor="middle" font-size="7.2" font-weight="800" fill="#dc2626">Inc</text>
      <text x="76" y="110" text-anchor="middle" font-size="7.2" font-weight="700" fill="#475569">임피던스 역비례 분담</text>

      <rect x="150" y="4" width="68" height="112" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="184" y="18" text-anchor="middle" font-size="7.8" font-weight="800" fill="#065f46">① 유도성</text>
      <text x="184" y="40" text-anchor="middle" font-size="7" font-weight="800">nXL &gt; Xc/n</text>
      <text x="184" y="62" text-anchor="middle" font-size="7" font-weight="700">고조파 확대 없음</text>
      <text x="184" y="80" text-anchor="middle" font-size="7" font-weight="700">6% SR → 5차↑</text>
      <text x="184" y="104" text-anchor="middle" font-size="7.4" font-weight="800" fill="#059669">권장</text>

      <rect x="222" y="4" width="68" height="112" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="256" y="18" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1e3a8a">② 직렬공진</text>
      <text x="256" y="40" text-anchor="middle" font-size="7" font-weight="800">nXL = Xc/n</text>
      <text x="256" y="62" text-anchor="middle" font-size="7" font-weight="700">Ino ≈ 0</text>
      <text x="256" y="80" text-anchor="middle" font-size="7" font-weight="700">전량 콘덴서 흡수</text>
      <text x="256" y="104" text-anchor="middle" font-size="7.4" font-weight="800" fill="#1d4ed8">필터 원리</text>

      <rect x="294" y="4" width="66" height="112" rx="4" fill="#fffbeb" stroke="#fcd34d"/>
      <text x="327" y="18" text-anchor="middle" font-size="7.8" font-weight="800" fill="#92400e">③ 용량성</text>
      <text x="327" y="40" text-anchor="middle" font-size="7" font-weight="800">nXL &lt; Xc/n</text>
      <text x="327" y="62" text-anchor="middle" font-size="7" font-weight="700">|Ino| &gt; In</text>
      <text x="327" y="80" text-anchor="middle" font-size="7" font-weight="700">전원측 확대</text>
      <text x="327" y="104" text-anchor="middle" font-size="7.4" font-weight="800" fill="#d97706">주의</text>

      <rect x="364" y="4" width="66" height="112" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="397" y="18" text-anchor="middle" font-size="7.8" font-weight="800" fill="#991b1b">④ 병렬공진</text>
      <text x="397" y="36" text-anchor="middle" font-size="6.8" font-weight="800">nX₀ ≈</text>
      <text x="397" y="46" text-anchor="middle" font-size="6.8" font-weight="800">|nXL-Xc/n|</text>
      <text x="397" y="66" text-anchor="middle" font-size="7" font-weight="700">양측 극단 확대</text>
      <text x="397" y="80" text-anchor="middle" font-size="7" font-weight="700">fr = f√(Ps/Qc)</text>
      <text x="397" y="104" text-anchor="middle" font-size="7.4" font-weight="800" fill="#dc2626">절대 회피</text>
    </svg>`,

  // 42. ITI(CBEMA) 곡선 (SUBJ02 T5)
  svg_itic_curve: `
    <svg viewBox="4 2 428 120" xmlns="http://www.w3.org/2000/svg">
      <text x="220" y="12" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1e293b">&lt;ITI Curve (구 CBEMA) - 전자기기 전압 내량 포락선&gt;</text>
      <rect x="40" y="16" width="366" height="98" fill="#fff" stroke="#cbd5e1"/>
      <polygon points="40,16 40,18 80,44 110,62 110,70 240,70 240,74 406,74 406,16" fill="rgba(220,38,38,0.10)"/>
      <polygon points="40,112 150,112 150,90 240,90 240,86 320,86 320,82 406,82 406,114 40,114" fill="rgba(217,119,6,0.12)"/>
      <polyline points="40,18 80,44 110,62 110,70 240,70 240,74 406,74" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <polyline points="40,112 150,112 150,90 240,90 240,86 320,86 320,82 406,82" fill="none" stroke="#d97706" stroke-width="2.2"/>
      <line x1="40" y1="78" x2="406" y2="78" stroke="#059669" stroke-width="1" stroke-dasharray="4,2"/>
      <g font-size="6.8" font-weight="700" fill="#475569">
        <text x="14" y="21">500%</text><text x="14" y="47">200%</text><text x="14" y="65">140%</text><text x="14" y="73">120%</text><text x="14" y="81">100%</text><text x="18" y="93">70%</text><text x="22" y="114">0%</text>
        <text x="72" y="121">1ms</text><text x="102" y="121">3ms</text><text x="136" y="121">20ms(1c)</text><text x="230" y="121">0.5s</text><text x="312" y="121">10s</text><text x="380" y="121">정상상태</text>
      </g>
      <text x="290" y="40" text-anchor="middle" font-size="7.8" font-weight="800" fill="#991b1b">금지구역 (절연파괴·소손)</text>
      <text x="290" y="58" text-anchor="middle" font-size="7.2" font-weight="700" fill="#991b1b">Swell 120% · 정상 110%</text>
      <text x="290" y="81" text-anchor="middle" font-size="7.4" font-weight="800" fill="#065f46">정상기능 구역</text>
      <text x="300" y="104" text-anchor="middle" font-size="7.8" font-weight="800" fill="#92400e">기능정지 구역 (소손 없음)</text>
      <text x="96" y="104" text-anchor="middle" font-size="7.2" font-weight="800" fill="#b45309">20ms 정전 허용</text>
      <text x="196" y="99" text-anchor="middle" font-size="7.2" font-weight="800" fill="#b45309">Sag 70%</text>
    </svg>`,

  // 43. 고신뢰 수변전 단선결선도 (SUBJ02 T5)
  svg_reliable_power_sld: `
    <svg viewBox="4 2 428 120" xmlns="http://www.w3.org/2000/svg">
      <text x="220" y="12" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e293b">&lt;무정전 고신뢰 수변전 구성 (H/W 이중화)&gt;</text>
      <g stroke="#1e293b" stroke-width="1.6"><line x1="40" y1="18" x2="40" y2="34"/><line x1="100" y1="18" x2="100" y2="34"/></g>
      <text x="40" y="24" text-anchor="end" font-size="6.8" font-weight="700" fill="#475569">상용 </text>
      <text x="104" y="24" font-size="6.8" font-weight="700" fill="#475569">예비</text>
      <rect x="32" y="34" width="16" height="10" fill="#fff" stroke="#1e293b"/><rect x="92" y="34" width="16" height="10" fill="#fff" stroke="#1e293b"/>
      <text x="70" y="42" text-anchor="middle" font-size="6.6" font-weight="800" fill="#dc2626">인터록</text>
      <line x1="40" y1="44" x2="40" y2="52" stroke="#1e293b" stroke-width="1.6"/><line x1="100" y1="44" x2="100" y2="52" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="20" y1="52" x2="200" y2="52" stroke="#1d4ed8" stroke-width="2.6"/>
      <text x="150" y="48" font-size="6.8" font-weight="800" fill="#1d4ed8">22.9kV 모선 (2MOF)</text>
      <g fill="#fff" stroke="#1e293b" stroke-width="1.3"><circle cx="50" cy="64" r="6"/><circle cx="50" cy="72" r="6"/><circle cx="150" cy="64" r="6"/><circle cx="150" cy="72" r="6"/></g>
      <line x1="50" y1="52" x2="50" y2="58" stroke="#1e293b" stroke-width="1.4"/><line x1="150" y1="52" x2="150" y2="58" stroke="#1e293b" stroke-width="1.4"/>
      <text x="64" y="70" font-size="6.8" font-weight="800">TR1 (몰드)</text><text x="164" y="70" font-size="6.8" font-weight="800">TR2</text>
      <line x1="50" y1="78" x2="50" y2="86" stroke="#1e293b" stroke-width="1.4"/><line x1="150" y1="78" x2="150" y2="86" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="20" y1="86" x2="88" y2="86" stroke="#059669" stroke-width="2.6"/><line x1="112" y1="86" x2="200" y2="86" stroke="#059669" stroke-width="2.6"/>
      <rect x="92" y="81" width="16" height="10" fill="#fef3c7" stroke="#d97706"/>
      <text x="100" y="100" text-anchor="middle" font-size="6.8" font-weight="800" fill="#b45309">Tie ACB (N.O)</text>
      <text x="40" y="112" font-size="6.8" font-weight="800" fill="#065f46">이중모선 · 분할 운전</text>
      <circle cx="232" cy="50" r="10" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
      <text x="232" y="53" text-anchor="middle" font-size="8" font-weight="800" fill="#92400e">G</text>
      <rect x="222" y="74" width="20" height="12" fill="#fff" stroke="#1e293b"/>
      <text x="232" y="83" text-anchor="middle" font-size="6.4" font-weight="800">ATS</text>
      <line x1="232" y1="60" x2="232" y2="74" stroke="#b45309" stroke-width="1.5"/>
      <line x1="200" y1="86" x2="222" y2="80" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="242" y1="80" x2="262" y2="80" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="262" y="70" width="34" height="20" rx="2" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
      <text x="279" y="83" text-anchor="middle" font-size="7.2" font-weight="800" fill="#065f46">UPS</text>
      <line x1="296" y1="80" x2="312" y2="80" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="312" y="70" width="40" height="20" rx="2" fill="#fee2e2" stroke="#dc2626"/>
      <text x="332" y="83" text-anchor="middle" font-size="6.8" font-weight="800" fill="#991b1b">서버·감시</text>
      <rect x="360" y="20" width="68" height="96" rx="3" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="394" y="32" text-anchor="middle" font-size="7.2" font-weight="800" fill="#1e3a8a">S/W 측면</text>
      <text x="394" y="48" text-anchor="middle" font-size="6.8" font-weight="700">디지털 계측·보호</text>
      <text x="394" y="62" text-anchor="middle" font-size="6.8" font-weight="700">중앙 원격감시</text>
      <text x="394" y="76" text-anchor="middle" font-size="6.8" font-weight="700">분산제어</text>
      <text x="394" y="90" text-anchor="middle" font-size="6.8" font-weight="700">On-Line 진단</text>
      <text x="394" y="104" text-anchor="middle" font-size="6.8" font-weight="700">(절연·PD 감시)</text>
      <text x="290" y="108" text-anchor="middle" font-size="7" font-weight="800" fill="#dc2626">순간정전 불허 부하</text>
    </svg>`,

  // 44. 전압변동 보상기기 DVR · SVC(FC-TCR) · SVG(STATCOM) (SUBJ02 T6)
  svg_var_compensators: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="140" height="112" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="76" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">① DVR (직렬 전압보상)</text>
      <line x1="14" y1="36" x2="56" y2="36" stroke="#1e293b" stroke-width="1.8"/><line x1="96" y1="36" x2="138" y2="36" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="68" cy="36" r="9" fill="none" stroke="#1d4ed8" stroke-width="1.5"/><circle cx="84" cy="36" r="9" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="18" y="30" font-size="7" font-weight="800">Vs</text><text x="124" y="30" font-size="7" font-weight="800">Vo</text>
      <text x="76" y="56" text-anchor="middle" font-size="7" font-weight="800" fill="#1d4ed8">직렬TR (Vc 주입)</text>
      <rect x="44" y="64" width="64" height="20" rx="2" fill="#fff" stroke="#1d4ed8"/>
      <text x="76" y="77" text-anchor="middle" font-size="7.2" font-weight="800">인버터 + LC필터</text>
      <rect x="56" y="90" width="40" height="12" rx="2" fill="#fef3c7" stroke="#d97706"/>
      <text x="76" y="99" text-anchor="middle" font-size="6.8" font-weight="800" fill="#92400e">DC 저장</text>
      <text x="76" y="112" text-anchor="middle" font-size="7" font-weight="800" fill="#dc2626">Vo = Vs + Vc (Sag 보상)</text>

      <rect x="150" y="4" width="140" height="112" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="220" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">② SVC (FC-TCR)</text>
      <line x1="158" y1="28" x2="282" y2="28" stroke="#1e293b" stroke-width="1.8"/>
      <g stroke="#1e293b" stroke-width="1.4" fill="none">
        <line x1="180" y1="28" x2="180" y2="50"/><line x1="172" y1="50" x2="188" y2="50"/><line x1="172" y1="54" x2="188" y2="54"/><line x1="180" y1="54" x2="180" y2="80"/>
        <line x1="220" y1="28" x2="220" y2="40"/><polygon points="214,40 226,40 220,48" fill="#1e293b"/><polygon points="214,56 226,56 220,48" fill="none"/><line x1="220" y1="56" x2="220" y2="60"/>
        <path d="M220,60 q6,3 0,6 q6,3 0,6 q6,3 0,6"/><line x1="220" y1="78" x2="220" y2="80"/>
        <line x1="262" y1="28" x2="262" y2="44"/><rect x="254" y="44" width="16" height="24" fill="#fef3c7"/><line x1="262" y1="68" x2="262" y2="80"/>
      </g>
      <line x1="170" y1="80" x2="272" y2="80" stroke="#1e293b" stroke-width="1.4"/>
      <text x="180" y="92" text-anchor="middle" font-size="7" font-weight="800" fill="#1d4ed8">FC(진상)</text>
      <text x="220" y="92" text-anchor="middle" font-size="7" font-weight="800" fill="#059669">TCR(위상제어)</text>
      <text x="262" y="92" text-anchor="middle" font-size="7" font-weight="800" fill="#b45309">변동부하</text>
      <text x="220" y="108" text-anchor="middle" font-size="7" font-weight="800" fill="#dc2626">QL + QR = 일정 → Qs ≈ 0</text>

      <rect x="294" y="4" width="136" height="112" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="362" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#991b1b">③ SVG (=STATCOM)</text>
      <line x1="302" y1="28" x2="422" y2="28" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="362" y1="28" x2="362" y2="38" stroke="#1e293b" stroke-width="1.4"/>
      <circle cx="362" cy="44" r="6" fill="none" stroke="#1e293b" stroke-width="1.3"/><circle cx="362" cy="52" r="6" fill="none" stroke="#1e293b" stroke-width="1.3"/>
      <rect x="334" y="62" width="56" height="22" rx="2" fill="#fff" stroke="#dc2626" stroke-width="1.4"/>
      <text x="362" y="76" text-anchor="middle" font-size="7" font-weight="800">자려식 인버터</text>
      <g stroke="#1e293b" stroke-width="1.4"><line x1="354" y1="84" x2="354" y2="92"/><line x1="346" y1="92" x2="362" y2="92"/><line x1="346" y1="96" x2="362" y2="96"/></g>
      <text x="380" y="96" font-size="7" font-weight="800">C</text>
      <text x="362" y="108" text-anchor="middle" font-size="7" font-weight="800" fill="#991b1b">Er≷Es → 진상·지상 연속</text>
    </svg>`,

  // 45. 순시전압강하 기기 내성 및 플리커 시감도 곡선 (SUBJ02 T7)
  svg_sag_flicker_visibility: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="210" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="111" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e293b">기기별 Sag 민감도 (저하율·지속시간)</text>
      <g font-size="7" font-weight="800">
        <text x="12" y="34">VVVF</text><rect x="62" y="27" width="30" height="9" fill="#dc2626"/><text x="96" y="34" fill="#991b1b">15% · 10ms</text>
        <text x="12" y="50">HID 램프</text><rect x="62" y="43" width="30" height="9" fill="#d97706"/><text x="96" y="50" fill="#92400e">15% · 50ms (재점등 6~10분)</text>
        <text x="12" y="66">PC·OA</text><rect x="62" y="59" width="60" height="9" fill="#2563eb"/><text x="126" y="66" fill="#1e3a8a">30% · 50ms</text>
        <text x="12" y="82">계전기</text><rect x="62" y="75" width="60" height="9" fill="#7c3aed"/><text x="126" y="82" fill="#6d28d9">30% · 20ms</text>
        <text x="12" y="98">전자접촉기</text><rect x="62" y="91" width="100" height="9" fill="#059669"/><text x="166" y="98" fill="#065f46">50% · 10ms</text>
      </g>
      <text x="111" y="112" text-anchor="middle" font-size="7" font-weight="700" fill="#475569">반도체 장비다운 1위: EMO·MC 47% (리비히 법칙)</text>

      <rect x="222" y="4" width="208" height="112" rx="4" fill="#fffbeb" stroke="#fcd34d"/>
      <text x="326" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#92400e">플리커 시감도계수 aₓ (10Hz 최대)</text>
      <line x1="244" y1="96" x2="420" y2="96" stroke="#1e293b" stroke-width="1.4"/>
      <line x1="244" y1="96" x2="244" y2="24" stroke="#1e293b" stroke-width="1.4"/>
      <path d="M248,92 Q300,88 330,60 Q352,28 372,28 Q392,28 404,60 Q412,80 418,90" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="372" y1="28" x2="372" y2="96" stroke="#dc2626" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="372" y="24" text-anchor="middle" font-size="7.2" font-weight="800" fill="#dc2626">1.0</text>
      <g font-size="6.8" font-weight="700" fill="#475569"><text x="246" y="106">0.1</text><text x="300" y="106">1</text><text x="366" y="106">10</text><text x="404" y="106">20Hz</text></g>
      <text x="290" y="44" text-anchor="middle" font-size="7" font-weight="800" fill="#1e3a8a">ΔV10 = √Σ(aₓ·ΔVn)²</text>
      <text x="290" y="58" text-anchor="middle" font-size="7" font-weight="700">실측 ≤ 0.45%V(1h 평균)</text>
      <text x="290" y="70" text-anchor="middle" font-size="7" font-weight="700">예측 ≤ 2.5%</text>
      <text x="326" y="114" text-anchor="middle" font-size="6.8" font-weight="700" fill="#b45309">※ 현행 IEC 61000-4-15: Pst·Plt 병기</text>
    </svg>`,

  // 46. 뇌임펄스 표준파형 및 154kV 절연협조 (SUBJ02 T7)
  svg_impulse_bil_coord: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="200" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="106" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e293b">표준 충격전압 1.2×50μs</text>
      <line x1="24" y1="96" x2="198" y2="96" stroke="#1e293b" stroke-width="1.4"/><line x1="24" y1="96" x2="24" y2="22" stroke="#1e293b" stroke-width="1.4"/>
      <path d="M28,96 Q40,30 50,28 Q80,34 110,62 Q150,84 196,90" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="24" y1="28" x2="50" y2="28" stroke="#94a3b8" stroke-dasharray="2,2"/>
      <line x1="24" y1="62" x2="110" y2="62" stroke="#94a3b8" stroke-dasharray="2,2"/>
      <line x1="110" y1="62" x2="110" y2="96" stroke="#94a3b8" stroke-dasharray="2,2"/>
      <text x="14" y="31" font-size="6.8" font-weight="700">100</text><text x="14" y="65" font-size="6.8" font-weight="700">50</text>
      <text x="44" y="108" font-size="7" font-weight="800" fill="#1d4ed8">T1=1.2μs±30%</text>
      <text x="112" y="108" font-size="7" font-weight="800" fill="#1d4ed8">T2=50μs±20%</text>
      <text x="140" y="44" text-anchor="middle" font-size="7" font-weight="700" fill="#475569">전류: 8×20μs</text>
      <text x="140" y="56" text-anchor="middle" font-size="6.8" font-weight="700" fill="#475569">(T1=1.67T, 30~90%)</text>

      <rect x="212" y="4" width="218" height="112" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="321" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">154kV 절연협조 (BIL 서열)</text>
      <line x1="226" y1="100" x2="424" y2="100" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="232" y="76" width="28" height="24" fill="#059669"/><rect x="270" y="52" width="28" height="48" fill="#2563eb"/>
      <rect x="308" y="47" width="28" height="53" fill="#60a5fa"/><rect x="346" y="43" width="28" height="57" fill="#93c5fd"/><rect x="384" y="41" width="28" height="59" fill="#bfdbfe" stroke="#93c5fd"/>
      <line x1="226" y1="52" x2="424" y2="52" stroke="#dc2626" stroke-dasharray="3,2"/>
      <g font-size="7" font-weight="800" text-anchor="middle">
        <text x="246" y="72">375</text><text x="284" y="48">750</text><text x="322" y="43">825</text><text x="360" y="39">900</text><text x="398" y="37">920</text>
      </g>
      <g font-size="6.6" font-weight="700" text-anchor="middle" fill="#0f172a">
        <text x="246" y="109">피뢰기</text><text x="284" y="109">변압기</text><text x="322" y="109">부싱</text><text x="360" y="109">결합C</text><text x="398" y="109">애자</text>
      </g>
      <text x="321" y="30" text-anchor="middle" font-size="7" font-weight="800" fill="#dc2626">LA 제한전압 ≤ BIL×0.8 / 기타 ≥ BIL×1.1</text>
    </svg>`,

  // 47. 통신선 유도장해 (정전·전자유도) 및 차폐선 효과 (SUBJ02 T8)
  svg_induction_shield_model: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="4" width="136" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="74" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e293b">① 정전유도</text>
      <g fill="#fff" stroke="#1e293b" stroke-width="1.4"><circle cx="30" cy="34" r="6"/><circle cx="56" cy="34" r="6"/><circle cx="82" cy="34" r="6"/></g>
      <text x="30" y="37" text-anchor="middle" font-size="6.6" font-weight="800">a</text><text x="56" y="37" text-anchor="middle" font-size="6.6" font-weight="800">b</text><text x="82" y="37" text-anchor="middle" font-size="6.6" font-weight="800">c</text>
      <g stroke="#2563eb" stroke-width="1.1" stroke-dasharray="2,2"><line x1="30" y1="40" x2="110" y2="66"/><line x1="56" y1="40" x2="110" y2="66"/><line x1="82" y1="40" x2="110" y2="66"/></g>
      <circle cx="114" cy="68" r="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
      <line x1="114" y1="73" x2="114" y2="88" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="2,2"/>
      <line x1="106" y1="88" x2="122" y2="88" stroke="#1e293b" stroke-width="1.4"/>
      <text x="56" y="62" font-size="6.8" font-weight="800" fill="#1d4ed8">Ca Cb Cc</text><text x="120" y="84" font-size="6.8" font-weight="800">Cs</text>
      <text x="74" y="100" text-anchor="middle" font-size="6.8" font-weight="800" fill="#dc2626">C 불평형 · 상시 · f,l 무관</text>
      <text x="74" y="111" text-anchor="middle" font-size="6.8" font-weight="700">대책: 연가·차폐(편단)·이격</text>

      <rect x="146" y="4" width="136" height="112" rx="4" fill="#fffbeb" stroke="#fcd34d"/>
      <text x="214" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#92400e">② 전자유도</text>
      <line x1="156" y1="34" x2="274" y2="34" stroke="#1e293b" stroke-width="2"/>
      <text x="214" y="29" text-anchor="middle" font-size="6.8" font-weight="800" fill="#dc2626">지락 시 3I₀ (대지귀로)</text>
      <ellipse cx="214" cy="50" rx="44" ry="10" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,2"/>
      <text x="268" y="54" font-size="7" font-weight="800" fill="#b45309">M</text>
      <line x1="156" y1="66" x2="274" y2="66" stroke="#2563eb" stroke-width="1.6"/>
      <text x="214" y="78" text-anchor="middle" font-size="7" font-weight="800" fill="#1d4ed8">통신선 Em = -jωMl(3I₀)</text>
      <text x="214" y="96" text-anchor="middle" font-size="6.8" font-weight="800" fill="#dc2626">ω · l · M · 3I₀ 비례</text>
      <text x="214" y="108" text-anchor="middle" font-size="6.8" font-weight="700">직접접지 &gt; 저항 &gt; 비접지 &gt; 소호L</text>

      <rect x="286" y="4" width="144" height="112" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="358" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#065f46">③ 차폐선 (양단접지)</text>
      <line x1="296" y1="32" x2="420" y2="32" stroke="#1e293b" stroke-width="2"/><text x="300" y="28" font-size="6.8" font-weight="800">①전력선 3I₀</text>
      <line x1="296" y1="50" x2="420" y2="50" stroke="#059669" stroke-width="1.8"/><text x="300" y="46" font-size="6.8" font-weight="800" fill="#065f46">Ⓢ차폐선 Is</text>
      <line x1="296" y1="50" x2="296" y2="58" stroke="#059669" stroke-width="1.3"/><line x1="420" y1="50" x2="420" y2="58" stroke="#059669" stroke-width="1.3"/>
      <line x1="296" y1="68" x2="420" y2="68" stroke="#2563eb" stroke-width="1.8"/><text x="300" y="64" font-size="6.8" font-weight="800" fill="#1d4ed8">②통신선 V₂</text>
      <text x="358" y="84" text-anchor="middle" font-size="7" font-weight="800" fill="#0f172a">λ = |1 - Z1S·Z2S / (ZS·Z12)|</text>
      <text x="358" y="98" text-anchor="middle" font-size="6.8" font-weight="700">전력선 근접 · 저저항 선 유리</text>
      <text x="358" y="110" text-anchor="middle" font-size="6.8" font-weight="800" fill="#059669">유도전압 최대 40% 경감</text>
    </svg>`,

  // 48. EMC 체계 및 Normal / Common Mode 노이즈 (SUBJ02 T8)
  svg_emc_noise_modes: `
    <svg viewBox="4 2 428 118" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arrEmc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/></marker></defs>
      <rect x="6" y="4" width="132" height="112" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="72" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e3a8a">EMC = EMI + EMS</text>
      <rect x="44" y="24" width="56" height="18" rx="3" fill="#1d4ed8"/><text x="72" y="36" text-anchor="middle" font-size="7.6" font-weight="800" fill="#fff">EMC 적합성</text>
      <line x1="72" y1="42" x2="38" y2="56" stroke="#1e293b"/><line x1="72" y1="42" x2="106" y2="56" stroke="#1e293b"/>
      <rect x="12" y="56" width="54" height="18" rx="3" fill="#fee2e2" stroke="#dc2626"/><text x="39" y="68" text-anchor="middle" font-size="7.2" font-weight="800" fill="#991b1b">EMI 방출</text>
      <rect x="78" y="56" width="54" height="18" rx="3" fill="#dcfce7" stroke="#059669"/><text x="105" y="68" text-anchor="middle" font-size="7.2" font-weight="800" fill="#065f46">EMS 내성</text>
      <text x="39" y="86" text-anchor="middle" font-size="6.6" font-weight="700">방사·전도</text><text x="39" y="96" text-anchor="middle" font-size="6.6" font-weight="700">유도·용량성</text>
      <text x="105" y="86" text-anchor="middle" font-size="6.6" font-weight="700">접지·차폐</text><text x="105" y="96" text-anchor="middle" font-size="6.6" font-weight="700">필터·NCT</text>
      <text x="72" y="111" text-anchor="middle" font-size="6.6" font-weight="800" fill="#dc2626">침입: 입력37·전원32·출력25%</text>

      <rect x="142" y="4" width="140" height="112" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="212" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#1e293b">Normal Mode (선간)</text>
      <rect x="152" y="40" width="26" height="40" rx="2" fill="#fef3c7" stroke="#d97706"/><text x="165" y="63" text-anchor="middle" font-size="6.6" font-weight="800">노이즈</text>
      <rect x="246" y="40" width="26" height="40" rx="2" fill="#dbeafe" stroke="#1d4ed8"/><text x="259" y="63" text-anchor="middle" font-size="6.6" font-weight="800">기기</text>
      <line x1="178" y1="46" x2="246" y2="46" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrEmc)"/>
      <line x1="246" y1="74" x2="178" y2="74" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrEmc)"/>
      <text x="212" y="92" text-anchor="middle" font-size="6.8" font-weight="800" fill="#991b1b">2선 역위상 · 10~30kHz</text>
      <text x="212" y="106" text-anchor="middle" font-size="6.8" font-weight="700">대책: Twist Pair · 차동 C</text>

      <rect x="286" y="4" width="144" height="112" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="358" y="16" text-anchor="middle" font-size="8.2" font-weight="800" fill="#991b1b">Common Mode (대지)</text>
      <rect x="296" y="30" width="26" height="36" rx="2" fill="#fef3c7" stroke="#d97706"/>
      <rect x="392" y="30" width="26" height="36" rx="2" fill="#dbeafe" stroke="#1d4ed8"/>
      <line x1="322" y1="38" x2="392" y2="38" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrEmc)"/>
      <line x1="322" y1="58" x2="392" y2="58" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrEmc)"/>
      <line x1="296" y1="80" x2="418" y2="80" stroke="#475569" stroke-width="2"/><text x="358" y="78" text-anchor="middle" font-size="6.6" font-weight="700">GND</text>
      <path d="M405,66 L405,80 M309,80 L309,66" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="2,2"/>
      <text x="358" y="92" text-anchor="middle" font-size="6.8" font-weight="800" fill="#991b1b">동위상 · 기생C 대지귀환</text>
      <text x="358" y="104" text-anchor="middle" font-size="6.8" font-weight="700">30kHz~10MHz</text>
      <text x="358" y="113" text-anchor="middle" font-size="6.6" font-weight="700">대책: CM초크 · NCT · 1점접지</text>
    </svg>`
};
