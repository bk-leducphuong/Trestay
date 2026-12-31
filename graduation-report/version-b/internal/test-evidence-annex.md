# Trestay Version B — Hồ sơ kiểm thử và dữ liệu thực nghiệm đầy đủ

Ngày lập/cập nhật: 31/12/2026  
Phạm vi: tài liệu kỹ thuật nội bộ đi kèm Mục 4.6 Version B; **không biên dịch vào PDF nộp**.  
Mục đích: lưu đầy đủ dữ liệu, lịch sử thực nghiệm, bảng theo lần chạy và giới hạn diễn giải đã chuyển khỏi chính văn Mục 4.6. Không có số liệu hay kết luận mới; mọi giá trị giữ nguyên từ hồ sơ đã lưu trong `shared/experimental-data/curated/results.json`, `functional-cases.json`, `evidence/` và các báo cáo thực nghiệm liên quan.

## 1. Phân loại nhóm kiểm thử và môi trường

| Nhóm kiểm thử | Mục tiêu / câu hỏi nghiệp vụ | Môi trường và dữ liệu | Nguồn chính |
| --- | --- | --- | --- |
| Đơn vị backend | Quy tắc giá, trạng thái, hoàn tiền, sổ cái và xác thực có nhất quán cục bộ không? | Jest, hàm và mô hình mô phỏng, không gọi dịch vụ ngoài | `results.json` → `currentUnitTests` (Backend) |
| Giao diện | Ba ứng dụng hiển thị và xử lý hợp đồng dịch vụ đúng trong các ca thành phần? | Vitest với DOM/service mô phỏng trên khách, quản trị cơ sở và nền tảng | `results.json` → `currentUnitTests` (Guest/Property admin/Platform admin) |
| Tích hợp nghiệp vụ | Giao dịch, khóa, hoàn tác và phục hồi hoạt động trên cơ sở dữ liệu thật ở mức nào? | Testcontainers MySQL 8 và Redis 7 riêng; lược đồ khởi tạo từ ORM | `results.json` → `currentIntegration` |
| Tranh chấp đồng thời (lịch sử) | Nhiều yêu cầu giữ phòng, hủy hoặc gửi sự kiện cùng lúc có vi phạm bất biến không? | Bộ sinh tải cục bộ và dữ liệu kiểm thử ngày 02–03/12/2026 | `results.json` → `contention` |
| Mô phỏng lỗi tài chính | Mất phản hồi, webhook trùng hoặc đảo thứ tự, thử lại worker được xử lý ra sao? | Nhà cung cấp mô phỏng, dữ liệu lịch sử ngày 07–08/12/2026 | `results.json` → `financial` |
| Kiểm thử tải đọc | Hệ thống duy trì được mức tải đọc nào trong môi trường cục bộ? | API, MySQL và Redis cùng máy, bộ nhớ đệm làm nóng, dữ liệu lịch sử | `results.json` → `baseline`, `localCapacity` |
| Mở rộng VM và phục hồi | Thêm CPU/bản sao hoặc gián đoạn ảnh hưởng thế nào; môi trường có đủ dữ liệu để kết luận không? | Nghiên cứu VM và P7 lịch sử; bản ghi gốc VM còn thiếu | `results.json` → `p7`; báo cáo P2/P7 lịch sử |

## 2. Kết quả kiểm thử đơn vị, giao diện và tích hợp

### 2.1 Tổng hợp

| Bộ kiểm thử | Đạt | Lỗi | Bỏ qua | Ngày | Tệp/bộ | Tệp kết quả gốc (SHA-256 nếu có) |
| --- | ---: | ---: | ---: | --- | ---: | --- |
| Backend | 1195 | 0 | 2 | 2026-12-15 | 202 | `4f1eaa0c3578d24d9fe490473c20014a3a2093df20cee5d3fa5aab3d3b298b2e` |
| Guest | 60 | 0 | 0 | 2026-12-14 | 16 | `ae7116e19543af693fbb261b5a6acc4827c78634ed6690de02f70285948303f9` |
| Property admin | 52 | 0 | 0 | 2026-12-14 | 10 | `11dbc1e72a219c567a0930e6b10f6e764255e11b7b148726bdfb6170199b6efd` |
| Platform admin | 30 | 0 | 0 | 2026-12-14 | 4 | `7ac7622516fb57314441fabbfdd51f610a70c4adea962986606c1f555187284d` |
| Backend tích hợp | 92 | 0 | 0 | 2026-12-15 | 14 bộ | `433d575d4de87e68203b611e9689ebc295f039069de8a82853d8ad745b51d220` |

### 2.2 Lệnh chạy và ghi chú

