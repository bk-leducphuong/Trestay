# Đồng bộ phong cách hình bản B - 02/01/2027

Theo yêu cầu của người dùng, toàn bộ 29 sơ đồ trong bản B tiếng Việt đã dùng font serif TeX Gyre Termes, khung chữ nhật vuông, nền trắng và nét đen/xám. Tiêu đề bảng ERD và lớp dùng xám rất nhạt. Sơ đồ ca sử dụng vẫn giữ ellipse, nút quyết định vẫn giữ hình thoi theo ký pháp. Giữ nét đứt để phân biệt đường trả lời, đường sống, phụ thuộc và luồng thử lại.

Cỡ chữ, vị trí nhãn và các khối đã sửa ở các lượt trước được bảo toàn. Nội dung nghiệp vụ, hai đầu quan hệ và hình học các phần tử có sẵn được đối chiếu tự động với bản sao ngay trước lượt chỉnh này. Riêng Hình 4.3 được bổ sung bốn tiêu đề tách rời để tránh lỗi draw.io co chữ tiêu đề swimlane; tên và vị trí các lớp không đổi.

Chín sơ đồ trước đây được lấy từ thư mục dùng chung nay có bản sao tiếng Việt riêng trong `version-b/shared/diagrams/drawio/`; chương và phụ lục bản B trỏ tới các bản xuất mới. Bản A và các nguồn dùng chung/bản tiếng Anh được giữ nguyên. Danh mục bản B hiện có 29 mục cùng fingerprint tham chiếu gốc. Các thay đổi cũ trong working tree được giữ lại.

Biểu đồ 4.23 giữ PGFPlots vector và toàn bộ số liệu, chỉ đổi đường/điểm sang đen. Sáu ảnh giao diện giữ nguyên màu và nội dung gốc.

## Kiểm chứng

- `make -C graduation-report full-b`: thành công, PDF 109 trang. Một lần gọi `xdvipdfmx` bị segmentation fault; dựng lại thành công, bản PDF cuối được mở và render đủ các trang có hình.
- `python3 graduation-report/scripts/check-version-b-drawio.py`: qua với 29 nguồn, đồ thị hợp lệ, fingerprint tham chiếu gốc được bảo toàn và bản xuất hiện hành.
- `validate.py --score` cho cả 29 nguồn: không có lỗi cấu trúc. Các cảnh báo về khung/viền phủ có chủ ý và đường nối được kiểm tra trực quan, không dùng điểm số tự động thay cho xem bản vẽ.
- Đối chiếu tự động nội dung và hình học: qua với 29 sơ đồ; chỉ bổ sung bốn tiêu đề riêng cho Hình 4.3.
- Kiểm tra cả 29 PNG xuất riêng: các kênh RGB bằng nhau, xác nhận đầu ra thang xám. Nguồn không còn font Heros hoặc bo góc.
- Đã xem 29 bản xuất riêng và 35 trang PDF chứa đủ 36 hình có đánh số trong bản cuối. Không thấy chữ tràn, nhãn đè nhau hoặc hình bị cắt. Các ảnh giao diện vẫn có chữ phụ nhỏ do ảnh toàn màn hình.
- Log bản B cuối không có Overfull, thiếu ký tự hoặc tham chiếu chưa định nghĩa.
- `make -C graduation-report vi en`: cả hai bản A up-to-date, không phát sinh thay đổi nguồn bản A.
- `make -C graduation-report check`: vẫn không qua do hồ sơ bản A có sẵn (thiếu `shared/diagrams/legacy-tikz/`, hash nguồn/evidence cũ và whitespace tài liệu nội bộ). Không đổi baseline để che các lỗi đó.

Bản sao trước lượt chỉnh và ảnh kiểm tra nằm trong `build/figure-review/serif-before/`, `serif-after/` (gitignored). Fingerprint trước/sau được lưu riêng trong `evidence/2027-01-02-version-b-serif-style.json`. Bản ghi rà soát trước đây được giữ nguyên như lịch sử.

## Danh mục hình trong bản cuối

Trang là số trang in; trình đọc PDF cộng thêm 15 trang.

