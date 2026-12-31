# Trestay Version B — Đặc tả yêu cầu và mã định danh nội bộ

Ngày lập/cập nhật: 30/12/2026  
Phạm vi: tài liệu kỹ thuật nội bộ đi kèm Chương 2 Version B; **không biên dịch vào PDF nộp**.  
Mục đích: lưu giữ đầy đủ mã định danh `UC`, `FR`, `NFR`, đặc tả chi tiết của sáu chức năng và ma trận truy vết sau khi Chương 2 được biên tập theo định hướng trình bày bằng tên nghiệp vụ. Nội dung dưới đây giữ nguyên phạm vi, quy tắc và giới hạn của bản thảo B5; không thay đổi chức năng thực tế của hệ thống.

## 1. Ánh xạ mã cũ sang tên chức năng trong Chương 2

| Mã cũ | Tên chức năng trong báo cáo | Vị trí mới | Mã bảng còn dùng (nếu có) |
| --- | --- | --- | --- |
| UC-01 | Tìm kiếm và lựa chọn nơi lưu trú | Mục 2.4.1 | — (trình bày bằng văn xuôi) |
| UC-02 | Giữ phòng và tạo đơn đặt phòng | Mục 2.4.2 | `tab:uc-booking` |
| UC-03 | Thanh toán và xác nhận | Mục 2.4.3 | — (trình bày bằng văn xuôi) |
| UC-04 | Hủy và theo dõi hoàn tiền | Mục 2.4.4 | `tab:uc-cancellation`, `fig:usecase-refund` |
| UC-05 | Quản lý số lượng phòng và quá trình lưu trú | Mục 2.4.5 | — (trình bày bằng văn xuôi) |
| UC-06 | Lập và xử lý chi trả chủ cơ sở | Mục 2.4.6 | `tab:uc-payout` |

Các mã `FR-01`–`FR-19` và `NFR-01`–`NFR-07` vẫn được giữ trong tài liệu này để đối chiếu với thiết kế, kiểm thử và Phụ lục A; chính văn Chương 2 chỉ dùng tên và mô tả nghiệp vụ.

## 2. Danh mục use case đầy đủ (trạng thái B5)

### UC-01 — Tìm kiếm và lựa chọn nơi lưu trú

| Mục | Đặc tả |
| --- | --- |
| Tác nhân | Khách; dữ liệu danh mục và số lượng phòng là nguồn nội bộ |
| Mục tiêu | Tìm lựa chọn phòng còn đủ cho toàn bộ kỳ lưu trú, kèm giá và điều kiện tại thời điểm truy vấn |
| Kích hoạt | Khách nhập điểm đến hoặc từ khóa cùng ngày nhận, ngày trả phòng, số khách và số phòng |
| Điều kiện trước | Kỳ lưu trú hợp lệ, số đêm và số phòng dương |
| Luồng 1 | Hệ thống kiểm tra thông tin tìm kiếm và xác định phạm vi khách sạn ứng viên phù hợp với điểm đến và bộ lọc tĩnh |
| Luồng 2 | Với từng ứng viên, hệ thống xác định các loại phòng đáp ứng đủ mọi đêm của kỳ lưu trú, đủ số lượng phòng và sức chứa cho số khách |
| Luồng 3 | Hệ thống tính giá theo kỳ lưu trú, áp dụng ưu đãi công khai nếu có và lọc theo điều kiện về giá, hủy hoặc thanh toán mà khách chọn |
| Luồng 4 | Hệ thống xếp hạng, tính tổng số kết quả, chia trang và trả danh sách kèm lựa chọn phòng tiêu biểu |
| Ngoại lệ | Ngày hoặc số khách không hợp lệ bị từ chối; không có lựa chọn phù hợp thì trả trang kết quả rỗng |
| Điều kiện sau | Khách nhận thông tin tại thời điểm truy vấn; hệ thống không phân bổ hay giữ phòng ở bước này |

### UC-02 — Giữ phòng và tạo đơn đặt phòng