- **Backend**: `yarn workspace @travelnest/server test:unit --maxWorkers=2 --json --outputFile=/tmp/trestay-report-unit-revised.json`
- **Guest**: `yarn workspace @travelnest/client test:unit --reporter=json --outputFile=/tmp/trestay-report-guest-unit.json`
- **Property admin**: `yarn workspace @travelnest/admin-client test:unit --run --reporter=json --outputFile=/tmp/trestay-report-admin-unit.json`
- **Platform admin**: `yarn workspace @travelnest/superadmin-client test:unit --run --reporter=json --outputFile=/tmp/trestay-report-superadmin-unit.json`
- **Backend tích hợp**: `yarn workspace @travelnest/server test:integration --runInBand --json --outputFile=/tmp/trestay-report-integration-revised.json`

- Các số liệu trên là các lần chạy đã ghi ngày 14–15/12/2026, không phải chạy lại trên HEAD hiện tại hay độ bao phủ toàn hệ thống. Bộ tích hợp khởi tạo lược đồ từ mô hình ORM, không thay thế kiểm tra nâng cấp lược đồ và chưa bật trong CI. Bước đo độ bao phủ trong CI chưa phải cổng chặn.
- Kiểm tra kiến trúc hiện đạt nhưng vẫn cho phép các vi phạm kích thước tệp đã ghi trong danh sách ngoại lệ cơ sở.

## 3. Danh mục đầy đủ 20 ca kiểm thử chức năng (bộ tích hợp ngày 15/12/2026)

| Mã | Bộ kiểm thử | Tên ca | Dữ liệu / tình huống | Kết quả mong đợi | Kỹ thuật | Kết quả |
| --- | --- | --- | --- | --- | --- | --- |
| TC-01 | `server/__tests__/integration/hold-inventory-contention.test.js` | ten concurrent guests cannot hold the last room | 10 yêu cầu giữ phòng cuối | Chỉ một yêu cầu giữ phòng được chấp nhận | Đồng thời | passed |
| TC-02 | `server/__tests__/integration/hold-inventory-contention.test.js` | twenty concurrent guests cannot take more than the five rooms for sale | 20 khách, 5 phòng khả dụng | Số giữ thành công bằng 5 | Biên / đồng thời | passed |
| TC-03 | `server/__tests__/integration/hold-inventory-contention.test.js` | releasing a hold twice decrements held inventory exactly once | Giải phóng cùng bản ghi giữ phòng hai lần | Bộ đếm chỉ giảm một lần | Chuyển trạng thái | passed |
| TC-04 | `server/__tests__/integration/search.repository.test.js` | requires every requested night (missing night rejects the offer) | Thiếu bản ghi số lượng phòng một đêm | Loại lựa chọn phòng không khả dụng trong toàn bộ kỳ lưu trú | Phân vùng tương đương | passed |
| TC-05 | `server/__tests__/integration/search.repository.test.js` | treats closed and sold-out nights as unavailable | Một đêm đóng bán hoặc hết phòng | Không trả lựa chọn phòng khả dụng | Biên | passed |
| TC-06 | `server/__tests__/integration/search.repository.test.js` | never stitches different room types across nights | Hai đêm chỉ còn hai loại phòng khác nhau | Không ghép thành cùng một loại phòng | Phân vùng tương đương | passed |
| TC-07 | `server/__tests__/integration/search.repository.test.js` | subtracts booked and held rooms from nightly availability | Phòng đã đặt và phòng đang giữ | Khả dụng trừ cả hai bộ đếm | Giá trị biên | passed |
| TC-08 | `server/__tests__/integration/cancellation-refunds.test.js` | parallel duplicate cancellation commits one obligation and releases inventory exactly once | Gửi đồng thời yêu cầu hủy trùng | Một nghĩa vụ hoàn; trả phòng một lần | Đồng thời | passed |
| TC-09 | `server/__tests__/integration/cancellation-refunds.test.js` | a failure writing the cancellation outbox rolls back decision, inventory and refund together | Lỗi khi ghi sự kiện hủy | Hoàn tác quyết định, số lượng phòng và hoàn tiền | Chủ động gây lỗi | passed |
| TC-10 | `server/__tests__/integration/cancellation-refunds.test.js` | refund finalization rolls back on ledger failure and can recover without duplicated postings | Lỗi ghi sổ khi chốt hoàn tiền | Thử lại khôi phục, không lặp bút toán | Chủ động gây lỗi / phục hồi | passed |
| TC-11 | `server/__tests__/integration/cancellation-refunds.test.js` | reverses the original commission despite later configuration changes | Đổi cấu hình phí sau thanh toán | Ghi nhận bút toán đảo phần phí dựa trên phí của giao dịch gốc | Hồi quy | passed |
| TC-12 | `server/__tests__/integration/cancellation-refunds.test.js` | serializes partial admin obligations against the payment balance | Hai nghĩa vụ hoàn một phần | Tổng nghĩa vụ trong số dư được phép | Đồng thời / biên | passed |
| TC-13 | `server/__tests__/integration/cancellation-refunds.test.js` | recovers a provider timeout and a lost response through the same operation | Timeout hoặc mất phản hồi | Phục hồi theo cùng định danh thao tác | Chủ động gây lỗi | passed |
| TC-14 | `server/__tests__/integration/cancellation-refunds.test.js` | correlates a webhook arriving before the API response by refund-record metadata | Webhook đến trước phản hồi API | Khớp đúng nghĩa vụ nhờ metadata | Thứ tự sự kiện | passed |
| TC-15 | `server/__tests__/integration/cancellation-refunds.test.js` | reclaims a failed webhook and suppresses only a completed event | Gửi lại webhook lỗi và webhook hoàn tất | Tiếp nhận lại sự kiện thất bại; không xử lý lại sự kiện đã hoàn tất | Chuyển trạng thái | passed |
| TC-16 | `server/__tests__/integration/cancellation-refunds.test.js` | does not revive a cancelled booking when payment succeeds later | Thanh toán thành công sau hủy | Đơn đặt phòng giữ trạng thái đã hủy | Thứ tự sự kiện | passed |
| TC-17 | `server/__tests__/integration/cancellation-refunds.test.js` | claims duplicate worker deliveries once | Giao cùng tác vụ cho tiến trình nền nhiều lần | Một tiến trình nhận quyền xử lý | Đồng thời | passed |
| TC-18 | `server/__tests__/integration/cancellation-refunds.test.js` | enforces permanent refund business uniqueness in MySQL | Ghi lặp khóa nghiệp vụ hoàn tiền | MySQL chặn nghĩa vụ trùng | Ràng buộc dữ liệu | passed |
| TC-19 | `server/__tests__/integration/payouts.test.js` | only selects the requested hotel and excludes bookings with an open refund | Hai khách sạn và một nghĩa vụ hoàn tiền chưa hoàn tất | Chỉ chọn đơn đặt phòng hợp lệ đúng khách sạn | Phân vùng / quyền | passed |
| TC-20 | `server/__tests__/integration/payouts.test.js` | creates one payout with one item and is idempotent on re-run | Chạy lập chi trả hai lần | Một khoản chi trả và một mục phân bổ | Lũy đẳng | passed |

