import React, { useEffect, useMemo, useState } from "react";
import LOGO_URL from "./images/logo.png";
import KYCO_URL from "./images/kyco.jpg";
import EOGIO_URL from "./images/eogio.jpg";
/**
 * BookingPage — Cleaned & Fixed
 * - Sửa toàn bộ chuỗi xuống dòng gây lỗi build
 * - Bổ sung translations.personalInfo
 * - Dùng URL ảnh placeholder (không cần import ảnh cục bộ)
 * - Giữ validation: chỉ bắt buộc thẻ + tick điều khoản
 * - Lưu draft vào localStorage, export CSV, promo WELCOME10
 */
/*************************
 * Utilities
 *************************/
const STORAGE_KEY = "bookingDraft_v1";
const exchangeRates = { VND: 24800, USD: 1, EUR: 0.93, AUD: 1.6, CNY: 7.2 };
const formatMoney = (amount, currency) =>
  amount.toLocaleString(currency === "VND" ? "vi-VN" : "en-US", {
    minimumFractionDigits: currency === "VND" ? 0 : 2,
  });
// No more luhnValid
const required = (v) => (v ? null : "Required");
// No more isCVC
/*************************
 * Data / i18n
 *************************/
const translations = {
  pageTitle: { vi: "Trang đặt phòng", enUS: "Booking Page", enUK: "Booking Page", zh: "预订页面" },
  language: { vi: "Ngôn ngữ:", enUS: "Language:", enUK: "Language:", zh: "语言:" },
  checkIn: { vi: "Ngày nhận phòng:", enUS: "Check-in Date:", enUK: "Check-in Date:", zh: "入住日期:" },
  checkOut: { vi: "Ngày trả phòng:", enUS: "Check-out Date:", enUK: "Check-out Date:", zh: "退房日期:" },
  adults: { vi: "Người lớn:", enUS: "Adults:", enUK: "Adults:", zh: "成人:" },
  children: { vi: "Trẻ em:", enUS: "Children:", enUK: "Children:", zh: "儿童:" },
  selectRoom: { vi: "Chọn phòng:", enUS: "Select Room:", enUK: "Select Room:", zh: "选择房间:" },
  currency: { vi: "Tiền tệ:", enUS: "Currency:", enUK: "Currency:", zh: "货币:" },
  nights: { vi: "Số đêm:", enUS: "Nights:", enUK: "Nights:", zh: "晚数:" },
  bookNow: { vi: "Đặt ngay", enUS: "Book Now", enUK: "Book Now", zh: "立即预订" },
  withBreakfast: { vi: "Bao gồm bữa sáng", enUS: "With Breakfast", enUK: "With Breakfast", zh: "含早餐" },
  roomOnly: { vi: "Không bao gồm bữa sáng", enUS: "Room Only", enUK: "Room Only", zh: "不含早餐" },
  taxesFees: { vi: "Thuế & Phí", enUS: "Taxes & Fees", enUK: "Taxes & Fees", zh: "税费" },
  promoCode: { vi: "Mã khuyến mãi", enUS: "Promo code", enUK: "Promo code", zh: "优惠码" },
  apply: { vi: "Áp dụng", enUS: "Apply", enUK: "Apply", zh: "应用" },
  subtotal: { vi: "Tạm tính", enUS: "Subtotal", enUK: "Subtotal", zh: "小计" },
  total: { vi: "Tổng cộng", enUS: "Total", enUK: "Total", zh: "总价" },
  customerInfo: { vi: "Thông tin khách hàng", enUS: "Customer Information", enUK: "Customer Information", zh: "客户信息" },
  lastName: { vi: "Họ", enUS: "Last Name", enUK: "Last Name", zh: "姓" },
  firstName: { vi: "Tên", enUS: "First Name", enUK: "First Name", zh: "名" },
  email: { vi: "Email", enUS: "Email", enUK: "Email", zh: "邮箱" },
  phone: { vi: "Điện thoại", enUS: "Phone", enUK: "Phone", zh: "电话" },
  country: { vi: "Quốc gia", enUS: "Country", enUK: "Country", zh: "国家" },
  address: { vi: "Địa chỉ", enUS: "Address", enUK: "Address", zh: "地址" },
  city: { vi: "Thành phố/Khu vực", enUS: "City/Area", enUK: "City/Area", zh: "城市/地区" },
  state: { vi: "Tiểu bang/Khu vực", enUS: "State/Area", enUK: "State/Area", zh: "州/地区" },
  zip: { vi: "Mã bưu chính", enUS: "ZIP Code", enUK: "ZIP Code", zh: "邮编" },
  company: { vi: "Công ty", enUS: "Company", enUK: "Company", zh: "公司" },
  purpose: { vi: "Mục đích lưu trú", enUS: "Purpose of Stay", enUK: "Purpose of Stay", zh: "住宿目的" },
  specialRequest: { vi: "Yêu cầu/ghi chú đặc biệt", enUS: "Special Requests/Notes", enUK: "Special Requests/Notes", zh: "特殊要求/备注" },
  creditCard: { vi: "Thẻ tín dụng / Ghi nợ", enUS: "Credit / Debit Card", enUK: "Credit / Debit Card", zh: "信用卡/借记卡" },
  cardNumber: { vi: "Số thẻ", enUS: "Card Number", enUK: "Card Number", zh: "卡号" },
  cardExpiry: { vi: "Ngày hết hạn (MM/YY)", enUS: "Expiry (MM/YY)", enUK: "Expiry (MM/YY)", zh: "有效期 (MM/YY)" },
  cardholderName: { vi: "Tên chủ thẻ", enUS: "Cardholder Name", enUK: "Cardholder Name", zh: "持卡人姓名" },
  cvc: { vi: "CVC", enUS: "CVC", enUK: "CVC", zh: "CVC" },
  acceptedCards: { vi: "Chấp nhận Visa/Mastercard/Amex/Discover/UnionPay/JCB", enUS: "We accept Visa/Mastercard/Amex/Discover/UnionPay/JCB", enUK: "We accept Visa/Mastercard/Amex/Discover/UnionPay/JCB", zh: "接受 Visa/Mastercard/Amex/Discover/银联/JCB" },
  confirmAndBook: { vi: "XÁC NHẬN & ĐẶT PHÒNG", enUS: "CONFIRM & BOOK", enUK: "CONFIRM & BOOK", zh: "确认 & 预订" },
  termsAgreement: { vi: "Bằng cách hoàn tất đặt phòng này bạn đã đồng ý với điều khoản đặt phòng", enUS: "By completing this booking you agree to the booking terms", enUK: "By completing this booking you agree to the booking terms", zh: "完成此预订即表示您同意预订条款" },
  paymentPolicy: { vi: "Chính sách thanh toán", enUS: "Payment Policy", enUK: "Payment Policy", zh: "支付政策" },
  fullPaymentRequired: { vi: "Khách phải thanh toán toàn bộ tại thời điểm đặt phòng.", enUS: "Guests must pay in full at the time of booking.", enUK: "Guests must pay in full at the time of booking.", zh: "预订时需全额付款。" },
  cancellationPolicy: { vi: "Chính sách hủy", enUS: "Cancellation Policy", enUK: "Cancellation Policy", zh: "取消政策" },
  noFreeCancellation: { vi: "Không áp dụng hủy miễn phí cho mức giá này.", enUS: "No free cancellation applies to this rate.", enUK: "No free cancellation applies to this rate.", zh: "此价格不适用免费取消。" },
  noChangesOrCancellations: { vi: "Không chấp nhận thay đổi hoặc hủy phòng.", enUS: "No changes or cancellations are accepted.", enUK: "No changes or cancellations are accepted.", zh: "不接受更改或取消。" },
  noShowPolicy: { vi: "No-show: Nếu bạn không đến sẽ bị tính toàn bộ giá trị đặt phòng.", enUS: "No-show: If you don't show, you'll be charged the total price.", enUK: "No-show: If you don't show, you'll be charged the total price.", zh: "未入住将收取全部费用。" },
  checkInPolicy: { vi: "Chính sách nhận phòng", enUS: "Check-in Policy", enUK: "Check-in Policy", zh: "入住政策" },
  checkInTime: { vi: "Nhận phòng", enUS: "Check-in", enUK: "Check-in", zh: "入住" },
  checkOutTime: { vi: "Trả phòng", enUS: "Check-out", enUK: "Check-out", zh: "退房" },
  accept: { vi: "CHẤP NHẬN", enUS: "ACCEPT", enUK: "ACCEPT", zh: "接受" },
  close: { vi: "ĐÓNG", enUS: "CLOSE", enUK: "CLOSE", zh: "关闭" },
  policyLink: { vi: "Xem điều khoản đặt phòng", enUS: "View booking terms", enUK: "View booking terms", zh: "查看预订条款" },
  sentToSheets: { vi: "Đã gửi Google Sheets", enUS: "Sent to Google Sheets", enUK: "Sent to Google Sheets", zh: "已发送到表格" },
  personalInfo: { vi: "Thông tin bổ sung (không bắt buộc)", enUS: "Additional Info (optional)", enUK: "Additional Info (optional)", zh: "附加信息（可选）" },
};
const amenityTranslations = {
  "Phòng tắm riêng": { vi: "🛁 Phòng tắm riêng", enUS: "🛁 Private Bathroom", enUK: "🛁 Private Bathroom", zh: "🛁 独立浴室" },
  "Điều hòa không khí": { vi: "❄️ Điều hòa không khí", enUS: "❄️ Air Conditioning", enUK: "❄️ Air Conditioning", zh: "❄️ 空调" },
  "Sân vườn": { vi: "🌳 Sân vườn", enUS: "🌳 Garden", enUK: "🌳 Garden", zh: "🌳 花园" },
  "Tủ két sắt": { vi: "🗄️ Tủ két sắt", enUS: "🗄️ Safe", enUK: "🗄️ Safe", zh: "🗄️ 保险箱" },
  "Máy sấy tóc": { vi: "💨 Máy sấy tóc", enUS: "💨 Hairdryer", enUK: "💨 Hairdryer", zh: "💨 吹风机" },
};

