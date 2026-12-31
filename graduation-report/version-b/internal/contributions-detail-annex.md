# Trestay Version B — Chi tiết kỹ thuật và bằng chứng của ba giải pháp

Ngày lập/cập nhật: 31/12/2026  
Phạm vi: tài liệu kỹ thuật nội bộ đi kèm Chương 5 Version B; **không biên dịch vào PDF nộp**.  
Mục đích: lưu các bảng tham số, phương án so sánh, bảng kiểm chứng chi tiết và ghi chú lịch sử đã rút gọn khỏi chính văn Chương 5. Thuật toán đầy đủ và bảng ánh xạ trạng thái tiếp tục nằm ở Phụ lục B (`version-b/vi/appendices/b-algorithms.tex`, `b-models-algorithms.tex`); dữ liệu kiểm thử đầy đủ nằm ở `test-evidence-annex.md` và `shared/experimental-data/curated/results.json`.

## 1. Giải pháp 1 — Bảo toàn số lượng phòng

### 1.1 Các phương án bảo vệ số lượng phòng

| Phương án | Ưu điểm | Điều kiện và chi phí |
| --- | --- | --- |
| Đọc rồi ghi | Dễ viết và trả lỗi sơ bộ | Không đủ chống cạnh tranh nếu thiếu bảo vệ tại ghi |
| Khóa bi quan trước đọc | Quyết định trên hàng đã khóa | Cần thứ tự khóa, phạm vi giao dịch và hoàn tác; UPDATE có điều kiện cũng dùng khóa hàng InnoDB |
| UPDATE có điều kiện | Kiểm tra và cập nhật số lượng trong cùng câu lệnh | Phải kiểm tra số hàng bị tác động; cần một giao dịch cho toàn bộ kỳ lưu trú; chưa có phép đo so sánh khóa với phương án khác |
| Khóa Redis | Phối hợp được ngoài tiến trình | Cần quyền có thời hạn, kiểm tra quyền khi ghi và đồng bộ với SQL |
| Hàng đợi tuần tự | Giảm cạnh tranh trên hàng cập nhật | Tăng độ trễ và vẫn cần trạng thái bền vững |

### 1.2 Kết quả tranh chấp lịch sử (rút khỏi chính văn)

Sáu ca lịch sử ngày 02–03/12/2026, commit `649f60d` có thay đổi chưa commit, cây mã có trước bản bổ sung đẩy lịch hết hạn theo từng bản ghi giữ. Kết quả dưới đây là kết quả kiểm tra sau chạy, không chứng minh bất biến ở mọi thời điểm trung gian.

| Ca | Accepted | Sold out | In progress | Replay | Conflict | Unexpected | Checks passed/total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| last-room | 1 | 9 | 0 | 0 | 0 | 0 | 11/11 |
| limited-stock | 5 | 15 | 0 | 0 | 0 | 0 | 11/11 |
| hold-expiry | 1 | 9 | 0 | 0 | 0 | 0 | 13/13 |
| duplicate-booking | 1 | 0 | 4 | 0 | 0 | 0 | 10/10 |
| cancellation-retry | 1 | 0 | 0 | 4 | 0 | 0 | 11/11 |
| duplicate-payment-event | 1 | 0 | 2 | 0 | 0 | 0 | 15/15 |

- Phòng cuối: 10 yêu cầu, 1 chấp nhận, 9 báo không đủ phòng, 11/11 phép kiểm tra đạt.
- Số phòng hữu hạn: 20 yêu cầu tranh 5 phòng, 5 chấp nhận, 15 báo không đủ phòng, 11/11 phép kiểm tra đạt.
- Cột phản hồi nghiệp vụ đếm số yêu cầu; cột kiểm tra đếm số phép kiểm tra đạt/tổng, không đồng nhất hai đại lượng này.

## 2. Giải pháp 2 — Phục hồi thanh toán và hoàn tiền

### 2.1 Tham số phục hồi hoàn tiền theo mã nguồn