## 4. Sáu ca tranh chấp đồng thời lịch sử (02–03/12/2026)

Nguồn: `results.json` → `contention`; commit `649f60d29166b63c02b6d7a1bf13c4236e5d7377` có thay đổi chưa commit; có trước bản bổ sung đẩy lịch hết hạn theo từng bản ghi giữ. Cột nghiệp vụ đếm số yêu cầu theo kết quả phản hồi; cột cuối đếm số phép kiểm tra sau chạy.

| Ca | Thời điểm tạo | Accepted | Sold out | In progress | Replay | Conflict | Unexpected | Checks passed/total | OK |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| last-room | 2026-12-02T17:57:05.517Z | 1 | 9 | 0 | 0 | 0 | 0 | 11/11 | Đạt |
| limited-stock | 2026-12-02T17:57:11.624Z | 5 | 15 | 0 | 0 | 0 | 0 | 11/11 | Đạt |
| hold-expiry | 2026-12-02T17:57:36.031Z | 1 | 9 | 0 | 0 | 0 | 0 | 13/13 | Đạt |
| duplicate-booking | 2026-12-02T17:57:40.925Z | 1 | 0 | 4 | 0 | 0 | 0 | 10/10 | Đạt |
| cancellation-retry | 2026-12-02T17:57:46.026Z | 1 | 0 | 0 | 4 | 0 | 0 | 11/11 | Đạt |
| duplicate-payment-event | 2026-12-02T17:57:54.566Z | 1 | 0 | 2 | 0 | 0 | 0 | 15/15 | Đạt |

## 5. Mười ca mô phỏng tài chính lịch sử

Nguồn: `results.json` → `financial`; hoàn tiền cơ sở ngày 07/12/2026 (`1a4c4809` không có thay đổi chưa commit theo báo cáo); ca thành phần chi trả ngày 08/12/2026 (`cf8868e5`). Nhà cung cấp mô phỏng, quy mô nhỏ; không phải nhà cung cấp thật hay SLA.

