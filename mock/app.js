const app = document.getElementById("app");
const fixedToday = new Date("2026-05-24T00:00:00+09:00");

const state = {
  session: null,
  adminRole: "clinic_admin",
  adminView: "dashboard",
  patientView: "patientDashboard",
  selectedInventoryId: "INV-001",
  selectedPatientId: "PAT-001",
  selectedAppointmentId: "APT-001",
  selectedPrescriptionId: "RX-001",
  appointmentStatusFilter: "all",
  appointmentSearch: "",
  demoPlan: "online",
  videoRoomStatus: "患者待機中",
  videoPatientJoined: true,
  videoClinicJoined: false,
  toast: "",
};

const data = {
  clinic: {
    id: "CL-001",
    name: "青葉オンラインクリニック",
    address: "東京都港区南青山1-2-3",
    phone: "03-0000-1234",
    email: "ops@aoba-clinic.example",
    openingHours: "月-金 9:00-18:00 / 土 9:00-13:00",
  },
  doctors: [
    { id: "DOC-001", name: "佐伯 美咲", specialties: "皮膚科・自由診療" },
    { id: "DOC-002", name: "高橋 亮", specialties: "内科・オンライン診療" },
  ],
  patients: [
    {
      id: "PAT-001",
      userId: "USR-P001",
      name: "山田 花子",
      kana: "ヤマダ ハナコ",
      birthdate: "1992-04-12",
      gender: "女性",
      phone: "090-1234-5678",
      email: "hanako@example.com",
      postalCode: "150-0001",
      address: "東京都渋谷区神宮前1-1-1",
      insuranceType: "自由診療",
      identityStatus: "確認済み",
      consentStatus: "同意済み",
      memo: "配送は平日夜間希望",
    },
    {
      id: "PAT-002",
      userId: "USR-P002",
      name: "鈴木 健太",
      kana: "スズキ ケンタ",
      birthdate: "1984-11-08",
      gender: "男性",
      phone: "080-2222-3333",
      email: "kenta@example.com",
      postalCode: "160-0022",
      address: "東京都新宿区新宿2-2-2",
      insuranceType: "保険診療",
      identityStatus: "未確認",
      consentStatus: "未同意",
      memo: "初回オンライン診療",
    },
    {
      id: "PAT-003",
      userId: "USR-P003",
      name: "田中 彩",
      kana: "タナカ アヤ",
      birthdate: "1998-07-30",
      gender: "女性",
      phone: "070-4567-8910",
      email: "aya@example.com",
      postalCode: "220-0005",
      address: "神奈川県横浜市西区南幸3-3-3",
      insuranceType: "自由診療",
      identityStatus: "確認済み",
      consentStatus: "同意済み",
      memo: "サプリ定期希望",
    },
  ],
  menus: [
    {
      id: "MENU-001",
      name: "美容皮膚オンライン相談",
      type: "自由診療",
      duration: 20,
      price: 3300,
      note: "肌状態の確認とホームケア相談",
    },
    {
      id: "MENU-002",
      name: "内科再診",
      type: "保険診療",
      duration: 15,
      price: 1200,
      note: "継続治療中の再診向け",
    },
    {
      id: "MENU-003",
      name: "サプリ・物販相談",
      type: "自由診療",
      duration: 15,
      price: 1100,
      note: "購入前相談と受け取り方法の確認",
    },
  ],
  inventory: [
    {
      id: "INV-001",
      name: "アゼライン酸クリーム 15%",
      itemType: "医薬品",
      category: "外用薬",
      sku: "MED-AZA-15",
      jan: "4900000000011",
      manufacturer: "Aoba Pharma",
      supplier: "東京医療卸",
      currentStock: 18,
      minimumStock: 20,
      unit: "本",
      lotNumber: "AZ2604A",
      expirationDate: "2026-06-18",
      storageLocation: "薬品棚 A-2",
      costPrice: 980,
      sellingPrice: 1980,
      taxType: "課税",
      active: true,
      memo: "冷暗所保管",
    },
    {
      id: "INV-002",
      name: "ビタミンCサプリ 60錠",
      itemType: "サプリメント",
      category: "美容サプリ",
      sku: "SUP-VC-60",
      jan: "4900000000028",
      manufacturer: "Nutribase",
      supplier: "ヘルスケア商事",
      currentStock: 72,
      minimumStock: 30,
      unit: "袋",
      lotNumber: "VC2602B",
      expirationDate: "2027-02-10",
      storageLocation: "物販棚 B-1",
      costPrice: 620,
      sellingPrice: 1980,
      taxType: "軽減税率",
      active: true,
      memo: "オンライン配送対象",
    },
    {
      id: "INV-003",
      name: "採血キット",
      itemType: "医療資材",
      category: "検査資材",
      sku: "MAT-BLD-01",
      jan: "4900000000035",
      manufacturer: "MedKit Lab",
      supplier: "関東メディカル",
      currentStock: 8,
      minimumStock: 10,
      unit: "セット",
      lotNumber: "BK2601C",
      expirationDate: "2026-05-20",
      storageLocation: "資材棚 C-3",
      costPrice: 410,
      sellingPrice: 0,
      taxType: "課税",
      active: true,
      memo: "期限切れロットは使用不可",
    },
    {
      id: "INV-004",
      name: "保湿ジェル 100g",
      itemType: "化粧品/物販商品",
      category: "スキンケア",
      sku: "COS-GEL-100",
      jan: "4900000000042",
      manufacturer: "Aoba Beauty",
      supplier: "美容卸ネット",
      currentStock: 44,
      minimumStock: 15,
      unit: "個",
      lotNumber: "G2605D",
      expirationDate: "2026-12-01",
      storageLocation: "物販棚 B-2",
      costPrice: 770,
      sellingPrice: 2420,
      taxType: "課税",
      active: true,
      memo: "来院受け取り対応",
    },
  ],
  appointments: [
    {
      id: "APT-001",
      patientId: "PAT-001",
      doctorId: "DOC-001",
      menuId: "MENU-001",
      date: "2026-05-24",
      startTime: "10:30",
      endTime: "10:50",
      status: "診療待ち",
      videoUrl: "https://meet.example/aoba-001",
      adminMemo: "本人確認済み。問診確認待ち",
      patientMessage: "開始5分前に入室してください。",
    },
    {
      id: "APT-002",
      patientId: "PAT-002",
      doctorId: "DOC-002",
      menuId: "MENU-002",
      date: "2026-05-24",
      startTime: "14:00",
      endTime: "14:15",
      status: "問診未回答",
      videoUrl: "https://meet.example/aoba-002",
      adminMemo: "保険証画像の確認が必要",
      patientMessage: "問診の回答をお願いします。",
    },
    {
      id: "APT-003",
      patientId: "PAT-003",
      doctorId: "DOC-001",
      menuId: "MENU-003",
      date: "2026-05-25",
      startTime: "11:00",
      endTime: "11:15",
      status: "処方確定",
      videoUrl: "https://meet.example/aoba-003",
      adminMemo: "発送先住所確認済み",
      patientMessage: "決済完了後に発送準備へ進みます。",
    },
  ],
  questionnaireResponses: [
    {
      id: "QRS-001",
      appointmentId: "APT-001",
      patientId: "PAT-001",
      submittedAt: "2026-05-23 21:14",
      status: "未確認",
      answers: [
        { question: "現在の悩み", answer: "毛穴のざらつきと赤みが気になる" },
        { question: "既往歴", answer: "特になし" },
        { question: "同意確認", answer: "オンライン診療の注意事項に同意" },
      ],
      doctorMemo: "外用薬候補は医師判断で確認。刺激感の説明が必要。",
    },
    {
      id: "QRS-002",
      appointmentId: "APT-002",
      patientId: "PAT-002",
      submittedAt: "",
      status: "未回答",
      answers: [],
      doctorMemo: "",
    },
    {
      id: "QRS-003",
      appointmentId: "APT-003",
      patientId: "PAT-003",
      submittedAt: "2026-05-24 08:05",
      status: "確認済み",
      answers: [
        { question: "購入希望", answer: "ビタミンCサプリと保湿ジェル" },
        { question: "受け取り方法", answer: "配送希望" },
      ],
      doctorMemo: "物販相談。診断を伴わない案内のみ。",
    },
  ],
  consultations: [
    {
      id: "CON-001",
      appointmentId: "APT-001",
      patientId: "PAT-001",
      doctorId: "DOC-001",
      doctorNote: "肌状態を画面で確認。赤みが強い場合は刺激性の外用を避ける。",
      resultNote: "",
      faceToFaceRequired: false,
      status: "診療待ち",
      nextMemo: "2週間後に経過確認",
    },
    {
      id: "CON-003",
      appointmentId: "APT-003",
      patientId: "PAT-003",
      doctorId: "DOC-001",
      doctorNote: "物販相談。医療判断なし。",
      resultNote: "希望商品と配送先を確認。",
      faceToFaceRequired: false,
      status: "診療完了",
      nextMemo: "必要時に再相談",
    },
  ],
  prescriptions: [
    {
      id: "RX-001",
      appointmentId: "APT-001",
      patientId: "PAT-001",
      doctorId: "DOC-001",
      status: "医師確認中",
      doctorNote: "処方判断は診療時に確定",
      paymentStatus: "未請求",
      deliveryMethod: "配送",
      shippingStatus: "未処理",
      trackingNumber: "",
      pickupStatus: "-",
      patientMessage: "診療後に案内します。",
      items: [
        { inventoryItemId: "INV-001", lotId: "AZ2604A", quantity: 1, unitPrice: 1980, stockReserved: false },
      ],
    },
    {
      id: "RX-003",
      appointmentId: "APT-003",
      patientId: "PAT-003",
      doctorId: "DOC-001",
      status: "処方確定",
      doctorNote: "物販購入。処方ではなく商品販売。",
      paymentStatus: "決済待ち",
      deliveryMethod: "配送",
      shippingStatus: "発送待ち",
      trackingNumber: "",
      pickupStatus: "-",
      patientMessage: "決済完了後に発送準備へ進みます。",
      items: [
        { inventoryItemId: "INV-002", lotId: "VC2602B", quantity: 1, unitPrice: 1980, stockReserved: true },
        { inventoryItemId: "INV-004", lotId: "G2605D", quantity: 1, unitPrice: 2420, stockReserved: true },
      ],
    },
  ],
  transactions: [
    { id: "TRX-001", itemId: "INV-002", type: "reserved", quantity: 1, actor: "佐伯 美咲", memo: "APT-003 に引当", createdAt: "2026-05-24 09:05" },
    { id: "TRX-002", itemId: "INV-004", type: "reserved", quantity: 1, actor: "佐伯 美咲", memo: "APT-003 に引当", createdAt: "2026-05-24 09:05" },
    { id: "TRX-003", itemId: "INV-001", type: "stock_out", quantity: 2, actor: "受付スタッフ", memo: "前日発送分", createdAt: "2026-05-23 17:40" },
  ],
  payments: [
    { appointmentId: "APT-001", patientId: "PAT-001", amount: 3300, status: "未請求", method: "クレジットカード", methodStatus: "カード登録済み", paidAt: "" },
    { appointmentId: "APT-003", patientId: "PAT-003", amount: 5500, status: "決済待ち", method: "銀行振込", methodStatus: "未登録", paidAt: "" },
  ],
  notifications: [
    { patientId: "PAT-001", title: "本日のオンライン診療", message: "10:30開始予定です。", read: false },
    { patientId: "PAT-001", title: "問診回答を受け付けました", message: "医師確認後に診療へ進みます。", read: true },
  ],
  auditLogs: [
    { id: "LOG-001", user: "受付スタッフ", action: "閲覧", entity: "Patients", target: "PAT-001", summary: "患者詳細を表示", createdAt: "2026-05-24 09:30" },
    { id: "LOG-002", user: "佐伯 美咲", action: "編集", entity: "QuestionnaireResponses", target: "QRS-001", summary: "医師メモを更新", createdAt: "2026-05-24 09:42" },
    { id: "LOG-003", user: "clinic_admin", action: "作成", entity: "InventoryTransactions", target: "TRX-001", summary: "在庫引当を記録", createdAt: "2026-05-24 09:05" },
  ],
};

const adminNav = [
  { id: "dashboard", label: "本日の業務", icon: "D" },
  { id: "consultation", label: "診療詳細", icon: "M" },
  { id: "patients", label: "患者管理", icon: "P" },
  { id: "appointments", label: "予約管理", icon: "A" },
  { id: "questionnaire", label: "問診確認", icon: "Q" },
  { id: "inventory", label: "在庫・発送", icon: "I", addon: "B" },
  { id: "prescriptions", label: "処方/商品", icon: "R", addon: "B" },
  { id: "followup", label: "LINEフォロー", icon: "F", addon: "C" },
  { id: "insurance", label: "保険診療連携", icon: "A", addon: "A" },
  { id: "settings", label: "診療設定", icon: "S" },
  { id: "audit", label: "監査ログ", icon: "L" },
];

