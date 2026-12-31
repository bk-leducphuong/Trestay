# Kế hoạch viết lại báo cáo Trestay theo hướng thiết kế hệ thống lấy nghiệp vụ làm trung tâm

**Ngày lập:** 27/12/2026  
**Phiên bản tham chiếu:** Trestay-report-vi(4).pdf (bản sau P4, 119 trang).  
**Tài liệu tham khảo về cách trình bày:** báo cáo Collab-Board (101 trang).  
**Định hướng:** Version B – Domain-centric System Design.  
**Tài liệu này là kế hoạch thực hiện, chưa phải báo cáo mới.**

> Hãy kể câu chuyện về cách một nền tảng đặt phòng khách sạn được thiết kế và vận hành. Người đọc cần trước hết hiểu hệ thống làm được gì, các bên tham gia phối hợp ra sao, dữ liệu đi đâu và vì sao phải chọn cách thiết kế đó. Sau đó mới đi sâu vào những bài toán khó, cách giải quyết và bằng chứng kiểm chứng.

---

## 1. Bối cảnh và quyết định biên tập

### 1.1. Vấn đề của phiên bản hiện tại

Bản P4 có chiều sâu ở các vấn đề quan trọng: số lượng phòng theo ngày, cập nhật có điều kiện trong SQL, ranh giới giao dịch, hoàn tiền khi chưa xác định kết quả từ nhà cung cấp, chi trả theo phân bổ và sổ cái, kiểm chứng đồng thời, kiểm thử tải và khả năng phục hồi. Đây là tài sản kỹ thuật cần giữ, không phải nội dung cần loại bỏ.

Tuy nhiên, mạch đọc thường đặt rủi ro, điều kiện kỹ thuật và bằng chứng trước bức tranh vận hành tổng thể. Hội đồng không chuyên sâu Backend hoặc Software Engineering phải hiểu đồng thời nhiều khái niệm như idempotency, webhook, lease, outbox, reconciliation, ledger và các chỉ số tải. Điều đó làm báo cáo khó tiếp cận hơn mức cần thiết.

Đối chiếu trực tiếp cấu trúc hai PDF:

| Phần | Trestay P4 | Collab-Board | Nhận xét |
|---|---:|---:|---|
| Phần mở đầu | 15 | 10 | Trestay có nhiều trang danh mục hơn. Cần tuân thủ mẫu trường. |
| Chương 1 | 4 | 4 | Giữ ngắn gọn. |
| Chương 2 | 19 | 20 | Hai báo cáo đều dành nhiều nội dung cho phân tích yêu cầu. |
| Chương 3 | 8 | 7 | Collab-Board giới thiệu nền tảng, công nghệ và phương án lựa chọn; Trestay nhấn mạnh nguyên lý đảm bảo dữ liệu. |
| Chương 4 | 32 | 39 | Collab-Board dành nhiều diện tích cho thiết kế chi tiết, xây dựng và minh họa chức năng. |
| Chương 5 | 21 | 15 | Trestay khai thác sâu kiểm chứng, tải và phục hồi; Collab-Board cũng có đóng góp kỹ thuật, gồm WebSocket, Soft Locking và chat. |
| Chương 6 | 5 | 3 | Kết luận và hướng phát triển. |
| Tài liệu tham khảo | 3 | 2 | Giữ nguồn thực sự được sử dụng. |
| Phụ lục | 12 | 1 | Collab-Board chỉ có trang tiêu đề phụ lục. |
| **Tổng số trang** | **119** | **101** | **Nội dung sáu chương: 89 và 88 trang.** |

Chú thích thống kê: đối chiếu ranh giới chương theo nội dung trang PDF (Chương 1–6 của Collab-Board là PDF 11–98, 88 trang; Trestay là PDF 16–104, 89 trang). Tài liệu tham khảo Collab-Board thực tế bắt đầu ở PDF 99, khác điểm đến bookmark; thống kê theo nội dung trang. Không coi chênh lệch một trang là vấn đề. Số trang không phải tiêu chí chất lượng độc lập.

### 1.2. Điều nên học từ Collab-Board

- Đi từ vấn đề người dùng gặp phải đến lựa chọn thiết kế.
- Mở đầu từng phần bằng bối cảnh cụ thể dễ hình dung.
- Trình bày kiến trúc, thiết kế dữ liệu, giao diện và chức năng như một câu chuyện phát triển sản phẩm liền mạch.
- Trong phần đóng góp, dẫn dắt theo trật tự: bài toán → giải pháp → minh họa → kết quả.
- Giữ sơ đồ, mã giả và ảnh giao diện phục vụ giải thích; không biến tài liệu thành danh sách cấu hình hoặc kết quả chạy lệnh.

### 1.3. Điều không học theo

- Không tăng tỷ trọng mô tả React, Vue, Node.js, Express, Socket.IO, Nuxt, Redis, Kubernetes hoặc các framework khác chỉ vì báo cáo tham chiếu có mục giới thiệu công nghệ.
- Không viết các phần kiểu giáo trình “X là gì, hoạt động bên trong như thế nào” nếu kiến thức đó không giúp giải thích lựa chọn thiết kế Trestay.
- Không sao chép câu chữ, hình, mô hình dữ liệu, số liệu hay nội dung riêng của Collab-Board.
- Không hạ chiều sâu đóng góp kỹ thuật xuống mức mô tả chức năng CRUD. Không bỏ bằng chứng bất lợi để báo cáo ngắn hơn hoặc đẹp hơn.
- Không coi Collab-Board là quy định chính thức của trường hay bằng chứng cho chất lượng hệ thống Trestay.

### 1.4. Hai phiên bản độc lập

| Version A – System Reliability & Evaluation | Version B – Domain-centric System Design |
|---|---|
| Bản P4 làm mốc đối chiếu, giữ nguyên. | Xây dựng bản mới có trục kể chuyện nghiệp vụ và thiết kế. |
| Đặt trọng tâm vào tính đúng đắn, lỗi, đồng thời và phép đo. | Đặt trọng tâm vào vòng đời đặt phòng, dữ liệu, tương tác các bên; cơ chế bảo đảm xuất hiện đúng chỗ. |
| Thích hợp cho người đọc chuyên sâu kỹ thuật. | Hướng tới hội đồng kỹ thuật có thể không chuyên phần mềm. |

Không sửa hoặc ghi đè Version A để làm thử Version B. Không quay lại kế hoạch P0–P5 cũ một cách máy móc. Dùng mã các giai đoạn B0–B7 trong kế hoạch này để không nhầm với nhãn P2/P7 của hồ sơ kiểm thử tải hoặc P4 của kế hoạch biên tập cũ.

---

## 2. Mục tiêu và tiêu chí thiết kế tài liệu

### 2.1. Câu chuyện chính

Giảng viên cần có thể giải thích lại sáu điều sau sau khi đọc báo cáo:

1. Trestay là nền tảng gì, phục vụ khách, cơ sở lưu trú và quản trị nền tảng như thế nào?
2. Khách tìm được khách sạn và phòng phù hợp với kỳ lưu trú như thế nào?
3. Hệ thống tổ chức giữ phòng, tạo đơn đặt phòng, thanh toán và quản lý lượt lưu trú như thế nào?
4. Khi hủy hoặc cần hoàn tiền, hệ thống xác định quyền lợi và xử lý tiền ra sao?
5. Chủ cơ sở nhận chi trả từ những đơn đặt phòng nào, nền tảng quản lý nghĩa vụ tài chính như thế nào?
6. Giải pháp đã được xây dựng, triển khai và kiểm thử đến đâu; điều gì chưa được chứng minh?

### 2.2. Trục nghiệp vụ xuyên suốt

```mermaid
flowchart TD
    A[Khách tìm kiếm và chọn phòng] --> B[Kiểm tra khả dụng và báo giá]
    B --> C[Giữ phòng có thời hạn]
    C --> D[Xác nhận và tạo đơn đặt phòng]
    D --> E{Phương thức thanh toán}
    E -->|Trả trước| F[Ghi nhận kết quả thanh toán]
    E -->|Trả tại cơ sở| G[Theo dõi điều kiện thanh toán theo chính sách]
    F --> H[Quản lý đơn và lượt lưu trú]
    G --> H
    H --> I[Hoàn tất và xác định điều kiện chi trả]
    H --> J[Hủy theo điều khoản áp dụng]
    J --> K[Hoàn tiền nếu phát sinh nghĩa vụ]
    I --> L[Phân bổ, đối soát và chi trả chủ cơ sở]
```

Đây là sơ đồ khái niệm, không phải đặc tả chuyển trạng thái chính xác của code. Kiểm tra đủ các điều kiện, nhánh hết hạn, xác nhận thanh toán, hủy, no-show và điều kiện chi trả trước khi đưa vào báo cáo. Không ngụ ý mọi đơn phải đi qua các nhánh giống nhau. Các phần tìm kiếm, quản lý phòng, xác thực, thông báo, hội thoại, khuyến mại và quản trị nền tảng hỗ trợ trục chính theo phạm vi thực tế.

### 2.3. Ba tầng đọc

| Tầng | Người đọc cần hiểu | Định dạng ưu tiên |
|---|---|---|
| 1 – Hiểu sản phẩm | Ai dùng? Làm việc gì? Giá trị gì? | Sơ đồ tổng quan, ví dụ, ảnh giao diện có chú thích. |
| 2 – Hiểu cách thiết kế | Dữ liệu nào, thành phần nào, trình tự nào, vì sao chọn giải pháp? | ERD rút gọn, sơ đồ trình tự, hoạt động, bảng quy tắc. |
| 3 – Kiểm chứng kỹ thuật | Điều kiện chính xác, truy vết, nhánh lỗi, bằng chứng, giới hạn. | Đoạn giải thích kỹ thuật cần thiết ở nội dung chính; phần còn lại ở phụ lục. |

Mỗi mục chính phải có kết luận đủ rõ cho tầng 1–2 trước khi chuyển sang tầng 3. Phụ lục không được trở thành nơi duy nhất chứa bằng chứng và giới hạn cần thiết để hiểu một kết luận trong phần chính.

### 2.4. Quy tắc về công nghệ

Mỗi công nghệ chỉ được giới thiệu khi trả lời tối thiểu ba câu hỏi:

- Nhu cầu nào của Trestay khiến công nghệ này hữu ích?
- Nó đảm nhận vai trò gì, được đặt ở thành phần nào và tương tác với thành phần nào?
- Vì sao lựa chọn phù hợp trong phạm vi đồ án; có đánh đổi nào thực sự quan trọng?

Ví dụ: không dành một mục dài giải thích event loop của Node.js. Nêu Express cung cấp API; tiến trình nền xử lý nghĩa vụ hoàn tiền và các tác vụ ngoài luồng yêu cầu; Redis/BullMQ hỗ trợ điều phối tác vụ. Trình bày ranh giới giao dịch và điểm lưu nghĩa vụ bền vững khi giải thích nghiệp vụ tài chính, không coi Redis hoặc hàng đợi là bảo đảm tuyệt đối không mất tác vụ.

---

## 3. Đề cương mục tiêu (dùng làm cấu trúc Version B)

Giữ tên sáu chương tương thích mẫu đồ án hiện tại; điều chỉnh tiểu mục nếu mẫu trường yêu cầu. Ở mỗi chương cần xác định “câu hỏi chủ đạo” để không viết trùng giữa yêu cầu, thiết kế, giải pháp và kiểm thử.

### Nội dung mở đầu

- Bìa và nhiệm vụ đồ án theo mẫu được xác nhận.
- Tóm tắt tiếng Việt; Abstract tiếng Anh tương ứng.
- Mục lục, danh mục hình/bảng và thuật ngữ thực sự cần thiết.

Tóm tắt gồm 4 đoạn ngắn: bối cảnh và nhu cầu → sản phẩm/phạm vi → thiết kế và đóng góp → kết quả kiểm chứng và giới hạn chính. Viết lại sau khi nội dung hoàn tất. Không mở đầu bằng danh sách công nghệ; không liệt kê hết cơ chế lỗi hoặc mọi số liệu. Email minh họa P4 vẫn là blocker trước khi nộp, không tự điền.

### Chương 1. Giới thiệu đề tài

**Câu hỏi:** Vì sao cần một nền tảng OTA như Trestay và đồ án xây dựng những gì?