| Thư mục / mã lần chạy | Kiểm tra đạt/tổng | Chưa đối soát | Bookings | Cancelled | Refunds | Provider effects | Payouts | Paid | Items | OK |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| refund-20261207T154951Z | 20/20 | 0 | 1 | 1 | 1 | 1 |  |  |  | Đạt |
| payout-case-20261207 | 17/17 | 0 | 1 |  |  | 1 | 1 | 1 | 1 | Đạt |
| refund-case-duplicate-cancel-1796685108813 | 20/20 | 0 | 1 | 1 | 1 | 1 |  |  |  | Đạt |
| refund-case-duplicate-refund-1796685797750 | 20/20 | 0 | 1 | 1 | 1 | 1 |  |  |  | Đạt |
| refund-case-duplicate-webhook-1796685876151 | 20/20 | 0 | 1 | 1 | 1 | 1 |  |  |  | Đạt |
| refund-case-lost-response-1796685281838 | 20/20 | 0 | 1 | 1 | 1 | 1 |  |  |  | Đạt |
| refund-case-non-refundable-1796685963912 | 11/11 | 0 | 1 | 1 | 0 | 0 |  |  |  | Đạt |
| refund-case-partial-refund-1796685932638 | 20/20 | 0 | 1 | 1 | 1 | 1 |  |  |  | Đạt |
| refund-case-provider-decline-1796685815436 | 20/20 | 0 | 1 | 1 | 1 | 1 |  |  |  | Đạt |
| refund-case-worker-interruption-1796685904663 | 20/20 | 0 | 1 | 1 | 1 | 1 |  |  |  | Đạt |

## 6. Dữ liệu kiểm thử tải đọc cục bộ lịch sử

Môi trường: API Node.js chạy cùng máy với bộ sinh tải, MySQL và Redis trong container; không dùng Kubernetes hay Cloudflare; bộ nhớ đệm đã được làm nóng; bộ dữ liệu gồm 5.040 khách sạn, 20.184 loại phòng và 605.520 bản ghi số lượng phòng theo ngày. Đây là điều kiện của lần thực nghiệm đã lưu, không mô tả dữ liệu hay môi trường hiện tại.

### 6.1 Baseline

- Run: `baseline-local-full`; startedAt `2026-12-02T18:08:10.517Z`; suite `read`; profile `baseline`; target `local`; dataset `fixed`.
- Requests: 5157; iterations: 5156; achieved: 8.168 req/s; duration: 631.39 s; dropped: 0; failureRate: 0; checkRate: 1; throttled: 0.
- Chênh lệch 1 yêu cầu: tổng yêu cầu ghi 5.157 trong khi tổng mẫu/lượt hoàn tất theo endpoint là 5.156; không gắn nhãn endpoint khi thiếu bản k6 gốc.

| Endpoint | Samples | Share % | Avg | Min | p50 | p90 | p95 | p99 | Max |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| search-hotels | 1548 | 30 | 32.7 | 25.6 | 32.5 | 36.4 | 38.6 | 45.7 | 133.7 |
| hotel-detail | 1290 | 25 | 9.6 | 6.3 | 9.1 | 12 | 14.2 | 17.5 | 20.5 |
| hotel-rooms | 1032 | 20 | 16.5 | 10 | 16.4 | 18.9 | 19.9 | 22.5 | 28.6 |
| room-availability | 1029 | 20 | 7.9 | 5 | 7.7 | 9.1 | 9.6 | 11.6 | 15.5 |
| trending-destinations | 257 | 5 | 1.5 | 0.9 | 1.4 | 2.1 | 3 | 3.8 | 4.1 |

### 6.2 Ma trận tăng tải (mỗi ô 10 phút)

| Ô | Offered req/s | Achieved req/s | Requests | Iterations | Expected | Dropped | Failure rate | Duration (s) | Search p95 ms | Thresholds passed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| r5 | 5 | 5.001 | 3001 | 3000 | 3000 | 0 | 0 | 600.03 | 35.2 | Đạt |
| r10 | 10 | 10.002 | 6002 | 6001 | 6001 | 0 | 0 | 600.07 | 34.3 | Đạt |
| r20 | 20 | 20.001 | 12002 | 12001 | 12001 | 0 | 0 | 600.07 | 33.3 | Đạt |
| r30 | 30 | 30 | 18002 | 18001 | 18002 | 0 | 0 | 600.07 | 32.8 | Đạt |
| r30-rep2 | 30 | 30 | 18002 | 18001 | 18002 | 0 | 0 | 600.06 | 33 | Đạt |
| r30-rep3 | 30 | 30 | 18002 | 18001 | 18002 | 0 | 0 | 600.06 | 32.8 | Đạt |

