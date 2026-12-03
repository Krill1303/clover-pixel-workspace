export type TabId = 'dashboard' | 'finance' | 'calendar' | 'tasks' | 'horoscope'

export const TABS: { id: TabId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'finance', label: 'Tài chính' },
  { id: 'calendar', label: 'Lịch' },
  { id: 'tasks', label: 'Nhiệm vụ' },
  { id: 'horoscope', label: 'Tử vi' },
]

export const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Nhắc lịch 14:00',
    body: 'Họp review giao diện Cozy 16-bit cùng nhóm sản phẩm.',
    time: '15 phút trước',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Chuỗi Streak đạt 7 ngày',
    body: 'Vườn cỏ vừa mọc thêm +2 Cỏ 4 lá may mắn!',
    time: '2 giờ trước',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Hạn mức chi hôm nay',
    body: 'Còn 190.000đ trong hạn mức an toàn 245.000đ/ngày.',
    time: 'Hôm qua',
    unread: false,
  },
]

export const MOCK_MINI_WEEK = [
  { label: 'T2', day: 30, hasEvent: false, isToday: false },
  { label: 'T3', day: 1, hasEvent: true, isToday: false },
  { label: 'T4', day: 2, hasEvent: true, isToday: false },
  { label: 'T5', day: 3, hasEvent: true, isToday: true },
  { label: 'T6', day: 4, hasEvent: true, isToday: false },
  { label: 'T7', day: 5, hasEvent: false, isToday: false },
  { label: 'CN', day: 6, hasEvent: true, isToday: false },
]

export const MOCK_EVENTS = [
  { id: 'e1', time: '09:00', day: 'Hôm nay', title: 'Đọc sách & ghi chú sáng', tag: 'Cá nhân', status: 'Xong' },
  { id: 'e2', time: '14:00', day: 'Hôm nay', title: 'Họp review giao diện Pixel UI', tag: 'Công việc', status: 'Sắp tới' },
  { id: 'e3', time: '18:30', day: 'Hôm nay', title: 'Chạy bộ công viên 5km', tag: 'Sức khỏe', status: 'Lên lịch' },
  { id: 'e4', time: '10:00', day: 'T6 • 04/12', title: 'Cà phê trao đổi dự án cá nhân', tag: 'Kết nối', status: 'Lên lịch' },
  { id: 'e5', time: '08:00', day: 'CN • 06/12', title: 'Tổng kết tuần & dọn bàn học', tag: 'Cá nhân', status: 'Lên lịch' },
]

export const MOCK_QUICK_NOTES = [
  { id: 'qn1', text: 'Nhớ mua chậu sen đá nhỏ để cạnh màn hình.', tag: 'Góc bàn' },
  { id: 'qn2', text: 'Chuẩn bị 3 câu hỏi cho buổi họp 14:00 chiều nay.', tag: 'Công việc' },
  { id: 'qn3', text: 'Rằm tháng 10 âm lịch (24/11) đã qua — chuẩn bị mùng 1 tháng 11 (10/12).', tag: 'Âm lịch' },
]

export interface MockTask {
  id: string
  title: string
  category: string
  done: boolean
  reward: number
}

export const INITIAL_MOCK_TASKS: MockTask[] = [
  { id: 't1', title: 'Hoàn thiện bảng màu Cozy 16-bit xanh pastel', category: 'Thiết kế', done: true, reward: 1 },
  { id: 't2', title: 'Kiểm tra responsive 5 tab trên điện thoại', category: 'Frontend', done: false, reward: 1 },
  { id: 't3', title: 'Ghi chép sổ chi tiêu & tổng kết cuối ngày', category: 'Cá nhân', done: false, reward: 2 },
]

export const MOCK_HABITS = [
  { id: 'h1', title: 'Uống đủ 2 lít nước lọc', streak: '12 ngày', progress: 85 },
  { id: 'h2', title: 'Đọc 20 trang sách mỗi tối', streak: '7 ngày', progress: 70 },
  { id: 'h3', title: 'Thiền tĩnh tâm 10 phút', streak: '5 ngày', progress: 100 },
]