| Mục | Nội dung cần viết | Đầu ra |
|---|---|---|
| 1.1 Đặt vấn đề | Vai trò kết nối khách và cơ sở, nhu cầu quản lý thông tin, số lượng phòng, giao dịch và theo dõi lưu trú; bối cảnh thực tế trước thuật ngữ kỹ thuật. | 1–2 tình huống dẫn dắt ngắn. |
| 1.2 Mục tiêu và phạm vi | Ba nhóm người dùng, phạm vi nền tảng, ba ứng dụng và backend; phân biệt chức năng đã triển khai và phạm vi đã đánh giá. | Bảng phạm vi/tác nhân hoặc sơ đồ đơn giản. |
| 1.3 Định hướng giải pháp | Thiết kế theo miền, dữ liệu giao dịch, xử lý nghiệp vụ nền, tích hợp dịch vụ ngoài, quy trình triển khai. | Một đoạn giải thích lý do, không kê khai stack. |
| 1.4 Đóng góp và mục tiêu đánh giá | Ba đóng góp chính về quản lý phòng, thanh toán–hoàn tiền, quản lý tài chính; tìm kiếm là ứng viên nếu có bằng chứng độc lập; mục tiêu kiểm chứng gồm chức năng và hiệu năng. | 3–4 mục tiêu quan sát được; giữ RQ1–RQ3 hoặc ánh xạ nếu đổi nhãn. |
| 1.5 Bố cục | Một câu cho chức năng của mỗi chương. | Lời dẫn tự nhiên. |

**Việc cần làm:** thu gọn 1.1.2 P4 (rủi ro) thành động lực của giải pháp; đưa chi tiết của từng trường hợp bất thường sang Chương 5. Không trình bày hệ thống chỉ như một nghiên cứu về lỗi phân tán. Không đổi thành tuyên bố năng lực thương mại.

### Chương 2. Khảo sát và phân tích yêu cầu

**Câu hỏi:** Ai tham gia, vận hành theo quy trình nào và Trestay phải đáp ứng điều gì?

| Mục | Nội dung | Minh họa |
|---|---|---|
| 2.1 Khảo sát mô hình OTA | Vai trò trung gian, mối quan hệ khách–cơ sở–nền tảng và các quy tắc đặt phòng; khảo sát sản phẩm liên quan theo tiêu chí chức năng có nguồn. | Sơ đồ các bên; bảng đối chiếu phạm vi, không so sánh chất lượng thương mại. |
| 2.2 Tác nhân và tổng quan chức năng | Nhóm chức năng khách, quản trị cơ sở và quản trị nền tảng; quyền hạn và trách nhiệm. | Use case tổng quát và phân rã vừa đủ đọc. |
| 2.3 Vòng đời nghiệp vụ | Tìm kiếm → giữ → đặt → thanh toán/lưu trú → hủy/hoàn tiền hoặc chi trả; phân biệt dòng thông tin, trạng thái và dòng tiền. | Sơ đồ nghiệp vụ chính; sơ đồ hủy hoặc chi trả nếu cần. |
| 2.4 Đặc tả chức năng | UC-01–UC-06 P4 hoặc ánh xạ tương đương: mục đích, tác nhân, tiền điều kiện, luồng chính, ngoại lệ nghiệp vụ chính, hậu điều kiện. | Bảng UC chọn lọc, có mã liên kết FR. |
| 2.5 Yêu cầu phi chức năng | Tính đúng đắn số lượng phòng, bảo mật, phục hồi giao dịch, hiệu năng, vận hành; nêu yêu cầu/tiêu chí, không giải thuật. | Bảng NFR có tiêu chí đánh giá và giới hạn. |
| 2.6 Ma trận yêu cầu | FR, UC, thiết kế tương ứng và chứng cứ kiểm thử. | Bản rút gọn trong chương; bản đầy đủ ở phụ lục. |

**Phân biệt quan trọng:** Chương 2 nói “phải làm gì”, không giải thích chi tiết SQL, webhook, worker, khóa hoặc mã lũy đẳng. Chỉ nêu ngoại lệ ở mức người dùng và quy tắc nghiệp vụ: phòng hết, giá thay đổi, hết hạn giữ, hủy không đủ điều kiện, hoàn tiền đang xử lý.

**Cách xử lý sáu sơ đồ use case P4:** ưu tiên giữ nếu cần cho đặc tả và kích thước đọc được; thử bố trí lại theo nhóm tác nhân hoặc chuyển một số phân rã ít quan trọng sang phụ lục nếu mẫu trường cho phép. Không gộp tất cả vào một hình quá nhỏ. Giữ trace UC/FR, không xóa yêu cầu chỉ để rút số trang. Đưa các chức năng bổ trợ (ảnh, đánh giá, khuyến mại, hội thoại/thông báo, phân tích) vào nhóm phù hợp thay vì một mục kỹ thuật dài cho mỗi chức năng.

### Chương 3. Nền tảng lý thuyết và công nghệ sử dụng

**Câu hỏi:** Những nguyên lý và lựa chọn thiết kế nào cần hiểu trước khi đọc kiến trúc và nghiệp vụ?

| Mục | Nội dung | Giới hạn |
|---|---|---|
| 3.1 Mô hình kiến trúc phần mềm | Nguyên khối mô-đun và ranh giới miền; lý do chọn so với tách dịch vụ trong bối cảnh đồ án. | 1–2 trang; không giảng toàn bộ microservices, DDD. |
| 3.2 Quản lý số lượng phòng và giao dịch | Khả dụng theo ngày, kỳ lưu trú [nhận phòng, trả phòng), giao dịch nguyên tử, xử lý đồng thời. | Giải thích bằng ví dụ một phòng hoặc nhiều đêm; công thức chỉ khi cần. |
| 3.3 Thanh toán và xử lý bất đồng bộ | Nhà cung cấp thanh toán, sự kiện, thao tác có thể thử lại, nguyên lý lưu trạng thái và đối soát. | Không đi vào thứ tự khóa, lease, ngưỡng retry hay bảng trạng thái thật; dẫn Chương 5. |
| 3.4 Quản lý tài chính nền tảng | Nghĩa vụ với chủ cơ sở, phí nền tảng, hoàn tiền và sổ cái kép. | Ví dụ 100 USD, giải thích bằng ngôn ngữ tài chính phổ thông; bản tính chi tiết ở Chương 5. |
| 3.5 Lựa chọn công nghệ | Bảng nhóm công nghệ theo trách nhiệm: giao diện, API, dữ liệu, tác vụ nền, định danh, thanh toán, lưu trữ, triển khai/quan sát. | Khoảng 1–2 trang; chỉ nêu công nghệ cần thiết, lý do và đánh đổi. |

Không cần mục riêng giải thích từng thư viện. Ví dụ bảng: MySQL → lưu dữ liệu giao dịch và thực hiện cập nhật trong giao dịch; Redis/BullMQ → điều phối tác vụ ngoài luồng HTTP; Keycloak → định danh; Stripe/Connect → giao tiếp thanh toán/chuyển tiền; k3s/Argo CD → triển khai cấu hình mong muốn từ Git. Đối chiếu phiên bản, vai trò và mức sử dụng thực tế trong source trước khi viết; không suy ra production HA hoặc giao dịch thật.

Nêu chỉ số thông lượng, p95, tỷ lệ lỗi và lượt lặp bỏ qua ở mức định nghĩa ngắn trong mục đánh giá của Chương 4, không cần một mục giáo trình về kiểm thử tải ở đây.

### Chương 4. Phân tích thiết kế, triển khai và đánh giá hệ thống

**Câu hỏi:** Trestay được xây dựng như thế nào và người dùng thực hiện các nghiệp vụ ra sao?

Đây là **chương trọng tâm của Version B**, thay vì để Chương 5 và các bằng chứng kỹ thuật lấn át bức tranh sản phẩm.

#### 4.1 Thiết kế kiến trúc

- 4.1.1 Kiến trúc tổng thể: ba ứng dụng, backend/API, worker, cơ sở dữ liệu và dịch vụ tích hợp. Đọc Hình 4.1 từ tác nhân đến điểm lưu dữ liệu; giải thích đường nối, giao thức hoặc loại luồng, điểm gọi bên ngoài.
- 4.1.2 Kiến trúc theo miền: xác thực/quyền, danh mục khách sạn, tìm kiếm, phòng, đặt phòng, thanh toán, chi trả và chức năng hỗ trợ. Phân biệt thành phần dùng chung với miền nghiệp vụ. Dựa trên mô-đun thật, không vẽ kiến trúc lý tưởng.
- 4.1.3 Tương tác chính: chọn một luồng đặt phòng để giải thích frontend → API → mô-đun → cơ sở dữ liệu → worker/nhà cung cấp khi cần. Mô tả trách nhiệm từng thành phần, không chỉ liệt kê tên.
- Lý do chọn nguyên khối mô-đun chỉ nhắc ngắn và dẫn ngược 3.1.

#### 4.2 Thiết kế dữ liệu

- 4.2.1 Mô hình khái niệm: khách sạn, loại phòng, số lượng phòng theo ngày, giữ phòng, đơn đặt, thanh toán/hoàn, chủ cơ sở, khoản chi trả.
- 4.2.2 Nhóm dữ liệu danh mục, giá và khả dụng: quan hệ giữa các thực thể, ý nghĩa kỳ lưu trú, phòng theo ngày và dữ liệu đọc.
- 4.2.3 Nhóm dữ liệu đặt phòng và tài chính: liên hệ dữ liệu giữ–đặt–thanh toán–hoàn–chi trả và sổ cái; snapshot điều khoản; không nhầm đơn đặt với giao dịch thanh toán.
- 4.2.4 Nhóm dữ liệu hỗ trợ: định danh/quyền, đánh giá, ảnh, hội thoại/thông báo, ưu đãi theo scope thật.
- 4.2.5 Quy tắc toàn vẹn tiêu biểu: chọn vài khóa duy nhất/chỉ mục gắn yêu cầu; đưa bảng trường đầy đủ, ràng buộc nâng cao và diễn giải migration sang phụ lục.

Dùng ERD tổng quan trước, ERD theo nhóm sau. Mỗi hình trả lời một câu hỏi, không để một ERD tất cả bảng rồi yêu cầu người đọc tự hiểu. Bảng trạng thái nghiệp vụ thiết yếu được giữ cạnh luồng tương ứng; tách trạng thái kỹ thuật chi tiết ở phụ lục và Chương 5.

#### 4.3 Thiết kế và xây dựng các chức năng chính

Đặt căn cứ nghiệp vụ làm nhịp trình bày. Mỗi mục dùng khuôn ở §5.1. Ưu tiên luồng chuẩn, từ giao diện tới dữ liệu; ngoại lệ khó dẫn sang Chương 5.

| Mục đề xuất | Nội dung cụ thể | Minh họa/đầu ra |
|---|---|---|
| 4.3.1 Định danh và phân quyền | Ba nhóm người dùng, xác thực, quyền theo khách sạn/quản trị nền tảng; phân biệt xác thực và quyết định cho phép thao tác ở API. | Luồng đăng nhập/quyền; ví dụ khách sạn A không sửa dữ liệu B. |
| 4.3.2 Tìm kiếm và lựa chọn nơi lưu trú | Đầu vào điểm đến, ngày, số khách; chuẩn hóa, tập ứng viên, xác định loại phòng khả dụng toàn kỳ, giá/ưu đãi, bộ lọc, xếp hạng/phân trang đúng thứ tự thật. | Ảnh kết quả tìm kiếm có chú thích; sơ đồ luồng tìm kiếm; ví dụ A/B cho vài đêm; bảng bước xử lý. |
| 4.3.3 Quản lý số lượng phòng và đặt phòng | Cơ sở mở bán/cập nhật giá theo ngày; khách chọn phòng; kiểm tra giá và giữ tạm; tạo đơn từ bản giữ; hết hạn, hoàn tất, giải phóng; luồng người dùng nhận kết quả. | Sơ đồ lịch số lượng phòng 3 đêm; trạng thái giữ và đặt gọn; sequence luồng chuẩn; ảnh guest/admin. Dẫn 5.1 để giải thích tranh chấp. |
| 4.3.4 Thanh toán và quản lý lưu trú | Hai phương thức theo điều khoản; tạo/ghi nhận thanh toán, xác nhận theo trạng thái có thật; cơ sở quản lý nhận phòng, trả phòng, no-show; kiểm tra quyền và điều kiện. | Sơ đồ tách hai phương thức, trạng thái liên quan, ảnh trang theo dõi đơn. Không đồng nhất trả tại cơ sở với thành công Stripe. |
| 4.3.5 Hủy đặt phòng và hoàn tiền | Tra điều khoản đã lưu, báo giá hủy, xác nhận, giải phóng phòng, tạo nghĩa vụ nếu phát sinh, cập nhật tiến độ. | Ví dụ điều khoản và số tiền minh họa; sơ đồ luồng chuẩn hủy/hoàn; ảnh trạng thái. Dẫn 5.2 cho kết quả chưa xác định. |
| 4.3.6 Quản lý tài chính và chi trả chủ cơ sở | Phân biệt tiền của nền tảng, phí, số dư/nghĩa vụ cơ sở; điều kiện lập khoản chi trả, phân bổ booking, chuyển tiền và theo dõi. | Sơ đồ dòng tiền và dòng dữ liệu; ví dụ theo một đơn; ảnh màn hình payout. Dẫn 5.3 cho bảo toàn nghĩa vụ. |
| 4.3.7 Chức năng quản trị và bổ trợ | Quản lý danh mục/giá/phòng, tài khoản và quyền, giám sát nghiệp vụ/tài chính; chức năng ảnh, đánh giá, ưu đãi, hội thoại/thông báo, phân tích theo phạm vi thực tế và giá trị đối với vòng đời. | Bảng tác nhân–chức năng–giá trị/ảnh đại diện; không mô tả mọi endpoint. |

