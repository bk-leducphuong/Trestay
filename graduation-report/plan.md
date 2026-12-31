# Kế hoạch tái cấu trúc và viết lại báo cáo đồ án Trestay

**Tệp đích:** `graduation-report/plan.md`
**Phạm vi:** Biên tập báo cáo đồ án tốt nghiệp; không thay đổi mã nguồn chức năng của hệ thống.
**Trạng thái:** P0–P4 hoàn tất (gồm vòng rà soát P4); P5 là bước tác giả rà soát và xác nhận trước khi nộp.
**Đối tượng độc giả:** Giảng viên hội đồng có nền tảng kỹ thuật, nhưng không nhất thiết chuyên sâu về Software Engineering, Backend, DevOps, xử lý đồng thời hoặc thanh toán phân tán.

> **Mục tiêu quan trọng nhất:** giúp người đọc hiểu được bài toán, lý do lựa chọn giải pháp, cách hệ thống hoạt động và kết quả đạt được trước khi phải đọc các chi tiết triển khai. Đơn giản hóa cách trình bày, không đơn giản hóa giá trị kỹ thuật.

---

## 1. Bối cảnh và căn cứ

### 1.1. Tài liệu tham chiếu

| Tài liệu | Vai trò |
|---|---|
| `Trestay-report-vi(2).pdf` (113 trang) | Bản báo cáo tiếng Việt hiện tại, là căn cứ về nội dung và phạm vi cần giữ. |
| `20225217_NguyenXuanNhan_20252_v2.pdf` (101 trang, Collab-Board) | Tham khảo cách dẫn dắt, cấu trúc trình bày, mã giả, sơ đồ và văn phong; không sao chép câu chữ, hình ảnh, số liệu hoặc nội dung riêng của hệ thống khác. |
| `Trestay-v2-Vietnamese-academic-writing-review.md` | 79 vị trí góp ý văn phong và các cảnh báo kỹ thuật/trình bày từ lần rà soát trước. |
| `Trestay-v2-checklist-comparison.csv` | Đối chiếu 389 góp ý cũ; kết quả khớp chuỗi không phải chứng nhận từng lỗi đã sửa. |
| Nguồn LaTeX, mã nguồn, cấu hình triển khai, kiểm thử và hồ sơ thực nghiệm Trestay | Nguồn xác minh thực tế. Cần tìm đúng đường dẫn và phiên bản trong repository trước khi viết. |

Nếu PDF, LaTeX, mã nguồn và tài liệu thử nghiệm không đồng nhất, ghi rõ phiên bản và phạm vi tương ứng; không âm thầm sửa dữ kiện cũ theo mã nguồn mới. Không coi Collab-Board là khuôn mẫu bắt buộc của HUST hoặc là nguồn bằng chứng về Trestay. Kiểm tra mẫu/quy cách đồ án đang áp dụng trước khi thay đổi bố cục.

### 1.2. Nhận xét từ đối chiếu hai bản PDF

| Phần | Trestay | Collab-Board | Chênh lệch |
|---|---:|---:|---:|
| Bìa, tóm tắt, mục lục, danh mục | 15 | 10 | +5 |
| Chương 1 – Giới thiệu | 4 | 4 | 0 |
| Chương 2 – Khảo sát và phân tích yêu cầu | 18 | 20 | -2 |
| Chương 3 – Nền tảng lý thuyết và công nghệ | 8 | 7 | +1 |
| Chương 4 – Phân tích thiết kế, triển khai, đánh giá | 30 | 39 | -9 |
| Chương 5 – Các giải pháp và đóng góp nổi bật | 16 | 15 | +1 |
| Chương 6 – Kết luận và hướng phát triển | 5 | 3 | +2 |
| Tài liệu tham khảo | 3 | 2 | +1 |
| Phụ lục (Collab-Board chỉ có trang tiêu đề) | 14 | 1 | +13 |
| **Tổng** | **113** | **101** | **+12** |

Trestay có 81 trang nội dung chính, ít hơn 88 trang của Collab-Board. Lượng văn bản trích xuất ước tính cũng ít hơn khoảng 22% (đếm đơn vị chữ/số trong văn bản, không phải số từ tiếng Việt theo ngôn ngữ học). Khó đọc chủ yếu do mật độ khái niệm và lối trình bày, không phải đơn thuần do số trang.

- Trestay: 37 hình, 53 bảng (32 bảng trong sáu chương), 78 đề mục cấp 3.
- Collab-Board: 22 hình, 24 bảng, 47 đề mục cấp 3.
- Trestay dành 5 trang cho mục lục, mỗi danh mục hình/bảng 2 trang; Collab-Board tương ứng 3, 1, 1 trang.
- Hai PDF sử dụng cỡ chữ nội dung gần 13 pt, không có lý do giảm cỡ chữ để ép số trang.
- Trestay trình bày chặt chẽ về ràng buộc dữ liệu, điều kiện giao dịch, đối soát và giới hạn thực nghiệm, nhưng thường đi vào thuật ngữ trước khi độc giả hiểu tình huống.
- Collab-Board đưa bối cảnh và ví dụ cụ thể trước, có các khối thuật toán đầu vào/đầu ra và diễn giải theo bước. Đây là đặc điểm nên học hỏi.

Trong các mục dưới đây, **trang in** là số in ở chân trang PDF Trestay hiện tại (Chương 1–6: trang 1–81, PDF 16–96). Số trang mới sẽ thay đổi sau khi biên dịch; ưu tiên xác định theo tên mục, nhãn LaTeX và nội dung.

## 2. Mục tiêu, nguyên tắc và phạm vi

### 2.1. Mục tiêu đầu ra

- [ ] Một báo cáo tiếng Việt học thuật, mạch lạc, tự nhiên, dễ tiếp cận với giảng viên không chuyên phần mềm.
- [ ] Sáu chương có chức năng rõ ràng, ít trùng lặp, giữ cấu trúc bắt buộc của trường.
- [ ] Các đóng góp kỹ thuật chính được giải thích từ tình huống thực tế, kèm minh họa, thuật toán hoặc sơ đồ thích hợp, bằng chứng và giới hạn.
- [ ] Nội dung, định danh, công thức, dữ kiện, tài liệu tham khảo và phạm vi của từng kết quả được kiểm tra.
- [ ] Mục lục, danh mục bảng/hình, số trang, chú thích, tham chiếu và PDF biên dịch lại không lỗi.
- [ ] Nếu repository duy trì cả bản Việt và Anh: đồng bộ nội dung kỹ thuật, hình, bảng, tham chiếu và số liệu giữa hai bản; ưu tiên biên tập bản Việt trước. Không yêu cầu dịch máy từng câu.

### 2.2. Quy tắc không được vi phạm

1. Giữ nguyên các đóng góp về quản lý số lượng phòng theo ngày, giao dịch SQL, idempotency, xử lý hoàn tiền và phục hồi, payout, ledger, load testing và GitOps.
2. Không đổi bản chất thiết kế, không biến mô phỏng thành giao dịch thật, không biến kiểm thử thành bảo đảm tuyệt đối. Không thêm chức năng, thuật toán, công nghệ, số liệu hoặc kết quả chưa được xác minh.
3. Không làm mất thông tin về kết quả bất lợi, giới hạn luồng quản trị, bộ tích hợp chưa là bước bắt buộc của CI, thử nghiệm cục bộ, dữ liệu P2 thiếu và các điều kiện áp dụng. Chỉ cập nhật khi có bằng chứng mới.
4. Không sửa code nghiệp vụ, cấu hình sản xuất, dữ liệu hay kết quả test để khớp lời văn. Không gọi Stripe thật hoặc chạy tải lên production trong công việc viết lại.
5. Không sao chép phong cách bằng cách lấy nguyên văn từ Collab-Board. Học cấu trúc trình bày và tạo ví dụ riêng của Trestay.
6. Không tối ưu số trang bằng cách giảm phông chữ, lề hoặc loại bỏ những bằng chứng cần thiết. Khoảng 95–105 trang là **mục tiêu tham khảo, không phải điều kiện đạt**. Nếu tăng trang nhưng dễ hiểu hơn và chính xác hơn, ưu tiên chất lượng.
7. Không xóa nguồn hiện có, ghi đè PDF gốc, sửa mẫu trường hoặc push/commit lên remote nếu chưa được yêu cầu. Làm trong phạm vi báo cáo, giữ thay đổi khác của người dùng.

### 2.3. Mô hình đọc theo ba tầng