| Tham số | Giá trị mặc định | Phạm vi / điều kiện áp dụng |
| --- | --- | --- |
| Quyền xử lý (lease) | 5 phút | Đặt khi nhận xử lý; xóa khi trì hoãn hoặc đối soát; không kiểm soát tác động phía nhà cung cấp |
| Hẹn kiểm tra lại khi nhà cung cấp còn nonterminal | 60 giây | `reconcileRefund` đặt `next_retry_at` cho trạng thái `provider_pending`; không phải backoff lỗi |
| Cửa sổ gửi lại cùng khóa | 23 giờ | So với `first_attempt_at`; quá hạn mà chưa xác định được giao dịch sẽ chuyển sang `needs_attention` |
| Backoff khi lỗi gọi/đối soát hoặc chưa xác định | 30 giây, tăng gấp đôi, trần 1 giờ | Chỉ áp dụng trong nhánh trì hoãn (`deferRefund`); không áp dụng cho lịch kiểm tra 60 giây |
| Ngưỡng số lần thử | 8 | Chỉ kiểm tra trong nhánh trì hoãn lỗi/vĩnh viễn; không phải giới hạn cứng cho mọi lần nhận xử lý; số lần thử vẫn tăng mỗi lần nhận xử lý |
| Nhịp quét nền | 15 giây / 24 giờ | Quét bản ghi đến hạn mỗi 15 giây; quét đối soát nhà cung cấp mỗi 24 giờ (chỉ đọc trạng thái nhà cung cấp) |

Khóa thao tác gửi nhà cung cấp dẫn ổn định từ mã nghĩa vụ: `refund-<id>`. Khóa nội bộ `idempotency_key` có ràng buộc duy nhất trong cơ sở dữ liệu; hiệu lực khóa phía nhà cung cấp do chính sách nhà cung cấp quy định (tài liệu Stripe nêu 24 giờ).

### 2.2 Các ca mô phỏng hoàn tiền và chi trả

Ngày 07–08/12/2026; hoàn tiền cơ sở commit `1a4c4809`, ca thành phần chi trả commit `cf8868e5`; nhà cung cấp mô phỏng, quy mô nhỏ.

| Thư mục / ca | Kiểm tra đạt/tổng | Nghĩa vụ hoàn | Giao dịch mô phỏng | Payouts | Paid | Items | Chưa đối soát |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| refund-20261207T154951Z | 20/20 | 1 | 1 |  |  |  | 0 |
| payout-case-20261207 | 17/17 |  | 1 | 1 | 1 | 1 | 0 |
| refund-case-duplicate-cancel-1796685108813 | 20/20 | 1 | 1 |  |  |  | 0 |
| refund-case-duplicate-refund-1796685797750 | 20/20 | 1 | 1 |  |  |  | 0 |
| refund-case-duplicate-webhook-1796685876151 | 20/20 | 1 | 1 |  |  |  | 0 |
| refund-case-lost-response-1796685281838 | 20/20 | 1 | 1 |  |  |  | 0 |
| refund-case-non-refundable-1796685963912 | 11/11 | 0 | 0 |  |  |  | 0 |
| refund-case-partial-refund-1796685932638 | 20/20 | 1 | 1 |  |  |  | 0 |
| refund-case-provider-decline-1796685815436 | 20/20 | 1 | 1 |  |  |  | 0 |
| refund-case-worker-interruption-1796685904663 | 20/20 | 1 | 1 |  |  |  | 0 |

### 2.3 Trạng thái và thuật toán đầy đủ

- Thuật toán đầy đủ: `alg:refund-attempt-full`, `alg:refund-attempt` (Phụ lục B).
- Bảng ánh xạ trạng thái đầy đủ: `tab:refund-status-fields` (Phụ lục B).
- Cơ chế khóa: đối soát khóa theo thứ tự `payment → số dư khách sạn → refund`; kiểm tra charge/amount/currency; ghi refund, giao dịch, bút toán và outbox trong cùng giao dịch; đối soát định kỳ chỉ đọc trạng thái nhà cung cấp, không tạo yêu cầu hoàn mới; nhánh trì hoãn kiểm tra mã quyền xử lý cục bộ và chưa `succeeded`.

## 3. Giải pháp 3 — Bảo toàn nghĩa vụ chi trả và sổ cái

### 3.1 Phương án kiểm soát chi trả

| Phương án | Điểm mạnh | Điểm yếu hoặc điều kiện cần |
| --- | --- | --- |
| Tổng giao dịch đã thu | Đơn giản, dễ hiểu | Bỏ sót hoàn tiền, khoản đã dành và điều chỉnh sau chi trả |
| Một cờ đã chi trả trên đơn | Dễ triển khai ban đầu | Khó truy vết phân bổ, dễ trùng khi chạy đồng thời |
| Sổ cái kép và khóa số dư | Truy vết nghĩa vụ, kiểm soát cạnh tranh | Cần khóa đúng phạm vi, mọi bút toán cân bằng và đối soát |
| Thêm khóa phân tán hoặc hàng đợi | Điều phối được nhiều tiến trình | Vẫn cần giao dịch SQL, khóa bền vững và xử lý kết quả chưa xác định |

### 3.2 Điều kiện, khóa và tham số chi trả