| Hình | Trang | Nội dung | Kiểu đầu ra |
| --- | ---: | --- | --- |
| 2.1 | 8 | Biểu đồ ca sử dụng tổng quan | draw.io vector, serif, đen trắng |
| 2.2 | 9 | Phân rã ca sử dụng đặt phòng | draw.io vector, serif, đen trắng |
| 2.3 | 10 | Sơ đồ luồng khái niệm vòng đời đặt phòng và dòng tiền (không phải đặc tả đầy đủ trạng thái) | draw.io vector, serif, đen trắng |
| 2.4 | 15 | Trình tự hủy và hoàn tiền khi có nghĩa vụ hoàn tiền | draw.io vector, serif, đen trắng |
| 4.1 | 26 | Kiến trúc tổng thể, các kênh ứng dụng và ranh giới thành phần | draw.io vector, serif, đen trắng |
| 4.2 | 27 | Các phụ thuộc miền tiêu biểu qua giao diện công khai | draw.io vector, serif, đen trắng |
| 4.3 | 29 | Các lớp mô hình trong vòng đời đặt phòng và hoàn tiền | draw.io vector, serif, đen trắng |
| 4.4 | 30 | ERD rút gọn: khách sạn, loại phòng, số lượng phòng theo ngày và dữ liệu đọc tìm kiếm | draw.io vector, serif, đen trắng |
| 4.5 | 31 | ERD rút gọn: giữ phòng, đơn đặt phòng và điều khoản | draw.io vector, serif, đen trắng |
| 4.6 | 32 | ERD rút gọn: giao dịch, thanh toán và hoàn tiền | draw.io vector, serif, đen trắng |
| 4.7 | 33 | ERD rút gọn: khoản chi trả, phân bổ đơn và sổ cái | draw.io vector, serif, đen trắng |
| 4.8 | 33 | ERD rút gọn: người dùng, khách sạn, vai trò và quyền | draw.io vector, serif, đen trắng |
| 4.9 | 34 | ERD rút gọn: hội thoại, tin nhắn, thông báo và lần gửi | draw.io vector, serif, đen trắng |
| 4.10 | 36 | Luồng định danh và quyết định quyền tại API | draw.io vector, serif, đen trắng |
| 4.11 | 37 | Luồng xử lý tìm kiếm và lựa chọn nơi lưu trú | draw.io vector, serif, đen trắng |
| 4.12 | 39 | Kết quả tìm kiếm khách sạn kèm bộ lọc trên dữ liệu mẫu cục bộ (ảnh chụp ngày 28/12/2026; ảnh khách sạn thiếu do fixture) | Ảnh giao diện gốc |
| 4.13 | 41 | Trình tự giữ phòng và cập nhật số lượng phòng | draw.io vector, serif, đen trắng |
| 4.14 | 42 | Các trạng thái chính của bản ghi giữ phòng | draw.io vector, serif, đen trắng |
| 4.15 | 43 | Lịch quản lý số lượng phòng theo loại phòng | Ảnh giao diện gốc |
| 4.16 | 44 | Các trạng thái chính của đơn đặt phòng | draw.io vector, serif, đen trắng |
| 4.17 | 45 | Kiểm tra thông tin và báo giá tại bước xác nhận đặt phòng | Ảnh giao diện gốc |
| 4.18 | 46 | Báo giá hủy theo điều khoản đã chấp nhận | Ảnh giao diện gốc |
| 4.19 | 48 | Điều kiện lập khoản theo lô, kiểm soát số dư và theo dõi kết quả chi trả chủ cơ sở | draw.io vector, serif, đen trắng |
| 4.20 | 49 | Màn hình tra cứu khoản chi trả ở trạng thái rỗng trên tài khoản mẫu cục bộ | Ảnh giao diện gốc |
| 4.21 | 51 | Tra cứu khách sạn trong quản trị nền tảng | Ảnh giao diện gốc |
| 4.22 | 53 | Luồng GitOps và quan sát trạng thái triển khai mong muốn | draw.io vector, serif, đen trắng |
| 4.23 | 57 | Độ trễ p95 tìm kiếm theo mức tải đọc trong môi trường cục bộ lịch sử | PGFPlots vector đen trắng |
| 5.1 | 61 | Hoàn tác toàn bộ giao dịch giữ phòng nhiều đêm khi một đêm không đủ phòng (ví dụ minh họa) | draw.io vector, serif, đen trắng |
| 5.2 | 65 | Phục hồi hoàn tiền khi worker không nhận được phản hồi trong thời gian chờ | draw.io vector, serif, đen trắng |
| 5.3 | 66 | Các nhóm trạng thái chính của nghĩa vụ hoàn tiền (tách trạng thái nghiệp vụ và thực thi) | draw.io vector, serif, đen trắng |
| 5.4 | 70 | Kết quả xác nhận và kết quả chưa xác định của chuyển tiền chi trả | draw.io vector, serif, đen trắng |
| A.1 | 78 | Phân rã ca sử dụng quản lý số lượng phòng | draw.io vector, serif, đen trắng |
| A.2 | 79 | Phân rã ca sử dụng chi trả | draw.io vector, serif, đen trắng |
| A.3 | 80 | Phân rã ca sử dụng quản trị nền tảng | draw.io vector, serif, đen trắng |
| A.4 | 81 | Sơ đồ hoạt động của quy trình đặt phòng | draw.io vector, serif, đen trắng |
| A.5 | 83 | Trạng thái trình bày và hợp đồng máy chủ | draw.io vector, serif, đen trắng |