**Tìm kiếm là trọng tâm sản phẩm, không tự động là đóng góp nghiên cứu.** Trình bày đủ cơ chế ở 4.3.2. Công thức xếp hạng hiện có trong mục 4.2.9 P4 (trung bình điều chỉnh, mức phổ biến, khoảng cách...) chỉ giữ khi hiểu được minh họa và chứng minh được cách triển khai. Nếu có bằng chứng so sánh/tính mới kỹ thuật phù hợp, có thể đề xuất mục 5 bổ sung; nếu không, không tuyên bố thuật toán mới, ML cá nhân hóa, hiệu quả xếp hạng chưa đo hoặc kết quả cải thiện tốc độ chưa có phép thử.

#### 4.4 Kết quả xây dựng và giao diện

- Giới thiệu kết quả ba ứng dụng: khách; quản trị cơ sở; quản trị nền tảng. Nêu thành phần backend/worker dùng chung và phạm vi.
- Gộp ảnh giao diện vào các mục 4.3 nếu giúp đọc luồng; tại 4.4 chỉ giữ ảnh tổng quan hoặc các chức năng đại diện chưa xuất hiện. Không đưa cùng ảnh hai lần.
- Ảnh màn hình có chú thích bước nghiệp vụ, dữ liệu được xử lý và kết quả quan sát được. Che dữ liệu nhạy cảm, không dùng ảnh cũ sai chức năng.
- Các kết quả chức năng phân loại: có trong mã nguồn, có ảnh minh họa, đã kiểm thử thành công, chưa kiểm chứng đầy đủ. Ảnh minh họa không thay thế kiểm thử.

#### 4.5 Triển khai và vận hành

- Kiến trúc triển khai đã xác minh/cấu hình khai báo: ứng dụng, k3s, dữ liệu, tích hợp ngoài, GitOps; topology thực tế nếu có bằng chứng tương ứng.
- Quy trình CI/CD: kiểm tra → build image → cập nhật manifest → đồng bộ → readiness; mô tả theo sơ đồ, không diễn giải Kubernetes từ đầu.
- Nhật ký, chỉ số và công cụ quan sát: liên hệ trực tiếp tới vận hành nghiệp vụ, ví dụ theo dõi giao dịch bị treo và yêu cầu lỗi.
- Chú thích rõ đâu là cấu hình mong muốn, đâu là quan sát kiểm thử, đâu là tình trạng đã xác minh; không khẳng định HA, zero downtime hoặc SLA.
- Lệnh triển khai, bảng tên miền dài nếu không cần và chi tiết cấu hình chuyển phụ lục. Không truy cập production hoặc chạy lệnh thay đổi tài nguyên để viết lại báo cáo.

#### 4.6 Kiểm thử và đánh giá hệ thống

Nên đặt **toàn bộ kết quả hiệu năng tổng quan** tại Chương 4, bên cạnh kiểm thử chức năng và triển khai. Chương 5 dành cho bằng chứng gắn từng đóng góp. Nếu mẫu trường bắt buộc đánh giá tải trong Chương 5, giữ một tiểu mục ngắn ở Chương 5 và dẫn chiếu thay vì lặp. Phương án mặc định: chuyển 5.4 P4 sang 4.6.

- 4.6.1 Phương pháp và môi trường: mục tiêu kiểm thử đơn vị, tích hợp, nghiệp vụ và tải; phân biệt dữ liệu hiện tại, lịch sử, mô phỏng và môi trường thực.
- 4.6.2 Kết quả chức năng: bảng các ca tiêu biểu liên kết UC/FR, tình huống, mong đợi, kết quả kiểm thử quan sát được. Giữ số 1.195 ca backend đạt, 2 skipped, ba nhóm frontend 60/52/30, 92 ca tích hợp MySQL/Redis dành riêng nếu khớp nguồn hiện hành; không làm mới số liệu bằng suy đoán.
- 4.6.3 Hiệu năng: giải thích ngắn tải mục tiêu/đạt được, p95, lỗi, lượt bỏ; giữ Bảng 5.6 baseline và bảng/biểu đồ tổng hợp ba lần 30 yêu cầu đọc/giây nếu xác minh, ghi cấu hình cục bộ. Đưa bảng từng endpoint/lần thử chi tiết sang phụ lục nếu giữ được dữ kiện cần diễn giải ở chính văn.
- 4.6.4 Hạn chế và phạm vi đánh giá: tóm tắt kết quả VM và P7, cả lần không đạt, thiếu dữ liệu gốc, đánh giá ngắn, ảnh hưởng phiên bản triển khai; không biến tốc độ mục tiêu thành năng lực thực tế. Dẫn phụ lục thực nghiệm đầy đủ và Chương 6.

**Quyết định:** giảm mật độ thực nghiệm, không giảm tính trung thực. Không lấy chưa kiểm thử production hoặc quy mô lớn làm một thành tích đã đạt. Không nhập tất cả các kết quả kỹ thuật của 5.1–5.3 vào đây; chỉ liệt kê phạm vi và dẫn chiếu đúng nơi.

### Chương 5. Các giải pháp và đóng góp nổi bật

**Câu hỏi:** Những giải pháp quan trọng nào đáng trình bày sâu hơn, vì sao được lựa chọn, đã kiểm chứng điều gì?

Chọn ba trục chính theo nội dung P4. Không biến chương thành danh sách mọi tính năng; không chỉ đổi tên mục rồi giữ nguyên mạch nặng về lỗi. Mỗi mục dùng câu chuyện thực tế và kết quả trước chi tiết cấp triển khai.

#### 5.1 Thiết kế cơ chế quản lý số lượng phòng và đặt phòng đồng thời

- Dẫn dắt: các khách cùng chọn một loại phòng, kỳ lưu trú nhiều đêm. Tình huống có ảnh lịch/hình minh họa trước công thức.
- Bài toán: kiểm tra rồi cập nhật có thể chấp nhận vượt số lượng; cập nhật một phần kỳ lưu trú không hợp lệ.
- Giải pháp: cập nhật SQL có điều kiện tại mỗi hàng loại phòng/ngày, ranh giới giao dịch cả kỳ, chuyển giữ → đặt, hết hạn/giải phóng theo trạng thái. Giải thích tại sao khóa trong bộ nhớ một API không đủ cho nhiều API.
- Minh họa: bảng hai yêu cầu tranh phòng cuối; công thức B + H ≤ T theo loại và ngày; một đoạn SQL/mã giả cốt lõi với q nguyên dương, kiểm tra số hàng tác động và rollback nếu thiếu một ngày.
- Kết quả: giữ ví dụ 1/10 chấp nhận, 9/10 báo không đủ phòng, 11/11 phép kiểm tra đạt trong ca lịch sử (không nhầm số phép kiểm tra với số yêu cầu); tổng hợp các ca còn lại và dẫn dữ liệu chi tiết.
- Giới hạn: quản trị giảm tổng số lượng chưa kiểm tra số đang giữ trong phiên bản P4; điều kiện bảo đảm áp dụng cho các luồng đã xác minh. Nếu đã sửa code, phải có phiên bản và chứng cứ mới, không xóa giới hạn lịch sử.
- Chuyển định nghĩa biến chi tiết, thuật toán đầy đủ và thứ tự khóa bổ sung ở phụ lục nếu không cần cho lập luận chính. Giữ logic sở hữu giao dịch và commit/rollback ở chính văn.

#### 5.2 Thiết kế quy trình thanh toán, hủy và hoàn tiền có khả năng phục hồi

- Dẫn dắt: khách trả trước, hủy theo điều khoản; nền tảng cần ghi nhận đúng khoản hoàn. Ví dụ 25 USD là minh họa, không phải số đo.
- Tách rõ luồng bình thường và ngoại lệ mất phản hồi. Webhook lặp là vấn đề khác với phản hồi bị mất; một timeout không khẳng định giao dịch thất bại.
- Giải pháp: xác định quyền lợi và lưu quyết định hủy/nghĩa vụ trong giao dịch nội bộ, ghi kích hoạt xử lý theo cơ chế thật, gọi nhà cung cấp ngoài giao dịch, định danh thao tác, thử lại an toàn và đối soát. Giải thích đầu tiên bằng “ghi nhớ việc phải hoàn tiền” thay cho thuật ngữ outbox.
- Minh họa: trình tự khách/API/MySQL/tiến trình nền/Stripe; trục thời gian thành công và chưa xác định; tra kết quả đã tồn tại trước khi tạo yêu cầu mới. Phân biệt trạng thái nghiệp vụ và workflow_state khi thật sự cần.
- Kết quả: số ca đã xác minh, số giao dịch hoàn tiền và nhóm bút toán thực tế trong ca mô phỏng phát sinh hoàn tiền; không suy rộng sang giao dịch tiền thật hoặc mọi sự cố. Đối chiếu Bảng 5.4 và dữ liệu nguồn.
- Giới hạn: ca nhỏ, nhà cung cấp mô phỏng, metadata môi trường còn thiếu; xác minh kết quả đến muộn không ghi đè trạng thái mới. Tính lũy đẳng của bút toán không tự động bảo đảm mọi chuyển trạng thái.
- Chuyển chi tiết lease/token, các mốc retry/fencing, điều kiện trì hoãn, ngưỡng thời gian và thuật toán 5.2 đầy đủ sang phụ lục có dẫn chiếu; giữ điều kiện cần thiết để hiểu nguyên nhân phục hồi trong mục này.

#### 5.3 Thiết kế cơ chế quản lý tài chính và chi trả chủ cơ sở

- Dẫn dắt: khách trả 100 USD, phí nền tảng 10 USD, phần phải trả cơ sở 90 USD; hoàn 25 USD thì phần phí giảm 2,50 USD và phần phải trả giảm 22,50 USD theo ví dụ phân bổ tỷ lệ. Ghi rõ ví dụ đơn giản, kiểm tra quy tắc thực tế, không tự giả định mọi booking có tỷ lệ giống nhau.
- Giải pháp: phân biệt dòng tiền nhà cung cấp với nghĩa vụ nội bộ, số dư khả dụng, khoản đã dành cho hoàn tiền/chi trả, phân bổ booking duy nhất, và ghi sổ nợ/có cân bằng.
- Minh họa: sơ đồ tiền đi qua nền tảng; bảng nhóm bút toán trước/sau hoàn tiền và chi trả; một đơn liên kết đến một phân bổ đủ điều kiện. Đối chiếu thuật ngữ với code/nguồn kế toán.
- Phân nhánh rõ: transfer đã xác nhận → kiểm tra và ghi sổ; chưa xác định → giữ trạng thái/số dư theo cơ chế thật và đối soát; bị từ chối → xử lý theo loại lỗi. Không ghi bút toán chi trả chỉ vì đã gửi yêu cầu, không đồng nhất transfer sang tài khoản kết nối với tiền vào ngân hàng.
- Kết quả: các ca thành phần/kiểm thử đã lưu, các điều kiện đã xác minh; nếu chưa kiểm thử đồng thời hoàn tiền và chi trả quy mô lớn thì nêu thật.
- Chuyển thuật toán 5.3 đầy đủ, bảng bút toán và trạng thái chi tiết xuống phụ lục nếu phù hợp. Giữ nguyên tắc phân bổ và quy tắc ghi sổ trong chính văn.