| Mục | Đặc tả |
| --- | --- |
| Tác nhân | Khách đã xác thực |
| Mục tiêu | Giữ chỗ tạm thời cho lựa chọn phòng và chuyển thành đơn đặt phòng khi khách xác nhận |
| Kích hoạt | Khách chọn phòng và tiếp tục bước xác nhận đặt phòng |
| Điều kiện trước | Phòng, ngày và số lượng hợp lệ; còn đủ phòng cho mọi đêm của kỳ lưu trú |
| Luồng 1 | Hệ thống kiểm tra điều kiện cơ bản, báo giá và tạo bản ghi giữ phòng có thời hạn mặc định mười lăm phút; nếu không giữ được thì không có bản ghi giữ hay phân bổ phòng một phần nào |
| Luồng 2 | Hệ thống trả mã giữ phòng và thời điểm hết hạn; khách xem lại giá, điều khoản hủy và chính sách thanh toán |
| Luồng 3 | Khách xác nhận; hệ thống kiểm tra bản ghi giữ phòng còn hiệu lực, thuộc khách và chưa được sử dụng |
| Luồng 4 | Hệ thống kiểm tra lại giá và điều kiện đã hiển thị; nếu có thay đổi, khách phải xem lại trước khi tiếp tục |
| Luồng 5 | Khi xác nhận hợp lệ, hệ thống ghi nhận đơn đặt phòng với phòng, kỳ lưu trú, giá, điều khoản và chính sách thanh toán; số phòng chuyển từ giữ chỗ sang đã đặt |
| Ngoại lệ | Không đủ phòng hoặc không tạo được bản ghi giữ: toàn bộ thay đổi của lần tạo giữ được hoàn tác; giữ phòng hết hạn hoặc không hợp lệ bị từ chối; yêu cầu gửi lặp không tạo đơn thứ hai; giá hoặc ưu đãi thay đổi cần khách xác nhận lại. Nếu bước xác nhận đơn thất bại, các thay đổi của lần xác nhận được hoàn tác; bản ghi giữ hiện có không tự động bị giải phóng chỉ vì lần xác nhận đó thất bại mà tiếp tục theo trạng thái, thời hạn hoặc thao tác giải phóng hiện hành |
| Điều kiện sau | Khi xác nhận thành công, đơn đặt phòng và phân bổ phòng được ghi nhận cùng nhau. Khi tạo giữ phòng thất bại, không có bản ghi giữ hay phân bổ phòng một phần. Khi xác nhận thất bại, trạng thái trước lần xác nhận được giữ lại; bản ghi giữ hiện có không bị coi là đã giải phóng |

### UC-03 — Thanh toán và xác nhận

| Mục | Đặc tả |
| --- | --- |
| Tác nhân | Khách, nhà cung cấp dịch vụ thanh toán (Stripe) |
| Mục tiêu | Ghi nhận thanh toán cho đơn trả trước và cập nhật trạng thái đơn theo kết quả đã xác minh |
| Điều kiện trước | Đơn trả trước thuộc khách và đang ở trạng thái đủ điều kiện thanh toán |
| Luồng 1 | Hệ thống tạo hoặc lấy yêu cầu thanh toán gắn với đơn đặt phòng |
| Luồng 2 | Khách hoàn tất tương tác thanh toán trên trang của nhà cung cấp |
| Luồng 3 | Hệ thống nhận và xác minh thông báo thanh toán từ nhà cung cấp, đối chiếu với đơn và giao dịch liên quan |
| Luồng 4 | Hệ thống ghi nhận kết quả đã xác minh; giao diện đọc lại trạng thái mới nhất từ máy chủ |
| Ngoại lệ | Thông báo đã xử lý được xác nhận lại mà không tạo tác động lặp; thông báo đang xử lý yêu cầu gửi lại sau; thông báo không khớp bị từ chối |
| Điều kiện sau | Chỉ thông báo đã xác minh mới quyết định trạng thái thanh toán; việc chuyển hướng khách về ứng dụng không phải bằng chứng đã thanh toán |

### UC-04 — Hủy và theo dõi hoàn tiền

