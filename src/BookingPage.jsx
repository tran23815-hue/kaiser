import React, { useState } from "react";
import logo from "./images/logo.png";
import phongKyCo from "./images/kyco.jpg";
import phongEoGio from "./images/eogio.jpg";

// Component Modal chính sách
const PolicyModal = ({ language, translations, onClose, onAccept }) => (
  <div style={{
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  }}>
    <div style={{
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      maxWidth: '600px',
      maxHeight: '80vh',
      overflowY: 'auto',
      position: 'relative',
    }}>
      <button onClick={onClose} style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        background: 'none',
        border: 'none',
        fontSize: '20px',
        cursor: 'pointer',
      }}>×</button>
      
      <h2 style={{ borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>{translations.paymentPolicy[language]}</h2>
      <p>{translations.fullPaymentRequired[language]}</p>
      <p>{translations.nonRefundable[language]}</p>

      <h2 style={{ borderBottom: "1px solid #ccc", paddingBottom: "10px", marginTop: "20px" }}>{translations.cancellationPolicy[language]}</h2>
      <p>{translations.noFreeCancellation[language]}</p>
      <p>{translations.noChangesOrCancellations[language]}</p>
      <p>{translations.noShowPolicy[language]}</p>

      <h2 style={{ borderBottom: "1px solid #ccc", paddingBottom: "10px", marginTop: "20px" }}>{translations.checkInPolicy[language]}</h2>
      <p>
        {translations.checkInTime[language]}: 14:00<br/>
        {translations.checkOutTime[language]}: 12:00
      </p>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
        <button onClick={onAccept} style={{ padding: '10px 20px', backgroundColor: '#d4af37', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {translations.accept[language]}
        </button>
        <button onClick={onClose} style={{ padding: '10px 20px', backgroundColor: '#ccc', color: 'black', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {translations.close[language]}
        </button>
      </div>
    </div>
  </div>
);

// Component con: Form thông tin khách hàng
const CustomerForm = ({ language, translations, onSubmit }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Vietnam");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [company, setCompany] = useState("");
  const [purpose, setPurpose] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiryMonth, setCardExpiryMonth] = useState("");
  const [cardExpiryYear, setCardExpiryYear] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [cvc, setCvc] = useState("");
  const [isAccepted, setIsAccepted] = useState(false);
  const [showPolicyModal, setShowPolicyModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAccepted) {
      onSubmit({
        firstName,
        lastName,
        email,
        phone,
        country,
        address,
        city,
        state,
        zip,
        company,
        purpose,
        specialRequest,
        cardNumber,
        cardExpiry: `${cardExpiryMonth}/${cardExpiryYear}`,
        cardholderName,
        cvc,
      });
    } else {
      alert("Bạn phải đồng ý với điều khoản đặt phòng để tiếp tục.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "10px",
        marginTop: "20px",
      }}
    >
      <h3 style={{ borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>
        {translations.customerInfo[language]}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        <div>
          <label>{translations.country[language]}</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            style={{ width: "100%", padding: "8px", border: "1px solid #ccc" }}
          />
        </div>
        <div></div>
        <div>
          <label>
            {translations.firstName[language]} <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="text"
            value={firstName}
            required
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div>
          <label>
            {translations.lastName[language]} <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="text"
            value={lastName}
            required
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
        <div>
          <label>
            {translations.email[language]} <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>
            {translations.phone[language]} <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="tel"
            value={phone}
            required
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <h3 style={{ borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>
        {translations.personalInfo[language]}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        <div>
          <label>{translations.address[language]}</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>
        <div>
          <label>{translations.company[language]}</label>
          <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>
        <div>
          <label>{translations.city[language]}</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
        <div>
          <label>{translations.purpose[language]}</label>
          <input
            type="text"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          />
        </div>
        <div>
          <label>{translations.state[language]}</label>
          <input
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
          />
        </div>
        <div>
          <label>{translations.specialRequest[language]}</label>
          <textarea
            value={specialRequest}
            onChange={(e) => setSpecialRequest(e.target.value)}
            style={{ width: "calc(100% - 10px)", minHeight: "60px", padding: "5px" }}
          ></textarea>
        </div>
        <div>
          <label>{translations.zip[language]}</label>
          <input
            type="text"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
          />
        </div>
      </div>
      <p style={{ fontSize: "0.8em", color: "#666", textAlign: "right", marginTop: "0" }}>
        {translations.requestDisclaimer[language]}
      </p>

      <h3 style={{ borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>
        {translations.creditCard[language]}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        <div>
          <label>{translations.cardNumber[language]}</label>
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </div>
        <div>
          <label>{translations.cardExpiry[language]}</label>
          <div style={{ display: "flex", gap: "5px" }}>
            <input
              type="text"
              placeholder="MM"
              value={cardExpiryMonth}
              style={{ width: "50%" }}
              onChange={(e) => setCardExpiryMonth(e.target.value)}
            />
            <input
              type="text"
              placeholder="YY"
              value={cardExpiryYear}
              style={{ width: "50%" }}
              onChange={(e) => setCardExpiryYear(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label>{translations.cardholderName[language]}</label>
          <input
            type="text"
            value={cardholderName}
            onChange={(e) => setCardholderName(e.target.value)}
          />
        </div>
        <div>
          <label>{translations.cvc[language]}</label>
          <input
            type="text"
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
          />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
        <p style={{ margin: "0", fontSize: "0.9em", color: "#666" }}>
          {translations.acceptedCards[language]}
        </p>
      </div>

      <div style={{
          display: 'flex',
          alignItems: 'center',
          marginTop: '20px',
          marginBottom: '10px'
        }}>
          <input
            type="checkbox"
            checked={isAccepted}
            onChange={(e) => setIsAccepted(e.target.checked)}
            style={{ width: 'auto', marginRight: '10px' }}
          />
          <label>
            <span onClick={() => setShowPolicyModal(true)} style={{ color: '#007bff', cursor: 'pointer' }}>
              {translations.termsAgreement[language]}
            </span>
          </label>
      </div>

      <button
        type="submit"
        style={{
          padding: "10px",
          background: "#d4af37",
          color: "white",
          border: "none",
          borderRadius: "5px",
          width: "100%",
          fontSize: "1.2em",
          fontWeight: "bold",
        }}
      >
        {translations.confirmAndBook[language]}
      </button>

      {showPolicyModal && (
        <PolicyModal
          language={language}
          translations={translations}
          onClose={() => setShowPolicyModal(false)}
          onAccept={() => {
            setIsAccepted(true);
            setShowPolicyModal(false);
          }}
        />
      )}
    </form>
  );
};

function BookingPage() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [room, setRoom] = useState("kyco");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [currency, setCurrency] = useState("USD");
  const [language, setLanguage] = useState("vi");

  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const amenityIcons = {
    "Phòng tắm riêng": "🛁 Phòng tắm riêng",
    "Điều hòa không khí": "❄️ Điều hòa không khí",
    "Sân vườn": "🌳 Sân vườn",
    "Ban công": "🏞️ Ban công",
    "Nhìn ra biển": "🌊 Nhìn ra biển",
    "TV màn hình phẳng": "📺 TV màn hình phẳng",
    "Hệ thống cách âm": "🤫 Hệ thống cách âm",
    "Sân hiên": "🌳 Sân hiên",
    "Tủ két sắt": "🗄️ Tủ két sắt",
    "Máy sấy tóc": "💨 Máy sấy tóc",
  };

  const exchangeRates = {
    VND: 24800,
    USD: 1,
    EUR: 0.93,
    AUD: 1.6,
    CNY: 7.2,
  };

  const roomsData = {
    kyco: {
      name: {
        vi: "Phòng Kỳ Co",
        enUS: "Ky Co Room",
        enUK: "Ky Co Room",
        zh: "奇科房间",
      },
      image: phongKyCo,
      availability: 5,
      capacity: { adults: 2, children: 1 },
      details: {
        size: "35 m²",
        bedOptions: ["1 giường đôi lớn", "1 giường twin"],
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
          title: {
            vi: "Không bao gồm bữa sáng",
            enUS: "Room Only",
            enUK: "Room Only",
            zh: "不含早餐",
          },
          description: {
            vi: "Phòng 35m², 2 loại giường, phòng tắm riêng, điều hòa, sân vườn",
            enUS: "35m² room, 2 bed types, private bathroom, air conditioning, garden",
            enUK: "35m² room, 2 bed types, private bathroom, air conditioning, garden",
            zh: "35平方米房间，2种床型，独立浴室，空调，花园",
          },
          priceUSD: 550000 / exchangeRates.VND,
        },
        {
          title: {
            vi: "Bao gồm bữa sáng",
            enUS: "With Breakfast",
            enUK: "With Breakfast",
            zh: "含早餐",
          },
          description: {
            vi: "Phòng 35m², 2 loại giường, phòng tắm riêng, điều hòa, sân vườn. Bao gồm buffet sáng 250.000 VNĐ",
            enUS: "35m² room, 2 bed types, private bathroom, air conditioning, garden. Breakfast included (+250,000 VND)",
            enUK: "35m² room, 2 bed types, private bathroom, air conditioning, garden. Breakfast included (+250,000 VND)",
            zh: "35平方米房间，2种床型，独立浴室，空调，花园。含早餐（+250,000越南盾）",
          },
          priceUSD: (550000 + 250000) / exchangeRates.VND,
        },
      ],
    },
    eogio: {
      name: {
        vi: "Phòng Eo Gió",
        enUS: "Eo Gio Room",
        enUK: "Eo Gio Room",
        zh: "厄乔房间",
      },
      image: phongEoGio,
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
          "Ban công",
          "Nhìn ra biển",
          "Hệ thống cách âm",
          "Sân hiên",
          "TV màn hình phẳng",
        ],
      },
      options: [
        {
          title: {
            vi: "Không bao gồm bữa sáng",
            enUS: "Room Only",
            enUK: "Room Only",
            zh: "不含早餐",
          },
          description: {
            vi: "Phòng 50m², 2 loại giường, phòng tắm riêng, điều hòa, sân vườn",
            enUS: "50m² room, 2 bed types, private bathroom, air conditioning, garden",
            enUK: "50m² room, 2 bed types, private bathroom, air conditioning, garden",
            zh: "50平方米房间，2种床型，独立浴室，空调，花园",
          },
          priceUSD: 950000 / exchangeRates.VND,
        },
        {
          title: {
            vi: "Bao gồm bữa sáng",
            enUS: "With Breakfast",
            enUK: "With Breakfast",
            zh: "含早餐",
          },
          description: {
            vi: "Phòng 50m², 2 loại giường, phòng tắm riêng, điều hòa, sân vườn. Bao gồm buffet sáng 250.000 VNĐ",
            enUS: "50m² room, 2 bed types, private bathroom, air conditioning, garden. Breakfast included (+250,000 VND)",
            enUK: "50m² room, 2 bed types, private bathroom, air conditioning, garden. Breakfast included (+250,000 VND)",
            zh: "50平方米房间，2种床型，独立浴室，空调，花园。含早餐（+250,000越南盾）",
          },
          priceUSD: (950000 + 250000) / exchangeRates.VND,
        },
      ],
    },
  };

  const translations = {
    confirmBooking: {
      vi: "Xác nhận đặt phòng",
      enUS: "Booking Confirmation",
      enUK: "Booking Confirmation",
      zh: "预订确认",
    },
    checkIn: {
      vi: "Ngày nhận phòng:",
      enUS: "Check-in Date:",
      enUK: "Check-in Date:",
      zh: "入住日期:",
    },
    checkOut: {
      vi: "Ngày trả phòng:",
      enUS: "Check-out Date:",
      enUK: "Check-out Date:",
      zh: "退房日期:",
    },
    selectRoom: {
      vi: "Chọn phòng:",
      enUS: "Select Room:",
      enUK: "Select Room:",
      zh: "选择房间:",
    },
    adults: { vi: "Người lớn:", enUS: "Adults:", enUK: "Adults:", zh: "成人:" },
    children: { vi: "Trẻ em:", enUS: "Children:", enUK: "Children:", zh: "儿童:" },
    currency: {
      vi: "Chọn tiền tệ:",
      enUS: "Select Currency:",
      enUK: "Select Currency:",
      zh: "选择货币:",
    },
    nights: { vi: "Số đêm:", enUS: "Nights:", enUK: "Nights:", zh: "晚数:" },
    bookNow: { vi: "Đặt ngay", enUS: "Book Now", enUK: "Book Now", zh: "立即预订" },
    customerInfo: {
      vi: "Thông tin khách hàng",
      enUS: "Customer Information",
      enUK: "Customer Information",
      zh: "客户信息",
    },
    lastName: { vi: "Họ:", enUS: "Last Name:", enUK: "Last Name:", zh: "姓:" },
    firstName: { vi: "Tên:", enUS: "First Name:", enUK: "First Name:", zh: "名:" },
    email: { vi: "Email:", enUS: "Email:", enUK: "Email:", zh: "电子邮件:" },
    phone: { vi: "Điện thoại:", enUS: "Phone:", enUK: "Phone:", zh: "电话:" },
    personalInfo: {
      vi: "Thông tin cá nhân",
      enUS: "Personal Information",
      enUK: "Personal Information",
      zh: "个人信息",
    },
    country: { vi: "Quốc gia", enUS: "Country", enUK: "Country", zh: "国家" },
    address: { vi: "Địa chỉ", enUS: "Address", enUK: "Address", zh: "地址" },
    city: { vi: "Thành phố/Khu vực", enUS: "City/Area", enUK: "City/Area", zh: "城市/地区" },
    state: { vi: "Tiểu bang/Khu vực", enUS: "State/Area", enUK: "State/Area", zh: "州/地区" },
    zip: { vi: "Mã bưu chính (ZIP)", enUS: "ZIP Code", enUK: "ZIP Code", zh: "邮政编码" },
    company: { vi: "Công ty", enUS: "Company", enUK: "Company", zh: "公司" },
    purpose: { vi: "Mục đích lưu trú", enUS: "Purpose of Stay", enUK: "Purpose of Stay", zh: "住宿目的" },
    specialRequest: {
      vi: "Yêu cầu/ghi chú đặc biệt",
      enUS: "Special Requests/Notes",
      enUK: "Special Requests/Notes",
      zh: "特殊要求/备注",
    },
    requestDisclaimer: {
      vi: "* Các yêu cầu không được đảm bảo và tùy thuộc vào tình trạng phòng trống",
      enUS: "* All requests are subject to availability and cannot be guaranteed",
      enUK: "* All requests are subject to availability and cannot be guaranteed",
      zh: "* 所有请求均视供应情况而定，不能保证",
    },
    creditCard: {
      vi: "Thẻ tín dụng / Ghi nợ",
      enUS: "Credit / Debit Card",
      enUK: "Credit / Debit Card",
      zh: "信用卡/借记卡",
    },
    cardNumber: { vi: "Số thẻ", enUS: "Card Number", enUK: "Card Number", zh: "卡号" },
    cardExpiry: {
      vi: "Ngày hết hạn",
      enUS: "Expiry Date",
      enUK: "Expiry Date",
      zh: "有效期",
    },
    cardholderName: {
      vi: "Tên chủ thẻ",
      enUS: "Cardholder Name",
      enUK: "Cardholder Name",
      zh: "持卡人姓名",
    },
    cvc: { vi: "Mã CVC", enUS: "CVC Code", enUK: "CVC Code", zh: "CVC码" },
    acceptedCards: {
      vi: "Chúng tôi chấp nhận Visa, Mastercard, American Express, Discover, UnionPay và JCB.",
      enUS: "We accept Visa, Mastercard, American Express, Discover, UnionPay, and JCB.",
      enUK: "We accept Visa, Mastercard, American Express, Discover, UnionPay, and JCB.",
      zh: "我们接受维萨, 万事达, 美国运通, 发现, 银联和JCB。",
    },
    termsAgreement: {
      vi: "Bằng cách hoàn tất đặt phòng này bạn đã đồng ý với điều khoản đặt phòng",
      enUS: "By completing this booking you agree to the booking terms",
      enUK: "By completing this booking you agree to the booking terms",
      zh: "完成此预订即表示您同意预订条款",
    },
    confirmAndBook: {
      vi: "XÁC NHẬN & ĐẶT PHÒNG",
      enUS: "CONFIRM & BOOK",
      enUK: "CONFIRM & BOOK",
      zh: "确认 & 预订",
    },
    // Các bản dịch cho modal chính sách
    paymentPolicy: {
      vi: "Chính sách thanh toán",
      enUS: "Payment Policy",
      enUK: "Payment Policy",
      zh: "支付政策",
    },
    fullPaymentRequired: {
      vi: "Khách phải thanh toán toàn bộ tại thời điểm đặt phòng.",
      enUS: "Guests must pay in full at the time of booking.",
      enUK: "Guests must pay in full at the time of booking.",
      zh: "客人必须在预订时全额付款。",
    },
    nonRefundable: {
      vi: "Lưu ý rằng khoản thanh toán này không được hoàn lại nếu hủy phòng.",
      enUS: "Please note that this payment is non-refundable upon cancellation.",
      enUK: "Please note that this payment is non-refundable upon cancellation.",
      zh: "请注意，此付款在取消时不可退款。",
    },
    cancellationPolicy: {
      vi: "Chính sách hủy",
      enUS: "Cancellation Policy",
      enUK: "Cancellation Policy",
      zh: "取消政策",
    },
    noFreeCancellation: {
      vi: "Không áp dụng hủy miễn phí cho mức giá này.",
      enUS: "No free cancellation applies to this rate.",
      enUK: "No free cancellation applies to this rate.",
      zh: "此价格不适用免费取消。",
    },
    noChangesOrCancellations: {
      vi: "Không chấp nhận yêu cầu thay đổi hoặc hủy phòng.",
      enUS: "No changes or cancellations are accepted.",
      enUK: "No changes or cancellations are accepted.",
      zh: "不接受任何更改或取消请求。",
    },
    noShowPolicy: {
      vi: "Không đến (No-show): nếu bạn không đến nơi lưu trú, bạn sẽ bị tính phí tương đương toàn bộ giá trị kỳ lưu trú đã đặt.",
      enUS: "No-show: If you don't show up, you will be charged the total price of the booking.",
      enUK: "No-show: If you don't show up, you will be charged the total price of the booking.",
      zh: "未入住：如果您没有入住，您将被收取预订的总价。",
    },
    checkInPolicy: {
      vi: "Chính sách nhận phòng",
      enUS: "Check-in Policy",
      enUK: "Check-in Policy",
      zh: "入住政策",
    },
    checkInTime: {
      vi: "Thời gian nhận phòng",
      enUS: "Check-in Time",
      enUK: "Check-in Time",
      zh: "入住时间",
    },
    checkOutTime: {
      vi: "Thời gian trả phòng",
      enUS: "Check-out Time",
      enUK: "Check-out Time",
      zh: "退房时间",
    },
    accept: { vi: "CHẤP NHẬN", enUS: "ACCEPT", enUK: "ACCEPT", zh: "接受" },
    close: { vi: "ĐÓNG", enUS: "CLOSE", enUK: "CLOSE", zh: "关闭" },
  };

  const getNights = () => {
    if (!checkIn || !checkOut) return 0;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diff = (outDate - inDate) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const nights = getNights();

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setShowCustomerForm(true);
  };

  const handleBookingSubmit = (customerInfo) => {
    if (!selectedOption) {
      alert("Vui lòng chọn một gói phòng trước khi xác nhận.");
      return;
    }

    console.log("Dữ liệu đặt phòng đã sẵn sàng để gửi:", {
      room: roomsData[room].name[language],
      option: selectedOption.title[language],
      nights,
      adults,
      children,
      ...customerInfo,
    });

    const bookingId = Math.random().toString(36).substring(2, 10).toUpperCase();

    alert(
      `${translations.confirmBooking[language]}! Bạn đã đặt thành công phòng "${roomsData[room].name[language]}" với mã đặt phòng: ${bookingId}`
    );
  };

  const availableRooms = Object.keys(roomsData).filter(
    (key) =>
      adults <= roomsData[key].capacity.adults &&
      children <= roomsData[key].capacity.children
  );

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "800px",
        margin: "auto",
        padding: "20px",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <img src={logo} alt="Logo" style={{ width: "150px" }} />
      </div>

      <h1 style={{ textAlign: "center" }}>Trang đặt phòng</h1>

      <label>Language:</label>
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="vi">Tiếng Việt</option>
        <option value="enUS">English (US)</option>
        <option value="enUK">English (UK)</option>
        <option value="zh">中文</option>
      </select>

      <div>
        <label>{translations.checkIn[language]}</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
        />
      </div>
      <div>
        <label>{translations.checkOut[language]}</label>
        <input
          type="date"
          value={checkOut}
          min={checkIn}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>

      <div>
        <label>{translations.adults[language]}</label>
        <input
          type="number"
          min="1"
          value={adults}
          onChange={(e) => setAdults(Number(e.target.value))}
        />
      </div>
      <div>
        <label>{translations.children[language]}</label>
        <input
          type="number"
          min="0"
          value={children}
          onChange={(e) => setChildren(Number(e.target.value))}
        />
      </div>
      <div>
        <label>{translations.selectRoom[language]}</label>
        <select value={room} onChange={(e) => setRoom(e.target.value)}>
          {availableRooms.length > 0 ? (
            availableRooms.map((key) => (
              <option key={key} value={key}>
                {roomsData[key].name[language]} -{" "}
                {roomsData[key].availability} phòng trống
              </option>
            ))
          ) : (
            <option value="">Không có phòng phù hợp</option>
          )}
        </select>
      </div>

      {availableRooms.includes(room) && (
        <>
          <div style={{ margin: "15px 0" }}>
            <img
              src={roomsData[room].image}
              alt={roomsData[room].name[language]}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <div
              style={{
                marginTop: "10px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                padding: "15px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <div
                style={{
                  fontSize: "1.2em",
                  fontWeight: "bold",
                  marginBottom: "10px",
                }}
              >
                {roomsData[room].name[language]}
              </div>
              <div style={{ marginBottom: "10px" }}>
                <span style={{ marginRight: "15px" }}>
                  🛏️ {roomsData[room].details.bedOptions.join(", ")}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  justifyContent: "flex-start",
                }}
              >
                <span style={{ width: "calc(50% - 5px)" }}>
                  <span style={{ marginRight: "5px" }}>📏</span>
                  {roomsData[room].details.size}
                </span>
                {roomsData[room].details.amenities.map((amenity, idx) => (
                  <span key={idx} style={{ width: "calc(50% - 5px)" }}>
                    {amenityIcons[amenity]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label>{translations.currency[language]}</label>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {Object.keys(exchangeRates).map((cur) => (
                <option key={cur} value={cur}>
                  {cur}
                </option>
              ))}
            </select>
          </div>

          <h3>
            {translations.nights[language]} {nights}
          </h3>

          <div>
            {roomsData[room].options.map((option, idx) => {
              const price = (
                option.priceUSD *
                exchangeRates[currency] *
                nights
              ).toLocaleString(currency === "VND" ? "vi-VN" : "en-US", {
                minimumFractionDigits: currency === "VND" ? 0 : 2,
              });
              return (
                <div
                  key={idx}
                  style={{
                    border: "1px solid #ccc",
                    padding: "15px",
                    marginBottom: "15px",
                    borderRadius: "10px",
                  }}
                >
                  <h4>{option.title[language]}</h4>
                  <p>{option.description[language]}</p>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <span style={{ fontWeight: "bold" }}>
                        {price} {currency}
                      </span>
                      <button
                        style={{
                          background: "purple",
                          color: "white",
                          border: "none",
                          padding: "8px",
                          borderRadius: "5px",
                        }}
                        onClick={() => handleOptionClick(option)}
                      >
                        {translations.bookNow[language]}
                      </button>
                    </div>
                    <span style={{ fontSize: "0.8em", color: "#666", marginTop: "5px" }}>
                      (Chưa bao gồm thuế và phí)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {showCustomerForm && selectedOption && (
            <CustomerForm
              language={language}
              translations={translations}
              onSubmit={handleBookingSubmit}
            />
          )}
        </>
      )}
    </div>
  );
}

export default BookingPage;