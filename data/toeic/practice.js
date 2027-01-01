/* =====================================================================
   FPT ÔN TẬP — TOEIC 4-SKILL PRACTICE BANK (ETS-CALIBRATED)
   90 Listening Qs (Part 1-4 w/ inline vector SVG & Graphics)
   80 Reading Qs (Part 5-7 Single/Double/Triple Passages)
   11 Speaking Tasks + 8 Writing Tasks
   ===================================================================== */
(function (global) {
  'use strict';
  const T = global.TOEIC_DATA = global.TOEIC_DATA || {};

  /* ---------- VECTOR PHOTOGRAPH SCENES (100% OFFLINE + HD SHARP) ---------- */
  T.SVG_SCENES = {
    conf_presenter: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Woman pointing at chart during office presentation">
      <rect width="360" height="220" fill="#F1F5F9"/><rect x="0" y="165" width="360" height="55" fill="#CBD5E1"/>
      <rect x="145" y="24" width="165" height="104" rx="6" fill="#1E293B" stroke="#475569" stroke-width="5"/>
      <rect x="155" y="34" width="145" height="84" fill="#FFFFFF"/>
      <rect x="172" y="72" width="18" height="36" fill="#0EA5E9"/><rect x="198" y="54" width="18" height="54" fill="#2563EB"/><rect x="224" y="42" width="18" height="66" fill="#D97706"/><polyline points="170,66 205,49 235,38 282,48" fill="none" stroke="#DC2626" stroke-width="3"/>
      <!-- Presenter standing pointing -->
      <circle cx="105" cy="64" r="15" fill="#FDBA74"/><path d="M90 60 C92 42 120 44 120 62" fill="#1E293B"/>
      <path d="M84 82 L126 82 L134 152 L78 152 Z" fill="#1E3A8A"/>
      <line x1="122" y1="90" x2="168" y2="70" stroke="#FDBA74" stroke-width="8" stroke-linecap="round"/>
      <!-- Table & Listeners seated -->
      <ellipse cx="220" cy="175" rx="115" ry="24" fill="#78350F"/><ellipse cx="220" cy="170" rx="115" ry="20" fill="#B45309"/>
      <rect x="180" y="152" width="24" height="14" rx="2" fill="#E2E8F0"/><circle cx="242" cy="160" r="5" fill="#F8FAFC"/>
      <circle cx="288" cy="118" r="12" fill="#FDBA74"/><path d="M276 116 C276 102 300 102 300 116" fill="#475569"/>
      <path d="M270 132 L306 132 L310 165 L266 165 Z" fill="#0F766E"/>
      <circle cx="204" cy="122" r="11" fill="#FED7AA"/><path d="M192 135 L220 135 L222 158 L190 158 Z" fill="#334155"/>
    </svg>`,

    warehouse_stacks: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unoccupied warehouse shelves stacked with cardboard boxes and idle cart">
      <rect width="360" height="220" fill="#E2E8F0"/><rect x="0" y="160" width="360" height="60" fill="#94A3B8"/>
      <!-- Rack uprights & Shelves (No people!) -->
      <g stroke="#1E3A8A" stroke-width="5"><line x1="25" y1="20" x2="25" y2="180"/><line x1="165" y1="20" x2="165" y2="180"/><line x1="305" y1="20" x2="305" y2="180"/></g>
      <rect x="22" y="75" width="286" height="6" fill="#EA580C"/><rect x="22" y="135" width="286" height="6" fill="#EA580C"/>
      <!-- Stacked boxes -->
      <g fill="#D97706" stroke="#78350F" stroke-width="2">
        <rect x="40" y="34" width="46" height="41"/><rect x="92" y="40" width="52" height="35"/><rect x="180" y="30" width="50" height="45"/><rect x="238" y="38" width="48" height="37"/>
        <rect x="38" y="92" width="56" height="43"/><rect x="102" y="88" width="45" height="47"/><rect x="185" y="96" width="55" height="39"/>
        <rect x="42" y="146" width="60" height="34"/><rect x="106" y="148" width="48" height="32"/>
      </g>
      <!-- Empty wooden pallet & parked hand truck -->
      <rect x="195" y="172" width="90" height="10" fill="#B45309"/><line x1="205" y1="182" x2="205" y2="188" stroke="#78350F" stroke-width="5"/><line x1="275" y1="182" x2="275" y2="188" stroke="#78350F" stroke-width="5"/>
      <path d="M320 98 L334 172 L302 172" fill="none" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/><circle cx="332" cy="176" r="8" fill="#1E293B"/>
    </svg>`,

    patio_dining: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Outdoor cafe patio tables under striped umbrellas beside storefront window">
      <rect width="360" height="145" fill="#BAE6FD"/><rect x="0" y="145" width="360" height="75" fill="#D6D3D1"/>
      <rect x="18" y="20" width="135" height="125" fill="#FEF3C7" stroke="#92400E" stroke-width="3"/><rect x="32" y="38" width="106" height="76" fill="#E0F2FE" stroke="#78350F" stroke-width="3"/>
      <!-- Umbrella + Empty Patio Table & 2 Chairs -->
      <path d="M180 78 Q250 18 320 78 Z" fill="#B91C1C"/><path d="M210 78 Q250 22 290 78 Z" fill="#FDE68A"/>
      <line x1="250" y1="78" x2="250" y2="178" stroke="#475569" stroke-width="4"/>
      <rect x="208" y="138" width="84" height="7" rx="3" fill="#78350F"/>
      <!-- Potted greenery -->
      <ellipse cx="165" cy="130" rx="18" ry="15" fill="#15803D"/><rect x="154" y="140" width="22" height="22" fill="#9A3412"/>
      <!-- Empty Chairs facing table -->
      <path d="M192 128 L192 182 M192 156 L216 156 L216 182" stroke="#1E293B" stroke-width="4" fill="none"/>
      <path d="M308 128 L308 182 M308 156 L284 156 L284 182" stroke="#1E293B" stroke-width="4" fill="none"/>
    </svg>`,

    tech_inspect: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Technician wearing hardhat inspecting open control panel">
      <rect width="360" height="220" fill="#E2E8F0"/><rect x="0" y="170" width="360" height="50" fill="#64748B"/>
      <!-- Control Cabinet -->
      <rect x="195" y="34" width="120" height="145" rx="4" fill="#94A3B8" stroke="#334155" stroke-width="3"/>
      <rect x="210" y="48" width="90" height="85" fill="#0F172A"/>
      <circle cx="228" cy="68" r="6" fill="#22C55E"/><circle cx="250" cy="68" r="6" fill="#EF4444"/><rect x="220" y="88" width="68" height="10" fill="#38BDF8"/>
      <!-- Technician kneeling/standing looking into cabinet with tablet -->
      <path d="M98 48 C100 28 136 28 138 48 Z" fill="#FACC15"/><rect x="94" y="46" width="48" height="5" rx="2" fill="#EAB308"/>
      <circle cx="118" cy="60" r="13" fill="#FED7AA"/>
      <path d="M94 76 L142 76 L146 156 L92 156 Z" fill="#EA580C"/>
      <rect x="104" y="96" width="28" height="8" fill="#FEF08A"/>
      <line x1="138" y1="88" x2="188" y2="96" stroke="#FED7AA" stroke-width="8" stroke-linecap="round"/>
      <rect x="172" y="84" width="28" height="20" rx="2" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
    </svg>`,

    library_reading: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Woman seated at desk typing on laptop near tall bookshelves">
      <rect width="360" height="220" fill="#FEFCE8"/><rect x="20" y="18" width="120" height="175" fill="#78350F"/>
      <rect x="28" y="28" width="104" height="34" fill="#FEF3C7"/><rect x="28" y="72" width="104" height="34" fill="#FEF3C7"/><rect x="28" y="116" width="104" height="34" fill="#FEF3C7"/>
      <g fill="#B91C1C"><rect x="34" y="34" width="9" height="26"/><rect x="46" y="38" width="10" height="22"/><rect x="88" y="76" width="11" height="28"/></g>
      <g fill="#0284C7"><rect x="60" y="33" width="11" height="27"/><rect x="38" y="79" width="12" height="25"/><rect x="55" y="120" width="10" height="28"/></g>
      <!-- Desk + Woman typing on laptop -->
      <rect x="155" y="142" width="180" height="10" fill="#92400E"/><rect x="170" y="152" width="10" height="60" fill="#78350F"/><rect x="310" y="152" width="10" height="60" fill="#78350F"/>
      <circle cx="268" cy="78" r="14" fill="#FDBA74"/><path d="M254 74 C256 54 286 58 286 84" fill="#451A03"/>
      <path d="M248 96 L288 96 L294 142 L244 142 Z" fill="#059669"/>
      <polygon points="186,142 228,142 222,110 178,110" fill="#334155"/><rect x="188" y="138" width="46" height="4" fill="#64748B"/>
    </svg>`,

    station_boarding: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Travelers pulling wheeled suitcases near train platform departure board">
      <rect width="360" height="150" fill="#E0F2FE"/><rect x="0" y="150" width="360" height="70" fill="#94A3B8"/>
      <rect x="18" y="16" width="170" height="42" rx="4" fill="#0F172A"/><text x="30" y="36" fill="#FACC15" font-family="monospace" font-size="11">TRACK 4  08:45 EXPRESS</text><text x="30" y="50" fill="#38BDF8" font-family="monospace" font-size="9">ON TIME · BOARDING</text>
      <!-- Commuter train -->
      <rect x="200" y="58" width="155" height="90" rx="10" fill="#F8FAFC" stroke="#1E3A8A" stroke-width="3"/><rect x="200" y="96" width="155" height="14" fill="#0651A0"/><rect x="218" y="68" width="34" height="22" rx="2" fill="#93C5FD"/><rect x="266" y="68" width="34" height="22" rx="2" fill="#93C5FD"/>
      <!-- Traveler pulling rolling suitcase -->
      <circle cx="96" cy="90" r="13" fill="#FED7AA"/><path d="M84 86 C86 72 108 72 108 86" fill="#1E293B"/>
      <path d="M80 105 L112 105 L114 156 L78 156 Z" fill="#475569"/>
      <line x1="88" y1="156" x2="86" y2="188" stroke="#1E293B" stroke-width="7"/><line x1="104" y1="156" x2="108" y2="188" stroke="#1E293B" stroke-width="7"/>
      <rect x="46" y="138" width="24" height="36" rx="4" fill="#B91C1C"/><line x1="58" y1="138" x2="78" y2="128" stroke="#1E293B" stroke-width="3"/><circle cx="52" cy="176" r="4" fill="#0F172A"/><circle cx="64" cy="176" r="4" fill="#0F172A"/>
    </svg>`,

    desk_monitors: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Empty modern corner desk with dual monitors and potted plant near window">
      <rect width="360" height="220" fill="#F8FAFC"/><rect x="20" y="16" width="130" height="110" fill="#BAE6FD" stroke="#64748B" stroke-width="4"/><line x1="85" y1="16" x2="85" y2="126" stroke="#64748B" stroke-width="3"/>
      <rect x="30" y="136" width="300" height="14" rx="3" fill="#B45309"/><rect x="55" y="150" width="12" height="58" fill="#78350F"/><rect x="290" y="150" width="12" height="58" fill="#78350F"/>
      <!-- Dual monitors -->
      <rect x="148" y="64" width="76" height="52" rx="3" fill="#0F172A"/><rect x="154" y="70" width="64" height="40" fill="#E0F2FE"/><rect x="180" y="116" width="12" height="20" fill="#475569"/>
      <rect x="232" y="64" width="76" height="52" rx="3" fill="#0F172A"/><rect x="238" y="70" width="64" height="40" fill="#FEF3C7"/><rect x="264" y="116" width="12" height="20" fill="#475569"/>
      <!-- Desk lamp & coffee mug & potted plant -->
      <path d="M96 136 L106 86 L124 88" fill="none" stroke="#1E293B" stroke-width="4"/><polygon points="116,82 134,90 120,96" fill="#D97706"/>
      <rect x="320" y="116" width="18" height="20" fill="#15803D"/><circle cx="329" cy="106" r="14" fill="#22C55E"/>
    </svg>`,

    architect_blueprints: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two engineers leaning over rolled architectural blueprints spread on worktable">
      <rect width="360" height="220" fill="#F1F5F9"/><rect x="40" y="128" width="280" height="16" fill="#78350F"/>
      <rect x="85" y="120" width="190" height="10" fill="#1D4ED8"/><line x1="100" y1="125" x2="260" y2="125" stroke="#93C5FD" stroke-width="2" stroke-dasharray="6,4"/>
      <circle cx="282" cy="122" r="7" fill="#1D4ED8" stroke="#93C5FD" stroke-width="2"/>
      <!-- Two engineers pointing at blueprint -->
      <circle cx="110" cy="60" r="14" fill="#FED7AA"/><path d="M94 56 L126 56 C126 38 94 38 94 56 Z" fill="#F8FAFC"/>
      <path d="M90 76 L130 76 L136 128 L86 128 Z" fill="#1E293B"/>
      <line x1="124" y1="90" x2="155" y2="118" stroke="#FED7AA" stroke-width="8" stroke-linecap="round"/>
      <circle cx="242" cy="64" r="14" fill="#FDBA74"/><path d="M228 60 C228 42 256 42 256 60" fill="#78350F"/>
      <path d="M220 80 L264 80 L268 128 L216 128 Z" fill="#0F766E"/>
      <line x1="226" y1="92" x2="195" y2="118" stroke="#FDBA74" stroke-width="8" stroke-linecap="round"/>
    </svg>`,

    retail_display: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clothing store display rack being organized by sales associate">
      <rect width="360" height="220" fill="#FFF7ED"/><rect x="0" y="168" width="360" height="52" fill="#E7E5E4"/>
      <!-- Garment rack -->
      <line x1="40" y1="54" x2="210" y2="54" stroke="#1E293B" stroke-width="5"/><line x1="48" y1="54" x2="48" y2="176" stroke="#1E293B" stroke-width="5"/><line x1="202" y1="54" x2="202" y2="176" stroke="#1E293B" stroke-width="5"/>
      <rect x="64" y="64" width="24" height="58" rx="3" fill="#B91C1C"/><rect x="94" y="64" width="24" height="58" rx="3" fill="#0651A0"/><rect x="124" y="64" width="24" height="58" rx="3" fill="#059669"/><rect x="154" y="64" width="24" height="58" rx="3" fill="#D97706"/>
      <!-- Clerk adjusting a hanger -->
      <circle cx="272" cy="68" r="14" fill="#FED7AA"/><path d="M258 64 C260 48 286 48 286 64" fill="#1E293B"/>
      <path d="M252 84 L292 84 L294 156 L248 156 Z" fill="#334155"/>
      <line x1="256" y1="96" x2="184" y2="70" stroke="#FED7AA" stroke-width="8" stroke-linecap="round"/>
    </svg>`,

    cafeteria_line: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Customer carrying food tray past bakery display case in cafe">
      <rect width="360" height="220" fill="#FEF3C7"/><rect x="18" y="96" width="175" height="94" fill="#78350F"/><rect x="26" y="102" width="159" height="44" fill="#E0F2FE" stroke="#92400E" stroke-width="3"/>
      <circle cx="62" cy="128" r="10" fill="#D97706"/><circle cx="96" cy="128" r="10" fill="#F59E0B"/><circle cx="134" cy="128" r="10" fill="#92400E"/>
      <!-- Customer holding lunch tray -->
      <circle cx="268" cy="70" r="14" fill="#FDBA74"/><path d="M254 66 C256 48 282 48 282 66" fill="#451A03"/>
      <path d="M248 86 L288 86 L292 168 L244 168 Z" fill="#0284C7"/>
      <rect x="206" y="114" width="54" height="7" rx="2" fill="#1E293B"/><rect x="216" y="100" width="14" height="14" fill="#FFFFFF"/>
    </svg>`,

    hotel_reception: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Receptionist standing behind lobby front desk greeting arriving guest">
      <rect width="360" height="220" fill="#F8FAFC"/>
      <rect x="75" y="128" width="210" height="62" fill="#78350F"/><rect x="70" y="120" width="220" height="10" fill="#D97706"/>
      <!-- Receptionist behind desk -->
      <circle cx="165" cy="74" r="14" fill="#FED7AA"/><path d="M150 70 C152 54 180 54 180 70" fill="#0F172A"/>
      <path d="M144 90 L186 90 L188 120 L142 120 Z" fill="#1E3A8A"/>
      <rect x="195" y="100" width="38" height="20" fill="#334155"/>
      <!-- Guest standing across counter -->
      <circle cx="288" cy="70" r="14" fill="#FDBA74"/><path d="M276 86 L306 86 L312 182 L270 182 Z" fill="#0F766E"/>
      <rect x="314" y="146" width="20" height="36" rx="3" fill="#B91C1C"/>
    </svg>`,

    lab_equipment: `<svg viewBox="0 0 360 220" class="p1-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scientist in white lab coat wearing goggles examining microscope beside glass flasks">
      <rect width="360" height="220" fill="#EFF6FF"/><rect x="30" y="144" width="300" height="14" fill="#475569"/>
      <!-- Microscope -->
      <path d="M115 144 L152 144 M142 144 C156 122 152 86 130 74 L118 112" stroke="#1E293B" stroke-width="7" fill="none" stroke-linecap="round"/>
      <!-- Flasks -->
      <polygon points="62,144 82,144 76,112 68,112" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
      <!-- Scientist in white coat + goggles -->
      <circle cx="230" cy="64" r="14" fill="#FED7AA"/><rect x="218" y="58" width="24" height="8" rx="3" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>
      <path d="M206 80 L256 80 L262 158 L200 158 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <line x1="210" y1="96" x2="150" y2="112" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>
    </svg>`
  };

  /* ---------- PART 1: PHOTOGRAPHS (12 ITEMS) ---------- */
  T.PART1 = [
    {
      id: 'p1_01', svg: 'conf_presenter', ans: 1,
      opts: [
        'The presenter is distributing paper handouts.',
        'A woman is pointing toward a chart during a meeting.',
        'The conference room chairs have all been stacked up.',
        'Everyone in the room is standing near the window.'
      ],
      trap: 'Bẫy Part 1: Tránh nhầm sang danh từ không thấy (handouts) hoặc trạng thái ghế đang xếp chồng (chairs stacked).',
      expVi: 'Trong ảnh, nữ thuyết trình viên đứng chỉ tay vào màn hình biểu đồ trong khi đồng nghiệp ngồi quanh bàn bầu dục -> (B) chính xác.'
    },
    {
      id: 'p1_02', svg: 'warehouse_stacks', ans: 0,
      opts: [
        'Cardboard boxes are arranged neatly on storage shelves.',
        'A forklift operator is moving a wooden pallet.',
        'Boxes are being loaded onto the red cart by workers.',
        'All warehouse shelves have been emptied for cleaning.'
      ],
      trap: 'Cảnh giác cao độ với cấu trúc bị động tiếp diễn "are being + V3" khi KHUNG HÌNH KHÔNG CÓ NGƯỜI!',
      expVi: 'Ảnh hoàn toàn vắng bóng công nhân nên loại ngay (B) và (C). Thùng hàng đang xếp gọn gàng trên kệ nhiều tầng -> (A).'
    },
    {
      id: 'p1_03', svg: 'patio_dining', ans: 2,
      opts: [
        'Waiters are setting plates on outdoor patio tables.',
        'Patrons are sitting underneath striped umbrellas.',
        'Some patio chairs have been placed outside a storefront.',
        'The large glass window is being wiped clean.'
      ],
      trap: 'Không thấy nhân viên hay khách ngồi -> loại (A), (B), (D). Tập trung miêu tả trạng thái tĩnh vật.',
      expVi: 'Bàn ghế sân hiên dưới chiếc dù sọc đặt trước cửa kính tiệm nhưng không có người -> (C) miêu tả chính xác trạng thái tĩnh.'
    },
    {
      id: 'p1_04', svg: 'tech_inspect', ans: 3,
      opts: [
        'He is removing a helmet beside the doorway.',
        'Tools are scattered across the warehouse floor.',
        'Two mechanics are repairing an elevator motor.',
        'A technician wearing a hard hat is examining a panel.'
      ],
      trap: 'Chú ý số lượng người (1 người chứ không phải "Two mechanics") và vật đang cầm (tablet đối chiếu tủ điện).',
      expVi: 'Kỹ thuật viên đội mũ bảo hộ vàng đứng một mình kiểm tra bảng điều khiển -> (D).'
    },
    {
      id: 'p1_05', svg: 'library_reading', ans: 0,
      opts: [
        'A woman is working on a laptop beside tall bookshelves.',
        'She is taking several books down from an upper shelf.',
        'All library bookshelves are completely empty.',
        'A lamp has been knocked onto the wooden desk.'
      ],
      trap: 'Nghe kỹ động từ: cô ấy đang ngồi gõ laptop tại bàn, KHÔNG đứng với lấy sách trên kệ.',
      expVi: 'Phía sau là giá sách đầy sách, người phụ nữ ngồi tại bàn làm việc với laptop -> (A).'
    },
    {
      id: 'p1_06', svg: 'station_boarding', ans: 1,
      opts: [
        'Passengers are already seated inside every train carriage.',
        'A traveler is pulling a wheeled suitcase along the platform.',
        'A conductor is collecting paper tickets by the gate.',
        'Baggage carts have been abandoned on the tracks.'
      ],
      trap: 'Bẫy danh từ gần âm: track / platform / baggage. Người khách đang tự kéo vali bánh xe trên sân ga.',
      expVi: 'Một hành khách đang kéo vali có bánh xe gần bảng giờ tàu và đoàn tàu -> (B).'
    },
    {
      id: 'p1_07', svg: 'desk_monitors', ans: 2,
      opts: [
        'Two programmers are facing dual office monitors.',
        'The corner window blinds have been pulled completely shut.',
        'A desk with dual displays sits in front of a window.',
        'Paperwork is piling up across every chair.'
      ],
      trap: 'Không thấy người ngồi làm việc -> gạch ngay (A) có chủ ngữ "Two programmers".',
      expVi: 'Góc bàn làm việc trống người có hai màn hình, đèn bàn và chậu cây đặt trước cửa sổ sáng -> (C).'
    },
    {
      id: 'p1_08', svg: 'architect_blueprints', ans: 3,
      opts: [
        'Workers are painting the concrete walls.',
        'Rolled posters have been locked in a storage cabinet.',
        'A single architect is packing blueprints into a bag.',
        'Two people are pointing toward architectural plans on a table.'
      ],
      trap: 'Phân biệt rõ số người (Two people) và hành động cả hai đều hướng tay chỉ vào bản vẽ trải rộng.',
      expVi: 'Hai kỹ sư đứng hai bên bàn cùng chỉ xuống bản thiết kế màu xanh trải ra -> (D).'
    },
    {
      id: 'p1_09', svg: 'retail_display', ans: 0,
      opts: [
        'An employee is adjusting clothing on a display rack.',
        'Shoppers are lining up at the jewelry register.',
        'Garments are folded inside clear plastic boxes.',
        'The retail associate is sweeping the tile floor.'
      ],
      trap: 'Chú ý động từ chỉ hành động bằng tay với móc áo trên giá treo (adjusting clothing on a rack).',
      expVi: 'Nhân viên bán hàng đang đưa tay sắp chỉnh quần áo trên thanh treo -> (A).'
    },
    {
      id: 'p1_10', svg: 'cafeteria_line', ans: 1,
      opts: [
        'Bakers are frosting cakes near the glass oven.',
        'A customer is carrying a tray past a pastry display.',
        'Diners have finished eating and stacked empty dishes.',
        'A clerk is wiping down counter tiles.'
      ],
      trap: 'Không có thợ làm bánh hay thu ngân đứng sau tủ bánh trong ảnh -> loại (A), (D).',
      expVi: 'Vị khách mang khay đồ ăn đi ngang qua tủ kính bày bánh ngọt -> (B).'
    },
    {
      id: 'p1_11', svg: 'hotel_reception', ans: 2,
      opts: [
        'Bellhops are loading bags into a parked taxi.',
        'The lobby front counter is completely unattended.',
        'A receptionist stands behind a desk across from a guest.',
        'Guests are signing credit card slips at small round tables.'
      ],
      trap: '"unattended" (không có người trực) trái ngược trực tiếp với sự có mặt của lễ tân.',
      expVi: 'Nhân viên lễ tân đứng sau quầy đón vị khách mang hành lý ở phía đối diện -> (C).'
    },
    {
      id: 'p1_12', svg: 'lab_equipment', ans: 3,
      opts: [
        'Chemists are pouring liquid into wooden buckets.',
        'Safety goggles have been left neatly inside a drawer.',
        'Cleaners are mopping around the laboratory benches.',
        'A researcher wearing protective eyewear is adjusting a microscope.'
      ],
      trap: '"left inside a drawer" sai vì kính bảo hộ đang được đeo trực tiếp trên mắt nhà nghiên cứu!',
      expVi: 'Kỹ thuật viên mặc áo blouse trắng đeo kính bảo hộ đang thao tác với kính hiển vi -> (D).'
    }
  ];

  /* ---------- PART 2: QUESTION–RESPONSE (24 ITEMS) ---------- */
  T.PART2 = [
    { id:'p2_01', cat:'Who', q:'Who is leading tomorrow’s vendor contract workshop?', opts:['It started last Thursday morning.','Ms. Tanaka from Legal Compliance.','In Conference Room 302.'], ans:1, trap:'Bẫy When/Where trả lời cho câu hỏi Who.', expVi:'Câu hỏi "Ai phụ trách?" cần tên người/chức danh -> (B) Bà Tanaka bên Pháp chế.' },
    { id:'p2_02', cat:'When', q:'When do we expect the quarterly tax audit results?', opts:['Not until early next Wednesday.','Yes, all taxes were calculated.','In the finance folder.'], ans:0, trap:'Bẫy Yes/No không bao giờ đứng độc lập trả lời câu hỏi WH-.', expVi:'Hỏi mốc thời gian "When" -> (A) Phải đến đầu thứ Tư tới mới có.' },
    { id:'p2_03', cat:'Where', q:'Where should couriers drop off urgent signed invoices?', opts:['Please use the fourth-floor tray.','At two o’clock this afternoon.','It cost forty dollars to ship.'], ans:0, trap:'Bẫy giờ giấc / giá tiền để đánh lạc hướng câu hỏi nơi chốn Where.', expVi:'Hỏi vị trí "Where" -> (A) Hãy để ở khay tầng bốn.' },
    { id:'p2_04', cat:'Indirect', q:'Has the marketing budget already been signed off?', opts:['Marketing handles digital ads.','Ask David—he just got back from accounting.','Sign on the dotted line below.'], ans:1, trap:'Bẫy lặp từ "marketing / sign". Đáp án gián tiếp chuyển sang hỏi đồng nghiệp.', expVi:'Đáp án gián tiếp chuẩn ETS: chưa rõ thông tin nên khuyên hỏi David người vừa từ kế toán về -> (B).' },
    { id:'p2_05', cat:'Choice', q:'Would you prefer the aisle seat or the window seat for your flight?', opts:['Yes, I travel frequently for work.','Either one is fine with me.','The flight landed twenty minutes ago.'], ans:1, trap:'Tuyệt đối KHÔNG dùng Yes/No cho câu hỏi lựa chọn "A or B".', expVi:'(B) "Ghế nào cũng được" là mẫu trả lời siêu phổ biến cho câu hỏi lựa chọn A or B.' },
    { id:'p2_06', cat:'Why', q:'Why is the east parking garage closed this afternoon?', opts:['Let’s park across the street instead.','Because crews are repainting lane stripes.','Only twenty spaces on Level 1.'], ans:1, trap:'Hỏi lý do "Why" -> tìm cấu trúc nguyên nhân (Because / To V / Due to).', expVi:'(B) Giải thích nguyên nhân trực tiếp: vì đội thi công đang sơn lại vạch kẻ đường.' },
    { id:'p2_07', cat:'How long', q:'How long will installing the upgraded fiber routers take?', opts:['About five meters of cable.','They take credit cards too.','Probably until four-thirty at least.'], ans:2, trap:'Bẫy đa nghĩa của "long" (chiều dài 5m vs thời lượng) và "take".', expVi:'Hỏi thời gian kéo dài -> (C) Ít nhất khoảng đến 4 rưỡi chiều.' },
    { id:'p2_08', cat:'Negative Q', q:'Didn’t you receive the invitation to Saturday’s awards banquet?', opts:['Yes, I’ve already RSVP’d online.','No, Saturday is fine for me.','In the grand ballroom upstairs.'], ans:0, trap:'Mẹo: Câu hỏi phủ định Yes/No tiếng Anh trả lời y như khẳng định — Yes = CÓ nhận rồi.', expVi:'(A) Rồi, tôi đã xác nhận tham dự trực tuyến rồi.' },
    { id:'p2_09', cat:'Suggestion', q:'Why don’t we reschedule the client demo until Tuesday morning?', opts:['She demonstrated the software well.','That works much better for my calendar.','On Tuesday I usually take the subway.'], ans:1, trap:'"Why don’t we...?" là lời ĐỀ NGHỊ (không phải hỏi lý do Because!).', expVi:'Hồi đáp chấp nhận đề nghị dời lịch họp -> (B) Lịch đó hợp với tôi hơn nhiều.' },
    { id:'p2_10', cat:'Tag Q', q:'Ms. Alvarez already updated the client directory, hasn’t she?', opts:['No, the client sits over there.','She said she’ll finish it before lunch.','The directory costs thirty dollars.'], ans:1, trap:'Đáp án thực tế không cần bắt đầu cứng nhắc bằng Yes/No nếu có mốc thông tin rõ.', expVi:'(B) Cô ấy bảo sẽ làm xong trước bữa trưa -> đồng nghĩa chưa xong hẳn.' },
    { id:'p2_11', cat:'Homophone', q:'Did you manage to write the training summary today?', opts:['Actually, I took a train this morning.','Everything went smoothly during testing.','No, I’ll finish drafting it tonight.'], ans:2, trap:'Bẫy gần âm cực điển hình: training <-> train!', expVi:'Loại ngay (A) vì bẫy train/training. (C) Trả lời trực diện việc viết báo cáo tóm tắt.' },
    { id:'p2_12', cat:'How much', q:'How much are we charging for two-day convention tickets?', opts:['Two hundred dollars including meals.','On May 14 and 15 downtown.','Cashiers charge extra fees at midnight.'], ans:0, trap:'Bẫy lặp từ "two" và "charge".', expVi:'Hỏi mức giá vé "How much" -> (A) 200 USD đã bao gồm bữa ăn.' },
    { id:'p2_13', cat:'Statement', q:'The main photocopier on Floor 3 jammed again!', opts:['Traffic jams always slow morning buses.','Try turning it off and clearing Tray 2.','Three copies in color, please.'], ans:1, trap:'Câu phát biểu nêu vấn đề -> đáp án là GIẢI PHÁP hoặc đề xuất hỗ trợ. Cẩn thận jam (kẹt giấy) vs traffic jam!', expVi:'(B) Đề xuất cách xử lý kẹt giấy ngay lập tức.' },
    { id:'p2_14', cat:'Request', q:'Could you check whether the airport shuttle runs past midnight?', opts:['Run that copy over to Accounting.','Sure, I have their brochure right here.','No, he missed his connecting shuttle.'], ans:1, trap:'Bẫy đa nghĩa từ "run" và lặp "shuttle".', expVi:'Lời nhờ kiểm tra thông tin -> (B) Đồng ý + hành động ngay ("Tôi có tờ hướng dẫn ngay đây").' },
    { id:'p2_15', cat:'How often', q:'How often does Logistics replenish breakroom coffee beans?', opts:['Usually every Monday morning.','Two dark-roast bags on the shelf.','No, I had espresso earlier.'], ans:0, trap:'Hỏi tần suất "How often" -> tìm trạng từ tần suất (Every Monday / Twice a week).', expVi:'(A) Thường vào mỗi sáng thứ Hai.' },
    { id:'p2_16', cat:'Whose', q:'Whose tablet is sitting near the whiteboard projector?', opts:['It projects well onto the screen.','Oh, that belongs to Marcus from Design.','Yes, let’s start writing ideas down.'], ans:1, trap:'Câu hỏi sở hữu "Whose" phải chỉ ra chủ sở hữu.', expVi:'(B) Chỉ rõ chủ nhân là Marcus phòng Thiết kế.' },
    { id:'p2_17', cat:'Indirect', q:'Is there any extra toner cartridges left in Supply Closet B?', opts:['The closet locks automatically at six.','I’m heading down there right now to check.','Yes, he left his badge inside.'], ans:1, trap:'Bẫy lặp chữ "left" (còn lại vs rời đi). Đáp án gián tiếp rất tự nhiên.', expVi:'(B) Hiện chưa biết chắc nên bảo tôi đang xuống kiểm tra ngay bây giờ.' },
    { id:'p2_18', cat:'Which', q:'Which catering company did the committee choose for Friday?', opts:['We decided on GreenLeaf Bistro.','Actually, committee dues rose ten percent.','No, Fridays are always busy.'], ans:0, trap:'"Which + Noun" hỏi chọn tên đối tượng cụ thể.', expVi:'(A) Chỉ đích danh công ty tiệc trà GreenLeaf Bistro.' },
    { id:'p2_19', cat:'How', q:'How do new employees activate their door access keycards?', opts:['By tapping them at Security Desk 1.','Door locks were replaced last winter.','Yes, they seem very active today.'], ans:0, trap:'Hỏi phương thức "How" -> cấu trúc "By + V-ing". Loại bẫy âm active/activate.', expVi:'(A) Hướng dẫn cách kích hoạt: chạm thẻ tại Bàn An ninh số 1.' },
    { id:'p2_20', cat:'Offer', q:'Would you like me to print an extra copy of the quarterly slides?', opts:['Slide the package gently under the door.','That would save me lots of time, thanks!','Fifty pages printed in black ink.'], ans:1, trap:'Bẫy đa nghĩa từ "slide" (trang trình chiếu vs trượt gói hàng).', expVi:'Hồi đáp cảm ơn lời đề nghị giúp đỡ -> (B).' },
    { id:'p2_21', cat:'Permission', q:'Do you mind if I open the terrace window for some fresh air?', opts:['No, please go right ahead.','Actually, it airs on Channel 9.','Open from eight until six daily.'], ans:0, trap:'"Do you mind if...?" — trả lời "No / Not at all" mới là ĐỒNG Ý cho làm!', expVi:'(A) Không phiền đâu, bạn cứ mở tự nhiên.' },
    { id:'p2_22', cat:'Location', q:'Wasn’t the payroll orientation supposed to be in Room 104?', opts:['Yes, I turned on all orientations.','It moved upstairs to Room 408 ten minutes ago.','Only payroll interns attended last spring.'], ans:1, trap:'Câu đính chính thay đổi phòng học siêu quen thuộc trong Part 2.', expVi:'(B) Cập nhật phòng đã chuyển lên tầng trên Phòng 408 cách đây 10 phút.' },
    { id:'p2_23', cat:'Quantity', q:'How many participants signed up for tomorrow’s AI clinic?', opts:['Just click Sign Up below the menu.','Only the clinic manager has keys.','We’ve got forty-five registered so far.'], ans:2, trap:'Hỏi số lượng đếm được "How many" -> tìm con số người.', expVi:'(C) Tính đến nay có 45 người đăng ký.' },
    { id:'p2_24', cat:'Statement', q:'I don’t think this courier label matches the warehouse ZIP code.', opts:['Let’s double-check the packing slip right away.','The courier arrived wearing a blue uniform.','Yes, tennis matches begin tomorrow noon.'], ans:0, trap:'Bẫy đồng âm từ "matches" (trùng khớp vs trận đấu).', expVi:'(A) Đề xuất kiểm tra lại phiếu đóng gói ngay khi phát hiện mã bưu chính lệch.' }
  ];

  /* ---------- PART 3: CONVERSATIONS (10 SETS × 3Q = 30Q) ---------- */
  T.PART3 = [
    {
      id: 'p3_01', topic: 'Hotel / Conference Room Change',
      lines: [
        { spk: 'W1', name: 'Hannah (Event Lead)', accent: 'US', text: 'Hi Carlos, have all the speaker badges been printed for Friday’s innovation summit?' },
        { spk: 'M1', name: 'Carlos (Logistics)', accent: 'UK', text: 'Almost finished. However, the hotel just called—they need to repair overhead lighting inside Lotus Hall, so our keynote speech won’t fit there tomorrow morning.' },
        { spk: 'W1', name: 'Hannah', accent: 'US', text: 'Wait, eighty additional guests confirmed online overnight! Could they move us into the Emerald Ballroom instead?' },
        { spk: 'M1', name: 'Carlos', accent: 'UK', text: 'Actually, they offered us the Grand Cedar Room free of upgrade charge. I’ll ask Reception to update the lobby monitor schedule right away.' }
      ],
      qs: [
        { q: 'Why must the speakers change conference halls?', opts:['Microphone batteries died','Overhead lighting needs repairs','Guest parking is over capacity','Catering arrived too early'], ans: 1, expVi: 'Carlos báo khách sạn gọi vì cần sửa đèn trần phòng Lotus Hall ("need to repair overhead lighting").' },
        { q: 'Why does Hannah request a larger space?', opts:['More attendees registered online','Extra camera crews arrived','A stage band was invited','Larger food tables are required'], ans: 0, expVi: 'Cô nói đêm qua có thêm 80 khách xác nhận trực tuyến ("eighty additional guests confirmed online overnight").' },
        { q: 'What will Carlos do next?', opts:['Print extra tote bags','Cancel hotel shuttle vans','Ask Reception to update lobby screens','Move microphones personally'], ans: 2, expVi: 'Anh bảo sẽ nhờ lễ tân cập nhật lại màn hình lịch trình ở sảnh ("update the lobby monitor schedule").' }
      ]
    },
    {
      id: 'p3_02', topic: 'Courier Delivery & Invoice Graphic',
      graphic: {
        title: 'APEX COURIER — RATE SHEET',
        cols: ['Service Tier', 'Transit Time', 'Fee'],
        rows: [
          ['Same-Day Metro', 'Within 4 hours', '$38'],
          ['Next-Day Air', 'By 10:00 A.M.', '$24'],
          ['Standard Ground', '2–3 business days', '$11'],
          ['Weekend Express', 'Saturday morning', '$45']
        ]
      },
      lines: [
        { spk: 'M1', name: 'Kenji', accent: 'US', text: 'Maya, Finance needs the original signed real-estate lease in Taipei before our audit closes at noon Wednesday.' },
        { spk: 'W1', name: 'Maya', accent: 'AU', text: 'Today is Tuesday at 1:30 P.M. Normally we use the eleven-dollar ground envelope, right?' },
        { spk: 'M1', name: 'Kenji', accent: 'US', text: 'Yes, though that takes up to three days. This envelope contains original signatures and cannot miss the morning audit window.' },
        { spk: 'W1', name: 'Maya', accent: 'AU', text: 'Got it. I’ll book the tier that arrives before ten tomorrow morning and charge it to Legal Operations.' }
      ],
      qs: [
        { q: 'What item do the speakers need to mail?', opts:['Laptop chargers','Signed property lease','Sample ceramic tiles','Employee keycards'], ans: 1, expVi: 'Kenji nhắc hợp đồng thuê bất động sản có chữ ký gốc ("original signed real-estate lease").' },
        { q: 'Look at the graphic. Which delivery tier will Maya select?', opts:['Same-Day Metro ($38)','Next-Day Air ($24)','Standard Ground ($11)','Weekend Express ($45)'], ans: 1, expVi: 'Đối chiếu bảng: gói đến trước 10:00 sáng hôm sau là Next-Day Air — phí $24.' },
        { q: 'Which department will cover the shipping fee?', opts:['Marketing','Facilities','Legal Operations','Purchasing'], ans: 2, expVi: 'Maya xác nhận ghi chi phí cho bộ phận Pháp chế ("charge it to Legal Operations").' }
      ]
    },
    {
      id: 'p3_03', topic: 'IT Software Rollout & 3 Speakers',
      lines: [
        { spk: 'W1', name: 'Priya', accent: 'UK', text: 'Sam, Omar—thanks for testing the new expense receipt scanning app during yesterday’s business trip.' },
        { spk: 'M1', name: 'Sam', accent: 'US', text: 'Scanning taxi slips worked in two seconds! Just one hiccup: the currency converter stalled whenever airport Wi-Fi dropped.' },
        { spk: 'M2', name: 'Omar', accent: 'US', text: 'True, though once it buffered locally, uploads synced neatly at the hotel. What did Finance say about duplicate PDF detection?' },
        { spk: 'W1', name: 'Priya', accent: 'UK', text: 'Accounting loved it—duplicate warnings cut manual review time in half. Engineering will add offline exchange rates Friday before full launch.' }
      ],
      qs: [
        { q: 'What are the speakers mainly reviewing?', opts:['Airport security lines','An expense receipt mobile app','Airline loyalty points','International roaming fees'], ans: 1, expVi: 'Họ đánh giá ứng dụng quét hóa đơn công tác mới ("expense receipt scanning app").' },
        { q: 'What limitation did Sam notice at the airport?', opts:['Blurry camera focus','Battery overheating','Currency conversion froze offline','Login password expiration'], ans: 2, expVi: 'Sam nói bộ đổi tiền bị khựng khi mất Wi-Fi sân bay ("currency converter stalled whenever airport Wi-Fi dropped").' },
        { q: 'What improvement will Engineering release Friday?', opts:['Faster receipt shredding','Offline exchange rate support','Dark mode colors','Travel agency booking'], ans: 1, expVi: 'Priya thông báo đội kỹ thuật sẽ bổ sung tỷ giá ngoại tuyến vào thứ Sáu.' }
      ]
    },
    {
      id: 'p3_04', topic: 'Warehouse & Forklift Inspection Graphic',
      graphic: {
        title: 'LOGISTICS ZONE INSPECTION CHECKLIST',
        cols: ['Bay Code', 'Issue Reported', 'Assigned Lead'],
        rows: [
          ['Bay A', 'Pallet stack above 3m', 'Mr. Park'],
          ['Bay B', 'Exit sign bulb dim', 'Ms. Diaz'],
          ['Bay C', 'Forklift horn silent', 'Mr. Ito'],
          ['Bay D', 'Floor tape peeling', 'Ms. Tran']
        ]
      },
      lines: [
        { spk: 'W1', name: 'Supervisor Lin', accent: 'US', text: 'Morning safety team! Insurance auditors arrive Thursday morning, so let’s assign every repair row on our zone checklist today.' },
        { spk: 'M1', name: 'Tomas', accent: 'US', text: 'I noticed the vehicle alert alarm in Bay C stopped buzzing completely when reversing yesterday afternoon.' },
        { spk: 'W1', name: 'Lin', accent: 'US', text: 'Nice catch—we already escalated that electrical fault so nobody drives that forklift until repaired.' },
        { spk: 'M1', name: 'Tomas', accent: 'US', text: 'Great. I’ll grab spare yellow floor adhesive from Supply Closet 2 to handle Bay D right after break.' }
      ],
      qs: [
        { q: 'Why is the team completing repairs urgently?', opts:['Weather forecasts show hail','Insurance auditors visit Thursday','New machinery arrives Friday','Rent contracts expire Sunday'], ans: 1, expVi: 'Giám sát viên báo thanh tra bảo hiểm sẽ đến kiểm tra sáng thứ Năm.' },
        { q: 'Look at the graphic. Who is assigned to fix the problem Tomas spotted?', opts:['Mr. Park','Ms. Diaz','Mr. Ito','Ms. Tran'], ans: 2, expVi: 'Tomas nhắc lỗi còi xe nâng ở Bay C ("Bay C -> Mr. Ito").' },
        { q: 'What repair will Tomas work on after break?', opts:['Dim stairwell bulb','Pallet height limits','Forklift horn replacement','Replacing floor marking tape'], ans: 3, expVi: 'Anh lấy băng dính sàn màu vàng để xử lý khu vực Bay D.' }
      ]
    },
    {
      id: 'p3_05', topic: 'Retail Store Warranty Return',
      lines: [
        { spk: 'M1', name: 'Customer', accent: 'UK', text: 'Excuse me, I bought this ergonomic desk lamp here eighteen days ago, but the touch dimmer stopped responding last night.' },
        { spk: 'W1', name: 'Associate', accent: 'US', text: 'I’m very sorry to hear that! Do you happen to have the original paper receipt or our store membership phone number?' },
        { spk: 'M1', name: 'Customer', accent: 'UK', text: 'I misplaced the paper slip, though my rewards phone number is on file.' },
        { spk: 'W1', name: 'Associate', accent: 'US', text: 'No problem at all—I see your October order right here. Since it’s well within thirty days, would you prefer an instant boxed replacement or a full refund?' }
      ],
      qs: [
        { q: 'What problem does the customer report?', opts:['Cracked lampshade glass','Missing charging cord','Malfunctioning brightness control','Delayed home shipping'], ans: 2, expVi: 'Công tắc cảm ứng chỉnh độ sáng ngừng hoạt động ("touch dimmer stopped responding").' },
        { q: 'How does the associate verify the purchase?', opts:['Via loyalty phone number','By scanning barcode sticker','Checking bank statement screenshot','Calling another store manager'], ans: 0, expVi: 'Nhân viên tra lịch sử đơn hàng bằng số điện thoại thẻ thành viên.' },
        { q: 'Why is the customer offered either refund or swap?', opts:['Warranty was upgraded online','Purchase occurred under 30 days ago','Manufacturer closed operations','Item came from clearance bin'], ans: 1, expVi: 'Đơn hàng vẫn nằm trong hạn 30 ngày đổi trả ("within thirty days").' }
      ]
    },
    {
      id: 'p3_06', topic: 'Restaurant Supplier Menu Shift',
      lines: [
        { spk: 'W1', name: 'Chef Elena', accent: 'US', text: 'David, our dairy distributor just emailed that organic goat cheese shipments are delayed until Monday morning due to highway bridge work.' },
        { spk: 'M1', name: 'David', accent: 'AU', text: 'Oh no—and we printed forty weekend specials menus featuring the walnut pear tart!' },
        { spk: 'W1', name: 'Elena', accent: 'US', text: 'No need to panic. The regional creamery in Valley Brook sells aged ricotta that melts beautifully in baked tarts.' },
        { spk: 'M1', name: 'David', accent: 'AU', text: 'Awesome! I’ll call Valley Brook immediately and add a neat sticker note on the printed menus before dinner service at five.' }
      ],
      qs: [
        { q: 'Why did the goat cheese delivery get delayed?', opts:['Warehouse freezer outage','Bridge maintenance work','Invoice payment error','Severe winter snowstorm'], ans: 1, expVi: 'Do công trình sửa cầu cao tốc ("highway bridge work").' },
        { q: 'What concern does David express?', opts:['Kitchen ovens need calibration','Weekend specials menus are already printed','Waitstaff missed afternoon training','Customers dislike walnut allergies'], ans: 1, expVi: '40 tờ thực đơn đặc biệt cuối tuần đã in sẵn rồi.' },
        { q: 'How will David handle the printed menus?', opts:['Call a local printing rush','Ask waiters to cross lines with pens','Attach sticker updates before 5 P.M.','Cancel weekend dining reservations'], ans: 2, expVi: 'Anh dự định dán nhãn cập nhật gọn gàng lên menu trước ca tối lúc 5 giờ.' }
      ]
    },
    {
      id: 'p3_07', topic: 'HR Training Mentorship Pairings',
      lines: [
        { spk: 'M1', name: 'HR Manager', accent: 'US', text: 'Sophia, thank you for matching our twelve incoming engineering interns with senior engineering mentors.' },
        { spk: 'W1', name: 'Sophia', accent: 'US', text: 'Gladly! One detail though—two mentors from Cloud Infrastructure fly to Tokyo for client deployment during week one.' },
        { spk: 'M1', name: 'HR', accent: 'US', text: 'Good point—we shouldn’t leave two interns solo right during orientation week. Can we ask Database Team leads to step in temporarily?' },
        { spk: 'W1', name: 'Sophia', accent: 'US', text: 'Already ahead of you—Minh and Rachel from Database gladly offered to host coffee chats until Friday.' }
      ],
      qs: [
        { q: 'What obstacle affects two assigned mentors?', opts:['Laptop hardware shortages','Mandatory compliance testing','Overseas client travel in week one','Room renovation noise'], ans: 2, expVi: 'Hai mentor phải bay sang Tokyo triển khai cho khách hàng ngay tuần đầu.' },
        { q: 'Who will support those two interns during the first week?', opts:['External university recruiters','Database team leads','Facilities coordinators','Visiting Tokyo executives'], ans: 1, expVi: 'Hai trưởng nhóm cơ sở dữ liệu là Minh và Rachel nhận hỗ trợ tạm thời.' },
        { q: 'What does Sophia imply by "Already ahead of you"?', opts:['She prefers canceling internships','She already arranged temporary backup coverage','She wants to revise orientation salaries','She finished packing Tokyo laptops'], ans: 1, expVi: 'Câu hàm ý kinh điển Part 3: cô ấy đã chủ động sắp xếp người thay thế trước khi sếp kịp đề xuất!' }
      ]
    },
    {
      id: 'p3_08', topic: 'Office Noise & Acoustics',
      lines: [
        { spk: 'W1', name: 'Mei', accent: 'UK', text: 'Noah, ever since Marketing moved their morning brainstorming pods beside the customer hotline desks, agents struggle to hear callers clearly.' },
        { spk: 'M1', name: 'Noah', accent: 'US', text: 'I walked past there around ten today—it really echoes across the tile hallway. What options did Facilities propose?' },
        { spk: 'W1', name: 'Mei', accent: 'UK', text: 'They can install acoustic felt panels along both aisle walls this Saturday, or shift Marketing across to empty Suite 3B.' },
        { spk: 'M1', name: 'Noah', accent: 'US', text: 'Suite 3B doesn’t get conference Wi-Fi upgrades until next month, so let’s approve the acoustic wall installation right away.' }
      ],
      qs: [
        { q: 'What workplace issue are the speakers discussing?', opts:['Broken air conditioning','Excessive ambient office noise','Slow printer queues','Cramped lunchroom seating'], ans: 1, expVi: 'Nhóm Marketing họp cạnh bộ phận trực tổng đài khiến tiếng ồn dội khó nghe.' },
        { q: 'Why do they rule out moving Marketing to Suite 3B?', opts:['Carpets remain damp from washing','Wi-Fi upgrades take another month','Chairs lack ergonomic support','Elevators bypass Floor 3'], ans: 1, expVi: 'Suite 3B tháng sau mới được nâng cấp Wi-Fi hội nghị.' },
        { q: 'When will Facilities install the panels?', opts:['This afternoon','Thursday lunch','This Saturday','Next Monday night'], ans: 2, expVi: 'Vào thứ Bảy tuần này ("install acoustic felt panels along both aisle walls this Saturday").' }
      ]
    },
    {
      id: 'p3_09', topic: 'Manufacturer Battery Warranty Audit',
      lines: [
        { spk: 'M1', name: 'Quality Lead', accent: 'US', text: 'Amina, why did our October shipment of portable chargers trigger three extra customs spot checks?' },
        { spk: 'W1', name: 'Amina', accent: 'UK', text: 'Inspectors noticed our outer crate battery hazard labels used last year’s square pictogram instead of the updated UN triangle seal.' },
        { spk: 'M1', name: 'Quality Lead', accent: 'US', text: 'Yikes—that small oversight held containers at Rotterdam port for nearly two days! Have we re-ordered compliant stickers?' },
        { spk: 'W1', name: 'Amina', accent: 'UK', text: 'Ten thousand updated labels hit our packing floor this morning, and packers are re-labeling Bay 2 pallets now.' }
      ],
      qs: [
        { q: 'What caused the customs inspection delay?', opts:['Missing invoice signatures','Outdated crate hazard stickers','Broken shrink-wrap seals','Overweight wooden containers'], ans: 1, expVi: 'Nhãn cảnh báo pin trên thùng dùng biểu tượng hình vuông mẫu cũ thay vì tam giác chuẩn UN mới.' },
        { q: 'How long were containers held at the port?', opts:['Two hours','Nearly two days','One full week','Fourteen business days'], ans: 1, expVi: 'Container bị giữ lại gần hai ngày tại cảng Rotterdam.' },
        { q: 'What is currently happening on the packing floor?', opts:['Staff are testing charger voltage','Audit paperwork is being shredded','New compliant stickers are being applied','Forklifts are undergoing brake repairs'], ans: 2, expVi: 'Công nhân đang dán lại nhãn mới đạt chuẩn trên khu vực Bay 2.' }
      ]
    },
    {
      id: 'p3_10', topic: 'Publishing Magazine Digital Pivot',
      lines: [
        { spk: 'W1', name: 'Editor', accent: 'US', text: 'Liam, print subscriptions for Design Monthly dipped seven percent, yet our interactive tablet app gained four thousand paid readers this quarter.' },
        { spk: 'M1', name: 'Liam', accent: 'AU', text: 'That mirrors survey feedback—young architects love zooming high-resolution blueprints right inside articles.' },
        { spk: 'W1', name: 'Editor', accent: 'US', text: 'Exactly. Next issue, let’s bundle behind-the-scenes CAD walkthrough videos exclusively inside the annual digital plan.' },
        { spk: 'M1', name: 'Liam', accent: 'AU', text: 'Smart move! Let me draft a homepage promotional banner offering print subscribers a 50% digital crossover discount.' }
      ],
      qs: [
        { q: 'What trend does the editor highlight?', opts:['Tablet subscriptions grew strongly','Paper printing costs doubled','Advertisers dropped print ads','Reader ages shifted older'], ans: 0, expVi: 'Ứng dụng đọc tạp chí trên máy tính bảng tăng thêm 4.000 độc giả trả phí.' },
        { q: 'What bonus will next month’s digital plan include?', opts:['Free coffee gift cards','Interactive CAD walkthrough videos','Signed hardcover yearbooks','Offline print coupons'], ans: 1, expVi: 'Video hậu trường hướng dẫn bản vẽ CAD độc quyền trong gói số thường niên.' },
        { q: 'What promotional action will Liam create?', opts:['Radio jingles','Trade show tote bags','Website banner with 50% discount','Direct phone telemarketing'], ans: 2, expVi: 'Liam viết banner khuyến mãi trang chủ giảm 50% cho khách báo in chuyển đổi.' }
      ]
    }
  ];

  /* ---------- PART 4: SHORT TALKS (8 SETS × 3Q = 24Q) ---------- */
  T.PART4 = [
    {
      id: 'p4_01', topic: 'Airport Shuttle Announcement',
      lines: [
        { spk: 'Announcer', accent: 'US', text: 'May I have your attention please, guests heading toward International Departures Terminal 3. Due to repaving work along the North Expressway ramp, the 10:15 A.M. complimentary hotel airport shuttle will board outside Side Exit Door B instead of the main fountain curb. Please ensure your luggage tags display your flight numbers clearly. Boarding passes aren’t needed for shuttle rides; however, travelers checking oversized sports gear should alert our bell captain inside the lobby five minutes prior.' }
      ],
      qs: [
        { q: 'Why has the shuttle boarding curb changed temporarily?', opts:['Snow plow maintenance','Road repaving construction','VIP motorcade security','Traffic signal failure'], ans: 1, expVi: 'Do công tác trải lại mặt đường trên nhánh cao tốc phía Bắc ("repaving work").' },
        { q: 'Where should guests meet the 10:15 shuttle?', opts:['Near main fountain curb','At Terminal 3 baggage claim','Outside Side Exit Door B','Inside underground garage'], ans: 2, expVi: 'Đón xe bên ngoài Cửa hông B ("Side Exit Door B").' },
        { q: 'Who needs to notify the bell captain ahead of time?', opts:['Solo business travelers','Guests carrying oversized sports gear','Tour groups missing luggage tags','Early check-out patrons'], ans: 1, expVi: 'Hành khách mang thiết bị thể thao quá khổ phải báo trước 5 phút.' }
      ]
    },
    {
      id: 'p4_02', topic: 'Voicemail Maintenance Update',
      lines: [
        { spk: 'Technician', accent: 'UK', text: 'Hi Dr. Patel, this is Owen calling from BioMed Calibration Services regarding the spectrometer unit inside Lab 204. I replaced the worn optical filter ahead of schedule this morning and tested three blank saline runs—accuracy now holds tightly within 0.01 percent. However, while checking internal wiring, I spotted minor condensation inside your cooling vent hose. Because spare sealed tubes aren’t stocked on my truck today, I’ve ordered an express overnight part for Thursday morning. Meanwhile, avoid continuous four-hour heavy batch runs until Thursday’s swap finishes.' }
      ],
      qs: [
        { q: 'What repair did Owen already complete today?', opts:['Changed cooling vent hoses','Replaced the optical filter','Adjusted lab thermostat sensors','Cleaned emergency shower pipes'], ans: 1, expVi: 'Kỹ thuật viên đã thay bộ lọc quang học sớm hơn dự kiến và kiểm thử ổn định.' },
        { q: 'Why must Owen return on Thursday morning?', opts:['Original lab invoice remained unsigned','Spare cooling tube had to be overnight shipped','Weekend building alarms blocked lab access','Chief chemist requested formal certification'], ans: 1, expVi: 'Ống làm mát kín không có sẵn trên xe nên phải đặt chuyển qua đêm tới thứ Năm.' },
        { q: 'What temporary precaution is Dr. Patel advised to take?', opts:['Unplug all computers tonight','Avoid long continuous 4-hour batch runs','Move spectrometer to Basement 1','Purchase bottled distilled saline'], ans: 1, expVi: 'Tránh chạy mẻ nặng liên tục 4 giờ trước khi thay ống vào thứ Năm.' }
      ]
    },
    {
      id: 'p4_03', topic: 'Expo Floor Plan & Map Graphic',
      graphic: {
        title: 'SPRING TECH EXPO — PAVILION MAP',
        cols: ['Booth Zone', 'Exhibitor Focus', 'Session Room'],
        rows: [
          ['Hall A (100s)', 'Clean Energy Hardware', 'Room West 1'],
          ['Hall B (200s)', 'Logistics Robotics', 'Room South 2'],
          ['Hall C (300s)', 'Enterprise Cybersecurity', 'Room North 4'],
          ['Atrium Lounge', 'Career & Press Check-In', 'Main Stage']
        ]
      },
      lines: [
        { spk: 'Host', accent: 'US', text: 'Welcome everyone to Day Two of the Pacific Spring Tech Expo! We appreciate your enthusiasm despite this morning’s rain. A quick update on this afternoon’s keynote lineup: Mr. Nguyen’s autonomous warehouse drone showcase has moved out of Hall B because ceiling sensors needed extra height clearance. Instead, we are gathering all robotics spectators upstairs at 2:30 P.M. in the adjacent lecture wing assigned to our Clean Energy hall—yes, follow blue floor arrows toward West Wing. Coffee stays half price inside Atrium Café until three.' }
      ],
      qs: [
        { q: 'Why did the drone demonstration move locations?', opts:['Heavy outdoor rainfall','Ceiling clearance requirements','Audio feedback delays','Speaker flight cancellation'], ans: 1, expVi: 'Trần sảnh cần độ cao thông thủy lớn hơn cho thiết bị bay ("needed extra height clearance").' },
        { q: 'Look at the graphic. In which room will Mr. Nguyen’s 2:30 P.M. showcase take place?', opts:['Room West 1','Room South 2','Room North 4','Main Stage'], ans: 0, expVi: 'Nghe bẫy Graphic cực chuẩn: bài nói chuyển sang phòng họp của khu Clean Energy -> tra bảng dòng Hall A Clean Energy: Room West 1!' },
        { q: 'What perk is available until 3:00 P.M.?', opts:['Free parking validation','Half-price coffee at Atrium Café','Complimentary wireless chargers','Fast-track registration'], ans: 1, expVi: 'Cà phê giảm một nửa giá tại Atrium Café đến 3 giờ chiều.' }
      ]
    },
    {
      id: 'p4_04', topic: 'Radio Commercial Eco Commute',
      lines: [
        { spk: 'Voiceover', accent: 'AU', text: 'Tired of burning forty minutes inching through downtown bumper-to-bumper bridge traffic? Meet the all-new MetroGlide Folding E-Bike! Engineered from aerospace carbon-magnesium alloy, it weighs just eleven kilograms—meaning you can carry it smoothly onto buses, elevators, or tuck it directly under your office desk. One two-hour fast charge powers up to sixty-five kilometers of pedal-assisted cruising. Plus, every May test-ride visitor at our Riverfront Showroom gets a free waterproof commuter backpack and 12-month interest-free installment terms!' }
      ],
      qs: [
        { q: 'What advantage does the speaker emphasize about frame weight?', opts:['Supports extra passenger racks','Easy to carry onto transit or under desks','Survives ocean rainwater','Eliminates front shock springs'], ans: 1, expVi: 'Chỉ nặng 11 kg nên xách gọn lên xe buýt, thang máy hoặc cất ngay dưới bàn làm việc.' },
        { q: 'How far can one full battery charge travel?', opts:['11 kilometers','40 kilometers','65 kilometers','120 kilometers'], ans: 2, expVi: 'Một lần sạc nhanh đi được tới 65 km.' },
        { q: 'How can listeners receive a complimentary backpack?', opts:['Share three social posts','Book an online bulk order','Visit Riverfront Showroom for a test ride in May','Trade in old helmets'], ans: 2, expVi: 'Ghé phòng trưng bày Riverfront chạy thử xe trong tháng Năm.' }
      ]
    },
    {
      id: 'p4_05', topic: 'Museum Member Tour Brief',
      lines: [
        { spk: 'Docent', accent: 'UK', text: 'Good evening, Heritage Museum Patron Members, and welcome to our private preview of "Silk & Porcelain Trade Winds." Photography without flash is warmly encouraged throughout Galleries 1 through 3; however, please leave flash disabled and refrain from using selfie sticks near the unglazed stoneware pedestals. After exploring our rare fourteenth-century shipwreck bowls, kindly gather outside the Conservatory Courtyard at 7:45 P.M. for complimentary traditional jasmine tea tasting and calligrapher demonstrations.' }
      ],
      qs: [
        { q: 'Who is this evening tour exclusively open to?', opts:['Local elementary schools','Museum patron members','Visiting ceramics journalists','Weekend marathon runners'], ans: 1, expVi: 'Dành riêng cho Hội viên bảo trợ Bảo tàng ("Patron Members").' },
        { q: 'What restriction applies inside the galleries?', opts:['Sketches with pencils banned','Flash and selfie sticks prohibited','No silent whisper conversations','Backpacks barred from Atrium only'], ans: 1, expVi: 'Không dùng đèn flash và gậy tự sướng gần bệ trưng bày gốm.' },
        { q: 'What happens at 7:45 P.M.?', opts:['Main exit gates lock strictly','Jasmine tea tasting and calligraphy demo','Curator lecture inside Gallery 1','Silent charity auction closes'], ans: 1, expVi: 'Tiệc thưởng trà nhài miễn phí và biểu diễn viết thư pháp tại sân vườn Conservatory.' }
      ]
    },
    {
      id: 'p4_06', topic: 'Quarterly Townhall Payroll News',
      lines: [
        { spk: 'CFO', accent: 'US', text: 'Hello everyone—before wrapping up today’s townhall, I want to announce an exciting upgrade to our payroll and travel expense workflow starting next Monday. Thanks to feedback from our regional engineering offices, Finance has partnered with SwiftClear so routine meal and taxi reimbursements settle into bank accounts within forty-eight business hours instead of three weeks. To ensure zero glitches on your next trip, log into the employee portal prior to Friday and confirm your latest direct-deposit routing digits. Have a wonderful holiday week!' }
      ],
      qs: [
        { q: 'What major improvement does the speaker announce?', opts:['Higher annual mileage allowances','Reimbursements clear within 48 hours','Unlimited dining budgets','Free corporate laptops'], ans: 1, expVi: 'Hoàn công tác phí vào tài khoản trong 48 giờ thay vì ba tuần.' },
        { q: 'How did leadership decide on this software change?', opts:['Competitor earnings leak','Employee feedback from regional branches','External bank compliance audit','Emergency server crash'], ans: 1, expVi: 'Nhờ góp ý phản hồi từ các văn phòng kỹ thuật khu vực.' },
        { q: 'What must staff verify before Friday?', opts:['Passport expiration dates','Bank routing digits on portal','Manager smartphone PINs','Car registration plates'], ans: 1, expVi: 'Đăng nhập kiểm tra lại số tài khoản nhận chuyển khoản trực tiếp.' }
      ]
    },
    {
      id: 'p4_07', topic: 'Customer Promo Coupon Graphic',
      graphic: {
        title: 'GREENBEAN ROASTERY — WEEKDAY PROMO',
        cols: ['Order Window', 'Drink Discount', 'Code Required'],
        rows: [
          ['7:00 – 9:00 A.M.', '15% off lattes', 'MORNING15'],
          ['1:00 – 3:00 P.M.', 'Free pastry pairing', 'AFTERNOON2'],
          ['3:00 – 5:30 P.M.', '2-for-1 cold brew', 'SUNSET2X1'],
          ['All Day Saturdays', 'Double loyalty points', 'SAT2X']
        ]
      },
      lines: [
        { spk: 'Host', accent: 'US', text: 'Thanks for tuning into Metro FM afternoon traffic beats! Need an energizing mid-afternoon pickup without fighting dinner crowds? GreenBean Roastery celebrates ten years in downtown with weekday beverage perks all autumn. Especially if you commute along Oak Street past their courtyard after afternoon meetings wrap around four o’clock—flash code word SUNSET2X1 right at the counter to treat a coworker to a complimentary chilled glass!' }
      ],
      qs: [
        { q: 'What milestone is GreenBean Roastery celebrating?', opts:['Opening its tenth suburb kiosk','Ten years operating downtown','Winning a national bean farm award','Launching canned soda bottles'], ans: 1, expVi: 'Kỷ niệm mười năm thành lập tại khu trung tâm ("ten years in downtown").' },
        { q: 'Look at the graphic. During which hours is the featured promo active?', opts:['7:00 – 9:00 A.M.','1:00 – 3:00 P.M.','3:00 – 5:30 P.M.','All Day Saturdays'], ans: 2, expVi: 'Audio đọc mã SUNSET2X1 lúc tầm 4h chiều -> tra bảng khớp khung giờ 3:00 – 5:30 P.M.' },
        { q: 'How do customers redeem this weekday offer?', opts:['Mail a magazine clipping','Show promo code at the counter','Purchase five gift cards online','Bring reusable glass mugs'], ans: 1, expVi: 'Đọc/đưa mã SUNSET2X1 ngay tại quầy thanh toán.' }
      ]
    },
    {
      id: 'p4_08', topic: 'HR Onboarding Welcome Video',
      lines: [
        { spk: 'Director', accent: 'US', text: 'Warmest welcome to FPT Engineering’s newest cohort of graduate trainees! During week one, ignore pressure to memorize every legacy microservice overnight. Instead, schedule thirty-minute coffee chats with at least four senior architects outside your immediate squad—listening to past outage postmortems teaches judgment faster than any manual. Your orientation badges automatically grant 24-hour gymnasium access and subsidized canteen dining across all three buildings. Should your laptop keycard fail anytime, visit Floor 1 Security Lobby immediately.' }
      ],
      qs: [
        { q: 'What are trainees specifically advised NOT to worry about in week one?', opts:['Picking up employee canteen badges','Memorizing every legacy microservice immediately','Attending team standups','Connecting corporate Wi-Fi'], ans: 1, expVi: 'Đừng tự áp lực phải học thuộc toàn bộ kiến trúc hệ thống ngay tuần đầu.' },
        { q: 'Why does the speaker recommend 30-minute coffee chats?', opts:['Earn extra lunch vouchers','Gain rapid architectural judgment from past stories','Practice karaoke presentations','Reserve quiet conference booths'], ans: 1, expVi: 'Nghe chia sẻ rút kinh nghiệm thực tế giúp rèn tư duy nhanh hơn mọi sách hướng dẫn.' },
        { q: 'Where should trainees go if badges stop working?', opts:['Building 3 Rooftop Lounge','Accounting Office Room 401','Floor 1 Security Lobby','Basement Parking Gate'], ans: 2, expVi: 'Xuống ngay Quầy An ninh tầng 1 ("Floor 1 Security Lobby").' }
      ]
    }
  ];

  /* ---------- PART 5: INCOMPLETE SENTENCES (40 ITEMS) ---------- */
  T.PART5 = [
    { id:'p5_01', unit:'g01', q:'All engineering interns must secure written _____ from a lead mentor before deploying changes to live payment servers.', opts:['approve','approval','approved','approvingly'], ans:1, expVi:'Sau tính từ "written" và trước giới từ "from" cần Danh từ -> approval (sự phê duyệt).' },
    { id:'p5_02', unit:'g08', q:'_____ heavy monsoon rain delayed morning barge unloading by four hours, the port team delivered every crate on schedule.', opts:['Despite','Although','Because of','Therefore'], ans:1, expVi:'Phía sau là một mệnh đề hoàn chỉnh ("heavy monsoon rain [S] delayed [V]") -> chọn Liên từ nhượng bộ Although.' },
    { id:'p5_03', unit:'g05', q:'We look forward to _____ your signed vendor onboarding package prior to next Wednesday.', opts:['receive','receiving','received','be received'], ans:1, expVi:'Cấu trúc kinh điển ETS: "look forward to + V-ing" (TO ở đây là giới từ!).' },
    { id:'p5_04', unit:'g03', q:'A detailed breakdown of fourth-quarter cloud infrastructure savings _____ attached directly to Dr. Lin’s email.', opts:['are','were','is','have'], ans:2, expVi:'Gạch bỏ cụm giới từ "of ... savings", chủ ngữ hạt nhân số ít là "breakdown" -> động từ chia số ít is.' },
    { id:'p5_05', unit:'g02', q:'By the time this solar warehouse reaches full automation in June, Horizon Corp _____ over $14 million on green robotics.', opts:['invests','will invest','had invested','will have invested'], ans:3, expVi:'Cụm mốc trước một thời điểm tương lai ("By the time + S + V(HTĐ)") -> Tương lai hoàn thành will have invested.' },
    { id:'p5_06', unit:'g11', q:'_____ you experience any difficulty connecting to campus Wi-Fi, visit Helpdesk Room 102 with your student ID.', opts:['Should','Would','Were','Could'], ans:0, expVi:'Đảo ngữ câu điều kiện loại 1 trang trọng trong thông báo: Should + S + V(nguyên thể) (= If you happen to experience).' },
    { id:'p5_07', unit:'g06', q:'Please inspect and sign the _____ delivery manifest before the courier departs the loading dock.', opts:['enclose','enclosing','enclosed','enclosure'], ans:2, expVi:'Bảng kê giao hàng "được đính kèm" (nghĩa bị động) -> phân từ quá khứ đóng vai tính từ enclosed.' },
    { id:'p5_08', unit:'g07', q:'Contractors _____ safety licenses expire within sixty days should schedule renewal exams immediately.', opts:['who','whom','whose','which'], ans:2, expVi:'Đứng giữa danh từ chỉ người "Contractors" và danh từ "safety licenses" chỉ quan hệ sở hữu -> whose.' },
    { id:'p5_09', unit:'g09', q:'Director Sato insisted on auditing the prototype assembly line _____ prior to signing the supply contract.', opts:['her','she','herself','hers'], ans:2, expVi:'Đại từ phản thân nhấn mạnh chính bà Sato tự mình kiểm tra ("inspected it herself").' },
    { id:'p5_10', unit:'g10', q:'Under the upgraded fiber-optic gateway, multinational telemetry updates transfer _____ faster than on legacy switches.', opts:['very','so','significantly','too'], ans:2, expVi:'Tuyệt đối không dùng "very" trước tính từ so sánh hơn ("faster") -> dùng trạng từ nhấn mạnh mức độ significantly / far / much.' },
    { id:'p5_11', unit:'g08', q:'Ticket preorders for the Spring Tech Expo climbed thirty percent _____ our targeted industry podcast sponsorships.', opts:['although','due to','because','meanwhile'], ans:1, expVi:'Phía sau chỉ là cụm danh từ ("our targeted ... sponsorships", không có động từ chia thì) -> Giới từ chỉ nguyên nhân due to.' },
    { id:'p5_12', unit:'g12', q:'All travel reimbursement claims must be uploaded through Finance Hub _____ thirty calendar days of your return flight.', opts:['until','within','among','besides'], ans:1, expVi:'"Trong vòng 30 ngày kể từ chuyến bay về" -> giới từ chỉ khoảng thời gian giới hạn within.' },
    { id:'p5_13', unit:'voc', q:'Guests holding VIP summit passes enjoy _____ access to the executive lounge and airport shuttle service.', opts:['complementary','complimentary','compulsory','contingent'], ans:1, expVi:'Phân biệt Confusables: complimentary = miễn phí (access/breakfast); complementary = bổ sung cho nhau.' },
    { id:'p5_14', unit:'voc', q:'In order to _____ warranty disputes, technicians photograph equipment serial seals prior to opening laptops.', opts:['escalate','mitigate','fluctuate','tamper'], ans:1, expVi:'Từ vựng t04: mitigate disputes = giảm thiểu tranh chấp.' },
    { id:'p5_15', unit:'g04', q:'Neither the senior logistics coordinator nor the two warehouse interns _____ keys to the locked hazardous cabinet.', opts:['has','is having','have','was having'], ans:2, expVi:'"Neither A nor B" chia động từ theo chủ ngữ gần nhất B ("two warehouse interns" -> số nhiều) -> have.' },
    { id:'p5_16', unit:'g01', q:'The accounting software integrates _____ with existing payroll databases across twelve regional currencies.', opts:['seam','seamless','seamlessly','seamlessness'], ans:2, expVi:'Bổ nghĩa cho động từ "integrates" (trước giới từ "with") cần Trạng từ -> seamlessly.' },
    { id:'p5_17', unit:'g03', q:'A minor Wi-Fi configuration error _____ unexpectedly during yesterday’s keynote software demonstration.', opts:['occurred','was occurred','has been occurring','is occurring'], ans:0, expVi:'Động từ "occur" là NỘI ĐỘNG TỪ (không bao giờ chia bị động "was occurred"); có mốc "yesterday’s" -> Quá khứ đơn occurred.' },
    { id:'p5_18', unit:'g07', q:'The committee still needs to confirm the auditorium in _____ next Friday’s annual shareholders meeting will take place.', opts:['what','that','which','where'], ans:2, expVi:'Sau giới từ "in" trong mệnh đề quan hệ không dùng "that" hay "where" -> bắt buộc dùng in which!' },
    { id:'p5_19', unit:'voc', q:'Failure to submit safety disclosures on time constitutes a material _____ of supplier compliance terms.', opts:['breach','remittance','patronage','surplus'], ans:0, expVi:'Cụm cố định "a material breach of terms" = hành vi vi phạm nghiêm trọng điều khoản.' },
    { id:'p5_20', unit:'g06', q:'_____ conveniently two blocks from Central Station, the Heritage Suites attracts heavy international conference traffic.', opts:['Locating','Located','Location','Locate'], ans:1, expVi:'Rút gọn mệnh đề bị động đồng chủ ngữ: "[Because it is] Located conveniently..., the Heritage Suites attracts..." -> Located.' },
    { id:'p5_21', unit:'g05', q:'Our streamlined mobile workflow enables customs inspectors _____ digital manifests twice as fast at docks.', opts:['process','to process','processing','processed'], ans:1, expVi:'Cấu trúc cố định: enable + Object + to V ("cho phép ai đó làm gì").' },
    { id:'p5_22', unit:'voc', q:'All hotel invoices will remain strictly confidential and exempt from sharing with _____ unauthorized third parties.', opts:['any','none','neither','every'], ans:0, expVi:'Trong ngữ cảnh điều kiện không chia sẻ với BẤT KỲ bên thứ ba không ủy quyền nào (số nhiều "parties") -> any.' },
    { id:'p5_23', unit:'g11', q:'_____ the packaging vendor notified Logistics forty-eight hours earlier, we could have secured backup pallets in time.', opts:['If only','Had','Should','Were'], ans:1, expVi:'Đảo ngữ điều kiện loại 3 (vế sau "could have secured") -> Had + S + V3 (= If the vendor had notified).' },
    { id:'p5_24', unit:'voc', q:'Starting April 1, newly approved per-diem allowances will be _____ with travel duration and regional living costs.', opts:['commensurate','obsolete','stationary','redundant'], ans:0, expVi:'Cấu trúc "commensurate with + N" = tương xứng với thời gian đi công tác và mức sống vùng.' },
    { id:'p5_25', unit:'g02', q:'Once the final electrical inspection _____ signed off this afternoon, contractors may begin installing kitchen ovens.', opts:['will be','is','was','had been'], ans:1, expVi:'Sau liên từ thời gian "Once" (= sau khi, hướng tới tương lai), KHÔNG dùng "will" -> chia Hiện tại đơn is!' },
    { id:'p5_26', unit:'voc', q:'Please keep office hallways clean and free of shipping cartons as a routine fire-safety _____.', opts:['precaution','dividend','remuneration','apprentice'], ans:0, expVi:'Cụm "fire-safety precaution" = biện pháp phòng ngừa an toàn cháy nổ.' },
    { id:'p5_27', unit:'voc', q:'Please _____ any earlier server outage warnings from this morning; the cooling unit has already been restored.', opts:['disregard','stipulate','ratify','outsource'], ans:0, expVi:'disregard (v.) = bỏ qua thông báo cũ vì sự cố đã được khắc phục.' },
    { id:'p5_28', unit:'g01', q:'Finding an _____ printing vendor cut our quarterly magazine mailing budget by nearly eighteen percent.', opts:['economic','economical','economy','economically'], ans:1, expVi:'Trước danh từ "vendor" cần tính từ mang nghĩa "tiết kiệm chi phí" -> economical (tránh nhầm economic = thuộc kinh tế vĩ mô).' },
    { id:'p5_29', unit:'g12', q:'Discount vouchers from GreenBean Roastery cannot be redeemed in _____ with student membership cards.', opts:['conjunction','consensus','compliance','consideration'], ans:0, expVi:'Thành ngữ cố định ETS hay ra: "in conjunction with" = kết hợp cùng với ưu đãi khác.' },
    { id:'p5_30', unit:'g08', q:'Annual software subscriptions renew automatically on January 1 _____ canceled at least fifteen days prior.', opts:['unless','despite','without','provided'], ans:0, expVi:'"tự động gia hạn TRỪ KHI bị hủy trước ít nhất 15 ngày" -> unless + rút gọn V3 (canceled).' },
    { id:'p5_31', unit:'voc', q:'All imported laboratory glassware is wrapped in thick foam to ensure _____ protection against ocean shocks.', opts:['fragile','adequate','unanimous','hesitant'], ans:1, expVi:'ensure adequate protection = đảm bảo sự bảo vệ đầy đủ.' },
    { id:'p5_32', unit:'voc', q:'Management plans to _____ three regional customer support centers into one multilingual hub next spring.', opts:['consolidate','fabricate','fluctuate','tamper'], ans:0, expVi:'consolidate X into one hub = hợp nhất ba trung tâm thành một đầu mối.' },
    { id:'p5_33', unit:'g09', q:'Employees seeking taxi fare reimbursement must submit _____ original itemized receipts to Accounting before Friday.', opts:['they','them','their','theirs'], ans:2, expVi:'Trước cụm danh từ "original itemized receipts" cần tính từ sở hữu matching "Employees" -> their.' },
    { id:'p5_34', unit:'voc', q:'While early market research praised minimal packaging, critics warned against over-relying on passing consumer _____.', opts:['fads','clauses','ledgers','quotas'], ans:0, expVi:'"passing fad" = trào lưu nhất thời chóng qua.' },
    { id:'p5_35', unit:'g05', q:'To minimize morning elevator congestion, Security recommends _____ floor keycards prior to stepping into the cabin.', opts:['prepare','to prepare','preparing','prepared'], ans:2, expVi:'Động từ "recommend" đi trực tiếp với V-ing khi không có tân ngữ người -> recommends preparing.' },
    { id:'p5_36', unit:'voc', q:'We were delighted to note that overall delivery turnaround _____ every single client expectation during Tết rush.', opts:['exceeded','omitted','postponed','dissolved'], ans:0, expVi:'exceed expectations = vượt mọi kỳ vọng khách hàng.' },
    { id:'p5_37', unit:'g04', q:'The number of remote engineers participating in Thursday’s cybersecurity drill _____ tripled since last October.', opts:['have','has','are','were'], ans:1, expVi:'"The number of + N số nhiều" luôn là chủ ngữ SỐ ÍT -> động từ has!' },
    { id:'p5_38', unit:'voc', q:'Please be sure to _____ the pre-paid shipping label smoothly onto the flattest surface of the box.', opts:['affix','apprise','vet','salvage'], ans:0, expVi:'affix a label onto... = dán nhãn vận chuyển lên bề mặt thùng.' },
    { id:'p5_39', unit:'g01', q:'Analysts delivered a remarkably _____ quarterly briefing that distilled eighty spreadsheet pages into five actionable takeaways.', opts:['concise','concisely','conciseness','concisenesses'], ans:0, expVi:'Sau trạng từ "remarkably" và trước danh từ "briefing" cần Tính từ -> concise (súc tích, ngắn gọn).' },
    { id:'p5_40', unit:'g12', q:'All laboratory interns must complete chemical safety training _____ entering Wing B cleanroom facilities.', opts:['prior to','instead of','on behalf of','in spite of'], ans:0, expVi:'prior to + V-ing (= before entering) = trước khi vào phòng sạch.' }
  ];

  /* ---------- PART 6: TEXT COMPLETION (4 PASSAGES × 4Q = 16Q) ---------- */
  T.PART6 = [
    {
      id: 'p6_01',
      kind: 'Internal Office Memorandum',
      title: 'To: All Hanoi Campus Staff | Subject: Upgraded Visitor Check-In Workflow',
      body: 'Starting next Monday, February 15, Facilities will launch a streamlined QR check-in kiosk inside the Tower A main atrium. Previously, arriving guests had to fill out paper badge slips and wait while receptionists telephoned team hosts individually. Because that manual workflow frequently [1] _____ heavy lobby congestion before morning meetings, IT partnered with Security to build a faster digital bridge. Visitors now simply scan their calendar barcode at Terminal 1, triggering an instant SMS alert on the host’s phone. [2] _____, printed guest wristbands display expiration times automatically at turnstile scanners. [3] _____ ensuring every mobile number is current inside the employee directory before Friday noon so alerts never misroute. [4] _____ We deeply appreciate your teamwork in keeping campus hospitality efficient and secure.',
      qs: [
        { blank: 1, q: 'Ô trống [1]: Chọn động từ chia thì & ngữ nghĩa phù hợp nhất:', opts: ['causes','caused','has causing','cause'], ans: 1, expVi: 'Đoạn văn kể lại quy trình cũ ("Previously, ... had to fill out ... frequently caused") -> chia Quá khứ đơn caused.' },
        { blank: 2, q: 'Ô trống [2]: Chọn từ nối bổ sung quy trình kế tiếp:', opts: ['Nevertheless','Consequently','Additionally','Otherwise'], ans: 2, expVi: 'Ngoài việc gửi tin nhắn báo chủ nhà, ĐỒNG THỜI ("Additionally") vòng đeo tay khách tự động in thêm giờ hết hạn.' },
        { blank: 3, q: 'Ô trống [3]: Chọn cụm dẫn dắt yêu cầu thực hiện:', opts: ['Please assist by','In addition to','Despite of','Having finished'], ans: 0, expVi: 'Cụm "Please assist by + V-ing" (Vui lòng hỗ trợ bằng cách cập nhật số điện thoại).' },
        { blank: 4, q: 'Ô trống [4]: Chọn CÂU HOÀN CHỈNH chèn vào cuối đoạn văn:', opts:[
          'Guests without prior invitations can still register at Front Desk B with valid photo ID.',
          'Lunchroom vending machines only accept contactless QR payments starting Tuesday.',
          'All old lobby fountain benches were relocated outdoors beside parking gates.',
          'Reception staff recently attended an overseas hotel tourism workshop.'
        ], ans: 0, expVi: 'Câu này tiếp nối tự nhiên chủ đề check-in khách tham quan tại sảnh, xử lý trường hợp khách đột xuất không có mã hẹn trước -> (A).' }
      ]
    },
    {
      id: 'p6_02',
      kind: 'Customer Product Recall Notice',
      title: 'IMPORTANT SAFETY UPDATE — AeroBrew Smart Kettles (Batch AB-2026)',
      body: 'At AeroHome Appliances, consumer safety always comes first. During recent internal stress testing, engineering teams identified a rare thermostat bracket [1] _____ inside AeroBrew Pro kettles produced between May and August 2026. Although zero customer injuries have been reported, prolonged boiling might allow minor steam leaks along the base handle. Consumers owning affected units are kindly [2] _____ to discontinue countertop use immediately and verify serial stamps beneath the pitcher bottom. [3] _____ Validated owners will receive a pre-paid return label and either a newly redesigned stainless base or a full refund voucher within five business days. Our customer hotline remains staffed twenty-four hours daily [4] _____ you have questions regarding shipment tracking.',
      qs: [
        { blank: 1, q: 'Ô trống [1]: Chọn danh từ hợp ngữ cảnh lỗi linh kiện:', opts: ['flaw','flourish','fluency','freight'], ans: 0, expVi: 'thermostat bracket flaw = khuyết điểm lỗi gá đỡ cảm biến nhiệt.' },
        { blank: 2, q: 'Ô trống [2]: Chọn dạng bị động đề nghị lịch sự:', opts: ['advise','advised','advising','advises'], ans: 1, expVi: 'Cấu trúc bị động trang trọng trong thông báo: "Consumers ... are kindly advised to + V".' },
        { blank: 3, q: 'Ô trống [3]: Chọn câu kết nối hướng dẫn kiểm tra số serial:', opts:[
          'Serial prefixes between AB-4000 and AB-6850 qualify automatically under this free replacement drive.',
          'Our coffee bean grinding tips magazine ships quarterly to loyal email club members.',
          'Retail stores closed slightly early last winter holiday to conduct inventory audits.',
          'Boil-dry sensors originally debuted aboard commercial cruise ships in 1998.'
        ], ans: 0, expVi: 'Ngay sau lời khuyên kiểm tra serial dưới đáy ấm, câu [3] chỉ rõ dải mã hợp lệ AB-4000 đến AB-6850 -> (A).' },
        { blank: 4, q: 'Ô trống [4]: Chọn liên từ chỉ điều kiện nếu khách có thắc mắc:', opts: ['despite','until','should','unless'], ans: 2, expVi: 'Cấu trúc trang trọng ẩn "if": "should you have questions" (= if you happen to have questions).' }
      ]
    },
    {
      id: 'p6_03',
      kind: 'Recruitment Offer & Welcome E-mail',
      title: 'Subject: Formal Offer of Employment — Bilingual UX Designer (Da Nang)',
      body: 'Dear Ms. Linh Tran,\nFollowing yesterday’s executive panel walkthrough of your mobile banking portfolio, the design leadership board is delighted to extend an official offer for the position of Senior Bilingual UX Designer at our Da Nang waterfront studio. Your compensation package features a highly competitive annualized salary [1] _____ full private health insurance for family dependents, annual learning stipends, and flexible two-day remote scheduling. [2] _____ Please review every clause inside the attached onboarding PDF carefully with particular attention to Section 4 regarding start dates. Should all terms align with your career expectations, return a digitally signed [3] _____ via our candidate portal no later than Friday, March 5. Our entire product team eagerly looks forward to [4] _____ your bold minimalist instincts to our upcoming travel booking app!',
      qs: [
        { blank: 1, q: 'Ô trống [1]: Chọn giới từ bổ sung hạng mục gói đãi ngộ:', opts: ['alongside','whereas','regardless','moreover'], ans: 0, expVi: 'alongside (+ Danh từ) = bên cạnh / đi kèm với lương năm cạnh tranh.' },
        { blank: 2, q: 'Ô trống [2]: Chọn câu chuyển tiếp mạch lạc về lịch nhận việc / gia nhập:', opts:[
          'New cohort orientation begins March 15 with three days of workshops alongside product leads.',
          'Building elevator lobbies will undergo carpet waxing next Sunday evening.',
          'Public coastal buses depart Central Station toward Airport Terminal 1 every twelve minutes.',
          'Office cafeteria vending machines will stock fresh oat milk beginning next quarter.'
        ], ans: 0, expVi: 'Mở đầu nói về lời mời làm việc & phúc lợi, câu tiếp sau chuyển tự nhiên sang ngày bắt đầu hội nhập 15/3 trước khi nhắc đọc Section 4 về ngày nhận việc -> (A).' },
        { blank: 3, q: 'Ô trống [3]: Chọn danh từ chỉ bản sao hợp đồng đã ký:', opts: ['comply','copy','copier','copying'], ans: 1, expVi: 'return a digitally signed copy = gửi lại một bản sao đã ký số.' },
        { blank: 4, q: 'Ô trống [4]: Chọn dạng động từ sau "look forward to":', opts: ['welcome','welcomes','welcoming','welcomed'], ans: 2, expVi: '"look forward to + V-ing" -> welcoming!' }
      ]
    },
    {
      id: 'p6_04',
      kind: 'Industry Press Release',
      title: 'PacificPort Logistics Launches Zero-Emission Electric Barge Fleet',
      body: 'HO CHI MINH CITY — PacificPort Logistics announced this morning the commissioning of six custom solar-hybrid coastal barges built to shuttle electronics cartons cleanly between Binh Duong inland depots and Cat Lai international shipping terminals. Designed locally by maritime engineers, each quiet aluminum vessel carries forty containers per voyage [1] _____ cutting diesel particulate exhaust by an estimated eighty percent. "Customers across Europe increasingly audit total maritime footprint across every component invoice," remarked CEO Mai Pham during Tuesday’s dockside ceremony. [2] _____ Port authorities concurrently expanded dedicated high-voltage shore charging piers [3] _____ harbor tugs recharge overnight between tidal schedules. Management [4] _____ full capacity expansion to fourteen green barges within the next twenty-four months.',
      qs: [
        { blank: 1, q: 'Ô trống [1]: Chọn liên từ chỉ hành động song song khi chở container:', opts: ['while','because of','despite','until'], ans: 0, expVi: '"carries forty containers ... while cutting diesel exhaust" -> vừa chở 40 container vừa cắt giảm 80% khí thải.' },
        { blank: 2, q: 'Ô trống [2]: Chọn câu mở rộng phù hợp tiếp nối phát biểu của CEO Mai Pham:', opts:[
          'Clean coastal freight grants Vietnamese electronics exporters a major edge entering regulated European shelves.',
          'Traditional bamboo fishing baskets remained popular among weekend tourists at southern river markets.',
          'Employee cafeterias announced longer lunchtime buffet service across downtown office towers.',
          'Highway bridge paint contracts take four summer months to dry thoroughly.'
        ], ans: 0, expVi: 'Củng cố trực tiếp ý CEO vừa nói về khách châu Âu kiểm toán phát thải: vận tải xanh tạo lợi thế lớn xuất khẩu sang EU -> (A).' },
        { blank: 3, q: 'Ô trống [3]: Chọn cụm chỉ mục đích của trạm sạc bờ cảng:', opts: ['in case','so that','prior to','in spite of'], ans: 1, expVi: 'so that + S + V = để tàu kéo/xà lan có thể sạc qua đêm giữa các đợt thủy triều.' },
        { blank: 4, q: 'Ô trống [4]: Chọn động từ thể hiện dự báo kỳ vọng tương lai:', opts: ['anticipates','hesitates','compensates','disregards'], ans: 0, expVi: 'anticipates = dự kiến/kỳ vọng mở rộng công suất lên 14 tàu trong 24 tháng.' }
      ]
    }
  ];

  /* ---------- PART 7: READING COMPREHENSION (6 SETS · SINGLE / DOUBLE / TRIPLE · 24Q) ---------- */
  T.PART7 = [
    {
      id: 'p7_01',
      type: 'Single Passage · Notice',
      passages: [
        {
          head: 'NOTICE: GRAND VIEW BOTANICAL CONSERVATORY — WINTER RENOVATION & TICKET POLICY',
          body: 'To upgrade climate humidity controls protecting our rare tropical orchid collection, the East Glass Dome will close temporarily from January 18 through February 2. Throughout this two-week window, the West Alpine Pavilion, Lakeside Sculpture Trail, and Tea Terrace remain open daily from 8:30 A.M. to 6:00 P.M.\nBecause visitors will only have partial access to indoor exhibits, standard adult admission drops automatically from $22 to $14 at the box office—no promo code is necessary. Guests who pre-purchased full-price $22 e-tickets online for January 18–February 2 may either redeem the $8 difference toward Tea Terrace dining credits upon entry or exchange passes for any post-reopening weekend until June 30 without rescheduling fees.'
        }
      ],
      qs: [
        { q: 'What is the main purpose of closing the East Glass Dome?', opts:['Construct an outdoor amphitheater','Modernize humidity climate hardware','Clean lakeside walking bridges','Host a private wedding photography event'], ans: 1, expVi: 'Nâng cấp hệ thống kiểm soát độ ẩm bảo vệ bộ sưu tập lan quý ("upgrade climate humidity controls").' },
        { q: 'How much will walk-up visitors pay at the ticket booth on January 24?', opts:['$8','$14','$22','Free admission'], ans: 1, expVi: 'Trong giai đoạn sửa chữa 18/1–2/2, giá vé người lớn tự động giảm còn $14 không cần mã.' },
        { q: 'What option is given to visitors who already bought full-price online tickets for late January?', opts:['Wait ninety days for bank refunds','Upgrade to annual VIP membership free','Apply the $8 gap as Tea Terrace cafe credit or rebook before June 30','Enter the closed dome with hard hats'], ans: 2, expVi: 'Được quy đổi khoản chênh $8 thành phiếu ăn uống Tea Terrace hoặc dời ngày dùng bất kỳ cuối tuần nào trước 30/6 không tốn phí.' }
      ]
    },
    {
      id: 'p7_02',
      type: 'Single Passage · Executive Email',
      passages: [
        {
          head: 'From: Dr. Minh Anh Le <director@medcloud.vn>\nTo: Regional Sales Engineers\nDate: March 10\nSubject: Mandatory Product Demo Update — PulseTrack Pro 3',
          body: 'Team,\nThank you for closing record hospital renewals last quarter! Ahead of next Monday’s Hanoi Healthcare Summit, Engineering finished firmware version 3.4 for our PulseTrack wireless clinic dashboard. Crucially, multi-patient electrocardiogram tabs now refresh in under 0.4 seconds over standard clinic Wi-Fi—cutting doctor consultation lag significantly.\nPlease download the offline demo build (Build 3.4b) onto your tablet BEFORE boarding Sunday trains, as convention exhibition hall cellar networks often throttle large 2 GB installers. In addition, refrain from quoting custom enterprise bundle rates during Day 1 booth walk-ups; route formal hospital procurement directors straight to Senior Account Lead Tuan Ho inside Meeting Pod C.'
        }
      ],
      qs: [
        { q: 'What key improvement does Firmware 3.4 deliver?', opts:['Longer tablet screen battery life','Near-instant patient chart refreshing','Free cloud storage space','Smaller metal stand clamps'], ans: 1, expVi: 'Các tab điện tâm đồ đa bệnh nhân tải làm mới dưới 0.4 giây qua Wi-Fi thông thường.' },
        { q: 'Why does Dr. Le advise installing Build 3.4b before traveling?', opts:['Exhibition basement Wi-Fi is throttled for huge downloads','Hanoi hotel power outlets require special adapters','Sunday software servers go offline for taxes','Print brochures ship separately later'], ans: 0, expVi: 'Tầng hầm khu triển lãm thường bóp băng thông đối với tệp cài nặng 2 GB.' },
        { q: 'Who should handle pricing quotes for large hospital procurement heads?', opts:['Dr. Minh Anh Le','Engineering interns at Booth 1','Senior Account Lead Tuan Ho','External Expo organizers'], ans: 2, expVi: 'Chuyển trực tiếp giám đốc mua sắm bệnh viện sang Senior Account Lead Tuấn Hồ tại Meeting Pod C.' }
      ]
    },
    {
      id: 'p7_03',
      type: 'Text Message Chain (Tin nhắn công việc ETS)',
      passages: [
        {
          head: 'TEAM CHAT — PRINTEXPO BOOTH SETUP (Wednesday)',
          body: '[9:08 A.M.] Rachel (Site Lead): Morning! The freight elevator at Dock 4 finally opened, so our four display truss crates just cleared Atrium reception.\n[9:11 A.M.] Kevin (Graphics): Awesome! Wait—did the vendor also pack the retractable 2-meter welcome banner beside those aluminum trusses?\n[9:14 A.M.] Rachel: Checking Crate 3 right now... Hmm, I see brochures, QR badge stands, and extension cords, though no tall banner tube yet.\n[9:16 A.M.] Nadia (Office HQ): Hold on! Yesterday’s courier accidentally dropped that long silver banner tube behind our Floor 2 coat closet instead of loading the van!\n[9:18 A.M.] Kevin: Good catch Nadia! My afternoon train stops near HQ anyway—I can grab it at 11:15 and bring it straight down before doors open at one.\n[9:20 A.M.] Rachel: You’re a lifesaver Kevin! Ping me when you exit Metro Station 2 and I’ll send an intern downstairs with a security guest pass.'
        }
      ],
      qs: [
        { q: 'What problem is first discovered around 9:14 A.M.?', opts:['Freight elevator electricity failed','The tall welcome banner is missing from Crate 3','Booth QR stands were cracked in transit','Visitor badges printed with typos'], ans: 1, expVi: 'Rachel kiểm tra thùng hàng Crate 3 nhưng không thấy ống đựng banner đứng dài 2m.' },
        { q: 'Where had the banner tube been left accidentally?', opts:['Beside Hotel Gate A','Behind HQ Floor 2 coat closet','Inside Kevin’s train locker','On Atrium reception desk'], ans: 1, expVi: 'Nadia phát hiện shipper đặt nhầm ống bạc phía sau tủ áo tầng 2 tại Trụ sở chính HQ.' },
        { q: 'What does Rachel mean by "You’re a lifesaver Kevin"?', opts:['She appreciates Kevin saving setup day by picking up the banner','Kevin volunteered as a safety paramedic at PrintExpo','She wants Kevin to cancel afternoon meetings','Kevin redesigned all exhibition brochures overnight'], ans: 0, expVi: 'Câu thành ngữ khen gợi ("cứu cánh kịp thời"): cảm kích Kevin tiện đường ghé lấy banner mang đến trước giờ mở cửa 1h.' },
        { q: 'At what time will PrintExpo doors officially open to attendees?', opts:['9:20 A.M.','11:15 A.M.','1:00 P.M.','2:00 P.M.'], ans: 2, expVi: 'Kevin nhắn mang kịp trước giờ mở cửa lúc 1 giờ ("before doors open at one").' }
      ]
    },
    {
      id: 'p7_04',
      type: 'Double Passage · Event Webpage + Registration Confirmation',
      passages: [
        {
          head: 'PASSAGE 1 — ASIA SUSTAINABILITY FORUM WEBPAGE (October 18–19)',
          body: 'Welcome to Asia’s premier clean-supply leadership gathering in Da Nang!\nTICKET TIERS:\n• Standard Pass ($290): Full mainstage keynotes + Expo Hall access + box lunches.\n• Executive Pass ($480): Everything in Standard PLUS private Speaker Roundtable Luncheons and Priority Front-Zone Seating.\n• Student / Educator Pass ($110): Same-day lecture hall entry (valid campus ID checked at desk; lunch excluded).\nNOTE: Registration cancellations requested on or before October 4 receive a 100% refund minus a $20 processing fee. Cancellations after October 4 are non-refundable, though name transfers to colleagues within the same company stay free until October 15.'
        },
        {
          head: 'PASSAGE 2 — CONFIRMATION EMAIL',
          body: 'Order #ASF-99214 | Date Booked: September 28\nAttendee: Hoai Nam Pham (GreenTech Manufacturing Corp.)\nTier: Executive Pass | Amount Paid: $480\nSpecial Addendum (Sent October 9 from Mr. Pham to Forum Desk): Due to an unexpected Tokyo supplier audit on October 18, I unfortunately cannot fly to Da Nang. Rather than losing our firm’s seat, please reassign my badge cleanly to our VP of Operations, Ms. Thao Nguyen, at no extra charge as outlined on your portal.'
        }
      ],
      qs: [
        { q: 'According to the webpage, which amenity is NOT included with a Student Pass?', opts:['Main lecture hall access','Printed seat reservation','Daily box lunches','Same-day entry'], ans: 2, expVi: 'Student Pass ghi rõ "lunch excluded" (không bao gồm suất ăn trưa).' },
        { q: 'What extra benefit did Mr. Pham originally pay for?', opts:['Airport helicopter transport','Private roundtables and front-zone seating','Free guest passes for interns','Unlimited cafe vouchers'], ans: 1, expVi: 'Anh đặt gói Executive Pass ($480) bao gồm Speaker Roundtable Luncheons và Priority Front-Zone Seating.' },
        { q: 'Look at both passages. Why is Mr. Pham NOT eligible for a cash refund on October 9?', opts:['He booked on September 28','Only Standard Passes permit refunds','The October 4 full-refund deadline already passed','GreenTech forgot corporate IDs'], ans: 2, expVi: 'Ghép thông tin: hoàn tiền kết thúc hạn chót October 4, trong khi email anh gửi ngày October 9 -> đã quá hạn!' },
        { q: 'How much fee must GreenTech pay to transfer the badge to Ms. Thao Nguyen on October 9?', opts:['$0 (Free)','$20','$110','$190'], ans: 0, expVi: 'Đổi tên đồng nghiệp cùng công ty miễn phí đến tận October 15 ("stay free until October 15").' },
        { q: 'Why did Mr. Pham miss the Da Nang summit?', opts:['Flight strike in Singapore','Urgent Tokyo supplier audit','Severe coastal storm','Family graduation ceremony'], ans: 1, expVi: 'Phải đi kiểm toán nhà cung cấp đột xuất ở Tokyo ("Tokyo supplier audit").' }
      ]
    },
    {
      id: 'p7_05',
      type: 'Double Passage · Job Listing + Candidate E-mail',
      passages: [
        {
          head: 'PASSAGE 1 — CAREERS: NORDIC WIND ENERGY VIETNAM (HIRING ALERT)',
          body: 'Role: Senior Supply-Chain Scheduler (Ho Chi Minh City District 2)\nResponsibilities: Coordinate maritime turbine blade imports, balance regional crane calendars, and reduce port storage demurrage fees.\nMinimum Requirements:\n1) Bachelor’s degree in Logistics, Industrial Engineering, or Economics.\n2) At least 4 years managing heavy-cargo customs clearance in Southeast Asia.\n3) Fluent Vietnamese and English (TOEIC 800+ or equivalent).\n4) Advanced proficiency building SAP ERP schedules and macros.\nCompensation: Highly competitive salary + Year-End Tết bonus + bilingual travel allowance. Apply via careers@nordicwind.example specifying Ref: SC-2027 by May 20.'
        },
        {
          head: 'PASSAGE 2 — APPLICATION COVER EMAIL',
          body: 'Subject: Application Ref: SC-2027 — Quang Huy Tran\nDear Nordic Wind Hiring Panel,\nAs a Marine Logistics graduate from Ho Chi Minh City University of Transport, I am excited to apply for the Senior Supply-Chain Scheduler role. For the past six years at Mekong Freight Systems, I have coordinated oversized turbine components moving through Cat Lai and Cai Mep ports, trimming average dock storage penalties by 34% using automated SAP ERP dashboards that I scripted personally. Holding a TOEIC score of 885 and extensive customs documentation expertise, I am ready immediately following two weeks’ handover notice.\nBest regards,\nQuang Huy Tran'
        }
      ],
      qs: [
        { q: 'What key duty is emphasized in the Nordic Wind job posting?', opts:['Designing coastal wind turbine blades','Cutting port storage penalty charges','Hiring marine tugboat captains','Installing solar residential panels'], ans: 1, expVi: 'Mô tả việc nêu rõ giảm phí lưu bãi cảng ("reduce port storage demurrage fees").' },
        { q: 'Which minimum requirement does Quang Huy Tran exceed significantly?', opts:['Required French language score','Years of Southeast Asian heavy-cargo customs experience','Ten years managing German banks','Certification as an offshore diver'], ans: 1, expVi: 'Yêu cầu tối thiểu 4 năm; anh Trần có tới 6 năm kinh nghiệm điều phối linh kiện siêu trường qua cảng Cát Lái/Cái Mép + TOEIC 885 > 800.' },
        { q: 'When could Mr. Tran begin working if hired?', opts:['Tomorrow morning immediately','After a two-week transition period','Wait until May 20 next year','After finishing university graduation'], ans: 1, expVi: '"ready immediately following two weeks’ handover notice" -> sau 2 tuần bàn giao.' },
        { q: 'What software capability shared by both the listing and candidate matches directly?', opts:['SAP ERP scheduling & automation','AutoCAD 3D bridge drafting','Adobe Premiere video editing','Salesforce healthcare billing'], ans: 0, expVi: 'Cả tin tuyển và CV đều trùng khớp kỹ năng hệ thống SAP ERP.' }
      ]
    },
    {
      id: 'p7_06',
      type: 'Triple Passage · Café Review + Reward Voucher + Customer Feedback',
      passages: [
        {
          head: 'PASSAGE 1 — LOCAL FOOD BLOG FEATURE: GOLDEN LOTUS ARTISAN BAKERY',
          body: 'Opening quietly along Nguyen Hue Lane in March, Golden Lotus Artisan Bakery already earns rave neighborhood praise for crisp sesame sourdough loaves and lightly sweetened pandan cream puffs. Chef Anh Vu trained nine years in Lyon before returning home to blend organic Mekong rice flour into European laminated pastry dough. Tip from regular patrons: stop by on weekday afternoons for tranquil garden window seating, though weekend croissants routinely sell out prior to 10:30 A.M.'
        },
        {
          head: 'PASSAGE 2 — GOLDEN LOTUS GRAND OPENING REWARD VOUCHER',
          body: 'Code: TETSPRING27 | Valid: Tuesdays – Fridays Only (2:00 P.M. – 6:00 P.M.)\nEnjoy ONE Complimentary Iced Lotus Jasmine Tea ($5 value) with any purchase totaling $18 or higher before tax.\nExcludes Saturdays, Sundays, and pre-ordered holiday catering platters. Limit one voucher per dining table per visit.'
        },
        {
          head: 'PASSAGE 3 — ONLINE FEEDBACK MESSAGE FROM CUSTOMER LAN HOANG',
          body: 'Submitted: Friday, April 2 at 4:40 P.M.\nHi Chef Vu & Team! Three coworkers and I stopped in around 3:15 P.M. this afternoon following a long budget audit and ordered six pandan puffs plus two sourdough loaves ($24 total!). Both loaves were wonderfully fragrant. However, our new cashier mistakenly rejected my TETSPRING27 tea voucher, claiming afternoon promos only run before 2:00 P.M. Hope you can clarify policy for your staff—we still loved sitting by the garden glass wall!'
        }
      ],
      qs: [
        { q: 'What makes Golden Lotus’s European pastries uniquely localized?', opts:['Imported French river water','Organic Mekong rice flour blended into laminated dough','Artificial green tea powder','Wooden oven bricks from Italy'], ans: 1, expVi: 'Đoạn 1 nêu Chef Vũ pha trộn bột gạo hữu cơ Đồng bằng sông Cửu Long vào bột bánh ngàn lớp Âu.' },
        { q: 'Look at Passage 1 & 3. Why did Ms. Hoang’s group easily find sunny garden seating?', opts:['Most weekday croissants sold out','They visited on a weekday afternoon around 3:15 P.M.','They reserved VIP catering tables monthly','Rain kept outdoor patio doors locked'], ans: 1, expVi: 'Khớp đoạn 1 (chiều ngày thường chỗ ngồi vườn rất yên tĩnh) và đoạn 3 (họ đến thứ Sáu lúc 3:15 chiều).' },
        { q: 'Why was the cashier WRONG to reject Ms. Hoang’s TETSPRING27 voucher?', opts:['She actually ordered a holiday catering platter','Fridays between 2–6 P.M. and $24 spent qualify under all voucher rules','She arrived with four VIP bakery bloggers','Complimentary tea applies only on Sundays'], ans: 1, expVi: 'Kiểm tra chéo đoạn 2 & 3: Thứ Sáu lúc 3:15 P.M. nằm đúng khung Thứ 3–6 từ 2h–6h chiều, tổng bill $24 > $18 tối thiểu -> đủ chuẩn 100%, thu ngân nhầm!' },
        { q: 'How many free drinks was Ms. Hoang’s table entitled to receive?', opts:['One iced tea','Two iced teas','Four iced teas','None'], ans: 0, expVi: 'Đoạn 2 giới hạn rõ: "ONE Complimentary Iced Lotus Jasmine Tea ... Limit one voucher per dining table per visit".' },
        { q: 'What overall tone does Ms. Hoang express in her feedback?', opts:['Furious and demanding full legal refunds','Polite, appreciative, and constructively pointing out a staff training error','Disappointed in bread freshness','Suspicious of incorrect sales tax rates'], ans: 1, expVi: 'Nhẹ nhàng, vẫn khen bánh thơm và chỗ ngồi đẹp, chỉ góp ý tiệm nhắc lại quy định cho thu ngân mới -> (B).' }
      ]
    }
  ];

  /* ---------- SPEAKING TASKS (ETS Q1–Q11 COMPLETE FLOW) ---------- */
  T.SPEAKING_TASKS = [
    { qNum: 'Q1', type: 'Read Aloud', prep: 45, speak: 45, title: 'Corporate Lobby Safety Announcement', accent: 'US',
      prompt: 'Attention, employees and visiting guests! Beginning Monday morning at seven o’clock, main lobby turnstile scanners will undergo rapid software optimization. Kindly carry your laminated company badge clearly whenever crossing Central Hall, and use Side Courtyard Entrance B if you are pushing rolling conference equipment. Thank you for your patience and continued cooperation.',
      tips: 'Nhấn mạnh động từ "undergo", ngắt nhẹ ở dấu phẩy sau "Central Hall", đọc rõ cuối câu "cooperation" xuống giọng.' },
    { qNum: 'Q2', type: 'Read Aloud', prep: 45, speak: 45, title: 'Podcast Tech Segment Intro', accent: 'UK',
      prompt: 'Welcome back to Pacific Business Weekly! Coming up right after our sponsor break, clean-energy architect David Sato walks us through how rooftop battery storage is transforming urban supermarkets—slashing evening peak electrical bills while keeping frozen aisles cool through coastal storms. Stay right where you are!',
      tips: 'Giữ ngữ điệu hào hứng kiểu phát thanh viên, lên giọng nhẹ ở liệt kê và nhấn mạnh "transforming", "slashing".' },
    { qNum: 'Q3', type: 'Describe a Picture', prep: 45, speak: 30, title: 'Conference Chart Presentation', svg: 'conf_presenter',
      prompt: 'Hãy miêu tả bức ảnh phòng họp trên trong 30 giây theo cấu trúc 4 câu: Bối cảnh -> Chủ thể (is pointing at...) -> Chi tiết xung quanh -> Không khí chung.',
      sample: 'This picture shows a bright office meeting room where four colleagues are gathered. On the left, a woman in a dark navy suit is standing and pointing toward bar charts on a wall display while addressing teammates seated around a wooden table. Laptops and a coffee cup rest on the table. Everyone seems focused and engaged in the discussion.' },
    { qNum: 'Q4', type: 'Describe a Picture', prep: 45, speak: 30, title: 'Architects Reviewing Blueprints', svg: 'architect_blueprints',
      prompt: 'Miêu tả cảnh hai kỹ sư xem bản vẽ trong 30 giây. Chú ý chi tiết trang phục (hard hat, shirt) và hành động chỉ tay lên mặt bàn.',
      sample: 'This photograph captures two construction engineers leaning over large rolled architectural blueprints spread across a wooden table. One man on the left wearing a white hard hat and dark suit is pointing toward details on the diagram, while a colleague across from him points as well. The environment looks collaborative and detail-oriented.' },
    { qNum: 'Q5', type: 'Respond to Questions', prep: 3, speak: 15, title: 'Workstation Preference (3s prep)', accent: 'US',
      prompt: 'Imagine an architectural survey is interviewing city commuters. Where do you most often buy your morning coffee or breakfast on weekdays, and why?',
      sample: 'On busy weekday mornings, I usually grab iced coffee from a small bakery stand right outside my subway station because service takes less than two minutes and it stays conveniently on my daily walking route.' },
    { qNum: 'Q6', type: 'Respond to Questions', prep: 3, speak: 15, title: 'Shopping Habit Follow-up (3s prep)', accent: 'UK',
      prompt: 'How important is packaging recyclability when you order everyday household items online?',
      sample: 'Recyclable packaging is very important to me whenever I shop online. I intentionally choose retailers that ship inside cardboard rather than foam plastic because it minimizes household trash every week.' },
    { qNum: 'Q7', type: 'Respond to Questions', prep: 3, speak: 30, title: 'Extended Survey Opinion (3s prep · 30s)', accent: 'US',
      prompt: 'Would you rather attend an industry trade conference in person or stream all keynote sessions remotely from home? Explain two specific reasons.',
      sample: 'I definitely prefer attending trade conferences in person whenever possible. First, hallway coffee breaks lead to spontaneous face-to-face networking with clients and peers that video chat rooms simply cannot match. Second, hands-on booth demonstrations let me test new hardware directly and ask engineers tough practical questions immediately. That is why in-person summits deliver far higher career value.' },
    { qNum: 'Q8', type: 'Respond Using Info Provided', prep: 45, speak: 15, title: 'Schedule Check (Read Table First)', accent: 'US',
      graphic: { title: 'FPT INNOVATION DAY SCHEDULE — OCT 22', cols: ['Time', 'Session & Speaker', 'Location'], rows: [['09:00–10:15','AI Search Keynote · Dr. Hoang','Grand Hall A'],['10:30–11:45','Cloud Security Lab · Ms. Mai (FULL)','Lab Room 202'],['13:30–15:00','Product UX Critique · Mr. Liam* (*Moved to Studio 5)','Studio 5'],['15:15–16:30','Startup Career Fair (Free Entry)','Atrium Lobby']] },
      prompt: 'Hello! I’m planning to attend FPT Innovation Day on October 22. Could you tell me what time Dr. Hoang’s morning keynote finishes and where it is held?',
      sample: 'Dr. Hoang’s AI Search keynote begins at 9:00 A.M. and concludes at 10:15 A.M. inside Grand Hall A.' },
    { qNum: 'Q9', type: 'Respond Using Info Provided', prep: 3, speak: 15, title: 'Availability Check', accent: 'UK',
      graphic: { title: 'FPT INNOVATION DAY SCHEDULE — OCT 22', cols: ['Time', 'Session & Speaker', 'Location'], rows: [['09:00–10:15','AI Search Keynote · Dr. Hoang','Grand Hall A'],['10:30–11:45','Cloud Security Lab · Ms. Mai (FULL)','Lab Room 202'],['13:30–15:00','Product UX Critique · Mr. Liam* (*Moved to Studio 5)','Studio 5'],['15:15–16:30','Startup Career Fair (Free Entry)','Atrium Lobby']] },
      prompt: 'I missed registering last week. Can I still join Ms. Mai’s 10:30 Cloud Security Lab or attend the afternoon career fair without paying?',
      sample: 'Unfortunately, Ms. Mai’s 10:30 Cloud Security Lab is already completely full. However, the afternoon Startup Career Fair from 3:15 to 4:30 P.M. in the Atrium Lobby offers free entry!' },
    { qNum: 'Q10', type: 'Respond Using Info Provided (Heard Twice!)', prep: 3, speak: 30, title: 'Correction Prompt (2x Replay Simulation)', accent: 'US',
      graphic: { title: 'FPT INNOVATION DAY SCHEDULE — OCT 22', cols: ['Time', 'Session & Speaker', 'Location'], rows: [['09:00–10:15','AI Search Keynote · Dr. Hoang','Grand Hall A'],['10:30–11:45','Cloud Security Lab · Ms. Mai (FULL)','Lab Room 202'],['13:30–15:00','Product UX Critique · Mr. Liam* (*Moved to Studio 5)','Studio 5'],['15:15–16:30','Startup Career Fair (Free Entry)','Atrium Lobby']] },
      prompt: 'Great, my coworker told me Mr. Liam’s UX Critique session starts at 2:00 P.M. in Lab Room 202, right?',
      sample: 'Actually, I need to clarify two details about that schedule. Mr. Liam’s Product UX Critique session starts earlier at 1:30 P.M.—lasting until 3:00 P.M.—and it has been moved to Studio 5 rather than Lab Room 202.' },
    { qNum: 'Q11', type: 'Express an Opinion', prep: 45, speak: 60, title: 'Corporate Flexible Working Policy', accent: 'US',
      prompt: 'Do you agree or disagree that allowing employees flexible start times (e.g., 7:30 A.M. or 10:00 A.M.) improves overall company productivity? Give specific reasons and examples to support your opinion.',
      sample: 'I strongly agree that letting employees choose flexible start times boosts overall company productivity significantly. First, every worker has distinct energy rhythms and family routines. Early risers accomplish complex analytical tasks cleanly at 7:30 A.M. in quiet halls, whereas staff dropping kids at school arrive calm and stress-free at ten instead of fighting rush-hour traffic exhaustion. Second, staggered schedules naturally stretch customer support and cross-time-zone team handovers across longer daily windows without forcing expensive overtime pay. At our technology studio, adopting core hours from 10 to 3 while flexing start times noticeably lifted on-time sprint delivery. Therefore, flexible scheduling benefits both workers and firm results.' }
  ];

  /* ---------- WRITING TASKS (ETS Q1–Q8 INTERACTIVE WORKBENCH) ---------- */
  T.WRITING_TASKS = [
    { qNum: 'Q1', type: 'Picture Sentence (2 Keywords)', minutes: 2, svg: 'library_reading', kw: ['woman', 'beside'],
      prompt: 'Viết ĐÚNG 1 câu hoàn chỉnh miêu tả ảnh sử dụng cả hai từ: "woman" và "beside".',
      sample: 'A woman is typing on her laptop at a desk beside tall bookshelves filled with books.' },
    { qNum: 'Q2', type: 'Picture Sentence (2 Keywords)', minutes: 2, svg: 'station_boarding', kw: ['suitcase', 'along'],
      prompt: 'Viết 1 câu chuẩn ngữ pháp miêu tả bức ảnh với từ khóa: "suitcase" và "along".',
      sample: 'A traveler is pulling a red wheeled suitcase along the concrete train station platform.' },
    { qNum: 'Q3', type: 'Picture Sentence (2 Keywords)', minutes: 2, svg: 'tech_inspect', kw: ['helmet', 'examine'],
      prompt: 'Viết 1 câu miêu tả bức ảnh sử dụng: "helmet" và "examine" (có thể chia -ing/-s).',
      sample: 'A technician wearing a yellow safety helmet is examining an open electrical control cabinet.' },
    { qNum: 'Q4', type: 'Picture Sentence (2 Keywords)', minutes: 2, svg: 'patio_dining', kw: ['umbrella', 'storefront'],
      prompt: 'Viết 1 câu miêu tả bức ảnh tĩnh với: "umbrella" và "storefront".',
      sample: 'Several patio tables shaded by a striped umbrella sit outside a cozy cafe storefront.' },
    { qNum: 'Q5', type: 'Picture Sentence (2 Keywords)', minutes: 2, svg: 'lab_equipment', kw: ['goggles', 'adjust'],
      prompt: 'Viết 1 câu miêu tả nhà nghiên cứu sử dụng: "goggles" và "adjust".',
      sample: 'A scientist wearing safety goggles and a white coat is carefully adjusting a microscope.' },
    { qNum: 'Q6', type: 'Email Response (50–120w)', minutes: 10, kw: ['confirm','upgrade','arrive'],
      title: 'Respond to Conference Hall Booking Inquiry',
      inbox: 'From: claire.reyes@zenithbio.com | Subject: Seminar Hall Availability Next Friday\n"Hello Horizon Events Team, We need an executive seminar space for 80 biologists next Friday (1:00–5:00 P.M.), including dual HD projectors and coffee snacks. Could you confirm availability, share any optional catering upgrade, and let us know what detail you need from us?"',
      prompt: 'Đóng vai Nhân viên điều phối Horizon Events. Viết Email trả lời gồm 3 nhiệm vụ: (1) Xác nhận phòng trống + thiết bị sẵn có; (2) Đề xuất 1 lựa chọn nâng cấp tiệc trà; (3) Đặt 1 câu hỏi cần xác nhận thời gian đến set up.',
      sample: T.SW_TEMPLATES.writing[1].modelAnswer },
    { qNum: 'Q7', type: 'Email Response (50–120w)', minutes: 10, kw: ['apologize','replacement','receipt'],
      title: 'Respond to Damaged Office Chair Order',
      inbox: 'From: ken.morita@apexarch.jp | Subject: Order #AF-4402 Damaged Armrest\n"To Customer Support: Yesterday my studio received five ergonomic desk chairs, yet Box #3 arrived with a cracked left armrest and missing caster bolts. Please explain how quickly you can resolve this issue and what documentation I should attach."',
      prompt: 'Đóng vai Chuyên viên Hậu mãi. Trả lời gồm: (1) Xin lỗi + đồng ý đổi mới miễn phí/giao ngay linh kiện trong 48h; (2) Nêu 2 thông tin khách cần gửi (ảnh vết nứt + mã hóa đơn/serial); (3) Tặng kèm phiếu ưu đãi cho bất tiện.',
      sample: 'Dear Mr. Morita,\n\nPlease accept our sincere apologies that Chair Box #3 from Order #AF-4402 arrived with a cracked armrest and missing caster hardware. Your studio’s comfort is our top priority.\n\nWe have already queued an express overnight courier dispatch carrying a brand-new replacement armchair and bolt set, which will arrive at your office within forty-eight business hours at zero extra cost. To close our warehouse carrier claim, could you kindly reply with two clear photos of the damaged armrest alongside a scan of your delivery packing slip? As a gesture of goodwill, please enjoy promo code APEX15 toward any future desk accessories.\n\nSincerely,\nLinh Pham\nCustomer Care Specialist' },
    { qNum: 'Q8', type: 'Opinion Essay (~300+w)', minutes: 30, kw: ['promote','experience','long-term'],
      title: 'Internal Promotion vs External Executive Hiring',
      prompt: T.SW_TEMPLATES.writing[2].modelPrompt,
      sample: T.SW_TEMPLATES.writing[2].modelAnswer }
  ];
})(window);