| Tầng | Người đọc cần nhận được | Cách trình bày |
|---|---|---|
| Đọc lướt | Tính năng, bài toán, giải pháp, đóng góp | Tiêu đề rõ, đoạn mở ngắn, sơ đồ tổng quan, kết luận từng mục. |
| Đọc hiểu | Cơ chế hoạt động, lý do áp dụng, tình huống thất bại | Ví dụ, luồng trước/sau, mã giả, giải thích thuật ngữ và kết quả. |
| Đọc kiểm chứng | Điều kiện kỹ thuật, tính đúng đắn, nguồn và độ tin cậy | Công thức, giao dịch, ràng buộc dữ liệu, số liệu, phạm vi thử nghiệm và phụ lục. |

Độc giả không phải đọc đến phụ lục mới hiểu đóng góp chính. Đồng thời, giảng viên muốn phản biện sâu vẫn truy vết được cơ chế và bằng chứng.

## 3. Chuẩn biên tập chung

### 3.1. Cấu trúc cho một giải pháp kỹ thuật

Ưu tiên mô hình sau, đặc biệt ở Chương 3–5. Các bước có thể trình bày trong 2–3 tiểu mục thay vì tạo 6 tiêu đề mới.

1. **Giới thiệu bài toán:** người dùng/hệ thống cần làm gì; điều gì có thể sai?
2. **Ví dụ:** tình huống nhỏ với dữ liệu dễ hình dung; ghi rõ “ví dụ minh họa” nếu là số liệu giả định.
3. **Phân tích nguyên nhân:** chỉ ra vì sao cách đơn giản chưa đủ; không phê phán công nghệ thay thế nếu chưa có căn cứ.
4. **Giải pháp lựa chọn:** mô tả nguyên lý, lý do áp dụng và đánh đổi.
5. **Triển khai:** trình bày theo luồng thực thi, đầu vào/đầu ra, sơ đồ, mã giả; sau đó mới trình bày công thức/điều kiện.
6. **Kết quả và giới hạn:** kết nối với ca kiểm thử, số liệu và câu hỏi đánh giá. Phân biệt lập luận thiết kế, trạng thái kiểm thử được quan sát, nhận định và giả thuyết.

Ví dụ: “Hai khách đồng thời yêu cầu đặt phòng cuối cùng” → kiểm tra trước khi cập nhật có thể dùng kết quả cũ → câu SQL cập nhật có điều kiện → giao dịch toàn bộ kỳ lưu trú → kết quả thử nghiệm và ngoại lệ trên luồng quản trị.

### 3.2. Văn phong tiếng Việt

- Viết chủ thể → hành động → đối tượng → kết quả/điều kiện. Ưu tiên câu có động từ rõ: “Hệ thống kiểm tra...”, “Tiến trình nền tiếp nhận...”, “Kết quả thử nghiệm cho thấy...”.
- Mỗi đoạn có một ý chính. Tách câu chứa quá nhiều cơ chế hoặc nhiều quan hệ nguyên nhân – kết quả. Không áp dụng cứng số từ; đoạn có 3–5 câu thường đủ để dẫn dắt một ý.
- Từ tiếng Anh ở lần xuất hiện đầu tiên: diễn giải tiếng Việt + thuật ngữ trong ngoặc khi cần. Sau đó dùng thống nhất; giữ nguyên tên riêng, tên công nghệ, định danh code/SQL/API, trạng thái, đơn vị đo.
- Hạn chế dùng lối dịch sát như “đường ghi”, “tồn phòng”, “khóa thuê”, “ảnh triển khai” hoặc “lần nhận”. Dùng “luồng cập nhật dữ liệu”, “số phòng khả dụng/đã đặt/đang giữ”, “quyền xử lý có thời hạn”, “image triển khai”, “khi tiếp nhận tác vụ”.
- Phân biệt “đồ án” (công việc và đóng góp), “hệ thống” (hành vi phần mềm), “báo cáo” (nội dung và bằng chứng).
- Không thêm mở đầu sáo rỗng vào mỗi mục. Chỉ dẫn dắt khi giúp giải thích nhu cầu, nguyên nhân hoặc ý nghĩa.
- Hạn chế lặp liên tục “không thể suy ra”, “trong phạm vi thực nghiệm”, nhưng vẫn giữ cảnh báo cần thiết ở ngay kết luận mà nó giới hạn, sau đó tổng hợp một lần ở 5.4.5/6.2.
- Giữ tính khách quan; không tự khen giải pháp “tối ưu”, “an toàn tuyệt đối”, “hoạt động ổn định ở quy mô lớn” nếu không có đủ dữ liệu.

### 3.3. Bảng thuật ngữ cần thống nhất

| Khái niệm | Cách dùng trong báo cáo |
|---|---|
| Modular monolith | Kiến trúc nguyên khối mô-đun; giải thích chia miền nhưng chung ứng dụng máy chủ/cơ sở dữ liệu. |
| Concurrency / race condition | Xử lý đồng thời / tình huống cạnh tranh; minh họa bằng 2 yêu cầu cùng đọc dữ liệu. |
| Atomic transaction | Giao dịch có tính nguyên tử; hoặc tất cả cập nhật thành công, hoặc tất cả được hoàn tác. |
| Room inventory | Dữ liệu số lượng phòng theo ngày; tách tổng phân bổ, đã đặt, đang giữ, khả dụng. |
| Hold / booking | Bản ghi giữ phòng / đơn đặt phòng; phân biệt thao tác tạm giữ với xác nhận sau chuyển đổi. |
| Idempotency | Tính lũy đẳng; gửi lại cùng thao tác hợp lệ không tạo thêm tác động nghiệp vụ. |
| Webhook | Thông báo HTTP từ nhà cung cấp; xác minh chữ ký, xử lý trùng và đến khác thứ tự. |
| Worker / BullMQ | Tiến trình xử lý nền / hàng đợi tác vụ; giải thích vì sao tách thời điểm xử lý khỏi yêu cầu HTTP. |
| Lease / fencing token | Quyền xử lý có thời hạn / mã bảo vệ quyền xử lý; mô tả điều kiện kiểm tra trước khi ghi, không gọi chung là “khóa thuê”. |
| Reconciliation | Đối soát: đối chiếu số tiền, mã giao dịch và trạng thái giữa các hệ thống; xử lý chênh lệch theo quy tắc. |
| Ledger / payout / transfer | Sổ cái / khoản chi trả chủ cơ sở / giao dịch chuyển tiền vào tài khoản kết nối; không đồng nhất transfer với chi trả ngân hàng. |
| Connection pool | Nhóm kết nối cơ sở dữ liệu. |
| Throughput / p95 | Thông lượng thực tế / phân vị độ trễ thứ 95, nêu đơn vị và ngữ cảnh. |
| Load test / spike / soak | Kiểm thử tải / tải tăng đột ngột / tải duy trì dài; không gọi thử nghiệm ngắn là chứng minh ổn định nhiều giờ. |
| GitOps / CI/CD | Giải thích lần đầu: quản lý trạng thái triển khai bằng Git, tự động hóa kiểm thử/xây dựng/triển khai; mô tả vai trò thực tế của Argo CD. |

Đối chiếu toàn bộ thuật ngữ đã sửa ở các vòng trước, tránh quay lại cách dịch gây khó hiểu.

### 3.4. Mẫu biên tập minh họa (không phải thay thế chuỗi tự động)

**Trước:** “Tính nhất quán của số lượng phòng được duy trì thông qua câu lệnh cập nhật SQL có điều kiện kết hợp với giao dịch cơ sở dữ liệu bao phủ toàn bộ kỳ lưu trú.”

**Sau (cách dẫn dắt):**

> Giả sử khách sạn chỉ còn một phòng nhưng hai khách cùng gửi yêu cầu đặt phòng. Nếu cả hai yêu cầu kiểm tra số phòng lúc chưa có cập nhật nào, chúng có thể cùng nhận kết quả còn phòng. Nếu hệ thống sau đó cập nhật số lượng mà không kiểm tra lại, số phòng được phân bổ có thể vượt khả năng cung cấp.
>
> Để xử lý trường hợp này, Trestay kiểm tra điều kiện còn đủ phòng ngay trong câu lệnh cập nhật SQL. Chỉ yêu cầu đáp ứng điều kiện mới được giữ phòng. Với kỳ lưu trú nhiều ngày, các thao tác cập nhật được thực hiện trong cùng một giao dịch; nếu bất kỳ ngày nào không đủ phòng, giao dịch được hoàn tác.

Sau đoạn này, giữ công thức, mã giả, giải thích số bản ghi cập nhật và kết quả kiểm thử ở mục chính. Không biến tình huống minh họa thành dữ liệu đo.

**Ví dụ mã giả ở Chương 5 (phải đối chiếu code trước khi đưa vào LaTeX):**