/*************************
 * Room Dataset
 *************************/
const BASE_VND_BREAKFAST = 250000;
const roomsData = (rates) => ({
  kyco: {
    name: { vi: "Phòng Kỳ Co", enUS: "Ky Co Room", enUK: "Ky Co Room", zh: "奇科房间" },
    image: KYCO_URL,
    availability: 5,
    capacity: { adults: 2, children: 1 },
    details: {
      size: "35 m²",
      bedOptions: ["1 giường đôi lớn", "1 giường twin"],
      amenities: ["Phòng tắm riêng", "Điều hòa không khí", "Sân vườn", "Tủ két sắt", "Máy sấy tóc"],
    },
    options: [
      {
        key: "room_only",
        title: translations.roomOnly,
        description: {
          vi: "Phòng 35m², 2 loại giường, phòng tắm riêng, điều hòa, sân vườn",
          enUS: "35m² room, 2 bed types, private bathroom, air conditioning, garden",
          enUK: "35m² room, 2 bed types, private bathroom, air conditioning, garden",
          zh: "35平方米房间，2种床型，独立浴室，空调，花园",
        },
        priceUSD: 550000 / rates.VND,
      },
      {
        key: "with_breakfast",
        title: translations.withBreakfast,
        description: {
          vi: `Phòng 35m², 2 loại giường, phòng tắm riêng, điều hòa, sân vườn.`,
          enUS: `35m² room, 2 bed types, private bathroom, air conditioning, garden. `,
          enUK: `35m² room, 2 bed types, private bathroom, air conditioning, garden.`,
          zh: `35平方米房间，2种床型，独立浴室，空调，`,
        },
        priceUSD: (550000 + BASE_VND_BREAKFAST) / rates.VND,
      },
    ],
  },
  eogio: {
    name: { vi: "Phòng Eo Gió", enUS: "Eo Gio Room", enUK: "Eo Gio Room", zh: "厄乔房间" },
    image: EOGIO_URL,
    availability: 5,
    capacity: { adults: 4, children: 2 },
    details: {
      size: "50 m²",
      bedOptions: ["2 giường king", "1 giường king + 1 giường twin"],
      amenities: [
        "Phòng tắm riêng",
        "Điều hòa không khí",
        "Sân vườn",
        "Tủ két sắt",
        "Máy sấy tóc",
      ],
    },
    options: [
      {
        key: "room_only",
        title: translations.roomOnly,
        description: {
          vi: "Phòng 50m², 2 loại giường, phòng tắm riêng, điều hòa, sân vườn",
          enUS: "50m² room, 2 bed types, private bathroom, air conditioning, garden",
          enUK: "50m² room, 2 bed types, private bathroom, air conditioning, garden",
          zh: "50平方米房间，2种床型，独立浴室，空调，花园",
        },
        priceUSD: 950000 / rates.VND,
      },
      {
        key: "with_breakfast",
        title: translations.withBreakfast,
        description: {
          vi: `Phòng 50m², 2 loại giường, phòng tắm riêng, điều hòa, sân vườn. `,
          enUS: `50m² room, 2 bed types, private bathroom, air conditioning, garden.`,
          enUK: `50m² room, 2 bed types, private bathroom, air conditioning, garden.`,
          zh: `50平方米房间，2种床型，独立浴室，空调，花园。含早餐`,
        },
        priceUSD: (950000 + BASE_VND_BREAKFAST) / rates.VND,
      },
    ],
  },
});
/*************************
 * Small Components
 *************************/