- Điều kiện lập khoản dùng chung cho tuyến quản trị và luồng tự động: đơn `confirmed`/`completed`; đã qua kỳ chờ sau ngày trả phòng (mặc định 7 ngày); có giao dịch thanh toán `completed`; không có hoàn tiền `pending`/`processing`; chưa có dòng phân bổ; quyết định hủy không thuộc `refund_required` hoặc `manual_review`; tài khoản kết nối sẵn sàng; còn số dư khả dụng.
- Mỗi đơn được phân bổ tối đa một khoản nhờ ràng buộc duy nhất `payout_items.booking_id`.
- Khóa số dư khách sạn theo khách sạn và loại tiền; khi nhận xử lý khóa số dư rồi khóa khoản chi trả; số dư khả dụng trừ nghĩa vụ hoàn đang hoạt động, quyết định hủy còn nghĩa vụ hoàn chưa khớp và khoản chi trả `pending`/`processing`/`retry_scheduled`, loại trừ chính khoản đang xử lý.
- Retry chi trả: tối đa 30 lần, backoff từ 5 phút tăng gấp đôi đến tối đa 24 giờ (theo mã nguồn đã kiểm tra trong B4); lỗi tạm thời chưa tạo giao dịch được hẹn thử lại, lỗi vĩnh viễn chuyển `failed`; cả hai không ghi nhóm bút toán chi trả.
- Khóa chuyển tiền: `payout-<id>`; lần thử lại sau lỗi tạm thời dùng khóa mới theo số lần thử; lần phục hồi sau kết quả chưa xác định dùng lại khóa ban đầu. Cờ tự động lập và tự động xử lý mặc định tắt.
- Giới hạn chưa có bước bảo vệ đầy đủ sau khi khóa idempotent của nhà cung cấp hết hạn nếu chưa lưu được `provider_transfer_id`; nhà cung cấp xác nhận đảo giao dịch chuyển trạng thái `failed` nhưng chưa tự động đảo bút toán sổ cái.

### 3.3 Bảng bút toán minh họa đầy đủ (USD)

Thanh toán 100 USD, phí nền tảng 10 USD, chủ cơ sở được ghi có 90 USD; tỷ lệ phí là ví dụ minh họa, không phải cấu hình vận hành.

| Kịch bản | Sự kiện | Tài khoản | Nợ | Có |
| --- | --- | --- | ---: | ---: |
| A | Thanh toán | Tiền nền tảng | 100,00 | 0,00 |
| A | Thanh toán | Phải trả khách sạn | 0,00 | 90,00 |
| A | Thanh toán | Doanh thu nền tảng | 0,00 | 10,00 |
| A | Hoàn 25 | Phải trả khách sạn | 22,50 | 0,00 |
| A | Hoàn 25 | Doanh thu nền tảng | 2,50 | 0,00 |
| A | Hoàn 25 | Tiền nền tảng | 0,00 | 25,00 |
| A | Chi trả 67,50 | Phải trả khách sạn | 67,50 | 0,00 |
| A | Chi trả 67,50 | Tiền nền tảng | 0,00 | 67,50 |
| B | Thanh toán | Tiền nền tảng | 100,00 | 0,00 |
| B | Thanh toán | Phải trả khách sạn | 0,00 | 90,00 |
| B | Thanh toán | Doanh thu nền tảng | 0,00 | 10,00 |
| B | Chi trả 90 | Phải trả khách sạn | 90,00 | 0,00 |
| B | Chi trả 90 | Tiền nền tảng | 0,00 | 90,00 |
| B | Hoàn 25 | Phải trả khách sạn | 22,50 | 0,00 |
| B | Hoàn 25 | Doanh thu nền tảng | 2,50 | 0,00 |
| B | Hoàn 25 | Tiền nền tảng | 0,00 | 25,00 |

Công thức đảo phí lũy kế: `f_k = round(F * R_k / G) - f_<k`, với `F` phí giao dịch gốc, `G` tổng gốc, `R_k` tổng hoàn lũy kế, `f_<k` phần phí đã đảo trước đó, tất cả theo đơn vị nhỏ nhất.

### 3.4 Thuật toán và trạng thái đầy đủ

- Thuật toán đầy đủ: `alg:payout-claim-full`, `alg:payout-claim` (Phụ lục B).
- Bảng trạng thái chi trả đầy đủ: `tab:payout-status-fields` (Phụ lục B).
- Ca thành phần chi trả ngày 08/12/2026: 17/17 phép kiểm tra đạt, một đơn, một khoản chi trả, một dòng phân bổ, một chuyển tiền mô phỏng; không kiểm chứng khóa số dư đồng thời giữa hoàn tiền và chi trả, không kiểm chứng ngân hàng nhận tiền.