```text
Đầu vào: loại phòng, kỳ lưu trú, số phòng yêu cầu q
Đầu ra: bản ghi giữ phòng hoặc lỗi không đủ phòng

Bắt đầu giao dịch
    Kiểm tra dữ liệu đầu vào theo quy tắc nghiệp vụ
    Duyệt các loại phòng và ngày theo thứ tự quy định
        UPDATE có điều kiện đủ số phòng khả dụng và trạng thái mở
        Nếu số bản ghi cập nhật không đúng kỳ vọng:
            Hoàn tác toàn bộ giao dịch; trả lỗi
    Ghi bản ghi giữ phòng và chi tiết giữ phòng
Xác nhận giao dịch
Trả kết quả
```

Thứ tự gọi hàm, quản lý giao dịch và các kiểm tra cần khớp triển khai. Mã giả không phải code thực thi; nếu đơn giản hóa phải nói rõ.

## 4. Thiết kế lại nội dung sáu chương

### 4.1. Phần mở đầu

| Mục | Công việc |
|---|---|
| Bìa | Kiểm tra họ tên, mã sinh viên, email chính thức, tên đề tài, giảng viên, chương trình/khoa/trường và mẫu bìa. Thay email minh họa trên cả hai bìa sau khi tác giả xác nhận; không tự đoán. |
| Tóm tắt | 4 đoạn: vấn đề nghiệp vụ → mục tiêu/sản phẩm → giải pháp kỹ thuật chính → kết quả và giới hạn. Giảm mật độ thuật ngữ, tránh lặp “hệ thống”. |
| Abstract | Giữ nếu mẫu trường hoặc quy trình hai bản yêu cầu; đồng bộ nghĩa với tóm tắt tiếng Việt. |
| Mục lục | Gộp đề mục ít nội dung/chồng nghĩa; chỉ giảm độ sâu mục lục nếu mẫu cho phép. Đừng xóa nhãn cần liên kết. |
| Danh mục hình/bảng | Chú thích ngắn và chính xác; dùng caption ngắn riêng nếu LaTeX hỗ trợ, vẫn giữ caption đầy đủ nơi hình/bảng xuất hiện. |
| Thuật ngữ | Chỉ thuật ngữ cần dùng, giải thích ngắn; kiểm tra các thuật ngữ trên toàn văn. |

**Tiêu chí:** vừa đọc tóm tắt, người không biết Trestay mô tả được ba nhóm người dùng, hai rủi ro chính và kết quả nổi bật.

### 4.2. Chương 1 – Giới thiệu đề tài (trang in 1–4)

**Mục đích:** giúp hội đồng hiểu tại sao đề tài có ý nghĩa, phạm vi triển khai và cách đánh giá đóng góp mà không cần biết MySQL, Redis, Stripe.

| Mục hiện tại | Phương án |
|---|---|
| 1.1 Đặt vấn đề; 1.1.1–1.1.2 | Bắt đầu từ quy trình khách tìm phòng, xác nhận và thanh toán; quản trị cơ sở quản lý phòng; nền tảng phối hợp và kiểm soát giao dịch. Sau đó nêu tình huống phòng cuối cùng, hủy/hoàn tiền bị mất phản hồi. |
| 1.2 Mục tiêu và phạm vi | Liệt kê nhóm người dùng, chức năng cốt lõi, chức năng bổ trợ, những gì không thuộc phạm vi đánh giá. Phân biệt mục tiêu nghiệp vụ và kỹ thuật. |
| 1.3 Định hướng giải pháp và đóng góp | Mỗi đóng góp 1–2 câu: bài toán → cơ chế → loại bằng chứng. Giải thích ngắn kiến trúc, không lặp Chương 3. |
| 1.4 Bố cục | 1 đoạn ngắn, giữ bố cục 6 chương. |

- [ ] Thêm sơ đồ bối cảnh nhỏ nếu có thể tái sử dụng hình 4.1 hoặc dẫn tới hình đó; không thêm hình trùng.
- [ ] Giữ các câu hỏi đánh giá RQ1–RQ3 đúng với bản hiện tại; giải thích bằng ngôn ngữ dễ hiểu, không tự đổi phạm vi.
- [ ] Không đưa chi tiết locking, fencing hoặc thông số k6 vào phần mở đầu.

**Mục tiêu đề xuất:** khoảng 3–4 trang; người đọc giải thích được “Trestay giải quyết vấn đề gì và có gì đáng đánh giá?”.

### 4.3. Chương 2 – Khảo sát và phân tích yêu cầu (trang in 5–22)

**Mục đích:** xác định nghiệp vụ, vai trò và hành vi mong đợi, không thay thế phần thiết kế.

| Nhóm mục | Công việc |
|---|---|
| 2.1 Khảo sát hiện trạng | Dẫn dắt Booking.com/Airbnb theo phạm vi công khai; giữ bảng so sánh có nguồn. Chỉ rõ nhu cầu Trestay, không đánh giá chất lượng hoặc quy mô đối thủ khi không có bằng chứng. |
| 2.2.1 Tổng quan chức năng | Sơ đồ ba tác nhân và chức năng. Giải thích bằng một câu chuyện đặt phòng xuyên suốt. |
| 2.2.2–2.2.6 Phân rã ca sử dụng | Giữ chức năng và quyền quan trọng; đặt nhiều sơ đồ nhỏ hợp lý trên cùng trang hoặc gộp chức năng liên quan nếu vẫn đọc được. Không lặp văn bản mô tả cùng nội dung trong sơ đồ và bảng. |
| 2.2.7 Quy trình đặt phòng | Sơ đồ hoạt động có các nhánh đủ/thiếu phòng, báo giá đổi, trả trước/trả tại cơ sở theo thực tế; hủy/hoàn tiền dẫn sang ca sử dụng tương ứng. |
| 2.2.8 Yêu cầu bổ trợ | Bảng ngắn các chức năng bổ trợ và mã FR, tránh kể tất cả API. |
| 2.3 UC-01–UC-06 | Thống nhất mẫu: tác nhân, mục tiêu, tiền điều kiện/điều kiện trước, luồng thành công, ngoại lệ, điều kiện sau. Viết từ góc nhìn người dùng trước, để khóa/giao dịch cho Chương 4–5. |
| 2.4 NFR | Nêu yêu cầu đo được và cách kiểm chứng. Giữ mã NFR và truy vết; tách yêu cầu khỏi kết quả đã đạt. |

- [ ] Rà từng sơ đồ Use Case trang 8–14: bỏ khoảng trống dư, liên kết caption–văn bản, đảm bảo không thu quá nhỏ. Kiểm tra UML actor, phạm vi và quan hệ theo mẫu trường; không biến use case thành sơ đồ thứ tự thao tác.
- [ ] Một ví dụ phân biệt: tìm thấy phòng trên trang tìm kiếm chưa phải cam kết giữ phòng; giá/điều khoản có thể thay đổi trước khi xác nhận.
- [ ] Nêu trường hợp ngoại lệ nghiệp vụ rõ ràng: hết phòng, giữ phòng hết hạn, thanh toán chưa xác định, báo giá hủy hết hạn, không có quyền xử lý.
- [ ] Bảo toàn FR, NFR, UC và quan hệ với test case; nếu thay số thứ tự phải cập nhật mọi tham chiếu.

**Mục tiêu đề xuất:** 15–18 trang; người đọc phân biệt được mục đích nghiệp vụ với phương án triển khai.

### 4.4. Chương 3 – Nền tảng lý thuyết và công nghệ (trang in 23–30)

**Mục đích:** dạy các khái niệm cần thiết ở mức vừa đủ để hiểu Chương 4–5.

| Mục | Cách trình bày mới |
|---|---|
| 3.1 Modular monolith | Ví dụ một đơn đặt phòng cần phối hợp mô-đun đặt phòng, phân bổ và thanh toán. Sơ đồ chung cơ sở dữ liệu, giải thích ưu/nhược so với microservices; giữ sự khác biệt giữa ranh giới mô-đun và tiến trình triển khai. |
| 3.2 Transaction / concurrency | Ví dụ hai khách cùng giữ phòng cuối; sau đó giới thiệu nguyên tử, đồng thời, khóa và trật tự cập nhật. Không lặp công thức đầy đủ của Chương 5. |
| 3.3 Idempotency | Ví dụ nút xác nhận được gửi hai lần do trình duyệt mất phản hồi. Giải thích cùng khóa/cùng nội dung, cùng khóa/khác nội dung, kết quả đã lưu và trạng thái đang xử lý; không đồng nhất với exactly-once. |
| 3.4 Xử lý bất đồng bộ / phục hồi / đối soát | Tình huống trả kết quả từ xa chưa xác định; giải thích MySQL lưu trạng thái, Redis/BullMQ kích hoạt tác vụ, quyền xử lý có thời hạn, retry và đối soát. Chi tiết tài chính tại 5.2. |
| 3.5 Sổ cái | Giải thích tại sao bảng trạng thái thanh toán chưa đủ để biết tiền thuộc ai; ví dụ số tiền giả định, phân bổ nghĩa vụ, tổng ghi Nợ/Có bằng nhau. |
| 3.6 Đánh giá tải | Minh họa bảng tốc độ mục tiêu, thông lượng, p95, lỗi, lượt lặp bị bỏ, dữ liệu môi trường. Giải thích “đạt” theo ngưỡng, không phải năng lực tối đa. |
| 3.7 Công nghệ | Bảng vai trò, lý do chọn và phương án thay thế. Chỉ giải thích công nghệ ảnh hưởng đến thiết kế, không viết như sách hướng dẫn thư viện. |