export const MOCK_WEEKLY_STATS = [
  { day: 'T2', done: 4, total: 5 },
  { day: 'T3', done: 5, total: 5 },
  { day: 'T4', done: 3, total: 5 },
  { day: 'T5', done: 4, total: 5 },
  { day: 'T6', done: 5, total: 5 },
  { day: 'T7', done: 3, total: 4 },
  { day: 'CN', done: 2, total: 3 },
]

export const FINANCE_CATEGORIES = ['Tất cả', 'Ăn uống', 'Học tập', 'Di chuyển', 'Tiết kiệm', 'Thu nhập'] as const

export const MOCK_TRANSACTIONS = [
  { id: 'tx1', title: 'Cà phê sữa đá & bánh mì sáng', category: 'Ăn uống', date: '03/12', amount: '-55.000đ', type: 'expense' as const },
  { id: 'tx2', title: 'Cơm trưa văn phòng + nước ép', category: 'Ăn uống', date: '03/12', amount: '-65.000đ', type: 'expense' as const },
  { id: 'tx3', title: 'Thanh toán dự án UI Freelance', category: 'Thu nhập', date: '02/12', amount: '+4.500.000đ', type: 'income' as const },
  { id: 'tx4', title: 'Đổ xăng & gửi xe tuần này', category: 'Di chuyển', date: '02/12', amount: '-95.000đ', type: 'expense' as const },
  { id: 'tx5', title: 'Sách thiết kế Pixel Art & Game UI', category: 'Học tập', date: '01/12', amount: '-240.000đ', type: 'expense' as const },
  { id: 'tx6', title: 'Chuyển hũ tiết kiệm tháng 12', category: 'Tiết kiệm', date: '01/12', amount: '-2.000.000đ', type: 'expense' as const },
  { id: 'tx7', title: 'Lương chính tháng 12 (đợt 1)', category: 'Thu nhập', date: '01/12', amount: '+8.000.000đ', type: 'income' as const },
  { id: 'tx8', title: 'Mua trái cây & sữa hạt', category: 'Ăn uống', date: '30/11', amount: '-145.000đ', type: 'expense' as const },
]

export const MOCK_THREE_JARS = [
  { label: 'Hũ Thiết yếu (50%)', pct: 52, amount: '3.120.000đ', tone: 'green' as const },
  { label: 'Hũ Tiết kiệm (30%)', pct: 32, amount: '2.000.000đ', tone: 'sun' as const },
  { label: 'Hũ Hưởng thụ (20%)', pct: 16, amount: '960.000đ', tone: 'coral' as const },
]

export const MOCK_BUDGETS = [
  { label: 'Ăn uống & Cà phê', used: 62, detail: '1.860.000 / 3.000.000đ', tone: 'green' as const },
  { label: 'Học tập & Sách', used: 40, detail: '400.000 / 1.000.000đ', tone: 'sun' as const },
  { label: 'Di chuyển & Sinh hoạt', used: 78, detail: '1.560.000 / 2.000.000đ', tone: 'coral' as const },
]

// December 2026 calendar cells with Solar + approximate Lunar dates (03/12/2026 = 24/10 Âm lịch)
export const MOCK_CALENDAR_DAYS = [
  null, // Monday blank (Dec 1, 2026 is Tuesday)
  ...Array.from({ length: 31 }, (_, i) => {
    const day = i + 1
    // Dec 1 -> 22/10 lunar; Dec 9 -> 30/10; Dec 10 -> 1/11 lunar
    const lunarOffset = day + 21
    const isNewLunarMonth = lunarOffset === 31
    const lunarLabel =
      lunarOffset <= 30
        ? `${lunarOffset}/10`
        : lunarOffset === 31
          ? '1/11'
          : `${lunarOffset - 30}/11`

    return {
      day,
      lunar: lunarLabel,
      isToday: day === 3,
      isNewLunarMonth,
      hasEvent: [3, 4, 6, 10, 15, 20, 24, 28].includes(day),
    }
  }),
]

export const MOCK_HOROSCOPE_PROFILE = {
  fullName: 'Tôn Thất Trung Hiếu',
  birthDate: '13/03/2003',
  canChiYear: 'Quý Mùi',
  element: 'Dương Liễu Mộc (Gỗ cây dương)',
}

