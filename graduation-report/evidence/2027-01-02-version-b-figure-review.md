# Rà soát hình vẽ bản B tiếng Việt - 02/01/2027

Đã kiểm tra trực quan toàn bộ **36 hình có đánh số**: 29 sơ đồ draw.io, 6 ảnh giao diện và 1 biểu đồ PGFPlots. Danh mục được đối chiếu với `.lof` của bản PDF biên dịch cuối. Con số 37 trong cập nhật ban đầu có tính nhầm một dòng dẫn chiếu trong thân bài.

Đã chỉnh sửa 10 sơ đồ bằng draw.io và xuất lại PDF vector có nhúng nguồn. Không sửa các tệp TeX trong lần rà soát này. Giữ nguyên các chỉnh sửa đã có trước phiên làm việc, bao gồm `refund-roles.drawio` và nội dung các chương. Bản PDF đầu vào 109 trang được giữ ở `build/figure-review/before/report.pdf`; bản dựng cuối có 108 trang do phân trang lại sau thay đổi kích thước sơ đồ.

## Các lỗi đã sửa

- Sáu ERD: tiêu đề swimlane bị draw.io co xuống cỡ rất nhỏ dù nguồn khai báo 26 px; thay bằng tiêu đề riêng 28 px, vẫn chỉnh sửa từng bảng/trường được. Khoảng cách hai cột tăng từ 20 lên 100 px; cột kiểu dữ liệu tăng từ 180 lên 210 px. Thêm viền ngoài để nền hàng không che mất nét biên. Giữ nguyên tên bảng, trường, kiểu, ghi chú và hai đầu quan hệ.
- Định danh và giữ phòng: làm đậm nét đường sống và mũi tên; nhãn định danh được ngắt dòng chủ động, khoảng trả lời tăng 30 px.
- Kiến trúc tổng thể: nhãn phía trên được đặt trong khoảng trống riêng, tránh dính chữ giữa xác minh JWT, thanh toán và webhook.
- Hoàn tác giao dịch: nhãn điều kiện không còn tràn sang lề phải.

## Danh mục kiểm tra từng hình

Trang dưới đây là số trang in của báo cáo cuối; vị trí trong trình đọc PDF lớn hơn 15 trang. “Giữ” có nghĩa đã xem bản xuất và trang báo cáo, không thấy lỗi bố cục cần vẽ lại trong phạm vi rà soát này.