- [ ] Đặt khái niệm tiếng Anh ở lần đầu; nêu ví dụ trước định nghĩa hoặc ngay sau định nghĩa.
- [ ] Chuyển phần mô tả riêng của Trestay (điều kiện SQL, thời hạn, trạng thái, kiểm tra tài chính) về Chương 4–5 nếu trùng.
- [ ] Gộp các tiểu mục rất ngắn; khắc phục trang in 30 chỉ có ba dòng ở bản hiện tại.

**Mục tiêu đề xuất:** 7–9 trang; giảng viên có đủ ngữ cảnh để đọc Chương 5. Không ép giảm nếu ví dụ cần thêm trang.

### 4.5. Chương 4 – Phân tích thiết kế, triển khai và đánh giá (trang in 31–60)

**Mục đích:** trả lời hệ thống được tổ chức ra sao, dữ liệu ở đâu, các thành phần phối hợp như thế nào và đã kiểm thử/triển khai đến mức nào.

| Mục | Công việc chi tiết |
|---|---|
| 4.1 Kiến trúc | Bắt đầu bằng Hình 4.1: 3 ứng dụng, API, worker, MySQL, Redis/BullMQ, Keycloak, Stripe, lưu trữ đối tượng. Thêm legenda/nhãn giao thức hoặc trách nhiệm, mô tả một luồng end-to-end. Sau đó zoom vào mô-đun và lớp xử lý; giải thích ranh giới gọi hàm/giao dịch. |
| 4.2.1–4.2.7 Mô hình dữ liệu | Giải thích bằng ví dụ cụ thể: một khách sạn, loại phòng, số lượng theo ngày, hold, booking, transaction, refund, payout, ledger; trình bày ERD trọng tâm và quan hệ theo nghiệp vụ. Chi tiết trường dữ liệu để phụ lục. |
| 4.2.8 Ràng buộc và chỉ mục | Chọn ràng buộc ảnh hưởng trực tiếp đến tính duy nhất hoặc truy vấn. Giải thích “vì sao cần” bằng ví dụ. Không biến chỉ mục thành bằng chứng bảo đảm nghiệp vụ. |
| 4.2.9 Các luồng chính | Mỗi luồng: người dùng → API → mô-đun → cơ sở dữ liệu/nhà cung cấp → phản hồi. Giữ xác thực/phân quyền, tìm kiếm/xếp hạng, giữ phòng/đặt phòng, thanh toán, hủy/hoàn, chi trả. Thiết kế chi tiết ở đây, phân tích tính đúng đắn ở Chương 5. |
| 4.2.10 Chức năng bổ trợ | Khuyến mại, thông báo/hội thoại, phân tích dữ liệu, media: mô tả vai trò và liên hệ với luồng chính; tránh phân tích toàn bộ API không trọng tâm. |
| 4.2.11 Thiết kế trạng thái | Phân biệt trạng thái trình bày UI với trạng thái nghiệp vụ do server quản lý; một ví dụ mất phản hồi/refresh trang. |
| 4.3 Xây dựng ứng dụng | Thư viện và quy mô mã nguồn trong bảng ngắn, ghi ngày/phiên bản. Các UI screenshot kèm mục đích, highlight vùng quan trọng nếu cần; gom ảnh cùng luồng nhưng vẫn đọc rõ. Không coi số dòng code là chất lượng. |
| 4.4 Kiểm thử | Nêu phương pháp và môi trường trước kết quả. Bảng tổng hợp unit/integration + nhóm ca kiểm thử theo rủi ro; giữ mã TC và truy vết, kết quả thất bại/bỏ qua và CI chưa bật tích hợp. |
| 4.5 Triển khai và vận hành | Minh họa CI → image → Git manifest → Argo CD → k3s; vai trò Cloudflare, lưu trữ, quan sát. Giải thích probe, tài nguyên chia sẻ và giới hạn môi trường. Phân biệt cấu hình mong muốn với trạng thái production đã xác minh. |

**Sơ đồ cần ưu tiên:** ngữ cảnh toàn hệ thống, quan hệ dữ liệu booking/hold/inventory, sequence giữ phòng, sequence xác thực, state machine booking/hold, hoàn tiền, payout, GitOps. Xem mục 5 về kế hoạch hình.

- [ ] Mỗi sơ đồ có lời dẫn trước và đoạn giải thích ý nghĩa sau; không liệt kê lại mọi hộp/mũi tên.
- [ ] Sửa Bảng 4.5 trang 49 và Bảng 4.8 trang 58 đang chen giữa câu; bố trí sau đoạn hoàn chỉnh.
- [ ] Khi nói tách API/worker, chỉ khẳng định tác vụ chạy ngoài luồng HTTP trực tiếp; vẫn có thể ảnh hưởng gián tiếp khi dùng chung tài nguyên.
- [ ] Giải thích khóa phiên bản các *phụ thuộc* bằng tệp khóa Yarn; không gọi đó là khóa phiên bản ứng dụng.
- [ ] Không bổ sung code graph hoặc lớp/module chưa đối chiếu mã nguồn.

**Mục tiêu đề xuất:** 28–31 trang; theo dõi được ít nhất một hành trình nghiệp vụ xuyên frontend, API, database và tác vụ nền.

### 4.6. Chương 5 – Các giải pháp và đóng góp nổi bật (trang in 61–76)

**Đây là chương quan trọng nhất cần viết lại phong cách.** Mỗi chủ đề theo “bài toán → ví dụ và nguyên nhân → cơ chế → thuật toán/sơ đồ → kết quả → giới hạn”. Giữ những công thức và bằng chứng thực nghiệm cần thiết, không chuyển toàn bộ sang phụ lục hoặc tóm tắt một cách mất ý.

#### 5.1. Bảo toàn số lượng phòng khi truy cập đồng thời

- [ ] Mở bằng ví dụ hai yêu cầu, một phòng còn lại. Dùng bảng thứ tự thời gian so sánh cách kiểm tra rồi cập nhật với cập nhật có điều kiện.
- [ ] Giải thích số lượng phòng theo loại phòng/ngày với công thức `booked + held <= total`; định nghĩa từng biến trước khi trình bày.
- [ ] Giải thích `UPDATE ... WHERE available >= q` bằng lời, pseudocode truy cập dữ liệu và số bản ghi cập nhật. Chỉ ghi câu SQL thực tế hoặc rút gọn có ghi chú, đối chiếu code.
- [ ] Minh họa kỳ 3 đêm có một đêm hết phòng: giao dịch toàn kỳ phải rollback, không giữ một phần.
- [ ] Nêu quy tắc giải phóng/chuyển hold và khóa; kiểm tra phạm vi giao dịch và thứ tự khóa trước khi khẳng định.
- [ ] Giữ Bảng 5.2, kết quả tích hợp và lập luận bảo toàn bất biến. Đọc kết quả qua số lượng cập nhật và kiểm tra trạng thái, không chỉ mã HTTP.
- [ ] Nêu giới hạn quản trị giảm số phòng phân bổ chưa xét cả held nếu chưa khắc phục; không khẳng định mọi luồng đã chống oversell. Phép kiểm tra held cần xác minh là tổng *số lượng* phòng trong hold phù hợp theo ngày/loại, không mặc định đếm bản ghi.

#### 5.2. Phục hồi giao dịch tài chính khi thử lại

- [ ] Tình huống mở đầu: Stripe thực hiện hoàn tiền nhưng API bị timeout; hệ thống không biết giao dịch đã thành công hay chưa. Hủy đơn và tiến độ hoàn tiền là hai trạng thái khác nhau.
- [ ] Vẽ sequence diagram gồm API, MySQL, worker, nhà cung cấp, webhook/đối soát. Trên sơ đồ ghi rõ giao dịch DB, cuộc gọi từ xa ngoài giao dịch, trường hợp mất phản hồi và đường phục hồi.
- [ ] Giải thích bản ghi nghĩa vụ được lưu trước; hàng đợi là cơ chế kích hoạt, không là nguồn duy nhất quyết định trạng thái. Nêu webhook duplicate/out-of-order và khóa nghiệp vụ.
- [ ] Giải thích khóa lũy đẳng, quyền xử lý có thời hạn, fencing token bằng ví dụ 2 worker và tiến trình cũ phản hồi muộn.
- [ ] Trình bày dò đối tượng tại nhà cung cấp theo mã/metadata, kiểm tra số tiền, tiền tệ, định danh; nêu điều kiện thử lại hoặc đưa vào xem xét thủ công. Không suy diễn đối soát luôn là poll liên tục; kiểm tra code để mô tả scheduler/trigger thực tế.
- [ ] Giữ thời hạn retry, ngưỡng phát lại an toàn và số lần thử chính xác theo phiên bản được dẫn; ví dụ báo cáo hiện ghi 23 giờ, không tự thay bằng 24 giờ hoặc con số mới.
- [ ] Giữ các ca mô phỏng mất phản hồi, webhook lặp, gián đoạn worker, bằng chứng net effect và ledger nếu có. Phân biệt bộ mô phỏng với Stripe thật.