export const MOCK_HOROSCOPE_MODES = {
  today: {
    badge: 'NGÀY CÁT LÀNH',
    periodLabel: 'Thứ Năm • 03/12/2026 (24/10 Âm lịch)',
    canChi: 'Ngày Giáp Tý • Tháng Canh Tý • Năm Bính Ngọ',
    nguHanh: 'Thủy sinh Mộc (Tương sinh mạnh)',
    luckyColor: 'Xanh lá mint, Vàng kem',
    luckyNumber: '04 • 18',
    goodHours: '09:00–11:00 (Tỵ), 15:00–17:00 (Thân)',
    summary:
      'Hôm nay năng lượng Mộc được Thủy nuôi dưỡng — rất hợp khởi động ý tưởng thiết kế, sắp xếp kế hoạch và giữ nhịp làm việc thư thả.',
    details: [
      {
        key: 'work',
        title: 'Công việc',
        score: 90,
        tone: 'green' as const,
        tag: 'Hanh thông',
        note: 'Ý tưởng trực quan đến nhanh và dễ nhận được sự đồng thuận từ đồng đội. Nên chốt các đầu việc quan trọng trước 16:00.',
      },
      {
        key: 'wealth',
        title: 'Tài lộc',
        score: 78,
        tone: 'sun' as const,
        tag: 'Ổn định',
        note: 'Dòng tiền ổn định, có tin vui nhỏ từ công việc phụ. Giữ kỷ luật hạn mức chi tiêu trong ngày để tránh mua sắm cảm tính.',
      },
      {
        key: 'health',
        title: 'Sức khỏe',
        score: 92,
        tone: 'green' as const,
        tag: 'Sung sức',
        note: 'Tinh thần nhẹ nhàng, mắt và cổ vai gáy sẽ thoải mái hơn nếu đứng dậy giãn cơ 5 phút sau mỗi giờ làm việc.',
      },
      {
        key: 'love',
        title: 'Tình cảm',
        score: 84,
        tone: 'coral' as const,
        tag: 'Ấm áp',
        note: 'Một cuộc trò chuyện ngắn hoặc lời hỏi thăm chân thành buổi tối giúp gắn kết mối quan hệ xung quanh.',
      },
    ],
  },
  month: {
    badge: 'THÁNG TĂNG TỐC',
    periodLabel: 'Tháng 12/2026 (Tháng 10–11 Âm lịch)',
    canChi: 'Tháng Canh Tý • Năm Bính Ngọ',
    nguHanh: 'Bích Thượng Thổ — cân bằng Mộc nhờ tiết chế',
    luckyColor: 'Xanh cốm, Trắng kem',
    luckyNumber: '03 • 12 • 27',
    goodHours: 'Buổi sáng 08:30–11:00 các ngày T3, T5',
    summary:
      'Tháng cuối năm thích hợp để thu hoạch các dự án đang dang dở, củng cố quỹ tiết kiệm và dành thời gian nghỉ ngơi tái tạo năng lượng.',
    details: [
      {
        key: 'work',
        title: 'Công việc',
        score: 86,
        tone: 'green' as const,
        tag: 'Thu hoạch',
        note: 'Nửa đầu tháng nhiều đầu việc cần hoàn thiện tỉ mỉ; nửa cuối tháng nhẹ nhàng hơn để nhìn lại thành quả năm 2026.',
      },
      {
        key: 'wealth',
        title: 'Tài lộc',
        score: 82,
        tone: 'sun' as const,
        tag: 'Tích lũy tốt',
        note: 'Ưu tiên chia đều 3 hũ Thu/Chi và trích sẵn khoản dự phòng lễ Tết ngay từ tuần đầu tháng.',
      },
      {
        key: 'health',
        title: 'Sức khỏe',
        score: 80,
        tone: 'green' as const,
        tag: 'Chú ý giấc ngủ',
        note: 'Trời cuối năm se lạnh, nhớ giữ ấm cổ họng, uống nước ấm và duy trì thói quen ngủ trước 23:30.',
      },
      {
        key: 'love',
        title: 'Tình cảm',
        score: 88,
        tone: 'coral' as const,
        tag: 'Hòa hợp',
        note: 'Nhiều dịp gặp gỡ bạn bè cũ và gia đình; sự lắng nghe chân thành mang lại nhiều niềm vui bất ngờ.',
      },
    ],
  },
}