| Mục | Đặc tả |
| --- | --- |
| Tác nhân | Khách sở hữu đơn đặt phòng; nhân viên theo dõi; tiến trình xử lý hoàn tiền |
| Mục tiêu | Hủy đơn theo điều khoản đã chấp nhận và theo dõi riêng việc hoàn tiền |
| Điều kiện trước | Đơn cho phép chuyển sang hủy; có báo giá hủy còn hiệu lực tính từ điều khoản đã lưu |
| Luồng 1 | Hệ thống đọc đơn, điều khoản đã lưu và số tiền còn đủ điều kiện hoàn trả |
| Luồng 2 | Hệ thống trả mã báo giá hủy có thời hạn ngắn (hiện tại năm phút) để khách xem số tiền hoàn dự kiến |
| Luồng 3 | Khách xác nhận bằng mã báo giá; hệ thống kiểm tra lại điều khoản và số tiền |
| Luồng 4 | Hệ thống ghi nhận quyết định hủy, giải phóng phần phòng đã đặt và tạo nghĩa vụ hoàn tiền nếu phát sinh |
| Luồng 5 | Tiến trình nền thực hiện nghĩa vụ hoàn tiền với nhà cung cấp và đối soát kết quả; khách theo dõi trạng thái hoàn tiền |
| Ngoại lệ | Báo giá hết hạn cần lấy lại; báo giá không khớp bị từ chối; thiếu dữ liệu điều khoản hoặc kết quả nhà cung cấp chưa rõ được chuyển để đối soát hoặc xem xét |
| Điều kiện sau | Quyết định hủy và trạng thái hoàn tiền được theo dõi riêng; lỗi nhà cung cấp không xóa nghĩa vụ hoàn tiền đã phát sinh |

### UC-05 — Quản lý số lượng phòng và quá trình lưu trú

| Mục | Đặc tả |
| --- | --- |
| Tác nhân | Nhân viên có quyền trong khách sạn |
| Mục tiêu | Điều chỉnh giá, tổng số phòng mở bán, trạng thái ngày và theo dõi lượt lưu trú trong phạm vi khách sạn |
| Kích hoạt | Nhân viên sửa giá, tổng phân bổ, trạng thái bán hoặc trạng thái lưu trú của đơn |
| Điều kiện trước | Tài nguyên thuộc khách sạn mà người dùng được cấp quyền; dữ liệu nhập hợp lệ |
| Luồng 1 | Nhân viên chọn loại phòng, danh sách ngày hoặc khoảng ngày và trường cần thay đổi |
| Luồng 2 | Hệ thống kiểm tra quyền, điều kiện dữ liệu và cập nhật thông tin ngày trong phạm vi khách sạn |
| Luồng 3 | Hệ thống không cho phép sửa trực tiếp số phòng đang giữ hoặc đã đặt; thay đổi khả dụng được thông báo cho các kênh liên quan |
| Lưu trú | Đơn được xác nhận, nhận phòng, hoàn tất hoặc chuyển sang hủy/vắng mặt theo quy tắc và quyền được phép |
| Ngoại lệ | Thiếu giá khi tạo ngày mới hoặc giảm tổng phân bổ thấp hơn số phòng đã đặt bị từ chối |
| Điều kiện sau | Giá, tổng phân bổ hoặc trạng thái ngày được cập nhật đúng quyền và có truy vết; trạng thái lưu trú phản ánh đúng quy trình |

### UC-06 — Lập và xử lý chi trả chủ cơ sở