#### 5.3. Bảo toàn nghĩa vụ chi trả và sổ cái

- [ ] Dùng ví dụ giả định khách trả 100 USD, mô tả một phần nghĩa vụ chủ cơ sở và phí nền tảng theo chính sách giả định; phân biệt dữ liệu minh họa với bảng thực nghiệm. Chọn số sao cho bút toán cân bằng, xác minh cách quy đổi minor units và quy tắc làm tròn.
- [ ] Vẽ luồng tiền và quan hệ booking → payout_item → payout → transfer. Giải thích tại sao cần phân bổ duy nhất một booking, vì sao phải kiểm tra tiền/phạm vi khách sạn và các nghĩa vụ hoàn tiền.
- [ ] Minh họa cạnh tranh giữa hoàn tiền và chi trả trên cùng số dư. Trình bày thứ tự khóa, điều kiện, ranh giới giao dịch tương ứng theo code.
- [ ] Giải thích sổ cái bằng bảng các nhóm bút toán thanh toán, hoàn tiền, chi trả; tổng Nợ = tổng Có, có định danh nguồn và khóa lũy đẳng.
- [ ] Phân biệt trạng thái `paid` nội bộ/chuyển sang tài khoản kết nối với tiền vào tài khoản ngân hàng; không gọi kết quả mô phỏng là đã chi trả thật.
- [ ] Giữ kết quả ở phạm vi thành phần và danh sách các tình huống chưa thử nghiệm.

#### 5.4. Đánh giá tải và giới hạn mở rộng

- [ ] Mở bằng câu hỏi dễ hiểu: hệ thống phục vụ được bao nhiêu yêu cầu dưới cấu hình thử nghiệm và điều kiện đánh giá? Khi nào tăng tài nguyên giúp hoặc không giúp?
- [ ] Giải thích workload, tốc độ mục tiêu, thông lượng thực tế, p50/p95/p99, lỗi, lượt lặp bị bỏ; giải thích vì sao một metric không đủ.
- [ ] Đọc dữ liệu theo thứ tự: cấu hình/môi trường → baseline → ma trận cục bộ → các thử nghiệm VM/hồi phục/tải đỉnh đã lưu → giới hạn và khả năng tái lập.
- [ ] Dùng đồ thị với đơn vị, mức tải mục tiêu và thông lượng thực tế trên cùng trục khi so sánh; không bỏ lần chạy thất bại, không lấy kết quả tốt nhất đại diện cho cả nhóm, không tự tạo số liệu.
- [ ] Giữ phát hiện về tài nguyên chia sẻ MySQL, số kết nối, số bản sao API và phạm vi nguồn thứ cấp. Không tuyên bố năng lực production/HA hoặc SLA từ dữ liệu cục bộ/ngắn.
- [ ] Kiểm tra Bảng 5.6: văn bản ghi 5.157 yêu cầu, tổng 5 nhóm mẫu bằng 5.156. Đối chiếu JSON gốc k6 và giải thích nếu thiếu nhãn/endpoint khác; không tự sửa số cho khớp.
- [ ] Bảng 5.7: mức 30 yêu cầu/giây được thực hiện tổng cộng ba lần; không viết như thể có một lần gốc và ba lần lặp nếu dữ liệu chỉ có ba lần.
- [ ] Tổng hợp giới hạn ở 5.4.5 (mã nguồn chưa commit, image/lược đồ, fixture, mức tải, điều kiện thiếu, P2 thiếu raw data, thử nghiệm mô phỏng). Phải giữ các điều kiện trực tiếp ở kết luận liên quan.

**Mẫu cấu trúc mới gợi ý:** 5.1–5.4 giữ tên và trọng tâm; mỗi mục có tối đa ba hoặc bốn tiểu mục rõ như “Bài toán”, “Giải pháp và triển khai”, “Kết quả và giới hạn”. Chỉ chia tiếp khi có lý do tra cứu.

**Mục tiêu đề xuất:** 15–20 trang, ưu tiên dễ hiểu và bằng chứng đầy đủ thay vì cắt nội dung để đạt chỉ tiêu trang.

### 4.7. Chương 6 – Kết luận và hướng phát triển (trang in 77–81)

- [ ] 6.1 Tổng hợp sản phẩm và các đóng góp: trả lời RQ1–RQ3 bằng kết luận ngắn + loại bằng chứng + phạm vi; dùng Bảng 6.1 thay việc lặp toàn bộ Chương 5.
- [ ] Giữ phần đối chiếu sản phẩm trong phạm vi chức năng; nếu trùng bảng Chương 2, rút gọn và dẫn chiếu.
- [ ] 6.2 Nêu hạn chế rõ và trung thực: quy tắc luồng quản trị, thử nghiệm tích hợp/CI/migration, tiền tệ, load test, Stripe mô phỏng, production/HA, khả năng tái lập, dữ liệu nguồn. Không biến mục chưa làm thành đã làm.
- [ ] 6.3 Sắp xếp hướng phát triển theo mức độ: củng cố tính đúng đắn → bao phủ kiểm thử và vận hành → đánh giá mở rộng và chức năng mới. Mỗi hướng gắn với hạn chế đã nêu.
- [ ] Khắc phục trang in 81 chỉ còn hai dòng bằng chỉnh đoạn và float, không thu font.

**Mục tiêu đề xuất:** 3–4 trang; người đọc hiểu được phần nào đã đạt, phần nào chưa và công việc tiếp theo.

### 4.8. Tài liệu tham khảo và phụ lục (trang in 82–98)

- [ ] Giữ citation cho mỗi kết luận bên ngoài và các nguồn bằng chứng nội bộ. Kiểm tra đường dẫn, phiên bản, commit/tên tệp/ngày truy cập tương ứng; không tự tạo tài liệu tham khảo.
- [ ] Phụ lục A: giữ đặc tả API trọng tâm, ma trận truy cập, chuyển trạng thái. Không sao chép toàn bộ API từ code.
- [ ] Phụ lục B: từ điển dữ liệu có chọn lọc, ưu tiên room_inventory, hold, booking, transaction, refund, webhook receipt, payout, payout_item, ledger. Nêu ý nghĩa, ràng buộc cốt lõi; không lặp các trường thông thường nếu không ảnh hưởng đến lập luận. Giữ trường quan trọng cho truy vết; chuyển phần đầy đủ ra tài liệu kỹ thuật bổ sung chỉ khi yêu cầu của trường cho phép.
- [ ] Phụ lục C: giữ thông tin tái lập, lệnh, phiên bản, mã định danh/băm kết quả và nguồn dữ liệu. Không đưa khóa bí mật, token, tệp .env, dữ liệu nhạy cảm.
- [ ] Bảng A.2 trang 86 và Bảng C.1 trang 96: ngắt URL/endpoint tại dấu phân cách và ngắt lệnh tại khoảng trắng, tránh cắt giữa từ như `str/ipe` hoặc `test:unit`. Kiểm tra copy được lệnh.
- [ ] Không xóa phụ lục chỉ vì Collab-Board không có nội dung phụ lục; chỉ tinh gọn các thông tin thực sự lặp hoặc không phục vụ mục tiêu.

## 5. Kế hoạch hình vẽ và mã giả

Ưu tiên **tái sử dụng hoặc thiết kế lại hình hiện có**, thay thế đoạn mô tả lặp, không đơn thuần thêm số lượng hình để tăng trực quan. Mỗi hình cần trả lời một câu hỏi cụ thể, có caption/label duy nhất, legend khi cần và đọc được khi in A4 đen trắng.