#### 5.4 Tổng kết đóng góp (ngắn; nếu cần)

Một bảng 3 hàng gồm nhu cầu nghiệp vụ, giải pháp kỹ thuật, lợi ích, bằng chứng, giới hạn. Không lặp nguyên đoạn Kết luận. Không biến các chức năng phụ trợ hay dùng framework thành đóng góp mới nếu thiếu cơ sở.

### Chương 6. Kết luận và hướng phát triển

- 6.1 Kết quả đạt được: sản phẩm, nhóm người dùng, phạm vi nghiệp vụ, thiết kế và kết quả kiểm chứng.
- 6.2 Mức độ đáp ứng mục tiêu: bảng mục tiêu hoặc RQ → kết quả → phạm vi. RQ1 số lượng phòng, RQ2 hoàn tiền, RQ3 tải; thêm mục tiêu sản phẩm nếu đã nêu ở Chương 1, không thêm kết luận mới. Giữ các số chính đúng phiên bản.
- 6.3 Hạn chế: tính năng, luồng cập nhật quản trị, phạm vi tài chính, điều kiện vận hành, hạn chế kiểm thử, dữ liệu VM thiếu; chỉ nêu điểm có căn cứ, kèm ảnh hưởng.
- 6.4 Hướng phát triển: ưu tiên theo tác động: thống nhất điều kiện phòng; bổ sung kiểm thử hoàn tiền/chi trả và cổng CI tích hợp; đánh giá tải/phục hồi dài hạn, bảo mật, dữ liệu, mở rộng có điều kiện. Kiểm tra tình trạng code mới nhất trước khi ghi “chưa có”.
- Bảng đối chiếu phạm vi sản phẩm P4 6.2 nếu giữ thì không lặp với Chương 2; ưu tiên chuyển sang 2.1.
- Không thêm trang chỉ chứa 1 đoạn kết chương; xử lý ngắt trang và hình/bảng.

### Phụ lục đề xuất

| Phụ lục | Nội dung |
|---|---|
| A. Đặc tả bổ sung | Ma trận UC/FR/NFR, API chính, ma trận quyền, các chuyển trạng thái đầy đủ. Giữ ID ổn định hoặc bảng ánh xạ. |
| B. Mô hình dữ liệu và thuật toán | Từ điển dữ liệu trọng tâm, chỉ mục, ràng buộc, mã giả chi tiết giữ/đặt, hoàn tiền, chi trả; truy vết và điều kiện chuyển trạng thái. |
| C. Kiểm chứng và dữ liệu thực nghiệm | Các ca cạnh tranh, hoàn tiền, payout; bảng endpoint, lần thử, kết quả đạt/không đạt/chưa kết luận, môi trường và nguồn; diễn giải P2/P7 lịch sử. |
| D. Khả năng tái lập và triển khai (nếu cần) | Commit/phạm vi phiên bản, lệnh, đường dẫn dữ liệu, cấu hình cục bộ, nguồn log và quy trình kiểm tra tài liệu; ghi rõ cái nào đã/chưa tái lập. |

Có thể giữ ký hiệu phụ lục A–C của P4 và đặt D thành tiểu mục C nếu template/nguồn LaTeX không thuận tiện; không phải bắt buộc tăng số phụ lục. Phụ lục phải được dẫn chiếu trong chính văn. Không biến phụ lục thành bản sao toàn bộ P4.

---

## 4. Ma trận chuyển đổi từ P4 sang Version B

**Định danh theo mục P4, không theo số trang dự kiến.** Dùng bảng này trong lúc thực hiện để theo dõi từng đoạn/hình/bảng không bị thất lạc.

| Nguồn P4 | Quyết định | Nơi đến | Điều không được mất |
|---|---|---|---|
| Tóm tắt/Abstract | Viết lại theo sản phẩm, cuối kỳ | Mở đầu | Phạm vi, đóng góp chính, kết quả và hạn chế. |
| 1.1 bối cảnh/rủi ro | Viết lại | 1.1 | Vai trò OTA và hậu quả nghiệp vụ; không mở bài bằng lỗi. |
| 1.2–1.3 mục tiêu, RQ, kiến trúc | Giữ ý, đổi nhịp | 1.2–1.4 | RQ1–3/ánh xạ; ba ứng dụng, phạm vi. |
| 2.1 khảo sát | Giữ/rút gọn | 2.1 | Nguồn, phân biệt so sánh chức năng và thương mại. |
| 2.2 use case và vòng đời | Sắp xếp lại | 2.2–2.3 | Tác nhân, các bước, nhánh nghiệp vụ, UC/FR. |
| 2.3 UC-01–06 | Giữ đặc tả, lược trùng | 2.4/A | Tiền/hậu điều kiện và ngoại lệ người dùng. |
| 2.4 NFR, truy vết | Giữ tiêu chí | 2.5–2.6/A | Yêu cầu đo được, trace thiết kế/kiểm thử. |
| 3.1 kiến trúc | Giữ lý do lựa chọn | 3.1 | Trade-off, ranh giới giao dịch, không lặp Ch.4. |
| 3.2–3.5 giao dịch, idempotency, bất đồng bộ, sổ cái | Rút về nguyên lý | 3.2–3.4, Ch.5/B | Định nghĩa, điều kiện kỹ thuật quan trọng, nguồn. |
| 3.6 nền tảng đánh giá tải | Chuyển/rút gọn | 4.6/C | Định nghĩa chỉ số và cách đọc kết quả. |
| 3.7 lựa chọn công nghệ | Gộp theo vai trò | 3.5 | Lý do lựa chọn, không thành giáo trình. |
| 4.1 kiến trúc, module | Viết lại theo hình và luồng | 4.1 | Ba ứng dụng, API/worker, mô-đun thực và giới hạn. |
| 4.2.1–4.2.8 dữ liệu, ràng buộc | Nhóm lại theo miền | 4.2/B | Quan hệ, khóa, snapshot, định danh, toàn vẹn. |
| 4.2.9 luồng chính (gồm tìm kiếm, giữ/đặt, hủy...) | Nâng thành các mục độc lập | 4.3.1–4.3.6 | Cơ chế thực tế, dữ kiện, công thức nếu cần. |
| 4.2.10–4.2.11 bổ trợ, hợp đồng/trạng thái | Viết theo chức năng / chuyển đặc tả | 4.3.7/A/B | Quyền, trạng thái, điều kiện hợp lệ và giới hạn. |
| 4.3 công cụ, quy mô, giao diện | Gộp, bố trí ảnh theo luồng | 4.3–4.4/3.5 | Kết quả thực, không lặp ảnh/bảng công nghệ. |
| 4.4 kiểm thử chức năng | Giữ bằng chứng, đổi bố cục | 4.6.1–2/C | Số test, skipped, môi trường, kết quả quan sát, CI. |
| 4.5 triển khai/quan sát | Giữ mô hình và vai trò | 4.5/D | Cấu hình vs xác minh, GitOps, giới hạn vận hành. |
| 5.1 tranh chấp | Viết lại dẫn dắt, giữ kỹ thuật | 5.1/B/C | Bất biến, SQL, rollback, test, giới hạn quản trị. |
| 5.2 hoàn tiền/webhook | Viết lại theo vòng đời | 5.2/B/C | Tách kết quả, định danh, nghĩa vụ, đối soát, lease và bằng chứng. |
| 5.3 chi trả/ledger | Viết lại theo dòng tiền | 5.3/B/C | Phân bổ, cân bằng, ghi sổ khi xác nhận, trạng thái, giới hạn. |
| 5.4 đánh giá tải | Chuyển sang chương đánh giá | 4.6.3–4/C/D | Baseline, 30/s, lỗi/latency/dropped, P2/P7, thiếu dữ liệu, kết quả bất lợi. |
| 6.1–6.3 kết luận/hạn chế | Viết lại theo mục tiêu | 6.1–6.4 | Kết luận đúng phạm vi; không đưa số mới. |
| Phụ lục A/B/C cũ | Tái cấu trúc và bổ sung chi tiết chuyển xuống | A–D hoặc A–C | API, dữ liệu, tái lập, nguồn gốc chứng cứ. |

Lập bảng theo dõi chi tiết hơn bằng Markdown hoặc CSV trong B0, gồm: ID nguồn, tên tệp LaTeX/label thực tế, nội dung/hình/bảng, đích, hành động, ID bằng chứng, trạng thái, người xác nhận. Nếu một mục bị loại vì trùng thì ghi nơi còn chứa thông tin và lý do. Không đánh dấu “đã giữ” chỉ vì tên mục giống nhau.

---

## 5. Quy chuẩn viết và minh họa

### 5.1. Khuôn trình bày một chức năng ở Chương 4

1. **Mục đích nghiệp vụ:** nhóm người dùng, việc cần thực hiện và kết quả nhận được; 2–3 câu.
2. **Đầu vào và dữ liệu:** thông tin nào được đọc/ghi; giải thích bằng tên nghiệp vụ, không mở đầu bằng schema.
3. **Luồng xử lý chính:** 3–7 bước, có tác nhân, thành phần hệ thống, điểm quyết định; sơ đồ hoạt động hoặc trình tự nếu hữu ích.
4. **Quyết định thiết kế:** vì sao chọn cách tổ chức này, liên hệ thành phần và dữ liệu; tối đa 1–2 vấn đề quan trọng.
5. **Kết quả quan sát:** ảnh giao diện hoặc ví dụ cụ thể, điều kiện/ngoại lệ chính; dẫn đến Chương 5 nếu là cơ chế nâng cao.

Không lặp toàn bộ UC của Chương 2. UC là hợp đồng nghiệp vụ, Chương 4 cung cấp thiết kế thực hiện hợp đồng đó.

### 5.2. Khuôn trình bày một giải pháp ở Chương 5

1. Tình huống thực tế và hậu quả.
2. Giải pháp thông thường có hạn chế gì.
3. Lựa chọn và nguyên lý của Trestay.
4. Ví dụ/sơ đồ trước-sau, giải thích từng bước.
5. Điều kiện kỹ thuật chính xác (SQL, mã giả hoặc công thức nếu cần).
6. Bằng chứng trực tiếp và giới hạn.

Giữ thứ tự: ví dụ → minh họa → hình thức hóa → kiểm chứng. Nếu bảng/hình vướng cuối trang, không để câu văn bị chia đôi bởi cả bảng; sửa float/đoạn văn.

### 5.3. Ví dụ pilot cách viết

**Pilot A – Mục tìm kiếm (Chương 4):**

> Khi tìm một nơi lưu trú, khách nhập điểm đến, kỳ lưu trú và số người. Kết quả cần không chỉ phù hợp với địa điểm mà còn có lựa chọn phòng đáp ứng toàn bộ thời gian khách dự kiến ở. Chẳng hạn, một loại phòng còn phòng vào đêm thứ nhất nhưng đã hết phòng vào đêm thứ hai sẽ không đáp ứng kỳ lưu trú gồm hai đêm đối với lựa chọn đó. Vì vậy, hệ thống xác định các khách sạn ứng viên, kiểm tra khả dụng của các loại phòng theo từng ngày, sau đó áp dụng các điều kiện về giá và sắp xếp kết quả phù hợp.

Đây là ví dụ dẫn dắt minh họa dựa trên mô tả P4, chưa phải đoạn được xác nhận từ code. Kiểm tra chính xác quy tắc lọc theo số khách, số phòng, ưu đãi, thời điểm phân trang và xếp hạng. Sơ đồ nên chỉ ra dữ liệu vào/tập ứng viên/kiểm tra khả dụng/giá và xếp hạng/kết quả.

**Pilot B – Mục giữ phòng và tranh chấp (Chương 5):**

> Trong quá trình đặt phòng, khách có thể mất vài phút để xem lại giá và xác nhận thông tin. Hệ thống cần dành tạm thời số phòng mà khách đã chọn, đồng thời tránh bán vượt số lượng mà cơ sở có thể cung cấp. Khi hai khách cùng yêu cầu giữ căn phòng cuối cùng, việc đọc số lượng rồi cập nhật riêng có thể khiến cả hai nhận kết quả còn phòng. Trestay gắn điều kiện đủ phòng với câu lệnh cập nhật và thực hiện các thay đổi cho toàn bộ kỳ lưu trú trong một giao dịch. Nhờ đó, nếu một ngày không còn đủ phòng, các thay đổi đã thực hiện cho các ngày khác được hoàn tác trong luồng đã thiết kế.