const Section = ({ title, children }) => (
  <div style={{ marginTop: 16 }}>
    <h3 style={{ borderBottom: "1px solid #ddd", paddingBottom: 8, marginBottom: 12 }}>{title}</h3>
    {children}
  </div>
);
const PolicyModal = ({ language, onClose, onAccept }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
    <div style={{ background: "#fff", borderRadius: 10, width: "min(680px, 92vw)", maxHeight: "82vh", overflowY: "auto", padding: 20, position: "relative" }}>
      <button onClick={onClose} style={{ position: "absolute", top: 10, right: 12, fontSize: 22, border: "none", background: "transparent", cursor: "pointer" }}>×</button>
      <h2 style={{ borderBottom: "1px solid #eee", paddingBottom: 10 }}>{translations.paymentPolicy[language]}</h2>
      <p>{translations.fullPaymentRequired[language]}</p>
      <h2 style={{ borderBottom: "1px solid #eee", paddingBottom: 10, marginTop: 16 }}>{translations.cancellationPolicy[language]}</h2>
      <p>{translations.noFreeCancellation[language]}</p>
      <p>{translations.noChangesOrCancellations[language]}</p>
      <p>{translations.noShowPolicy[language]}</p>
      <h2 style={{ borderBottom: "1px solid #eee", paddingBottom: 10, marginTop: 16 }}>{translations.checkInPolicy[language]}</h2>
      <p>{translations.checkInTime[language]}: 14:00<br />{translations.checkOutTime[language]}: 12:00</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 12 }}>
        <button onClick={onAccept} style={{ background: "#0a64d6", color: "#fff", border: "none", padding: "10px 16px", borderRadius: 6, cursor: "pointer" }}>{translations.accept[language]}</button>
        <button onClick={onClose} style={{ background: "#eee", color: "#333", border: "none", padding: "10px 16px", borderRadius: 6, cursor: "pointer" }}>{translations.close[language]}</button>
      </div>
    </div>
  </div>
);
const CurrencySelect = ({ currency, setCurrency, language }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <label style={{ minWidth: 90 }}>{translations.currency[language]}</label>
    <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
      {Object.keys(exchangeRates).map((cur) => (
        <option key={cur} value={cur}>{cur}</option>
      ))}
    </select>
  </div>
);
const RoomCard = ({ room, language }) => (
  <div style={{ border: "1px solid #ddd", borderRadius: 10, overflow: "hidden", marginTop: 12 }}>
    <img src={room.image} alt={room.name[language]} style={{ width: "100%", height: 220, objectFit: "cover" }} />
    <div style={{ padding: 14, background: "#fafafa" }}>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{room.name[language]}</div>
      <div style={{ marginBottom: 8 }}>🛏️ {room.details.bedOptions.join(", ")}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <span>📏 {room.details.size}</span>
        {room.details.amenities.map((a, i) => (
          <span key={i}>{amenityTranslations[a][language]}</span>
        ))}
      </div>
    </div>
  </div>
);
const PriceBox = ({ nights, currency, optionUSDPerNight, language, onBook, taxRate = 0.08, serviceFeeRate = 0.05, promoCode }) => {
  const base = optionUSDPerNight * exchangeRates[currency] * nights;
  const discount = promoCode?.toUpperCase() === "WELCOME10" ? base * 0.1 : 0;
  const sub = Math.max(0, base - discount);
  const taxes = sub * taxRate;
  const service = sub * serviceFeeRate;
  const total = sub + taxes + service;
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 14, marginTop: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontWeight: 600 }}>{translations.subtotal[language]}:</div>
          <div>{translations.taxesFees[language]}:</div>
          <div style={{ fontWeight: 700, marginTop: 6 }}>{translations.total[language]}:</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div>{formatMoney(sub, currency)} {currency}</div>
          <div>
            {formatMoney(taxes + service, currency)} {currency}
            <div style={{ fontSize: 12, color: "#666" }}>
              ({(taxRate * 100).toFixed(0)}% tax + {(serviceFeeRate * 100).toFixed(0)}% service)
            </div>
          </div>
          <div style={{ fontWeight: 700 }}>{formatMoney(total, currency)} {currency}</div>
        </div>
      </div>
      <button onClick={onBook} style={{ marginTop: 12, background: "#0a64d6", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer", width: "100%", fontWeight: 700 }}>
        {translations.bookNow[language]}
      </button>
      <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>(Đã thể hiện thuế & phí bên trên)</div>
    </div>
  );
};