| ID kế hoạch | Vị trí | Hình/thuật toán | Mục tiêu | Xử lý |
|---|---|---|---|---|
| VIS-01 | 2.2 | Use Case ba tác nhân | Ai sử dụng chức năng gì? | Giữ, tối ưu bố cục Hình 2.1–2.6. |
| VIS-02 | 2.2 | Activity quy trình đặt phòng | Hành trình người dùng và các nhánh nghiệp vụ chính | Tinh gọn Hình 2.7; không sao chép sequence kỹ thuật. |
| VIS-03 | 4.1 | Sơ đồ kiến trúc tổng quan | Ba ứng dụng, API/worker, thành phần lưu trữ và dịch vụ bên ngoài liên kết thế nào? | Cải thiện Hình 4.1–4.2, nhãn mũi tên và ranh giới. |
| VIS-04 | 4.2 | ERD theo nhóm nghiệp vụ | Những thực thể cốt lõi liên hệ ra sao? | Giữ nhóm Hình 4.4–4.9; rà số lượng đường nối, PK/FK. |
| VIS-05 | 4.2 | Sequence tìm kiếm | Từ tiêu chí tìm kiếm → khách sạn ứng viên → phòng phù hợp → xếp hạng | Bổ sung nếu cần, dựa trên code thật; không suy diễn Elasticsearch là nguồn quyết định phân bổ. |
| VIS-06 | 4.2 | Sequence hold/create booking | Ứng dụng, dữ liệu và giao dịch phối hợp ra sao? | Tái sử dụng Hình 4.11; thêm nhánh lỗi. |
| VIS-07 | 4.2 | State machine hold/booking/refund/payout | Khi nào trạng thái được chuyển và nguồn xác nhận là ai? | Rà Hình 4.12–4.13, chỉ thêm sơ đồ trạng thái thiếu thiết yếu; không dùng các trạng thái tự tạo. |
| VIS-08 | 5.1 | Timeline cạnh tranh & mã giả UPDATE | Tại sao không được kiểm tra rồi ghi? | Tinh chỉnh bảng 5.1/5.2; thêm mã giả gọn, minh họa rollback nhiều ngày. |
| VIS-09 | 5.2 | Sequence bình thường và mất phản hồi | Điều gì xảy ra khi bên ngoài đã xử lý nhưng MySQL chưa ghi nhận? | Cải thiện hình ca mất phản hồi hiện có; đánh dấu commit, đối soát, retry/xem xét thủ công. |
| VIS-10 | 5.3 | Data flow tiền và bảng ledger | Từ thanh toán/hoàn tiền đến nghĩa vụ, phân bổ và chuyển tiền | Tận dụng hình và Bảng 5.5, cân bằng bút toán minh họa. |
| VIS-11 | 5.4 | Biểu đồ tải | Phân biệt tốc độ mục tiêu, throughput và p95/lượt lỗi | Tận dụng dữ liệu có nguồn, nhãn đơn vị, toàn bộ lần thử cần thiết. |
| VIS-12 | 4.5 | GitOps deployment flow | Git thay đổi cấu hình, Argo CD đồng bộ và đường truy cập/quan sát | Cải thiện Hình 4.25; chú thích trạng thái mong muốn, không chứng nhận production. |
| VIS-13 | 4.3 | Hành trình giao diện | Khách tìm phòng → chọn → xác nhận → hủy; quản trị quản lý phòng và tài chính | Chọn ảnh hiện có, crop chỉ khi vẫn đủ ngữ cảnh, bảo vệ thông tin cá nhân, không tạo ảnh giả sản phẩm. |

**Chuẩn mã giả:** tiêu đề, đầu vào, đầu ra, bước xử lý, nhánh lỗi, ranh giới giao dịch. Dùng gói LaTeX đã có hoặc tương thích; ưu tiên định dạng có thể đọc và sao chép, không nhúng ảnh code khi có thể trình bày trực tiếp.

**Chuẩn sơ đồ:** mỗi sơ đồ có 1 mục đích; mũi tên có hướng và ý nghĩa, trạng thái/thông điệp đúng code, ký hiệu lỗi/quay lại rõ. Không đưa toàn bộ cây gọi hàm của một monorepo vào báo cáo; nếu cần code graph chi tiết, để tài liệu kỹ thuật bổ sung. Không để hình chỉ có vài ô nhưng chiếm gần cả trang.

## 6. Ma trận chống trùng lặp giữa các chương

| Chủ đề | Chương 2 | Chương 3 | Chương 4 | Chương 5 | Chương 6 |
|---|---|---|---|---|---|
| Đặt phòng đồng thời | Yêu cầu không vượt số phòng | Nguyên lý giao dịch/cạnh tranh | Luồng hold/booking và dữ liệu | Điều kiện SQL, lập luận, kiểm thử | Kết luận + giới hạn |
| Hoàn tiền | Quyền hủy và theo dõi trạng thái | Lũy đẳng, retry, đối soát | Bản ghi và luồng worker | Mất phản hồi, phục hồi, thực nghiệm | Kết luận + việc chưa kiểm |
| Chi trả và sổ cái | Nghĩa vụ thanh toán cho chủ cơ sở | Khái niệm sổ cái | Quan hệ payout/ledger/booking | Cạnh tranh số dư, bút toán, kiểm thử | Kết luận + giới hạn |
| Hiệu năng | NFR và tiêu chí | Khái niệm metric | Môi trường/quan sát | Dữ liệu tải, phân tích, giới hạn | Hướng phát triển |
| Kiến trúc | Phạm vi chức năng | Lý do chọn và đánh đổi | Cấu trúc và triển khai | Chỉ nhắc khi tác động đến giải pháp | Tóm tắt |

Khi hai mục cùng nội dung, giữ ở vị trí làm rõ trách nhiệm chương nhất; mục còn lại dùng 1–2 câu dẫn chiếu. Không bỏ các điều kiện cần thiết ở cạnh bằng chứng hoặc kết luận.

## 7. Kế hoạch thực thi cho Codex

### P0 – Khảo sát nguồn và đóng băng căn cứ

- [ ] Tìm chính xác thư mục `graduation-report/`, đọc AGENTS.md ở các cấp, README, Makefile/script build, tệp chính LaTeX, các tệp chương/thư mục hình, .bib, macros/template. Không giả định tên tệp .tex.
- [ ] Kiểm tra working tree và Git diff trước khi sửa; không ghi đè thay đổi của tác giả. Tạo bản baseline hoặc nhánh làm việc cục bộ nếu phù hợp quy trình.
- [ ] Xác định bản PDF và nguồn LaTeX thực sự đang tương ứng. Biên dịch baseline bằng lệnh repository (PDF hiện nêu XeLaTeX); lưu số trang, log và danh mục hình/bảng. Nếu không biên dịch được, ghi blocker trước khi chỉnh.
- [ ] Lập bảng ánh xạ chương/mục → đường dẫn file thật → nhãn LaTeX → file hình/bảng → nguồn bằng chứng. Kiểm tra các góp ý từ review v2 và cập nhật vị trí theo nội dung.
- [ ] Lập bản đồ tuyên bố kỹ thuật cần giữ với tham chiếu mã nguồn/test/config/hồ sơ thực nghiệm, trạng thái xác minh. Các điểm chưa kiểm chứng gắn TODO tác giả xác nhận.
- [ ] Đối chiếu template HUST, tiêu chí của giảng viên và yêu cầu hai bản ngôn ngữ. Không tự đặt giới hạn số trang cứng.

**Đầu ra:** baseline, bản đồ file/bằng chứng, danh sách điểm chưa xác nhận và kế hoạch chỉnh sửa theo tệp cụ thể. Chưa viết lại toàn bộ.

### P1 – Thử nghiệm phong cách (pilot)

- [ ] Chọn 1.1 và 5.1 để viết lại trước: phần dẫn dắt và một đóng góp kỹ thuật có ví dụ, mã giả, lập luận và kết quả.
- [ ] Giữ số liệu, công thức, giới hạn và label; biên dịch để so sánh cách đọc, số trang và chất lượng hình.
- [ ] Đối chiếu style với Collab-Board, không lấy nguyên văn. Kiểm tra bằng 3 câu hỏi của độc giả: vấn đề là gì, vì sao cách cũ sai, giải pháp bảo đảm gì trong điều kiện nào?
- [ ] Trình bày đoạn trước/sau cho Phương xem. Nếu giọng văn hoặc độ sâu chưa phù hợp, chỉnh chuẩn biên tập trước khi áp dụng toàn báo cáo.

**Điểm kiểm tra:** tác giả chấp nhận hướng viết thử hoặc có phản hồi đủ để áp dụng. Không coi mẫu thử là hoàn thành cả báo cáo.

### P2 – Tái cấu trúc nội dung chính

- [ ] Biên tập Chương 1, 2, 3 theo thứ tự, đồng bộ thuật ngữ và mã yêu cầu.
- [ ] Biên tập Chương 4: kiến trúc → dữ liệu → luồng → kiểm thử/triển khai. Tái sử dụng/sửa hình có ích.
- [ ] Biên tập Chương 5: hoàn thành 5.1 trước → 5.2 → 5.3 → 5.4, giữ evidence matrix và phạm vi kết luận.
- [ ] Biên tập Chương 6 sau khi các đóng góp/bằng chứng ổn định.
- [ ] Sau mỗi chương: đối chiếu diff với baseline, chạy build nếu có thể, kiểm tra tham chiếu và tóm tắt thay đổi. Không sửa hàng loạt toàn bộ report rồi mới kiểm tra.