## Sắp xếp lại Hình 4.1

Theo yêu cầu giảm độ rối, đặt Keycloak trên API; giao diện–API–Stripe cùng hàng; MySQL–Redis–worker ở hàng tiếp theo; S3 dưới worker. Đường SQL từ worker tới MySQL đi theo hành lang phía dưới; luồng hàng đợi và tệp dùng hành lang riêng. Giữ nguyên các thành phần, nội dung nhãn (chỉ đổi xuống dòng) và hai đầu quan hệ. Đã tăng khung giao diện để đủ chỗ cho chữ. `validate.py --score`: 0 lỗi, 0 cảnh báo, không phát hiện giao cắt/chồng khối. Dựng bản B và kiểm tra sơ đồ qua; đã xem trang PDF 41 (trang in 26).

## Vẽ lại Hình 4.16

Xếp luồng chờ xác nhận → đã xác nhận → đã nhận phòng → hoàn tất theo chiều dọc; đặt hết hạn và vắng mặt bên trái. Ba nhánh hủy có ba hành lang riêng bên phải, nhãn đặt trên đoạn ngang xuất phát tương ứng. Tăng chiều cao khối chờ để chứa đủ tên trạng thái. Giữ nguyên trạng thái, điều kiện chuyển và hai đầu quan hệ. Đã dựng bản B, kiểm tra fingerprint/đồ thị và xem trang PDF 59 (trang in 44). Validator báo 0 lỗi, 0 cảnh báo, không phát hiện giao cắt/chồng khối.

## Sửa mũi tên bị che ở Hình 5.3

Nền trắng của các nhãn độc lập đã che thân mũi tên và một phần đường thử lại. Đưa nhãn điều kiện sang bên phải thân mũi tên, cho nhãn nền trong suốt, chuyển hai vòng thử lại sang hành lang ngoài và căn chính xác cổng vào nhánh xem xét thủ công. Giữ nguyên nét đứt có chủ đích cho thử lại. Nội dung và hai đầu quan hệ được đối chiếu giữ nguyên hoàn toàn. Dựng bản B và kiểm tra sơ đồ qua; validator 0 lỗi/cảnh báo/giao cắt/chồng khối; đã xem trang PDF 80 (trang in 65).

## Thu nhỏ và căn giữa nhãn Hình 5.3

Theo lựa chọn tiếp của người dùng, đưa nhãn điều kiện về giữa các đoạn mũi tên và giảm về 22 px; chừa nền trắng gọn theo hai hoặc ba dòng chữ. Căn lại bốn cổng đích vào giữa cạnh trên. Giữ nguyên chữ trong các trạng thái, nội dung nhãn và hai đầu quan hệ. Đã dựng lại, kiểm tra sơ đồ và xem trang PDF 80 (trang in 65); log cuối không có overflow, thiếu ký tự hoặc tham chiếu chưa định nghĩa.

## Thu nhỏ nhãn Hình 5.4 theo Hình 5.3

Giảm các nhãn mũi tên, nhãn nhánh alt, ghi chú timeout và ghi chú cuối hình xuống 22 px; giữ tiêu đề tác nhân 26 px. Căn giữa nhãn trả lời của nhà cung cấp theo đoạn mũi tên. Nội dung và hai đầu quan hệ giữ nguyên. Dựng và kiểm tra sơ đồ qua; đã xem trang PDF 84 (trang in 69); log cuối không có overflow, thiếu ký tự hoặc tham chiếu chưa định nghĩa.

## Loại bỏ khoảng đứt bất thường trên đường sống Hình 5.4

Bỏ nền trắng các nhãn, ngắt dòng cho chữ nằm trong khoảng 224 px giữa các cột; đưa nhãn giao tiếp Stripe vào khoảng MySQL–Stripe để tránh đường sống MySQL. Thu ghi chú timeout vào giữa payout–MySQL. Đường sống bắt đầu từ đáy tiêu đề và có nét đứt đều 6/4. Cỡ nhãn vẫn 22 px. Nội dung (sau chuẩn hóa xuống dòng) và các đầu mũi tên được bảo toàn. Kiểm tra tọa độ xác nhận không ô nhãn nào cắt qua bốn đường sống. Dựng và kiểm tra sơ đồ qua; đã xem trang PDF 84 (trang in 69), log cuối không có lỗi tràn/thiếu ký tự/tham chiếu.