Sau đoạn dẫn, trình bày ví dụ hai yêu cầu theo thời gian và kiểm chứng; không kéo điều kiện lease hay webhook vào mục này. Cần kiểm tra P4 và code về phạm vi cập nhật và cách rollback trước khi sử dụng nguyên văn.

**Pilot C – Mục tài chính (Chương 4):**

> Khi một đơn đặt phòng đủ điều kiện chi trả, chủ cơ sở cần biết số tiền được hưởng và các khoản đã được chuyển trước đó. Trestay liên kết khoản chi trả với các đơn đặt phòng tương ứng và theo dõi số tiền phải trả sau khi tính phí và những điều chỉnh liên quan. Việc lưu các liên kết này cho phép truy vết từ đơn đặt phòng đến khoản chi trả và kết quả chuyển tiền.

Không nói “đã vào tài khoản ngân hàng” nếu chỉ xác nhận transfer, không coi toàn bộ số tiền Stripe đang giữ là số dư khả dụng của từng cơ sở.

### 5.4. Văn phong học thuật tiếng Việt

- Chủ thể rõ (“Hệ thống kiểm tra...”, “Cơ sở lưu trú cập nhật...”, “Tiến trình nền ghi nhận...”) trước hành động.
- Ưu tiên câu văn tự nhiên; tránh chuỗi danh từ dịch từ tiếng Anh, câu quá dài chứa nhiều dấu chấm phẩy.
- Một đoạn có một ý chính; câu đầu nêu ý, câu sau giải thích/ví dụ, câu cuối nêu tác dụng hoặc giới hạn.
- Dùng tiếng Việt trước, thuật ngữ tiếng Anh trong ngoặc ở lần đầu nếu cần; giữ định danh code nguyên dạng trong monospace.
- “Số lượng phòng khả dụng theo ngày” thay vì “tồn phòng” nếu chưa định nghĩa; “định danh thao tác để ngăn xử lý trùng (idempotency)” thay vì dùng “định danh” mơ hồ; “đối soát” phải giải thích so sánh/truy vấn trạng thái nào và ghi nhận với điều kiện gì.
- “Khả năng đáp ứng tải trong môi trường triển khai thực tế” thay cho “năng lực sản xuất”; “MySQL và Redis dành riêng cho kiểm thử” thay cho “cô lập” nếu đúng môi trường.
- Không dùng “tối ưu”, “đảm bảo tuyệt đối”, “bảo mật cao”, “khả năng mở rộng lớn” nếu không có căn cứ.
- Không nêu quy trình biên tập P4/B0 trong báo cáo chính. P2/P7 là nhãn hồ sơ thực nghiệm, giới thiệu theo đúng ý nghĩa lịch sử và giữ mã thực nghiệm ở phụ lục.
- Thống nhất đơn vị tiền, số thập phân, số lượng test, p95 và yêu cầu/giây theo quy ước Việt/Anh.

### 5.5. Kế hoạch hình, bảng và ảnh

| Minh họa | Chỗ đặt | Quyết định | Mục tiêu |
|---|---|---|---|
| Vai trò OTA và vòng đời đặt phòng | 1.2/2.3 | Mới hoặc tái sử dụng có chỉnh | Người đọc hiểu sản phẩm ngay. |
| Use case tổng quát và phân rã | 2.2 | Giữ/chọn lọc | Nắm phạm vi và tác nhân; không giảm cỡ chữ. |
| Kiến trúc hệ thống và sơ đồ miền | 4.1 | Cải tiến chú giải | Mỗi hộp/đường nối có trách nhiệm rõ. |
| ERD tổng quan và ERD theo miền | 4.2 | Sắp xếp lại | Quan hệ người, khách sạn, phòng, đơn và tiền. |
| Luồng tìm kiếm | 4.3.2 | Tạo nếu P4 chưa có hình rõ | Dữ liệu vào → lựa chọn phòng → giá/xếp hạng → kết quả. |
| Lịch phòng theo ngày và vòng đời giữ/đặt | 4.3.3 | Tái dùng, thêm ví dụ nếu cần | Giải thích khả dụng cho nhiều đêm. |
| Luồng thanh toán/lưu trú và hủy/hoàn | 4.3.4–5 | Tái dùng/chỉnh | Tách phương thức thanh toán; trạng thái khách dễ hiểu. |
| Dòng tiền và điều kiện chi trả | 4.3.6 | Tạo hoặc chỉnh | Hiểu phí, nghĩa vụ, khoản chi trả và chuyển tiền. |
| Ảnh ba ứng dụng | 4.3/4.4 | Chọn ảnh đại diện | Minh chứng chức năng theo tác nhân. |
| GitOps/triển khai | 4.5 | Giữ sơ đồ P4 | Thấy quy trình vận hành, không giải thích công cụ từ đầu. |
| Bảng hai khách tranh phòng cuối | 5.1 | Giữ, sửa float | Minh họa lỗi và giải pháp trước công thức. |
| Sơ đồ hoàn tiền mất phản hồi | 5.2 | Giữ Hình 5.1 đã sửa/ngữ nghĩa tương ứng | Không giả định nhận phản hồi khi bị mất. |
| Sơ đồ chi trả mất phản hồi | 5.3 | Sửa Hình 5.3 | Hai nhánh loại trừ nhau; ghi sổ khi xác nhận. |
| Bảng bút toán minh họa | 5.3 | Giữ gọn | Tổng nợ = tổng có; liên hệ booking. |
| Biểu đồ so sánh tải chính | 4.6.3 | Giữ dữ kiện trục/đơn vị | Phân biệt tải mục tiêu/thực tế, p95, lỗi và phạm vi. |
| Bảng trạng thái/ca kiểm thử/raw evidence chi tiết | Phụ lục | Chuyển và giữ nhãn | Tra cứu được nhưng không làm đứt mạch chính. |

Không vẽ chức năng chưa có. Dùng màu/đường nét nhất quán, chữ đủ đọc ở PDF, legend và caption giải thích thông điệp. Sơ đồ khái niệm khác sơ đồ triển khai thực tế; nếu hình giản lược thì ghi rõ. Mỗi hình phải có đoạn văn dẫn và giải thích, không chỉ trang hình đơn lẻ không ngữ cảnh.

### 5.6. Quy chuẩn sơ đồ dùng chung cho toàn báo cáo

Quy chuẩn này áp dụng cho mọi sơ đồ trong Version B (kể cả sơ đồ tái dùng từ Version A khi được đưa sang bản mới); Version A không bị sửa để tuân theo quy chuẩn này.

**Mục đích và chú thích.** Mỗi sơ đồ trả lời một câu hỏi chính; caption nêu thông điệp của hình, không chỉ nhắc lại tên thành phần. Có đoạn văn dẫn trước hình và giải thích sau hình; nếu sơ đồ khái niệm hoặc rút gọn, ghi rõ ranh giới ngay trong caption hoặc đoạn dẫn (ví dụ “không phải đặc tả chuyển trạng thái đầy đủ”). Không dùng hình để suy ra hành vi chưa được mô tả trong văn bản hoặc nguồn.

**Kiểu sơ đồ và cách mã hóa.**

- *Kiến trúc/ngữ cảnh:* hộp là thành phần hoặc ranh giới triển khai/logic; mũi tên là lời gọi, phản hồi hoặc luồng dữ liệu có nhãn giao thức/loại dữ liệu (HTTP, webhook, hàng đợi, SQL, tệp). Nét liền và nét đứt có chú giải; không trộn cấu hình mong muốn với trạng thái quan sát thực tế trong cùng một hình nếu chưa chú thích.
- *ERD:* mỗi bảng chỉ hiển thị 3–8 trường quan trọng trực tiếp; ghi rõ PK, FK, UQ và khóa ghép; quan hệ một–nhiều hoặc nhiều–nhiều thể hiện qua bảng nối có khóa ghép; mũi tên đi từ bảng cha (phía 1) đến bảng con (phía N) và khớp với quan hệ khóa ngoại thực tế. Không vẽ quan hệ suy đoán; từ điển dữ liệu đầy đủ vẫn ở Phụ lục B.
- *Trình tự:* tác nhân/làn theo cột, thời gian đi từ trên xuống; lời gọi nét liền, phản hồi nét đứt; khung `alt`/`opt` ghi điều kiện. Không nhồi ngoại lệ hiếm vào luồng chính nếu có thể mô tả riêng hoặc đặt trong khung `opt`; nhãn thông điệp 1–2 dòng, không chồng lên đường đời.
- *Trạng thái/luồng:* trạng thái là hộp bo góc, quyết định là hình thoi, đầu vào/kết thúc dùng kiểu khác biệt; mỗi mũi tên ghi sự kiện/điều kiện kích hoạt. Nhánh ưu tiên bố trí trực giao (cây nhánh) để tránh đường chéo cắt nhau và nhãn đè lên hình; ghi rõ nếu chỉ là sơ đồ khái niệm.
- *Ảnh giao diện:* chỉ dùng ảnh thật từ dữ liệu cục bộ/phiên bản xác định; caption nêu màn hình, dữ liệu minh họa và điều ảnh không chứng minh. Không chỉnh sửa, ghép hoặc che để tạo trạng thái không có thật. Nếu màn hình đang ở trạng thái rỗng hoặc thiếu dữ liệu, ghi rõ trong caption và văn bản.

**Chữ, màu và bố cục.** Nhãn nghiệp vụ dùng tiếng Việt; tên bảng/cột, mã trạng thái và tên kỹ thuật tiếng Anh đặt trong `\texttt` khi cần. Mỗi hộp tối đa 1–3 dòng ngắn, không chứa câu văn dài; cỡ chữ nội dung tối thiểu `\footnotesize`, chú thích tối thiểu `\scriptsize` và không thu nhỏ thêm để nhét hình. Căn hộp theo cột/hàng, giữ khoảng đệm rõ ràng, ưu tiên nhánh trực giao; tổng bề rộng không vượt chiều rộng trang A4 và nếu quá khổ thì tách hình thay vì thu nhỏ. Dùng thống nhất nét vẽ, bo góc, bảng màu nhạt và kiểu mũi tên; màu không phải tín hiệu phân biệt duy nhất (cần khác hình dạng hoặc nét).

**Nguồn và kiểm tra.** Sơ đồ Version B tạo bằng TikZ/PDF vector trong `version-b/shared/diagrams/` (hoặc ảnh gốc trong `version-b/shared/figures/`), có tên tệp rõ ràng, caption và label; cập nhật `version-b-content-map.csv`. Trước khi đóng gate: build, render trang ở tỷ lệ A4, xem từng hình ở 100%, kiểm tra không cắt chữ/chồng nhãn/đường chéo khó theo dõi, đối chiếu tên trường/trạng thái với mô hình và mã nguồn, và ghi kết quả kiểm tra vào tệp review của gate.

---

## 6. Bảo toàn bằng chứng và điểm kỹ thuật cần xác minh

Tạo sổ đăng ký bằng chứng trong B0, mỗi mục có: claim ID, phát biểu trong Version B, vị trí P4, nguồn thực (đường dẫn đã xác minh/commit), loại dữ liệu (minh họa, kiểm thử hiện tại, lịch sử, mô phỏng, cấu hình, nguồn thứ cấp), phạm vi, giới hạn, nơi dùng trong báo cáo, trạng thái kiểm tra.