**Đầu ra:** nguồn LaTeX đã biên tập, PDF kiểm tra từng giai đoạn và danh sách thay đổi/bằng chứng.

### P3 – Hình vẽ, phụ lục, thuật ngữ và trình bày

- [ ] Hoàn thành VIS-01–13 theo mức cần thiết và dữ liệu thật. Sửa nguồn hình có thể tái tạo; tránh sửa hình trực tiếp nếu có mã nguồn diagram.
- [ ] Đồng bộ bảng/figure caption, mục lục, danh mục từ viết tắt, thông tin bìa/tóm tắt, tài liệu tham khảo.
- [ ] Gộp những đề mục/đoạn lặp; tinh gọn phụ lục theo mục tiêu và quy định.
- [ ] Sửa các lỗi bố cục đã thấy: trang ít dòng, float chen giữa câu, bảng quá hẹp, URL/lệnh bị chia giữa từ.
- [ ] Nếu có bản Anh: đồng bộ thay đổi nghĩa, bảng/hình, số liệu và tài liệu tham khảo; không dịch cứng văn phong Việt sang Anh.

**Đầu ra:** bộ tài liệu nhất quán về ngôn ngữ, hình ảnh và cấu trúc.

### P4 – Rà soát độc lập và hoàn thiện

- [ ] Chạy quy trình build chính thức đủ lượt để ổn định TOC/cross-references. Xem log, sửa tham chiếu/citation không xác định, overfull hbox, hình mất, lỗi Unicode, cảnh báo ảnh hưởng nội dung. Không coi build thành công là đủ.
- [ ] So sánh toàn văn với baseline, thống kê theo chương, double-check các số liệu và tên công nghệ/phiên bản. Đối chiếu tất cả công thức, bảng, biểu đồ, nhãn, UC/FR/NFR/TC/RQ.
- [ ] Render PDF cuối và xem tất cả trang ở tỷ lệ đọc thật: lề, font, giãn dòng, tiêu đề, bảng, hình, không chồng lấn, chữ nhỏ, trang gần trống, orphan/widow, đường dẫn cắt.
- [ ] Đọc với vai trò giảng viên không chuyên phần mềm: sau mỗi mục lớn, có thể trả lời “bài toán – nguyên nhân – giải pháp – kết quả – hạn chế” không?
- [ ] Đọc với vai trò phản biện kỹ thuật: câu nào có thể bị hỏi “bằng chứng đâu?”; sửa diễn đạt hoặc liên kết nguồn, không bịa kết quả.
- [ ] Xuất bản PDF tiếng Việt, bản Anh nếu thuộc phạm vi, ghi chú thay đổi, checklist đã đạt/chưa đạt và danh sách vấn đề cần tác giả xác nhận. Giữ PDF baseline; không đưa dữ liệu bí mật vào artifact.

### P5 – Tự rà trước khi nộp

- [ ] Phương đọc tóm tắt, Chương 1, phần dẫn dắt của 5.1–5.4 và Chương 6 theo trình tự để xem mạch xuyên suốt.
- [ ] Dùng câu hỏi phản biện: tại sao chọn kiến trúc này; hai khách cùng đặt một phòng; Stripe xử lý thành công khi mất phản hồi; sổ cái dùng để làm gì; số tải mục tiêu khác thông lượng ra sao?
- [ ] Đối chiếu các giới hạn kỹ thuật với tình trạng mới nhất; nếu hệ thống thay đổi sau bản thử nghiệm, ghi phiên bản mới và bằng chứng bổ sung, không xóa giới hạn lịch sử.
- [ ] Xác nhận bìa, chữ ký, email, các yêu cầu của giảng viên và mẫu trường trước nộp.

## 8. Các điểm kỹ thuật phải xác minh trước khi thay đổi câu chữ

| ID | Điểm kiểm tra | Vị trí bản hiện tại | Cách xử lý |
|---|---|---|---|
| F-01 | Email minh họa trên bìa | PDF 1–2 | Yêu cầu tác giả cung cấp email chính thức; xóa ghi chú minh họa. |
| F-02 | Hold mặc định 15 phút và các thời hạn khác | UC-02, trang 18; 5.2 | Kiểm tra hiện trạng, phiên bản thử nghiệm và ảnh giao diện; không đoán thời hạn. |
| F-03 | Phạm vi bảo toàn số phòng, quản trị giảm tổng phân bổ | Trang 58, 63–64, 79 | Giữ hạn chế held + booked chưa xét đồng nhất ở mọi luồng nếu chưa sửa. Nếu đã sửa, cần source + test mới. |
| F-04 | Điều kiện SQL và tập ngày [check-in, check-out) | 5.1, trang 61–64 | Xác minh số bản ghi ảnh hưởng, rollback và ý nghĩa bộ đếm theo loại/ngày. |
| F-05 | Idempotency và quyền tiếp nhận webhook | 3.3, 5.2 | Không dùng exactly-once tuyệt đối; xác minh các nhánh trùng, pending và quyền xử lý. |
| F-06 | Hoàn tiền, định danh, giới hạn retry/lease, fencing và đối soát | 5.2, trang 64–68 | Kiểm tra trình tự lock, gọi provider, tra cứu, ghi kết quả, số lần thử và thời hạn. Không suy diễn. |
| F-07 | Payout và ledger | 5.3, trang 68–71 | Tổng Nợ/Có, phí gốc, phân bổ duy nhất, phạm vi số dư, transfer != bank payout, hạn chế test mô phỏng. |
| F-08 | Số lượng mẫu 5.157 vs 5.156 | Bảng 5.6, trang 72 | Kiểm tra tệp tổng hợp gốc; giải thích hoặc sửa theo nguồn. |
| F-09 | Đơn vị đo tải và kết quả lịch sử | 5.4 | Phân biệt yêu cầu/giây và iterations/giây, lượt bỏ, p95; giữ raw-data missing, các lần thất bại, VM nguồn thứ cấp. |
| F-10 | Test, CI và migration | 4.4; 6.2 | Đối chiếu 1.195 unit backend, 2 skipped, 60/52/30 frontend, 92 integration trên MySQL/Redis và điều kiện chạy; không suy ra global coverage, integration CI hay migration đã được kiểm chứng. |
| F-11 | Môi trường và tính sẵn sàng | 4.5; 6.2 | Phân biệt cấu hình mong muốn, xác minh cục bộ, tình trạng production, HA, SLA; không tự chạy kiểm tra live. |
| F-12 | Phiên bản tài liệu và nguồn | Toàn báo cáo | Không bịa commit, image digest, số liệu, nguồn tài liệu hay kết quả. Nếu thiếu, ghi cần xác nhận. |

## 9. Ngân sách trang tham khảo và thứ tự ưu tiên

| Phần | Hiện tại | Điểm nhắm đề xuất nếu không làm mất nội dung |
|---|---:|---:|
| Phần mở đầu | 15 | 12 |
| Chương 1 | 4 | 4 |
| Chương 2 | 18 | 16 |
| Chương 3 | 8 | 8 |
| Chương 4 | 30 | 28 |
| Chương 5 | 16 | 16 |
| Chương 6 | 5 | 3 |
| Tài liệu tham khảo | 3 | 3 |
| Phụ lục | 14 | 9 |
| **Tổng** | **113** | **99** |

Số trang chỉ là dự đoán sau biên tập. Chương 5 có thể tăng nếu ví dụ hoặc sơ đồ thực sự cần; không ép cắt một đóng góp hoặc bằng chứng. Ưu tiên giảm trang trống, đề mục vụn, lặp nội dung, hình/bảng bố trí kém và phụ lục không trọng tâm.

**Thứ tự:** P0 → P1 → Chương 3/4/5 là ưu tiên nội dung cao nhất (vẫn biên tập theo mạch 1–6) → phụ lục/dàn trang → QA. Không rút gọn mù theo chương chỉ vì Collab-Board ngắn hơn ở một phần.

## 10. Definition of Done (tiêu chí nghiệm thu)