| Mục | Đặc tả |
| --- | --- |
| Tác nhân | Nhân viên có quyền tài chính; tiến trình nền theo lịch; nhà cung cấp dịch vụ thanh toán (Stripe Connect) |
| Mục tiêu | Lập khoản chi trả cho chủ cơ sở từ các đơn đủ điều kiện theo quy tắc và theo dõi kết quả chuyển tiền |
| Điều kiện trước | Đơn ở trạng thái đã xác nhận hoặc hoàn tất, đã qua kỳ chờ sau ngày trả phòng (mặc định bảy ngày), có giao dịch thanh toán hoàn tất, không có yêu cầu hoàn tiền đang chờ/xử lý, chưa được phân bổ và không thuộc quyết định hủy cần hoàn tiền/xem xét thủ công; tài khoản kết nối sẵn sàng; còn số dư khả dụng |
| Luồng 1 | Nhân viên có quyền kích hoạt lập khoản theo lô cho phạm vi khách sạn (hoặc tiến trình nền tự động khi được bật); hệ thống chọn đơn thỏa điều kiện theo quy tắc, không cho nhân viên tự chọn từng dòng hay tự nhập số tiền |
| Luồng 2 | Hệ thống loại đơn còn hoàn tiền đang chờ/xử lý, đơn đã phân bổ và quyết định hủy cần hoàn/xem xét; nhóm theo khách sạn, chủ cơ sở và loại tiền tệ |
| Luồng 3 | Hệ thống kiểm tra số dư khả dụng và tài khoản kết nối, tạo khoản chi trả và phân bổ mỗi đơn đặt phòng vào tối đa một khoản chi trả |
| Luồng 4 | Hệ thống gửi yêu cầu chuyển tiền với định danh ổn định cho khoản chi trả và ghi nhận kết quả nhà cung cấp trả về |
| Luồng 5 | Hệ thống đối soát kết quả, ghi nhận nghĩa vụ đã chi trả và cập nhật trạng thái để nhân viên theo dõi; lỗi tạm thời có thể lên lịch thử lại, lỗi vĩnh viễn chuyển thất bại |
| Ngoại lệ | Tài khoản kết nối chưa sẵn sàng, số dư không đủ, đơn đã được phân bổ hoặc kết quả chuyển tiền chưa xác định |
| Điều kiện sau | Khoản chi trả và việc phân bổ đơn được theo dõi được; kết quả chuyển tiền sang tài khoản kết nối chưa đồng nghĩa tiền đã vào tài khoản ngân hàng của chủ cơ sở |

## 3. Danh mục yêu cầu chức năng đầy đủ

| Mã | Yêu cầu và điều kiện quan sát | Mô-đun phụ trách | Nhóm chức năng trong Chương 2 |
| --- | --- | --- | --- |
| FR-01 | Tìm khách sạn có lựa chọn phòng khả dụng trong toàn bộ kỳ lưu trú | Search / inventory | Tìm kiếm và lựa chọn nơi lưu trú |
| FR-02 | Báo giá theo phòng, số lượng và điều kiện hiện tại | Booking / promotion | Tìm kiếm và báo giá |
| FR-03 | Giữ phòng có thời hạn và có thể giải phóng | Booking / inventory | Giữ phòng |
| FR-04 | Tạo đơn đặt phòng gắn với định danh của yêu cầu | Booking | Tạo đơn đặt phòng |
| FR-05 | Phân biệt trả trước và trả tại cơ sở | Booking / payment | Thanh toán và xác nhận |
| FR-06 | Xử lý sự kiện thanh toán đã xác minh | Payment | Thanh toán và xác nhận |
| FR-07 | Tính số tiền khi hủy dựa trên điều khoản đã lưu; kết quả có thời hạn | Booking | Hủy và theo dõi hoàn tiền |
| FR-08 | Theo dõi quyết định hủy và nghĩa vụ hoàn riêng | Booking / payment | Hủy và theo dõi hoàn tiền |
| FR-09 | Quản lý số lượng phòng và giá theo ngày trong phạm vi quyền | Inventory | Quản lý phòng và lưu trú |
| FR-10 | Chuyển trạng thái lưu trú theo quy tắc | Booking | Quản lý phòng và lưu trú |
| FR-11 | Lập khoản chi trả và phân bổ đơn đặt phòng truy vết được | Payout | Lập và xử lý chi trả chủ cơ sở |
| FR-12 | Ghi nhóm bút toán cân bằng theo sự kiện | Payment | Lập và xử lý chi trả / sổ cái |
| FR-13 | Quản lý ưu đãi, giới hạn và vòng đời sử dụng | Promotion | Chức năng hỗ trợ |
| FR-14 | Lưu hội thoại, tin nhắn và trạng thái đọc | Messaging | Chức năng hỗ trợ |
| FR-15 | Tạo thông báo và gửi theo kênh có tiến độ | Notification | Chức năng hỗ trợ |
| FR-16 | Lưu tệp đa phương tiện và các phiên bản đã qua xử lý, có theo dõi trạng thái | Media / catalog | Chức năng hỗ trợ |
| FR-17 | Quản lý đánh giá và phản hồi theo quyền | Review | Chức năng hỗ trợ |
| FR-18 | Thống kê và khám phá từ sự kiện phân tích | Analytics | Chức năng hỗ trợ |
| FR-19 | Quản trị tài nguyên theo khách sạn và toàn cục | Identity / superadmin | Quản trị hệ thống |