| ID | Nội dung phải kiểm tra | Cách xử lý nếu thiếu nguồn |
|---|---|---|
| EV-01 | Vai trò ba ứng dụng, kiến trúc/module, ranh giới miền. | Giữ mô tả P4 có phiên bản, đánh dấu chờ đối chiếu source; không dựng kiến trúc tưởng tượng. |
| EV-02 | Tìm kiếm: tập ứng viên, dữ liệu khả dụng toàn kỳ, giá/ưu đãi, xếp hạng, thứ tự phân trang. | Giữ tóm tắt P4; không thêm thuật toán/cải thiện hiệu năng. |
| EV-03 | Thời hạn giữ phòng (P4 nêu 15 phút), kỳ lưu trú, cập nhật theo loại/ngày, q, số hàng tác động, rollback, sở hữu giao dịch. | Không tự thay thời hạn; xác minh code và ảnh phiên bản. |
| EV-04 | Giảm tổng phân bổ còn chưa xét held trong P4; các luồng cập nhật khác. | Giữ hạn chế trừ khi có code và test mới, phân biệt mốc. |
| EV-05 | Idempotency đặt phòng, webhook lặp, quyền và phạm vi trả kết quả cũ; phân biệt sự kiện trùng với tác động trùng. | Không khẳng định exactly-once toàn hệ thống. |
| EV-06 | Thuật toán hoàn tiền, lưu nghĩa vụ/outbox, provider_refund_id, khóa ổn định, lease, retry/fencing, đối soát, điều kiện terminal và kết quả đến muộn. | Không nói khóa lũy đẳng ngăn mọi ghi đè; giữ chi tiết lịch sử trong phụ lục, ghi điểm chưa xác minh. |
| EV-07 | Payout, phân bổ booking, số dư khả dụng, thứ tự khóa, giữ số dư/ghi sổ theo trạng thái, transfer và phí gốc. | Không đồng nhất transfer với tiền vào ngân hàng; không ghi nhóm bút toán khi chưa xác nhận. |
| EV-08 | Test backend 1.195 đạt + 2 bỏ qua, frontend 60/52/30, integration 92 và phạm vi CI/coverage. | Giữ số liệu P4 theo đúng mốc nếu chưa có kết quả mới. Không biến integration thành cổng CI đã bật. |
| EV-09 | 6 ca cạnh tranh lịch sử; ca phòng cuối 1/10, 9/10, 11/11; cột Chấp nhận theo nghiệp vụ từng ca. | Phân biệt dữ liệu kiểm thử lịch sử, số yêu cầu và số phép kiểm tra; ghi rõ phạm vi. |
| EV-10 | Các ca hoàn tiền/payout mô phỏng, số giao dịch và nhóm bút toán, kết quả đạt/không đạt. | Không nói tất cả ca đều phát sinh hoàn tiền hay đã kiểm chứng Stripe tiền thật. |
| EV-11 | Baseline 5.157 requests vs 5.156 tổng mẫu/lượt hoàn tất trong P4; thông lượng ~8,168/s và độ trễ. | Giữ chênh lệch chưa quy về endpoint nếu chưa có raw; không suy diễn nguyên nhân. |
| EV-12 | Ba lần 30 yêu cầu đọc/giây, môi trường và ngưỡng đạt; P2/P7 VM/recovery/spike/soak, dropped, trạng thái môi trường, 3,7s/60s đúng đại lượng. | Giữ kết quả không đạt, chưa kết luận và thiếu raw; không khẳng định năng lực tối đa, HA, production. |
| EV-13 | Triển khai CI/CD, hạ tầng khai báo, trạng thái thực, bảo mật/quan sát. | Phân biệt cấu hình mong muốn với quan sát; không truy cập live nếu chưa được phép. |
| EV-14 | URL/nguồn trích dẫn, tài liệu tham khảo, commit, image và lệnh tái lập. | Không tự bịa nguồn, commit, kết quả; ghi “chưa tái lập”, giới hạn sử dụng. |
| EV-15 | Thông tin bìa, tác giả, GVHD, chữ ký và quy cách trường. | Blocker trước nộp; tác giả xác nhận. |

**Quy tắc bất biến biên tập:** một phát biểu định lượng hoặc khẳng định bảo đảm phải có nguồn đúng loại và phạm vi. Không được đổi một kết quả mô phỏng thành production, một yêu cầu thành lần thành công, hay một lần thử đạt thành năng lực tối đa. Chỉ chạy lại kiểm thử cục bộ an toàn trên phiên bản xác định khi cần và được phép; không chỉnh dữ liệu chứng cứ để phù hợp câu chữ.

---

## 7. Kế hoạch triển khai theo giai đoạn

Thực hiện trên repository thật khi có quyền truy cập; thư mục scratch chứa PDF và kế hoạch không phải repository nguồn. Đường dẫn LaTeX, target Makefile, pipeline và tên tệp dưới đây là **đề xuất đầu ra**, phải đối chiếu thực tế ở B0. Không tạo một tree LaTeX giả, không tự sửa source sản phẩm.

| Giai đoạn | Công việc | Đầu ra | Cổng nghiệm thu |
|---|---|---|---|
| B0 | Cố định baseline, khảo sát tài liệu/source, lập inventory | Manifest baseline, source map, evidence register, mapping P4 → B, kế hoạch nhánh | Đủ nguồn/đánh dấu thiếu; không ghi đè Version A. |
| B1 | Pilot đánh giá phong cách | Mẫu Ch.4 tìm kiếm + Ch.5 giữ phòng, có hình/ví dụ, PDF so sánh | Phương duyệt trước khi mở rộng. |
| B2 | Nền tảng câu chuyện – Ch.1–3 | Bản thảo, vòng đời, đặc tả, bảng công nghệ | Câu chuyện đủ rõ, không quá nặng công nghệ. |
| B3 | Chương 4 – trung tâm thiết kế sản phẩm | Kiến trúc, ERD, luồng chức năng, ảnh, triển khai | Mỗi chức năng có tác nhân/luồng/dữ liệu/kết quả; truy vết UC. |
| B4 | Chương 5 – giải pháp nổi bật | Ba giải pháp, sơ đồ, ví dụ, evidence/limits | Giữ đúng thuật toán và phạm vi, không lặp luồng chuẩn. |
| B5 | Kiểm thử, phụ lục, kết luận, tóm tắt | 4.6, phụ lục, Ch.6, Abstract, trace matrix | Định lượng đúng nguồn, không mất kết quả bất lợi. |
| B6 | Biên tập và nghiệm thu kỹ thuật tài liệu | PDF Việt/Anh cần thiết, log, manifest, checklist | Không lỗi tham chiếu, dàn trang; mọi blocker có trạng thái. |
| B7 | So sánh A/B và P5 tác giả | Bảng đánh giá hai phiên bản, quyết định chọn bản nộp | Phương tự chọn, xác nhận bìa và chuẩn bị bảo vệ. |

### B0 – Chuẩn bị và bảo toàn Version A

- [ ] Xác định repository đang mở, git status, nhánh và commit; nếu khác bản được ghi trong P4 thì ghi sai lệch.
- [ ] Tìm thư mục báo cáo, entrypoint Việt/Anh, tệp chapter, phụ lục, hình, bibliography, template trường; đọc README/Makefile/CI và AGENTS.md áp dụng.
- [ ] Bản P4 tiếng Việt đã upload 119 trang là mốc nội dung. Lưu bản PDF, thông tin build/commit nếu có; không bịa commit khi chưa biết nguồn tạo PDF.
- [ ] Tạo nhánh làm việc riêng hợp lý (đề xuất docs/domain-centric-report) **chỉ khi repository thật sẵn sàng và không làm mất thay đổi chưa commit của tác giả**; nếu không thể tạo an toàn, dùng thư mục/checkout tách biệt hoặc dừng hỏi. Không push/merge/version A overwrite.
- [ ] Lập bảng mọi mục, bảng, hình, label LaTeX, citation, số liệu, phụ lục; gắn đích Version B.
- [ ] Đọc plan.md cũ, P4-review.md và các điểm P4 chưa hoàn tất. Chuyển các lỗi thật còn lại vào danh sách công việc B, kể cả email.
- [ ] Xác minh mẫu trường về tên chương, bố cục, hình/bảng, chữ ký, giới hạn trang, yêu cầu tiếng Anh. Không tự thay template.
- [ ] Khảo sát mã nguồn/read-only và hồ sơ kiểm thử theo EV-01–15; ưu tiên hành vi thực tế và nguồn lịch sử chính xác.
- [ ] Chốt mục lục Version B, kế hoạch hình, ngân sách trang; đánh dấu quyết định còn mở (tìm kiếm có phải đóng góp độc lập? mục kiểm thử tải nằm đâu nếu mẫu trường hạn chế?).

**Gate B0:** biết chính xác sẽ chỉnh tệp nào, giữ nội dung/bằng chứng nào, nguồn nào thiếu; không bắt đầu viết cả báo cáo khi chưa có bản đồ này. Nếu chỉ có PDF, cho phép soạn pilot Markdown/LaTeX rời dựa trên P4 kèm ghi chú kiểm chứng, không tuyên bố đã sửa repository.

### B1 – Pilot trước khi viết lại 100 trang

- [ ] Viết lại 4.3.2 “Tìm kiếm và lựa chọn nơi lưu trú” khoảng 2–3 trang với sơ đồ dữ liệu và ví dụ người dùng; tránh mô tả framework.
- [ ] Viết lại 5.1 “Quản lý số lượng phòng và đặt phòng đồng thời” khoảng 3–4 trang, giữ một ví dụ trước/sau, công thức, SQL/mã giả và bằng chứng cần thiết.
- [ ] Nếu còn nghi ngờ độ dễ hiểu của tài chính, bổ sung mẫu 1 trang 4.3.6 hoặc 5.3; không cần làm cả chương.
- [ ] So sánh A/B với cùng nội dung kỹ thuật, cùng câu hỏi đọc hiểu, cùng kích cỡ chữ. Kiểm tra liên kết với Chương 2, 3 và 4 để tránh lặp.
- [ ] Build pilot bằng template thật nếu có; kiểm tra bố cục và thời gian đọc thử.
- [ ] Trình Phương duyệt: chọn độ chi tiết, thuật ngữ, mạch kể chuyện, mức chuyển phụ lục. Thu góp ý của GVHD nếu tác giả muốn.
- [ ] Nếu pilot chưa giúp hiểu rõ luồng nghiệp vụ trước thuật toán, sửa pilot; chưa viết tiếp B2.

**Gate B1 (bắt buộc):** người đọc có thể trả lời bằng lời của mình “tìm kiếm chọn khách sạn thế nào?” và “vì sao hai khách không thể đồng thời giữ phòng cuối trong luồng đã kiểm chứng?” mà không phải đọc phụ lục. Phương xác nhận hướng viết trước khi mở rộng.

### B2 – Viết Chương 1–3

- [ ] Ch.1 viết lại động lực, mục tiêu và phạm vi sản phẩm; giữ RQ/đóng góp và giới hạn.
- [ ] Ch.2 lập sơ đồ các bên và vòng đời; tổ chức nhóm chức năng theo tác nhân, đặc tả UC và NFR. Tách yêu cầu khỏi thiết kế; tránh lặp 4.3.
- [ ] Ch.3 giải thích nguyên lý theo vấn đề trong vòng đời, gộp bảng công nghệ theo trách nhiệm/đánh đổi; giảm mục framework riêng.
- [ ] Chuyển chi tiết kỹ thuật khỏi Ch.1–2, gắn đích/label trong bản đồ nội dung.
- [ ] Soát nguồn khảo sát, định nghĩa, tài liệu tham khảo. Build/kiểm tra ngắt trang, sơ đồ, thuật ngữ sau từng chương.

**Gate B2:** đọc chương 1–3 hiểu sản phẩm, tác nhân, yêu cầu, nguyên lý; chưa cần hiểu lease, provider metadata hoặc cấu hình load test. Tất cả UC/FR/NFR được ánh xạ.

### B3 – Viết Chương 4

- [ ] B3.1: tái tổ chức kiến trúc theo hộp/đường nối, phân biệt logical/deployment, xác minh tên module.
- [ ] B3.2: nhóm ERD theo miền và ghi các liên kết booking–inventory–payment–refund–payout/ledger.
- [ ] B3.3: hoàn thiện luồng 4.3.1–7 bằng khuôn chức năng; theo thứ tự nghiệp vụ. Ưu tiên tìm kiếm → phòng/đặt → thanh toán/lưu trú → hủy/hoàn → chi trả trước bổ trợ.
- [ ] B3.4: chọn ảnh giao diện theo từng tác nhân và chức năng đại diện; không tạo bằng chứng giả hoặc dùng ảnh sai phiên bản.
- [ ] B3.5: trình bày triển khai, GitOps và quan sát theo trách nhiệm; không mô tả framework như giáo trình.
- [ ] B3.6: để placeholder có kiểm soát cho 4.6, ghi nguồn và vị trí từng bảng test chuyển từ P4. Không phát hành bản cuối còn placeholder.
- [ ] Sau từng nhóm luồng, kiểm tra sơ đồ/caption, đối chiếu UC, nguồn code, trạng thái và bảo mật. Build chương trước khi chuyển.