const patientNav = [
  { id: "patientDashboard", label: "ホーム", icon: "H" },
  { id: "patientQuestionnaire", label: "問診", icon: "Q" },
  { id: "patientRoom", label: "診療ルーム", icon: "V" },
  { id: "patientOrders", label: "支払い", icon: "R" },
  { id: "mypage", label: "マイページ", icon: "P" },
];

const roleLabels = {
  super_admin: "super_admin",
  clinic_admin: "clinic_admin",
  doctor: "doctor",
  staff: "staff",
  patient: "patient",
};

const demoPlans = {
  online: {
    label: "オンライン診療MVP",
    addons: [],
    note: "既存HP、Web予約、LINE、決済を置き換えず、問診、診療ルーム、診療メモ、支払い状態から小さく始める。",
  },
  insurance: {
    label: "保険診療",
    addons: ["A"],
    note: "A 保険診療連携を追加。電子処方箋や保険資格確認の接続余地を見る。",
  },
  free: {
    label: "自由診療",
    addons: ["B", "C"],
    note: "B 在庫・物販・発送管理 + C LINEフォロー/再診促進。ClinicFlowの主力想定。",
  },
  full: {
    label: "全部入り",
    addons: ["A", "B", "C", "D"],
    note: "A〜Dを同じ画面に載せたデモ。実契約では必要なものだけ有効化する。",
  },
};

const statusColors = {
  予約済み: "blue",
  問診未回答: "amber",
  問診回答済み: "blue",
  診療待ち: "amber",
  診療中: "blue",
  患者待機中: "amber",
  接続前: "gray",
  診療後: "green",
  医師確認中: "violet",
  処方確定: "green",
  決済待ち: "amber",
  発送待ち: "amber",
  カード登録済み: "green",
  登録済み: "green",
  未登録: "red",
  与信確認済み: "green",
  完了: "green",
  キャンセル: "gray",
  対面診療へ切替: "red",
  未確認: "amber",
  確認済み: "green",
  未回答: "red",
  未処理: "gray",
  在庫引当済み: "green",
  在庫不足: "red",
  発送準備中: "blue",
  発送済み: "green",
  来院受け取り待ち: "amber",
  受け渡し完了: "green",
  未請求: "gray",
  決済済み: "green",
  期限切れ: "red",
  期限間近: "amber",
  最低在庫以下: "amber",
  有効: "green",
};

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function yen(value) {
  return new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(value);
}

function badge(label) {
  const color = statusColors[label] || "gray";
  return `<span class="badge ${color}">${esc(label)}</span>`;
}

function getPatient(id) {
  return data.patients.find((patient) => patient.id === id);
}

function getDoctor(id) {
  return data.doctors.find((doctor) => doctor.id === id);
}

function getMenu(id) {
  return data.menus.find((menu) => menu.id === id);
}

function getInventory(id) {
  return data.inventory.find((item) => item.id === id);
}

function getAppointment(id) {
  return data.appointments.find((appointment) => appointment.id === id);
}

function getQuestionnaireByAppointment(id) {
  return data.questionnaireResponses.find((response) => response.appointmentId === id);
}

function getConsultationByAppointment(id) {
  return data.consultations.find((record) => record.appointmentId === id);
}

function getPrescription(id) {
  return data.prescriptions.find((prescription) => prescription.id === id);
}

function getPrescriptionByAppointment(id) {
  return data.prescriptions.find((prescription) => prescription.appointmentId === id);
}

function getPaymentByAppointment(id) {
  return data.payments.find((payment) => payment.appointmentId === id);
}

function paymentMethodStatus(payment) {
  if (!payment) return "未登録";
  return payment.methodStatus || (payment.method ? "登録済み" : "未登録");
}

function daysUntil(dateText) {
  const target = new Date(`${dateText}T00:00:00+09:00`);
  return Math.ceil((target.getTime() - fixedToday.getTime()) / 86400000);
}

function expiryBadge(item) {
  const days = daysUntil(item.expirationDate);
  if (days < 0) return badge("期限切れ");
  if (days <= 30) return badge("期限間近");
  return badge("有効");
}

function stockStatusLabel(item) {
  if (item.currentStock <= 0) return "在庫不足";
  if (item.currentStock <= item.minimumStock) return "最低在庫以下";
  return "有効";
}

function stockBadge(item) {
  return badge(stockStatusLabel(item));
}

function canEditInventory() {
  return ["super_admin", "clinic_admin", "staff"].includes(state.adminRole);
}

function canSeeMedicalNote() {
  return ["super_admin", "clinic_admin", "doctor"].includes(state.adminRole);
}

function canMedicalAction() {
  return ["super_admin", "clinic_admin", "doctor"].includes(state.adminRole);
}

function canShippingAction() {
  return ["super_admin", "clinic_admin", "staff"].includes(state.adminRole);
}

function activePlan() {
  return demoPlans[state.demoPlan] || demoPlans.online;
}

function hasAddon(addon) {
  return activePlan().addons.includes(addon);
}

function renderAddonBadge(addon, label) {
  const active = hasAddon(addon);
  return `<span class="addon-chip ${active ? "active" : ""}"><strong>${esc(addon)}</strong>${esc(label)}</span>`;
}