## 4. Nhóm yêu cầu phi chức năng đầy đủ

| Mã | Nhóm trong Chương 2 | Điều kiện cần duy trì | Cách kiểm chứng và giới hạn |
| --- | --- | --- | --- |
| NFR-01 | Tính nhất quán dữ liệu | Số phòng không âm; tổng số phòng đang giữ và đã đặt không vượt tổng phân bổ cho từng ngày; giữ phòng cho toàn bộ kỳ lưu trú | Tranh chấp trên MySQL; đối chiếu số lượng phòng với bản ghi nghiệp vụ; kiểm tra lỗi giữa các đêm; chưa bao phủ mọi luồng quản trị |
| NFR-02 | Tính nhất quán dữ liệu | Thử lại cùng một yêu cầu không tạo thêm đơn hoặc tác động nghiệp vụ ngoài dự kiến | Cùng khóa và nội dung; khóa trùng với nội dung khác; xử lý trùng; mất phản hồi; không suy ra exactly-once cho mọi hệ thống ngoài |
| NFR-03 | Độ tin cậy và khả năng phục hồi | Có thể phục hồi xử lý nghĩa vụ tài chính và đối soát sổ cái | Đối chiếu nhà cung cấp, dữ liệu SQL và sổ cái; giữ trạng thái chưa xác định; ca mô phỏng nhỏ, chưa phải nhà cung cấp thật |
| NFR-04 | Bảo mật và phân quyền | Người dùng chỉ thao tác trên tài nguyên được cấp quyền | Kiểm tra chéo khách sạn, thiếu quyền, truy cập đơn của người khác; nhật ký quyền quản trị nền tảng |
| NFR-05 | Hiệu năng | Duy trì mức tải trong môi trường được công bố | Tốc độ gửi mục tiêu và thông lượng đạt được, p95/p99, tỷ lệ lỗi, lượt lặp bị bỏ qua theo từng lần chạy; không phải năng lực tối đa hay SLA |
| NFR-06 | Độ tin cậy và khả năng phục hồi | Gián đoạn và phục hồi quan sát được | Cửa sổ lỗi cùng trục thời gian, chỉ số hàng đợi, nhóm kết nối và cơ sở dữ liệu; mười phút ổn định không chứng minh độ bền nhiều giờ |
| NFR-07 | Khả năng mở rộng và bảo trì | Mô-đun và giao diện hỗ trợ bảo trì, thao tác rõ ràng | Kiểm tra kiến trúc, kiểm thử giao diện người dùng và rà soát giao diện; chưa thay thế kiểm thử độ bao phủ toàn hệ thống |

## 5. Ma trận truy vết rút gọn (chuyển từ Chương 2 B5)

