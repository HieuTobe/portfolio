/* =====================================================================
   NỘI DUNG WEBSITE PORTFOLIO – HIẾU LÊ (TOBE)
   ---------------------------------------------------------------------
   Đây là file DUY NHẤT cần sửa để đổi chữ và ảnh trên toàn bộ website.

   Cách sửa:
   - Mỗi đoạn chữ có 2 bản:  { en: "Tiếng Anh", vi: "Tiếng Việt" }
     Chỉ sửa phần chữ nằm giữa 2 dấu ngoặc kép " ".
   - Muốn tô màu vàng nghiêng một cụm từ: bọc nó trong *dấu sao*.
     Ví dụ: "Tôi biến *kế hoạch* thành kết quả"
   - Để trống "" (ví dụ { en: "", vi: "" }) thì mục đó tự ẩn khỏi web.
   - Ảnh: đặt file vào thư mục assets/ rồi ghi đường dẫn, ví dụ
     "assets/work/getfit/cover.jpg". Để trống "" thì web hiện khung chờ ảnh.
   - Không xóa dấu phẩy , ở cuối dòng, dấu { } [ ].
   - Thêm dự án mới: copy nguyên một khối { id: ... } trong mục "work".
   ===================================================================== */

window.SITE = {

  /* ---------- THÔNG TIN CHUNG ---------- */
  name: "Hiếu Lê",
  nickname: "Tobe",
  email: "hieu.tobe.le@gmail.com",
  phone: "(+84) 343 709 077",
  phoneLink: "+84343709077",
  cv: "assets/CV-Hieu-Le.pdf",
  portrait: "assets/portrait.jpg",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/hieutobe99/" },
    { label: "Instagram", url: "https://www.instagram.com/tobele_0899" }
  ],

  /* ---------- NHÃN DÙNG CHUNG (menu, nút) ---------- */
  ui: {
    connect: { en: "Connect", vi: "Kết nối" },
    explore: { en: "Explore", vi: "Khám phá" },
    localCity: { en: "Ho Chi Minh City", vi: "TP. Hồ Chí Minh" },
    jumpHint: { en: "Press 1–5 to jump", vi: "Nhấn 1–5 để chuyển mục" },
    greetMorning: { en: "Good morning", vi: "Chào buổi sáng" },
    greetAfternoon: { en: "Good afternoon", vi: "Chào buổi chiều" },
    greetEvening: { en: "Good evening", vi: "Chào buổi tối" },
    work: { en: "Work", vi: "Dự án" },
    about: { en: "About", vi: "Giới thiệu" },
    experience: { en: "Experience", vi: "Kinh nghiệm" },
    contact: { en: "Contact", vi: "Liên hệ" },
    downloadCv: { en: "Download CV", vi: "Tải CV" },
    readCase: { en: "Read case study →", vi: "Xem case study →" },
    translated: { en: "Translated from Vietnamese", vi: "Dịch từ tiếng Anh" },
    original: { en: "Original", vi: "Nguyên văn" },
    allWork: { en: "← All work", vi: "← Tất cả dự án" },
    nextProject: { en: "Next project", vi: "Dự án tiếp theo" },
    role: { en: "Role", vi: "Vai trò" },
    audience: { en: "Users / Audience", vi: "Người dùng / Đối tượng" },
    tools: { en: "Tools / Channels", vi: "Công cụ / Kênh" },
    year: { en: "Timeline", vi: "Thời gian" },
    problem: { en: "The problem", vi: "Vấn đề" },
    overview: { en: "Overview", vi: "Tổng quan" },
    results: { en: "Results", vi: "Kết quả" },
    lessons: { en: "Lessons learned", vi: "Bài học rút ra" },
    flow: { en: "How it works", vi: "Cách hoạt động" },
    solution: { en: "The solution", vi: "Giải pháp" },
    how: { en: "How I did it", vi: "Cách tôi làm" },
    impact: { en: "Impact", vi: "Tác động" },
    learned: { en: "What I learned", vi: "Bài học" },
    learnedAlt: { en: "Lessons learned and what I'm proudest of", vi: "Bài học & điều tôi tự hào nhất" },
    gallery: { en: "Gallery", vi: "Hình ảnh" },
    imagePending: { en: "Image coming soon", vi: "Ảnh sẽ được cập nhật" },
    footer: { en: "Designed & built in Ho Chi Minh City", vi: "Thiết kế và xây dựng tại TP. Hồ Chí Minh" },
    menu: { en: "Menu", vi: "Menu" },
    backTop: { en: "Back to top", vi: "Lên đầu trang" }
  },

  /* ---------- 1. HERO ---------- */
  hero: {
    eyebrow: { en: "Brand Marketing Specialist · Ho Chi Minh City", vi: "Brand Marketing Specialist · TP. Hồ Chí Minh" },
    title: {
      en: "Hi, I'm Hiếu. I turn *brand plans* into *in-store results.*",
      vi: "Xin chào, tôi là Hiếu. Tôi biến *kế hoạch thương hiệu* thành *kết quả tại cửa hàng.*"
    },
    sub: {
      en: "4+ years planning campaigns, activations and promotions across jewelry, convenience retail, real estate, B2B, F&B and services.",
      vi: "Hơn 4 năm lên kế hoạch và triển khai campaign, activation và khuyến mãi trong các ngành trang sức, bán lẻ tiện lợi, bất động sản, B2B, F&B và dịch vụ."
    },
    ctaPrimary: { en: "Let's talk", vi: "Trò chuyện cùng tôi" },
    ctaSecondary: { en: "See my work ↓", vi: "Xem dự án ↓" }
  },

  /* ---------- 2. DẢI SỐ LIỆU ---------- */
  quick: [
    { id: "work", n: { en: "Work", vi: "Dự án" }, text: { en: "Campaigns, activations and internal tools I have built.", vi: "Các chương trình, activation và công cụ nội bộ tôi đã xây dựng." }, cta: { en: "Browse work", vi: "Xem dự án" } },
    { id: "about", n: { en: "About", vi: "Giới thiệu" }, text: { en: "The person behind the plans, and the runner outside work.", vi: "Người đứng sau các kế hoạch, và cả người chạy bộ ngoài giờ làm." }, cta: { en: "Read my story", vi: "Đọc câu chuyện" } },
    { id: "experience", n: { en: "Experience", vi: "Kinh nghiệm" }, text: { en: "Eight brands across five industries, one question: does it move the business?", vi: "Tám thương hiệu, năm ngành hàng, một câu hỏi: việc này có thực sự giúp kinh doanh?" }, cta: { en: "See the timeline", vi: "Xem hành trình" } },
    { id: "kind", n: { en: "Kind words", vi: "Lời nhận xét" }, text: { en: "What mentors and managers say about working with me.", vi: "Mentor và quản lý nói gì khi làm việc cùng tôi." }, cta: { en: "Read recommendations", vi: "Đọc nhận xét" } }
  ],

  stats: [
    { value: "4+", label: { en: "years in marketing", vi: "năm làm marketing" } },
    { value: "8", label: { en: "brands", vi: "thương hiệu" } },
    { value: "5", label: { en: "industries", vi: "ngành hàng" } },
    { value: "100+", label: { en: "stores supported in HCMC", vi: "cửa hàng được hỗ trợ tại TP.HCM" } }
  ],

  /* ---------- 3. DỰ ÁN (thẻ trên trang chủ + trang case study) ----------
     cover: ảnh bìa tỷ lệ 16:10 · hero: ảnh lớn đầu trang case study 16:9
     gallery: danh sách ảnh phụ (có thể để trống [])
     logo: logo công ty, hiện trên khung chờ khi chưa có ảnh bìa
     color: màu khung chờ ảnh khi chưa có ảnh                                  */
  work: [
    {
      id: "promotion-handbook",
      logo: "assets/logos/pnj.png",
      company: "PNJ",
      color: "#2a2620",
      cover: "assets/work/promotion-handbook/cover.jpg", hero: "assets/work/promotion-handbook/hero.jpg",
      gallery: ["assets/work/promotion-handbook/arch.jpg"],
      flow: {
        lead: { en: "How a sales consultant uses it, step by step. All screens below show sample data.", vi: "Tư vấn viên dùng app như thế nào, từng bước. Các màn hình dưới đây dùng dữ liệu minh họa." },
        steps: [
          { img: "assets/work/promotion-handbook/s1.jpg", title: { en: "Open the home screen", vi: "Mở trang chủ" }, text: { en: "The home screen lists every promotion running this month, grouped the way the business thinks about them: in-store, online, payment, customer care and partnerships. Consultants see the month, the count of live programs and the last update date at a glance.", vi: "Trang chủ liệt kê mọi chương trình đang chạy trong tháng, gom theo cách doanh nghiệp vẫn phân loại: tại cửa hàng, online, thanh toán, chăm sóc khách hàng và đối tác. Tư vấn viên thấy ngay tháng hiện hành, số chương trình đang chạy và ngày cập nhật." } },
          { img: "assets/work/promotion-handbook/f6.jpg", title: { en: "Pick a program group", vi: "Chọn nhóm chương trình" }, text: { en: "Each group opens its programs with one tap. Programs that are not running this month are greyed out, so nobody quotes an offer that has ended.", vi: "Mỗi nhóm mở ra các chương trình bằng một chạm. Chương trình không chạy trong tháng được làm mờ, để không ai báo nhầm ưu đãi đã hết." } },
          { img: "assets/work/promotion-handbook/s2.jpg", title: { en: "Read the summary", vi: "Đọc tóm tắt chương trình" }, text: { en: "A bottom sheet gives the essentials first: the status, the notice reference, the sale-deal codes, the dates with a countdown, and a compact table of how the offer works. Full details and the original notice are one tap further.", vi: "Một bảng trượt từ dưới lên đưa phần cốt lõi trước: trạng thái, số thông báo, mã saledeal, thời gian kèm đếm ngược và bảng tóm tắt cách áp dụng. Chi tiết đầy đủ và thông báo gốc chỉ cách một chạm." } },
          { img: "assets/work/promotion-handbook/s3.jpg", title: { en: "See the month on a timeline", vi: "Xem cả tháng trên timeline" }, text: { en: "The timeline lays all programs on a weekly axis, so overlaps and stacking rules are visible instead of buried in text.", vi: "Timeline đặt mọi chương trình lên trục theo tuần, nên thấy rõ chương trình nào chồng lên nhau và cộng gộp ra sao, thay vì phải đọc từ đoạn văn." } },
          { img: "assets/work/promotion-handbook/s5.jpg", title: { en: "Search by sale-deal code", vi: "Tìm theo mã saledeal" }, text: { en: "The search tab answers the question a consultant hears at the counter. The first mode takes a sale-deal code or a program name and returns the matching programs with their status and dates.", vi: "Tab tìm kiếm trả lời đúng câu hỏi tư vấn viên gặp ở quầy. Chế độ đầu tiên nhận mã saledeal hoặc tên chương trình và trả về các chương trình khớp, kèm trạng thái và thời gian." } },
          { img: "assets/work/promotion-handbook/f7.jpg", title: { en: "Search by date", vi: "Tìm theo ngày" }, text: { en: "Pick any date, or a shortcut such as tomorrow or a big sale day, to see which promotions apply on that day, in-store, online or both.", vi: "Chọn một ngày bất kỳ, hoặc lối tắt như ngày mai hay ngày sale lớn, để biết hôm đó áp dụng những ưu đãi nào, tại cửa hàng, online hoặc cả hai." } },
          { img: "assets/work/promotion-handbook/f8.jpg", title: { en: "Search by product group", vi: "Tìm theo nhóm hàng" }, text: { en: "Type a product group code, or choose a brand, to see which programs apply to that merchandise.", vi: "Nhập mã nhóm hàng, hoặc chọn nhãn hàng, để xem chương trình nào áp dụng cho nhóm hàng đó." } },
          { img: "assets/work/promotion-handbook/f9.jpg", title: { en: "Look up a product code", vi: "Tra theo mã sản phẩm" }, text: { en: "Typing a product code suggests the programs that may apply. The screen states clearly that this is a reference and the original notice is the source of truth.", vi: "Nhập mã sản phẩm sẽ gợi ý các chương trình có thể áp dụng. Màn hình nói rõ đây chỉ để tham khảo, thông báo gốc mới là căn cứ." } },
          { title: { en: "Check the Q&A", vi: "Xem Q&A thường gặp" }, text: { en: "Each program has a Q&A tab with the questions consultants ask most, answered in plain language, so frontline staff do not need to message the marketing team for every case.", vi: "Mỗi chương trình có tab Q&A với những câu tư vấn viên hay hỏi nhất, trả lời bằng ngôn ngữ dễ hiểu, để nhân viên cửa hàng không phải nhắn hỏi bộ phận marketing từng trường hợp." } },
          { img: "assets/work/promotion-handbook/s4.jpg", title: { en: "Take the quiz", vi: "Làm bài test" }, text: { en: "Short quizzes per program turn reading into practice. Questions are drawn at random each time and can be retaken as often as needed, with a pass mark to confirm the team really knows the offer.", vi: "Mỗi chương trình có bài test ngắn để biến việc đọc thành thực hành. Câu hỏi được rút ngẫu nhiên mỗi lần, làm lại bao nhiêu lần cũng được, và có mức đạt để xác nhận nhân viên thật sự nắm chương trình." } },
          { img: "assets/work/promotion-handbook/f10.jpg", title: { en: "Track who has done it", vi: "Theo dõi ai đã làm bài" }, text: { en: "Staff enter their name and employee ID before starting. Results are recorded so managers can see who has completed each quiz.", vi: "Nhân viên nhập họ tên và mã nhân viên trước khi bắt đầu. Kết quả được ghi lại để quản lý thấy ai đã hoàn thành từng bài test." } }
        ]
      },
      tags: ["Jewelry Retail", "Internal Tool"],
      title: { en: "Promotion Handbook web app", vi: "Webapp Sổ tay CTKM" },
      summary: {
        en: "A lightweight web app that turns dense monthly promotion notices into a searchable, always-current handbook for frontline sales consultants.",
        vi: "Webapp gọn nhẹ biến các thông báo khuyến mãi dày đặc mỗi tháng thành một cuốn sổ tay tra cứu nhanh, luôn cập nhật cho tư vấn viên tại cửa hàng."
      },
      headline: {
        en: "The right promotion, *in one glance.*",
        vi: "Đúng chương trình khuyến mãi, *chỉ trong một lần nhìn.*"
      },
      intro: {
        en: "A lightweight web app that turns dense monthly promotion notices into a searchable, always-current handbook for frontline sales consultants.",
        vi: "Webapp gọn nhẹ biến các thông báo khuyến mãi dày đặc mỗi tháng thành một cuốn sổ tay tra cứu nhanh, luôn cập nhật cho tư vấn viên tại cửa hàng."
      },
      facts: {
        role: { en: "Product Owner & Project Lead (Brand Marketing), built with an AI coding assistant", vi: "Product Owner & Trưởng dự án (Brand Marketing), tự xây cùng trợ lý AI" },
        audience: { en: "Sales consultants and store managers across the entire Ho Chi Minh City store network of a leading Vietnamese jewelry brand", vi: "Tư vấn viên và quản lý cửa hàng thuộc toàn bộ hệ thống cửa hàng khu vực TP.HCM của một thương hiệu trang sức hàng đầu Việt Nam" },
        tools: { en: "Claude · HTML/CSS/JavaScript (single-file app) · Python build script · Google Sheets · Apps Script · GitHub · Cloudflare Pages", vi: "Claude · HTML/CSS/JavaScript (app một file) · Script build Python · Google Sheets · Apps Script · GitHub · Cloudflare Pages" },
        year: { en: "Q4 2026 (Nov 2026 to present), live and updated monthly", vi: "Q4/2026 (11/2026 đến nay), đang vận hành và cập nhật hằng tháng" }
      },
      problem: {
        en: "Every month, stores receive several promotion notices as long PDF documents, each with its own dates, product lines, conditions and exclusions. Sales consultants had to dig through these files, chat groups and emails while a customer was waiting at the counter. Promotions overlap in time, so it was hard to tell which ones were running today and whether they could be combined. The result was slow answers, inconsistent explanations between stores, and a steady stream of repeated questions to the marketing team.",
        vi: "Mỗi tháng, cửa hàng nhận nhiều thông báo khuyến mãi dưới dạng file PDF dài, mỗi chương trình có thời gian, dòng hàng, điều kiện và loại trừ riêng. Tư vấn viên phải lục lại file, nhóm chat và email ngay khi khách đang đứng chờ ở quầy. Các chương trình chồng lấn thời gian nên khó biết CT nào đang chạy hôm nay và có được áp dụng cùng nhau không. Hệ quả là trả lời khách chậm, mỗi cửa hàng giải thích một kiểu, và team marketing liên tục nhận lại cùng một câu hỏi."
      },
      solution: {
        en: "A mobile-first web app that consultants open on their phone to find the right promotion in seconds.",
        vi: "Webapp ưu tiên điện thoại, tư vấn viên mở ra là tìm đúng chương trình trong vài giây."
      },
      points: [
        { b: { en: "Search by date and product line", vi: "Tra cứu theo ngày và dòng hàng" }, en: "with filters and quick picks (today, tomorrow, the weekend, major sale days).", vi: "có bộ lọc và chọn nhanh (hôm nay, ngày mai, cuối tuần, các ngày sale lớn)." },
        { b: { en: "Promotion timeline", vi: "Dòng thời gian CTKM" }, en: "showing at a glance which programs are running, upcoming or ended.", vi: "cho thấy ngay CT nào đang chạy, sắp chạy hay đã kết thúc." },
        { b: { en: "Three reading levels per program", vi: "Ba lớp nội dung cho mỗi CT" }, en: "a one-screen summary, full details, and a Q&A tab, plus one-tap copy of promo codes and ready-to-send customer messages. The original notice is always one tap away.", vi: "tóm tắt một màn hình, chi tiết đầy đủ và tab Q&A, kèm sao chép mã và tin nhắn gửi khách chỉ với một chạm. Văn bản gốc luôn mở được ngay." },
        { b: { en: "Knowledge quizzes", vi: "Bài test kiến thức" }, en: "so consultants can check their understanding of each month's programs; results sync to Google Sheets for managers.", vi: "để tư vấn viên tự kiểm tra mức hiểu CT trong tháng; kết quả đổ về Google Sheets cho quản lý theo dõi." },
        { b: { en: "Email OTP login and auto sign-out after inactivity", vi: "Đăng nhập bằng mã OTP qua email và tự đăng xuất khi không thao tác" }, en: "keeping internal information within the team.", vi: "giữ thông tin nội bộ trong phạm vi đội ngũ." }
      ],
      how: { en: "", vi: "" },
      steps: [
        { b: { en: "Define the problem", vi: "Xác định vấn đề" }, en: "I listened to the questions stores kept asking and mapped what a consultant needs to know in the first 30 seconds with a customer. This became the \"summary first, details on demand\" structure.", vi: "Tôi lắng nghe những câu hỏi cửa hàng hay hỏi lại và xác định tư vấn viên cần biết gì trong 30 giây đầu với khách. Từ đó ra cấu trúc \"tóm tắt trước, chi tiết khi cần\"." },
        { b: { en: "Design the content model", vi: "Thiết kế cấu trúc nội dung" }, en: "I decided how each notice is broken down (period, product line, conditions, exclusions, sample messages) and how programs are grouped so they are easy to scan.", vi: "Tôi quyết định cách bóc tách mỗi thông báo (thời gian, dòng hàng, điều kiện, loại trừ, tin nhắn mẫu) và cách nhóm các CT để dễ lướt." },
        { b: { en: "Build with an AI assistant", vi: "Xây cùng trợ lý AI" }, en: "I worked with Claude as my coding partner: I described the experience, reviewed every version on my phone and gave feedback; Claude wrote the code. Google Sheets serves as the data and results store, Apps Script as a light backend for login and quizzes, and Cloudflare Pages hosts the app.", vi: "Tôi làm việc với Claude như một cộng sự viết code: tôi mô tả trải nghiệm mong muốn, duyệt từng phiên bản trên điện thoại và góp ý; Claude viết code. Google Sheets lưu dữ liệu và kết quả, Apps Script làm máy chủ gọn nhẹ cho đăng nhập và bài test, Cloudflare Pages lưu trữ app." },
        { b: { en: "Test with real users", vi: "Thử nghiệm với người dùng thật" }, en: "I piloted with consultants, collected feedback in the app (ratings and questions), and refined wording, layout and security settings.", vi: "Tôi cho tư vấn viên dùng thử, thu góp ý ngay trong app (chấm sao, đặt câu hỏi) và tinh chỉnh câu chữ, bố cục, thiết lập bảo mật." },
        { b: { en: "Run a monthly update workflow", vi: "Vận hành quy trình cập nhật hằng tháng" }, en: "When new notices arrive, I send the PDF to the assistant, which drafts a structured table and proposes where each item belongs. I review and approve, then the app is rebuilt and published. My role stays on content accuracy; the repetitive formatting is automated.", vi: "Khi có thông báo mới, tôi gửi file PDF cho trợ lý AI; trợ lý lập bảng và đề xuất vị trí từng mục. Tôi duyệt, sau đó app được build và phát hành. Tôi tập trung vào độ chính xác của nội dung, phần định dạng lặp lại được tự động hóa." }
      ],
      impact: { en: "", vi: "" },
      impactPoints: [
        { b: { en: "Faster answers at the counter", vi: "Trả lời khách nhanh hơn tại quầy" }, en: "consultants find the right program and its conditions in seconds instead of searching through files and chats.", vi: "tư vấn viên tìm đúng CT và điều kiện trong vài giây thay vì lục file, lục chat." },
        { b: { en: "Fewer mistakes", vi: "Giảm sai sót" }, en: "one approved source of truth, with clear dates and exclusions, reduces misapplied promotions.", vi: "một nguồn thông tin chuẩn đã được duyệt, thời gian và loại trừ rõ ràng, hạn chế áp dụng sai CT." },
        { b: { en: "Consistent message across stores", vi: "Thống nhất thông điệp giữa các cửa hàng" }, en: "every store reads the same summary and the same sample customer messages.", vi: "mọi cửa hàng đọc cùng một bản tóm tắt và cùng tin nhắn mẫu gửi khách." },
        { b: { en: "Less repetitive support for marketing", vi: "Giảm hỗ trợ lặp lại cho team marketing" }, en: "in-app Q&A and quizzes answer common questions up front and show where training is needed.", vi: "Q&A và bài test trong app giải đáp trước các câu hỏi phổ biến và cho thấy chỗ cần đào tạo thêm." }
      ],
      learned: {
        en: "I'm proudest of shipping a real tool that frontline teams use daily, without a dedicated dev team, by pairing my understanding of the business with an AI assistant. The biggest lesson: the hard part is not the code but deciding what to leave out, so a consultant can get the answer in one glance.",
        vi: "Điều tôi tự hào nhất là đưa vào vận hành một công cụ thật mà đội ngũ cửa hàng dùng hằng ngày, không cần đội lập trình riêng, nhờ kết hợp hiểu biết kinh doanh của mình với trợ lý AI. Bài học lớn nhất: phần khó không nằm ở code mà ở việc chọn bỏ bớt gì, để tư vấn viên nhìn một lần là có câu trả lời."
      }
    },
    {
      id: "transfer-tracker",
      logo: "assets/logos/pnj.png",
      company: "PNJ",
      color: "#6B3A1F",
      cover: "assets/work/transfer-tracker/cover.jpg", hero: "assets/work/transfer-tracker/hero.jpg",
      gallery: ["assets/work/transfer-tracker/arch.jpg"],
      flow: {
        wide: true,
        lead: { en: "How a request moves through the tool, step by step. All screens show a demo build with sample data.", vi: "Một đơn chuyển đi qua công cụ như thế nào, từng bước. Mọi màn hình là bản xem thử với dữ liệu mẫu." },
        steps: [
          { img: "assets/work/transfer-tracker/f1.jpg", title: { en: "Sign in with a company email", vi: "Đăng nhập bằng email công ty" }, text: { en: "Access is limited to people on an approved list. A user enters a company email and asks for a code. The demo version lets anyone pick a sample account.", vi: "Chỉ những người nằm trong danh sách được duyệt mới vào được. Người dùng nhập email công ty và yêu cầu mã đăng nhập. Bản xem thử cho phép chọn một tài khoản mẫu." } },
          { img: "assets/work/transfer-tracker/f2.jpg", title: { en: "Confirm with a one-time code", vi: "Xác nhận bằng mã dùng một lần" }, text: { en: "A six-digit code is sent as a chat message to the user's work account and expires after a few minutes. Every sign-in is logged, and the device is remembered for a few days so users are not asked again and again.", vi: "Mã sáu số được gửi qua tin nhắn đến tài khoản làm việc và hết hạn sau vài phút. Mỗi lượt đăng nhập đều được ghi lại, và thiết bị được nhớ vài ngày để không phải nhập lại liên tục." } },
          { img: "assets/work/transfer-tracker/f3.jpg", title: { en: "See where each store stands", vi: "Xem từng cửa hàng đang ở đâu" }, text: { en: "The first screen is a control tower for the month: which stores are giving customers away, their targets, the value already approved, the value still waiting, and a three-level traffic light that shows how close each store is to the limit.", vi: "Màn hình đầu là đài điều khiển của tháng: cửa hàng nào đang chuyển khách đi, target của họ, giá trị đã duyệt, giá trị còn chờ, cùng đèn giao thông ba mức cho thấy mỗi cửa hàng còn cách giới hạn bao xa." } },
          { img: "assets/work/transfer-tracker/f4.jpg", title: { en: "Compare actual with target", vi: "So thực đạt với target" }, text: { en: "A second view shows actual results, the value moved out, the value received, and what the result would have been without any transfer. The target stays unchanged, so the effect of transfers is visible without rewriting the numbers.", vi: "Góc nhìn thứ hai cho thấy thực đạt, giá trị chuyển đi, giá trị nhận thêm và kết quả nếu không có đơn chuyển nào. Target giữ nguyên, nhờ đó thấy được ảnh hưởng của đơn chuyển mà không phải sửa số." } },
          { img: "assets/work/transfer-tracker/f5.jpg", title: { en: "Register a transfer", vi: "Đăng ký một đơn chuyển" }, text: { en: "The request form asks for the receiving store, the customer, the giving store, the amount and the staff member who served the customer. Before submitting, a live message tells the user which level the giving store will reach and who has to approve it.", vi: "Biểu mẫu hỏi cửa hàng nhận, khách hàng, cửa hàng cho, giá trị và nhân viên đã tư vấn. Trước khi gửi, một thông báo trực tiếp cho biết cửa hàng cho sẽ chạm mức nào và ai phải duyệt." } },
          { img: "assets/work/transfer-tracker/f6.jpg", title: { en: "Follow every request", vi: "Theo dõi từng đơn" }, text: { en: "All requests in one list, with filters by cluster, level, date and status. A colour bar summarises how many are waiting, approved, rejected, blocked by the system or cancelled, and each card shows the steps already passed.", vi: "Mọi đơn nằm trong một danh sách, lọc theo cụm, mức, ngày và trạng thái. Thanh màu tóm tắt có bao nhiêu đơn đang chờ, đã duyệt, bị từ chối, bị hệ thống chặn hoặc đã hủy, và mỗi thẻ hiện các bước đã qua." } },
          { img: "assets/work/transfer-tracker/f7.jpg", title: { en: "Open the history of a request", vi: "Mở lịch sử của một đơn" }, text: { en: "Each request has a timeline: who registered it, who approved it and when, and which rule decided it. Nothing is edited in silence, so disputes can be settled from the record.", vi: "Mỗi đơn có một dòng thời gian: ai đăng ký, ai duyệt và lúc nào, quy tắc nào quyết định. Không có chỉnh sửa âm thầm, nên mọi tranh chấp đều dựa được vào lịch sử." } },
          { img: "assets/work/transfer-tracker/f8.jpg", title: { en: "Approve at the right level", vi: "Duyệt đúng cấp" }, text: { en: "The approval rule depends on the level. Level 1 is approved by the giving store's manager and then confirmed automatically, level 2 also needs the regional manager, and level 3 is blocked by the system. A regional manager sees a queue of only what is waiting on them.", vi: "Quy tắc duyệt phụ thuộc vào mức. Mức 1 do quản lý cửa hàng cho duyệt rồi hệ thống tự xác nhận, mức 2 cần thêm quản lý vùng, mức 3 bị hệ thống chặn. Quản lý vùng chỉ thấy hàng đợi những đơn đang chờ mình." } },
          { img: "assets/work/transfer-tracker/f9.jpg", title: { en: "Zoom out to the whole region", vi: "Nhìn toàn vùng" }, text: { en: "The same overview rolls up to every cluster for the regional manager, so imbalances between stores show up before they become a problem.", vi: "Cùng màn hình tổng quan được gộp lên cho mọi cụm với quản lý vùng, để mất cân đối giữa các cửa hàng lộ ra trước khi thành vấn đề." } },
          { img: "assets/work/transfer-tracker/f10.jpg", title: { en: "Check staff-level totals", vi: "Kiểm tra tổng theo nhân viên" }, text: { en: "A staff view totals what each consultant has received and from which stores, so the same person is not credited again and again beyond the allowed limit.", vi: "Màn hình theo nhân viên cộng dồn những gì mỗi tư vấn viên đã nhận và từ cửa hàng nào, để không ai được ghi nhận lặp lại vượt mức cho phép." } },
          { img: "assets/work/transfer-tracker/f11.jpg", title: { en: "Keep an audit trail", vi: "Lưu vết thao tác" }, text: { en: "Every registration, approval, rejection and cancellation is written to an activity log, filtered by role, so the process stays accountable.", vi: "Mọi lần đăng ký, duyệt, từ chối và hủy đều được ghi vào nhật ký thao tác, xem được theo vai trò, để quy trình luôn có trách nhiệm giải trình." } }
        ]
      },
      tags: ["Jewelry Retail", "Internal Tool"],
      title: { en: "Order Transfer Tracker", vi: "Ứng dụng Theo dõi Đơn chuyển" },
      summary: {
        en: "A lightweight web app that turns a scattered, chat-and-spreadsheet approval process into one trackable workflow.",
        vi: "Webapp gọn nhẹ biến quy trình duyệt đơn rải rác qua chat và bảng tính thành một luồng theo dõi duy nhất."
      },
      headline: {
        en: "From scattered chats to *one trackable workflow.*",
        vi: "Từ tin nhắn rời rạc đến *một luồng theo dõi duy nhất.*"
      },
      intro: {
        en: "A lightweight web app that turns a scattered, chat-and-spreadsheet approval process into one trackable workflow for a jewelry retail network.",
        vi: "Một webapp gọn nhẹ biến quy trình duyệt đơn rải rác qua chat và bảng tính thành một luồng theo dõi duy nhất cho hệ thống bán lẻ trang sức."
      },
      facts: {
        role: { en: "Product owner & builder: defined requirements, designed the workflow, built and shipped with AI assistance", vi: "Chủ sản phẩm kiêm người xây dựng: xác định yêu cầu, thiết kế quy trình, xây dựng và triển khai cùng trợ lý AI" },
        audience: { en: "Store-cluster managers, regional managers, marketing and core-team staff across the Ho Chi Minh City region", vi: "Quản lý cụm cửa hàng, quản lý khu vực, nhân sự marketing và nhóm vận hành trung tâm tại khu vực TP.HCM" },
        tools: { en: "Google Sheets · Apps Script · HTML/JavaScript · GitHub · Cloudflare Pages · one-time-code login · Claude", vi: "Google Sheets · Apps Script · HTML/JavaScript · GitHub · Cloudflare Pages · đăng nhập mã dùng một lần · Claude" },
        year: { en: "", vi: "" }
      },
      problem: {
        en: "Staff transfer requests tied to a loyalty-benefit conversion program were handled through spreadsheets, chat messages and email. Cluster managers, regional managers and the central team each held a different version of the truth. Nobody could quickly answer \"where is this request now?\", status updates depended on people chasing each other, and consolidating the data for reporting was manual and error-prone.",
        vi: "Các yêu cầu chuyển đơn của nhân viên gắn với chương trình chuyển đổi quyền lợi được xử lý qua bảng tính, tin nhắn chat và email. Quản lý cụm, quản lý khu vực và nhóm trung tâm mỗi bên giữ một phiên bản dữ liệu khác nhau. Không ai trả lời nhanh được câu hỏi \"đơn này đang ở bước nào?\", việc cập nhật trạng thái phụ thuộc vào việc nhắn hỏi nhau, và tổng hợp dữ liệu để báo cáo vừa thủ công vừa dễ sai sót."
      },
      solution: {
        en: "One web app, one source of truth, with access matched to each role.",
        vi: "Một webapp, một nguồn dữ liệu chuẩn, phân quyền theo vai trò."
      },
      points: [
        { b: { en: "Role-based access", vi: "Phân quyền theo vai trò" }, en: "each user only sees and does what their role allows (create, approve, view region-wide).", vi: "mỗi người chỉ thấy và làm đúng phần việc của mình (tạo đơn, duyệt, xem toàn khu vực)." },
        { b: { en: "End-to-end order tracking", vi: "Theo dõi đơn từ đầu đến cuối" }, en: "every request has a clear status from creation to completion.", vi: "mỗi yêu cầu có trạng thái rõ ràng từ lúc tạo đến khi hoàn tất." },
        { b: { en: "Progress dashboard by cluster", vi: "Bảng theo dõi tiến độ theo cụm" }, en: "managers see how each cluster is doing against its plan at a glance.", vi: "quản lý nắm nhanh từng cụm đang tiến triển ra sao so với kế hoạch." },
        { b: { en: "Secure one-time-code login", vi: "Đăng nhập bằng mã dùng một lần" }, en: "no shared passwords, and a login activity log for the admin team.", vi: "không dùng chung mật khẩu, kèm nhật ký đăng nhập cho nhóm quản trị." },
        { b: { en: "Always-in-sync data", vi: "Dữ liệu luôn đồng bộ" }, en: "everything is stored in a spreadsheet the team already knows, so reporting and auditing stay simple.", vi: "lưu trên bảng tính mà đội ngũ đã quen, giúp báo cáo và đối soát đơn giản." }
      ],
      how: { en: "", vi: "" },
      steps: [
        { b: { en: "Discover", vi: "Khảo sát" }, en: "I mapped the existing process with the people who ran it, and listed who needs to see or do what.", vi: "Tôi vẽ lại quy trình hiện tại cùng những người đang vận hành, liệt kê ai cần xem gì, làm gì." },
        { b: { en: "Define", vi: "Định nghĩa" }, en: "I turned that into a role and permission matrix and a short list of must-have screens.", vi: "Chuyển thành ma trận vai trò – quyền hạn và danh sách các màn hình bắt buộc." },
        { b: { en: "Build", vi: "Xây dựng" }, en: "I used Claude as a pair-builder to draft the backend, interface and data structure, while I reviewed every change for business logic and wording.", vi: "Tôi dùng Claude như một cộng sự để soạn backend, giao diện và cấu trúc dữ liệu, còn tôi kiểm tra từng thay đổi về logic nghiệp vụ và cách diễn đạt." },
        { b: { en: "Review gates", vi: "Cổng duyệt" }, en: "I set a two-step approval rule for myself: agree on the proposal first, then review a demo, and only then publish. Nothing went live without sign-off.", vi: "Tôi tự đặt quy tắc hai bước: chốt đề xuất trước, duyệt bản demo sau, rồi mới phát hành. Không có gì lên chính thức khi chưa được duyệt." },
        { b: { en: "Deploy", vi: "Triển khai" }, en: "Code lives in GitHub; the interface auto-deploys through Cloudflare Pages; the backend runs on Apps Script with versioned releases, so the shared link never changes for users.", vi: "Mã nguồn lưu trên GitHub; giao diện tự triển khai qua Cloudflare Pages; backend chạy trên Apps Script theo từng phiên bản, nên đường link người dùng quen thuộc không đổi." },
        { b: { en: "Iterate", vi: "Cải tiến" }, en: "I ran short fix-and-release cycles based on real feedback, such as clearer activity logs and tidier labels.", vi: "Tôi chạy các vòng sửa – phát hành ngắn dựa trên phản hồi thực tế, như nhật ký rõ ràng hơn và nhãn hiển thị gọn hơn." }
      ],
      impact: { en: "", vi: "" },
      impactPoints: [
        { b: { en: "Saves time", vi: "Tiết kiệm thời gian" }, en: "status checks and manual data consolidation no longer need rounds of messages.", vi: "không còn phải nhắn qua lại để hỏi trạng thái hay tổng hợp dữ liệu thủ công." },
        { b: { en: "Fewer errors", vi: "Giảm sai sót" }, en: "one shared dataset replaces multiple copies that drifted apart.", vi: "một bộ dữ liệu chung thay cho nhiều bản sao lệch nhau." },
        { b: { en: "Transparency", vi: "Minh bạch" }, en: "every stakeholder sees the same status, and the login log adds accountability.", vi: "mọi bên cùng thấy một trạng thái, nhật ký đăng nhập tăng thêm trách nhiệm giải trình." },
        { b: { en: "Easy lookup", vi: "Dễ tra cứu" }, en: "requests can be found and filtered by cluster and status in seconds, instead of searching through chat history.", vi: "tìm và lọc đơn theo cụm, theo trạng thái trong vài giây thay vì lục lại lịch sử chat." }
      ],
      learned: {
        en: "As a marketer, I showed that I can take an operational pain point all the way to a working product without a dedicated dev team. What I'm proudest of is the discipline: clear approval gates, versioned releases and respect for data sensitivity. The key lesson is that AI speeds up building, but good requirements and careful review still decide whether people actually adopt the tool.",
        vi: "Là người làm marketing, tôi chứng minh được mình có thể đưa một điểm nghẽn vận hành thành sản phẩm chạy thật mà không cần đội lập trình riêng. Điều tôi tự hào nhất là tính kỷ luật: cổng duyệt rõ ràng, phát hành theo phiên bản và tôn trọng độ nhạy cảm của dữ liệu. Bài học lớn: AI giúp xây nhanh hơn, nhưng yêu cầu rõ ràng và khâu rà soát cẩn thận mới quyết định người dùng có thực sự dùng công cụ hay không."
      }
    },
    {
      id: "task-manager",
      logo: "assets/logos/pnj.png",
      company: "PNJ",
      color: "#6B3A1F",
      cover: "assets/work/task-manager/cover.jpg", hero: "assets/work/task-manager/hero.jpg",
      gallery: ["assets/work/task-manager/arch.jpg"],
      flow: {
        wide: true,
        lead: { en: "How a task moves from assignment to the weekly report. All screens show a demo build with fictional names and tasks, themed on marketing work such as TikTok series, loyalty offers and the wedding season.", vi: "Một đầu việc đi từ lúc giao đến báo cáo tuần như thế nào. Mọi màn hình là bản xem thử với tên người và đầu việc hư cấu, lấy chủ đề từ công việc marketing như chuỗi TikTok, ưu đãi khách thân thiết và mùa cưới." },
        steps: [
          { img: "assets/work/task-manager/f1.jpg", title: { en: "Open “My work”", vi: "Mở “Của tôi”" }, text: { en: "Each person lands on what needs them today. A manager sees work waiting for approval, blocked work and overdue work; a team member sees what to finish first.", vi: "Mỗi người vào app là thấy ngay việc cần mình hôm nay. Quản lý thấy việc chờ duyệt, việc đang vướng và việc quá hạn; nhân viên thấy việc cần xong trước." } },
          { img: "assets/work/task-manager/f2.jpg", title: { en: "Assign a task", vi: "Giao một đầu việc" }, text: { en: "A task is created with an owner, a time window, priority, workload and a definition of done. The steps typed here become a checklist that calculates progress automatically.", vi: "Một đầu việc được tạo kèm người phụ trách, thời gian, mức ưu tiên, khối lượng và tiêu chí hoàn thành. Các bước nhập ở đây trở thành checklist tự tính % tiến độ." } },
          { img: "assets/work/task-manager/f3.jpg", title: { en: "See the whole board", vi: "Xem cả bảng việc" }, text: { en: "Work is laid out by status, from newly assigned to done, with filters by person, workstream and event. Late and due-today tags make problems visible before anyone has to ask.", vi: "Công việc xếp theo trạng thái, từ mới giao đến hoàn thành, lọc được theo người, mảng việc và event. Nhãn trễ hạn và hôm nay giúp thấy vướng mắc trước khi ai phải hỏi." } },
          { img: "assets/work/task-manager/f4.jpg", title: { en: "Keep feedback with the task", vi: "Giữ góp ý ngay trên đầu việc" }, text: { en: "Checklist, progress and the comment thread sit in one panel, together with a history of who did what. Comments stay with the task instead of getting lost in chat.", vi: "Checklist, tiến độ và luồng góp ý nằm trong cùng một khung, kèm lịch sử ai làm gì. Góp ý ở lại với đầu việc thay vì trôi mất trong tin nhắn." } },
          { img: "assets/work/task-manager/f5.jpg", title: { en: "Report progress or a blocker", vi: "Báo tiến độ hoặc vướng mắc" }, text: { en: "The person doing the work ticks off steps, submits the result for review, or flags a blocker in a line. The manager is alerted to blockers without having to chase anyone.", vi: "Người làm việc tick từng bước, nộp kết quả để duyệt hoặc báo vướng chỉ bằng một dòng. Quản lý được báo ngay về vướng mắc mà không phải đi hỏi từng người." } },
          { img: "assets/work/task-manager/f6.jpg", title: { en: "Approve or return with a reason", vi: "Duyệt hoặc trả lại kèm lý do" }, text: { en: "The manager reads the submitted result, then approves it or returns it. A return needs a reason, so feedback is always specific.", vi: "Quản lý đọc kết quả đã nộp rồi duyệt hoặc trả lại. Trả lại bắt buộc có lý do, nên góp ý luôn cụ thể." } },
          { img: "assets/work/task-manager/f7.jpg", title: { en: "Put work on the marketing calendar", vi: "Đưa việc lên lịch marketing" }, text: { en: "Events, partners, holidays and promotions share one calendar, and tasks can be linked to each of them. Switching views shows tasks by deadline or by person per week.", vi: "Event, đối tác, dịp lễ và khuyến mãi nằm chung một lịch, và có thể gắn đầu việc vào từng mục. Đổi chế độ xem để thấy việc theo hạn hoặc theo người từng tuần." } },
          { img: "assets/work/task-manager/f8.jpg", title: { en: "Balance the workload", vi: "Cân tải công việc" }, text: { en: "Each task carries a light, medium or heavy weight. The workload view adds them up for the next seven days and tells the manager who is overloaded before work slips.", vi: "Mỗi việc có điểm nhẹ, vừa hoặc nặng. Màn hình khối lượng cộng dồn cho 7 ngày tới và cho quản lý biết ai đang quá tải trước khi việc bị trễ." } },
          { img: "assets/work/task-manager/f9.jpg", title: { en: "Turn the log into the weekly plan", vi: "Biến dữ liệu thành kế hoạch tuần" }, text: { en: "The weekly plan is generated from tasks already logged, grouped by workstream and person. It can be copied as an image or as text and sent straight away.", vi: "Kế hoạch tuần được lập từ các việc đã ghi nhận, nhóm theo mảng việc và người phụ trách. Copy được dạng ảnh hoặc chữ để gửi ngay." } },
          { img: "assets/work/task-manager/f10.jpg", title: { en: "Review the week", vi: "Đánh giá tuần" }, text: { en: "A review page summarises completion, what was late and what is stuck. Individual late-task counts are visible only to that person and the manager, so the tool supports people without putting anyone on display.", vi: "Trang đánh giá tóm tắt mức hoàn thành, việc trễ và việc đang vướng. Số việc trễ của từng người chỉ người đó và quản lý xem được, để công cụ hỗ trợ team mà không bêu tên ai." } }
        ]
      },
      tags: ["Personal Initiative", "Internal Tool"],
      title: { en: "Marketing Task Manager", vi: "Webapp Giao việc Marketing" },
      summary: { en: "A personal initiative I proposed and built for my team: an internal web app designed for assigning work, tracking progress and producing the weekly report from the same data.", vi: "Sáng kiến cá nhân tôi đề xuất và xây cho team: webapp nội bộ được thiết kế để giao việc, theo dõi tiến độ và lấy báo cáo tuần từ cùng một nguồn dữ liệu." },
      headline: { en: "From scattered chats to *one shared workboard.*", vi: "Từ tin nhắn rải rác đến *một bảng việc chung.*" },
      intro: { en: "A personal initiative I proposed and built for my team: an internal web app designed for assigning work, tracking progress and producing the weekly report from the same data.", vi: "Sáng kiến cá nhân tôi đề xuất và xây cho team: webapp nội bộ được thiết kế để giao việc, theo dõi tiến độ và lấy báo cáo tuần từ cùng một nguồn dữ liệu." },
      facts: {
        role: { en: "Personal initiative: I proposed it and built it for my team. Product owner: requirements, business rules, UX feedback, acceptance testing. Code written with an AI assistant (Claude)", vi: "Sáng kiến cá nhân, do tôi đề xuất và xây cho team. Chủ sản phẩm: ra yêu cầu, chốt quy tắc nghiệp vụ, góp ý UX, nghiệm thu. Phần code do trợ lý AI (Claude) viết" },
        audience: { en: "A small regional marketing team: one manager and the specialists", vi: "Một team Marketing khu vực quy mô nhỏ: quản lý và các chuyên viên" },
        tools: { en: "Google Sheets · Apps Script · GitHub · Cloudflare Pages · Microsoft Teams · Power Automate · Claude", vi: "Google Sheets · Apps Script · GitHub · Cloudflare Pages · Microsoft Teams · Power Automate · Claude" },
        year: { en: "Idea: 12/2026 · First working version: 12/2026, within one day", vi: "Ý tưởng: 12/2026 · Bản chạy được đầu tiên: 12/2026, trong cùng một ngày" }
      },
      problem: {
        en: "I work in a marketing team that runs promotions, events, partnerships and online channels in parallel. When tasks, feedback and files sit in separate spreadsheets, chats and emails, it is hard to see who owns what and what is stuck. The manager has to ask around for updates, and team members have to gather the same information again for the weekly report. I needed one shared place for this work, with company-only access and no software budget.",
        vi: "Tôi làm trong một team Marketing chạy song song khuyến mãi, event, hợp tác đối tác và kênh online. Khi đầu việc, góp ý và file nằm rải ở bảng tính, tin nhắn và email, rất khó biết ai đang phụ trách việc gì và việc nào đang vướng. Quản lý phải hỏi từng người để nắm tiến độ, còn nhân viên phải gom lại thông tin cũ để làm báo cáo tuần. Tôi cần một nơi chung cho các việc này, chỉ người trong công ty vào được và không tốn ngân sách phần mềm."
      },
      solution: { en: "The app follows a task from assignment to approval, then turns the logged work into weekly reports.", vi: "App theo một đầu việc từ lúc giao đến lúc duyệt, rồi dùng chính dữ liệu đó để lập báo cáo tuần." },
      points: [
        { b: { en: "Clear assignments", vi: "Giao việc rõ ràng" }, en: "each task has an owner, a deadline, a definition of done and a checklist that calculates progress.", vi: "mỗi việc có người phụ trách, hạn, tiêu chí hoàn thành và checklist tự tính % tiến độ." },
        { b: { en: "Manager and team interaction", vi: "Tương tác quản lý và nhân viên" }, en: "team members flag blockers and submit results; the manager comments, approves, or returns work with a reason.", vi: "nhân viên báo vướng mắc và nộp kết quả; quản lý góp ý, duyệt hoặc trả lại kèm lý do." },
        { b: { en: "Weekly reports ready to share", vi: "Báo cáo tuần gửi được ngay" }, en: "plan, results, review and individual pages can be copied as an image or text.", vi: "các trang kế hoạch, kết quả, đánh giá và cá nhân đều copy được dạng ảnh hoặc chữ." },
        { b: { en: "One marketing calendar", vi: "Một lịch marketing chung" }, en: "events, partners, holidays and promotions sit together, and tasks can be linked to each of them.", vi: "event, đối tác, dịp lễ và khuyến mãi nằm cùng nhau, gắn được đầu việc vào từng mục." },
        { b: { en: "Controlled access", vi: "Kiểm soát truy cập" }, en: "sign-in by a one-time code sent through Teams; everyone can see the work, editing depends on role.", vi: "đăng nhập bằng mã dùng một lần gửi qua Teams; ai cũng xem được công việc, quyền sửa tùy vai trò." }
      ],
      how: { en: "", vi: "" },
      steps: [
        { b: { en: "Define the need", vi: "Xác định nhu cầu" }, en: "I listed what the team had to do in the app, set the constraints (free, usable the same day) and approved the feature plan.", vi: "Tôi liệt kê những việc team cần làm trên app, đặt giới hạn (miễn phí, dùng được trong ngày) và duyệt danh sách tính năng." },
        { b: { en: "Set the rules", vi: "Chốt quy tắc" }, en: "I decided who can view, edit, assign and comment, and what data may be stored. Claude turned these decisions into the app logic.", vi: "Tôi quyết định ai được xem, sửa, giao việc, góp ý và dữ liệu nào được phép lưu. Claude chuyển các quyết định này thành logic của app." },
        { b: { en: "Prototype and review", vi: "Làm bản mẫu và góp ý" }, en: "Claude built a clickable demo with sample data. I reviewed each screen, brought in reference layouts, and asked for simpler navigation and tidier controls.", vi: "Claude dựng bản demo bấm thử được với dữ liệu mẫu. Tôi xem từng màn hình, đưa thêm mẫu giao diện tham khảo, yêu cầu điều hướng đơn giản hơn và các nút gọn gàng hơn." },
        { b: { en: "Build and test", vi: "Xây và kiểm thử" }, en: "Claude wrote the interface and the Apps Script backend, with Google Sheets as the database, and tested them on a simulated server.", vi: "Claude viết giao diện và phần máy chủ bằng Apps Script, dùng Google Sheets làm cơ sở dữ liệu, rồi kiểm thử trên máy chủ giả lập." },
        { b: { en: "Put it online", vi: "Đưa lên mạng" }, en: "Code went to a private GitHub repository and the site to Cloudflare Pages. I authorised the accounts, connected the Teams sign-in flow and tested the login.", vi: "Code nằm trong kho GitHub riêng tư, trang web chạy trên Cloudflare Pages. Tôi cấp quyền tài khoản, kết nối luồng đăng nhập qua Teams và thử đăng nhập." }
      ],
      impact: { en: "This is a personal initiative with a working first version. The points below are what it is designed to do, not measured results. The data on the screens above is illustrative.", vi: "Đây là sáng kiến cá nhân, đã có bản đầu tiên chạy được. Các điểm dưới đây là điều app được thiết kế để mang lại, chưa phải kết quả đã đo. Dữ liệu trên các màn hình ở trên chỉ mang tính minh họa." },
      impactPoints: [
        { b: { en: "Less reporting time", vi: "Bớt thời gian làm báo cáo" }, en: "designed to build the weekly report from tasks already logged, so nobody has to compile it again.", vi: "thiết kế để báo cáo tuần lấy từ các việc đã ghi nhận, không ai phải tổng hợp lại từ đầu." },
        { b: { en: "Fewer missed details", vi: "Giảm sót việc" }, en: "designed to record the owner, deadline and expected result when the task is assigned.", vi: "thiết kế để người phụ trách, hạn và kết quả cần đạt được ghi ngay khi giao việc." },
        { b: { en: "Shared visibility", vi: "Minh bạch trong team" }, en: "designed so the whole team sees the plan and progress, while individual late-task counts stay between that person and the manager.", vi: "thiết kế để cả team thấy kế hoạch và tiến độ, còn số việc trễ của từng người chỉ người đó và quản lý xem được." },
        { b: { en: "Easier lookup", vi: "Dễ tra cứu" }, en: "designed to keep tasks, feedback and result links together, so they can be reviewed by week, person or event.", vi: "thiết kế để đầu việc, góp ý và link kết quả nằm cùng một chỗ, xem lại được theo tuần, theo người hoặc theo event." }
      ],
      learned: {
        en: "A work tool is also about people, and who gets to see late work matters as much as any feature. I chose to keep that information private so the app would support the team without putting anyone on display. I am proud that, as a marketer, I took a real workplace need to a working product in one day by setting clear rules and working closely with AI.",
        vi: "Làm công cụ cho công việc cũng là làm cho con người, nên việc ai được thấy số việc trễ quan trọng không kém các tính năng. Tôi chọn giữ thông tin đó riêng tư để app hỗ trợ team mà không bêu tên ai. Tôi tự hào vì là người làm marketing, tôi đã đưa một nhu cầu thật trong công việc thành sản phẩm chạy được trong một ngày, nhờ đặt quy tắc rõ ràng và phối hợp sát với AI."
      }
    },
    {
      id: "ticket-transfer",
      logo: "assets/logos/pnj.png",
      company: "PNJ",
      color: "#6B3A1F",
      cover: "assets/work/ticket-transfer/cover.jpg", hero: "assets/work/ticket-transfer/hero.jpg",
      gallery: ["assets/work/ticket-transfer/arch.jpg"],
      flow: {
        wide: true,
        lead: { en: "How a request moves from a chat message to a finished transfer. All screens show a demo page with made-up data.", vi: "Một yêu cầu đi từ tin nhắn chat đến khi chuyển xong như thế nào. Mọi màn hình là trang mô phỏng với dữ liệu tự đặt." },
        steps: [
          { img: "assets/work/ticket-transfer/f1.jpg", title: { en: "See every request on one board", vi: "Thấy mọi yêu cầu trên một bảng" }, text: { en: "The tracking board shows what is waiting, in progress, overdue, blocked and done, so nothing gets buried in the chat.", vi: "Bảng theo dõi cho thấy yêu cầu nào đang chờ, đang xử lý, trễ, bị chặn và đã xong, nên không còn yêu cầu nào bị trôi trong chat." } },
          { img: "assets/work/ticket-transfer/f2.jpg", title: { en: "Turn free text into a structured request", vi: "Biến chữ tự do thành yêu cầu có cấu trúc" }, text: { en: "Stores write in many styles. The tool picks out the customer, the store holding the ticket and the destination store. A thumbs-up on the message approves the transfer, which I can do from my phone.", vi: "Mỗi cửa hàng viết một kiểu. Công cụ nhận ra khách hàng, cửa hàng đang giữ ticket và cửa hàng nhận. Thả 👍 vào tin nhắn là duyệt chuyển, nên tôi duyệt được cả trên điện thoại." } },
          { img: "assets/work/ticket-transfer/f3.jpg", title: { en: "Stop and say why", vi: "Dừng lại và nói rõ vì sao" }, text: { en: "Before any transfer the tool checks the ticket status, its current store and the region. If a check fails, the request is blocked with a reason and goes back to a person. Requests for another region are forwarded to a second group and followed up.", vi: "Trước mỗi lần chuyển, công cụ kiểm tra trạng thái ticket, cửa hàng đang giữ và khu vực. Kiểm tra nào không đạt thì yêu cầu bị chặn kèm lý do và quay về người xử lý. Yêu cầu sang khu vực khác được chuyển tiếp sang nhóm thứ hai và theo dõi kết quả." } },
          { img: "assets/work/ticket-transfer/f4.jpg", title: { en: "Roll out in three stages", vi: "Triển khai theo ba nấc" }, text: { en: "Dry run first, then one real case, and only then continuous use. Every run leaves a log with the result and the reason, so it is easy to review later.", vi: "Chạy thử trước, rồi một trường hợp thật, cuối cùng mới chạy liên tục. Mỗi lượt chạy đều để lại nhật ký với kết quả và lý do, nên dễ xem lại." } }
        ]
      },
      tags: ["Jewelry Retail", "Internal Tool", "Automation"],
      title: { en: "Ticket Transfer Assistant", vi: "Trợ lý luân chuyển ticket" },
      summary: {
        en: "A browser-based assistant that turns transfer requests in a chat group into checked, traceable ticket transfers.",
        vi: "Công cụ chạy ngay trên trình duyệt, biến yêu cầu luân chuyển trong nhóm chat thành các lượt chuyển ticket được kiểm tra và theo dõi rõ ràng."
      },
      headline: {
        en: "From free-form chat to *checked, traceable transfers.*",
        vi: "Từ tin nhắn chat tự do đến *lượt chuyển được kiểm tra và theo dõi.*"
      },
      intro: {
        en: "Two small tools work together inside the browser: one reads requests in the chat, the other checks and transfers tickets in the ticketing system.",
        vi: "Hai công cụ nhỏ phối hợp ngay trong trình duyệt: một công cụ đọc yêu cầu trong nhóm chat, công cụ còn lại kiểm tra và chuyển ticket trên hệ thống."
      },
      facts: {
        role: { en: "Process owner, product designer and tester. I built the code with an AI coding assistant.", vi: "Người đưa ra bài toán, thiết kế quy trình, thiết kế sản phẩm và kiểm thử. Phần code tôi xây cùng trợ lý AI." },
        audience: { en: "Built for the on-duty transfer role, serving requests from stores in the Ho Chi Minh City area", vi: "Dành cho người trực luân chuyển, phục vụ yêu cầu từ các cửa hàng khu vực TP.HCM" },
        tools: { en: "JavaScript bookmarklets · Microsoft Teams (web) · internal ticketing system (web) · Claude · Playwright", vi: "JavaScript bookmarklet · Microsoft Teams bản web · hệ thống ticket nội bộ bản web · Claude · Playwright" },
        year: { en: "December 2026, improved over several versions", vi: "Tháng 12/2026, cải tiến qua nhiều phiên bản" }
      },
      problem: {
        en: "When a customer wants to be served at a different store, their ticket has to be moved there. Stores sent these requests as free-form chat messages. The person on duty read each one, looked up the customer, checked which store held the ticket, moved it by hand, then replied in the group. Requests involving other regions also had to be forwarded to a second group and followed up. Messages came in many formats, some got buried, and one misread store code could send a ticket to the wrong place.",
        vi: "Khi khách muốn được phục vụ ở cửa hàng khác, ticket của khách phải được chuyển theo. Các cửa hàng gửi yêu cầu bằng tin nhắn tự do trong nhóm chat. Người trực phải đọc từng tin, tra khách hàng, xem cửa hàng nào đang giữ ticket, chuyển tay rồi phản hồi lại nhóm. Yêu cầu liên quan đến khu vực khác còn phải chuyển tiếp sang nhóm thứ hai và theo dõi kết quả. Tin nhắn mỗi người viết một kiểu, dễ bị trôi, và chỉ cần đọc nhầm một mã cửa hàng là ticket có thể đi sai nơi."
      },
      solution: {
        en: "Two small tools inside the browser: one reads the chat, the other checks and transfers tickets.",
        vi: "Hai công cụ nhỏ ngay trong trình duyệt: một công cụ đọc nhóm chat, công cụ còn lại kiểm tra và chuyển ticket."
      },
      points: [
        { b: { en: "Reads free-form messages", vi: "Đọc tin nhắn tự do" }, en: "picks out the customer, the current store and the destination store from different writing styles.", vi: "nhận ra khách hàng, cửa hàng đang giữ và cửa hàng nhận từ nhiều cách viết khác nhau." },
        { b: { en: "Checks before acting", vi: "Kiểm tra trước khi làm" }, en: "verifies ticket status and location first. Unclear cases go back to a person.", vi: "xác minh trạng thái và vị trí ticket trước. Trường hợp không rõ được trả về cho người xử lý." },
        { b: { en: "Approval by reaction", vi: "Duyệt bằng cảm xúc" }, en: "a thumbs-up on the message approves a transfer, so I can also approve from my phone.", vi: "thả 👍 vào tin nhắn là duyệt chuyển, nên tôi duyệt được cả trên điện thoại." },
        { b: { en: "One tracking board", vi: "Một bảng theo dõi chung" }, en: "shows what is waiting, what is overdue and why a request was blocked.", vi: "thấy yêu cầu nào đang chờ, yêu cầu nào trễ và lý do bị chặn." },
        { b: { en: "Closes the loop", vi: "Phản hồi khép kín" }, en: "marks completed requests in the chat so the requester can see the result.", vi: "đánh dấu yêu cầu đã xong ngay trong nhóm chat để người gửi biết kết quả." }
      ],
      how: { en: "", vi: "" },
      steps: [
        { b: { en: "Map the work", vi: "Vẽ lại công việc" }, en: "I wrote down each step I did on duty and sorted requests into separate flows.", vi: "Tôi ghi ra từng bước mình làm khi trực và chia yêu cầu thành các luồng riêng." },
        { b: { en: "Choose the approach", vi: "Chọn hướng làm" }, en: "I first explored a workflow automation platform, then chose bookmarklets because they run in the browser and need no separate server.", vi: "Ban đầu tôi tìm hiểu nền tảng tự động hóa quy trình, sau đó chọn bookmarklet vì chạy ngay trên trình duyệt, không cần máy chủ riêng." },
        { b: { en: "Set the rules", vi: "Đặt quy tắc" }, en: "I decided when the tool may act, when it must ask and when it must stop.", vi: "Tôi quyết định khi nào công cụ được tự làm, khi nào phải hỏi và khi nào phải dừng." },
        { b: { en: "Build with AI", vi: "Xây cùng AI" }, en: "I described the rules, supplied message formats and reviewed behavior. Claude helped write the code.", vi: "Tôi mô tả quy tắc, cung cấp các dạng tin nhắn và kiểm tra cách công cụ hoạt động. Claude hỗ trợ viết code." },
        { b: { en: "Test in stages", vi: "Thử theo từng nấc" }, en: "Simulated pages first, then a dry-run mode, one real case, and finally continuous use.", vi: "Trang mô phỏng trước, rồi chế độ chạy thử, một trường hợp thật, cuối cùng mới chạy liên tục." },
        { b: { en: "Improve from real shifts", vi: "Cải tiến từ ca trực thật" }, en: "I used logs and screenshots to find errors, then released updated versions with a guide.", vi: "Tôi dùng nhật ký và ảnh chụp màn hình để tìm lỗi, rồi ra bản mới kèm hướng dẫn." }
      ],
      impact: { en: "", vi: "" },
      impactPoints: [
        { b: { en: "Less repetitive work", vi: "Bớt việc lặp lại" }, en: "fewer manual steps between reading, looking up, transferring and replying.", vi: "giảm thao tác tay giữa các bước đọc tin, tra cứu, chuyển và phản hồi." },
        { b: { en: "Lower risk of mistakes", vi: "Giảm nguy cơ sai sót" }, en: "store and ticket status are checked before every transfer.", vi: "cửa hàng và trạng thái ticket được kiểm tra trước mỗi lần chuyển." },
        { b: { en: "Better visibility", vi: "Minh bạch hơn" }, en: "waiting, overdue and blocked requests appear in one place.", vi: "yêu cầu đang chờ, trễ hoặc bị chặn đều nằm ở một nơi." },
        { b: { en: "Easier to trace", vi: "Dễ tra lại" }, en: "each processed request leaves a result and a reason to review later.", vi: "mỗi yêu cầu đã xử lý đều có kết quả và lý do để xem lại." }
      ],
      learned: {
        en: "The hardest part was not automating the clicks. It was deciding when the tool should stop and ask a person. I am most proud of turning a routine I knew first-hand into a working product, even though I come from marketing rather than software engineering.",
        vi: "Phần khó nhất không phải là tự động hóa thao tác bấm, mà là quyết định khi nào công cụ phải dừng lại để hỏi con người. Điều tôi tự hào nhất là biến một công việc mình trực tiếp làm hằng ngày thành sản phẩm chạy được, dù xuất thân từ marketing chứ không phải kỹ sư phần mềm."
      }
    },
    {
      id: "pnj-mall",
      logo: "assets/logos/pnj.png",
      company: "PNJ",
      color: "#8a5a2b",
      cover: "assets/work/pnj-mall/cover.jpg", hero: "assets/work/pnj-mall/hero.jpg",
      gallery: [],
      sections: [
        { label: { en: "Diamond Plaza · 10/2026", vi: "Diamond Plaza · 10/2026" },
          text: { en: "LCD screens across the mall carried the October campaign \"Chọn điều mình thích\" (Choose what you love), co-branded with Diamond Plaza.", vi: "Hệ thống màn hình LCD khắp TTTM mang key visual chương trình tháng 10 \"Chọn điều mình thích\", đồng thương hiệu với Diamond Plaza." },
          images: ["m2","m1","m3","m4","m5"].map(function (n) { return "assets/work/pnj-mall/" + n + ".jpg"; }) },
        { label: { en: "Crescent Mall · 11/2026", vi: "Crescent Mall · 11/2026" },
          text: { en: "Vertical LCD standees carried the November campaign \"Ưu đãi rộn ràng cùng nàng tỏa sáng\" (1–30 November 2026), featuring premium watches and tiered offers and directing shoppers to the PNJ Jewelry Center on level 2.", vi: "Màn hình LCD đứng dọc mang chương trình tháng 11 \"Ưu đãi rộn ràng cùng nàng tỏa sáng\" (01–30/11/2026) với đồng hồ đẳng cấp và ưu đãi đa tầng, dẫn khách về Trung tâm Kim hoàn PNJ tầng 2." },
          images: ["k1","k2","k3","k4","k6"].map(function (n) { return "assets/work/pnj-mall/" + n + ".jpg"; }) },
        { label: { en: "Parc Mall · 12/2026", vi: "Parc Mall · 12/2026" },
          text: { en: "Free-standing vertical LCD kiosks carried the December campaign \"Thưởng mình xứng đáng, dự tiệc tỏa sáng\" (1–31 December 2026), featuring a travel voucher and jewelry offers and directing shoppers to the PNJ Jewelry Center on level 1.", vi: "Màn hình LCD đứng dọc mang chương trình tháng 12 \"Thưởng mình xứng đáng, dự tiệc tỏa sáng\" (1–31/12/2026), nổi bật voucher du lịch và ưu đãi trang sức, dẫn khách về Trung tâm Kim hoàn PNJ tầng 1." },
          images: ["p1","p2","p3","p4","p5","p6"].map(function (n) { return "assets/work/pnj-mall/" + n + ".jpg"; }) }
      ],
      tags: ["Jewelry Retail", "In-mall Activation"],
      title: { en: "In-mall brand visibility at shopping malls", vi: "Tăng cường nhận diện thương hiệu tại TTTM" },
      summary: {
        en: "LCD screens at Diamond Plaza, Crescent Mall and Parc Mall promoting PNJ's monthly campaigns and guiding shoppers to the PNJ Jewelry Center inside each mall.",
        vi: "Màn hình LCD tại TTTM Diamond Plaza, Crescent Mall và Parc Mall, quảng bá chương trình khuyến mãi tháng và dẫn khách về Trung tâm Kim hoàn PNJ trong từng TTTM."
      },
      headline: {
        en: "Meet shoppers *on every floor*, then lead them to the store.",
        vi: "Gặp khách hàng *ở mọi tầng*, rồi dẫn họ về cửa hàng."
      },
      intro: {
        en: "Each month, I adapt PNJ's campaign key visual for the LCD screens of malls that house a PNJ Jewelry Center: Diamond Plaza in October 2026, Crescent Mall in November 2026 and Parc Mall in December 2026. Co-branded with each mall, the screens lift brand visibility and drive traffic to the store.",
        vi: "Mỗi tháng, tôi đưa key visual chương trình khuyến mãi lên màn hình LCD tại các TTTM có Trung tâm Kim hoàn PNJ: Diamond Plaza (10/2026), Crescent Mall (11/2026) và Parc Mall (12/2026), đồng thương hiệu với từng TTTM, nhằm tăng độ nhận diện và dẫn khách về cửa hàng."
      },
      facts: {
        role: { en: "Brand Marketing Specialist", vi: "Brand Marketing Specialist" },
        audience: { en: "Shoppers at Diamond Plaza, Crescent Mall and Parc Mall (HCMC)", vi: "Khách tham quan, mua sắm tại TTTM Diamond Plaza, Crescent Mall và Parc Mall (TP.HCM)" },
        tools: { en: "In-mall LCD · Campaign key visual · Mall partnership", vi: "Màn hình LCD trong TTTM · Key visual chương trình · Hợp tác TTTM" },
        year: { en: "10/2026 – 12/2026", vi: "10/2026 – 12/2026" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [
        { en: "Placed screens at high-traffic spots: escalators, entrances and main walkways on several floors", vi: "Màn hình đặt tại các điểm đông khách: đầu thang cuốn, lối vào và lối đi chính ở nhiều tầng" },
        { en: "Adapted the monthly campaign key visual to the vertical LCD format, co-branded with each mall", vi: "Chuyển thể key visual chương trình tháng sang định dạng LCD dọc, đồng thương hiệu với từng TTTM" },
        { en: "Added a clear wayfinding line to every screen: PNJ Jewelry Center, with its floor", vi: "Thông điệp chỉ đường rõ ràng trên mọi màn hình: Trung tâm Kim hoàn PNJ, kèm số tầng" }
      ],
      how: { en: "", vi: "" },
      impact: { en: "", vi: "" },
      learned: { en: "", vi: "" }
    },
    {
      id: "pnj-hawee",
      logo: "assets/logos/pnj.png",
      company: "PNJ",
      color: "#8a5a2b",
      cover: "assets/work/hawee/cover.jpg", hero: "assets/work/hawee/hero.jpg",
      gallery: ["h1","h2","h3","h4","h5","h6","h7"].map(function (n) { return "assets/work/hawee/" + n + ".jpg"; }),
      tags: ["Jewelry Retail", "Event Sales"],
      title: { en: "Event sales at Hawee Leader Forum 2026", vi: "Bán hàng sự kiện tại Hawee Leader Forum 2026" },
      summary: {
        en: "A PNJ jewelry booth inside a business leaders' forum, bringing the brand and the monthly offer to entrepreneurs and executives.",
        vi: "Gian hàng trang sức PNJ trong diễn đàn doanh nhân, đưa thương hiệu và ưu đãi tháng đến nhóm khách hàng doanh nhân, lãnh đạo."
      },
      headline: {
        en: "Bringing the jewelry counter *to where leaders gather*.",
        vi: "Mang quầy trang sức PNJ *đến nơi các nhà lãnh đạo gặp nhau*."
      },
      intro: {
        en: "At Hawee Leader Forum 2026, I planned the product assortment for PNJ's sales booth and acted as the point of contact with the organizers. PNJ consultants welcomed guests at the display counters, and the November offer was presented right at the counter.",
        vi: "Tại Hawee Leader Forum 2026, tôi lên kế hoạch hàng hóa cho gian hàng bán hàng của PNJ và là đầu mối làm việc với Ban Tổ Chức, trong khi tư vấn viên PNJ đón khách tại các tủ trưng bày và ưu đãi tháng 11 được truyền thông ngay tại quầy."
      },
      facts: {
        role: { en: "Brand Marketing Specialist", vi: "Brand Marketing Specialist" },
        audience: { en: "Entrepreneurs and business leaders", vi: "Doanh nhân, lãnh đạo doanh nghiệp" },
        tools: { en: "Event booth · Display counters · Offer standee", vi: "Gian hàng sự kiện · Tủ trưng bày · Standee ưu đãi" },
        year: { en: "11/2026", vi: "11/2026" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [
        { en: "Planned the booth's merchandise, with a curated selection for a business audience", vi: "Lên kế hoạch hàng hóa cho gian hàng: tuyển chọn sản phẩm phù hợp nhóm khách doanh nhân" },
        { en: "Acted as the single point of contact with the organizers on booth requirements and logistics", vi: "Đầu mối làm việc với Ban Tổ Chức về yêu cầu và hậu cần gian hàng" },
        { en: "PNJ consultants gave one-to-one advice, with the November offer (1–30 November 2026) shown on a standee", vi: "Tư vấn viên PNJ tư vấn trực tiếp từng khách, kèm standee ưu đãi chương trình tháng 11 (01–30/11/2026)" }
      ],
      how: { en: "", vi: "" },
      impact: { en: "", vi: "" },
      learned: { en: "", vi: "" }
    },
    {
      id: "wedding-expo",
      logo: "assets/logos/pnj.png",
      company: "PNJ",
      color: "#8a5a2b",
      cover: "assets/work/wedding-expo/cover.jpg", hero: "assets/work/wedding-expo/hero.jpg",
      gallery: [],
      status: {
        label: { en: "Project status", vi: "Tình trạng dự án" },
        text: { en: "PNJ had confirmed its participation and the preparation was complete. The participation was cancelled three days before the event, after a change in business priorities, so the booth never ran and there are no PNJ results to report. The event itself went ahead without PNJ. Images are design renders and plans, plus one credited image from the organizer; none is a photo of a PNJ booth. Figures marked “illustrative” are changed from the internal plan.", vi: "PNJ đã chốt tham gia và khâu chuẩn bị đã hoàn tất. Việc tham dự bị hủy 3 ngày trước ngày diễn ra do thay đổi ưu tiên kinh doanh, nên gian hàng chưa từng vận hành và không có kết quả nào của PNJ để báo cáo. Sự kiện vẫn diễn ra không có PNJ. Hình ảnh là phối cảnh thiết kế, bản vẽ và một ảnh của ban tổ chức có ghi nguồn; không có ảnh nào là gian hàng PNJ thật. Số liệu ghi “minh họa” đã được thay đổi so với kế hoạch nội bộ." }
      },
      tags: ["Jewelry Retail", "Event Planning"],
      title: { en: "Wedding Expo 2026: wedding-fair participation plan", vi: "Wedding Expo 2026: kế hoạch tham gia triển lãm cưới" },
      summary: {
        en: "A PNJ booth planned end to end for a two-day wedding expo in HCMC: design, merchandise, games, offers, media and a business case. Cancelled three days before the event.",
        vi: "Gian hàng PNJ được lên kế hoạch trọn vẹn cho triển lãm cưới hai ngày tại TP.HCM: thiết kế, hàng hóa, trò chơi, ưu đãi, truyền thông và bài toán kinh doanh. Hủy 3 ngày trước ngày diễn ra."
      },
      headline: {
        en: "Wedding Expo 2026: *one wedding ring, a lifetime together.*",
        vi: "Wedding Expo 2026: *một đôi nhẫn cưới, một đời bên nhau.*"
      },
      intro: {
        en: "An organizer invited PNJ to join Wedding Expo 2026, planned for 17–18 July 2026 in Ho Chi Minh City. PNJ agreed and secured a booth position, and I built the participation plan and coordinated the preparation with partners and internal teams. Three days before the event, leadership cancelled the participation because business priorities changed. I include it because the preparation is real work, and because handling a late cancellation is part of the job too.",
        vi: "Một đơn vị tổ chức mời PNJ tham dự Wedding Expo 2026, dự kiến diễn ra ngày 17–18/07/2026 tại TP.HCM. PNJ đồng ý và chốt vị trí gian hàng; tôi xây dựng kế hoạch tham gia và điều phối khâu chuẩn bị cùng các đối tác và bộ phận nội bộ. 3 ngày trước ngày diễn ra, lãnh đạo quyết định hủy do thay đổi ưu tiên kinh doanh. Tôi đưa dự án này vào vì phần chuẩn bị là công việc thật, và vì xử lý một quyết định hủy sát giờ cũng là một phần của nghề."
      },
      facts: {
        role: { en: "Brand Marketing Specialist: owned the participation plan and coordinated the preparation", vi: "Brand Marketing Specialist: xây dựng kế hoạch tham gia và điều phối khâu chuẩn bị" },
        audience: { en: "Engaged couples in HCMC, mainly aged 26–35, plus parents joining the wedding purchase", vi: "Các cặp đôi chuẩn bị cưới tại TP.HCM, chủ yếu 26–35 tuổi, kèm phụ huynh cùng quyết định mua" },
        tools: { en: "Booth design brief · Floor plan · Merchandise plan · Games · Offers · Media plan · Business case", vi: "Brief thiết kế gian hàng · Mặt bằng · Kế hoạch hàng hóa · Trò chơi · Ưu đãi · Kế hoạch truyền thông · Bài toán kinh doanh" },
        year: { en: "Planned for 07/2026 · Status: cancelled 3 days before the event", vi: "Dự kiến 07/2026 · Tình trạng: hủy 3 ngày trước ngày diễn ra" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [],
      how: { en: "", vi: "" },
      impact: {
        en: "No PNJ results, since the booth never opened. The value of the project is in the preparation: a complete plan that covers design, merchandise, games, offers, media and the business case, built so it could be judged by numbers once the event ran.",
        vi: "Không có kết quả của PNJ vì gian hàng chưa mở cửa. Giá trị của dự án nằm ở khâu chuẩn bị: một kế hoạch hoàn chỉnh gồm thiết kế, hàng hóa, trò chơi, ưu đãi, truyền thông và bài toán kinh doanh, được xây để có thể đánh giá bằng số liệu khi sự kiện diễn ra."
      },
      learned: {
        en: "Not every plan reaches the event floor, and that is part of event work. What I take from it: keep decisions, vendor commitments and design files organized so a plan can be paused, changed or picked up again quickly, and communicate a cancellation clearly to every partner involved.",
        vi: "Không phải kế hoạch nào cũng đến được ngày diễn ra, và đó là một phần của công việc sự kiện. Điều tôi rút ra: giữ các quyết định, cam kết với đối tác và file thiết kế gọn gàng để có thể tạm dừng, điều chỉnh hoặc khởi động lại nhanh, và thông báo việc hủy rõ ràng với mọi bên liên quan."
      },
      story: [
        { id: "why", label: { en: "Why join, and what for", vi: "Vì sao tham gia và nhằm mục tiêu gì" },
          lead: { en: "Wedding fairs are where many couples compare brands side by side before they decide. Two earlier wedding fairs I reviewed showed that the right audience matters more than the size of the crowd, that a booth needs a reason for visitors to stay, and that offers must also work for younger couples buying simple rings.", vi: "Triển lãm cưới là nơi nhiều cặp đôi so sánh các thương hiệu cạnh nhau trước khi quyết định. Hai hội chợ cưới trước đó mà tôi rà soát cho thấy đúng tệp khách quan trọng hơn lượng người đông, gian hàng cần có lý do để khách ở lại, và ưu đãi phải phù hợp cả với các cặp đôi trẻ mua nhẫn cưới đơn giản." },
          blocks: [
            { t: "cards", cols: 3, items: [
              { k: { en: "Business", vi: "Kinh doanh" }, h: { en: "Win new couples for the wedding season", vi: "Tìm khách cưới mới cho mùa cưới" }, p: { en: "Reach and convert couples who are not PNJ customers yet, and send more wedding-category traffic to stores in the strongest season of the year.", vi: "Tiếp cận và chuyển đổi các cặp đôi chưa là khách của PNJ, kéo thêm khách ngành hàng cưới về cửa hàng vào mùa cao điểm của năm." } },
              { k: { en: "Marketing", vi: "Marketing" }, h: { en: "Be in front of the right couples", vi: "Có mặt trước đúng cặp đôi" }, p: { en: "Raise coverage among couples with a real wedding need in HCMC, and strengthen buying habits for wedding rings and wedding jewelry during their preparation.", vi: "Tăng độ phủ với nhóm có nhu cầu cưới thực tế tại TP.HCM, củng cố hành vi mua nhẫn cưới và trang sức cưới trong thời gian chuẩn bị cưới." } },
              { k: { en: "Communication", vi: "Truyền thông" }, h: { en: "One message: a lifetime together", vi: "Một thông điệp: một đời bên nhau" }, p: { en: "“Một đôi nhẫn cưới, một đời bên nhau”, and awareness of the new wedding-ring collections, carried through the booth, the games and the media.", vi: "“Một đôi nhẫn cưới, một đời bên nhau”, cùng nhận biết về các bộ sưu tập nhẫn cưới mới, xuyên suốt từ gian hàng, trò chơi đến truyền thông." } }
            ] },
            { t: "cards", cols: 2, items: [
              { k: { en: "Who the booth is for", vi: "Gian hàng dành cho ai" }, h: { en: "The Lovers · about 80%", vi: "Cặp đôi sắp cưới · khoảng 80%" }, p: { en: "Couples preparing to marry, mostly aged 23–35 with a middle to upper income. They look for a special experience, compare brands and prices, and are swayed by offers and added value.", vi: "Các cặp đôi chuẩn bị kết hôn, chủ yếu 23–35 tuổi, thu nhập trung bình đến khá. Họ tìm trải nghiệm đặc biệt, so sánh thương hiệu và giá, và bị tác động bởi ưu đãi và giá trị tặng thêm." } },
              { k: { en: "Who the booth is for", vi: "Gian hàng dành cho ai" }, h: { en: "Parents and close relatives · about 20%", vi: "Phụ huynh, họ hàng thân thiết · khoảng 20%" }, p: { en: "The people who join the wedding purchase and often buy larger wedding jewelry. They want personal, refined advice and care about trust and price.", vi: "Những người cùng tham gia quyết định mua và thường mua trang sức cưới giá trị lớn hơn. Họ cần được tư vấn cá nhân, tinh tế, và quan tâm đến uy tín và giá." } }
            ] }
          ] },
        { id: "strategy", label: { en: "Strategy in three steps", vi: "Chiến lược ba bước" },
          lead: { en: "The plan follows the visitor from first notice to purchase, with one goal and a few concrete tools for each step.", vi: "Kế hoạch đi theo hành trình của khách từ lúc biết đến lúc mua, mỗi bước có một mục tiêu và vài công cụ cụ thể." },
          blocks: [
            { t: "steps", items: [
              { h: { en: "Reach", vi: "Tiếp cận" }, p: { en: "Bring the right couples to the booth instead of waiting for the organizer's crowd.", vi: "Chủ động kéo đúng cặp đôi về gian hàng thay vì chờ lượng khách của ban tổ chức." }, ul: [
                { en: "Pre-event media and local ads within 7 km of two nearby stores", vi: "Truyền thông trước sự kiện và quảng cáo địa phương bán kính 7 km quanh hai cửa hàng gần địa điểm" },
                { en: "An online wedding fair to collect leads early", vi: "Wedding fair online để gom lead từ sớm" },
                { en: "Door gift, LED screens and livestream pulling visitors to the booth", vi: "Door gift, màn LED và livestream kéo khách về gian hàng" }
              ] },
              { h: { en: "Consider", vi: "Cân nhắc" }, p: { en: "Make the booth a space to experience the collections, not only a place to sell.", vi: "Biến gian hàng thành không gian trải nghiệm các bộ sưu tập, không chỉ là nơi bán hàng." }, ul: [
                { en: "Games that keep couples at the booth and let them try rings", vi: "Trò chơi giữ chân cặp đôi và cho thử nhẫn" },
                { en: "Consultants tell the story behind each collection", vi: "Tư vấn viên kể câu chuyện của từng bộ sưu tập" },
                { en: "Free jewelry cleaning, a try-on area and a photo spot", vi: "Làm sạch trang sức miễn phí, khu thử nhẫn và điểm check-in" }
              ] },
              { h: { en: "Convert", vi: "Chuyển đổi" }, p: { en: "Give a reason to buy now, through limited offers and small emotional gifts.", vi: "Tạo lý do mua ngay bằng ưu đãi giới hạn và những món quà nhỏ giàu cảm xúc." }, ul: [
                { en: "Tiered offer by bill value, with an extra for bills that include a wedding ring", vi: "Ưu đãi nhiều tầng theo giá trị hóa đơn, cộng thêm cho hóa đơn có nhẫn cưới" },
                { en: "An event voucher for the whole visit, valid for about two months", vi: "Voucher sự kiện cho toàn bộ khách tham quan, dùng được khoảng hai tháng" },
                { en: "Gifts that match the moment: couple gifts, a Disney gift on selected bills", vi: "Quà tặng hợp khoảnh khắc: quà cho cặp đôi, quà Disney cho hóa đơn đủ điều kiện" }
              ] }
            ] }
          ] },
        { id: "booth", label: { en: "The booth", vi: "Gian hàng" },
          lead: { en: "A romantic, modern booth built around a wedding gate and a clear way through: discover, try, consult, buy. Design renders below, with two options for the gateway décor.", vi: "Gian hàng lãng mạn, hiện đại xoay quanh cổng cưới và một lối đi rõ ràng: khám phá, thử, tư vấn, chốt đơn. Phối cảnh thiết kế bên dưới, với hai phương án trang trí cổng." },
          blocks: [
            { t: "media", imgs: ["assets/work/wedding-expo/front-arch.jpg", "assets/work/wedding-expo/front-bow.jpg"], cap: { en: "Design renders (not photos of an event): flower arch option on the left, large bow with red ribbon on the right.", vi: "Phối cảnh thiết kế (không phải ảnh sự kiện): phương án vòm hoa bên trái, nơ lớn kèm ruy băng đỏ bên phải." } },
            { t: "split", img: "assets/work/wedding-expo/iso.jpg", cap: { en: "Design render from above.", vi: "Phối cảnh nhìn từ trên cao." }, body: [
              { h: { en: "Design direction", vi: "Định hướng thiết kế" }, ul: [
                { en: "Idea: a space inspired by the wedding ribbon, wrapping around the booth like a promise, honoring the moment rings are exchanged", vi: "Ý tưởng: không gian lấy cảm hứng từ dải nơ cưới, ôm lấy gian hàng như một lời hứa, tôn vinh khoảnh khắc trao nhẫn" },
                { en: "Colors: deep blue, sky blue and beige/white in roughly equal parts, red only as a small accent", vi: "Màu sắc: xanh đậm, xanh nhạt và be/trắng với tỷ trọng gần ngang nhau, màu đỏ chỉ làm điểm nhấn nhỏ" },
                { en: "Materials: satin, PNJ gold metal, pearls, glass, acrylic and fabric flowers, with soft lighting on cabinets and podiums", vi: "Chất liệu: lụa satin, kim loại vàng PNJ, ngọc trai, kính, acrylic và hoa vải, ánh sáng dịu trên tủ và podium" }
              ] },
              { h: { en: "Rules I set for the designers", vi: "Nguyên tắc tôi đặt cho đơn vị thiết kế" }, ul: [
                { en: "No symmetrical gate, no single material, never without lighting", vi: "Không bố cục cổng đối xứng, không chỉ một chất liệu, không thiếu ánh sáng" },
                { en: "Keep red minimal and use no more than three main flower types", vi: "Hạn chế màu đỏ và không quá ba loại hoa chủ đạo" },
                { en: "Keep the walkway clear so the journey is never blocked", vi: "Giữ lối đi thông thoáng để hành trình khách không bị chắn" }
              ] }
            ] },
            { t: "split", reverse: true, img: "assets/work/wedding-expo/floor.jpg", cap: { en: "Booth floor plan (dimensions in millimetres). The layout could still change to fit the program.", vi: "Mặt bằng gian hàng. Bố cục còn có thể điều chỉnh cho phù hợp chương trình." }, body: [
              { h: { en: "How the space works", vi: "Không gian vận hành thế nào" }, ul: [
                { en: "Four standard stalls joined into one booth with three open sides: two face the main aisle and one faces the stage entrance", vi: "Bốn gian tiêu chuẩn gộp thành một booth ba mặt thoáng: hai mặt giáp lối đi chính, một mặt giáp lối vào sảnh sân khấu" },
                { en: "Six display cabinets and two podiums, on a blue carpet floor", vi: "Sáu tủ trưng bày và hai podium, trên sàn trải thảm xanh" },
                { en: "The wedding gate and an activation corner sit at the front to pull people in; consultation and cabinets are behind", vi: "Cổng cưới và góc activation ở phía trước để kéo khách vào; khu tư vấn và tủ nằm phía sau" }
              ] },
              { h: { en: "What goes in the cabinets", vi: "Trưng bày gì trong tủ" }, ul: [
                { en: "Two cabinets for the wedding collections, two for wedding rings (Phu Thê, Tơ Hồng and others)", vi: "Hai tủ cho các bộ sưu tập cưới, hai tủ nhẫn cưới (Phu Thê, Tơ Hồng và các dòng khác)" },
                { en: "One for Disney by PNJ, one for proposal rings (Only You) and diamond jewelry", vi: "Một tủ Disney by PNJ, một tủ nhẫn cầu hôn (Only You) và trang sức kim cương" },
                { en: "Two podiums for the large wedding sets", vi: "Hai podium cho các bộ trang sức cưới lớn" }
              ] }
            ] },
            { t: "bars", title: { en: "Merchandise mix by segment (illustrative)", vi: "Cơ cấu hàng hóa theo phân khúc (minh họa)" }, items: [
              { l: { en: "Wedding rings, entry price band", vi: "Nhẫn cưới, phân khúc giá phổ thông" }, v: 25 },
              { l: { en: "Wedding rings, upper price band", vi: "Nhẫn cưới, phân khúc giá cao hơn" }, v: 20 },
              { l: { en: "Wedding jewelry sets (all price bands)", vi: "Trang sức cưới (mọi phân khúc giá)" }, v: 35 },
              { l: { en: "Proposal rings", vi: "Nhẫn cầu hôn" }, v: 10 },
              { l: { en: "Non-wedding pieces", vi: "Sản phẩm ngoài ngành cưới" }, v: 10 }
            ], note: { en: "The plan led with rings in the entry and middle price bands, the range most couples at earlier fairs asked about.", vi: "Kế hoạch ưu tiên nhẫn cưới ở phân khúc giá phổ thông và tầm trung, nhóm mà phần lớn cặp đôi tại các hội chợ trước quan tâm." } }
          ] },
        { id: "games", label: { en: "Games and activation", vi: "Trò chơi và activation" },
          lead: { en: "Under the message “One wedding ring, a lifetime together”, every game ends the same way: the couple tries a ring, takes a photo at the wedding gate and leaves their details by QR.", vi: "Dưới thông điệp “Một đôi nhẫn cưới, một đời bên nhau”, mọi trò chơi đều kết thúc giống nhau: cặp đôi thử nhẫn, chụp ảnh tại cổng cưới và để lại thông tin qua QR." },
          blocks: [
            { t: "game", items: [
              { k: { en: "Game 1", vi: "Trò chơi 1" }, h: { en: "Find the matching pair", vi: "Tìm cặp nhẫn matching" }, steps: [
                { en: "Scan the QR code, fill in the landing page to join and win gifts", vi: "Quét QR, điền thông tin trên landing page để tham gia và nhận quà" },
                { en: "Flip cards to find the two rings that match as a pair, from the wedding collections", vi: "Lật tìm hai chiếc nhẫn matching thành một cặp, thuộc các bộ sưu tập nhẫn cưới" },
                { en: "A consultant tells the story of the pair and suggests suitable offers", vi: "Tư vấn viên kể câu chuyện của cặp nhẫn và gợi ý ưu đãi phù hợp" },
                { en: "Try the pair on and take a photo at the wedding gate", vi: "Thử đôi nhẫn vừa tìm được và chụp ảnh tại cổng cưới" },
                { en: "Draw or spin for a gift and an event voucher", vi: "Bốc thăm hoặc quay ngẫu nhiên nhận quà và voucher sự kiện" }
              ] },
              { k: { en: "Game 2", vi: "Trò chơi 2" }, h: { en: "Mystery wedding-ring box", vi: "Hộp bí ẩn “Cặp nhẫn cưới”" }, steps: [
                { en: "Scan the QR code and fill in the landing page to join", vi: "Quét QR và điền landing page để tham gia" },
                { en: "Pick a mystery box with a featured ring pair printed on it; a random gift is inside", vi: "Chọn một hộp bí ẩn có in hình cặp nhẫn nổi bật, bên trong là quà tặng ngẫu nhiên" },
                { en: "Try the pair printed on the box and take a photo at the wedding gate, with consultant advice", vi: "Thử đôi nhẫn in trên hộp, chụp ảnh tại cổng cưới, kèm tư vấn của tư vấn viên" }
              ] }
            ] },
            { t: "cards", cols: 3, items: [
              { k: { en: "Gifts", vi: "Quà tặng" }, h: { en: "Small, romantic, useful", vi: "Nhỏ, lãng mạn, hữu ích" }, p: { en: "Movie tickets, plush toys, couple keychains and vouchers. Final gifts were being checked and approved in parallel with the plan.", vi: "Vé xem phim, gấu bông, móc khóa đôi và voucher. Quà thực tế được kiểm tra và trình duyệt song song với kế hoạch." } },
              { k: { en: "Data", vi: "Dữ liệu" }, h: { en: "QR sign-up on a landing page", vi: "Đăng ký QR trên landing page" }, p: { en: "Every player becomes a lead. Details go to the stores so consultants can invite them in the same or the next day.", vi: "Mỗi người chơi trở thành một lead. Thông tin chuyển cho cửa hàng để tư vấn viên mời khách ngay trong ngày hoặc hôm sau." } },
              { k: { en: "Free service", vi: "Dịch vụ miễn phí" }, h: { en: "Jewelry cleaning", vi: "Làm sạch trang sức" }, p: { en: "Free for everyone at the event: a simple reason to step in, and a natural start for a conversation.", vi: "Miễn phí cho mọi khách tại sự kiện: một lý do đơn giản để bước vào, và là cách mở đầu câu chuyện tự nhiên." } }
            ] }
          ] },
        { id: "offers", label: { en: "Offers", vi: "Ưu đãi" },
          lead: { en: "Two offers with different jobs. One rewards a bigger basket at the booth; the other brings the whole visit back to stores. Percentages are illustrative.", vi: "Hai ưu đãi với hai nhiệm vụ khác nhau. Một cái thưởng cho giỏ hàng lớn ngay tại booth; cái kia kéo toàn bộ lượt khách quay lại cửa hàng. Tỷ lệ % mang tính minh họa." },
          blocks: [
            { t: "offer", items: [
              { k: { en: "Offer 1 · at the booth", vi: "Ưu đãi 1 · tại booth" }, h: { en: "A couples' offer by bill value", vi: "Ưu đãi dành cho cặp đôi theo hóa đơn" }, rows: [
                { l: { en: "Mid-value bill", vi: "Hóa đơn tầm trung" }, v: { en: "Around 5–8% back as a discount", vi: "Giảm khoảng 5–8% giá trị hóa đơn" } },
                { l: { en: "High-value bill", vi: "Hóa đơn giá trị lớn" }, v: { en: "Around 10–14% back, a higher tier", vi: "Giảm khoảng 10–14%, bậc cao hơn" } },
                { l: { en: "Bill with a wedding ring", vi: "Hóa đơn có nhẫn cưới" }, v: { en: "A step higher in each tier", vi: "Cao hơn một bậc ở mỗi mức" } },
                { l: { en: "Bill with Disney jewelry", vi: "Hóa đơn có trang sức Disney" }, v: { en: "An extra Disney gift", vi: "Tặng thêm quà Disney" } }
              ], rules: [
                { en: "Event days only, for bills at the booth", vi: "Chỉ trong hai ngày sự kiện, cho hóa đơn tại booth" },
                { en: "Not combined with other offers or the loyalty policy; some gold categories excluded", vi: "Không cộng dồn với ưu đãi khác hoặc chính sách thân thiết; loại trừ một số nhóm vàng" }
              ] },
              { k: { en: "Offer 2 · for every visitor", vi: "Ưu đãi 2 · cho mọi khách tham quan" }, h: { en: "An event voucher", vi: "Voucher sự kiện" }, rows: [
                { l: { en: "New customers", vi: "Khách hàng mới" }, v: { en: "Around 10–15% off, the highest level", vi: "Giảm khoảng 10–15%, mức cao nhất" } },
                { l: { en: "Returning customers", vi: "Khách hàng cũ" }, v: { en: "A lower level, around 7–12% off", vi: "Mức thấp hơn, giảm khoảng 7–12%" } },
                { l: { en: "Validity", vi: "Thời hạn" }, v: { en: "About two months, redeemed in stores", vi: "Khoảng hai tháng, dùng tại cửa hàng" } },
                { l: { en: "How it is used", vi: "Cách dùng" }, v: { en: "Handed to the consultant and deducted from the bill", vi: "Đưa cho tư vấn viên và trừ trực tiếp vào hóa đơn" } }
              ], rules: [
                { en: "No cash value; not combined with other promotions", vi: "Không quy đổi tiền mặt; không áp dụng chung với khuyến mãi khác" },
                { en: "Works with installments, prize draws and e-code gifts", vi: "Dùng được cùng trả góp, rút thăm và quà e-code" }
              ] }
            ] },
            { t: "note", text: { en: "Gift sponsorship: the voucher was also offered to the organizer as a prize for the on-stage lucky draw, so PNJ stays visible across the program and not only at the booth.", vi: "Tài trợ quà: voucher cũng được đưa cho ban tổ chức làm giải thưởng cho phần bốc thăm trên sân khấu, để PNJ hiện diện xuyên suốt chương trình chứ không chỉ tại gian hàng." } }
          ] },
        { id: "media", label: { en: "Tools to bring visitors in", vi: "Công cụ kéo khách theo từng giai đoạn" },
          lead: { en: "The plan did not rely on the organizer's traffic alone. Each stage has its own tool and its own measure.", vi: "Kế hoạch không chỉ dựa vào lượng khách của ban tổ chức. Mỗi giai đoạn có công cụ và chỉ số đo riêng." },
          blocks: [
            { t: "phases", items: [
              { k: { en: "Before", vi: "Trước sự kiện" }, ul: [
                { en: "Organizer's teasers and event information on their channels", vi: "Teaser và thông tin sự kiện trên kênh của ban tổ chức" },
                { en: "Local ads within 7 km of two nearby stores, with a QR to a landing page", vi: "Quảng cáo địa phương bán kính 7 km quanh hai cửa hàng gần địa điểm, kèm QR về landing page" },
                { en: "Short video about PNJ at the event on store fanpages", vi: "Video ngắn giới thiệu PNJ tại sự kiện trên fanpage cửa hàng" },
                { en: "Online wedding fair: livestream, digital showcase, online booking to collect leads early", vi: "Wedding fair online: livestream, digital showcase, đặt lịch tư vấn online để gom lead sớm" }
              ], m: { en: "Reach · landing-page sign-ups", vi: "Lượt tiếp cận · đăng ký landing page" } },
              { k: { en: "During", vi: "Trong sự kiện" }, ul: [
                { en: "Livestream and real-time stories from the venue", vi: "Livestream và story thời gian thực tại sự kiện" },
                { en: "LED screens, banners, backdrop and door gift at check-in areas", vi: "Màn LED, banner, backdrop và door gift tại khu check-in" },
                { en: "Photo spot designed so couples share it on their own", vi: "Điểm chụp ảnh được thiết kế để cặp đôi tự chia sẻ" },
                { en: "Gift sponsorship in the on-stage lucky draw", vi: "Tài trợ quà trong phần bốc thăm trên sân khấu" }
              ], m: { en: "Booth traffic · game participation · photos shared", vi: "Lượt ghé booth · tham gia trò chơi · ảnh chia sẻ" } },
              { k: { en: "After", vi: "Sau sự kiện" }, ul: [
                { en: "Organizer sends the visitor data; PNJ's leads go to stores", vi: "Ban tổ chức gửi dữ liệu khách; lead của PNJ chuyển về cửa hàng" },
                { en: "Consultants invite couples to a store visit within one or two days", vi: "Tư vấn viên mời cặp đôi đến cửa hàng trong một đến hai ngày" },
                { en: "Retargeting and lead nurturing, and a recap on the nearest store fanpage", vi: "Retarget, nuôi dưỡng lead và recap trên fanpage cửa hàng gần nhất" }
              ], m: { en: "Leads · share of new customers · store visits", vi: "Số lead · tỷ lệ khách mới · lượt đến cửa hàng" } }
            ] }
          ] },
        { id: "case", label: { en: "The business case", vi: "Bài toán kinh doanh" },
          lead: { en: "How the plan was built to be judged. The booth never opened, so none of this was achieved. Real figures are internal to PNJ, so everything here is an illustrative model with changed numbers that keeps the structure and logic of the original.", vi: "Cách kế hoạch được xây để đánh giá. Gian hàng chưa từng mở cửa nên không có số nào dưới đây đã đạt được. Số liệu thật là thông tin nội bộ của PNJ, nên toàn bộ ở đây là mô hình minh họa với số đã thay đổi, giữ nguyên cấu trúc và logic của bản gốc." },
          blocks: [
            { t: "tiles", items: [
              { v: "≈ 17%", l: { en: "Cost to revenue", vi: "Chi phí trên doanh thu" } },
              { v: "≈ 25%", l: { en: "Visitors expected to stop at the booth", vi: "Khách tham quan dự kiến ghé gian hàng" } },
              { v: "> 50%", l: { en: "Booth visitors joining a game", vi: "Khách ghé booth tham gia trò chơi" } },
              { v: "2–3%", l: { en: "Booth visitors expected to buy", vi: "Khách ghé booth dự kiến mua hàng" } },
              { v: "> 50%", l: { en: "Buyers new to PNJ", vi: "Người mua là khách mới của PNJ" } }
            ] },
            { t: "twobars", items: [
              { title: { en: "Where revenue was expected to come from", vi: "Doanh thu dự kiến đến từ đâu" }, rows: [
                { l: { en: "Booth sales over the two days", vi: "Bán hàng tại booth trong hai ngày" }, v: 40 },
                { l: { en: "Purchases driven by the event voucher", vi: "Mua hàng nhờ voucher sự kiện" }, v: 30 },
                { l: { en: "Base-scheme gold jewelry bought by visitors", vi: "Trang sức vàng theo scheme nền" }, v: 30 }
              ], note: { en: "Booth sales = visitors × booth traffic × conversion × average bill. Quality targets: wedding categories as the large majority of booth revenue, and a share of buyers closing on the event days.", vi: "Doanh thu booth = số khách × tỷ lệ ghé booth × tỷ lệ mua × giá trị hóa đơn trung bình. Chỉ tiêu chất lượng: nhóm hàng cưới chiếm đa số doanh thu booth và một phần khách chốt mua ngay trong hai ngày." } },
              { title: { en: "Where the money was planned to go", vi: "Chi phí dự kiến dùng vào đâu" }, rows: [
                { l: { en: "Booth rental and build", vi: "Thuê và thi công gian hàng" }, v: 55 },
                { l: { en: "Media, games, gifts and contingency", vi: "Truyền thông, trò chơi, quà tặng và dự phòng" }, v: 20 },
                { l: { en: "Promotion cost (vouchers and offers)", vi: "Chi phí khuyến mãi (voucher, ưu đãi)" }, v: 25 }
              ], note: { en: "The target cost-to-revenue sat between the leaner and the heavier of two earlier fairs I had reviewed, with a contingency line so the budget could flex.", vi: "Chỉ tiêu chi phí trên doanh thu nằm giữa hai hội chợ trước mà tôi đã rà soát (một hiệu quả hơn, một nặng chi phí hơn), kèm khoản dự phòng để ngân sách linh hoạt." } }
            ] },
            { t: "cards", cols: 4, items: [
              { k: { en: "Branding", vi: "Thương hiệu" }, h: { en: "Be seen early", vi: "Được thấy sớm" }, p: { en: "Measured by reach and landing-page sign-ups before the event.", vi: "Đo bằng lượt tiếp cận và đăng ký landing page trước sự kiện." } },
              { k: { en: "Branding", vi: "Thương hiệu" }, h: { en: "A place people stop at", vi: "Điểm dừng chân" }, p: { en: "Measured by booth traffic, game participation and photos shared.", vi: "Đo bằng lượt ghé booth, lượt chơi và ảnh được chia sẻ." } },
              { k: { en: "Branding", vi: "Thương hiệu" }, h: { en: "Visible beyond the booth", vi: "Hiện diện ngoài booth" }, p: { en: "Measured by mentions and views through the stage program, LED and livestream.", vi: "Đo bằng lượt nhắc tên và lượt xem qua sân khấu, màn LED và livestream." } },
              { k: { en: "Branding", vi: "Thương hiệu" }, h: { en: "Interest into follow-up", vi: "Quan tâm thành chăm sóc" }, p: { en: "Measured by leads collected, share of new customers and later store visits.", vi: "Đo bằng số lead, tỷ lệ khách mới và lượt đến cửa hàng sau sự kiện." } }
            ] }
          ] },
        { id: "event", label: { en: "What the event itself reported", vi: "Sự kiện thực tế đã công bố" },
          lead: { en: "Organizer's figures and material, not PNJ's. PNJ did not take part, so nothing here is a PNJ booth or result.", vi: "Số liệu và tư liệu của ban tổ chức, không phải của PNJ. PNJ không tham gia nên không có gian hàng hay kết quả nào ở đây là của PNJ." },
          blocks: [
            { t: "split", img: "assets/work/wedding-expo/wex-banner.jpg", cap: { en: "Cover image of the organizer's fanpage, WEX – Wedding Expo (facebook.com/weddingexpo.vn). The organizer's own material.", vi: "Ảnh bìa fanpage của ban tổ chức, WEX – Wedding Expo (facebook.com/weddingexpo.vn). Tư liệu của ban tổ chức." }, body: [
              { h: { en: "Organizer's post-show report, August 2026", vi: "Báo cáo sau sự kiện của ban tổ chức, tháng 8/2026" }, tiles: [
                { v: "4,107", l: { en: "visitor registrations", vi: "đăng ký tham quan" } },
                { v: "1,928", l: { en: "couples and family groups", vi: "cặp đôi, nhóm gia đình" } },
                { v: "4,023", l: { en: "visits over two days", vi: "lượt tham quan trong hai ngày" } },
                { v: "71", l: { en: "free make-up tests", vi: "phiên make-up test miễn phí" } }
              ] },
              { p: { en: "Attendance came in above the “more than 3,000” visitors the plan was built on, so the traffic assumption was a cautious one. That says nothing certain about what a PNJ booth would have sold.", vi: "Lượng khách thực tế cao hơn mức “hơn 3.000” mà kế hoạch dựa vào, nên giả định lượng khách là khá thận trọng. Điều này không đảm bảo điều gì về doanh số nếu có gian hàng PNJ." } }
            ] }
          ] }
      ]
    },
    {
      id: "pnj-unitour",
      logo: "assets/logos/pnj.png",
      company: "PNJ",
      color: "#8a5a2b",
      cover: "assets/work/pnj-unitour/cover.jpg", hero: "assets/work/pnj-unitour/hero.jpg",
      gallery: [],
      sections: [
        { label: { en: "Hoa Sen Concert · 04/2026", vi: "Hoa Sen Concert · 04/2026" }, text: { en: "Concert sponsorship with the STYLE by PNJ brand.", vi: "Tài trợ concert với thương hiệu STYLE by PNJ." }, images: ["assets/work/pnj-unitour/ev_hsu_1.jpg", "assets/work/pnj-unitour/ev_hsu_2.jpg", "assets/work/pnj-unitour/ev_hsu_3.jpg", "assets/work/pnj-unitour/ev_hsu_4.jpg"] },
        { label: { en: "UEH Job Fair · 04/2026", vi: "UEH Job Fair · 04/2026" }, text: { en: "Job fair booth with QR sign-up and a minigame.", vi: "Gian hàng tại jobfair với đăng ký qua QR và minigame." }, images: ["assets/work/pnj-unitour/ev_ueh_1.jpg", "assets/work/pnj-unitour/ev_ueh_2.jpg", "assets/work/pnj-unitour/ev_ueh_3.jpg", "assets/work/pnj-unitour/ev_ueh_4.jpg"] },
        { label: { en: "HOTEC Reading Culture Week · 04/2026", vi: "HOTEC Tuần lễ Văn hóa đọc · 04/2026" }, text: { en: "Mobile stand during the Reading Culture and Startup Week.", vi: "Xe lưu động trong Tuần lễ Văn hóa đọc và Khởi nghiệp." }, images: ["assets/work/pnj-unitour/ev_hotec1_1.jpg", "assets/work/pnj-unitour/ev_hotec1_2.jpg", "assets/work/pnj-unitour/ev_hotec1_3.jpg", "assets/work/pnj-unitour/ev_hotec1_4.jpg"] },
        { label: { en: "IU Job Fair · 05/2026", vi: "IU Job Fair · 05/2026" }, text: { en: "Job fair booth at International University.", vi: "Gian hàng tại jobfair Đại học Quốc tế." }, images: ["assets/work/pnj-unitour/ev_iu_1.jpg", "assets/work/pnj-unitour/ev_iu_2.jpg", "assets/work/pnj-unitour/ev_iu_3.jpg", "assets/work/pnj-unitour/ev_iu_4.jpg"] },
        { label: { en: "HUIT Startup Launch · 05/2026", vi: "HUIT Startup Launch · 05/2026" }, text: { en: "Mobile stand at the HUIT Startup launch ceremony.", vi: "Xe lưu động tại lễ phát động HUIT Startup." }, images: ["assets/work/pnj-unitour/ev_huit_1.jpg", "assets/work/pnj-unitour/ev_huit_2.jpg", "assets/work/pnj-unitour/ev_huit_3.jpg", "assets/work/pnj-unitour/ev_huit_4.jpg"] },
        { label: { en: "TDTU Job Fair · 05/2026", vi: "TDTU Job Fair · 05/2026" }, text: { en: "Booth near the stage with recruitment, display, sales and a lucky draw.", vi: "Gian hàng gần sân khấu: tuyển dụng, trưng bày, bán hàng và bốc thăm." }, images: ["assets/work/pnj-unitour/ev_tdtu_1.jpg", "assets/work/pnj-unitour/ev_tdtu_2.jpg", "assets/work/pnj-unitour/ev_tdtu_3.jpg", "assets/work/pnj-unitour/ev_tdtu_4.jpg"] },
        { label: { en: "Greenwich Career Spotlight · 05/2026", vi: "Greenwich Career Spotlight · 05/2026" }, text: { en: "Activation and mobile stand at Greenwich University.", vi: "Activation và xe lưu động tại Đại học Greenwich." }, images: ["assets/work/pnj-unitour/ev_gw_1.jpg", "assets/work/pnj-unitour/ev_gw_2.jpg", "assets/work/pnj-unitour/ev_gw_3.jpg", "assets/work/pnj-unitour/ev_gw_4.jpg"] },
        { label: { en: "UFM Job Fair · 05/2026", vi: "UFM Job Fair · 05/2026" }, text: { en: "Job fair booth at the Long Truong campus.", vi: "Gian hàng tại jobfair cơ sở Long Trường." }, images: ["assets/work/pnj-unitour/ev_ufm_1.jpg", "assets/work/pnj-unitour/ev_ufm_2.jpg", "assets/work/pnj-unitour/ev_ufm_3.jpg", "assets/work/pnj-unitour/ev_ufm_4.jpg"] },
        { label: { en: "HOTEC Graduation · 05/2026", vi: "HOTEC Lễ tốt nghiệp · 05/2026" }, text: { en: "Mobile stand at the graduation ceremony and job day.", vi: "Xe lưu động tại lễ trao bằng tốt nghiệp và ngày hội việc làm." }, images: ["assets/work/pnj-unitour/ev_hotec2_1.jpg", "assets/work/pnj-unitour/ev_hotec2_2.jpg", "assets/work/pnj-unitour/ev_hotec2_3.jpg", "assets/work/pnj-unitour/ev_hotec2_4.jpg"] },
        { label: { en: "Victoria School Graduation · 06/2026", vi: "Victoria School Lễ tốt nghiệp · 06/2026" }, text: { en: "Doraemon-themed booth at the graduation ceremony.", vi: "Gian hàng chủ đề Doraemon tại lễ tốt nghiệp." }, images: ["assets/work/pnj-unitour/ev_vic_1.jpg", "assets/work/pnj-unitour/ev_vic_2.jpg"] }
      ],
      tags: ["Jewelry Retail", "Campus Activation"],
      title: { en: "UNI Tour: campus activations and job fairs", vi: "UNI Tour: activation và jobfair tại các trường" },
      summary: {
        en: "A 10-event series at 9 universities and schools, bringing PNJ to students and graduates from April to June 2026.",
        vi: "Chuỗi 10 sự kiện tại 9 trường đại học và trường học, đưa PNJ đến sinh viên và học sinh tốt nghiệp từ tháng 4 đến tháng 6/2026."
      },
      headline: {
        en: "Meeting the next generation of jewelry lovers *on campus.*",
        vi: "Gặp thế hệ khách hàng trang sức kế tiếp *ngay tại trường.*"
      },
      intro: {
        en: "I planned and led UNI Tour, a series of activations and job fairs across Ho Chi Minh City campuses, to build the PNJ brand among young customers, collect new member sign-ups and direct visitors to nearby stores.",
        vi: "Tôi lên kế hoạch và dẫn dắt UNI Tour, chuỗi activation và jobfair tại các trường ở TP.HCM, nhằm xây dựng thương hiệu PNJ với khách hàng trẻ, thu đăng ký thành viên mới và dẫn khách về cửa hàng gần trường."
      },
      facts: {
        role: { en: "Brand Marketing Specialist", vi: "Brand Marketing Specialist" },
        audience: { en: "University students, graduates, parents and school staff", vi: "Sinh viên, học sinh tốt nghiệp, phụ huynh và cán bộ nhà trường" },
        tools: { en: "Booths & mobility stands · QR sign-up · Minigames · Lucky draw", vi: "Gian hàng và xe lưu động · Đăng ký qua QR · Minigame · Bốc thăm" },
        year: { en: "04/2026 – 06/2026", vi: "04/2026 – 06/2026" }
      },
      fields: [
        { label: { en: "Objective", vi: "Mục tiêu" }, text: { en: "Build the PNJ brand among students and young graduates, collect new member sign-ups, and direct visitors to the nearest PNJ store.", vi: "Xây dựng thương hiệu PNJ với sinh viên và học sinh tốt nghiệp, thu đăng ký thành viên mới và dẫn khách về cửa hàng PNJ gần trường." } },
        { label: { en: "Scope", vi: "Phạm vi" }, items: [
          { en: "10 events at 9 universities and schools", vi: "10 sự kiện tại 9 trường đại học và trường học" },
          { en: "Ho Chi Minh City, April to June 2026", vi: "TP.HCM, từ tháng 4 đến tháng 6/2026" }
        ] },
        { label: { en: "Event formats", vi: "Hình thức sự kiện" }, items: [
          { en: "Job fairs and campus activations", vi: "Jobfair và activation tại trường" },
          { en: "Graduation ceremonies", vi: "Lễ tốt nghiệp" },
          { en: "Startup launch event", vi: "Lễ phát động startup" },
          { en: "School concert sponsorship", vi: "Tài trợ concert của trường" }
        ] },
        { label: { en: "Booth journey", vi: "Hành trình tại gian hàng" }, items: [
          { en: "Consult the visitor", vi: "Tư vấn khách" },
          { en: "Scan a QR code to join as a member", vi: "Quét QR đăng ký thành viên" },
          { en: "Play a minigame or lucky draw", vi: "Chơi minigame hoặc bốc thăm" },
          { en: "Receive a voucher for the nearest store", vi: "Nhận voucher dùng tại cửa hàng gần trường" }
        ] },
        { label: { en: "My role", vi: "Vai trò của tôi" }, items: [
          { en: "Planned the series and chose a format for each audience", vi: "Lên kế hoạch chuỗi sự kiện, chọn hình thức phù hợp từng nhóm khách" },
          { en: "Designed the booths and the mobile stand", vi: "Thiết kế gian hàng và xe lưu động" },
          { en: "Wrote a post-event report for every stop", vi: "Lập báo cáo sau sự kiện cho từng điểm" }
        ] },
        { label: { en: "Follow-up", vi: "Chăm sóc sau sự kiện" }, items: [
          { en: "Sign-ups passed to the nearest store within 7 days", vi: "Chuyển danh sách đăng ký cho cửa hàng gần trường trong 7 ngày" },
          { en: "Voucher redemption tracked over 45 days", vi: "Theo dõi lượt dùng voucher trong 45 ngày" }
        ] }
      ],
      kpis: [
        { v: "10", l: { en: "events at 9 schools", vi: "sự kiện tại 9 trường" } },
        { v: "~3,400", l: { en: "member sign-ups collected", vi: "lượt đăng ký thành viên" } },
        { v: "175%", l: { en: "of lead KPI at UEH (700 vs ~400)", vi: "KPI lead tại UEH (700 so với ~400)" } },
        { v: "0.6–7%", l: { en: "lead-to-bill conversion across events", vi: "tỷ lệ lead thành bill giữa các sự kiện" } }
      ],
      tables: [
        {
          title: { en: "Results by event", vi: "Kết quả từng sự kiện" },
          cols: [{ en: "Event", vi: "Sự kiện" }, { en: "Month", vi: "Tháng" }, { en: "Leads", vi: "Lead" }, { en: "Bills", vi: "Bill" }, { en: "Lead to bill", vi: "Lead thành bill" }],
          rows: [
            ["Hoa Sen Concert", "04", "300", "–", "–"],
            ["UEH Job Fair", "04", "700", "–", "–"],
            ["HOTEC Reading Culture Week", "04", "100", "7", "7%"],
            ["IU Job Fair", "05", "475", "7", "1.5%"],
            ["HUIT Startup Launch", "05", "142", "7", "–"],
            ["TDTU Job Fair", "05", "700", "4", "0.6%"],
            ["Greenwich Career Spotlight", "05", "~200", "9", "4.5%"],
            ["UFM Job Fair", "05", "500", "7", "1.4%"],
            ["HOTEC Graduation", "05", "200", "7", "3.5%"],
            ["Victoria School Graduation", "06", "60", "2", "3.3%"]
          ],
          note: { en: "Leads are QR sign-ups; HOTEC 04 counts visitors interested in the membership program; HUIT counts scans from 3 QR codes, which may overlap.", vi: "Lead là lượt đăng ký qua QR; HOTEC tháng 4 tính khách quan tâm chương trình thành viên; HUIT tính tổng lượt quét 3 mã QR, có thể trùng." }
        },
        {
          title: { en: "KPI achievement", vi: "Mức hoàn thành KPI" },
          cols: [{ en: "Event", vi: "Sự kiện" }, { en: "Traffic", vi: "Traffic" }, { en: "Leads", vi: "Lead" }, { en: "Bills", vi: "Bill" }, { en: "New customers", vi: "Khách mới" }],
          rows: [
            ["UEH", "67%", "175%", "–", "–"],
            ["IU", "50%", "59%", "23%", "29–33%"],
            ["Greenwich", "–", "25%", "30%", "24%"],
            ["UFM", "67%", "62.5%", "23%", "29%"]
          ],
          note: { en: "Share of the planned KPI reached on the event day. Events without a set KPI are not listed.", vi: "Tỷ lệ đạt so với KPI kế hoạch trong ngày sự kiện. Sự kiện chưa đặt KPI không được liệt kê." }
        }
      ],
      lessons: [
        { b: { en: "More leads do not always mean more bills", vi: "Nhiều lead chưa chắc ra nhiều bill" }, en: "TDTU collected 700 leads but only 4 buyers (0.6%), while HOTEC reached 7% from 100 interested visitors.", vi: "TDTU thu 700 lead nhưng chỉ có 4 khách mua (0,6%), trong khi HOTEC đạt 7% trên 100 khách quan tâm." },
        { b: { en: "Consult first, scan second", vi: "Tư vấn trước, quét QR sau" }, en: "Talking to visitors before inviting a scan filters warmer leads and converts better.", vi: "Tư vấn trước rồi mới mời quét QR giúp lọc lead nóng và chuyển đổi tốt hơn." },
        { b: { en: "Position and staffing decide the crowd", vi: "Vị trí và nhân sự quyết định lượng khách" }, en: "Booths near the gate or the stage draw the biggest crowds; a dedicated person for QR scanning keeps consulting smooth.", vi: "Gian hàng gần cổng hoặc sân khấu thu hút đông nhất; có người chuyên quét QR giúp phần tư vấn không bị nghẽn." },
        { b: { en: "Reset the KPI to real levels", vi: "Đặt lại KPI theo mức thực tế" }, en: "Realistic targets are 200 to 500 leads and 7 to 9 bills per event, with the event-day KPI kept separate from the 45-day voucher KPI.", vi: "Mức thực tế là 200 đến 500 lead và 7 đến 9 bill mỗi sự kiện, tách KPI ngày sự kiện khỏi KPI dùng voucher trong 45 ngày." }
      ],
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [],
      how: { en: "", vi: "" },
      impact: { en: "", vi: "" },
      learned: { en: "", vi: "" },
    },
    {
      id: "circle-k",
      logo: "assets/logos/circlek.png",
      company: "Circle K",
      color: "#9b3324",
      cover: "assets/work/circle-k/cover.jpg", hero: "assets/work/circle-k/hero.jpg",
      gallery: ["c5","c6","c7","c8","c9","c10","c11","c12"].map(function (n) { return "assets/work/circle-k/" + n + ".jpg"; }),
      tags: ["Convenience Retail", "Promotion"],
      title: { en: "CK Club & CK Go app promotions", vi: "Khuyến mãi trên app CK Club & CK Go" },
      summary: {
        en: "All monthly promotions delivered on time nationwide, with +1.6% incremental sales from optimizing CK Club schemes.",
        vi: "100% chương trình khuyến mãi hằng tháng đúng hạn trên toàn quốc; tăng thêm 1,6% doanh số nhờ tối ưu cơ chế CK Club."
      },
      headline: {
        en: "Every promotion, *on time*, in every store.",
        vi: "Mọi chương trình khuyến mãi, *đúng hạn*, ở mọi cửa hàng."
      },
      intro: {
        en: "As Display & Promotion Specialist, I coordinated the monthly promotions on the CK Club loyalty app and the CK Go delivery service, together with in-store POSM, across offline and e-commerce channels.",
        vi: "Ở vị trí Display & Promotion Specialist, tôi điều phối các chương trình khuyến mãi hằng tháng trên app CK Club và dịch vụ giao hàng CK Go, cùng POSM tại cửa hàng, cả kênh cửa hàng và thương mại điện tử."
      },
      facts: {
        role: { en: "Display & Promotion Specialist", vi: "Display & Promotion Specialist" },
        audience: { en: "Shoppers nationwide, CK Club members", vi: "Khách hàng toàn quốc, thành viên CK Club" },
        tools: { en: "In-store POSM · CK Club app · E-commerce", vi: "POSM tại cửa hàng · App CK Club · Thương mại điện tử" },
        year: { en: "06/2025 – 12/2025", vi: "06/2025 – 12/2025" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [
        { en: "Cross-functional coordination of monthly CK Club / CK Go promotions and POSM", vi: "Điều phối liên phòng ban cho khuyến mãi CK Club / CK Go và POSM hằng tháng" },
        { en: "Set up and monitored promotion schemes on the CK Club app and CK Go: a concert-ticket code and summer deals (June), CK Go deal bundles with free shipping (August, October, December) and monthly gift-with-purchase campaigns (September, November)", vi: "Thiết lập và theo dõi cơ chế khuyến mãi trên app CK Club và CK Go: mã vé concert (tháng 6), deal hè (tháng 6), các gói deal CK Go kèm freeship (tháng 8, 10, 12), quà tặng kèm theo tháng (tháng 9, 11)" },
        { en: "Streamlined coordination and reporting workflows", vi: "Tinh gọn quy trình phối hợp và báo cáo" }
      ],
      how: { en: "", vi: "" },
      impact: {
        en: "100% on-time execution of monthly promotion campaigns nationwide, and 1.6% incremental sales growth through CK Club scheme optimization.",
        vi: "100% chương trình khuyến mãi hằng tháng triển khai đúng hạn trên toàn quốc, tăng thêm 1,6% doanh số nhờ tối ưu cơ chế khuyến mãi CK Club."
      },
      learned: { en: "", vi: "" }
    },
    {
      id: "getfit",
      logo: "assets/logos/getfit.png",
      company: "GetFit Gym & Yoga",
      color: "#8A4A22",
      cover: "assets/work/getfit/cover.jpg", hero: "assets/work/getfit/g1.jpg",
      gallery: ["assets/work/getfit/g1.jpg", "assets/work/getfit/g2.jpg", "assets/work/getfit/g3.jpg", "assets/work/getfit/g4.jpg"],
      tags: ["Service", "Integrated Campaign"],
      title: { en: "Integrated growth campaigns", vi: "Chiến dịch tăng trưởng tích hợp" },
      summary: {
        en: "Conversion above 32% at a ROAS above 2.0, and a marketing-driven revenue share above 70%.",
        vi: "Tỷ lệ chuyển đổi trên 32% với ROAS trên 2.0; nâng tỷ trọng doanh thu từ marketing lên trên 70%."
      },
      headline: {
        en: "Making marketing the *engine of revenue.*",
        vi: "Đưa marketing thành *động cơ doanh thu.*"
      },
      intro: {
        en: "I owned end-to-end integrated campaigns online and offline, from communication strategy and media budget to agency and vendor management.",
        vi: "Tôi phụ trách trọn vẹn các chiến dịch tích hợp online và offline, từ chiến lược truyền thông, ngân sách media đến quản lý agency và nhà cung cấp."
      },
      facts: {
        role: { en: "Marketing Specialist", vi: "Marketing Specialist" },
        audience: { en: "Gym and yoga members in HCMC", vi: "Hội viên gym và yoga tại TP.HCM" },
        tools: { en: "Paid social · Digital agency · On-ground activation", vi: "Quảng cáo mạng xã hội · Agency digital · Hoạt động tại chỗ" },
        year: { en: "02/2025 – 06/2025", vi: "02/2025 – 06/2025" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [
        { en: "Communication strategy and media budget aligned with growth goals", vi: "Chiến lược truyền thông và ngân sách media theo mục tiêu tăng trưởng" },
        { en: "Digital media agency management and ad content optimization", vi: "Quản lý agency digital và tối ưu nội dung quảng cáo" },
        { en: "A single workflow linking target setting, marketing, sales and operations", vi: "Một quy trình xuyên suốt từ đặt mục tiêu đến marketing, sales và vận hành" }
      ],
      how: { en: "", vi: "" },
      impact: {
        en: "Conversion rate above 32% while keeping ROAS above 2.0, and marketing-driven revenue contribution above 70%.",
        vi: "Tỷ lệ chuyển đổi trên 32% trong khi giữ ROAS trên 2.0, tỷ trọng doanh thu đến từ marketing trên 70%."
      },
      learned: { en: "", vi: "" }
    },
    {
      id: "nai-linkedin",
      logo: "assets/logos/nai.png",
      company: "W Business Center · NAI Vietnam",
      color: "#5A3B2A",
      cover: "assets/work/nai-linkedin/social-cover.jpg", hero: "assets/work/nai-linkedin/social-hero.jpg",
      gallery: ["assets/work/nai-linkedin/b1.jpg", "assets/work/nai-linkedin/b2.jpg", "assets/work/nai-linkedin/b3.jpg", "assets/work/nai-linkedin/h1.jpg", "assets/work/nai-linkedin/sv1.jpg", "assets/work/nai-linkedin/p1.jpg", "assets/work/nai-linkedin/p2.jpg", "assets/work/nai-linkedin/n1.jpg", "assets/work/nai-linkedin/n2.jpg", "assets/work/nai-linkedin/n3.jpg", "assets/work/nai-linkedin/wc1.jpg", "assets/work/nai-linkedin/wc2.jpg", "assets/work/nai-linkedin/nl1.jpg", "assets/work/nai-linkedin/nl2.jpg"],
      tags: ["B2B", "Social & Content"],
      title: { en: "LinkedIn as a lead-nurturing channel", vi: "LinkedIn thành kênh nuôi dưỡng khách hàng" },
      summary: {
        en: "LinkedIn reach +154% and engagement +74%, supporting a long-term B2B pipeline.",
        vi: "Lượt tiếp cận tăng 154%, tương tác tăng 74%, hỗ trợ pipeline B2B dài hạn."
      },
      headline: {
        en: "Turning LinkedIn into a *B2B pipeline.*",
        vi: "Biến LinkedIn thành *pipeline B2B.*"
      },
      intro: {
        en: "I developed digital content strategies, sales materials and events to drive awareness and leads for a business center and a commercial real estate advisory.",
        vi: "Tôi xây dựng chiến lược nội dung số, tài liệu bán hàng và sự kiện để tăng nhận biết và khách hàng tiềm năng cho một trung tâm dịch vụ văn phòng và một đơn vị tư vấn bất động sản thương mại."
      },
      facts: {
        role: { en: "Marketing Executive", vi: "Marketing Executive" },
        audience: { en: "B2B decision makers", vi: "Người ra quyết định trong doanh nghiệp" },
        tools: { en: "LinkedIn · Fanpage · Website · Newsletter · Sales decks", vi: "LinkedIn · Fanpage · Website · Newsletter · Tài liệu bán hàng" },
        year: { en: "2023 – 2025", vi: "2023 – 2025" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [
        { en: "Content strategy for brand awareness and lead generation", vi: "Chiến lược nội dung cho nhận biết thương hiệu và tìm khách hàng" },
        { en: "Clearer messaging and sales materials for the sales team", vi: "Thông điệp và tài liệu bán hàng rõ ràng hơn cho đội sales" },
        { en: "Holiday posts, blogs and service promotions for W Business Center", vi: "Bài dịp lễ, blog và bài quảng bá dịch vụ cho W Business Center" },
        { en: "Market snapshots, website articles, newsletters and event photography for NAI Vietnam", vi: "Báo cáo thị trường (snapshot), bài viết website, newsletter và chụp ảnh sự kiện cho NAI Vietnam" }
      ],
      how: { en: "", vi: "" },
      impact: {
        en: "LinkedIn reach +154% and engagement +74%, and sales teams equipped with clearer messaging.",
        vi: "Lượt tiếp cận LinkedIn tăng 154%, tương tác tăng 74%, đội sales có thông điệp và tài liệu rõ ràng hơn."
      },
      learned: { en: "", vi: "" }
    },
    {
      id: "wbc-events",
      logo: "assets/logos/wbc.png",
      company: "W Business Center · NAI Vietnam",
      color: "#5A3B2A",
      cover: "assets/work/nai-linkedin/w2.jpg", hero: "assets/work/nai-linkedin/w3.jpg",
      gallery: ["assets/work/nai-linkedin/ev1.jpg", "assets/work/nai-linkedin/ev2.jpg", "assets/work/nai-linkedin/w1.jpg", "assets/work/nai-linkedin/w2.jpg", "assets/work/nai-linkedin/w3.jpg", "assets/work/nai-linkedin/p3.jpg"],
      tags: ["B2B", "Events"],
      title: { en: "Events for a business community", vi: "Sự kiện cho cộng đồng doanh nghiệp" },
      summary: {
        en: "Workshops, client gatherings and internal events that brought members, partners and teams together.",
        vi: "Workshop, sự kiện khách hàng và sự kiện nội bộ, kết nối khách thuê, đối tác và đội ngũ."
      },
      headline: {
        en: "Bringing a business community *into one room.*",
        vi: "Đưa cộng đồng doanh nghiệp *về chung một không gian.*"
      },
      intro: {
        en: "Alongside digital content, I planned and ran on-ground events for W Business Center and NAI Vietnam, from workshops and seminars to year-end parties and team-building activities.",
        vi: "Song song với nội dung số, tôi lên kế hoạch và tổ chức các sự kiện trực tiếp cho W Business Center và NAI Vietnam, từ workshop, hội thảo đến sự kiện cuối năm và hoạt động gắn kết đội ngũ."
      },
      facts: {
        role: { en: "Marketing Executive", vi: "Marketing Executive" },
        audience: { en: "Tenants, B2B clients, partners and internal teams", vi: "Khách thuê, khách hàng doanh nghiệp, đối tác và đội ngũ nội bộ" },
        tools: { en: "Event planning · On-site coordination · Event photography", vi: "Lên kế hoạch sự kiện · Điều phối tại chỗ · Chụp ảnh sự kiện" },
        year: { en: "2023 – 2025", vi: "2023 – 2025" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [
        { en: "Workshops and seminars for members and clients at the business center", vi: "Workshop và hội thảo cho khách thuê và khách hàng tại trung tâm" },
        { en: "Internal and team-building events for the company", vi: "Sự kiện nội bộ và hoạt động gắn kết cho công ty" },
        { en: "Event photography and recap content for social channels", vi: "Chụp ảnh sự kiện và làm nội dung tổng kết cho mạng xã hội" }
      ],
      how: { en: "", vi: "" },
      impact: { en: "", vi: "" },
      learned: { en: "", vi: "" }
    },
    {
      id: "refico",
      logo: "assets/logos/refico.png",
      company: "Refico Group · Elite Real Estate",
      color: "#5e4c39",
      cover: "assets/work/refico/cover.jpg", hero: "assets/work/refico/e2.jpg",
      gallery: ["assets/work/refico/e1.jpg", "assets/work/refico/e2.jpg", "assets/work/refico/e3.jpg", "assets/work/refico/e4.jpg", "assets/work/refico/e6.jpg", "assets/work/refico/e7.jpg", "assets/work/refico/e8.jpg", "assets/work/refico/e5.jpg", "assets/work/refico/r1.jpg"],
      tags: ["Real Estate", "Rebrand"],
      title: { en: "Brand identity refresh", vi: "Làm mới nhận diện thương hiệu" },
      summary: {
        en: "Led the rebrand from concept to agency execution, plus resident, buyer and agent events.",
        vi: "Dẫn dắt dự án làm mới thương hiệu từ ý tưởng đến triển khai cùng agency, cùng các sự kiện cho cư dân, người mua và môi giới."
      },
      headline: {
        en: "A *fresh identity* for a real estate brand.",
        vi: "Một *diện mạo mới* cho thương hiệu bất động sản."
      },
      intro: {
        en: "I managed the website and fanpage, led the rebranding with external agencies and produced multimedia content for property sales and leasing.",
        vi: "Tôi quản lý website và fanpage, dẫn dắt dự án làm mới thương hiệu cùng agency và sản xuất nội dung đa phương tiện cho hoạt động bán và cho thuê."
      },
      facts: {
        role: { en: "Marketing Executive", vi: "Marketing Executive" },
        audience: { en: "Buyers, tenants, residents, agents", vi: "Người mua, người thuê, cư dân, môi giới" },
        tools: { en: "Brand identity · Website · Photography, 3D, drone", vi: "Nhận diện thương hiệu · Website · Ảnh, 3D, flycam" },
        year: { en: "2022 – 2023", vi: "2022 – 2023" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [
        { en: "New Elite Real Estate brand visual, from concept to agency execution", vi: "Bộ nhận diện mới cho Elite Real Estate, từ ý tưởng đến triển khai cùng agency" },
        { en: "Brand collateral: bags, umbrellas, mugs, signage and stationery", vi: "Ấn phẩm thương hiệu: túi, dù, ly, biển hiệu và văn phòng phẩm" },
        { en: "Social visuals for apartments for rent and for sale", vi: "Hình ảnh mạng xã hội cho căn hộ cho thuê và bán" },
        { en: "Resident, buyer and agent events", vi: "Sự kiện cho cư dân, người mua và môi giới" },
        { en: "Photography, 3D scans and drone footage for listings", vi: "Ảnh, quét 3D và quay flycam cho từng căn hộ" }
      ],
      how: { en: "", vi: "" },
      impact: {
        en: "Consistent brand application across touchpoints, and 100% of available apartments represented across owned and third-party channels.",
        vi: "Thương hiệu được áp dụng nhất quán trên mọi điểm chạm, 100% căn hộ đang bán và cho thuê có mặt trên các kênh của công ty và bên thứ ba."
      },
      learned: { en: "", vi: "" }
    },
    {
      id: "dominos",
      logo: "assets/logos/dominos.png",
      company: "Domino's Pizza",
      color: "#7A2E1C",
      cover: "assets/work/dominos/cover.jpg", hero: "assets/work/dominos/hero.jpg",
      gallery: ["assets/work/dominos/d1.jpg", "assets/work/dominos/d2.jpg", "assets/work/dominos/d3.jpg", "assets/work/dominos/d4.jpg", "assets/work/dominos/d5.jpg", "assets/work/dominos/d6.jpg", "assets/work/dominos/d7.jpg", "assets/work/dominos/d8.jpg"],
      tags: ["F&B", "Social Content"],
      title: { en: "Social content for promotions", vi: "Nội dung mạng xã hội cho khuyến mãi" },
      summary: {
        en: "Creative briefs and social posts for seasonal deals, from Father's Day to the 30 April holiday.",
        vi: "Brief sáng tạo và bài đăng mạng xã hội cho các ưu đãi theo mùa, từ Ngày của Cha đến lễ 30/4."
      },
      headline: {
        en: "Making every deal *worth a click.*",
        vi: "Để mỗi ưu đãi đều *đáng một cú chạm.*"
      },
      intro: {
        en: "As a Marketing Intern, I wrote creative briefs, produced social content for promotions and tracked campaign performance.",
        vi: "Ở vị trí Marketing Intern, tôi viết brief sáng tạo, sản xuất nội dung mạng xã hội cho các chương trình khuyến mãi và theo dõi hiệu quả chiến dịch."
      },
      facts: {
        role: { en: "Marketing Intern", vi: "Marketing Intern" },
        audience: { en: "Pizza lovers, families, students", vi: "Người yêu pizza, gia đình, sinh viên" },
        tools: { en: "Facebook · Creative briefs · Performance tracking", vi: "Facebook · Brief sáng tạo · Theo dõi hiệu quả" },
        year: { en: "2021 – 2022", vi: "2021 – 2022" }
      },
      problem: { en: "", vi: "" },
      solution: { en: "", vi: "" },
      points: [
        { en: "Creative briefs for seasonal and holiday promotions", vi: "Brief sáng tạo cho khuyến mãi theo mùa và dịp lễ" },
        { en: "Social posts for buy-one-get-one, free delivery and new menu deals", vi: "Bài đăng cho mua 1 tặng 1, miễn phí giao hàng và món mới" },
        { en: "Campaign performance tracking", vi: "Theo dõi hiệu quả chiến dịch" }
      ],
      how: { en: "", vi: "" },
      impact: { en: "", vi: "" },
      learned: { en: "", vi: "" }
    },
    {
      id: "running-dashboard",
      company: "Personal project",
      color: "#8a5a2b",
      cover: "assets/work/running-dashboard/cover.jpg", hero: "assets/work/running-dashboard/hero.jpg",
      gallery: [],
      flow: {
        lead: { en: "How it works, step by step: from raw watch data to a training decision, and to a video of my year.", vi: "Cách app hoạt động, từng bước: từ dữ liệu thô của đồng hồ đến quyết định tập luyện, và đến video về cả năm của tôi." },
        steps: [
          { img: "assets/work/running-dashboard/s01-import.jpg", title: { en: "Bring in the watch data", vi: "Nạp dữ liệu từ đồng hồ" }, text: { en: "I drop my Garmin export folder into the app. It is processed in the browser itself, nothing is uploaded and no API key is stored, and the sheet reports how many runs and days of health data were read.", vi: "Tôi kéo thả thư mục dữ liệu Garmin vào app. Mọi thứ được xử lý ngay trong trình duyệt, không tải lên đâu cả và không lưu API key, và bảng cho biết đã đọc bao nhiêu buổi chạy và ngày dữ liệu sức khỏe." } },
          { img: "assets/work/running-dashboard/s02-sync.jpg", title: { en: "Update right after a run", vi: "Cập nhật ngay sau khi chạy" }, text: { en: "Once the watch has synced to Garmin Connect, one tap on “Update now” pulls the newest run in a minute or two, with no computer left switched on. Since 23 December this is the only way data is fetched from Garmin: no schedule, no sync on opening, and a daily cap so it never costs anything.", vi: "Khi đồng hồ đã đồng bộ lên Garmin Connect, một chạm vào “Cập nhật ngay” kéo buổi chạy mới về trong một hai phút, không cần bật máy tính. Từ 23/12, đây là cách duy nhất lấy dữ liệu từ Garmin: không có lịch tự động, không tự đồng bộ khi mở app, và có trần số lượt mỗi ngày để không phát sinh chi phí." } },
          { img: "assets/work/running-dashboard/s03-overview.jpg", title: { en: "Open the Overview", vi: "Mở tab Tổng quan" }, text: { en: "One screen answers “how is this week going?”: distance against target, the week's sessions, pace and a row of days showing which ones I ran.", vi: "Một màn hình trả lời “tuần này đang ra sao?”: km so với mục tiêu, các buổi trong tuần, pace và dải ngày cho thấy hôm nào tôi đã chạy." } },
          { img: "assets/work/running-dashboard/s04-advice.jpg", title: { en: "Read advice together with its evidence level", vi: "Đọc gợi ý kèm mức bằng chứng" }, text: { en: "Every number carries a source tag (read directly from the watch, or calculated by the dashboard) and an evidence label from Low to High, so I know how far to trust it. “What to do now” turns the numbers into a few plain sentences: long run, endurance, sleep and recovery.", vi: "Mỗi chỉ số có nhãn nguồn (đo trực tiếp từ đồng hồ hay do dashboard tự tính) và nhãn mức bằng chứng từ Thấp đến Cao, để tôi biết nên tin đến đâu. Mục “Nên làm gì lúc này” biến số liệu thành vài câu dễ hiểu: buổi dài, sức bền, giấc ngủ và hồi phục." } },
          { img: "assets/work/running-dashboard/s05-goal.jpg", title: { en: "Project the marathon with an error range", vi: "Dự đoán marathon kèm sai số" }, text: { en: "The Full Marathon time is projected from my recent efforts and shown as a range, with the typical error and the gap to my goal, plus a line chart of how the projection has moved over time. It tells me honestly where I stand, not where I hope to be.", vi: "Thời gian Full Marathon được suy ra từ các nỗ lực gần đây và hiện thành một khoảng, kèm sai số thường gặp và độ chênh so với mục tiêu, cùng biểu đồ đường cho thấy dự đoán đã đổi ra sao theo thời gian. Nó nói thật tôi đang ở đâu, không phải nơi tôi mong muốn." } },
          { img: "assets/work/running-dashboard/s06-profile.jpg", title: { en: "Read the fitness profile", vi: "Đọc hồ sơ năng lực" }, text: { en: "A four-axis profile (speed, consistency, long run, volume) scored against what the target time needs, so the weak spot is visible at a glance.", vi: "Hồ sơ bốn trục (tốc độ, đều đặn, buổi dài, khối lượng) chấm theo mức cần cho thời gian mục tiêu, để thấy ngay điểm yếu." } },
          { img: "assets/work/running-dashboard/s07-zones.jpg", title: { en: "Split pace into zones", vi: "Chia nhịp độ thành các vùng" }, text: { en: "Pace is split into six zones from a reference race time that is cut from the raw run data, and the chart shows what share of my running sits in each zone.", vi: "Pace được chia thành sáu vùng dựa trên một thành tích tham chiếu cắt từ dữ liệu thô của buổi chạy, và biểu đồ cho thấy phần trăm thời gian chạy nằm ở từng vùng." } },
          { img: "assets/work/running-dashboard/s08-load.jpg", title: { en: "Check today and this week", vi: "Xem tải hôm nay và tuần này" }, text: { en: "Today's load and this week's load against the previous week and the last four weeks, so I see at once whether I am ramping up too fast.", vi: "Tải hôm nay và tuần này so với tuần trước và bốn tuần gần nhất, để thấy ngay mình có đang tăng quá nhanh hay không." } },
          { img: "assets/work/running-dashboard/s09-jump.jpg", title: { en: "Catch a long-run jump", vi: "Bắt bước nhảy của buổi dài" }, text: { en: "The longest run of the last 30 days is compared with the one before it. If it jumps by more than 10 percent the card says so, lists the recent times it happened, and tells me the distance I should not exceed next time.", vi: "Buổi dài nhất 30 ngày gần đây được so với buổi dài trước đó. Nếu tăng quá 10% thẻ sẽ báo, liệt kê các lần vượt mốc gần đây và cho biết quãng đường không nên vượt ở lần tới." } },
          { img: "assets/work/running-dashboard/s10-trend.jpg", title: { en: "Follow the load trend", vi: "Theo dõi xu hướng tải" }, text: { en: "Seven-day load against the 42-day base, with the acute-to-chronic ratio shown only as a reference. Each chart ends with “what it says” and “what to do”, and an evidence label that is honest about how weak the science behind it is.", vi: "Tải 7 ngày so với nền 42 ngày, tỷ lệ tải cấp/mãn chỉ hiện để tham khảo. Mỗi biểu đồ kết thúc bằng “Nói gì” và “Nên làm gì”, kèm nhãn bằng chứng nói thẳng căn cứ khoa học đó yếu hay mạnh." } },
          { img: "assets/work/running-dashboard/s11-nonrun.jpg", title: { en: "Count other activities", vi: "Tính cả hoạt động ngoài chạy" }, text: { en: "Cycling, walking and gym sessions are pulled from the watch as well. A switch decides whether they count toward the load trend, because they tire the body even when they are not runs.", vi: "Đạp xe, đi bộ và tập gym cũng được lấy từ đồng hồ. Một công tắc quyết định có tính chúng vào xu hướng tải hay không, vì chúng vẫn làm cơ thể mệt dù không phải chạy." } },
          { img: "assets/work/running-dashboard/s12-perf.jpg", title: { en: "Judge progress, not just speed", vi: "Chấm tiến bộ chứ không chỉ tốc độ" }, text: { en: "Pace at a fixed heart-rate band over time, endurance at the end of long runs, and how often I do strength work. It tells me whether I am getting fitter, not just faster.", vi: "Pace ở một dải nhịp tim cố định theo thời gian, độ bền cuối buổi dài và tần suất tập sức mạnh. Nó cho biết tôi có khỏe hơn thật không, chứ không chỉ nhanh hơn." } },
          { img: "assets/work/running-dashboard/s13-ready.jpg", title: { en: "Check sleep and recovery", vi: "Kiểm tra giấc ngủ và hồi phục" }, text: { en: "Seven-night sleep, overnight HRV and resting heart rate, each shown against my own normal range rather than a generic one, with a plain note on what to do about it.", vi: "Giấc ngủ bảy đêm, HRV ban đêm và nhịp tim nghỉ, mỗi chỉ số được đặt cạnh dải bình thường của chính tôi chứ không phải mức chung, kèm lời khuyên dễ hiểu." } },
          { img: "assets/work/running-dashboard/s14-routes.jpg", title: { en: "Explore routes", vi: "Khám phá cung đường" }, text: { en: "All GPS tracks merge into a heatmap, and repeated routes are detected automatically with their count, average pace and last run date.", vi: "Toàn bộ tracklog GPS gộp thành bản đồ nhiệt, các cung đường lặp lại được nhận diện tự động kèm số lần, pace trung bình và lần chạy gần nhất." } },
          { img: "assets/work/running-dashboard/s15-runs.jpg", title: { en: "Browse every run", vi: "Duyệt mọi buổi chạy" }, text: { en: "The full history, filterable by type and by other sports, each row with distance, pace, heart rate and a training-load score.", vi: "Toàn bộ lịch sử, lọc theo loại bài và môn khác, mỗi dòng có km, pace, nhịp tim và điểm tải tập." } },
          { img: "assets/work/running-dashboard/s16-run.jpg", title: { en: "Open a single run", vi: "Mở chi tiết một buổi chạy" }, text: { en: "A Garmin-style detail view: route map coloured by pace or heart rate, key numbers, dashboard metrics such as the jump against my longest recent run, with tabs for stats, laps, charts and splits.", vi: "Trang chi tiết kiểu Garmin: bản đồ cung đường tô màu theo pace hoặc nhịp tim, chỉ số chính, các chỉ số dashboard như mức tăng so với buổi dài gần nhất, kèm các tab Thống kê, Vòng, Biểu đồ và Chặng." } },
          { img: "assets/work/running-dashboard/s17-share.jpg", title: { en: "Share a run or download the track", vi: "Chia sẻ buổi chạy hoặc tải tracklog" }, text: { en: "The share sheet builds an image of the route on a transparent, map, orange or dark background with several templates, and exports the track as GPX, TCX, GeoJSON or KML. Runs on a treadmill can be shared too.", vi: "Màn chia sẻ tạo ảnh cung đường trên nền trong suốt, bản đồ, cam hoặc tối với nhiều mẫu, đồng thời xuất tracklog sang GPX, TCX, GeoJSON hoặc KML. Buổi chạy trên máy cũng chia sẻ được." } },
          { img: "assets/work/running-dashboard/s18-runclip.jpg", title: { en: "Make a transparent tracklog clip", vi: "Tạo clip tracklog nền trong suốt" }, text: { en: "New: one run becomes a 9:16 clip of 10 or 15 seconds in which the route draws itself while distance, time, pace and heart rate run along the position. I choose what to show and the accent colour, then export a transparent video to lay over my own footage in CapCut. Treadmill runs get a pace chart instead of a route.", vi: "Mới: một buổi chạy thành clip dọc 9:16 dài 10 hoặc 15 giây, cung đường tự vẽ dần trong khi km, thời gian, pace và nhịp tim chạy theo vị trí. Tôi chọn mục hiển thị và màu nhấn, rồi xuất video nền trong suốt để phủ lên video của mình trong CapCut. Buổi chạy máy thì thay bằng biểu đồ pace." } },
          { img: "assets/work/running-dashboard/s19-year.jpg", title: { en: "Review the year", vi: "Nhìn lại cả năm" }, text: { en: "A year-in-review tab totals distance, time, sessions, elevation and the longest streak, compares with the same period last year, then breaks the year down by month and quarter.", vi: "Tab Tổng kết năm cộng tổng quãng đường, thời gian, số buổi, độ cao và chuỗi ngày chạy dài nhất, so với cùng giai đoạn năm trước, rồi chia nhỏ theo tháng và quý." } },
          { img: "assets/work/running-dashboard/s20-records.jpg", title: { en: "See records and progress", vi: "Xem kỷ lục và tiến bộ" }, text: { en: "Personal records at standard distances are cut from the raw run data, next to the quarter-by-quarter growth, the longest run of the year and total training load.", vi: "Kỷ lục ở các cự ly chuẩn được cắt từ dữ liệu thô của buổi chạy, cạnh mức tăng theo từng quý, buổi chạy dài nhất trong năm và tổng tải tập." } },
          { img: "assets/work/running-dashboard/s21-yshare.jpg", title: { en: "Share the year as one image", vi: "Chia sẻ cả năm bằng một ảnh" }, text: { en: "The summary exports as a transparent 9:16 image for stories, with choices of which numbers and which personal records to show. Image and story cards now live in one sheet with two tabs.", vi: "Bản tổng kết xuất thành ảnh 9:16 nền trong suốt để đăng story, cho chọn chỉ số và kỷ lục muốn hiển thị. Ảnh tổng hợp và bộ thẻ story nay gộp chung một màn có hai tab." } },
          { img: "assets/work/running-dashboard/s22-story.jpg", title: { en: "Make a story set", vi: "Tạo bộ thẻ story" }, text: { en: "A set of story cards tells the year in order: total distance, running routes, by month, calendar, records, longest run, pace and heart rate, progress, recovery and a closing card. I tick the cards I want and save or copy them.", vi: "Bộ thẻ story kể lại cả năm theo thứ tự: tổng km, cung đường, theo tháng, lịch chạy, kỷ lục, buổi dài nhất, pace và nhịp tim, tiến bộ, hồi phục và thẻ kết. Tôi tick thẻ muốn dùng rồi lưu hoặc sao chép." } },
          { img: "assets/work/running-dashboard/s23-cutout.jpg", title: { en: "Cut myself out of a photo", vi: "Tách chính mình khỏi ảnh" }, text: { en: "New: I pick up to six photos and the app judges which one suits a clip (clear person, space for the route). It cuts the person, or a pet, out of the background on my own device, and I can tap or paint to fix any spot it got wrong. A ready-made cut-out PNG works too.", vi: "Mới: tôi chọn tối đa sáu ảnh và app đánh giá ảnh nào hợp làm clip (thấy rõ người, còn chỗ cho cung đường). App tách người, hoặc thú cưng, khỏi nền ngay trên máy của tôi, và tôi chạm hoặc tô để sửa chỗ tách sai. Dùng được cả PNG đã tách sẵn." } },
          { img: "assets/work/running-dashboard/s24-clip.jpg", title: { en: "Make the year-in-review video", vi: "Tạo video tổng kết năm" }, text: { en: "New: a 9:16 video of 15 or 30 seconds in which every run of the year is drawn behind me, one on top of another, while the numbers count up from January. The distance and date text stays in front of me, not behind. Nothing leaves the device: the video is encoded in the browser.", vi: "Mới: video dọc 9:16 dài 15 hoặc 30 giây, trong đó mọi buổi chạy của năm được vẽ cộng dồn sau lưng tôi, trong khi các con số đếm dần từ tháng 1. Chữ km và ngày luôn nằm trước người, không bị che. Không có gì rời khỏi máy: video được mã hóa ngay trong trình duyệt." } },
          { img: "assets/work/running-dashboard/s25-clipedit.jpg", title: { en: "Fine-tune and export", vi: "Chỉnh và xuất video" }, text: { en: "The clip ends on a summary card. Each item can be moved, resized and sent in front of or behind me, one at a time or as a group, and the video can be exported with a background, on black, or as a transparent file to composite over other footage.", vi: "Clip kết thúc ở thẻ tổng kết. Từng mục dời, đổi cỡ và đặt trước hoặc sau người được, từng cái một hoặc theo cụm, và xuất được video có nền, nền đen hoặc tệp không nền để ghép lên video khác." } },
          { img: "assets/work/running-dashboard/s26-plan.jpg", title: { en: "Plan a session", vi: "Lập bài tập" }, text: { en: "I build a workout step by step, or paste it as plain text with pace, speed, slope or treadmill hints, and the app splits it into steps and estimates time, distance and load. It also reads interval sessions from a chat message.", vi: "Tôi dựng bài tập từng bước, hoặc dán bài viết bằng câu thường có pace, tốc độ, độ dốc hay máy chạy, app tự tách thành các bước và ước tính thời gian, quãng đường và tải. App cũng tách được bài interval từ một tin nhắn." } },
          { img: "assets/work/running-dashboard/s27-verdict.jpg", title: { en: "Get a verdict before running", vi: "Nhận định trước khi chạy" }, text: { en: "Before a session, the plan is judged against current load and my longest recent run, with the reasons written as numbers, so the plan fits the body rather than the calendar.", vi: "Trước khi chạy, bài tập được đánh giá theo mức tải hiện tại và buổi dài nhất gần đây, lý do ghi bằng con số, để kế hoạch bám theo cơ thể thay vì theo lịch." } },
          { img: "assets/work/running-dashboard/s28-help.jpg", title: { en: "Look up how a number is built", vi: "Tra cách tính một chỉ số" }, text: { en: "A searchable help sheet explains every metric, such as load, sleep, long-run jump and zones, how it is calculated and how strong the evidence is, with an example worked from my latest run.", vi: "Một bảng trợ giúp có tìm kiếm giải thích mọi chỉ số, như tải tập, giấc ngủ, bước nhảy buổi dài và các vùng, cách tính và mức bằng chứng, kèm ví dụ tính từ buổi chạy gần nhất của tôi." } },
          { img: "assets/work/running-dashboard/s29-settings.jpg", title: { en: "Personalise", vi: "Cài đặt riêng" }, text: { en: "Maximum heart rate, resting heart rate, weekly target and goal time drive every calculation. The app can be installed on the home screen and opens like a native app.", vi: "HRmax, nhịp tim nghỉ, mục tiêu km tuần và thời gian mục tiêu quyết định mọi phép tính. App cài được lên màn hình chính điện thoại và mở như app thật." } }
        ]
      },
      tags: ["Product", "Data", "Personal project"],
      title: { en: "Running Analytics Dashboard", vi: "Running Analytics Dashboard" },
      summary: {
        en: "A personal, mobile-first dashboard that turns raw watch data into training load, recovery and progress insights I can act on, and into a video of my year.",
        vi: "Dashboard cá nhân, ưu tiên điện thoại, biến dữ liệu thô từ đồng hồ thành chỉ số tải tập, hồi phục và tiến bộ để tôi ra quyết định tập luyện, và thành video về cả năm chạy của tôi."
      },
      headline: {
        en: "Turning raw watch data into *training decisions.*",
        vi: "Biến dữ liệu thô từ đồng hồ thành *quyết định tập luyện.*"
      },
      intro: {
        en: "A personal, mobile-first dashboard that turns raw watch data into training load, recovery and progress insights I can act on, and into a video of my year.",
        vi: "Dashboard cá nhân, ưu tiên điện thoại, biến dữ liệu thô từ đồng hồ thành chỉ số tải tập, hồi phục và tiến bộ để tôi ra quyết định tập luyện, và thành video về cả năm chạy của tôi."
      },
      facts: {
        role: { en: "Product owner: defined requirements, chose metrics, set calculation rules, tested and gave UI/UX feedback. Built with an AI coding assistant (Claude).", vi: "Product owner: xác định yêu cầu, chọn chỉ số, đặt quy tắc tính toán, kiểm thử và phản hồi UI/UX. Xây dựng cùng trợ lý AI lập trình (Claude)." },
        audience: { en: "Myself, a recreational runner using a Garmin watch; potential to extend to a running community", vi: "Chính tôi, người chạy bộ dùng đồng hồ Garmin; có tiềm năng mở rộng cho cộng đồng chạy bộ" },
        tools: { en: "HTML/JavaScript · Python (FIT file parsing, GPS extraction) · Garmin and Strava data · GitHub · Cloudflare Pages and Functions · on-device AI cut-out (MediaPipe) · WebCodecs video encoding · OpenStreetMap · Stadia Maps", vi: "HTML/JavaScript · Python (đọc file FIT, trích GPS) · Dữ liệu Garmin và Strava · GitHub · Cloudflare Pages và Functions · AI tách nền chạy trên máy (MediaPipe) · Mã hóa video WebCodecs · OpenStreetMap · Stadia Maps" },
        year: { en: "December 2026, built in a few intensive days and still being updated", vi: "Tháng 12/2026, dựng trong vài ngày tập trung và vẫn đang cập nhật" }
      },
      problem: {
        en: "I run regularly and track everything with a Garmin watch, but the numbers lived in separate apps (Garmin Connect, Strava), each showing single workouts rather than the bigger picture. My watch model does not provide training load or acute-to-chronic load ratio, and neither app clearly showed monthly, quarterly or yearly progression. My old routine was opening each app in turn and keeping manual notes. The pain points: no single view, no way to tell whether I was overloading my body, and no easy way to judge whether a workout was actually good.",
        vi: "Tôi chạy bộ đều đặn và theo dõi bằng đồng hồ Garmin, nhưng số liệu nằm rải rác ở nhiều app (Garmin Connect, Strava), mỗi app chỉ cho xem từng buổi chạy chứ không cho bức tranh tổng thể. Dòng đồng hồ của tôi không có tải tập (training load) hay tỷ lệ tải cấp/mạn (ACWR), và hai app cũng không thể hiện rõ tiến bộ theo tháng, quý, năm. Cách cũ là mở lần lượt từng app và tự ghi chép. Điểm đau: không có một màn hình tổng hợp, không biết mình có đang quá tải hay không, và khó đánh giá một buổi tập thực sự tốt hay chưa."
      },
      solution: {
        en: "A single dashboard that reads my Garmin export, with Strava used to cross-check, and presents:",
        vi: "Một dashboard duy nhất đọc dữ liệu Garmin của tôi, với Strava dùng để đối chiếu, và hiển thị:"
      },
      points: [
        { b: { en: "Load without false alarms", vi: "Tải tập không báo động giả" }, en: "TRIMP-based load per run, a 7-day against 42-day trend, and today's and this week's load. Research does not support a “safe zone” for the acute-to-chronic ratio, so the app shows it only as a reference and watches the long-run jump instead: it warns when my longest run of the last 30 days grows by more than 10 percent. It also shows the 80/20 intensity split and can count cycling, walking and gym sessions.", vi: "tải TRIMP từng buổi, xu hướng 7 ngày so với nền 42 ngày, tải hôm nay và tuần này. Nghiên cứu không ủng hộ “vùng an toàn” cho tỷ lệ tải cấp/mãn, nên app chỉ hiện nó để tham khảo và theo dõi bước nhảy buổi dài: báo khi buổi dài nhất 30 ngày gần đây tăng quá 10%. App còn có phân bố cường độ 80/20 và tùy chọn tính cả đạp xe, đi bộ, gym." },
        { b: { en: "Evidence labels on every metric", vi: "Nhãn bằng chứng cho từng chỉ số" }, en: "each number carries its source (watch or dashboard), an evidence level from Low to High, a plain “what it says / what to do” note, and a help sheet that explains how it is calculated with a reference. I removed scores I could not defend, such as a readiness score and optimal or risk labels.", vi: "mỗi con số có nguồn (đồng hồ hay dashboard), mức bằng chứng từ Thấp đến Cao, lời giải thích “nói gì / nên làm gì” dễ hiểu và bảng trợ giúp nêu cách tính kèm nguồn tham khảo. Tôi bỏ những điểm số mình không bảo vệ được, như điểm sẵn sàng và các nhãn tối ưu hay nguy cơ." },
        { b: { en: "Marathon projection and fitness profile", vi: "Dự đoán marathon và hồ sơ năng lực" }, en: "a Full Marathon time projected from my recent efforts and shown as a range with its typical error, a four-axis profile (speed, consistency, long run, volume), and pace at a fixed heart rate, long-run endurance and pace consistency as signs of real progress.", vi: "thời gian Full Marathon suy ra từ các nỗ lực gần đây, hiện thành một khoảng kèm sai số thường gặp, hồ sơ bốn trục (tốc độ, đều đặn, buổi dài, khối lượng), cùng pace ở nhịp tim cố định, độ bền cuối buổi dài và độ đều pace như dấu hiệu của tiến bộ thật." },
        { b: { en: "Sleep and recovery", vi: "Giấc ngủ và hồi phục" }, en: "seven-night sleep, HRV and resting heart rate, each shown against my own normal range, next to training load.", vi: "giấc ngủ bảy đêm, HRV và nhịp tim nghỉ, mỗi chỉ số đặt cạnh dải bình thường của chính tôi, ngay cạnh tải tập." },
        { b: { en: "Efficiency and pace zones", vi: "Hiệu suất và vùng nhịp độ" }, en: "pace is split into six zones next to the heart-rate zones, and each run shows its load against my own recent runs.", vi: "pace được chia thành sáu vùng cạnh các vùng nhịp tim, và mỗi buổi cho thấy tải so với các buổi gần đây của chính tôi." },
        { b: { en: "Year in review, as image and as video", vi: "Tổng kết năm, bằng ảnh và bằng video" }, en: "yearly totals, records, quarterly growth, a 9:16 share image and a set of story cards. New: a 15 or 30 second video in which every run of the year draws itself behind a cut-out of me while the numbers count up from January.", vi: "tổng quãng đường cả năm, kỷ lục, tăng trưởng theo quý, ảnh chia sẻ 9:16 và bộ thẻ story. Mới: video 15 hoặc 30 giây, trong đó mọi buổi chạy của năm tự vẽ dần sau lưng bản tách nền của tôi trong khi các con số đếm dần từ tháng 1." },
        { b: { en: "Tracklog clips for any run", vi: "Clip tracklog cho từng buổi chạy" }, en: "one run becomes a 9:16 clip with the route drawing itself and distance, time, pace and heart rate running along, exported with a transparent background to lay over my own video in CapCut.", vi: "một buổi chạy thành clip dọc 9:16, cung đường tự vẽ dần và km, thời gian, pace, nhịp tim chạy theo vị trí, xuất nền trong suốt để phủ lên video của tôi trong CapCut." },
        { b: { en: "On-device photo cut-out", vi: "Tách nền ảnh ngay trên máy" }, en: "the app judges which photo suits a clip and cuts the person or a pet out on my own device. I can tap or paint to fix the cut, and nothing is uploaded; the video is also encoded in the browser.", vi: "app đánh giá ảnh nào hợp làm clip và tách người hoặc thú cưng ngay trên máy tôi. Tôi chạm hoặc tô để sửa vùng tách, không có gì được tải lên; video cũng được mã hóa ngay trong trình duyệt." },
        { b: { en: "Garmin-style run detail", vi: "Chi tiết buổi chạy kiểu Garmin" }, en: "per-run stats, rings, charts and kilometre splits, in a mobile-first layout.", vi: "thống kê, vòng, biểu đồ và chặng theo km, bố cục ưu tiên điện thoại." },
        { b: { en: "Accurate personal records", vi: "PR chính xác" }, en: "records at standard distances are cut precisely from the run's raw FIT file rather than taken from watch totals, which often over-measure.", vi: "kỷ lục ở các cự ly chuẩn được cắt trực tiếp từ file FIT của buổi chạy, thay vì lấy tổng quãng đường đồng hồ ghi (thường đo dư)." },
        { b: { en: "Routes and sharing", vi: "Cung đường và chia sẻ" }, en: "GPS maps per run, a route heatmap, track downloads (GPX/TCX/GeoJSON/KML) and share-image templates on transparent, map, orange or dark backgrounds.", vi: "bản đồ GPS từng buổi, heatmap cung đường, tải tracklog (GPX/TCX/GeoJSON/KML) và các mẫu ảnh chia sẻ trên nền trong suốt, bản đồ, cam hoặc tối." },
        { b: { en: "Plan and update", vi: "Lập bài và cập nhật" }, en: "workouts can be pasted as plain text, including interval sessions from a chat message, and are split into steps with a load estimate and a verdict; an update-now button pulls the newest run right after I finish.", vi: "bài tập dán được dưới dạng câu thường, kể cả bài interval từ tin nhắn, và tự tách thành các bước kèm ước tính tải và nhận định; nút cập nhật ngay kéo buổi chạy mới nhất về ngay khi tôi chạy xong." }
      ],
      steps: [
        { b: { en: "Idea and requirements", vi: "Ý tưởng và yêu cầu" }, en: "I started from a question: \"Am I training well, and am I overloading myself?\" I listed the metrics that would answer it. My role: define the problem and the metrics.", vi: "Tôi bắt đầu từ câu hỏi: \"Mình đang tập tốt không, và có đang quá tải không?\" rồi liệt kê các chỉ số có thể trả lời câu hỏi đó. Vai trò của tôi: xác định vấn đề và chỉ số." },
        { b: { en: "Testing data sources", vi: "Thử nguồn dữ liệu" }, en: "I compared a Strava export, a Garmin export and Garmin's personal API. The Garmin export proved the richest and became the primary source, with Strava for cross-checking. My role: decide the source and the trade-offs.", vi: "Tôi so sánh bản export Strava, export Garmin và API cá nhân của Garmin. Export Garmin đầy đủ nhất nên được chọn làm nguồn chính, Strava dùng để đối chiếu. Vai trò của tôi: quyết định nguồn dữ liệu và đánh đổi." },
        { b: { en: "First dashboard", vi: "Bản dashboard đầu tiên" }, en: "Claude wrote the code to parse activities and compute the metrics; I reviewed outputs against what I knew from my own training.", vi: "Claude viết code đọc hoạt động và tính chỉ số; tôi kiểm tra kết quả dựa trên hiểu biết về quá trình tập của chính mình." },
        { b: { en: "UI/UX iterations", vi: "Làm lại UI/UX nhiều vòng" }, en: "I redesigned the interface in several rounds based on real use on my phone: Garmin-style run pages, then GPS, maps and sharing. My role: give feedback each round and decide what to cut.", vi: "Tôi thiết kế lại giao diện qua nhiều vòng dựa trên việc dùng thật trên điện thoại: trang chi tiết buổi chạy kiểu Garmin, rồi đến GPS, bản đồ và chia sẻ. Vai trò của tôi: phản hồi mỗi vòng và quyết định cái gì bỏ." },
        { b: { en: "Rules and accuracy", vi: "Quy tắc và độ chính xác" }, en: "I set the rule that standard-distance records must be cut from the raw run data, and caught cases where the first approach overstated results. I also optimised loading speed noticeably, including a much lighter GPS file.", vi: "Tôi đặt quy tắc PR cự ly chuẩn phải cắt từ dữ liệu thô của buổi chạy, và phát hiện các trường hợp cách làm ban đầu cho kết quả quá tốt. Tôi cũng tối ưu tốc độ tải trang đáng kể, gồm cả file GPS nhẹ hơn nhiều." },,
        { b: { en: "Readiness, ability and year in review", vi: "Mức sẵn sàng, năng lực và tổng kết năm" }, en: "After a few weeks of use I asked for more: a readiness score, a running-ability estimate, pace zones, per-run efficiency and a year-in-review with shareable cards. My role: decide which numbers are worth showing and how each one is calculated, and question results that looked too good.", vi: "Sau vài tuần dùng, tôi yêu cầu thêm: điểm sẵn sàng, ước tính năng lực chạy, vùng nhịp độ, hiệu suất từng buổi và tổng kết năm kèm thẻ chia sẻ. Vai trò của tôi: quyết định con số nào đáng hiển thị, tính ra sao, và nghi ngờ những kết quả trông quá đẹp." },
        { b: { en: "Rebuilding around evidence", vi: "Làm lại theo bằng chứng" }, en: "On 22 December I stopped asking “what else can I show?” and asked “which of these numbers can I defend?”. I went back through every metric against published research. The readiness score, the ability score and the “optimal” and “risk” labels did not hold up, so they went. In their place came evidence labels, honest error ranges and the long-run jump check. My role: set the standard that the app may be less impressive but must not claim more than the research supports.", vi: "Ngày 22/12, tôi thôi hỏi “còn hiển thị được gì nữa?” và hỏi “con số nào mình bảo vệ được?”. Tôi rà lại từng chỉ số với các nghiên cứu đã công bố. Điểm sẵn sàng, điểm năng lực và các nhãn “tối ưu”, “nguy cơ” không đứng vững nên bị bỏ. Thay vào đó là nhãn bằng chứng, khoảng sai số trung thực và phép kiểm tra bước nhảy buổi dài. Vai trò của tôi: đặt chuẩn rằng app có thể kém ấn tượng hơn nhưng không được khẳng định hơn những gì nghiên cứu cho phép." },
        { b: { en: "From numbers to content", vi: "Từ con số thành nội dung" }, en: "On 24 December I asked for the year in review to become something I would actually post: a video with my route drawn behind me, and a transparent tracklog clip for any run. I chose what the clip shows, rejected the first versions where the numbers were hidden behind me or the photo zoomed distractingly, and insisted that photos and video stay on the device. My role: direct the look, the layers and the privacy rule.", vi: "Ngày 24/12, tôi yêu cầu phần tổng kết năm trở thành thứ tôi thật sự muốn đăng: video có cung đường vẽ sau lưng tôi và clip tracklog nền trong suốt cho từng buổi chạy. Tôi chọn clip hiển thị gì, loại bỏ các bản đầu khi số liệu bị che sau người hay ảnh phóng dần gây rối mắt, và đặt điều kiện ảnh và video chỉ xử lý trên máy. Vai trò của tôi: chỉ đạo giao diện, các lớp và quy tắc riêng tư." },
        { b: { en: "Deployment and automation", vi: "Triển khai và tự động hóa" }, en: "The code lives in a private GitHub repository and is hosted on Cloudflare Pages, with the data served separately so a refresh needs no redeploy. I first had scheduled jobs on my Mac and a sync every time the app opened; I later removed them all and kept one button, with a daily cap, so there is no hidden cost and no surprise. My role: choose predictability over automation.", vi: "Mã nguồn nằm trong repository GitHub riêng tư, chạy trên Cloudflare Pages, còn dữ liệu được phục vụ riêng nên cập nhật không cần deploy lại. Ban đầu tôi có lịch tự động trên Mac và đồng bộ mỗi khi mở app; sau đó tôi bỏ hết và giữ một nút bấm có trần số lượt mỗi ngày, để không có chi phí ẩn và không bất ngờ. Vai trò của tôi: chọn sự dự đoán được thay vì sự tự động." }
      ],
      impact: { en: "", vi: "" },
      impactPoints: [
        { b: { en: "One place to look", vi: "Một nơi để xem" }, en: "I no longer switch between apps or keep manual notes; progress by month, quarter and year is visible at a glance.", vi: "tôi không còn phải chuyển qua lại giữa các app hay tự ghi chép; tiến bộ theo tháng, quý, năm hiện ra ngay." },
        { b: { en: "Better training decisions", vi: "Quyết định tập luyện tốt hơn" }, en: "Load, intensity mix, sleep and recovery sit side by side, and a long-run jump check warns me before I add too much distance.", vi: "tải tập, phân bố cường độ, giấc ngủ và hồi phục nằm cạnh nhau, và phép kiểm tra bước nhảy buổi dài cảnh báo tôi trước khi tăng quãng đường quá nhiều." },
        { b: { en: "Numbers I can defend", vi: "Số liệu bảo vệ được" }, en: "Records come from raw data, and every metric states its source and how strong the evidence is, so I can explain each figure and its limits.", vi: "kỷ lục lấy từ dữ liệu thô, mỗi chỉ số nêu rõ nguồn và độ mạnh của bằng chứng, nên tôi giải thích được từng con số và giới hạn của nó." },
        { b: { en: "Content from my own runs", vi: "Nội dung từ chính các buổi chạy" }, en: "A year-in-review video or a tracklog overlay takes minutes on my phone instead of hours in an editing app.", vi: "Video tổng kết năm hay clip tracklog phủ lên video mất vài phút trên điện thoại, thay vì hàng giờ trong app dựng phim." },
        { b: { en: "Low upkeep", vi: "Ít tốn công duy trì" }, en: "Data updates with one tap after a run, there is no schedule to babysit, and the daily cap keeps running costs at zero.", vi: "dữ liệu cập nhật bằng một chạm sau khi chạy, không có lịch nào phải trông chừng, và trần lượt mỗi ngày giữ chi phí vận hành bằng không." }
      ],
      learned: {
        en: "I'm proudest that I shipped a real, daily-used product without writing the code myself, by being precise about what it should do and why. The biggest lesson: when you work with AI, domain judgment is the scarce part. Choosing which metrics matter, and insisting that a personal record be measured honestly, mattered more than any line of code. A second lesson came late: a dashboard that admits how little is known is more useful than one that looks precise, so I deleted scores I could not defend and added the evidence level instead.",
        vi: "Tôi tự hào nhất vì đã đưa ra một sản phẩm thật, dùng hằng ngày, mà không tự viết code, nhờ nói rõ sản phẩm làm gì và vì sao. Bài học lớn nhất: khi làm việc với AI, thứ khan hiếm là phán đoán chuyên môn. Chọn chỉ số nào đáng theo dõi, và khăng khăng đo kỷ lục một cách trung thực, quan trọng hơn bất kỳ dòng code nào. Bài học thứ hai đến muộn hơn: một dashboard thừa nhận mình biết ít thì hữu ích hơn một dashboard trông chính xác, nên tôi xóa những điểm số mình không bảo vệ được và thêm mức bằng chứng vào."
      }
    }
  ],

  /* ---------- 4. DẢI THƯƠNG HIỆU ---------- */
  brandsLabel: { en: "Brands I've worked with", vi: "Các thương hiệu tôi đã đồng hành" },
  // logo: đường dẫn ảnh logo (nền trong suốt). Để trống "" thì hiện tên bằng chữ.
  /* ---------- Cấu trúc mục Work (gom theo công ty) ---------- */
  workGroups: {
    featured: [
      { company: "PNJ", logo: "assets/logos/pnj.png", logoH: 46, lead: true,
        role: { en: "Brand Marketing Specialist", vi: "Brand Marketing Specialist" }, date: { en: "03/2026 – Present", vi: "03/2026 – Hiện tại" },
        intro: { en: "Integrated ATL/BTL communication and retail marketing for 100+ stores in HCMC.", vi: "Truyền thông tích hợp ATL/BTL và retail marketing cho hơn 100 cửa hàng tại TP.HCM." },
        groups: [
          { label: { en: "Internal digital tools", vi: "Công cụ số nội bộ" }, items: ["promotion-handbook", "transfer-tracker", "ticket-transfer", "task-manager"] },
          { label: { en: "Trade & Activation", vi: "Trade & Activation" }, items: ["pnj-mall", "pnj-unitour", "pnj-hawee", "wedding-expo"] }
        ] },
      { company: "W Business Center & NAI Vietnam", logos: [{ src: "assets/logos/wbc.png", h: 40 }, { src: "assets/logos/nai.png", h: 28 }],
        role: { en: "Marketing Executive", vi: "Marketing Executive" }, date: { en: "05/2023 – 02/2025", vi: "05/2023 – 02/2025" },
        intro: { en: "B2B content, LinkedIn, sales materials, market research and events.", vi: "Nội dung B2B, LinkedIn, tài liệu bán hàng, nghiên cứu thị trường và sự kiện." },
        groups: [
          { label: { en: "Social & Content", vi: "Social & Content" }, items: ["nai-linkedin"] },
          { label: { en: "Events", vi: "Sự kiện" }, items: ["wbc-events"] }
        ] },
      { company: "Personal projects", mark: "✦",
        role: { en: "Side projects", vi: "Dự án cá nhân" }, date: { en: "2026", vi: "2026" },
        intro: { en: "Products I define and build for myself, using AI as a coding partner.", vi: "Sản phẩm tôi tự xác định và xây dựng cho bản thân, với AI là đối tác lập trình." },
        groups: [
          { label: { en: "Data & product", vi: "Dữ liệu & sản phẩm" }, items: ["running-dashboard"] }
        ] }
    ],
    pastTitle: { en: "Previous experience", vi: "Kinh nghiệm trước đây" },
    past: [
      { id: "circle-k", role: { en: "Display & Promotion Specialist", vi: "Display & Promotion Specialist" }, date: { en: "06/2025 – 12/2025", vi: "06/2025 – 12/2025" } },
      { id: "getfit", role: { en: "Marketing Specialist", vi: "Marketing Specialist" }, date: { en: "02/2025 – 06/2025", vi: "02/2025 – 06/2025" } },
      { id: "refico", role: { en: "Marketing Executive", vi: "Marketing Executive" }, date: { en: "08/2022 – 05/2023", vi: "08/2022 – 05/2023" } },
      { id: "dominos", role: { en: "Marketing Intern", vi: "Marketing Intern" }, date: { en: "12/2021 – 04/2022", vi: "12/2021 – 04/2022" } }
    ]
  },

  brands: [
    // h = chiều cao logo (px) để các logo cân nhau; logo trống thì hiện tên dạng chữ
    { name: "PNJ", logo: "assets/logos/pnj.png", h: 46 },
    { name: "Circle K Vietnam", logo: "assets/logos/circlek.png", h: 40 },
    { name: "GetFit Gym & Yoga", logo: "assets/logos/getfit.png", h: 56 },
    { name: "W Business Center", logo: "assets/logos/wbc.png", h: 46 },
    { name: "NAI Vietnam", logo: "assets/logos/nai.png", h: 32 },
    { name: "Refico Group", logo: "assets/logos/refico.png", h: 34 },
    { name: "Domino's Pizza", logo: "assets/logos/dominos.png", h: 40 },
    { name: "Comma Coffee", logo: "" }
  ],

  /* ---------- 5. WHAT I DO ---------- */
  servicesTitle: { en: "What I do", vi: "Tôi làm gì" },
  services: [
    { title: { en: "Campaigns & Activation", vi: "Campaign & Activation" },
      text: { en: "Plan and run key brand and commercial campaigns, events and on-ground activations, from brief to post-event measurement.", vi: "Lên kế hoạch và triển khai chương trình thương hiệu, thương mại trọng điểm, sự kiện và activation, từ brief đến đo lường sau sự kiện." } },
    { title: { en: "Retail & Trade Marketing", vi: "Retail & Trade Marketing" },
      text: { en: "Bring campaigns into stores: promotions, POSM, displays and consistent messaging from ATL media to in-store touchpoints.", vi: "Đưa campaign vào cửa hàng: khuyến mãi, POSM, trưng bày và thông điệp nhất quán từ truyền thông ATL đến điểm chạm tại cửa hàng." } },
    { title: { en: "Planning & Budgeting", vi: "Kế hoạch & Ngân sách" },
      text: { en: "Build annual brand masterplans and allocate budgets by quarter, based on real sales and customer data.", vi: "Xây dựng masterplan thương hiệu theo năm và phân bổ ngân sách theo quý, dựa trên dữ liệu bán hàng và khách hàng thực tế." } },
    { title: { en: "Research & Insight", vi: "Nghiên cứu & Insight" },
      text: { en: "Read market, competitor and performance data, then turn it into clear recommendations for management.", vi: "Đọc dữ liệu thị trường, đối thủ và hiệu quả chương trình, rồi chuyển thành đề xuất rõ ràng cho cấp quản lý." } }
  ],

  /* ---------- 6. ABOUT ---------- */
  aboutTitle: { en: "About me", vi: "Về tôi" },
  aboutPhotos: [],
  runTitle: { en: "Outside work, I run.", vi: "Ngoài giờ làm, tôi chạy bộ." },
  runPhotos: [
    { src: "assets/about/vest.jpg", cap: { en: "Work mode", vi: "Giờ làm việc" } },
    { src: "assets/about/me.jpg", cap: { en: "Hiếu (Tobe)", vi: "Hiếu (Tobe)" } },
    { src: "assets/about/run4.jpg", cap: { en: "VPBank Đất Sen Hồng Music Marathon", vi: "VPBank Đất Sen Hồng Music Marathon" } },
    { src: "assets/about/run3.jpg", cap: { en: "UpRace Day, night run", vi: "UpRace Day, chạy đêm" } },
    { src: "assets/about/gem.jpg", cap: { en: "Gemadept Run", vi: "Gemadept Run" } },
    { src: "assets/about/tc.jpg", cap: { en: "Techcombank HCMC Marathon 2026", vi: "Techcombank HCMC Marathon 2026" } },
    { src: "assets/about/gar.jpg", cap: { en: "Garmin Run", vi: "Garmin Run" } },
    { src: "assets/about/run1.jpg", cap: { en: "Daily Run", vi: "Daily Run" } },
    { src: "assets/about/run2.jpg", cap: { en: "Weekly Run", vi: "Weekly Run" } }
  ],

  runCredit: { en: "Some photos: Phan Đại", vi: "Một số ảnh: Phan Đại" },   // tối đa 3 ảnh đời thường, ví dụ ["assets/about/1.jpg"]
  about: [
    { en: "My marketing story began in a small coffee shop. In 2020 I took a part-time role running the fanpage and paid ads for Comma Coffee, in a neighborhood full of students, where every post and every ad had to earn its place. The habit of asking \"did this actually work?\" started there and has never left me.",
      vi: "Câu chuyện marketing của tôi bắt đầu từ một quán cà phê nhỏ. Năm 2020, tôi nhận vị trí bán thời gian quản lý fanpage và chạy quảng cáo cho Comma Coffee, ở một khu vực đông sinh viên, nơi mỗi bài đăng và mỗi mẫu quảng cáo đều phải tự chứng minh giá trị. Thói quen tự hỏi \"việc này có thực sự hiệu quả không?\" bắt đầu từ đó và theo tôi đến bây giờ." },
    { en: "From there, each brand taught me something different. At Domino's I learned how creative briefs and a steady promotion calendar keep a busy brand moving. At Refico Group, a real estate company, I managed the website and fanpage and led a rebrand together with outside agencies. At W Business Center and NAI Vietnam I wrote for B2B decision makers in English and Vietnamese, and planned LinkedIn content, sales materials and events. At GetFit I owned integrated campaigns online and offline, including media planning and agency management. At Circle K I coordinated monthly promotions and POSM nationwide, including promotions on the CK Club app and CK Go.",
      vi: "Từ đó, mỗi thương hiệu dạy tôi một điều khác nhau. Ở Domino's, tôi học cách creative brief và lịch khuyến mãi đều đặn giữ cho một thương hiệu bận rộn luôn chuyển động. Ở Refico Group, một công ty bất động sản, tôi quản lý website, fanpage và cùng các agency bên ngoài thực hiện tái định vị thương hiệu. Ở W Business Center và NAI Vietnam, tôi viết nội dung cho nhóm khách hàng B2B bằng cả tiếng Anh lẫn tiếng Việt, đồng thời lên kế hoạch nội dung LinkedIn, tài liệu bán hàng và sự kiện. Ở GetFit, tôi phụ trách các chiến dịch tích hợp trực tuyến và trực tiếp, gồm lập kế hoạch media và quản lý agency. Ở Circle K, tôi điều phối khuyến mãi và POSM hằng tháng trên toàn quốc, trong đó có các chương trình trên app CK Club và CK Go." },
    { en: "Since March 2026 I have been a Brand Marketing Specialist at PNJ, where brand and retail meet every day. I plan integrated ATL/BTL communication and in-store activations for the Ho Chi Minh City store network, from mall LCD screens to campus tours and event booths. When a repetitive problem keeps costing the team time, I like to build a small tool for it. A promotion handbook for sales consultants and an order transfer tracker are two examples, both built with an AI coding assistant, with clear approval steps and only sample data in public.",
      vi: "Từ tháng 3/2026, tôi là Brand Marketing Specialist tại PNJ, nơi thương hiệu và bán lẻ gặp nhau mỗi ngày. Tôi lên kế hoạch truyền thông tích hợp ATL/BTL và các hoạt động activation tại điểm bán cho hệ thống cửa hàng khu vực TP.HCM, từ màn hình LCD trong TTTM, UNI Tour tại các trường đến gian hàng tại sự kiện. Khi một vấn đề lặp đi lặp lại làm đội nhóm tốn thời gian, tôi thích xây một công cụ nhỏ để giải quyết. Sổ tay khuyến mãi cho tư vấn viên và công cụ theo dõi đơn chuyển là hai ví dụ, cả hai đều được xây cùng trợ lý lập trình AI, có quy trình duyệt rõ ràng và chỉ dùng dữ liệu mẫu khi công khai." },
    { en: "What ties these years together is one question: does this activity actually move the business? I try to answer it by staying close to stores and sales teams, aligning partners and agencies, and keeping every campaign consistent from key visual to counter. People who have worked with me describe me as eager to learn, adaptable and open-minded, and I take that as the best brief for what comes next. Outside work, I run: daily runs, weekly runs and the occasional race day teach me what marketing does, that consistency beats intensity.",
      vi: "Điều xuyên suốt những năm qua là một câu hỏi: hoạt động này có thực sự giúp kinh doanh tốt hơn không? Tôi tìm câu trả lời bằng cách bám sát cửa hàng và đội bán hàng, kết nối đối tác và agency, giữ cho mỗi chiến dịch nhất quán từ key visual đến quầy bán. Những người từng làm việc cùng mô tả tôi là người ham học, thích nghi nhanh và cởi mở, và tôi xem đó là bản brief tốt nhất cho chặng tiếp theo. Ngoài giờ làm, tôi chạy bộ: những buổi chạy hằng ngày, hằng tuần và thỉnh thoảng một ngày chạy giải dạy tôi điều marketing cũng dạy, rằng sự bền bỉ quan trọng hơn cường độ." }
  ],


  /* ---------- LỜI NHẬN XÉT (trích từ đề xuất LinkedIn) ---------- */
  kindTitle: { en: "Kind words", vi: "Lời nhận xét" },
  kindNote: { en: "Excerpts from recommendations on LinkedIn.", vi: "Trích từ các lời đề xuất trên LinkedIn." },
  kind: [
    { name: "Tsvyatko Kabahchiyski", lang: "en",
      role: { en: "COO, W Business Center", vi: "COO, W Business Center" },
      relation: { en: "Managed Hiếu directly · Feb 2025", vi: "Quản lý trực tiếp · 02/2025" },
      quote: {
        en: "He consistently demonstrated strong communication skills in both English and Vietnamese, excellent problem-solving abilities, and a keen sense of creativity. His dedication to customer service, proactive mindset, and ability to bring ideas to life made a significant impact on our team.",
        vi: "Hiếu luôn thể hiện khả năng giao tiếp tốt cả tiếng Anh lẫn tiếng Việt, giải quyết vấn đề xuất sắc và óc sáng tạo nhạy bén. Sự tận tâm với khách hàng, tư duy chủ động và khả năng biến ý tưởng thành hiện thực của Hiếu đã tạo ảnh hưởng đáng kể cho đội ngũ của chúng tôi."
      } },
    { name: "Ngoc M. Le", lang: "en",
      role: { en: "Director, Head of Strategy & Marketing, Real Estate", vi: "Director, Head of Strategy & Marketing, Bất động sản" },
      relation: { en: "Managed Hiếu directly · Jan 2025", vi: "Quản lý trực tiếp · 01/2025" },
      quote: {
        en: "Hieu impressed me with his ability to manage app and CRM development, oversee social media channels, and consistently come up with creative, impactful campaign ideas. What truly stands out about Hieu is his dedication to learning and teamwork.",
        vi: "Hiếu gây ấn tượng với tôi ở khả năng quản lý việc phát triển ứng dụng và CRM, phụ trách các kênh mạng xã hội, và liên tục đưa ra những ý tưởng chiến dịch sáng tạo, hiệu quả. Điều thực sự nổi bật ở Hiếu là tinh thần ham học hỏi và làm việc nhóm."
      } },
    { name: "Chau Nguyen", lang: "vi",
      role: { en: "Mentor, UAN Mentorship Season 5 · 15+ years in Account/Sales/BD", vi: "Mentor, UAN Mentorship mùa 5 · 15+ năm Account/Sales/BD" },
      relation: { en: "Mentor · Mar 2025", vi: "Mentor · 03/2025" },
      quote: {
        en: "To describe Hieu, I have three words: eager to learn, adaptable and open-minded. Hieu's effort shows clearly in action and in progress at work. When you need a companion who dares to think and dares to act, Hieu is a bright face.",
        vi: "Để nhắc về Hiếu thì mình có 03 từ sau: học hỏi, linh hoạt và cầu thị. Sự nỗ lực của Hiếu thể hiện một cách rõ ràng bằng hành động và tiến bộ trong công việc. Khi bạn cần một người đồng hành dám nghĩ, dám làm thì Hiếu là một gương mặt sáng."
      } },
    { name: "Huyen (Eden) Tran", lang: "en",
      role: { en: "Senior Leasing Consultant", vi: "Senior Leasing Consultant" },
      relation: { en: "Worked with Hiếu on a different team · Jan 2025", vi: "Đồng nghiệp khác nhóm · 01/2025" },
      quote: {
        en: "…a collaborative and supportive team player, making him an asset to any group. I highly recommend him to any team seeking a talented marketing professional with a passion for visual storytelling.",
        vi: "…một đồng đội biết hợp tác và luôn hỗ trợ mọi người, là tài sản quý của bất kỳ tập thể nào. Tôi đánh giá cao và giới thiệu Hiếu cho bất kỳ đội ngũ nào đang tìm một người làm marketing tài năng, đam mê kể chuyện bằng hình ảnh."
      } }
  ],

  /* ---------- 7. KINH NGHIỆM ---------- */
  experienceTitle: { en: "Experience", vi: "Kinh nghiệm" },
  experience: [
    { company: "PNJ (Phu Nhuan Jewelry)", role: "Brand Marketing Specialist", date: { en: "03/2026 – Present", vi: "03/2026 – Hiện tại" },
      text: { en: "Integrated ATL/BTL communication and retail marketing for 100+ stores in HCMC.", vi: "Truyền thông tích hợp ATL/BTL và retail marketing cho hơn 100 cửa hàng tại TP.HCM." } },
    { company: "Circle K Vietnam", role: "Display & Promotion Specialist", date: { en: "06/2025 – 12/2025", vi: "06/2025 – 12/2025" },
      text: { en: "Nationwide in-store promotions, POSM and CK Club promotion schemes.", vi: "Khuyến mãi tại điểm bán, POSM và cơ chế khuyến mãi CK Club trên toàn quốc." } },
    { company: "GetFit Gym & Yoga", role: "Marketing Specialist", date: { en: "02/2025 – 06/2025", vi: "02/2025 – 06/2025" },
      text: { en: "End-to-end integrated campaigns, media budgets and agency management.", vi: "Chiến dịch tích hợp end-to-end, ngân sách media và quản lý agency." } },
    { company: "W Business Center & NAI Vietnam", role: "Marketing Executive", date: { en: "05/2023 – 02/2025", vi: "05/2023 – 02/2025" },
      text: { en: "B2B content, LinkedIn, sales materials, market research and events.", vi: "Nội dung B2B, LinkedIn, tài liệu bán hàng, nghiên cứu thị trường và sự kiện." } },
    { company: "Refico Group", role: "Marketing Executive", date: { en: "08/2022 – 05/2023", vi: "08/2022 – 05/2023" },
      text: { en: "Website, fanpage, rebranding, on-ground events and property multimedia.", vi: "Website, fanpage, tái định vị thương hiệu, sự kiện và nội dung đa phương tiện." } },
    { company: "VFBS – Domino's Pizza", role: "Marketing Intern", date: { en: "12/2021 – 04/2022", vi: "12/2021 – 04/2022" },
      text: { en: "Creative briefs, social content and campaign performance tracking.", vi: "Creative brief, nội dung mạng xã hội và theo dõi hiệu quả chiến dịch." } },
    { company: "Comma Coffee", role: "Marketing Executive (part-time)", date: { en: "05/2020 – 02/2021", vi: "05/2020 – 02/2021" },
      text: { en: "Fanpage and paid social ads with ROAS around 3.0 to 4.0.", vi: "Quản lý fanpage và quảng cáo trả phí với ROAS khoảng 3.0 đến 4.0." } }
  ],
  education: [
    { label: { en: "Education", vi: "Học vấn" }, title: { en: "Bachelor of Business Administration, Marketing", vi: "Cử nhân Quản trị Kinh doanh, chuyên ngành Marketing" }, text: { en: "Ton Duc Thang University", vi: "Đại học Tôn Đức Thắng" } },
    { label: { en: "Certification", vi: "Chứng chỉ" }, title: { en: "SMEI Certified Professional Marketer (SCPM™)", vi: "SMEI Certified Professional Marketer (SCPM™)" }, text: { en: "Sales & Marketing Executives International", vi: "Sales & Marketing Executives International" } },
    { label: { en: "Tools", vi: "Công cụ" }, title: { en: "Illustrator · Photoshop · Canva", vi: "Illustrator · Photoshop · Canva" }, text: { en: "Microsoft Office (Excel, Word, PowerPoint)", vi: "Microsoft Office (Excel, Word, PowerPoint)" } },
    { label: { en: "Languages", vi: "Ngoại ngữ" }, title: { en: "English: Advanced (IELTS 6.0)", vi: "Tiếng Anh: Nâng cao (IELTS 6.0)" }, text: { en: "French: Basic", vi: "Tiếng Pháp: Cơ bản" } }
  ],

  /* ---------- 8. LIÊN HỆ ---------- */
  contact: {
    eyebrow: { en: "Open to new opportunities", vi: "Sẵn sàng cho cơ hội mới" },
    title: { en: "Let's build something *worth remembering.*", vi: "Cùng tạo nên điều *đáng nhớ.*" }
  }
};