function renderPlanToggle() {
  return `
    <div class="plan-switcher" aria-label="表示プラン切り替え">
      ${Object.entries(demoPlans)
        .map(
          ([id, plan]) => `
            <button class="${state.demoPlan === id ? "active" : ""}" data-action="set-demo-plan" data-plan="${id}">
              <span>${esc(plan.label)}</span>
              <small>${plan.addons.length ? `${plan.addons.length}拡張` : "基本のみ"}</small>
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderAddonPanel(addon, title, subtitle, body) {
  const active = hasAddon(addon);
  if (!active) return "";
  return `
    <section class="panel addon-panel ${active ? "enabled" : "locked"}">
      <div class="panel-header">
        <div>
          <h2>${esc(title)}</h2>
          <p>${esc(subtitle)}</p>
        </div>
        <span class="addon-state">${active ? "表示中" : "未契約では非表示"}</span>
      </div>
      <div class="panel-body">
        ${active ? body : `<div class="locked-note">このパネルは共通画面に組み込まれています。現在のプランでは業務画面から外れ、契約後に同じ位置へ表示されます。</div>`}
      </div>
    </section>
  `;
}

function visibleAdminNav() {
  return adminNav.filter((item) => !item.addon || hasAddon(item.addon));
}

function nowLabel() {
  return "2026-05-24 " + new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
}

function addAudit(action, entity, target, summary) {
  data.auditLogs.unshift({
    id: `LOG-${String(data.auditLogs.length + 1).padStart(3, "0")}`,
    user: roleLabels[state.adminRole] || "system",
    action,
    entity,
    target,
    summary,
    createdAt: nowLabel(),
  });
}

function setToast(message) {
  state.toast = message;
}

function renderLogin() {
  return `
    <main class="login-page">
      <section class="login-board" aria-label="ログイン">
        <div class="brand-panel">
          <div class="brand-mark">CF</div>
          <p class="eyebrow">ClinicFlow MVP</p>
          <h1>オンライン診療の前後を一つの流れで追う</h1>
          <p>
            小規模クリニックの診療予定、問診、診療ルーム、医師メモ、支払い状態をまとめて確認する検証用MVPです。
          </p>
          <div class="alert-list">
            <div class="alert-row warn">
              <span class="alert-dot"></span>
              <div><strong>医療判断は手動</strong><br><span class="muted">診断や処方の自動提案は行いません。</span></div>
            </div>
            <div class="alert-row">
              <span class="alert-dot"></span>
              <div><strong>ダミーデータ入り</strong><br><span class="muted">画面遷移と業務フローの確認用です。</span></div>
            </div>
          </div>
        </div>
        <div class="login-panel">
          <p class="eyebrow">ログイン</p>
          <h2>確認する画面を選択</h2>
          <p>管理側はログイン後に clinic_admin / doctor / staff / super_admin を切り替えられます。</p>
          <div class="login-list">
            <button class="login-option" data-action="login-admin">
              <span><strong>管理者ログイン</strong><span>本日の業務、問診、診療詳細、支払い状態を確認</span></span>
              <span aria-hidden="true">+</span>
            </button>
            <button class="login-option" data-action="login-patient">
              <span><strong>患者ログイン</strong><span>診療予定、問診、診療ルーム、支払い履歴を確認</span></span>
              <span aria-hidden="true">+</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderAdminShell() {
  const nav = visibleAdminNav();
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="side-brand">
          <div class="brand-mark">CF</div>
          <div>
            <strong>ClinicFlow</strong>
            <span>${esc(data.clinic.name)}</span>
          </div>
        </div>
        <nav class="nav-group" aria-label="管理メニュー">
          ${nav
            .map(
              (item) => `
                <button class="nav-button ${state.adminView === item.id ? "active" : ""}" data-action="admin-view" data-view="${item.id}">
                  <span class="nav-icon">${item.icon}</span>
                  <span>${item.label}</span>
                </button>
              `,
            )
            .join("")}
        </nav>
        <div class="side-note">
          現在の権限: <strong>${esc(state.adminRole)}</strong><br>
          clinic_id: ${esc(data.clinic.id)}
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div>
            <strong>${esc(data.clinic.name)}</strong><br>
            <span class="muted">${esc(data.clinic.openingHours)}</span>
          </div>
          <div class="topbar-actions">
            <div class="role-tabs" aria-label="ロール切り替え">
              ${["clinic_admin", "doctor", "staff", "super_admin"]
                .map(
                  (role) => `
                    <button class="${state.adminRole === role ? "active" : ""}" data-action="set-admin-role" data-role="${role}">
                      ${role}
                    </button>
                  `,
                )
                .join("")}
            </div>
            <button class="ghost-button" data-action="logout">ログアウト</button>
          </div>
        </header>
        <section class="content">
          ${renderAdminView()}
        </section>
      </main>
    </div>
  `;
}

function renderAdminView() {
  const views = {
    dashboard: renderDashboard,
    inventory: renderInventory,
    patients: renderPatients,
    appointments: renderAppointments,
    questionnaire: renderQuestionnaire,
    consultation: renderConsultation,
    prescriptions: renderPrescriptions,
    followup: renderFollowup,
    insurance: renderInsuranceLink,
    settings: renderClinicSettings,
    audit: renderAudit,
  };
  const allowed = visibleAdminNav().some((item) => item.id === state.adminView);
  const view = allowed ? state.adminView : "dashboard";
  return (views[view] || renderDashboard)();
}

function renderViewTitle(title, subtitle, action = "") {
  return `
    <div class="view-title">
      <div>
        <h1>${esc(title)}</h1>
        <p>${esc(subtitle)}</p>
      </div>
      ${action}
    </div>
    ${state.toast ? `<div class="message">${esc(state.toast)}</div>` : ""}
  `;
}

function renderDashboard() {
  const hasInventoryShipping = hasAddon("B");
  const hasFollowup = hasAddon("C");
  const todayAppointments = data.appointments.filter((appointment) => appointment.date === "2026-05-24");
  const pendingQuestionnaires = data.questionnaireResponses.filter((response) => response.status === "未確認" || response.status === "未回答");
  const waitingVisits = data.appointments.filter((appointment) => ["診療待ち", "診療中", "医師確認中"].includes(appointment.status));
  const shippingQueue = data.prescriptions.filter((prescription) => ["処方確定", "在庫引当済み", "発送待ち"].includes(prescription.status) || ["発送待ち", "未処理"].includes(prescription.shippingStatus));
  const stockAlerts = data.inventory.filter((item) => item.currentStock <= item.minimumStock);
  const expiryAlerts = data.inventory.filter((item) => daysUntil(item.expirationDate) <= 30);
  const unpaid = data.payments.filter((payment) => payment.status !== "決済済み");
  const missingPaymentMethod = todayAppointments.filter((appointment) => paymentMethodStatus(getPaymentByAppointment(appointment.id)) !== "カード登録済み");

  return `
    ${renderViewTitle("本日の業務", `今日対応すべき予約、問診、診療${hasInventoryShipping ? "、在庫・発送" : ""}${hasFollowup ? "、LINEフォロー" : ""}を確認します。`)}
    <div class="kpi-grid">
      ${renderKpi("本日の予約", todayAppointments.length, "オンライン診療枠")}
      ${renderKpi("未対応問診", pendingQuestionnaires.length, "未回答を含む")}
      ${renderKpi("カード未登録", missingPaymentMethod.length, "診療前に確認")}
      ${renderKpi("診療待ち", waitingVisits.length, "医師確認中まで")}
      ${hasInventoryShipping ? renderKpi("処方/発送待ち", shippingQueue.length, "手動ステータス管理") : ""}
      ${hasInventoryShipping ? renderKpi("在庫アラート", stockAlerts.length, "最低在庫以下") : ""}
      ${hasInventoryShipping ? renderKpi("期限注意", expiryAlerts.length, "30日以内/期限切れ") : ""}
      ${hasFollowup ? renderKpi("フォロー候補", data.patients.length, "診療後/到着確認") : ""}
      ${renderKpi("請求未完了", unpaid.length, "未請求/決済待ち")}
      ${renderKpi("監査ログ", data.auditLogs.length, "直近操作")}
    </div>
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header">
          <h2>本日の予約</h2>
          <button class="soft-button" data-action="admin-view" data-view="appointments">予約一覧</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>時間</th><th>患者</th><th>医師</th><th>メニュー</th><th>状態</th></tr></thead>
            <tbody>
              ${todayAppointments
                .map((appointment) => {
                  const patient = getPatient(appointment.patientId);
                  const doctor = getDoctor(appointment.doctorId);
                  const menu = getMenu(appointment.menuId);
                  return `
                    <tr data-action="open-consultation" data-id="${appointment.id}">
                      <td>${esc(appointment.startTime)}-${esc(appointment.endTime)}</td>
                      <td>${esc(patient?.name)}</td>
                      <td>${esc(doctor?.name)}</td>
                      <td>${esc(menu?.name)}</td>
                      <td>${badge(appointment.status)}</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>注意アラート</h2></div>
        <div class="panel-body">
          <div class="alert-list">
            ${renderAlerts()}
          </div>
        </div>
      </section>
    </div>
    ${hasInventoryShipping ? renderDashboardInventoryHistory() : renderDashboardBaseFlow()}
  `;
}

function renderDashboardInventoryHistory() {
  return `
    <div class="panel single-grid" style="margin-top:14px;">
      <div class="panel-header"><h2>直近の在庫変動履歴</h2></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>日時</th><th>商品</th><th>種別</th><th>数量</th><th>担当</th><th>メモ</th></tr></thead>
          <tbody>
            ${data.transactions
              .slice(0, 6)
              .map((transaction) => {
                const item = getInventory(transaction.itemId);
                return `<tr><td>${esc(transaction.createdAt)}</td><td>${esc(item?.name)}</td><td>${esc(transaction.type)}</td><td>${transaction.quantity}</td><td>${esc(transaction.actor)}</td><td>${esc(transaction.memo)}</td></tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderDashboardBaseFlow() {
  return `
    <div class="panel single-grid" style="margin-top:14px;">
      <div class="panel-header"><h2>本日の業務フロー</h2></div>
      <div class="panel-body">
        <div class="next-actions">
          <button class="action-card" data-action="admin-view" data-view="questionnaire"><span>1</span><strong>問診確認</strong><small>診療前の回答を確認します。</small></button>
          <button class="action-card" data-action="admin-view" data-view="consultation"><span>2</span><strong>診療詳細</strong><small>選択中の予約に紐づく診療作業台です。</small></button>
          <button class="action-card" data-action="admin-view" data-view="appointments"><span>3</span><strong>予約管理</strong><small>日程やステータスを更新します。</small></button>
        </div>
      </div>
    </div>
  `;
}

function renderKpi(label, value, note) {
  return `<div class="kpi"><span>${esc(label)}</span><strong>${value}</strong><small>${esc(note)}</small></div>`;
}

function renderAlerts() {
  const alerts = [];
  if (hasAddon("B")) {
    data.inventory.forEach((item) => {
      const days = daysUntil(item.expirationDate);
      if (item.currentStock <= item.minimumStock) {
        alerts.push(`<div class="alert-row warn"><span class="alert-dot"></span><div><strong>${esc(item.name)}</strong><br><span class="muted">現在庫 ${item.currentStock}${esc(item.unit)} / 最低 ${item.minimumStock}${esc(item.unit)}</span></div></div>`);
      }
      if (days < 0) {
        alerts.push(`<div class="alert-row high"><span class="alert-dot"></span><div><strong>${esc(item.name)}</strong><br><span class="muted">使用期限切れ: ${esc(item.expirationDate)}</span></div></div>`);
      } else if (days <= 30) {
        alerts.push(`<div class="alert-row warn"><span class="alert-dot"></span><div><strong>${esc(item.name)}</strong><br><span class="muted">期限まで ${days}日: ${esc(item.expirationDate)}</span></div></div>`);
      }
    });
  }
  data.questionnaireResponses
    .filter((response) => response.status === "未確認" || response.status === "未回答")
    .forEach((response) => {
      const patient = getPatient(response.patientId);
      alerts.push(`<div class="alert-row warn"><span class="alert-dot"></span><div><strong>${esc(patient?.name)}さんの問診</strong><br><span class="muted">${esc(response.status)}</span></div></div>`);
    });
  return alerts.join("") || `<div class="empty">現在、注意が必要な項目はありません。</div>`;
}

function renderInventory() {
  const selected = getInventory(state.selectedInventoryId) || data.inventory[0];
  const disabled = !canEditInventory() ? "disabled" : "";
  return `
    ${renderViewTitle("在庫・発送", "薬剤、医療資材、サプリ、物販商品の在庫と発送前の確認を行います。", `<button class="ghost-button" data-action="fake-export">CSV</button>`)}
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header">
          <h2>在庫マスター</h2>
          <span class="muted">${canEditInventory() ? "入出庫登録可" : "閲覧のみ"}</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>商品名</th><th>種別</th><th>在庫</th><th>最低</th><th>使用期限</th><th>状態</th></tr></thead>
            <tbody>
              ${data.inventory
                .map(
                  (item) => `
                    <tr class="${selected.id === item.id ? "selected" : ""}" data-action="select-inventory" data-id="${item.id}">
                      <td><strong>${esc(item.name)}</strong><br><span class="muted">${esc(item.sku)}</span></td>
                      <td>${esc(item.itemType)}</td>
                      <td>${item.currentStock}${esc(item.unit)}</td>
                      <td>${item.minimumStock}${esc(item.unit)}</td>
                      <td>${esc(item.expirationDate)}</td>
                      <td>${stockBadge(item)} ${expiryBadge(item)}</td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>在庫詳細</h2></div>
        <div class="panel-body">
          ${renderInventoryDetail(selected)}
          <form class="form-grid" data-form="stock-transaction" style="margin-top:14px;">
            <div class="field">
              <label>種別</label>
              <select name="type" ${disabled}>
                <option value="stock_in">入庫</option>
                <option value="stock_out">出庫</option>
                <option value="adjustment">在庫調整</option>
              </select>
            </div>
            <div class="field">
              <label>数量</label>
              <input name="quantity" type="number" min="1" value="1" ${disabled}>
            </div>
            <div class="field full">
              <label>理由/メモ</label>
              <input name="memo" value="手動登録" ${disabled}>
            </div>
            <div class="field full">
              <button class="primary-button" type="submit" ${disabled}>登録</button>
            </div>
          </form>
          ${!canEditInventory() ? `<div class="restricted" style="margin-top:12px;">doctor 権限では在庫数量を直接編集できません。</div>` : ""}
        </div>
      </section>
    </div>
  `;
}

function renderInventoryDetail(item) {
  const details = [
    ["商品名", item.name],
    ["カテゴリ", item.category],
    ["SKU", item.sku],
    ["JANコード", item.jan],
    ["メーカー", item.manufacturer],
    ["仕入先", item.supplier],
    ["現在庫", `${item.currentStock}${item.unit}`],
    ["最低在庫", `${item.minimumStock}${item.unit}`],
    ["ロット", item.lotNumber],
    ["使用期限", item.expirationDate],
    ["保管場所", item.storageLocation],
    ["価格", `${yen(item.costPrice)} / ${yen(item.sellingPrice)}`],
    ["税区分", item.taxType],
    ["メモ", item.memo],
  ];
  return `<div class="detail-list">${details.map(([key, value]) => `<div class="detail-item"><span>${esc(key)}</span><strong>${esc(value)}</strong></div>`).join("")}</div>`;
}

function renderPatients() {
  const selected = getPatient(state.selectedPatientId) || data.patients[0];
  const patientAppointments = data.appointments.filter((appointment) => appointment.patientId === selected.id);
  return `
    ${renderViewTitle("患者管理", "必要最小限の情報を一覧表示し、詳細で予約・問診・配送先を確認します。")}
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header"><h2>患者</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>氏名</th><th>区分</th><th>本人確認</th><th>同意</th><th>連絡先</th></tr></thead>
            <tbody>
              ${data.patients
                .map(
                  (patient) => `
                    <tr class="${selected.id === patient.id ? "selected" : ""}" data-action="select-patient" data-id="${patient.id}">
                      <td><strong>${esc(patient.name)}</strong><br><span class="muted">${esc(patient.kana)}</span></td>
                      <td>${badge(patient.insuranceType)}</td>
                      <td>${badge(patient.identityStatus)}</td>
                      <td>${badge(patient.consentStatus)}</td>
                      <td>${esc(patient.phone)}</td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>患者詳細</h2></div>
        <div class="panel-body">
          ${renderPatientDetail(selected)}
          <div class="action-row">
            <button class="soft-button" data-action="jump-patient-appointments">予約を見る</button>
          </div>
          <h3>過去/予定予約</h3>
          <div class="timeline">
            ${patientAppointments
              .map((appointment) => {
                const menu = getMenu(appointment.menuId);
                return `<div class="timeline-row"><time>${esc(appointment.date)} ${esc(appointment.startTime)}</time><div><strong>${esc(menu?.name)}</strong><br>${badge(appointment.status)}</div></div>`;
              })
              .join("") || `<div class="empty">予約はありません。</div>`}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderPatientDetail(patient) {
  const details = [
    ["氏名", `${patient.name} (${patient.kana})`],
    ["生年月日", patient.birthdate],
    ["性別", patient.gender],
    ["電話", patient.phone],
    ["メール", patient.email],
    ["住所", `〒${patient.postalCode} ${patient.address}`],
    ["診療区分", patient.insuranceType],
    ["本人確認", patient.identityStatus],
    ["同意書", patient.consentStatus],
    ["メモ", patient.memo],
  ];
  return `<div class="detail-list">${details.map(([key, value]) => `<div class="detail-item"><span>${esc(key)}</span><strong>${esc(value)}</strong></div>`).join("")}</div>`;
}

function filteredAppointments() {
  return data.appointments.filter((appointment) => {
    const patient = getPatient(appointment.patientId);
    const statusOk = state.appointmentStatusFilter === "all" || appointment.status === state.appointmentStatusFilter;
    const search = state.appointmentSearch.trim().toLowerCase();
    const searchOk = !search || `${patient?.name} ${appointment.id}`.toLowerCase().includes(search);
    return statusOk && searchOk;
  });
}

function renderAppointments() {
  const selected = getAppointment(state.selectedAppointmentId) || data.appointments[0];
  return `
    ${renderViewTitle("予約管理", "医師別、日付別、ステータス別に診療前の予約を確認します。")}
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header"><h2>予約</h2></div>
        <div class="panel-body">
          <div class="toolbar">
            <div class="filters">
              <select data-action="appointment-status-filter">
                ${["all", "問診未回答", "問診回答済み", "診療待ち", "処方確定", "完了", "対面診療へ切替"]
                  .map((status) => `<option value="${status}" ${state.appointmentStatusFilter === status ? "selected" : ""}>${status === "all" ? "すべて" : status}</option>`)
                  .join("")}
              </select>
              <input data-action="appointment-search" value="${esc(state.appointmentSearch)}" placeholder="患者名 / 予約ID">
            </div>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>日時</th><th>患者</th><th>医師</th><th>メニュー</th><th>状態</th></tr></thead>
            <tbody>
              ${filteredAppointments()
                .map((appointment) => {
                  const patient = getPatient(appointment.patientId);
                  const doctor = getDoctor(appointment.doctorId);
                  const menu = getMenu(appointment.menuId);
                  return `
                    <tr class="${selected.id === appointment.id ? "selected" : ""}" data-action="select-appointment" data-id="${appointment.id}">
                      <td>${esc(appointment.date)}<br><span class="muted">${esc(appointment.startTime)}-${esc(appointment.endTime)}</span></td>
                      <td>${esc(patient?.name)}</td>
                      <td>${esc(doctor?.name)}</td>
                      <td>${esc(menu?.name)}</td>
                      <td>${badge(appointment.status)}</td>
                    </tr>
                  `;
                })
                .join("") || `<tr><td colspan="5" class="empty">該当する予約はありません。</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>予約詳細</h2></div>
        <div class="panel-body">${renderAppointmentDetail(selected)}</div>
      </section>
    </div>
  `;
}

function renderAppointmentDetail(appointment) {
  const patient = getPatient(appointment.patientId);
  const doctor = getDoctor(appointment.doctorId);
  const menu = getMenu(appointment.menuId);
  const q = getQuestionnaireByAppointment(appointment.id);
  const payment = getPaymentByAppointment(appointment.id);
  const details = [
    ["予約ID", appointment.id],
    ["患者", patient?.name],
    ["医師", doctor?.name],
    ["メニュー", `${menu?.name} / ${menu?.type}`],
    ["日時", `${appointment.date} ${appointment.startTime}-${appointment.endTime}`],
    ["ステータス", appointment.status],
    ["オンライン診療URL", appointment.videoUrl],
    ["問診", q?.status || "未作成"],
    ["支払い方法", paymentMethodStatus(payment)],
    ["支払い", payment?.status || "未作成"],
    ["患者メッセージ", appointment.patientMessage],
    ["管理メモ", appointment.adminMemo],
  ];
  return `
    <div class="detail-list">
      ${details.map(([key, value]) => `<div class="detail-item"><span>${esc(key)}</span><strong>${["ステータス", "問診", "支払い方法", "支払い"].includes(key) ? badge(value) : esc(value)}</strong></div>`).join("")}
    </div>
    <div class="action-row">
      <button class="soft-button" data-action="admin-view" data-view="questionnaire">問診を見る</button>
      <button class="soft-button" data-action="admin-view" data-view="consultation">診療詳細へ</button>
      ${hasAddon("B") ? `<button class="soft-button" data-action="admin-view" data-view="prescriptions">処方/発送へ</button>` : ""}
    </div>
  `;
}

function renderQuestionnaire() {
  const selected = getAppointment(state.selectedAppointmentId) || data.appointments[0];
  const response = getQuestionnaireByAppointment(selected.id);
  return `
    ${renderViewTitle("問診回答詳細", "回答内容の確認、未確認/確認済みステータス、医師メモを扱います。")}
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header"><h2>問診回答一覧</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>患者</th><th>予約</th><th>提出</th><th>状態</th></tr></thead>
            <tbody>
              ${data.questionnaireResponses
                .map((item) => {
                  const patient = getPatient(item.patientId);
                  return `
                    <tr class="${selected.id === item.appointmentId ? "selected" : ""}" data-action="select-appointment" data-id="${item.appointmentId}">
                      <td>${esc(patient?.name)}</td>
                      <td>${esc(item.appointmentId)}</td>
                      <td>${esc(item.submittedAt || "-")}</td>
                      <td>${badge(item.status)}</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>回答内容</h2></div>
        <div class="panel-body">${renderQuestionnaireDetail(response)}</div>
      </section>
    </div>
  `;
}

function renderQuestionnaireDetail(response) {
  if (!response) return `<div class="empty">問診回答がありません。</div>`;
  const patient = getPatient(response.patientId);
  const answers = response.answers.length
    ? response.answers.map((answer) => `<div class="detail-item"><span>${esc(answer.question)}</span><strong>${esc(answer.answer)}</strong></div>`).join("")
    : `<div class="empty">患者はまだ問診に回答していません。</div>`;
  const memo = canSeeMedicalNote()
    ? `<div class="detail-item"><span>医師メモ</span><strong>${esc(response.doctorMemo || "未入力")}</strong></div>`
    : `<div class="restricted">staff 権限では医師メモを表示しません。</div>`;
  return `
    <div class="detail-list">
      <div class="detail-item"><span>患者</span><strong>${esc(patient?.name)}</strong></div>
      <div class="detail-item"><span>ステータス</span><strong>${badge(response.status)}</strong></div>
      <div class="detail-item"><span>提出日時</span><strong>${esc(response.submittedAt || "-")}</strong></div>
      ${memo}
    </div>
    <h3>回答</h3>
    <div class="detail-list">${answers}</div>
    <div class="action-row">
      <button class="primary-button" data-action="mark-questionnaire-checked" ${response.status === "確認済み" ? "disabled" : ""}>確認済みにする</button>
      <button class="ghost-button" data-action="request-reanswer">再回答依頼</button>
    </div>
  `;
}

function renderPlanBanner() {
  const addonBadges = [
    ["A", "保険診療連携"],
    ["B", "在庫/物販/発送"],
    ["C", "LINEフォロー"],
    ["D", "AI補助"],
  ]
    .filter(([addon]) => hasAddon(addon))
    .map(([addon, label]) => renderAddonBadge(addon, label))
    .join("");
  return `
    <section class="plan-banner">
      <div class="plan-summary">
        <span class="eyebrow">この医院で使う機能</span>
        <h2>予約確認・問診・診療ルーム・支払い状態を一つの流れで確認</h2>
        <p>既存のホームページ、Web予約、LINE、決済端末を置き換えず、スマホに追加したClinicFlowアプリ/患者画面でオンライン診療の準備を進めます。</p>
      </div>
      <div class="addon-strip" aria-label="有効な機能">
        <span class="addon-chip active"><strong>Base</strong>オンライン診療</span>
        ${addonBadges}
      </div>
    </section>
  `;
}

function renderMetric(label, value) {
  return `<div class="metric-card"><span>${esc(label)}</span><strong>${value}</strong></div>`;
}

function renderRoomChecklist(appointment, response, audience) {
  const checks =
    audience === "patient"
      ? [
          ["本人確認", "確認済み"],
          ["オンライン診療同意", response ? "同意済み" : "未回答"],
          ["問診", response?.status || "未回答"],
          ["カメラ/マイク", state.videoPatientJoined ? "接続準備OK" : "接続前"],
        ]
      : [
          ["予約", appointment.status],
          ["患者入室", state.videoPatientJoined ? "患者待機中" : "接続前"],
          ["問診確認", response?.status || "未回答"],
          ["診療ルーム", state.videoClinicJoined ? "診療中" : state.videoRoomStatus],
        ];
  return `
    <div class="room-checklist">
      ${checks.map(([label, value]) => `<div class="check-row"><span>${esc(label)}</span><strong>${badge(value)}</strong></div>`).join("")}
    </div>
  `;
}

function renderVideoStage(audience, appointment, patient) {
  const isClinic = audience === "clinic";
  const mainName = isClinic ? patient?.name : getDoctor(appointment.doctorId)?.name;
  const localName = isClinic ? getDoctor(appointment.doctorId)?.name : patient?.name;
  const mainLabel = isClinic ? "患者側" : "クリニック側";
  const localLabel = isClinic ? "クリニック側" : "患者側";
  return `
    <div class="video-stage">
      <div class="video-main">
        <span class="room-status">${badge(state.videoRoomStatus)}</span>
        <div class="video-avatar">${esc((mainName || "CF").slice(0, 1))}</div>
        <strong>${esc(mainName)}</strong>
        <span>${esc(mainLabel)}のビデオ表示エリア</span>
      </div>
      <div class="video-tile local">
        <span>${esc(localLabel)}</span>
        <strong>${esc(localName)}</strong>
      </div>
      <div class="video-toolbar">
        <button class="ghost-button" data-action="${isClinic ? "clinic-start-video" : "patient-enter-video"}">${isClinic ? "診療開始" : "入室する"}</button>
        <button class="soft-button" data-action="toggle-video-demo">カメラ</button>
        <button class="soft-button" data-action="toggle-video-demo">マイク</button>
        <button class="danger-button" data-action="${isClinic ? "end-video-session" : "patient-leave-video"}">${isClinic ? "終了" : "退出"}</button>
      </div>
    </div>
  `;
}

function renderClinicVideoRoom(appointment, patient, response) {
  const downstreamLabel = hasAddon("B") ? "処方/商品確定" : "支払い状態の確認";
  return `
    <div class="video-room clinic-room">
      <div class="video-room-header">
        <div>
          <h3>クリニック側 診療ルーム</h3>
          <p>医師はビデオ診療を見ながら、問診、診療メモ、${esc(downstreamLabel)}を同じ画面で操作します。</p>
        </div>
        <span class="addon-state">外部ビデオURL方式</span>
      </div>
      <div class="video-layout">
        ${renderVideoStage("clinic", appointment, patient)}
        <aside class="video-side">
          ${renderRoomChecklist(appointment, response, "clinic")}
          <div class="detail-list compact">
            <div class="detail-item"><span>診療URL</span><strong>${esc(appointment.videoUrl)}</strong></div>
            <div class="detail-item"><span>MVP範囲</span><strong>URL発行と入室状態の管理</strong></div>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderAppointmentContextCard(appointment, patient, response, consultation, payment) {
  const doctor = getDoctor(appointment.doctorId);
  const menu = getMenu(appointment.menuId);
  return `
    <section class="panel appointment-context">
      <div class="panel-header">
        <div>
          <h2>選択中の予約</h2>
          <p>この診療詳細は、予約IDに患者、問診、診療ルーム、診療メモ、支払い状態が紐づく作業台です。</p>
        </div>
        <span class="addon-state">${esc(appointment.id)}</span>
      </div>
      <div class="panel-body">
        <div class="detail-list compact">
          <div class="detail-item"><span>患者</span><strong>${esc(patient?.name)} / ${esc(patient?.kana || "")}</strong></div>
          <div class="detail-item"><span>担当医</span><strong>${esc(doctor?.name)}</strong></div>
          <div class="detail-item"><span>メニュー</span><strong>${esc(menu?.name)}</strong></div>
          <div class="detail-item"><span>日時</span><strong>${esc(appointment.date)} ${esc(appointment.startTime)}-${esc(appointment.endTime)}</strong></div>
          <div class="detail-item"><span>予約状態</span><strong>${badge(appointment.status)}</strong></div>
          <div class="detail-item"><span>支払い方法</span><strong>${badge(paymentMethodStatus(payment))}</strong></div>
          <div class="detail-item"><span>問診</span><strong>${badge(response?.status || "未回答")}</strong></div>
          <div class="detail-item"><span>診療</span><strong>${badge(consultation?.status || "診療待ち")}</strong></div>
          <div class="detail-item"><span>支払い</span><strong>${badge(payment?.status || "未請求")}</strong></div>
        </div>
      </div>
    </section>
  `;
}

function renderConsultationCore(appointment, patient, response, consultation) {
  const doctor = getDoctor(appointment.doctorId);
  const menu = getMenu(appointment.menuId);
  const payment = getPaymentByAppointment(appointment.id);
  return `
    <section class="panel core-panel">
      <div class="panel-header">
        <div>
          <h2>オンライン診療コア</h2>
          <p>予約、問診、診療ルーム、診療メモ、支払い状態は全プラン共通です。</p>
        </div>
        <span class="addon-state">全プラン表示</span>
      </div>
      <div class="panel-body common-core">
        <div class="metric-grid">
          ${renderMetric("予約", badge(appointment.status))}
          ${renderMetric("支払い方法", badge(paymentMethodStatus(payment)))}
          ${renderMetric("問診", badge(response?.status || "未回答"))}
          ${renderMetric("支払い", badge(payment?.status || "未請求"))}
          ${renderMetric("診療", badge(consultation?.status || "診療待ち"))}
        </div>

        <div class="common-columns">
          <div class="work-block">
            <h3>診療対象</h3>
            <div class="detail-list compact">
              <div class="detail-item"><span>患者</span><strong>${esc(patient?.name)}</strong></div>
              <div class="detail-item"><span>医師</span><strong>${esc(doctor?.name)}</strong></div>
              <div class="detail-item"><span>メニュー</span><strong>${esc(menu?.name)} / ${esc(menu?.type)}</strong></div>
              <div class="detail-item"><span>日時</span><strong>${esc(appointment.date)} ${esc(appointment.startTime)}-${esc(appointment.endTime)}</strong></div>
              <div class="detail-item"><span>オンライン診療URL</span><strong>${esc(appointment.videoUrl)}</strong></div>
              <div class="detail-item"><span>管理メモ</span><strong>${esc(appointment.adminMemo || "-")}</strong></div>
            </div>
            <div class="action-row">
              <button class="soft-button" data-action="admin-view" data-view="appointments">予約一覧へ</button>
              <button class="soft-button" data-action="admin-view" data-view="questionnaire">問診を見る</button>
              ${hasAddon("B") ? `<button class="soft-button" data-action="admin-view" data-view="prescriptions">処方/発送へ</button>` : ""}
            </div>
          </div>

          <div class="work-block">
            <h3>患者基本情報</h3>
            ${renderPatientDetail(patient)}
          </div>
        </div>

        <div class="work-block">
          ${renderClinicVideoRoom(appointment, patient, response)}
        </div>

        <div class="work-block">
          <h3>診療入力</h3>
          ${renderConsultationEditor(appointment, response, consultation)}
        </div>
      </div>
    </section>
  `;
}

function renderAddonABody(appointment, patient, response) {
  return `
    <div class="addon-workflow">
      <div class="metric-grid three">
        ${renderMetric("保険資格確認", badge("未処理"))}
        ${renderMetric("電子処方箋", badge("医師確認中"))}
        ${renderMetric("診療情報提供書", "下書き")}
      </div>
      <div class="detail-list">
        <div class="detail-item"><span>患者</span><strong>${esc(patient?.name)}</strong></div>
        <div class="detail-item"><span>予約ID</span><strong>${esc(appointment.id)}</strong></div>
        <div class="detail-item"><span>問診確認</span><strong>${badge(response?.status || "未回答")}</strong></div>
        <div class="detail-item"><span>外部連携</span><strong>保険診療系の接続先を医院ごとに設定</strong></div>
      </div>
      <div class="workflow-note">本番では保険資格確認、電子処方箋、紹介状/診療情報提供書の出力先を医院単位で設定します。</div>
    </div>
  `;
}

function renderAddonBBody(rx, payment) {
  if (!rx) {
    return `<div class="empty">この予約には処方/商品候補がありません。</div>`;
  }
  const total = rx.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const rows = rx.items
    .map((item) => {
      const inventory = getInventory(item.inventoryItemId);
      return `
        <tr>
          <td>${esc(inventory?.name)}</td>
          <td>${esc(item.lotId)}</td>
          <td>${esc(item.quantity)}${esc(inventory?.unit || "")}</td>
          <td>${yen(item.unitPrice)}</td>
          <td>${badge(item.stockReserved ? "在庫引当済み" : "未処理")}</td>
          <td>${inventory ? stockBadge(inventory) : badge("未処理")}</td>
        </tr>
      `;
    })
    .join("");
  return `
    <div class="addon-workflow">
      <div class="metric-grid three">
        ${renderMetric("処方/商品", badge(rx.status))}
        ${renderMetric("決済", badge(payment?.status || rx.paymentStatus || "未請求"))}
        ${renderMetric("発送ステータス", badge(rx.shippingStatus))}
      </div>
      <div class="table-wrap compact-table">
        <table>
          <thead><tr><th>品目</th><th>ロット</th><th>数量</th><th>単価</th><th>引当</th><th>在庫</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="detail-list">
        <div class="detail-item"><span>合計</span><strong>${yen(total)}</strong></div>
        <div class="detail-item"><span>配送方法</span><strong>${esc(rx.deliveryMethod)}</strong></div>
        <div class="detail-item"><span>追跡番号</span><strong>${esc(rx.trackingNumber || "-")}</strong></div>
        <div class="detail-item"><span>決済手数料</span><strong>ClinicFlow月額とは別建て</strong></div>
        <div class="detail-item"><span>発送範囲</span><strong>ステータス管理と追跡番号の手入力まで</strong></div>
        <div class="detail-item"><span>配送会社連携</span><strong>送り状CSV/APIは将来拡張</strong></div>
      </div>
    </div>
  `;
}

function renderAddonCBody(patient, consultation, rx) {
  const messages = [
    `${patient?.name || "患者"}さんへ診療後フォローを送信`,
    rx?.shippingStatus === "発送済み" ? "到着確認の連絡を3日後に予約" : "発送完了後の到着確認を自動候補化",
    consultation?.nextMemo || "次回予約提案メモを作成",
  ];
  return `
    <div class="addon-workflow">
      <div class="detail-list">
        <div class="detail-item"><span>次回提案</span><strong>${esc(consultation?.nextMemo || "未設定")}</strong></div>
        <div class="detail-item"><span>患者メモ</span><strong>${esc(patient?.memo || "-")}</strong></div>
        <div class="detail-item"><span>LINE/メール</span><strong>送信候補を下書き</strong></div>
        <div class="detail-item"><span>休眠防止</span><strong>最終診療日から自動抽出</strong></div>
      </div>
      <div class="task-list">
        ${messages.map((message) => `<div class="task-row"><span></span><strong>${esc(message)}</strong></div>`).join("")}
      </div>
    </div>
  `;
}

function renderAddonDBody(response, consultation, rx) {
  const answers = response?.answers?.map((answer) => `${answer.question}: ${answer.answer}`).join(" / ") || "問診回答なし";
  return `
    <div class="addon-workflow">
      <div class="ai-box">
        <span class="eyebrow">AI補助ドラフト</span>
        <p>問診要約: ${esc(answers)}</p>
        <p>診療メモ候補: ${esc(consultation?.doctorNote || "医師入力待ち")}</p>
        <p>処方/商品確認: ${esc(rx?.status || "候補なし")}。最終判断と患者説明は医師が行います。</p>
      </div>
      <div class="workflow-note">AIは文章整理と確認漏れ検知に限定します。診断、処方判断、緊急度判定は行いません。</div>
    </div>
  `;
}

function renderConsultation() {
  const selected = getAppointment(state.selectedAppointmentId) || data.appointments[0];
  const patient = getPatient(selected.patientId);
  const q = getQuestionnaireByAppointment(selected.id);
  const consultation = getConsultationByAppointment(selected.id);
  const rx = getPrescriptionByAppointment(selected.id);
  const payment = getPaymentByAppointment(selected.id);
  const addonPanels = [
    renderAddonPanel("A", "A 保険診療連携", "保険資格確認、電子処方箋、診療情報提供書などの連携領域。", renderAddonABody(selected, patient, q)),
    renderAddonPanel("B", "B 在庫・物販・発送管理", "処方/商品、ロット、在庫引当、決済、発送ステータスを診療と一体管理。", renderAddonBBody(rx, payment)),
    renderAddonPanel("C", "C LINEフォロー/再診促進", "診療後フォロー、次回提案、休眠防止をLINE/メール文面として管理。", renderAddonCBody(patient, consultation, rx)),
    renderAddonPanel("D", "D AI補助", "文章整理、確認漏れ検知、下書き生成に限定した補助機能。", renderAddonDBody(q, consultation, rx)),
  ].join("");
  return `
    ${renderViewTitle("診療詳細", "本日の業務で選択した予約に紐づく、問診、診療ルーム、診療メモ、支払い状態を確認します。")}
    ${renderAppointmentContextCard(selected, patient, q, consultation, payment)}
    ${renderPlanBanner()}
    <div class="single-grid">
      ${renderConsultationCore(selected, patient, q, consultation)}
      ${addonPanels ? `<div class="addon-grid">${addonPanels}</div>` : ""}
    </div>
  `;
}

function renderConsultationEditor(appointment, response, consultation) {
  const disabled = canMedicalAction() ? "" : "disabled";
  const medicalMemo = canSeeMedicalNote()
    ? `
      <div class="field full">
        <label>医師メモ</label>
        <textarea name="doctorNote" ${disabled}>${esc(consultation?.doctorNote || "")}</textarea>
      </div>
      <div class="field full">
        <label>診療結果メモ</label>
        <textarea name="resultNote" ${disabled}>${esc(consultation?.resultNote || "")}</textarea>
      </div>
    `
    : `<div class="restricted">staff 権限では医療判断に関するメモを表示しません。</div>`;
  const answers = response?.answers?.length
    ? response.answers.map((answer) => `<div class="detail-item"><span>${esc(answer.question)}</span><strong>${esc(answer.answer)}</strong></div>`).join("")
    : `<div class="empty">問診回答はまだありません。</div>`;
  return `
    <h3>問診回答</h3>
    <div class="detail-list">${answers}</div>
    <form class="form-grid" data-form="consultation">
      ${medicalMemo}
      <div class="field full">
        <label>処方/商品候補</label>
        <select name="candidate" ${disabled}>
          ${data.inventory
            .filter((item) => daysUntil(item.expirationDate) >= 0)
            .map((item) => `<option value="${item.id}">${esc(item.name)} / ${item.currentStock}${esc(item.unit)}</option>`)
            .join("")}
        </select>
      </div>
      <div class="field full">
        <label>次回予約提案メモ</label>
        <input name="nextMemo" value="${esc(consultation?.nextMemo || "")}" ${disabled}>
      </div>
      <div class="field full">
        <div class="action-row">
          <button class="primary-button" type="submit" ${disabled}>メモ保存</button>
          <button class="soft-button" type="button" data-action="complete-consultation" ${disabled}>診療完了</button>
          <button class="danger-button" type="button" data-action="face-to-face" ${disabled}>対面診療へ切替</button>
        </div>
      </div>
    </form>
  `;
}

function renderPrescriptions() {
  const selected = getPrescription(state.selectedPrescriptionId) || data.prescriptions[0];
  return `
    ${renderViewTitle("処方/発送管理", "診療に紐づく処方、在庫引当、決済、発送/来院受け取りを管理します。")}
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header"><h2>処方/商品一覧</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>患者</th><th>状態</th><th>決済</th><th>発送</th></tr></thead>
            <tbody>
              ${data.prescriptions
                .map((rx) => {
                  const patient = getPatient(rx.patientId);
                  return `
                    <tr class="${selected.id === rx.id ? "selected" : ""}" data-action="select-prescription" data-id="${rx.id}">
                      <td>${esc(rx.id)}</td>
                      <td>${esc(patient?.name)}</td>
                      <td>${badge(rx.status)}</td>
                      <td>${badge(rx.paymentStatus)}</td>
                      <td>${badge(rx.shippingStatus)}</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>処方/発送詳細</h2></div>
        <div class="panel-body">${renderPrescriptionDetail(selected)}</div>
      </section>
    </div>
  `;
}

function renderPrescriptionDetail(rx) {
  const patient = getPatient(rx.patientId);
  const appointment = getAppointment(rx.appointmentId);
  const total = rx.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const rows = rx.items
    .map((item) => {
      const inv = getInventory(item.inventoryItemId);
      const expired = daysUntil(inv.expirationDate) < 0;
      return `
        <tr>
          <td>${esc(inv.name)}<br><span class="muted">${esc(inv.lotNumber)}</span></td>
          <td>${item.quantity}${esc(inv.unit)}</td>
          <td>${yen(item.unitPrice)}</td>
          <td>${expired ? badge("期限切れ") : badge(item.stockReserved ? "在庫引当済み" : "未処理")}</td>
        </tr>
      `;
    })
    .join("");
  return `
    <div class="detail-list">
      <div class="detail-item"><span>患者</span><strong>${esc(patient?.name)}</strong></div>
      <div class="detail-item"><span>予約</span><strong>${esc(appointment?.date)} ${esc(appointment?.startTime)}</strong></div>
      <div class="detail-item"><span>状態</span><strong>${badge(rx.status)}</strong></div>
      <div class="detail-item"><span>決済</span><strong>${badge(rx.paymentStatus)}</strong></div>
      <div class="detail-item"><span>配送方法</span><strong>${esc(rx.deliveryMethod)}</strong></div>
      <div class="detail-item"><span>発送状態</span><strong>${badge(rx.shippingStatus)}</strong></div>
      <div class="detail-item"><span>追跡番号</span><strong>${esc(rx.trackingNumber || "-")}</strong></div>
      <div class="detail-item"><span>合計</span><strong>${yen(total)}</strong></div>
      <div class="detail-item"><span>患者案内</span><strong>${esc(rx.patientMessage)}</strong></div>
      <div class="detail-item"><span>薬局連携メモ</span><strong>${esc(rx.doctorNote)}</strong></div>
    </div>
    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead><tr><th>商品/薬剤</th><th>数量</th><th>単価</th><th>引当</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="action-row">
      <button class="primary-button" data-action="confirm-prescription" ${canMedicalAction() ? "" : "disabled"}>処方確定/在庫引当</button>
      <button class="soft-button" data-action="mark-paid" ${canShippingAction() ? "" : "disabled"}>決済済みにする</button>
      <button class="soft-button" data-action="ship-prescription" ${canShippingAction() ? "" : "disabled"}>発送済みにする</button>
      <button class="ghost-button" data-action="cancel-prescription" ${canShippingAction() ? "" : "disabled"}>キャンセル</button>
    </div>
    ${!canMedicalAction() ? `<div class="restricted" style="margin-top:12px;">staff 権限では処方確定はできません。</div>` : ""}
  `;
}

function renderFollowup() {
  const targets = data.patients.map((patient) => {
    const appointment = data.appointments.find((item) => item.patientId === patient.id);
    const rx = appointment ? getPrescriptionByAppointment(appointment.id) : null;
    const consultation = appointment ? getConsultationByAppointment(appointment.id) : null;
    return { patient, appointment, rx, consultation };
  });
  return `
    ${renderViewTitle("LINEフォロー", "診療後フォロー、到着確認、再診案内の候補を管理します。")}
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header"><h2>フォロー候補</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>患者</th><th>きっかけ</th><th>次アクション</th><th>状態</th></tr></thead>
            <tbody>
              ${targets
                .map(
                  ({ patient, rx, consultation }) => `
                    <tr>
                      <td>${esc(patient.name)}</td>
                      <td>${esc(rx?.shippingStatus === "発送待ち" ? "発送前" : "診療後")}</td>
                      <td>${esc(consultation?.nextMemo || "診療後フォロー")}</td>
                      <td>${badge(rx?.shippingStatus === "発送済み" ? "完了" : "未処理")}</td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>送信テンプレート</h2></div>
        <div class="panel-body">
          <div class="detail-list">
            <div class="detail-item"><span>診療後</span><strong>本日はオンライン診療ありがとうございました。</strong></div>
            <div class="detail-item"><span>発送前</span><strong>決済確認後に発送準備へ進みます。</strong></div>
            <div class="detail-item"><span>到着確認</span><strong>商品到着後、気になる点があればご連絡ください。</strong></div>
            <div class="detail-item"><span>再診</span><strong>経過確認の予約をご希望の場合はこちらからお進みください。</strong></div>
          </div>
          <div class="workflow-note" style="margin-top:12px;">初期MVPではLINE/メール文面の候補管理まで。実送信連携は導入医院の運用に合わせて接続します。</div>
        </div>
      </section>
    </div>
  `;
}

function renderInsuranceLink() {
  return `
    ${renderViewTitle("保険診療連携", "保険資格確認、電子処方箋、診療情報提供書などの接続余地を整理します。")}
    <section class="panel">
      <div class="panel-header"><h2>連携ステータス</h2></div>
      <div class="panel-body">
        <div class="detail-list">
          <div class="detail-item"><span>保険資格確認</span><strong>${badge("未処理")}</strong></div>
          <div class="detail-item"><span>電子処方箋</span><strong>${badge("医師確認中")}</strong></div>
          <div class="detail-item"><span>診療情報提供書</span><strong>下書き</strong></div>
          <div class="detail-item"><span>注意</span><strong>制度確認後に実連携範囲を確定</strong></div>
        </div>
        <div class="workflow-note" style="margin-top:12px;">保健所ではなく、保険資格確認の領域です。初期デモでは実接続せず、連携対象と業務導線を見せます。</div>
      </div>
    </section>
  `;
}

function renderClinicSettings() {
  const questionnaireTemplate = hasAddon("B") ? "希望商品、配送先、支払い案内" : "相談内容、症状詳細、支払い案内";
  const postVisitNotice = hasAddon("B") ? "支払い、発送/受け取り、再診案内" : "支払い履歴、次回案内";
  return `
    ${renderViewTitle("診療設定", "患者側に出す診療メニュー、問診テンプレート、通知文面、デモ表示構成を管理します。")}
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header"><h2>診療メニュー設定</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>メニュー</th><th>区分</th><th>所要時間</th><th>患者側表示</th></tr></thead>
            <tbody>
              ${data.menus
                .map((menu) => `<tr><td>${esc(menu.name)}</td><td>${esc(menu.type)}</td><td>${menu.duration}分</td><td>${badge("有効")}</td></tr>`)
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>問診テンプレート</h2></div>
        <div class="panel-body">
          <div class="detail-list">
            <div class="detail-item"><span>共通</span><strong>症状、既往歴、服薬、アレルギー、同意</strong></div>
            <div class="detail-item"><span>オンライン診療</span><strong>${esc(questionnaireTemplate)}</strong></div>
            <div class="detail-item"><span>医師確認</span><strong>問診回答は診療前情報。診療完了扱いにしない</strong></div>
            <div class="detail-item"><span>再回答</span><strong>医院側から依頼された時だけ患者が編集可能</strong></div>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>通知/フォロー設定</h2></div>
        <div class="panel-body">
          <div class="detail-list">
            <div class="detail-item"><span>診療前</span><strong>予約確認、問診未回答、入室案内</strong></div>
            <div class="detail-item"><span>診療後</span><strong>${esc(postVisitNotice)}</strong></div>
            <div class="detail-item"><span>送信手段</span><strong>初期はClinicFlowアプリ内表示。LINE通知は追加開発</strong></div>
            <div class="detail-item"><span>配信停止</span><strong>実運用では患者同意と停止導線が必須</strong></div>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>既存HPからの接続</h2></div>
        <div class="panel-body">
          <div class="detail-list">
            <div class="detail-item"><span>オンライン診療URL</span><strong>clinicflow.example/aoba/online</strong></div>
            <div class="detail-item"><span>HP設置用リンク</span><strong>既存のWEB予約を置き換えず、オンライン診療枠だけ接続</strong></div>
            <div class="detail-item"><span>アプリ追加リンク</span><strong>ダウンロード感覚でClinicFlow患者画面を追加。医療情報本文は通知に載せない</strong></div>
            <div class="detail-item"><span>QRコード想定</span><strong>院内掲示、紙案内、診察券同封で利用</strong></div>
          </div>
          <div class="workflow-note" style="margin-top:12px;">初回提案では既存HP、Web予約、LINE、stera決済を置き換えません。患者さんにはClinicFlowアプリ/患者画面をダウンロードに近い感覚で追加してもらい、LINE組み込みや自動通知は必要になった場合だけ追加します。</div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>内部確認用 表示構成</h2></div>
        <div class="panel-body">
          ${renderPlanToggle()}
          <div class="workflow-note" style="margin-top:12px;">医院デモ時はこの切替を説明せず、この医院で使う画面として見せます。左メニューも有効な機能に合わせて変わります。</div>
        </div>
      </section>
    </div>
  `;
}

function renderAudit() {
  return `
    ${renderViewTitle("監査ログ", "誰が、いつ、どのデータを操作したかを記録します。")}
    <section class="panel">
      <div class="panel-header"><h2>操作履歴</h2></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>日時</th><th>ユーザー</th><th>操作</th><th>対象</th><th>概要</th></tr></thead>
          <tbody>
            ${data.auditLogs
              .map((log) => `<tr><td>${esc(log.createdAt)}</td><td>${esc(log.user)}</td><td>${esc(log.action)}</td><td>${esc(log.entity)} / ${esc(log.target)}</td><td>${esc(log.summary)}</td></tr>`)
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderPatientShell() {
  const patient = data.patients[0];
  return `
    <main class="patient-shell">
      <div class="patient-frame">
        <header class="patient-header">
          <div class="side-brand" style="border-bottom:0;padding:0;">
            <div class="brand-mark">CF</div>
            <div>
              <strong>${esc(data.clinic.name)}</strong>
              <span>${esc(patient.name)}さん</span>
            </div>
          </div>
          <button class="logout-link" data-action="logout">ログアウト</button>
        </header>
        <nav class="patient-nav" aria-label="患者メニュー">
          ${patientNav
            .map(
              (item) => `
                <button class="nav-button ${state.patientView === item.id ? "active" : ""}" data-action="patient-view" data-view="${item.id}">
                  <span class="nav-icon">${item.icon}</span><span>${item.label}</span>
                </button>
              `,
            )
            .join("")}
        </nav>
        ${renderPatientView(patient)}
      </div>
    </main>
  `;
}

function renderPatientView(patient) {
  const views = {
    patientDashboard: () => renderPatientDashboard(patient),
    patientRoom: () => renderPatientRoom(patient),
    menus: () => renderPatientMenus(patient),
    booking: () => renderPatientBooking(patient),
    patientQuestionnaire: () => renderPatientQuestionnaire(patient),
    patientOrders: () => renderPatientOrders(patient),
    mypage: () => renderPatientMypage(patient),
  };
  return (views[state.patientView] || views.patientDashboard)();
}

function renderPatientDashboard(patient) {
  const appointments = data.appointments.filter((appointment) => appointment.patientId === patient.id);
  const next = appointments[0];
  const response = getQuestionnaireByAppointment(next.id);
  const rx = getPrescriptionByAppointment(next.id);
  const payment = getPaymentByAppointment(next.id);
  const needsQuestionnaire = !response || response.status === "未回答";
  const needsPaymentMethod = paymentMethodStatus(payment) !== "カード登録済み";
  return `
    ${renderViewTitle("ホーム", "スマホに追加したClinicFlowアプリ/患者画面から開き、予約日と次に必要な手続きだけを確認します。")}
    <section class="panel action-panel">
      <div class="panel-header">
        <div>
          <h2>次にやること</h2>
          <p>診療予定に紐づいた予約日時、支払い方法、問診、診療ルーム、支払い状態を順番に表示します。</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="next-actions">
          <button class="action-card" data-action="patient-view" data-view="patientDashboard">
            <span>1</span>
            <strong>診療予定を確認</strong>
            <small>予約日時、担当医、現在の状態を確認します。</small>
          </button>
          <button class="action-card ${needsPaymentMethod ? "urgent" : ""}" data-action="patient-view" data-view="patientOrders">
            <span>2</span>
            <strong>カード登録/確認</strong>
            <small>診療前に支払い方法だけ登録。請求は診療後に確定します。</small>
          </button>
          <button class="action-card ${needsQuestionnaire ? "urgent" : ""}" data-action="patient-view" data-view="patientQuestionnaire">
            <span>3</span>
            <strong>問診に回答</strong>
            <small>診療前の情報入力。回答しても診療完了ではありません。</small>
          </button>
          <button class="action-card" data-action="patient-view" data-view="patientRoom">
            <span>4</span>
            <strong>診療ルームへ入室</strong>
            <small>予約時間になったらオンライン診療に入ります。</small>
          </button>
          <button class="action-card" data-action="patient-view" data-view="patientOrders">
            <span>5</span>
            <strong>支払い履歴を確認</strong>
            <small>診療後に必要な場合だけ表示されます。</small>
          </button>
        </div>
      </div>
    </section>
    <div class="patient-grid">
      <section class="panel">
        <div class="panel-header"><h2>診療予定</h2></div>
        <div class="panel-body">
          ${renderPatientAppointmentDetail(next)}
          <div class="action-row">
            <button class="primary-button" data-action="patient-view" data-view="patientRoom">診療ルームへ</button>
            <button class="soft-button" data-action="patient-view" data-view="patientQuestionnaire">問診を確認</button>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>ステータス</h2></div>
        <div class="panel-body">
          <div class="timeline">
            <div class="timeline-row"><time>支払い方法</time><div>${badge(paymentMethodStatus(payment))}</div></div>
            <div class="timeline-row"><time>問診</time><div>${badge(response?.status || "未回答")}</div></div>
            <div class="timeline-row"><time>診療</time><div>${badge(next.status)}</div></div>
            <div class="timeline-row"><time>支払い</time><div>${badge(payment?.status || "未請求")}</div></div>
            ${hasAddon("B") ? `<div class="timeline-row"><time>発送/受け取り</time><div>${badge(rx?.shippingStatus || "未処理")}</div></div>` : `<div class="timeline-row"><time>診療後案内</time><div>${badge(payment?.status || "未請求")}</div></div>`}
          </div>
          <h3>お知らせ</h3>
          <div class="alert-list">
            ${data.notifications
              .filter((notice) => notice.patientId === patient.id)
              .map((notice) => `<div class="alert-row"><span class="alert-dot"></span><div><strong>${esc(notice.title)}</strong><br><span class="muted">${esc(notice.message)}</span></div></div>`)
              .join("")}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderPatientRoom(patient) {
  const appointments = data.appointments.filter((appointment) => appointment.patientId === patient.id);
  const appointment = appointments[0];
  const response = getQuestionnaireByAppointment(appointment.id);
  const doctor = getDoctor(appointment.doctorId);
  const menu = getMenu(appointment.menuId);
  return `
    ${renderViewTitle("診療ルーム", "予約時間になったら、ここからオンライン診療に入室します。")}
    <div class="patient-grid room-grid">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>患者側 診療ルーム</h2>
            <p>${esc(menu?.name)} / ${esc(appointment.date)} ${esc(appointment.startTime)}-${esc(appointment.endTime)}</p>
          </div>
          ${badge(state.videoRoomStatus)}
        </div>
        <div class="panel-body">
          <div class="video-layout patient-video-layout">
            ${renderVideoStage("patient", appointment, patient)}
            <aside class="video-side">
              ${renderRoomChecklist(appointment, response, "patient")}
              <div class="workflow-note">ビデオ通話は別サービスで開きます。診療後はこのアプリで支払い履歴を確認できます。</div>
            </aside>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>診療前確認</h2></div>
        <div class="panel-body">
          <div class="detail-list">
            <div class="detail-item"><span>担当医</span><strong>${esc(doctor?.name)}</strong></div>
            <div class="detail-item"><span>問診</span><strong>${badge(response?.status || "未回答")}</strong></div>
            <div class="detail-item"><span>診療URL</span><strong>${esc(appointment.videoUrl)}</strong></div>
            <div class="detail-item"><span>注意</span><strong>通信不良時はクリニックから連絡</strong></div>
          </div>
          <div class="action-row">
            <button class="soft-button" data-action="patient-view" data-view="patientQuestionnaire">問診を確認</button>
            <button class="ghost-button" data-action="patient-view" data-view="patientDashboard">戻る</button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderPatientOrders(patient) {
  const appointments = data.appointments.filter((appointment) => appointment.patientId === patient.id);
  const appointment = appointments[0];
  const rx = getPrescriptionByAppointment(appointment.id);
  const payment = getPaymentByAppointment(appointment.id);
  const paymentHistory = data.payments.filter((item) => item.patientId === patient.id);
  const showReceiving = hasAddon("B");
  const methodStatus = paymentMethodStatus(payment);
  const rows = showReceiving
    ? (rx?.items || [])
        .map((item) => {
          const inventory = getInventory(item.inventoryItemId);
          return `
            <tr>
              <td>${esc(inventory?.name)}</td>
              <td>${esc(item.quantity)}${esc(inventory?.unit || "")}</td>
              <td>${yen(item.unitPrice)}</td>
              <td>${badge(item.stockReserved ? "在庫引当済み" : "未処理")}</td>
            </tr>
          `;
        })
        .join("")
    : "";
  return `
    ${renderViewTitle("支払い方法・履歴", "診療前はカード登録、診療後は確定した支払い状態と履歴を確認します。")}
    <div class="patient-grid">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>支払い方法</h2>
            <p>診療前に登録だけ行い、請求金額は医師の診療後に確定します。</p>
          </div>
          ${badge(methodStatus)}
        </div>
        <div class="panel-body">
          <div class="detail-list">
            <div class="detail-item"><span>登録状態</span><strong>${badge(methodStatus)}</strong></div>
            <div class="detail-item"><span>方法</span><strong>${esc(payment?.method || "未登録")}</strong></div>
            <div class="detail-item"><span>請求タイミング</span><strong>診療後に確定</strong></div>
            <div class="detail-item"><span>事前請求</span><strong>なし</strong></div>
          </div>
          <div class="workflow-note" style="margin-top:12px;">カード登録は未回収防止のための確認です。問診回答やカード登録だけで診療完了、購入確定、請求確定にはなりません。</div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>${showReceiving ? "支払いと受け取り状況" : "支払い状況"}</h2>
            <p>医師の診療後に確定した内容だけがここに表示されます。</p>
          </div>
        </div>
        <div class="panel-body">
          <div class="detail-list">
            <div class="detail-item"><span>支払い</span><strong>${badge(payment?.status || "未請求")}</strong></div>
            <div class="detail-item"><span>支払い方法</span><strong>${esc(payment?.method || "未確定")}</strong></div>
            <div class="detail-item"><span>金額</span><strong>${payment ? yen(payment.amount) : "-"}</strong></div>
            <div class="detail-item"><span>支払い日時</span><strong>${esc(payment?.paidAt || "-")}</strong></div>
            ${showReceiving ? `<div class="detail-item"><span>受け取り方法</span><strong>${esc(rx?.deliveryMethod || "未確定")}</strong></div>` : ""}
            ${showReceiving ? `<div class="detail-item"><span>発送/受け取り</span><strong>${badge(rx?.shippingStatus || "未処理")}</strong></div>` : ""}
            ${showReceiving ? `<div class="detail-item"><span>追跡番号</span><strong>${esc(rx?.trackingNumber || "-")}</strong></div>` : ""}
          </div>
          <div class="workflow-note" style="margin-top:12px;">問診の回答だけでは診療完了にも支払い確定にもなりません。医師またはクリニックが診療後に確定した内容だけを案内します。</div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>履歴</h2></div>
        <div class="panel-body">
          <div class="timeline">
            ${paymentHistory
              .map((item) => {
                const linkedAppointment = getAppointment(item.appointmentId);
                return `<div class="timeline-row"><time>${esc(linkedAppointment?.date || "-")}</time><div><strong>${yen(item.amount)}</strong><br>${badge(item.status)} <span class="muted">${esc(item.method)}</span></div></div>`;
              })
              .join("") || `<div class="empty">支払い履歴はまだありません。</div>`}
          </div>
        </div>
      </section>
      ${showReceiving ? `<section class="panel">
        <div class="panel-header"><h2>確定内容</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>品目</th><th>数量</th><th>単価</th><th>状態</th></tr></thead>
            <tbody>${rows || `<tr><td colspan="4" class="empty">診療後に確定した内容が表示されます。</td></tr>`}</tbody>
          </table>
        </div>
      </section>` : ""}
    </div>
  `;
}

function renderPatientAppointmentDetail(appointment) {
  const doctor = getDoctor(appointment.doctorId);
  const menu = getMenu(appointment.menuId);
  const response = getQuestionnaireByAppointment(appointment.id);
  const rx = getPrescriptionByAppointment(appointment.id);
  const payment = getPaymentByAppointment(appointment.id);
  const details = [
    ["予約日時", `${appointment.date} ${appointment.startTime}-${appointment.endTime}`],
    ["診療メニュー", `${menu?.name} / ${menu?.type}`],
    ["担当医", doctor?.name],
    ["診療ステータス", appointment.status],
    ["オンライン診療URL", appointment.videoUrl],
    ["支払い方法", paymentMethodStatus(payment)],
    ["問診", response?.status || "未回答"],
    ["支払い", payment?.status || "未請求"],
    ...(hasAddon("B") ? [["発送/受け取り", rx?.shippingStatus || "未処理"]] : []),
    ["クリニックからの連絡", appointment.patientMessage],
  ];
  return `
    <div class="detail-list">
      ${details.map(([key, value]) => `<div class="detail-item"><span>${esc(key)}</span><strong>${["診療ステータス", "支払い方法", "問診", "支払い", "発送/受け取り"].includes(key) ? badge(value) : esc(value)}</strong></div>`).join("")}
    </div>
  `;
}

function renderPatientMenus() {
  return `
    ${renderViewTitle("診療メニュー一覧", "オンライン診療メニューを選択して予約へ進みます。")}
    <div class="menu-grid">
      ${data.menus
        .map(
          (menu) => `
            <article class="menu-item">
              <h3>${esc(menu.name)}</h3>
              <p>${esc(menu.note)}</p>
              <div class="detail-list">
                <div class="detail-item"><span>区分</span><strong>${esc(menu.type)}</strong></div>
                <div class="detail-item"><span>所要時間</span><strong>${menu.duration}分</strong></div>
              </div>
              <div class="price-line">
                <strong>${yen(menu.price)}</strong>
                <button class="primary-button" data-action="patient-book-menu" data-id="${menu.id}">予約</button>
              </div>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderPatientBooking() {
  return `
    ${renderViewTitle("予約画面", "日付、時間枠、メニューを選んで予約します。")}
    <section class="panel">
      <div class="panel-header"><h2>予約作成</h2></div>
      <div class="panel-body">
        <form class="form-grid" data-form="patient-booking">
          <div class="field">
            <label>診療メニュー</label>
            <select name="menuId">
              ${data.menus.map((menu) => `<option value="${menu.id}">${esc(menu.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>医師</label>
            <select name="doctorId">
              ${data.doctors.map((doctor) => `<option value="${doctor.id}">${esc(doctor.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>日付</label>
            <input type="date" name="date" value="2026-05-26">
          </div>
          <div class="field">
            <label>時間枠</label>
            <select name="time">
              <option value="09:30">09:30</option>
              <option value="10:00">10:00</option>
              <option value="14:30">14:30</option>
              <option value="16:00">16:00</option>
            </select>
          </div>
          <div class="field full">
            <button class="primary-button" type="submit">予約確定</button>
          </div>
        </form>
      </div>
    </section>
  `;
}

function renderPatientQuestionnaire(patient) {
  const appointment = data.appointments.find((item) => item.patientId === patient.id);
  const response = getQuestionnaireByAppointment(appointment.id);
  const payment = getPaymentByAppointment(appointment.id);
  const methodStatus = paymentMethodStatus(payment);
  const isSubmitted = response?.status !== "未回答";
  return `
    ${renderViewTitle("問診回答画面", "予約に紐づく問診フォームです。送信後は再回答依頼がある場合のみ編集できます。")}
    <section class="panel">
      <div class="panel-header"><h2>${esc(getMenu(appointment.menuId)?.name)} の問診</h2>${badge(response?.status || "未回答")}</div>
      <div class="panel-body">
        <div class="workflow-note" style="margin-bottom:12px;">問診前に支払い方法を確認します。現在の登録状態: ${badge(methodStatus)}。請求は診療後に確定します。</div>
        <form class="form-grid" data-form="patient-questionnaire">
          <div class="field full">
            <label>現在の症状・相談内容</label>
            <textarea name="symptom" ${isSubmitted ? "disabled" : ""}>${esc(response?.answers?.[0]?.answer || "")}</textarea>
          </div>
          <div class="field">
            <label>既往歴</label>
            <select name="history" ${isSubmitted ? "disabled" : ""}>
              <option>特になし</option>
              <option>あり</option>
            </select>
          </div>
          <div class="field">
            <label>添付ファイル</label>
            <input type="file" ${isSubmitted ? "disabled" : ""}>
          </div>
          <div class="field full">
            <label>同意チェック</label>
            <select name="consent" ${isSubmitted ? "disabled" : ""}>
              <option>オンライン診療の注意事項に同意</option>
            </select>
          </div>
          <div class="field full">
            <button class="primary-button" type="submit" ${isSubmitted ? "disabled" : ""}>送信</button>
          </div>
        </form>
        ${isSubmitted ? `<div class="restricted" style="margin-top:12px;">送信済みです。患者側からは編集できません。</div>` : ""}
      </div>
    </section>
  `;
}

function renderPatientMypage(patient) {
  const history = data.appointments.filter((appointment) => appointment.patientId === patient.id);
  return `
    ${renderViewTitle("マイページ", "基本情報、本人確認、同意書、過去診療履歴を確認します。")}
    <div class="patient-grid">
      <section class="panel">
        <div class="panel-header"><h2>基本情報</h2></div>
        <div class="panel-body">${renderPatientDetail(patient)}</div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>診療/注文履歴</h2></div>
        <div class="panel-body">
          <div class="timeline">
            ${history
              .map((appointment) => {
                const rx = getPrescriptionByAppointment(appointment.id);
                return `<div class="timeline-row"><time>${esc(appointment.date)}</time><div><strong>${esc(getMenu(appointment.menuId)?.name)}</strong><br>${badge(appointment.status)} ${rx ? badge(rx.shippingStatus) : ""}</div></div>`;
              })
              .join("")}
          </div>
        </div>
      </section>
    </div>
  `;
}

function handleClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  const id = target.dataset.id;
  const view = target.dataset.view;
  state.toast = "";

  if (action === "login-admin") {
    state.session = "admin";
    state.adminView = "dashboard";
  }
  if (action === "login-patient") {
    state.session = "patient";
    state.patientView = "patientDashboard";
  }
  if (action === "logout") {
    state.session = null;
  }
  if (action === "admin-view") {
    state.adminView = view;
  }
  if (action === "patient-view") {
    state.patientView = view;
  }
  if (action === "set-admin-role") {
    state.adminRole = target.dataset.role;
    setToast(`${roleLabels[state.adminRole]} 権限で表示しています。`);
  }
  if (action === "set-demo-plan") {
    state.demoPlan = target.dataset.plan;
    setToast(`${activePlan().label}の画面構成に切り替えました。`);
  }
  if (action === "patient-enter-video") {
    state.videoPatientJoined = true;
    state.videoRoomStatus = state.videoClinicJoined ? "診療中" : "患者待機中";
    setToast("患者側が診療ルームに入室しました。");
  }
  if (action === "patient-leave-video") {
    state.videoPatientJoined = false;
    state.videoRoomStatus = state.videoClinicJoined ? "診療中" : "接続前";
    setToast("患者側が診療ルームから退出しました。");
  }
  if (action === "clinic-start-video") {
    const appointment = getAppointment(state.selectedAppointmentId) || data.appointments[0];
    state.videoClinicJoined = true;
    state.videoRoomStatus = "診療中";
    appointment.status = "診療中";
    addAudit("編集", "Appointments", appointment.id, "ビデオ診療を開始");
    setToast("クリニック側でビデオ診療を開始しました。");
  }
  if (action === "toggle-video-demo") {
    setToast("カメラ/マイクの実制御は外部ビデオサービス側で行います。");
  }
  if (action === "end-video-session") {
    const appointment = getAppointment(state.selectedAppointmentId) || data.appointments[0];
    state.videoClinicJoined = false;
    state.videoRoomStatus = "診療後";
    appointment.status = "医師確認中";
    addAudit("編集", "Appointments", appointment.id, "ビデオ診療を終了");
    setToast("ビデオ診療を終了し、医師確認中にしました。");
  }
  if (action === "select-inventory") {
    state.selectedInventoryId = id;
  }
  if (action === "select-patient") {
    state.selectedPatientId = id;
  }
  if (action === "select-appointment") {
    state.selectedAppointmentId = id;
    const rx = getPrescriptionByAppointment(id);
    if (rx) state.selectedPrescriptionId = rx.id;
    if (state.adminView === "dashboard") state.adminView = "appointments";
  }
  if (action === "open-consultation") {
    state.selectedAppointmentId = id;
    const rx = getPrescriptionByAppointment(id);
    if (rx) state.selectedPrescriptionId = rx.id;
    state.adminView = "consultation";
  }
  if (action === "select-prescription") {
    state.selectedPrescriptionId = id;
  }
  if (action === "jump-patient-appointments") {
    const appointment = data.appointments.find((item) => item.patientId === state.selectedPatientId);
    if (appointment) state.selectedAppointmentId = appointment.id;
    state.adminView = "appointments";
  }
  if (action === "mark-questionnaire-checked") {
    const response = getQuestionnaireByAppointment(state.selectedAppointmentId);
    if (response) {
      response.status = "確認済み";
      addAudit("編集", "QuestionnaireResponses", response.id, "問診を確認済みに変更");
      setToast("問診を確認済みにしました。");
    }
  }
  if (action === "request-reanswer") {
    const response = getQuestionnaireByAppointment(state.selectedAppointmentId);
    if (response) {
      response.status = "未回答";
      response.answers = [];
      response.submittedAt = "";
      addAudit("編集", "QuestionnaireResponses", response.id, "再回答依頼を発行");
      setToast("患者に再回答依頼を出しました。");
    }
  }
  if (action === "complete-consultation") completeConsultation();
  if (action === "face-to-face") switchToFaceToFace();
  if (action === "confirm-prescription") confirmPrescription();
  if (action === "mark-paid") markPaid();
  if (action === "ship-prescription") shipPrescription();
  if (action === "cancel-prescription") cancelPrescription();
  if (action === "patient-book-menu") {
    state.patientView = "booking";
    setToast("選択したメニューで予約を作成できます。");
  }
  if (action === "fake-export") {
    setToast("CSVエクスポートは本実装でファイル出力に接続します。");
  }

  render();
}

function handleChange(event) {
  const target = event.target;
  if (target.dataset.action === "appointment-status-filter") {
    state.appointmentStatusFilter = target.value;
    render();
  }
}

function handleInput(event) {
  const target = event.target;
  if (target.dataset.action === "appointment-search") {
    state.appointmentSearch = target.value;
    render();
  }
}

function handleSubmit(event) {
  const form = event.target;
  const formName = form.dataset.form;
  if (!formName) return;
  event.preventDefault();
  state.toast = "";

  if (formName === "stock-transaction") submitStockTransaction(form);
  if (formName === "consultation") submitConsultation(form);
  if (formName === "patient-booking") submitPatientBooking(form);
  if (formName === "patient-questionnaire") submitPatientQuestionnaire(form);
  render();
}

function submitStockTransaction(form) {
  const item = getInventory(state.selectedInventoryId);
  if (!item || !canEditInventory()) return;
  const formData = new FormData(form);
  const type = String(formData.get("type"));
  const quantity = Number(formData.get("quantity"));
  const memo = String(formData.get("memo") || "");
  if (!Number.isFinite(quantity) || quantity <= 0) {
    setToast("数量は1以上で入力してください。");
    return;
  }
  if (type === "stock_out" && item.currentStock < quantity) {
    setToast("現在庫を超える出庫はできません。");
    return;
  }
  if (type === "stock_in") item.currentStock += quantity;
  if (type === "stock_out") item.currentStock -= quantity;
  if (type === "adjustment") item.currentStock = quantity;
  const transaction = {
    id: `TRX-${String(data.transactions.length + 1).padStart(3, "0")}`,
    itemId: item.id,
    type,
    quantity,
    actor: roleLabels[state.adminRole],
    memo,
    createdAt: nowLabel(),
  };
  data.transactions.unshift(transaction);
  addAudit("作成", "InventoryTransactions", transaction.id, `${item.name} の ${type} を登録`);
  setToast("在庫変動を登録しました。");
}

function submitConsultation(form) {
  if (!canMedicalAction()) return;
  const appointment = getAppointment(state.selectedAppointmentId);
  let consultation = getConsultationByAppointment(appointment.id);
  const formData = new FormData(form);
  if (!consultation) {
    consultation = {
      id: `CON-${String(data.consultations.length + 1).padStart(3, "0")}`,
      appointmentId: appointment.id,
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
      doctorNote: "",
      resultNote: "",
      faceToFaceRequired: false,
      status: "診療中",
      nextMemo: "",
    };
    data.consultations.push(consultation);
  }
  consultation.doctorNote = String(formData.get("doctorNote") || consultation.doctorNote || "");
  consultation.resultNote = String(formData.get("resultNote") || consultation.resultNote || "");
  consultation.nextMemo = String(formData.get("nextMemo") || "");
  appointment.status = "医師確認中";
  consultation.status = "医師確認中";
  addAudit("編集", "ConsultationRecords", consultation.id, "診療メモを保存");
  setToast("診療メモを保存しました。");
}

function submitPatientBooking(form) {
  const patient = data.patients[0];
  const formData = new FormData(form);
  const time = String(formData.get("time"));
  const appointment = {
    id: `APT-${String(data.appointments.length + 1).padStart(3, "0")}`,
    patientId: patient.id,
    doctorId: String(formData.get("doctorId")),
    menuId: String(formData.get("menuId")),
    date: String(formData.get("date")),
    startTime: time,
    endTime: addMinutes(time, 20),
    status: "問診未回答",
    videoUrl: "予約確定後に発行",
    adminMemo: "患者側から作成",
    patientMessage: "予約が完了しました。問診に回答してください。",
  };
  data.appointments.unshift(appointment);
  data.questionnaireResponses.unshift({
    id: `QRS-${String(data.questionnaireResponses.length + 1).padStart(3, "0")}`,
    appointmentId: appointment.id,
    patientId: patient.id,
    submittedAt: "",
    status: "未回答",
    answers: [],
    doctorMemo: "",
  });
  state.selectedAppointmentId = appointment.id;
  state.patientView = "patientDashboard";
  setToast("予約を作成しました。次に問診へ進めます。");
}

function addMinutes(time, minutes) {
  const [hour, minute] = time.split(":").map(Number);
  const date = new Date(2026, 4, 24, hour, minute + minutes);
  return date.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
}

function submitPatientQuestionnaire(form) {
  const patient = data.patients[0];
  const appointment = data.appointments.find((item) => item.patientId === patient.id);
  const response = getQuestionnaireByAppointment(appointment.id);
  if (!response || response.status !== "未回答") return;
  const formData = new FormData(form);
  response.answers = [
    { question: "現在の症状・相談内容", answer: String(formData.get("symptom") || "") },
    { question: "既往歴", answer: String(formData.get("history") || "") },
    { question: "同意確認", answer: String(formData.get("consent") || "") },
  ];
  response.status = "未確認";
  response.submittedAt = nowLabel();
  appointment.status = "問診回答済み";
  state.patientView = "patientDashboard";
  setToast("問診を送信しました。");
}

function completeConsultation() {
  if (!canMedicalAction()) return;
  const appointment = getAppointment(state.selectedAppointmentId);
  const consultation = getConsultationByAppointment(appointment.id);
  if (appointment) appointment.status = "完了";
  if (consultation) consultation.status = "診療完了";
  addAudit("編集", "Appointments", appointment.id, "診療完了に変更");
  setToast("診療を完了にしました。");
}

function switchToFaceToFace() {
  if (!canMedicalAction()) return;
  const appointment = getAppointment(state.selectedAppointmentId);
  const consultation = getConsultationByAppointment(appointment.id);
  if (appointment) {
    appointment.status = "対面診療へ切替";
    appointment.patientMessage = "対面診療をご案内します。クリニックからの連絡をお待ちください。";
  }
  if (consultation) {
    consultation.faceToFaceRequired = true;
    consultation.status = "対面診療へ切替";
  }
  addAudit("編集", "Appointments", appointment.id, "対面診療へ切替");
  setToast("対面診療への切替を患者画面に反映しました。");
}

function confirmPrescription() {
  if (!canMedicalAction()) return;
  const rx = getPrescription(state.selectedPrescriptionId);
  if (!rx) return;
  const expired = rx.items.some((item) => daysUntil(getInventory(item.inventoryItemId).expirationDate) < 0);
  if (expired) {
    rx.status = "在庫不足";
    setToast("期限切れロットが含まれているため、引当できません。");
    return;
  }
  const insufficient = rx.items.some((item) => getInventory(item.inventoryItemId).currentStock < item.quantity);
  if (insufficient) {
    rx.status = "在庫不足";
    setToast("在庫数が不足しています。");
    return;
  }
  rx.status = "在庫引当済み";
  rx.shippingStatus = "発送待ち";
  rx.items.forEach((item) => {
    item.stockReserved = true;
    const inv = getInventory(item.inventoryItemId);
    data.transactions.unshift({
      id: `TRX-${String(data.transactions.length + 1).padStart(3, "0")}`,
      itemId: inv.id,
      type: "reserved",
      quantity: item.quantity,
      actor: roleLabels[state.adminRole],
      memo: `${rx.appointmentId} に引当`,
      createdAt: nowLabel(),
    });
  });
  const appointment = getAppointment(rx.appointmentId);
  if (appointment) appointment.status = "処方確定";
  addAudit("編集", "Prescriptions", rx.id, "処方確定と在庫引当");
  setToast("処方を確定し、在庫引当を記録しました。");
}

function markPaid() {
  if (!canShippingAction()) return;
  const rx = getPrescription(state.selectedPrescriptionId);
  if (!rx) return;
  rx.paymentStatus = "決済済み";
  const payment = getPaymentByAppointment(rx.appointmentId);
  if (payment) {
    payment.status = "決済済み";
    payment.paidAt = nowLabel();
  }
  addAudit("編集", "Payments", rx.appointmentId, "決済済みに変更");
  setToast("決済ステータスを更新しました。");
}

function shipPrescription() {
  if (!canShippingAction()) return;
  const rx = getPrescription(state.selectedPrescriptionId);
  if (!rx) return;
  if (!rx.items.every((item) => item.stockReserved)) {
    setToast("発送前に在庫引当が必要です。");
    return;
  }
  rx.shippingStatus = "発送済み";
  rx.status = "発送済み";
  rx.trackingNumber = rx.trackingNumber || "TRK-260524-001";
  rx.items.forEach((item) => {
    const inv = getInventory(item.inventoryItemId);
    inv.currentStock = Math.max(0, inv.currentStock - item.quantity);
    data.transactions.unshift({
      id: `TRX-${String(data.transactions.length + 1).padStart(3, "0")}`,
      itemId: inv.id,
      type: "stock_out",
      quantity: item.quantity,
      actor: roleLabels[state.adminRole],
      memo: `${rx.id} 発送完了`,
      createdAt: nowLabel(),
    });
  });
  addAudit("編集", "Prescriptions", rx.id, "発送済みと出庫を記録");
  setToast("発送済みにし、出庫履歴を記録しました。");
}

function cancelPrescription() {
  if (!canShippingAction()) return;
  const rx = getPrescription(state.selectedPrescriptionId);
  if (!rx) return;
  rx.status = "キャンセル";
  rx.shippingStatus = "キャンセル";
  rx.items.forEach((item) => {
    if (item.stockReserved) {
      item.stockReserved = false;
      const inv = getInventory(item.inventoryItemId);
      data.transactions.unshift({
        id: `TRX-${String(data.transactions.length + 1).padStart(3, "0")}`,
        itemId: inv.id,
        type: "reservation_cancelled",
        quantity: item.quantity,
        actor: roleLabels[state.adminRole],
        memo: `${rx.id} キャンセル`,
        createdAt: nowLabel(),
      });
    }
  });
  addAudit("編集", "Prescriptions", rx.id, "キャンセルと引当解除");
  setToast("キャンセルし、引当解除履歴を記録しました。");
}

function render() {
  if (!state.session) {
    app.innerHTML = renderLogin();
    return;
  }
  app.innerHTML = state.session === "patient" ? renderPatientShell() : renderAdminShell();
}

document.addEventListener("click", handleClick);
document.addEventListener("change", handleChange);
document.addEventListener("input", handleInput);
document.addEventListener("submit", handleSubmit);

render();