| Nhóm | Yêu cầu / mã | Thiết kế và hành vi chính | Kiểm chứng / giới hạn |
| --- | --- | --- | --- |
| Tìm kiếm | UC-01; FR-01 | Chương 4 `sec:search-design`: luồng tìm kiếm, khả dụng toàn kỳ, giá và xếp hạng | Kiểm thử tìm kiếm; chưa có đánh giá chất lượng xếp hạng độc lập |
| Giữ phòng, đặt phòng | UC-02; FR-02–04 | Chương 4 `sec:checkout-design`; Chương 5 `sec:inventory-contribution`: cập nhật có điều kiện và giao dịch toàn kỳ | Ca tranh chấp lịch sử; bộ kiểm thử tích hợp; giới hạn quản trị số phòng |
| Thanh toán, lưu trú | UC-03; FR-05–06, FR-10 | Chương 4 `sec:payment-design`: hai phương thức thanh toán, xác minh thông báo, trạng thái lưu trú | Kiểm thử tích hợp; nhà cung cấp thanh toán được mô phỏng trong ca tài chính |
| Hủy, hoàn tiền | UC-04; FR-07–08 | Chương 4 `sec:cancellation-design`; Chương 5 `sec:finance-contribution`: báo giá hủy, giải phóng phòng, nghĩa vụ hoàn tiền; phục hồi khi mất phản hồi | Ca mô phỏng hoàn tiền; chưa phải nhà cung cấp thật hay SLA hoàn tiền |
| Quản lý phòng, lưu trú | UC-05; FR-09–10 | Chương 4 `sec:checkout-design`: quản trị ngày, giá, trạng thái và lượt lưu trú | Kiểm thử quản trị; ghi nhận khoảng trống kiểm tra số phòng đang giữ khi giảm phân bổ |
| Chi trả chủ cơ sở | UC-06; FR-11–12 | Chương 4 `sec:payout-design`; Chương 5 `sec:payout-contribution`: phân bổ, số dư, chuyển tiền, sổ cái và bảo toàn nghĩa vụ | Ca thành phần mô phỏng; chưa kiểm chứng quy mô lớn hay tiền vào ngân hàng |
| Hỗ trợ | FR-13–19 | Chương 4 `sec:support-design`: ưu đãi, thông báo, hội thoại, tệp, đánh giá, phân tích, quản trị | Mô tả phạm vi triển khai; không xem là đóng góp kỹ thuật độc lập |
| Chất lượng | NFR-01–07 | Chương 4: kiến trúc, dữ liệu, triển khai và đánh giá; Chương 5: các cơ chế bảo vệ | Bảng kết quả kiểm thử, tranh chấp, tài chính, tải; giữ giới hạn dữ liệu và môi trường |

## 6. Ma trận theo từng mã (đối chiếu Phụ lục A B5)

### 6.1 Ca sử dụng

| Mã | Ca sử dụng | Yêu cầu và thiết kế / thực hiện | Bằng chứng và giới hạn |
| --- | --- | --- | --- |
| UC-01 | Tìm kiếm và lựa chọn nơi lưu trú | FR-01–02; Chương 4 `sec:search-design`; dữ liệu tổng hợp và khả dụng toàn kỳ | TC-04–06; kiểm thử tìm kiếm; chưa có đánh giá chất lượng xếp hạng hay hiệu năng tìm kiếm riêng |
| UC-02 | Giữ phòng và tạo đơn đặt phòng | FR-03–04; Chương 4 `sec:checkout-design`; Chương 5 `sec:inventory-contribution`; cập nhật có điều kiện và giao dịch toàn kỳ | TC-01–03, TC-07, TC-17; tranh chấp lịch sử và tích hợp; giới hạn quản trị số phòng đang giữ |
| UC-03 | Thanh toán và xác nhận | FR-05–06, FR-10; Chương 4 `sec:payment-design`; xác minh thông báo và trạng thái lưu trú | TC-14–16; tích hợp; nhà cung cấp thanh toán thật chưa được kiểm chứng |
| UC-04 | Hủy và theo dõi hoàn tiền | FR-07–08, FR-12; Chương 4 `sec:cancellation-design`; Chương 5 `sec:finance-contribution`; nghĩa vụ và phục hồi | TC-08–13, TC-18; ca mô phỏng nhỏ; chưa phải SLA hay nhà cung cấp thật |
| UC-05 | Quản lý số lượng phòng và lưu trú | FR-09–10; Chương 4 `sec:checkout-design`, `sec:payment-design`; lịch phòng và chuyển trạng thái lưu trú | Kiểm thử giao diện, đơn vị và tích hợp; chưa xét số phòng đang giữ khi giảm tổng phân bổ |
| UC-06 | Lập và xử lý chi trả chủ cơ sở | FR-11–12; Chương 4 `sec:payout-design`; Chương 5 `sec:payout-contribution`; phân bổ, số dư và ghi sổ | TC-19–20; ca thành phần mô phỏng; chưa kiểm chứng tranh chấp hoàn tiền–chi trả hay ngân hàng nhận tiền |

### 6.2 Yêu cầu chức năng