| Hình | Trang | Nội dung | Kết quả |
| --- | ---: | --- | --- |
| 2.1 | 8 | Biểu đồ ca sử dụng tổng quan | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 2.2 | 9 | Phân rã ca sử dụng đặt phòng | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 2.3 | 10 | Sơ đồ luồng khái niệm vòng đời đặt phòng và dòng tiền (không phải đặc tả đầy đủ trạng thái) | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 2.4 | 15 | Trình tự hủy và hoàn tiền khi có nghĩa vụ hoàn tiền | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 4.1 | 26 | Kiến trúc tổng thể, các kênh ứng dụng và ranh giới thành phần | Tách nhãn xác minh JWT, thanh toán và webhook; tăng nét nối. |
| 4.2 | 27 | Các phụ thuộc miền tiêu biểu qua giao diện công khai | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 4.3 | 29 | Các lớp mô hình trong vòng đời đặt phòng và hoàn tiền | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 4.4 | 30 | ERD rút gọn: khách sạn, loại phòng, số lượng phòng theo ngày và dữ liệu đọc tìm kiếm | Vẽ lại tiêu đề bảng; tăng khoảng cách/cột kiểu dữ liệu, viền bảng và định tuyến quan hệ. |
| 4.5 | 31 | ERD rút gọn: giữ phòng, đơn đặt phòng và điều khoản | Vẽ lại tiêu đề bảng; tăng khoảng cách/cột kiểu dữ liệu, viền bảng và định tuyến quan hệ. |
| 4.6 | 32 | ERD rút gọn: giao dịch, thanh toán và hoàn tiền | Vẽ lại tiêu đề bảng; tăng khoảng cách/cột kiểu dữ liệu, viền bảng và định tuyến quan hệ. |
| 4.7 | 33 | ERD rút gọn: khoản chi trả, phân bổ đơn và sổ cái | Vẽ lại tiêu đề bảng; tăng khoảng cách/cột kiểu dữ liệu, viền bảng và định tuyến quan hệ. |
| 4.8 | 33 | ERD rút gọn: người dùng, khách sạn, vai trò và quyền | Vẽ lại tiêu đề bảng; tăng khoảng cách/cột kiểu dữ liệu, viền bảng và định tuyến quan hệ. |
| 4.9 | 34 | ERD rút gọn: hội thoại, tin nhắn, thông báo và lần gửi | Vẽ lại tiêu đề bảng; tăng khoảng cách/cột kiểu dữ liệu, viền bảng và định tuyến quan hệ. |
| 4.10 | 36 | Luồng định danh và quyết định quyền tại API | Tăng tương phản đường sống/mũi tên; tách dòng nhãn và giãn khoảng trả lời. |
| 4.11 | 37 | Luồng xử lý tìm kiếm và lựa chọn nơi lưu trú | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 4.12 | 39 | Kết quả tìm kiếm khách sạn kèm bộ lọc trên dữ liệu mẫu cục bộ (ảnh chụp ngày 28/12/2026; ảnh khách sạn thiếu do fixture) | Giữ ảnh gốc; chữ chi tiết nhỏ do thu toàn màn hình, không phải lỗi xuất sơ đồ. Cần phóng to PDF để đọc chi tiết. |
| 4.13 | 41 | Trình tự giữ phòng và cập nhật số lượng phòng | Tăng tương phản đường sống, mũi tên và viền. |
| 4.14 | 42 | Các trạng thái chính của bản ghi giữ phòng | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 4.15 | 42 | Lịch quản lý số lượng phòng theo loại phòng | Giữ ảnh gốc; chữ chi tiết nhỏ do thu toàn màn hình, không phải lỗi xuất sơ đồ. Cần phóng to PDF để đọc chi tiết. |
| 4.16 | 44 | Các trạng thái chính của đơn đặt phòng | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 4.17 | 44 | Kiểm tra thông tin và báo giá tại bước xác nhận đặt phòng | Giữ ảnh gốc; chữ chi tiết nhỏ do thu toàn màn hình, không phải lỗi xuất sơ đồ. Cần phóng to PDF để đọc chi tiết. |
| 4.18 | 46 | Báo giá hủy theo điều khoản đã chấp nhận | Giữ ảnh gốc; chữ chi tiết nhỏ do thu toàn màn hình, không phải lỗi xuất sơ đồ. Cần phóng to PDF để đọc chi tiết. |
| 4.19 | 47 | Điều kiện lập khoản theo lô, kiểm soát số dư và theo dõi kết quả chi trả chủ cơ sở | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 4.20 | 48 | Màn hình tra cứu khoản chi trả ở trạng thái rỗng trên tài khoản mẫu cục bộ | Giữ ảnh gốc; chữ chi tiết nhỏ do thu toàn màn hình, không phải lỗi xuất sơ đồ. Cần phóng to PDF để đọc chi tiết. |
| 4.21 | 50 | Tra cứu khách sạn trong quản trị nền tảng | Giữ ảnh gốc; chữ chi tiết nhỏ do thu toàn màn hình, không phải lỗi xuất sơ đồ. Cần phóng to PDF để đọc chi tiết. |
| 4.22 | 52 | Luồng GitOps và quan sát trạng thái triển khai mong muốn | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 4.23 | 56 | Độ trễ p95 tìm kiếm theo mức tải đọc trong môi trường cục bộ lịch sử | Giữ biểu đồ vector PGFPlots; nhãn trục và điểm dữ liệu rõ, không chồng lấn. |
| 5.1 | 60 | Hoàn tác toàn bộ giao dịch giữ phòng nhiều đêm khi một đêm không đủ phòng (ví dụ minh họa) | Đưa nhãn lỗi vào trong khung hình, đổi thành “một đêm thất bại”. |
| 5.2 | 64 | Phục hồi hoàn tiền khi worker không nhận được phản hồi trong thời gian chờ | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 5.3 | 65 | Các nhóm trạng thái chính của nghĩa vụ hoàn tiền (tách trạng thái nghiệp vụ và thực thi) | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| 5.4 | 69 | Kết quả xác nhận và kết quả chưa xác định của chuyển tiền chi trả | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| A.1 | 77 | Phân rã ca sử dụng quản lý số lượng phòng | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| A.2 | 78 | Phân rã ca sử dụng chi trả | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| A.3 | 79 | Phân rã ca sử dụng quản trị nền tảng | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| A.4 | 80 | Sơ đồ hoạt động của quy trình đặt phòng | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |
| A.5 | 82 | Trạng thái trình bày và hợp đồng máy chủ | Giữ; chữ, nút và đường nối không bị chồng lấn/cắt trong bản kiểm tra. |

## Kiểm chứng