**Gate B3:** chỉ đọc Ch.4, người không chuyên sâu hiểu hệ thống nhận yêu cầu, đọc/ghi dữ liệu, tương tác bên ngoài và trả kết quả từ đầu đến cuối; không phải tra Ch.5 để hiểu luồng bình thường. Các chức năng hỗ trợ được nhìn thấy nhưng không lấn át trục chính.

### B4 – Viết Chương 5 và phụ lục kỹ thuật liên quan

- [ ] Viết 5.1–5.3 theo khuôn vấn đề–giải pháp–minh họa–kiểm chứng; áp dụng pilot.
- [ ] Xác minh lại thuật toán hoàn tiền/chi trả, điều kiện trạng thái, điểm commit và kết quả đến muộn. Sửa câu về idempotency không đồng nghĩa fencing; đừng tự bổ sung bảo đảm không có code.
- [ ] Sửa Hình 5.3 theo hai nhánh kết quả xác nhận/chưa xác định, chỉ ghi sổ khi có điều kiện. Giữ nhánh từ chối ở thuật toán/phụ lục.
- [ ] Giữ các công thức, SQL/mã giả tối thiểu cần hiểu; chuyển đầy đủ thuật toán và bảng trạng thái vào B với caption/label mới và dẫn chiếu.
- [ ] Gắn mỗi giải pháp ít nhất một minh họa và bằng chứng hoặc nói rõ chưa có phép thử. Giữ hạn chế quản trị, quy mô tài chính, môi trường.
- [ ] Chỉ bổ sung một mục tìm kiếm độc lập nếu EV-02 và bằng chứng cho thấy đóng góp kỹ thuật riêng đáng trình bày; nếu thiếu không tạo thêm mục để tăng số trang.
- [ ] Xóa phần trùng Ch.4 về luồng bình thường; kiểm tra tham chiếu hai chiều và build.

**Gate B4:** người đọc hiểu lý do cần giải pháp, cơ chế cốt lõi, kết quả, điều kiện/giới hạn; người phản biện chuyên sâu tìm được thuật toán đầy đủ và nguồn để kiểm chứng.

### B5 – Kiểm thử, kết luận và phụ lục

- [x] Viết 4.6: nhóm test chức năng, tích hợp, tải theo mục tiêu, phiên bản và môi trường; giữ bảng kết quả đại diện. Tách expected/actual và số yêu cầu/số phép kiểm tra.
- [x] Di chuyển 5.4 P4 sang đánh giá hiệu năng và phụ lục; giữ cả điểm không đạt, kết quả P2/P7 và thiếu dữ liệu gốc. Giải thích 3,7s/60s theo đúng đại lượng; không suy diễn maximum capacity.
- [x] Hoàn thiện phụ lục A–D: API, từ điển dữ liệu, thuật toán, test/hồ sơ, tái lập. Từng bảng hình có đường dẫn ngược đến kết luận cần giải thích.
- [x] Đối chiếu từng EV, bảng claims và mapping; xác nhận không mất bằng chứng quan trọng/giới hạn.
- [x] Viết Ch.6 trả lời mục tiêu, kết quả, bài học, hạn chế, ưu tiên hoàn thiện; dời phần đối chiếu sản phẩm về Ch.2 nếu trùng.
- [x] Viết lại tóm tắt/Abstract dựa trên báo cáo mới; thống nhất mọi số liệu và thuật ngữ. Kiểm tra tài liệu tham khảo và citation.

**Gate B5:** 100% kết luận kỹ thuật/định lượng chính có nguồn hoặc trạng thái cần xác minh rõ, không đánh tráo phạm vi. Không xuất bản bản nộp nếu claim quan trọng chưa có căn cứ và chưa được chỉnh lại phù hợp.

### B6 – Biên tập theo định hướng sản phẩm/nghiệp vụ và nghiệm thu kỹ thuật tài liệu

**Định hướng cập nhật 30/12/2026:** đưa bản tiếng Việt về phong cách trình bày của báo cáo mẫu Collab-Board — dễ đọc, tập trung vào sản phẩm, nghiệp vụ, thiết kế và các giải pháp nổi bật, phù hợp với hội đồng không chuyên sâu về công nghệ phần mềm. Hướng tới khoảng 100–120 trang thay vì 168 trang hiện tại (định hướng, không phải giới hạn bắt buộc). Kế hoạch chi tiết, phạm vi chỉnh sửa, ngân sách trang và tiêu chí nghiệm thu độc lập của từng nhiệm vụ nằm trong `version-b-b6-backlog.md`; tóm tắt nhiệm vụ:

- [ ] **B6-00** Chuẩn bị, khóa tham chiếu và lập bản đồ chuyển nội dung sang hồ sơ kỹ thuật nội bộ.
- [ ] **B6-01** Phần mở đầu và Chương 1: sản phẩm, phạm vi, ba đóng góp, mục tiêu đánh giá bằng ngôn ngữ tự nhiên.
- [ ] **B6-02** Chương 2: khảo sát, tác nhân, vòng đời, chức năng cốt lõi và yêu cầu; bỏ ma trận truy vết khỏi chính văn.
- [ ] **B6-03** Chương 3: nguyên lý vừa đủ và bảng công nghệ theo trách nhiệm/đánh đổi; không giảng framework.
- [ ] **B6-04** Chương 4: thiết kế, chức năng, giao diện và sản phẩm làm trọng tâm; gọn vận hành/đánh giá, giữ kết luận và giới hạn.
- [ ] **B6-05** Chương 5: giữ ba đóng góp theo khuôn vấn đề–giải pháp–minh họa–kết quả/giới hạn; chuyển chi tiết thực nghiệm ra nội bộ; hoàn tất B4-R03.
- [ ] **B6-06** Chương 6 và tài liệu tham khảo: kết quả, ba đóng góp, toàn bộ hạn chế, hướng phát triển; nguồn thực dùng.
- [ ] **B6-07** Một phụ lục kỹ thuật chọn lọc; chuyển ma trận truy vết, commit/checksum, lịch sử thực nghiệm, lệnh/cấu hình/tái lập chi tiết sang hồ sơ kỹ thuật nội bộ.
- [ ] **B6-08** Nhất quán liên chương, thuật ngữ, mã, số liệu, nhãn và cập nhật bản đồ nội dung.
- [ ] **B6-09** Hình, bảng, dàn trang và kiểm tra in A4 (B4-R03/R04/R05).
- [ ] **B6-10** Gate B6-VI: build, đọc duyệt và tác giả nghiệm thu bản tiếng Việt; chưa sửa bản tiếng Anh trước gate này.
- [ ] **B6-11** Đồng bộ bản tiếng Anh sau Gate B6-VI, không dịch từng câu.
- [ ] **B6-12** Bìa và metadata hành chính (P4-01/B6-02); không tự bịa email/chữ ký.
- [ ] **B6-13** Rà soát cuối bố cục, điều hướng, tham chiếu và log build hai bản.
- [ ] **B6-14** Secret/PII, ảnh/chú thích và blocker nguồn bằng chứng; không silent rebaseline.
- [ ] **B6-15** Manifest bàn giao và biên bản build cuối.

**Nguyên tắc bất biến:** ưu tiên vấn đề–giải pháp–kết quả; không biến báo cáo thành tài liệu kiểm thử/vận hành/quản lý dự án; hạn chế mã `UC/FR/NFR/RQ/TC/EV/claim` trong chính văn; chuyển commit hash, checksum, lịch sử thực nghiệm, ma trận truy vết và thông tin tái lập chi tiết sang tài liệu kỹ thuật nội bộ; giữ nguyên tính chính xác, các hạn chế quan trọng và ba đóng góp kỹ thuật chính; không lấy giới thiệu framework/công nghệ làm trọng tâm; không sửa Version A, mã nguồn ứng dụng hoặc dữ liệu thực nghiệm gốc; chưa đồng bộ tiếng Anh cho đến khi bản tiếng Việt được nghiệm thu.

**Gate B6-VI:** bản tiếng Việt đã biên tập, build được, nằm trong ngân sách định hướng (hoặc có biện minh), đạt các nguyên tắc bất biến và được tác giả chấp thuận. Chỉ sau gate này mới thực hiện đồng bộ tiếng Anh (B6-11).

**Gate B6:** hoàn tất B6-01…B6-15, hai bản build được, có log kiểm chứng, không lỗi nghiêm trọng về dàn trang/ngữ nghĩa, mọi blocker nguồn/hành chính có trạng thái và ý kiến tác giả. Chỉ gọi “sẵn sàng nộp” khi blocker hành chính/nguồn/độ chính xác đã đóng.

### B7 – So sánh Version A/B và tác giả tự rà

- [ ] Giữ hai PDF bản tiếng Việt cạnh nhau; lập bảng trang/chapter, số hình/bảng có mục tiêu, số mục cấp 3, điểm trùng, số term mới, các claim giữ/chuyển/mất.
- [ ] Chọn cùng năm câu hỏi đọc hiểu (ở §9), cùng nhóm đoạn A/B, thử đọc thời gian tương đương. Ghi thời gian và câu trả lời của Phương hoặc người đọc thử nếu có; không giả định đã có đánh giá giảng viên.
- [ ] Nếu B dễ đọc hơn nhưng có claim mất/không chính xác, sửa B; nếu B chỉ đổi tiêu đề mà vẫn nặng, sửa các đoạn mở và thứ tự trình bày, không nhồi thêm phần công nghệ.
- [ ] Phương chọn Version A hoặc B sau review; chỉ merge hoặc chọn bản nộp khi được xác nhận.
- [ ] Chuẩn bị bảo vệ theo vòng đời đặt phòng, nắm 3 đóng góp và 3 câu hỏi thực nghiệm; ôn chi tiết từ phụ lục khi cần.

---

## 8. Ngân sách trang và quyền ưu tiên

Đề xuất, **không phải tiêu chuẩn HUST hay tiêu chí bắt buộc**. Cỡ chữ/lề/mẫu trường được giữ nguyên. Mục tiêu chính là giảm mật độ thuật ngữ, không nhất thiết giảm số trang.

| Phần | P4 | Ngân sách B6 hiện tại (từ B5 168 trang) | Lý do |
|---|---:|---:|---|
| Mở đầu | 15 | 13–15 | Tối ưu mục lục/danh mục/thuật ngữ theo mẫu; không bỏ yêu cầu bắt buộc. |
| Chương 1 | 4 | 3–4 | Tăng rõ ràng, ngắn. |
| Chương 2 | 19 | 12–15 | Khảo sát, tác nhân, vòng đời, chức năng cốt lõi; bỏ ma trận truy vết khỏi chính văn. |
| Chương 3 | 8 | 4–5 | Nguyên lý vừa đủ và một bảng công nghệ theo trách nhiệm/đánh đổi. |
| Chương 4 | 32 | 35–39 | Đầu tư thiết kế, chức năng, giao diện; gọn vận hành và đánh giá tổng quan. |
| Chương 5 | 21 | 15–18 | Ba đóng góp theo khuôn vấn đề–giải pháp–minh họa–kết quả/giới hạn. |
| Chương 6 | 5 | 3–4 | Kết quả theo mục tiêu và giới hạn. |
| Tài liệu tham khảo | 3 | 2–3 | Theo nguồn thực. |
| Phụ lục | 12 | 13–16 | Một phụ lục kỹ thuật chọn lọc; chi tiết thực nghiệm/tái lập chuyển hồ sơ nội bộ. |

Điểm nhắm tham khảo: tổng thể khoảng 100–120 trang tùy mẫu và mức chi tiết phụ lục (các khoảng thành phần cộng lại 100–119 trang). Đây là định hướng biên tập, không phải phép tính bảo đảm hay giới hạn cứng và không cần ép đạt bằng cách bỏ độ chính xác hoặc hạn chế. Ưu tiên giữ các sơ đồ đọc được, giải thích đủ ranh giới và bằng chứng; chi tiết kỹ thuật đặc thù nằm trong hồ sơ kỹ thuật nội bộ của Version B.

Chống lặp theo quy tắc “mỗi nội dung có một nơi chính”: yêu cầu ở Ch.2, nguyên lý ở Ch.3, luồng chuẩn ở Ch.4, giải pháp sâu ở Ch.5, kết luận ở Ch.6, vết kiểm chứng đầy đủ ở phụ lục. Dẫn chiếu thay vì chép lại.

---

## 9. Tiêu chí nghiệm thu Version B

### 9.1. Đọc hiểu và cấu trúc