| Mã | Yêu cầu và điều kiện quan sát | Thiết kế / thực hiện | Bằng chứng, giới hạn |
| --- | --- | --- | --- |
| FR-01 | Tìm khách sạn có lựa chọn phòng khả dụng trong toàn bộ kỳ lưu trú | Chương 4 `sec:search-design`; truy vấn khả dụng theo ngày | TC-04–06; tích hợp tìm kiếm; không bảo đảm chất lượng xếp hạng |
| FR-02 | Báo giá theo phòng, số lượng và điều kiện hiện tại | Chương 4 `sec:search-design`, `sec:checkout-design`; tính giá và ưu đãi | Kiểm thử đơn vị báo giá; giá hiển thị không phải cam kết phân bổ |
| FR-03 | Giữ phòng có thời hạn và có thể giải phóng | Chương 4 `sec:checkout-design`; Chương 5 `sec:inventory-contribution`; trạng thái giữ và cập nhật có điều kiện | TC-01–03, TC-07; tranh chấp lịch sử; giới hạn quản trị |
| FR-04 | Tạo đơn đặt phòng gắn với định danh của yêu cầu | Chương 4 `sec:checkout-design`; khóa giữ, kiểm tra hạn và chuyển giữ sang đặt | TC-17; tích hợp; chưa kiểm chứng mọi cách gửi lặp ngoài phạm vi |
| FR-05 | Phân biệt trả trước và trả tại cơ sở | Chương 4 `sec:payment-design`; chính sách thanh toán lưu theo đơn | Kiểm thử đơn vị/giao diện; chưa phải kiểm chứng thanh toán thật |
| FR-06 | Xử lý sự kiện thanh toán đã xác minh | Chương 4 `sec:payment-design`; xác minh chữ ký và nhật ký sự kiện | TC-14–16; tích hợp; nhà cung cấp thật chưa kiểm chứng |
| FR-07 | Tính số tiền khi hủy dựa trên điều khoản đã lưu; kết quả có thời hạn | Chương 4 `sec:cancellation-design`; điều khoản snapshot và báo giá hủy | Kiểm thử đơn vị báo giá; giao diện hủy; giá trị minh họa không phải đo |
| FR-08 | Theo dõi quyết định hủy và nghĩa vụ hoàn riêng | Chương 4 `sec:cancellation-design`; Chương 5 `sec:finance-contribution`; nghĩa vụ và đối soát | TC-08–13, TC-18; mô phỏng nhỏ; không SLA |
| FR-09 | Quản lý số lượng phòng và giá theo ngày trong phạm vi quyền | Chương 4 `sec:checkout-design`, `sec:authentication`; cập nhật theo quyền khách sạn | Giao diện quản trị và tích hợp; giảm tổng chưa xét số đang giữ |
| FR-10 | Chuyển trạng thái lưu trú theo quy tắc | Chương 4 `sec:payment-design`; bảng chuyển trạng thái ở Phụ lục A `app:transitions` | Kiểm thử đơn vị/quản trị; bảng quản trị không thay thế luồng nền |
| FR-11 | Lập khoản chi trả và phân bổ đơn đặt phòng truy vết được | Chương 4 `sec:payout-design`; Chương 5 `sec:payout-contribution`; ràng buộc phân bổ duy nhất | TC-19–20; ca thành phần; chưa kiểm chứng đồng thời hoàn tiền–chi trả |
| FR-12 | Ghi nhóm bút toán cân bằng theo sự kiện | Chương 4 `sec:payout-design`; Chương 5 `sec:payout-contribution`; khóa nhóm và kiểm tra cân bằng | TC-10–12; tích hợp; nhánh đảo chi trả chưa tự động |
| FR-13 | Quản lý ưu đãi, giới hạn và vòng đời sử dụng | Chương 4 `sec:support-design`; kiểm tra hạn mức và phiên bản ưu đãi | Có trong mã nguồn và kiểm thử liên quan; chưa đánh giá hiệu quả tiếp thị |
| FR-14 | Lưu hội thoại, tin nhắn và trạng thái đọc | Chương 4 `sec:support-design`; bản ghi bền vững và định danh phía gửi | Có mô hình/API; chưa đánh giá tin cậy sâu |
| FR-15 | Tạo thông báo và gửi theo kênh có tiến độ | Chương 4 `sec:support-design`; bản ghi gửi và tín hiệu Socket.IO | Có mô hình/API; tín hiệu không thay thế bản ghi |
| FR-16 | Lưu tệp đa phương tiện và biến thể đã xử lý, có theo dõi trạng thái | Chương 4 `sec:support-design`; lưu trữ đối tượng và bản ghi SQL | Có mô hình/API; không gộp chung giao dịch tệp với SQL |
| FR-17 | Quản lý đánh giá và phản hồi theo quyền | Chương 4 `sec:support-design`; đánh giá theo đơn và khách sạn | Có nguồn/API; chưa có đánh giá chất lượng gợi ý |
| FR-18 | Thống kê và khám phá từ sự kiện phân tích | Chương 4 `sec:support-design`; ghi nhận sự kiện và truy vấn tổng hợp | Có nguồn/API; không làm thay đổi nghiệp vụ đơn |
| FR-19 | Quản trị tài nguyên theo khách sạn và toàn cục | Chương 4 `sec:authentication`, `sec:support-design`; quyền và phạm vi khách sạn | Kiểm thử giao diện/quyền; chưa kiểm toán bảo mật độc lập |