## 7. Kết quả P7 lịch sử (gián đoạn, tải đỉnh, duy trì ngắn)

Nguồn: `results.json` → `p7`; commit `eaf4e91b` có thay đổi chưa commit do tệp harness không liên quan.

| Run | Verdict | Performance | Correctness | Environment | Evidence | Requests | Expected iterations | Dropped | Achieved req/s | Duration (s) | Failure rate | Check rate | Throttled |
| --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| p7-api-recovery2 | fail | fail | not-applicable | inconclusive | pass | 2402 | 2418 | 0 | 9.934 | 241.79 | 0.01332 | 0.98667 | 0 |
| p7-spike | inconclusive | pass | not-applicable | inconclusive | pass | 3000 | None | 0 | 19.786 | 151.62 | 0 | 1 | 0 |
| p7-soak-short | inconclusive | pass | not-applicable | inconclusive | pass | 9002 | 9031 | 0 | 14.952 | 602.06 | 0 | 1 | 0 |

- Lần phục hồi API: hiệu năng không đạt, môi trường chưa kết luận; tiến trình API dừng khoảng 3,7 giây, còn mốc xác nhận phục hồi dùng tiêu chí ba cửa sổ 60 giây liên tiếp đạt — hai đại lượng khác nhau.
- Lần tải đỉnh và duy trì ngắn: hiệu năng đạt nhưng môi trường chưa kết luận; lần duy trì chỉ kéo dài 10 phút, không đủ xác nhận độ bền nhiều giờ.

## 8. Nghiên cứu VM lịch sử (P2) và dữ liệu còn thiếu

- Đợt khảo sát VM ngày 08/12 (nhãn P2 của kế hoạch kiểm thử tải lịch sử) mô tả bốn cấu hình A–D: A (1 bản sao, 1 CPU, trần 10 kết nối, 1 GiB RAM API), B (1 bản sao, 2 CPU, trần 10, 1 GiB), C (2 bản sao, 1 CPU, trần 20, 2 GiB), D (4 bản sao, 1 CPU, trần 40, 4 GiB) với nhóm kết nối 10 kết nối mỗi pod.
- Bản sao tài liệu hiện có không chứa dữ liệu thực nghiệm gốc của nghiên cứu VM; báo cáo không dựng biểu đồ năng lực VM, không công bố điểm tốc độ như kết quả đã xác minh độc lập.
- Các yếu tố được ghi trong báo cáo lịch sử: tiến trình nền cũ; số lần thử gửi thông báo tăng đột biến; ảnh container xây dựng lại có cơ chế ghi dữ liệu phân tích khác; một lần thử gắn nhãn A nhưng Argo CD đã đồng bộ cấu hình sang trạng thái khác; mâu thuẫn giữa phần tóm tắt và bảng chi tiết về lượt lặp bị bỏ qua khi tăng CPU MySQL.

## 9. Nguồn sai lệch và cách giới hạn kết luận

| Nguồn sai lệch | Ảnh hưởng | Cách xử lý trong báo cáo |
| --- | --- | --- |
| Mã nguồn lúc thực nghiệm có thay đổi chưa commit | Commit không mô tả đủ mã đã chạy | Lưu trạng thái thay đổi chưa commit, không gán cho commit hiện tại |
| Nhà cung cấp mô phỏng | Không bao phủ chính sách và độ trễ thực | Gọi là kiểm chứng cơ chế |
| Môi trường thiếu | Không giải thích đầy đủ biến tài nguyên | Giữ kết quả chưa thể kết luận |
| Cache và lịch chạy | Điểm sau chịu ảnh hưởng điểm trước | Không coi phép đo thăm dò là kết luận về năng lực |
| Ảnh triển khai khác phiên bản mã hiện tại | Cơ chế ghi dữ liệu và lược đồ có thể khác | Tách nghiên cứu theo phiên bản |
| Thiếu dữ liệu thực nghiệm gốc từ VM | Không kiểm tra độc lập con số | Không có đồ thị năng lực VM đã xác minh |
| Khởi tạo lược đồ từ mô hình ORM | Chưa kiểm tra quá trình nâng cấp | Kiểm thử riêng cập nhật lược đồ |

- Không được suy ra năng lực production, SLA hay khả năng sẵn sàng cao từ các kết quả trên. Các chi tiết bảng theo lần chạy và lịch sử đầy đủ vẫn được giữ trong `shared/experimental-data/curated/results.json`, `evidence/` và các báo cáo thực nghiệm lịch sử; tài liệu này là bản tổng hợp đọc nội bộ.