- [ ] Sau tóm tắt và Chương 1, biết Trestay là gì, ba nhóm người dùng, giá trị và phạm vi.
- [ ] Sau Chương 2, có thể vẽ lại vòng đời đơn đặt từ tìm kiếm tới lưu trú/hủy/chi trả.
- [ ] Sau Chương 4, giải thích được đường đi của một thao tác từ giao diện tới backend, dữ liệu và dịch vụ ngoài.
- [ ] Chương 3 không phải bộ từ điển React/Vue/Node/...; mọi công nghệ gắn trách nhiệm/lựa chọn.
- [ ] Mỗi mục Chương 5 có tình huống, giải pháp, minh họa, bằng chứng và giới hạn; không dùng thuật ngữ nâng cao trước tình huống.
- [ ] Không có mô tả lặp dài giữa Ch.2–5; mỗi hình, bảng có mục đích. Không loại bỏ diagram chỉ vì số trang.
- [ ] Tiếng Việt tự nhiên, nhất quán; thuật ngữ kỹ thuật giải thích đủ khi xuất hiện lần đầu.
- [ ] Những hạn chế quan trọng còn ở chính văn cạnh kết luận, phụ lục hỗ trợ kiểm chứng.

### 9.2. Năm câu hỏi kiểm tra thử (A/B)

| Câu hỏi | Người đọc cần trả lời được | Vị trí Version B |
|---|---|---|
| Vì sao khách sạn có phòng hôm nay nhưng có thể không đáp ứng kỳ lưu trú ba đêm? | Khả dụng xét đủ các ngày của kỳ và lựa chọn phòng, không chỉ một ngày. | 4.3.2–3 |
| Khách được giữ phòng và đặt phòng ra sao? Nếu hai người cùng chọn phòng cuối? | Luồng chuẩn và cập nhật có điều kiện trong giao dịch; thất bại cho yêu cầu không đủ phòng; phạm vi. | 4.3.3, 5.1 |
| Khách đã hủy, Stripe tiếp nhận hoàn tiền nhưng ứng dụng mất phản hồi; hệ thống phải làm gì? | Lưu nghĩa vụ, không giả định lỗi/thành công, tra/đối soát và xử lý theo định danh/điều kiện thật. | 4.3.5, 5.2 |
| Sổ cái giúp chủ cơ sở và nền tảng quản lý tiền như thế nào? | Truy vết đơn/chi trả, phí, nghĩa vụ, ghi sổ cân bằng và phân biệt chuyển tiền với nhận ngân hàng. | 4.3.6, 5.3 |
| Kết quả 30 yêu cầu đọc/giây thực sự có nghĩa gì? | Mức đạt trong điều kiện thử cục bộ được nêu, không phải năng lực tối đa hoặc cam kết production. | 4.6, 6.2 |

Chấm theo thang 0–2 cho từng câu: 0 chưa giải thích được, 1 nắm ý nhưng thiếu điều kiện, 2 nêu đúng ý và phạm vi. Đây là công cụ tự đọc/so sánh, không phải đánh giá thực nghiệm người dùng. So A/B sau khi thực hiện, không tự cho điểm trước. Đích: B dễ hiểu hơn hoặc ít mất thời gian hơn trong khi không giảm độ chính xác.

### 9.3. Kiểm chứng, đóng gói, điều kiện không được bỏ qua

- [ ] Mapping P4 → B không có claim quan trọng bị mất; mọi thay đổi ý nghĩa ghi lý do và bằng chứng.
- [ ] EV-01–15 có trạng thái cụ thể. Các kết quả chưa kiểm tra độc lập không được gắn nhãn “đã xác minh”.
- [ ] Bảo toàn số liệu test và phạm vi, kết quả bất lợi, P2/P7, hạn chế dữ liệu, CI, migration, luồng quản trị. Nếu đồ án đã thay đổi, phân biệt phiên bản.
- [ ] Tạo file PDF, build log, danh sách hình/bảng, tham chiếu, bản tiếng Anh nếu cần; kiểm tra mở được file cuối.
- [ ] Không lỗi hành chính, email minh họa, placeholder, thiếu chữ ký nếu trường yêu cầu.
- [ ] Giữ Version A và trao cho Phương hai bản để quyết định. Không coi Version B mặc nhiên tốt hơn.

---

## 10. Kế hoạch đầu ra và quản lý tiến độ

Lưu dưới thư mục báo cáo trong repository sau khi xác minh cấu trúc thật. Các tên sau là đề xuất, không phải các tệp dự án đã tồn tại (trừ kế hoạch này và các tài liệu P4 hiện có):

| Tệp/đầu ra | Mục đích |
|---|---|
| graduation-report/domain-centric-rewrite-plan.md | Kế hoạch này. |
| graduation-report/version-b-baseline.md | B0: manifest phiên bản A, nguồn/commit, tệp báo cáo thực. |
| graduation-report/version-b-content-map.md (hoặc CSV) | Ánh xạ nguồn-đích từng mục, hình, bảng, label. |
| graduation-report/version-b-evidence-register.md (hoặc CSV) | Claim, nguồn, loại bằng chứng, giới hạn, trạng thái. |
| graduation-report/version-b-pilot-review.md | Pilot A/B, phản hồi của tác giả, quyết định biên tập. |
| Nguồn LaTeX B trong nhánh/checkout riêng, dùng template thực | Phiên bản báo cáo Việt, Anh nếu áp dụng. |
| Trestay-report-vi-domain-centric.pdf (tên đề xuất) | PDF Version B, không ghi đè bản P4. |
| Trestay-report-en-domain-centric.pdf (nếu có yêu cầu) | Bản Anh tương ứng. |
| graduation-report/version-b-review.md | Kết quả build, audit, checklist; so sánh hai phiên bản. |

| Giai đoạn | Trạng thái ban đầu | Ghi chú |
|---|---|---|
| B0 | TODO | Khảo sát repository thật, cố định baseline. |
| B1 | TODO – cần Phương duyệt | Không mở rộng trước khi pilot được duyệt. |
| B2 | TODO | Chương 1–3. |
| B3 | TODO | Chương 4. |
| B4 | TODO | Chương 5. |
| B5 | TODO | Đánh giá, phụ lục, kết luận. |
| B6 | TODO – kế hoạch đã cập nhật 30/12/2026 | Biên tập theo định hướng sản phẩm/nghiệp vụ, chia nhiệm vụ theo chương; Gate B6-VI trước khi đồng bộ tiếng Anh; bìa. |
| B7 | TODO | So sánh và tự rà. |

Mỗi lần kết thúc một giai đoạn, báo cáo: việc đã làm; tệp đã sửa; build/test thực sự đã chạy; điều còn thiếu; các quyết định chưa có hướng dẫn; bản PDF/đoạn mẫu; trạng thái gate. Không chỉ báo cáo phần trăm hoặc đánh dấu DONE khi chưa có đầu ra.

### Thứ tự ưu tiên khi thời gian gấp

1. B0 + B1: chốt hướng viết trước khi đầu tư vào toàn bộ báo cáo.
2. Ch.4: vòng đời nghiệp vụ, kiến trúc, tìm kiếm, phòng/đặt, tài chính — đây là thay đổi tạo giá trị lớn nhất.
3. Ch.5: giữ đủ chiều sâu, chỉnh sơ đồ và lập luận, không thêm công nghệ.
4. Ch.1–3 và tóm tắt: đồng bộ mạch kể chuyện, thuật ngữ và mục tiêu.
5. Đánh giá, kết luận, chuyển phụ lục, build và bìa. Bỏ đề xuất tối ưu hình/trang không quan trọng nếu cần, **không bỏ các gate chính xác kỹ thuật và hành chính**.

Thứ tự triển khai theo bảng B0–B7 là mặc định. Chỉ đổi thứ tự khi đã giữ bản đồ nội dung và có lý do; không bỏ qua pilot.

---

## 11. Các điểm mở cần tác giả xác nhận

- [ ] Email chính thức, chữ ký, mẫu bìa và yêu cầu chính thức của trường/GVHD.
- [ ] Vị trí repository thật và nguồn LaTeX hiện hành; có cần giữ đồng thời bản Anh hay không.
- [ ] Mức độ phù hợp của pilot, mức chi tiết kỹ thuật/phụ lục.
- [ ] Tìm kiếm được trình bày như tính năng quan trọng (mặc định) hay có đủ chứng cứ trở thành đóng góp riêng.
- [ ] Có thể chuyển đánh giá tải vào Chương 4 theo đề xuất hay cần giữ theo bố cục bắt buộc.
- [ ] Hồ sơ dữ liệu gốc VM, commit thử nghiệm, trạng thái mới nhất các giới hạn P4; điều gì có thể xác minh/chạy lại an toàn.
- [ ] Chọn Version A hay B sau so sánh; không xóa bản đã làm tốt.

## 12. Prompt giao cho công cụ hỗ trợ viết/coding agent

> Đọc toàn bộ graduation-report/domain-centric-rewrite-plan.md, bản P4 Trestay-report-vi(4).pdf, plan.md cũ và P4-review.md. Mục tiêu là tạo Version B độc lập, viết như báo cáo phát triển sản phẩm lấy nghiệp vụ và thiết kế hệ thống làm trọng tâm. Học Collab-Board ở mạch dẫn dắt, tổ chức chức năng, sơ đồ và ví dụ; không sao chép nội dung, không lấy mô tả React/Vue/Node/Socket.IO hoặc công nghệ thông dụng làm trọng tâm. Giữ Version A, toàn bộ bằng chứng và mọi giới hạn quan trọng. Thực hiện B0 trước: khảo sát repository, nguồn LaTeX, tên file thật, quy cách trường, code/read-only, hồ sơ thực nghiệm, ánh xạ nội dung và sổ bằng chứng. Sau đó chỉ thực hiện B1 với hai pilot tìm kiếm và quản lý số lượng phòng, trình bản trước/sau và đợi Phương duyệt. Sau khi được duyệt mới thực hiện B2–B7 theo từng chương và cập nhật mapping/gate. Không sửa code sản phẩm, không deploy, không chạy tải production, không bịa số liệu/nguồn/commit, không ghi đè bản cũ, không tự push/merge. Nếu chưa có repository thật hoặc chưa có nguồn, báo rõ phần blocked và không tuyên bố đã sửa/kiểm chứng. Ưu tiên bản Việt trước, đồng bộ bản Anh nếu dự án yêu cầu. Dùng lối văn học thuật tiếng Việt tự nhiên, giải thích ý nghĩa nghiệp vụ trước thuật ngữ, giữ các tham chiếu chi tiết trong phụ lục. Sau mỗi giai đoạn, báo cáo những thay đổi, bằng chứng kiểm tra thực tế, hạn chế, quyết định chưa được giao và tệp đầu ra.

---

**Quyết định thành công:** Version B không chỉ có tiêu đề mới hoặc nhiều ảnh hơn. Nó phải cho hội đồng thấy một sản phẩm OTA hoàn chỉnh trong phạm vi đồ án, cách các nghiệp vụ kết nối với nhau và những quyết định thiết kế đáng giá; đồng thời vẫn cho phép người phản biện chuyên sâu kiểm tra lại SQL, giao dịch, phục hồi tài chính, sổ cái và dữ liệu thực nghiệm. Giữ sự đơn giản trong cách kể chuyện, không làm đơn giản hóa bản chất của hệ thống.


---

## 11. Trạng thái thực hiện (cập nhật 30/12/2026)

- B0–B4: hoàn thành; **Gate B4 đã được tác giả nghiệm thu (Approved) ngày 30/12/2026** sau đợt B4.1 và chỉnh sửa sơ đồ/typography.
- **B5: hoàn thành, đang chờ tác giả nghiệm thu tại Gate B5; B6 chưa bắt đầu.** Kết quả chi tiết, build log, phạm vi kiểm chứng và điểm tồn đọng nằm trong `version-b-b5-review.md`; kế hoạch B6 nằm trong `version-b-b6-backlog.md` (cập nhật 30/12/2026 theo định hướng biên tập mới: chia nhiệm vụ theo chương, tiêu chí nghiệm thu độc lập, phạm vi chỉnh sửa, ngân sách trang 100–120; vẫn giữ B4-R03, B4-R04, B4-R05, đồng bộ tiếng Anh sau Gate B6-VI, P4-01 và các blocker nguồn/bằng chứng).
- Các blocker nguồn/bằng chứng có từ trước (29 tệp legacy-tikz thiếu, 89 bản ghi nguồn thay đổi + 2 thiếu so với `evidence/sources.json`, P4-01) vẫn được giữ công khai; chưa rebaseline.