### 6.3 Yêu cầu phi chức năng

| Mã | Điều kiện cần duy trì | Thiết kế / đo lường | Bằng chứng và giới hạn |
| --- | --- | --- | --- |
| NFR-01 | Số phòng không âm; tổng đang giữ và đã đặt không vượt tổng phân bổ từng ngày; giữ cho toàn kỳ | Chương 5 `sec:inventory-contribution`; điều kiện UPDATE và giao dịch toàn kỳ | Tranh chấp lịch sử và tích hợp; chưa bao phủ luồng quản trị giảm tổng |
| NFR-02 | Thử lại cùng yêu cầu không tạo thêm đơn hoặc tác động ngoài dự kiến | Chương 4 `sec:checkout-design`; Chương 5 `sec:finance-contribution`; khóa và định danh ổn định | TC-08, TC-13, TC-17–18; không suy ra exactly-once toàn hệ thống |
| NFR-03 | Có thể phục hồi xử lý nghĩa vụ tài chính và đối soát sổ cái | Chương 5 `sec:finance-contribution`, `sec:payout-contribution`; trạng thái chưa xác định và đối soát | Ca mô phỏng nhỏ; chưa phải nhà cung cấp thật hay quy mô lớn |
| NFR-04 | Người dùng chỉ thao tác trên tài nguyên được cấp quyền | Chương 4 `sec:authentication`; kiểm tra quyền theo khách sạn/tài nguyên | Ma trận quyền và kiểm thử giao diện/tích hợp; chưa kiểm toán bảo mật độc lập |
| NFR-05 | Duy trì mức tải trong môi trường được công bố | Chương 4 `sec:performance-evaluation`; tốc độ gửi, p95/p99, lỗi, lượt bỏ | Ba lần 30 yêu cầu/giây, cache ấm, cục bộ; không phải năng lực tối đa hay SLA |
| NFR-06 | Gián đoạn và phục hồi quan sát được | Chương 4 `sec:scope-evaluation`; lịch sử P7 và cửa sổ lỗi | Lần phục hồi không đạt hiệu năng, môi trường chưa kết luận; mười phút không chứng minh bền nhiều giờ |
| NFR-07 | Mô-đun và giao diện hỗ trợ bảo trì, thao tác rõ ràng | Chương 4 `sec:architecture`; kiểm tra kiến trúc và kiểm thử giao diện | Kiểm tra kiến trúc, 1.195 ca đơn vị và giao diện; chưa thay thế độ bao phủ toàn hệ thống |

## 7. Ghi chú bảo toàn

- Các bảng mã đầy đủ trong Phụ lục A (`tab:trace-uc`, `tab:trace-fr`, `tab:trace-nfr`, `tab:permissions`, `tab:api-contracts`, `tab:booking-transitions`) vẫn thuộc diện chuyển vào hồ sơ kỹ thuật nội bộ ở nhiệm vụ B6-07; tài liệu này giữ bản sao đối chiếu cho Chương 2.
- Không thay đổi số liệu thực nghiệm, kết luận hay giới hạn gốc; mọi kết quả không đạt hoặc chưa đủ dữ liệu vẫn được giữ nguyên trạng trong các bảng đối chiếu.
- Không sửa Version A, mã nguồn ứng dụng và dữ liệu kiểm thử gốc trong quá trình biên tập.