| Nhóm | Điều kiện đạt |
|---|---|
| Dễ tiếp cận | Mỗi đóng góp Chương 5 có tình huống cụ thể, giải thích nguyên nhân, cách giải quyết, một minh họa/thuật toán thích hợp và bằng chứng/giới hạn. Độc giả có thể hiểu mà chưa biết mã nguồn. |
| Học thuật | Tiếng Việt tự nhiên, câu rõ chủ thể/hành động/đối tượng, thuật ngữ định nghĩa và dùng nhất quán; tránh dịch máy móc, giọng quảng cáo và khẳng định tuyệt đối. |
| Cấu trúc | 6 chương phân biệt mục đích, không lặp mô tả kỹ thuật dài ở cả 3–4–5; dẫn chiếu thay phần lặp. Mọi thay đổi label/đề mục được cập nhật. |
| Kỹ thuật | Giữ đúng cơ chế và các điều kiện của từng tuyên bố; nguồn code/test/config tương ứng. Không sửa code để khớp báo cáo. |
| Dữ kiện | Các giá trị bảng/hình/công thức khớp nguồn; mọi sai lệch và thiếu nguồn có ghi chú, không che giấu kết quả xấu. |
| Trực quan | Sơ đồ rõ actor, dữ liệu, hướng luồng và lỗi theo code; caption/legend đủ, hình và thuật toán đọc được khi in A4. |
| Bố cục | Build ổn định, mục lục và tham chiếu đúng, không có lỗi hình/bảng hoặc cắt lề, trang ít dòng được xử lý, URL/lệnh không gây nhầm. |
| Tái lập | Bảo toàn phiên bản, lệnh, nguồn bằng chứng và phạm vi kết quả. Không để bí mật hoặc thông tin cá nhân không cần thiết. |
| Bàn giao | Có PDF cuối, diff/change log tóm tắt, checklist và vấn đề chưa xác nhận nếu còn; PDF gốc giữ nguyên. |

### Bảng theo dõi tiến độ

| Giai đoạn | Trạng thái | File/nhãn đã sửa | Bằng chứng/ghi chú |
|---|---|---|---|
| P0 | DONE | `graduation-report/plan.md`, baseline trong `graduation-report/build/p0-baseline/` (bị bỏ qua bởi Git) | Khảo sát nguồn, biên dịch baseline 113/109 trang, lập bản đồ nguồn–nhãn–bằng chứng và danh sách blocker trong `evidence/2026-12-26-p0-source-survey.md`, `evidence/p0-section-map.csv`, `evidence/p0-source-drift.csv`. `make check` còn lỗi do hash nguồn đã thay đổi và thiếu `shared/diagrams/legacy-tikz/` — xem mục blocker. |
| P1 | DONE (tác giả duyệt hướng viết 26/12/2026) | `vi|en/chapters/01-introduction.tex` mục 1.1; `vi|en/chapters/05-contributions.tex` mục 5.1; `shared/latex-config/layout.sty` (môi trường mã giả) | Pilot 1.1 và 5.1 đã viết lại, thêm bảng so sánh và Thuật toán 5.1, biên dịch lại 114/110 trang không lỗi tham chiếu/tràn lề mới; chi tiết và trước/sau trong `evidence/2026-12-26-p1-pilot.md`. Tác giả chấp nhận hướng viết ngày 26/12/2026. |
| P2 | DONE | `vi|en/chapters/01-introduction.tex`, `02-requirements.tex`, `03-foundations.tex`, `04-design.tex`, `05-contributions.tex`, `06-conclusion.tex` | Đã biên tập đủ 6 chương theo thứ tự, bổ sung Thuật toán 5.2 (`alg:refund-attempt`) và 5.3 (`alg:payout-claim`), sửa mô tả 30 req/s và ghi rõ chênh lệch F-08 5.157/5.156, sửa bố trí bảng 4.8. Bản cuối 117 trang Việt / 114 trang Anh; không lỗi tham chiếu/tràn lề mới; log/chi tiết ở `evidence/2026-12-27-p2-chapter-edits.md`. `make check` vẫn chỉ lỗi do 89 nguồn đổi/2 thiếu và 29 tệp legacy-tikz thiếu (chưa rebaseline). |
| P3 | DONE | `vi|en/frontmatter.tex`, `shared/terminology.csv`, appendices A/B/C, `shared/data-dictionary.json`, `scripts/generate-resources.py`, captions ở Chương 5 | Tóm tắt/Abstract viết lại 4 đoạn có số liệu kiểm chứng và giới hạn; bảng thuật ngữ gọn; caption ngắn cho danh mục; sửa ngắt dòng bảng A.2/C.1 đúng dấu phân cách/khoảng trắng; Phụ lục B rút từ 15 xuống 9 mô hình lõi và ghi rõ dấu băm mới trong `sources.json`; sửa trang 5 ít dòng và khối hình trùng; kiểm tra 29 sơ đồ/58 PDF xuất và trang ảnh. Bản cuối 113 trang Việt / 111 trang Anh; chi tiết ở `evidence/2026-12-27-p3-presentation.md`; `make check` vẫn chỉ còn blocker nguồn/legacy-tikz cũ. |
| P4 | DONE | `evidence/2026-12-27-p4-qa-delivery.md`, `evidence/delivery.json`, `evidence/history/2026-12-27-before-p4-delivery.json`, `evidence/verification.md`, `README.md` | `make clean` + `make all` hai lượt ổn định, không lỗi tham chiếu/overfull/duplicate; kiểm tra toàn bộ 113+111 trang qua 12 contact sheet; đối chiếu baseline giữ 100% số liệu/UC/FR/NFR/TC/RQ, thư mục tham chiếu và công thức; PDF cuối 113 trang Việt (SHA-256 `93d0db66…`) và 111 trang Anh (`ed440e0b…`); checklist F-01–F-12 và các mục chờ tác giả xác nhận đã ghi rõ. `make check` vẫn chỉ còn 89 nguồn đổi/2 thiếu và 29 tệp legacy-tikz thiếu do chưa rebaseline. |
| P4 review follow-up | DONE (P4-01 BLOCKED) | `evidence/2026-12-27-p4-review-followup.md`, chương 01–06 hai bản, frontmatter, `shared/functional-cases.tex`, `scripts/generate-resources.py`, sơ đồ hoàn tiền/chi trả, `evidence/delivery.json` | Đã xử lý các mục rà soát P4 trừ P4-01 (chờ email chính thức), P4-06 (giữ bố cục sơ đồ use case) và Table 6.2 (giữ có chủ đích); kiểm tra nguồn P4-07/13/23/25. Bản cuối 119 trang Việt (`07097f85…`) / 113 trang Anh (`c58dff40…`); log không overfull/undefined/duplicate; đã cập nhật bảng đo, biểu đồ tải và sơ đồ hoàn tiền/chi trả; `make check` vẫn lỗi 89 nguồn đổi/2 thiếu và 29 tệp legacy-tikz thiếu. |
| P5 | TODO (chờ tác giả) | Đọc tóm tắt, Chương 1, dẫn dắt 5.1–5.4, Chương 6; xác nhận bìa/email/mẫu trường và các blocker | Bước cuối trước khi nộp. |
| P3 | TODO | — | Figure/table, bibliography, appendix, song ngữ |
| P4 | TODO | — | Build, render, đối chiếu dữ liệu |
| P5 | TODO | — | Tác giả rà và xác nhận |

Cập nhật bảng sau mỗi đợt chỉnh sửa; thay TODO bằng DONE chỉ khi có kết quả kiểm tra. Ghi BLOCKED và lý do nếu thiếu tệp, dữ liệu gốc hoặc xác nhận tác giả.

## 11. Chỉ dẫn ngắn để giao việc cho Codex

> Đọc và thực hiện `graduation-report/plan.md`. Mục tiêu là viết lại báo cáo Trestay bằng tiếng Việt học thuật tự nhiên, lấy phương pháp dẫn dắt và minh họa của Collab-Board làm tham chiếu để hội đồng không chuyên sâu phần mềm dễ đọc. Trước tiên thực hiện P0: khảo sát nguồn LaTeX, template, baseline, code và nguồn bằng chứng; lập ánh xạ tệp thực tế và điểm cần xác nhận. Sau đó làm pilot P1 tại 1.1 và 5.1, biên dịch và trình bày bản trước/sau để duyệt hướng viết. Khi hướng được duyệt, triển khai lần lượt P2–P5; kiểm tra sau từng chương. Bảo toàn tất cả số liệu, điều kiện kỹ thuật và giới hạn thực nghiệm; không sao chép Collab-Board, không bịa bằng chứng, không thay đổi mã nguồn sản phẩm hay triển khai production. Không tự rút ngắn báo cáo chỉ để đạt 99 trang. Cập nhật bảng tiến độ và ghi rõ mọi quyết định hoặc dữ kiện cần xác nhận.

---

**Phạm vi xác minh khi lập kế hoạch:** hai PDF đã được thống kê và đối chiếu các mục, đoạn văn, hình/bảng tiêu biểu. Workspace lập kế hoạch chưa có bản checkout nguồn LaTeX/mã nguồn Trestay, do đó đường dẫn file chương cụ thể, lệnh build, hiện trạng code và số liệu thực nghiệm gốc phải được xác định ở P0. Không có nội dung LaTeX, code hệ thống hoặc PDF nào được sửa trong bước lập kế hoạch này.
