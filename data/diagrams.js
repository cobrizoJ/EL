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
    </svg>`
};
