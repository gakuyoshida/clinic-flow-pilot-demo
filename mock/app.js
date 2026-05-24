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
    { appointmentId: "APT-001", patientId: "PAT-001", amount: 3300, status: "未請求", method: "手動入力", paidAt: "" },
    { appointmentId: "APT-003", patientId: "PAT-003", amount: 5500, status: "決済待ち", method: "銀行振込", paidAt: "" },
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
  { id: "dashboard", label: "ダッシュボード", icon: "D" },
  { id: "inventory", label: "在庫一覧", icon: "I" },
  { id: "patients", label: "患者一覧", icon: "P" },
  { id: "appointments", label: "予約一覧", icon: "A" },
  { id: "questionnaire", label: "問診回答", icon: "Q" },
  { id: "consultation", label: "診療詳細", icon: "M" },
  { id: "prescriptions", label: "処方/発送", icon: "R" },
  { id: "audit", label: "監査ログ", icon: "L" },
];

const patientNav = [
  { id: "patientDashboard", label: "ダッシュボード", icon: "D" },
  { id: "menus", label: "診療メニュー", icon: "M" },
  { id: "booking", label: "予約", icon: "A" },
  { id: "patientQuestionnaire", label: "問診", icon: "Q" },
  { id: "mypage", label: "マイページ", icon: "P" },
];

const roleLabels = {
  super_admin: "super_admin",
  clinic_admin: "clinic_admin",
  doctor: "doctor",
  staff: "staff",
  patient: "patient",
};