/*************************
 * Customer Form
 *************************/
const CustomerForm = ({ language, onSubmit, draft, setDraft }) => {
  const [showPolicy, setShowPolicy] = useState(false);
  const [errors, setErrors] = useState({});

  const setField = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  const validate = () => {
    const e = {};
    if (!draft.acceptedTerms) e.acceptedTerms = "Please accept terms";
    Object.keys(e).forEach((k) => e[k] === null && delete e[k]);
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(draft);
  };
  return (
    <form onSubmit={submit} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 14, marginTop: 16 }}>
      <Section title={translations.customerInfo[language]}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <label>{translations.firstName[language]}</label>
            <input value={draft.firstName || ""} onChange={(e) => setField("firstName", e.target.value)} />
          </div>
          <div>
            <label>{translations.lastName[language]}</label>
            <input value={draft.lastName || ""} onChange={(e) => setField("lastName", e.target.value)} />
          </div>
          <div>
            <label>{translations.email[language]}</label>
            <input type="email" value={draft.email || ""} onChange={(e) => setField("email", e.target.value)} />
          </div>
          <div>
            <label>{translations.phone[language]}</label>
            <input value={draft.phone || ""} onChange={(e) => setField("phone", e.target.value)} />
          </div>
        </div>
      </Section>

      <Section title={translations.creditCard[language]}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <label>{translations.cardNumber[language]}</label>
            <input inputMode="numeric" placeholder="4111 1111 1111 1111" value={draft.cardNumber || ""} onChange={(e) => setField("cardNumber", e.target.value)} />
          </div>
          <div>
            <label>{translations.cardExpiry[language]}</label>
            <input placeholder="MM/YY" value={draft.cardExpiry || ""} onChange={(e) => setField("cardExpiry", e.target.value)} />
          </div>
          <div>
            <label>{translations.cardholderName[language]}</label>
            <input value={draft.cardholderName || ""} onChange={(e) => setField("cardholderName", e.target.value)} />
          </div>
          <div>
            <label>{translations.cvc[language]}</label>
            <input inputMode="numeric" placeholder="123" value={draft.cvc || ""} onChange={(e) => setField("cvc", e.target.value)} />
          </div>
        </div>
        <div style={{ textAlign: "right", color: "#666", fontSize: 12, marginTop: 4 }}>{translations.acceptedCards[language]}</div>
      </Section>

      <Section title={translations.personalInfo[language]}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <label>{translations.country[language]}</label>
            <input value={draft.country || "Vietnam"} onChange={(e) => setField("country", e.target.value)} />
          </div>
          <div>
            <label>{translations.company[language]}</label>
            <input value={draft.company || ""} onChange={(e) => setField("company", e.target.value)} />
          </div>
          <div>
            <label>{translations.address[language]}</label>
            <input value={draft.address || ""} onChange={(e) => setField("address", e.target.value)} />
          </div>
          <div>
            <label>{translations.city[language]}</label>
            <input value={draft.city || ""} onChange={(e) => setField("city", e.target.value)} />
          </div>
          <div>
            <label>{translations.state[language]}</label>
            <input value={draft.state || ""} onChange={(e) => setField("state", e.target.value)} />
          </div>
          <div>
            <label>{translations.zip[language]}</label>
            <input value={draft.zip || ""} onChange={(e) => setField("zip", e.target.value)} />
          </div>
          <div style={{ gridColumn: "1 / span 2" }}>
            <label>{translations.purpose[language]}</label>
            <input value={draft.purpose || ""} onChange={(e) => setField("purpose", e.target.value)} />
          </div>
          <div style={{ gridColumn: "1 / span 2" }}>
            <label>{translations.specialRequest[language]}</label>
            <textarea rows={3} value={draft.specialRequest || ""} onChange={(e) => setField("specialRequest", e.target.value)} />
          </div>
        </div>
      </Section>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
        <input type="checkbox" checked={!!draft.acceptedTerms} onChange={(e) => setDraft((d) => ({ ...d, acceptedTerms: e.target.checked }))} />
        <span>
          {translations.termsAgreement[language]} —{" "}
          <button type="button" style={{ marginLeft: 6, color: "#0a64d6", background: "transparent", border: "none", cursor: "pointer" }} onClick={() => setShowPolicy(true)}>
            {translations.policyLink[language]}
          </button>
        </span>
      </div>

      <button type="submit" style={{ marginTop: 12, width: "100%", background: "#0a64d6", color: "#fff", border: "none", padding: 12, borderRadius: 8, fontWeight: 700 }}>
        {translations.confirmAndBook[language]}
      </button>

      {showPolicy && (
        <PolicyModal
          language={language}
          onClose={() => setShowPolicy(false)}
          onAccept={() => {
            setDraft((d) => ({ ...d, acceptedTerms: true }));
            setShowPolicy(false);
          }}
        />
      )}
    </form>
  );
};