- `make -C graduation-report full-b`: thành công, 108 trang. Log cuối không có `Overfull`, thiếu ký tự hoặc tham chiếu chưa định nghĩa; còn cảnh báo babel về mẫu ngắt từ tiếng Việt.
- `python3 graduation-report/scripts/check-version-b-drawio.py`: qua; 20 nguồn chỉnh sửa được, ID/quan hệ hợp lệ, tệp TikZ tham chiếu nguyên vẹn và bản xuất vector khớp receipt.
- Đối chiếu tự động sáu ERD với HEAD: toàn bộ nội dung tên bảng/trường/kiểu/ghi chú và hai đầu quan hệ được bảo toàn. Các số bội của quan hệ không đổi.
- `validate.py --score` cho cả 20 sơ đồ: không có lỗi cấu trúc. Công cụ vẫn cảnh báo các viền trong suốt cố ý phủ bảng, các khung alt và một số giao cắt; đã kiểm tra trực quan, không dùng điểm số này để khẳng định không còn lỗi hình học.
- Đã render và xem đủ 33 trang chứa 36 hình của bản PDF cuối, cùng 29 bản xuất sơ đồ độc lập. Bản trước/sau và log tạm nằm trong `build/figure-review/` (gitignored).
- `make -C graduation-report check`: **chưa qua**, do lỗi ngoài thay đổi lần này: thiếu thư mục `shared/diagrams/legacy-tikz/` mà bản A tham chiếu, hash nguồn/evidence cũ không khớp và whitespace ở tài liệu nội bộ. Không đổi baseline hoặc hồ sơ bằng chứng ứng dụng để làm kiểm tra xanh.

## Nguồn chỉnh sửa và giới hạn

Các nguồn đã sửa ở `version-b/shared/diagrams/drawio/`; bản xuất ở `version-b/shared/diagrams/exports/vi/`. `exports.json` được exporter cập nhật; fingerprint trước/sau được ghi riêng trong `evidence/2027-01-02-version-b-figure-review.json`.

Không thay ảnh giao diện bằng hình dựng lại. Việc thiếu ảnh khách sạn ở hình 4.12 là trạng thái fixture đã ghi trong chú thích; chữ phụ trên các ảnh giao diện vẫn nhỏ khi in A4. Đây là giới hạn của ảnh toàn màn hình, không phải mất nét ở các sơ đồ vector. Không có dữ liệu sản xuất, số liệu kiểm thử hoặc kết quả tải mới. Bản A và bản B tiếng Anh không được dựng lại vì lần này chỉ thay nguồn hình riêng của bản B tiếng Việt.

## Điều chỉnh tiếp Hình 5.2 và 5.3

Theo yêu cầu tiếp của người dùng, giảm chữ chính từ 31/32 xuống 26 px và ghi chú xuống 24 px. Thu các khối tiêu đề, trạng thái và timeout quanh tâm cũ; giữ nguyên nội dung và các quan hệ. Đã xuất lại hai PDF vector và dựng lại báo cáo; xem trực quan trang PDF 79–80. Kiểm tra riêng bản B qua; log dựng không có overflow, thiếu ký tự hay tham chiếu chưa định nghĩa. Fingerprint được ghi bổ sung vào JSON cùng tên, bảo toàn hồ sơ trước đó.

## Đồng bộ Hình 5.4

Giảm chữ chính từ 31 xuống 26 px và ghi chú từ 30 xuống 24 px, đồng bộ Hình 5.2–5.3. Thu tiêu đề còn 225 × 96 px, khối timeout còn 380 × 84 px và ghi chú còn 1000 × 110 px, giữ tâm các khối. Nội dung và hai đầu quan hệ không đổi. Đã xuất PDF vector, dựng lại báo cáo và kiểm tra trực quan trang PDF 84 (trang in 69). Kiểm tra riêng bản B qua; log cuối không có overflow, thiếu ký tự hoặc tham chiếu chưa định nghĩa. Fingerprint trước/sau được ghi bổ sung vào JSON cùng tên.

## Căn nhãn hết hạn Hình 4.14

Đưa offset ngang của nhãn “Quá expires_at…” từ 170 về 0 để căn giữa trên mũi tên từ active xuống expired, đồng bộ hai nhãn bên cạnh. Đã dựng lại PDF, kiểm tra sơ đồ bản B và xem trang PDF 57 (trang in 42). Nội dung và quan hệ giữ nguyên.

## Căn nhãn Hình 4.2

Đưa offset ngang của năm nhãn “Giữ / đặt phòng”, “Đọc số dư / ghi sổ”, “Ghi sự kiện” và hai nhãn “Lớp dùng chung” về 0 để căn giữa trên đường nối tương ứng. Giữ nguyên nội dung, vị trí khối và quan hệ. Đã dựng PDF, kiểm tra sơ đồ bản B và xem trang PDF 42 (trang in 27).