const statusColors = {
  予約済み: "blue",
  問診未回答: "amber",
  問診回答済み: "blue",
  診療待ち: "amber",
  診療中: "blue",
  医師確認中: "violet",
  処方確定: "green",
  決済待ち: "amber",
  発送待ち: "amber",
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

function stockBadge(item) {
  if (item.currentStock <= 0) return badge("在庫不足");
  if (item.currentStock <= item.minimumStock) return badge("最低在庫以下");
  return badge("有効");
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
          <h1>在庫とオンライン診療を一つの画面で追う</h1>
          <p>
            小規模クリニックの予約、問診、診療ステータス、処方、発送、在庫アラートをまとめて確認する検証用MVPです。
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
              <span><strong>管理者ログイン</strong><span>ダッシュボード、在庫、予約、診療、処方を確認</span></span>
              <span aria-hidden="true">+</span>
            </button>
            <button class="login-option" data-action="login-patient">
              <span><strong>患者ログイン</strong><span>予約、問診、診療状況、発送状況を確認</span></span>
              <span aria-hidden="true">+</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderAdminShell() {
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
          ${adminNav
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
    audit: renderAudit,
  };
  return (views[state.adminView] || renderDashboard)();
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
  const todayAppointments = data.appointments.filter((appointment) => appointment.date === "2026-05-24");
  const pendingQuestionnaires = data.questionnaireResponses.filter((response) => response.status === "未確認" || response.status === "未回答");
  const waitingVisits = data.appointments.filter((appointment) => ["診療待ち", "診療中", "医師確認中"].includes(appointment.status));
  const shippingQueue = data.prescriptions.filter((prescription) => ["処方確定", "在庫引当済み", "発送待ち"].includes(prescription.status) || ["発送待ち", "未処理"].includes(prescription.shippingStatus));
  const stockAlerts = data.inventory.filter((item) => item.currentStock <= item.minimumStock);
  const expiryAlerts = data.inventory.filter((item) => daysUntil(item.expirationDate) <= 30);
  const unpaid = data.payments.filter((payment) => payment.status !== "決済済み");

  return `
    ${renderViewTitle("管理者ダッシュボード", "予約、問診、診療、在庫、発送を一画面で確認します。")}
    <div class="kpi-grid">
      ${renderKpi("本日の予約", todayAppointments.length, "オンライン診療枠")}
      ${renderKpi("未対応問診", pendingQuestionnaires.length, "未回答を含む")}
      ${renderKpi("診療待ち", waitingVisits.length, "医師確認中まで")}
      ${renderKpi("処方/発送待ち", shippingQueue.length, "手動ステータス管理")}
      ${renderKpi("在庫アラート", stockAlerts.length, "最低在庫以下")}
      ${renderKpi("期限注意", expiryAlerts.length, "30日以内/期限切れ")}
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
                    <tr data-action="select-appointment" data-id="${appointment.id}">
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

function renderKpi(label, value, note) {
  return `<div class="kpi"><span>${esc(label)}</span><strong>${value}</strong><small>${esc(note)}</small></div>`;
}

function renderAlerts() {
  const alerts = [];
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
    ${renderViewTitle("在庫一覧", "薬剤、医療資材、サプリ、物販商品の状態を確認します。", `<button class="ghost-button" data-action="fake-export">CSV</button>`)}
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
    ${renderViewTitle("患者一覧", "必要最小限の情報を一覧表示し、詳細で予約・問診・配送先を確認します。")}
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
    ${renderViewTitle("予約一覧", "医師別、日付別、ステータス別に確認する前段の一覧です。")}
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
    ["支払い", payment?.status || "未作成"],
    ["患者メッセージ", appointment.patientMessage],
    ["管理メモ", appointment.adminMemo],
  ];
  return `
    <div class="detail-list">
      ${details.map(([key, value]) => `<div class="detail-item"><span>${esc(key)}</span><strong>${key === "ステータス" ? badge(value) : esc(value)}</strong></div>`).join("")}
    </div>
    <div class="action-row">
      <button class="soft-button" data-action="admin-view" data-view="questionnaire">問診を見る</button>
      <button class="soft-button" data-action="admin-view" data-view="consultation">診療へ</button>
      <button class="soft-button" data-action="admin-view" data-view="prescriptions">処方/発送へ</button>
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

function renderConsultation() {
  const selected = getAppointment(state.selectedAppointmentId) || data.appointments[0];
  const patient = getPatient(selected.patientId);
  const q = getQuestionnaireByAppointment(selected.id);
  const consultation = getConsultationByAppointment(selected.id);
  return `
    ${renderViewTitle("診療詳細", "診療メモ、診療結果、処方候補、対面診療切替を医師が手動で管理します。")}
    <div class="panel-grid">
      <section class="panel">
        <div class="panel-header"><h2>診療対象</h2></div>
        <div class="panel-body">
          ${renderAppointmentDetail(selected)}
          <h3>患者基本情報</h3>
          ${renderPatientDetail(patient)}
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>診療メモ</h2></div>
        <div class="panel-body">
          ${renderConsultationEditor(selected, q, consultation)}
        </div>
      </section>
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
          <button class="ghost-button" data-action="logout">ログアウト</button>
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
    menus: () => renderPatientMenus(patient),
    booking: () => renderPatientBooking(patient),
    patientQuestionnaire: () => renderPatientQuestionnaire(patient),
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
  return `
    ${renderViewTitle("患者ダッシュボード", "次回予約、問診、支払い、発送/受け取り状況を確認します。")}
    <div class="patient-grid">
      <section class="panel">
        <div class="panel-header"><h2>次回予約</h2></div>
        <div class="panel-body">
          ${renderPatientAppointmentDetail(next)}
          <div class="action-row">
            <button class="primary-button" data-action="patient-view" data-view="patientQuestionnaire">問診を確認</button>
            <button class="soft-button" data-action="patient-view" data-view="booking">予約する</button>
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2>ステータス</h2></div>
        <div class="panel-body">
          <div class="timeline">
            <div class="timeline-row"><time>問診</time><div>${badge(response?.status || "未回答")}</div></div>
            <div class="timeline-row"><time>診療</time><div>${badge(next.status)}</div></div>
            <div class="timeline-row"><time>支払い</time><div>${badge(payment?.status || "未請求")}</div></div>
            <div class="timeline-row"><time>発送/受け取り</time><div>${badge(rx?.shippingStatus || "未処理")}</div></div>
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
    ["問診", response?.status || "未回答"],
    ["支払い", payment?.status || "未請求"],
    ["発送/受け取り", rx?.shippingStatus || "未処理"],
    ["クリニックからの連絡", appointment.patientMessage],
  ];
  return `
    <div class="detail-list">
      ${details.map(([key, value]) => `<div class="detail-item"><span>${esc(key)}</span><strong>${["診療ステータス", "問診", "支払い", "発送/受け取り"].includes(key) ? badge(value) : esc(value)}</strong></div>`).join("")}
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
  const isSubmitted = response?.status !== "未回答";
  return `
    ${renderViewTitle("問診回答画面", "予約に紐づく問診フォームです。送信後は再回答依頼がある場合のみ編集できます。")}
    <section class="panel">
      <div class="panel-header"><h2>${esc(getMenu(appointment.menuId)?.name)} の問診</h2>${badge(response?.status || "未回答")}</div>
      <div class="panel-body">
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