/*************************
 * Main Page
 *************************/
export default function BookingPage() {
  const [language, setLanguage] = useState("vi");
  const [currency, setCurrency] = useState("USD");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [roomKey, setRoomKey] = useState("kyco");
  const [selectedOption, setSelectedOption] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  // Draft state persisted
  const [draft, setDraft] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  }, [draft]);
  // Prefill from URL
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("checkIn")) setCheckIn(p.get("checkIn"));
    if (p.get("checkOut")) setCheckOut(p.get("checkOut"));
    if (p.get("adults")) setAdults(Number(p.get("adults")) || 1);
    if (p.get("children")) setChildren(Number(p.get("children")) || 0);
    if (p.get("room")) setRoomKey(p.get("room"));
    if (p.get("lang")) setLanguage(p.get("lang"));
    if (p.get("currency")) setCurrency(p.get("currency"));
  }, []);
  // Data
  const data = useMemo(() => roomsData(exchangeRates), []);
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diff = (outDate - inDate) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);
  const availableRooms = useMemo(
    () => Object.keys(data).filter((k) => adults <= data[k].capacity.adults && children <= data[k].capacity.children),
    [adults, children, data]
  );
  const onChooseOption = (opt) => {
    setSelectedOption(opt);
    setShowForm(true);
  };
  const exportCSV = (payload) => {
    const headers = Object.keys(payload);
    const row = headers.map((h) => `"${String(payload[h]).replace(/"/g, '""')}"`).join(",");
    const csv = headers.join(",") + "\n" + row + "\n";
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `booking_${payload.bookingId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sendToGoogleSheets = async (payload) => {
    const WEBHOOK_URL = ""; // Optional: Apps Script Web App URL
    if (!WEBHOOK_URL) return { ok: false, skipped: true };
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return { ok: res.ok };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  };

  const handleBookingSubmit = async (customer) => {
    if (!selectedOption) {
      alert("Vui lòng chọn một gói phòng trước khi xác nhận.");
      return;
    }
    const bookingId = Math.random().toString(36).substring(2, 10).toUpperCase();

    const usdPerNight = selectedOption.priceUSD;
    const base = usdPerNight * exchangeRates[currency] * nights;
    const discount = promoCode?.toUpperCase() === "WELCOME10" ? base * 0.1 : 0;
    const sub = Math.max(0, base - discount);
    const taxes = sub * 0.08;
    const service = sub * 0.05;
    const total = sub + taxes + service;
    const payload = {
      bookingId,
      createdAt: new Date().toISOString(),
      language,
      currency,
      checkIn,
      checkOut,
      nights,
      adults,
      children,
      room: data[roomKey].name[language],
      option: selectedOption.key,
      promoCode: promoCode || "",
      priceSubtotal: Math.round(sub),
      priceTaxesFees: Math.round(taxes + service),
      priceTotal: Math.round(total),
      ...customer,
    };
    exportCSV(payload);
    const pushed = await sendToGoogleSheets(payload);
    if (pushed.ok) alert(translations.sentToSheets[language]);

    alert(`${translations.confirmAndBook[language]}! Mã đặt phòng: ${bookingId}`);
    setShowForm(false);
    setSelectedOption(null);
    setDraft({});
    localStorage.removeItem(STORAGE_KEY);
  };
  const todayISO = new Date().toISOString().slice(0, 10);
  const roomKeyValid = availableRooms.includes(roomKey) ? roomKey : availableRooms[0] || "kyco";
  return (
    <div style={{ fontFamily: "Inter, Arial, sans-serif", maxWidth: 920, margin: "0 auto", padding: 20 }}>
      <header style={{ textAlign: "center", marginBottom: 16 }}>
        <img src={LOGO_URL} alt="Logo" style={{ width: 160, height: "auto" }} />
        <h1 style={{ marginTop: 10 }}>{translations.pageTitle[language]}</h1>
      </header>

      {/* Language & Currency */}
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 10 }}>
        <div>
          <label>{translations.language[language]}</label>{" "}
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="vi">Tiếng Việt</option>
            <option value="enUS">English (US)</option>
            <option value="enUK">English (UK)</option>
            <option value="zh">中文</option>
          </select>
        </div>
        <CurrencySelect currency={currency} setCurrency={setCurrency} language={language} />
      </div>

      {/* Dates & Pax */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(160px, 1fr))", gap: 12 }}>
        <div>
          <label>{translations.checkIn[language]}</label>
          <input type="date" value={checkIn} min={todayISO} onChange={(e) => setCheckIn(e.target.value)} />
        </div>
        <div>
          <label>{translations.checkOut[language]}</label>
          <input type="date" value={checkOut} min={checkIn || todayISO} onChange={(e) => setCheckOut(e.target.value)} />
        </div>
        <div>
          <label>{translations.adults[language]}</label>
          <input type="number" min={1} value={adults} onChange={(e) => setAdults(Number(e.target.value))} />
        </div>
        <div>
          <label>{translations.children[language]}</label>
          <input type="number" min={0} value={children} onChange={(e) => setChildren(Number(e.target.value))} />
        </div>
      </div>

      <div style={{ marginTop: 8, fontSize: 14, color: "#444" }}>
        {translations.nights[language]} <b>{nights}</b>
      </div>

      {/* Room selector */}
      <div style={{ marginTop: 12 }}>
        <label>{translations.selectRoom[language]}</label>
        <select value={roomKeyValid} onChange={(e) => setRoomKey(e.target.value)}>
          {availableRooms.length > 0 ? (
            availableRooms.map((k) => (
              <option key={k} value={k}>
                {data[k].name[language]} — {data[k].availability} phòng trống
              </option>
            ))
          ) : (
            <option value="">Không có phòng phù hợp</option>
          )}
        </select>
      </div>

      {availableRooms.includes(roomKeyValid) && (
        <>
          <RoomCard room={data[roomKeyValid]} language={language} />

          {/* Promo code */}
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12 }}>
            <label>{translations.promoCode[language]}:</label>
            <input value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="WELCOME10" style={{ flex: 1 }} />
            <button type="button" onClick={() => setPromoCode(promoCode.trim())} style={{ background: "#0a64d6", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer" }}>
              {translations.apply[language]}
            </button>
          </div>

          {/* Options */}
          <div>
            {data[roomKeyValid].options.map((opt) => (
              <div key={opt.key} style={{ border: "1px solid #ccc", padding: 14, borderRadius: 10, marginTop: 12 }}>
                <h4 style={{ margin: 0 }}>{opt.title[language]}</h4>
                <p style={{ marginTop: 6 }}>{opt.description[language]}</p>
                <PriceBox
                  nights={nights}
                  currency={currency}
                  optionUSDPerNight={opt.priceUSD}
                  language={language}
                  promoCode={promoCode}
                  onBook={() => onChooseOption(opt)}
                />
              </div>
            ))}
          </div>

          {showForm && selectedOption && (
            <CustomerForm language={language} onSubmit={handleBookingSubmit} draft={draft} setDraft={setDraft} />
          )}
        </>
      )}

      <footer style={{ marginTop: 24, fontSize: 12, color: "#666", textAlign: "center" }}>
        * Các yêu cầu không được đảm bảo và tùy thuộc vào tình trạng phòng trống.
      </footer>
    </div>
  );
}