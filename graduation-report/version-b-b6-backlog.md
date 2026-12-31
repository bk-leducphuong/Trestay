# Version B — Kế hoạch B6: biên tập theo định hướng sản phẩm, nghiệp vụ và thiết kế

Ngày cập nhật kế hoạch: 30 December 2026. Trạng thái: **B6 chưa bắt đầu; Gate B5 vẫn chờ tác giả nghiệm thu. Lần cập nhật này chỉ thay đổi kế hoạch B6, chưa chỉnh sửa nội dung báo cáo.** Các công việc B4/B5 còn mở vẫn được giữ lại và ánh xạ ở §4.

Mục tiêu biên tập mới: đưa bản tiếng Việt của Trestay Version B về phong cách trình bày của báo cáo mẫu Collab-Board — dễ đọc, tập trung vào sản phẩm, nghiệp vụ, thiết kế và các giải pháp nổi bật, phù hợp với hội đồng không chuyên sâu về công nghệ phần mềm. Hướng tới khoảng **100–120 trang** thay vì 168 trang hiện tại; đây là định hướng, không phải giới hạn bắt buộc và không được đánh đổi bằng việc làm sai kết luận hoặc che bớt hạn chế.

## 1. Nguyên tắc biên tập bất biến

Các nguyên tắc sau áp dụng cho mọi nhiệm vụ B6 và là tiêu chí bác bỏ nếu vi phạm:

- **Ưu tiên vấn đề → giải pháp → kết quả.** Bằng chứng kiểm định chỉ xuất hiện để chống đỡ kết luận, không trở thành trục chính của chương. Mỗi mục chính phải trả lời được “nghiệp vụ gặp gì, Trestay xử lý thế nào, kết quả ra sao” trước khi đi vào chi tiết kết luận kỹ thuật.
- **Không biến báo cáo thành tài liệu kiểm thử, vận hành hoặc quản lý dự án.** Không đưa vào chính văn ma trận kiểm thử, quy trình chạy lệnh, lịch sử thực nghiệm, danh mục cấu hình triển khai hoặc bảng công việc/tiến độ.
- **Hạn chế mã trong chính văn.** Không dùng mã `UC`, `FR`, `NFR`, `RQ`, `TC`, `EV` hay mã `claim` làm tiêu đề mục, chủ ngữ đoạn văn hoặc cách giải thích chính. Nếu thật sự cần đối chiếu, chỉ giữ trong một bảng ngắn kèm tên nghiệp vụ bằng tiếng Việt; ma trận đầy đủ chuyển sang hồ sơ kỹ thuật nội bộ.
- **Chuyển chi tiết kỹ thuật đặc thù ra khỏi PDF:** commit hash, checksum, lịch sử thực nghiệm, ma trận truy vết, danh mục bằng chứng, kết quả chạy chi tiết, lệnh tái lập, địa chỉ/cấu hình triển khai và quy trình vận hành chi tiết thuộc **hồ sơ kỹ thuật nội bộ** (đề xuất: `graduation-report/version-b/internal/`, không biên dịch vào báo cáo nộp).
- **Giữ nguyên tính chính xác và hạn chế.** Không thêm kết luận, số liệu, nguồn hoặc phạm vi mới; không đổi kết quả mô phỏng thành production, không đổi kết quả không đạt thành đạt, không bỏ kết quả bất lợi. Toàn bộ hạn chế ở §5 phải còn nhìn thấy trong chính văn, gần kết luận liên quan, không chỉ nằm trong hồ sơ nội bộ.
- **Giữ ba đóng góp kỹ thuật chính:** (1) bảo toàn số lượng phòng khi nhiều yêu cầu giữ cùng lúc; (2) phục hồi thanh toán và hoàn tiền khi kết quả chưa xác định; (3) bảo toàn nghĩa vụ chi trả và sổ cái cho chủ cơ sở. Mỗi đóng góp vẫn đủ bài toán, cơ chế cốt lõi, minh họa, kết quả và giới hạn.
- **Không lấy giới thiệu từng framework/công nghệ làm trọng tâm.** Công nghệ chỉ xuất hiện khi giải thích nhu cầu, vai trò, vị trí và đánh đổi cụ thể của Trestay; không có mục giáo trình về React, Vue, Node.js, Express, Socket.IO, Redis, Kubernetes…
- **Bảo toàn nguồn và dữ liệu gốc.** Không chỉnh sửa Version A (`vi/`, `en/`, baseline, dữ liệu dùng chung của Version A), mã nguồn ứng dụng hoặc dữ liệu thực nghiệm gốc/`evidence/`. Nội dung chuyển khỏi báo cáo được lưu có chỉ mục trong hồ sơ kỹ thuật nội bộ, giữ nguyên nhãn, số liệu và nguồn để chuyên gia vẫn kiểm chứng được.
- **Tiếng Việt trước, tiếng Anh sau.** Không chỉnh sửa hoặc đồng bộ `version-b/en/` cho đến khi bản tiếng Việt được tác giả nghiệm thu tại Gate B6-VI (§3, B6-10). Không ép dịch từng câu khi làm bản Anh.

## 2. Ngân sách trang định hướng

Số trang hiện tại lấy từ build B5 (168 trang). Các khoảng dưới đây là ngân sách làm việc để biên tập, **không phải giới hạn cứng**; được phép lệch nếu lý do được ghi trong biên bản từng nhiệm vụ và tổng thể vẫn hướng tới 100–120 trang.

| Phần | B5 hiện tại | Ngân sách B6 | Hướng chính |
| --- | ---: | ---: | --- |
| Phần mở đầu (bìa, tóm tắt, mục lục, danh mục, thuật ngữ) | 18 | 13–15 | Giữ trang bắt buộc theo mẫu; gọn danh mục/thuật ngữ, tóm tắt viết lại theo mạch sản phẩm. |
| Chương 1 | 4 | 3–4 | Giữ ngắn; nêu sản phẩm, phạm vi, ba đóng góp và mục tiêu đánh giá bằng ngôn ngữ tự nhiên. |
| Chương 2 | 18 | 12–15 | Khảo sát, tác nhân, vòng đời, chức năng cốt lõi và yêu cầu; bỏ ma trận truy vết khỏi chính văn. |
| Chương 3 | 6 | 4–5 | Nguyên lý vừa đủ và bảng công nghệ theo trách nhiệm/đánh đổi; không giảng framework. |
| Chương 4 | 41 | 35–39 | Đầu tư thiết kế, chức năng, giao diện, sản phẩm; gọn vận hành và tổng quan đánh giá. |
| Chương 5 | 23 | 15–18 | Ba đóng góp theo khuôn bài toán → giải pháp → minh họa → kết quả/giới hạn; chi tiết thực nghiệm chuyển nội bộ. |
| Chương 6 | 5 | 3–4 | Kết quả, ba đóng góp, hạn chế và hướng phát triển; không lặp thuật toán/số liệu. |
| Tài liệu tham khảo | 3 | 2–3 | Chỉ giữ nguồn thực sự trích dẫn. |
| Phụ lục | 50 | 13–16 | Một phụ lục kỹ thuật chọn lọc; phần lớn A–D chuyển sang hồ sơ kỹ thuật nội bộ. |
| **Tổng** | **168** | **100–120** | Tổng các khoảng thành phần: 100–119 trang. |

Quy tắc chống lặp: yêu cầu ở Chương 2; nguyên lý ở Chương 3; luồng sản phẩm chuẩn ở Chương 4; giải pháp sâu ở Chương 5; kết luận ở Chương 6; chi tiết kiểm chứng/ tái lập ở hồ sơ kỹ thuật nội bộ. Dẫn chiếu thay vì chép lại.

## 3. Nhiệm vụ B6 và tiêu chí nghiệm thu độc lập

Thứ tự thực hiện: B6-00 → B6-01…B6-07 → B6-08 → B6-09 → B6-10 (Gate B6-VI) → B6-11…B6-15. Mỗi nhiệm vụ chương được nghiệm thu riêng trước khi coi là hoàn tất; không cần chờ các chương khác, trừ các kiểm tra liên chương ở B6-08.

### B6-00 — Chuẩn bị, khóa tham chiếu và lập bản đồ chuyển nội dung

- **Phạm vi:** tài liệu kế hoạch/review và khung thư mục hồ sơ kỹ thuật nội bộ; **không sửa nội dung báo cáo**.
- **Việc làm:** ghi nhận PDF B5 làm mốc so sánh; lập bảng kiểm mã `UC/FR/NFR/RQ/TC/EV/claim`, commit hash, checksum, bảng thực nghiệm và ma trận truy vết đang có trong chính văn; chốt bảng ánh xạ từng mục Phụ lục A–D B5 sang “giữ trong phụ lục gọn” hoặc “chuyển hồ sơ nội bộ”; xác nhận tác giả mở B6 sau Gate B5.
- **Tiêu chí nghiệm thu:** có bản đồ nội dung B5 → B6 cho từng chương/phụ lục; có danh mục đường dẫn được phép sửa và danh sách bất biến; xác nhận chưa thay đổi Version A, mã nguồn ứng dụng, dữ liệu thực nghiệm gốc và bản tiếng Anh.

### B6-01 — Phần mở đầu và Chương 1

- **Phạm vi chỉnh sửa:** `version-b/vi/frontmatter.tex`, `version-b/vi/chapters/01-introduction.tex`; không sửa bìa hành chính (thuộc B6-12).
- **Việc làm:** viết lại Tóm tắt tiếng Việt theo bốn đoạn ngắn (bối cảnh/nhu cầu → sản phẩm/phạm vi → thiết kế và ba đóng góp → kết quả và giới hạn chính), vẫn giữ các số liệu/giới hạn cần thiết; Chương 1 nêu tình huống người dùng, ba nhóm tác nhân, phạm vi, định hướng giải pháp và ba đóng góp; thay các ký hiệu `RQ1–RQ3` trong văn xuôi bằng cách diễn đạt “mục tiêu đánh giá” (ánh xạ nội bộ vẫn giữ); rà danh mục thuật ngữ, chỉ giữ từ viết tắt thực sự dùng; rút gọn mục bố cục.
- **Chuyển ra ngoài PDF:** chi tiết phân loại rủi ro/kỹ thuật của P4 và ánh xạ mã `RQ` sang hồ sơ nội bộ.
- **Ngân sách:** phần mở đầu 13–15 trang; Chương 1 3–4 trang.
- **Tiêu chí nghiệm thu độc lập:** người đọc nêu được Trestay là gì, ba nhóm người dùng, phạm vi, ba đóng góp và cách đánh giá chỉ từ phần mở đầu + Chương 1; không còn `RQ/TC/EV/claim` hay commit/checksum trong chính văn; không có mô tả framework; mọi số liệu trong tóm tắt khớp thân bài và hồ sơ bằng chứng; không thêm claim mới; build riêng phần này không lỗi tham chiếu.

### B6-02 — Chương 2: Khảo sát và phân tích yêu cầu

- **Phạm vi chỉnh sửa:** `version-b/vi/chapters/02-requirements.tex`; chuyển `sec:acceptance`/ma trận truy vết sang hồ sơ nội bộ.
- **Việc làm:** giữ khảo sát mô hình OTA có nguồn ở mức so sánh phạm vi; trình bày tác nhân, vòng đời đặt phòng và sáu chức năng cốt lõi theo trình tự nghiệp vụ; rút gọn đặc tả use case thành mục đích – luồng chính – ngoại lệ – kết quả bằng tiếng Việt, hạn chế mã `UC/FR`; gom chức năng hỗ trợ vào một mục ngắn; nêu yêu cầu phi chức năng bằng tiêu chí đo được và giới hạn, không giải thích SQL/webhook/worker/khóa; đưa ma trận truy vết đầy đủ ra hồ sơ nội bộ.
- **Bảo toàn:** toàn bộ 6 use case, danh mục yêu cầu chức năng và 7 nhóm yêu cầu phi chức năng vẫn được ánh xạ đầy đủ trong hồ sơ nội bộ/bản đồ nội dung.
- **Ngân sách:** 12–15 trang.
- **Tiêu chí nghiệm thu độc lập:** người đọc vẽ lại được vòng đời đặt phòng và nêu được các chức năng chính; không còn ma trận truy vết trong PDF; mã `UC/FR/NFR` không dùng làm tiêu đề hay chủ ngữ, nếu còn chỉ nằm trong bảng ngắn kèm tên nghiệp vụ; không đi trước sang thiết kế kỹ thuật của Chương 4/5; không mất yêu cầu nào theo đối chiếu nội bộ.

### B6-03 — Chương 3: Nền tảng lý thuyết và công nghệ

- **Phạm vi chỉnh sửa:** `version-b/vi/chapters/03-foundations.tex`.
- **Việc làm:** giữ nguyên mức tối thiểu các nguyên lý cần hiểu trước kiến trúc (kiến trúc mô-đun, số lượng phòng/giao dịch, xử lý bất đồng bộ, tài chính nền tảng); gộp công nghệ vào một bảng theo trách nhiệm – vai trò – đánh đổi; bỏ mọi đoạn giới thiệu framework như giáo trình hoặc định nghĩa chỉ số kiểm thử tải (đã thuộc Chương 4 nếu cần).
- **Ngân sách:** 4–5 trang.
- **Tiêu chí nghiệm thu độc lập:** mỗi công nghệ nêu được nhu cầu Trestay, vai trò/thành phần và đánh đổi; không có mục riêng giảng React/Vue/Node.js/Express/Redis/Kubernetes…; chương dẫn tự nhiên sang thiết kế và giải pháp; không lặp chi tiết thuật toán của Chương 5.

### B6-04 — Chương 4: Thiết kế, xây dựng và đánh giá sản phẩm

- **Phạm vi chỉnh sửa:** `version-b/vi/chapters/04-design.tex`; chuyển bảng/chi tiết kiểm thử, vận hành và tái lập sang hồ sơ nội bộ.
- **Việc làm:** giữ và làm rõ 4.1 kiến trúc, 4.2 dữ liệu theo miền, 4.3 các chức năng chính, 4.4 kết quả xây dựng/giao diện; rút 4.5 vận hành thành trách nhiệm chính (môi trường, CI/CD GitOps, quan sát), chuyển bảng địa chỉ/cấu hình chi tiết ra nội bộ; viết lại 4.6 thành tổng quan đánh giá khoảng 3–5 trang: phạm vi kiểm thử, kết quả chính và giới hạn diễn giải; chuyển bảng ca kiểm thử đầy đủ, bảng theo dõi phiên bản bằng chứng, bảng tranh chấp/hoàn tiền/tải/VM chi tiết ra hồ sơ nội bộ; giữ trong chính văn các kết luận cần thiết (kể cả kết quả không đạt/chưa kết luận, mức 30 yêu cầu đọc/giây chỉ trong môi trường cục bộ, thiếu dữ liệu gốc VM, phân biệt 3,7 s và 60 s).
- **Ảnh giao diện:** giữ ảnh minh họa theo tác nhân/chức năng, chú thích trung thực; giữ ghi chú ảnh tìm kiếm là dữ liệu cục bộ thiếu ảnh khách sạn và ảnh chi trả là trạng thái rỗng.
- **Ngân sách:** 35–39 trang (trong đó 4.6 khoảng 3–5 trang).
- **Tiêu chí nghiệm thu độc lập:** người đọc không chuyên giải thích được đường đi một thao tác chính từ giao diện tới backend/dữ liệu/dịch vụ ngoài; trọng tâm là sản phẩm, nghiệp vụ và thiết kế; không còn bảng kiểm thử chi tiết, bảng VM/P7 chi tiết, commit hash/checksum trong chính văn; không có tuyên bố năng lực production/SLA/HA; các hạn chế ở §5 còn hiện diện; không mất luồng chức năng nào.

### B6-05 — Chương 5: Ba giải pháp kỹ thuật nổi bật

- **Phạm vi chỉnh sửa:** `version-b/vi/chapters/05-contributions.tex` và sơ đồ nguồn/đích liên quan của Version B (`fig:refund-seq` cho B4-R03); chuyển thuật toán đầy đủ, bảng trạng thái và bảng thực nghiệm chi tiết sang hồ sơ nội bộ.
- **Việc làm:** giữ đủ ba mục đóng góp; mỗi mục theo trật tự tình huống nghiệp vụ → phân tích lựa chọn → giải pháp cốt lõi → minh họa → kết quả và giới hạn; nêu gọn phương án so sánh, chỉ giữ mã giả/hình/công thức tối thiểu để hiểu cơ chế; rút gọn phần kết quả bằng các con số đại diện kèm phạm vi; bỏ nhãn/chi tiết lịch sử thực nghiệm, commit, checksum, mã `TC/EV/claim` khỏi chính văn; cập nhật nhánh webhook của hình phục hồi hoàn tiền theo **B4-R03** (truy vấn trạng thái Stripe trước khi cập nhật đối soát MySQL) và xuất lại vector.
- **Bảo toàn:** giữ toàn bộ hạn chế của ba giải pháp (quản trị phân bổ phòng bỏ qua phòng đang giữ; quy mô mô phỏng tài chính nhỏ; chưa có bảo vệ đầy đủ sau khi khóa idempotency của nhà cung cấp hết hạn; webhook đảo chi trả chưa tự động đảo bút toán; chưa có thực nghiệm tranh chấp đồng thời hoàn tiền–chi trả; giới hạn môi trường/lịch sử thử nghiệm).
- **Ngân sách:** 15–18 trang (khoảng 4–6 trang mỗi giải pháp).
- **Tiêu chí nghiệm thu độc lập:** người đọc nêu được vấn đề, cơ chế cốt lõi, kết quả và giới hạn của từng giải pháp mà không cần đọc hồ sơ nội bộ; ba đóng góp vẫn rõ và không trùng lặp luồng chuẩn Chương 4; không còn commit hash/checksum/lịch sử chạy chi tiết trong chính văn; B4-R03 hiển thị đúng chiều truy vấn trước cập nhật; không thêm bảo đảm chưa có trong mã nguồn.

### B6-06 — Chương 6 và Tài liệu tham khảo

- **Phạm vi chỉnh sửa:** `version-b/vi/chapters/06-conclusion.tex`; rà danh mục trích dẫn của Version B, không sửa tệp dùng chung theo cách làm ảnh hưởng Version A.
- **Việc làm:** viết lại 6.1 theo kết quả sản phẩm và mục tiêu đánh giá bằng ngôn ngữ tự nhiên (bỏ mã `RQ/claim`); 6.2 tóm tắt giá trị ba đóng góp, không lặp thuật toán; 6.3 giữ bảng/tóm tắt hạn chế đầy đủ; 6.4 ưu tiên hướng phát triển dựa trên hạn chế đã nêu; rà tài liệu tham khảo, chỉ giữ nguồn thực sự được trích dẫn, không thêm nguồn không có thật.
- **Ngân sách:** Chương 6 3–4 trang; tài liệu tham khảo 2–3 trang.
- **Tiêu chí nghiệm thu độc lập:** trả lời được các mục tiêu đã nêu ở Chương 1 bằng ngôn ngữ sản phẩm/nghiệp vụ; nêu đúng ba đóng góp; toàn bộ hạn chế quan trọng ở §5 còn đủ; không có mã `RQ/TC/EV/claim`, commit hash/checksum; mọi trích dẫn phân giải và đều được dùng; không có kết luận mới không có căn cứ.

### B6-07 — Phụ lục rút gọn và hồ sơ kỹ thuật nội bộ

- **Phạm vi chỉnh sửa:** `version-b/vi/appendices/*`, `version-b/vi/main.tex` (điều chỉnh danh sách phụ lục), tạo mới `version-b/internal/**`; không sửa dữ liệu gốc/`evidence/`.
- **Giữ trong PDF:** một phụ lục kỹ thuật chọn lọc khoảng 13–16 trang, chỉ gồm các bảng/sơ đồ/thuật toán cần để hiểu hoặc kiểm tra trực tiếp các kết luận chính (ví dụ mô hình dữ liệu trọng tâm rút gọn, ràng buộc và thuật toán cốt lõi của ba giải pháp), không chứa ma trận truy vết, danh mục bằng chứng, kết quả chạy chi tiết hay hướng dẫn tái lập.
- **Chuyển sang hồ sơ kỹ thuật nội bộ (không biên dịch vào PDF):** ma trận truy vết use case/chức năng/phi chức năng; bảng quyền truy cập, API, chuyển trạng thái và phân sở hữu trạng thái chi tiết; từ điển đầy đủ chín mô hình, ràng buộc, công thức xếp hạng và sơ đồ hỗ trợ; đăng ký nguồn/bằng chứng `EV`, nhóm `claim`, 20 ca kiểm thử đầy đủ và bảng chạy chi tiết; bảng tranh chấp, mô phỏng hoàn tiền/chi trả, tải, VM/P7; địa chỉ/cấu hình triển khai, lệnh build/test/tải, giao thức tái lập, danh mục artifact, hash/checksum/commit và blocker tái lập.
- **Tiêu chí nghiệm thu độc lập:** PDF chỉ còn một phụ lục gọn trong ngân sách; không còn ma trận truy vết, commit hash, checksum, lệnh build/test, bảng chạy thực nghiệm hay địa chỉ cấu hình trong PDF; hồ sơ nội bộ có chỉ mục đầy đủ theo mục/ bảng/ hình/nhãn gốc, giữ nguyên nội dung và nguồn; build báo cáo không lỗi tham chiếu treo; không thay đổi tệp bằng chứng gốc; bản đồ nội dung ghi rõ đích đến của từng mục đã chuyển.

### B6-08 — Nhất quán liên chương, thuật ngữ, mã và bản đồ nội dung

- **Phạm vi:** rà soát toàn bộ `version-b/vi/**`, không viết mới nội dung; cập nhật `version-b-content-map.*` và biên bản rà soát.
- **Việc làm:** đối chiếu thuật ngữ, tên trạng thái, vai trò, số liệu, đơn vị, hình/bảng, nhãn và tham chiếu giữa các chương; kiểm tra ba đóng góp không bị trùng lặp hoặc mất; ghi lại mọi vị trí còn mã `UC/FR/NFR/RQ/TC/EV/claim`, hash/checksum; đối chiếu từng kết luận định lượng với hồ sơ bằng chứng nội bộ; cập nhật ánh xạ P4/B5 → B6 cho mọi mục đã chuyển, gộp hoặc xóa khỏi chính văn.
- **Tiêu chí nghiệm thu độc lập:** biên bản rà soát ghi 0 vị trí vi phạm quy tắc mã/hash/checksum trong chính văn; không có mâu thuẫn số liệu/tên trạng thái giữa các chương; mọi hạn chế ở §5 xuất hiện ở chính văn; mọi mục kỹ thuật đã chuyển đều có đích trong hồ sơ nội bộ; tất cả nhãn/tham chiếu/trích dẫn phân giải; tổng số trang nằm trong mục tiêu 100–120 hoặc có biện minh.

### B6-09 — Hình, bảng, dàn trang và kiểm tra in A4

- **Phạm vi chỉnh sửa:** nguồn hình/bảng của Version B, xuất vector, cấu trúc dàn trang Version B; không sửa hình của Version A.
- **Việc làm:** hoàn tất kiểm tra **B4-R03** sau chỉnh sửa ở B6-05 (nhãn, xuất vector, biên nhận hash nguồn/xuất, không chồng nhãn); thực hiện kiểm tra in A4 100% cho Hình 5.1–5.4 (**B4-R04**); rà khoảng trắng/trang gần trống sau khi rút phụ lục (**B4-R05**, gồm danh mục hình/bảng, cuối phụ lục/chương); kiểm tra lại float, chú thích, danh mục hình/bảng sau thay đổi số thứ tự.
- **Tiêu chí nghiệm thu độc lập:** bản render A4 ở tỷ lệ 100% không cắt/chồng chữ hình; không còn trang gần trống vô lý; chú thích và danh mục hình/bảng khớp; biên nhận hình B4-R03 được cập nhật; có biên bản kiểm tra các trang đã đổi; thay đổi dàn trang không làm tăng ngoài ngân sách đáng kể mà không ghi lý do.

### B6-10 — Gate B6-VI: nghiệm thu bản tiếng Việt

- **Phạm vi:** build và đọc duyệt bản tiếng Việt; không chuyển sang tiếng Anh trước khi gate này được chấp thuận.
- **Việc làm:** build bản tiếng Việt bằng lệnh thực tế của repository, ghi lệnh/mã thoát/log; kiểm tra không lỗi tham chiếu/nhãn/trích dẫn thiếu/ký tự thiếu/tràn trang; đọc thử theo năm câu hỏi ở kế hoạch tổng thể; kiểm tra ngân sách trang và các nguyên tắc §1; trình tác giả PDF tiếng Việt kèm biên bản kiểm tra.
- **Tiêu chí nghiệm thu:** tác giả chấp thuận bản tiếng Việt; báo cáo trong khoảng 100–120 trang hoặc có biện minh; nguyên tắc §1 đạt; các hạn chế bắt buộc còn đủ; build thành công và log đạt; chưa có thay đổi nào ở `version-b/en/`. Chỉ sau khi gate này đạt mới mở B6-11.

### B6-11 — Đồng bộ bản tiếng Anh (chờ Gate B6-VI)

- **Phụ thuộc:** chỉ bắt đầu sau khi B6-10 được chấp thuận.
- **Phạm vi chỉnh sửa:** `version-b/en/**` (và tệp dùng chung riêng của Version B nếu cần); không sửa Version A.
- **Việc làm:** đồng bộ cấu trúc chương/phụ lục, bảng, hình, nhãn, trích dẫn, số liệu, tên trạng thái và hạn chế từ bản Việt đã khóa; viết lại tự nhiên theo tiếng Anh học thuật, không dịch từng câu; build PDF tiếng Anh và kiểm tra tương đương ngữ nghĩa.
- **Tiêu chí nghiệm thu:** PDF tiếng Anh build được; không thiếu mục so với bản Việt; mọi số liệu, giới hạn, trích dẫn và ba đóng góp khớp bản Việt; không còn mã/hash/checksum bị đưa vào chính văn tiếng Anh; biên bản đối chiếu ngữ nghĩa được ghi lại.

### B6-12 — Bìa và thông tin hành chính (giữ từ B6-02/P4-01)

- **Phạm vi:** trang bìa/metadata của Version B sau khi có xác nhận của tác giả.
- **Việc làm:** lấy email chính thức, chữ ký và yêu cầu mẫu bìa của trường/GVHD; thay email minh họa đang hiển thị; không tự bịa thông tin.
- **Tiêu chí nghiệm thu:** bìa có email/chữ ký/mẫu đã được tác giả xác nhận; không còn địa chỉ minh họa; có ghi nhận xác nhận của tác giả. Nếu chưa có, ghi `BLOCKED`, không tự điền.

### B6-13 — Rà soát cuối bố cục, điều hướng và tham chiếu hai bản (giữ từ B6-03/B6-04)

- **Phạm vi:** PDF cuối hai bản và log build; không thêm nội dung.
- **Việc làm:** xem contact sheet và đọc toàn bộ ở tỷ lệ thực tế (bìa, công thức, hình, bảng, chú thích, trang cuối chương, ảnh, tài liệu tham khảo); rà mục lục, danh mục hình/bảng, mọi tham chiếu hình/bảng/thuật toán/phụ lục, khóa trích dẫn, số trang, nhãn trùng.
- **Tiêu chí nghiệm thu:** biên bản hình ảnh liệt kê toàn bộ trang đã kiểm tra; không cắt/chồng/lỗi trang trống; log build không có tham chiếu/nhãn/trích dẫn chưa định nghĩa hoặc trùng, không lỗi ký tự/tràn trang; điều hướng và danh mục khớp.

### B6-14 — Secret/PII, ảnh/chú thích và blocker nguồn/bằng chứng (giữ từ B6-05/B6-06)

- **Phạm vi:** nguồn báo cáo, PDF và biên bản bàn giao; không sửa dữ liệu bằng chứng gốc.
- **Việc làm:** kiểm tra token, giá trị môi trường, dữ liệu cá nhân, đường dẫn nội bộ trong nguồn/PDF; giữ các giới hạn ảnh trung thực (ảnh tìm kiếm cục bộ thiếu ảnh khách sạn do fixture; ảnh chi trả là trạng thái rỗng); lập danh sách blocker công khai với ý kiến xử lý của tác giả: 89 bản ghi nguồn thay đổi + 2 thiếu so với `evidence/sources.json`, 29 tệp `shared/diagrams/legacy-tikz/*.tex` thiếu, thiếu raw k6 baseline (F-08) và artifact VM, giới hạn commit bẩn/mô phỏng lịch sử. Không silent rebaseline; mọi thay đổi baseline nếu được tác giả duyệt là thay đổi riêng có ngày và hash.
- **Tiêu chí nghiệm thu:** kiểm tra secret/PII đạt; ảnh giữ chú thích trung thực; mọi blocker có trạng thái và ý kiến tác giả; không tự ý rebaseline hay xóa hạn chế.

### B6-15 — Manifest bàn giao và biên bản build cuối (giữ từ B6-07)

- **Phạm vi:** tài liệu bàn giao; không commit/push nếu tác giả không yêu cầu.
- **Việc làm:** ghi hash SHA-256, số trang, phiên bản XeLaTeX/latexmk/Biber, lệnh build, kết quả kiểm log và `make check` (ghi rõ các lỗi có sẵn nếu còn) cho PDF Việt/Anh; lập manifest khớp tệp cuối.
- **Tiêu chí nghiệm thu:** manifest khớp đúng tệp cuối; đủ thông tin build/kiểm tra; các blocker còn lại được nêu rõ; không có commit/push nếu chưa được yêu cầu.

## 4. Ánh xạ việc tồn đọng cũ sang nhiệm vụ B6

| Mã cũ | Nội dung | Nhiệm vụ mới |
| --- | --- | --- |
| **B4-R03** | Nhánh webhook của hình phục hồi hoàn tiền truy vấn Stripe trước khi cập nhật đối soát MySQL | B6-05 chỉnh sửa; B6-09 kiểm tra biên nhận/xuất hình |
| **B4-R04** | Kiểm tra in A4 100% cho các hình Chương 5 sau tăng typography | B6-09 và B6-13 |
| **B4-R05** | Tối ưu khoảng trắng/trang gần trống | B6-09 và B6-13 |
| **B6-01** | Đồng bộ toàn bộ bản tiếng Anh | B6-11 (chờ B6-10) |
| **B6-02 (P4-01)** | Bìa và metadata hành chính, email/chữ ký/mẫu trường | B6-12 |
| **B6-03** | Rà soát dàn trang/in cuối | B6-09 và B6-13 |
| **B6-04** | Kiểm tra tham chiếu, mục lục, điều hướng cuối | B6-08 và B6-13 |
| **B6-05** | Blocker nguồn/bằng chứng và hiện trạng tái lập | B6-14 |
| **B6-06** | Secret/PII và kiểm tra ảnh/chú thích | B6-14 |
| **B6-07** | Manifest bàn giao và biên bản build | B6-15 |

## 5. Hạn chế bắt buộc phải còn nhìn thấy trong B6 (không được lặng lẽ xóa)

- Giảm tổng phân bổ phòng của quản trị vẫn bỏ qua phòng đang được giữ; không có tuyên bố không bao giờ bán quá phòng trên toàn cục.
- Bằng chứng tài chính chỉ trong phạm vi mô phỏng/thành phần nhỏ, không phải bằng chứng cho nhà cung cấp ngân hàng/SLA thật.
- Phục hồi chi trả sau khi khóa idempotency của nhà cung cấp hết hạn chưa có bảo vệ đầy đủ; webhook đảo chi trả chưa tự động đảo bút toán sổ cái.
- Chưa có thực nghiệm tranh chấp đồng thời hoàn tiền–chi trả; cơ chế khóa số dư vẫn là phân tích từ mã nguồn/thiết kế.
- Bằng chứng lịch sử về tranh chấp/hoàn tiền/chi trả/tải có giới hạn cây làm việc bẩn/mô phỏng/thiếu dữ liệu gốc; P7 giữ kết quả không đạt/chưa kết luận và phân biệt cửa sổ 3,7 s với 60 s; không có tuyên bố năng lực production/SLA/HA.
- Ảnh chi trả vẫn là trạng thái rỗng cục bộ; ảnh tìm kiếm là fixture cục bộ thiếu ảnh khách sạn.

## 6. Cổng nghiệm thu

- **Gate B6-VI:** bản tiếng Việt được tác giả chấp thuận tại B6-10; đây là điều kiện mở khóa đồng bộ tiếng Anh.
- **Gate B6:** hoàn tất B6-01…B6-15, hai bản build được với log kiểm tra đạt, mọi blocker nguồn/hành chính có trạng thái và ý kiến tác giả, manifest bàn giao khớp tệp cuối.
- Ở thời điểm cập nhật kế hoạch này (30/12/2026), **chưa có nội dung báo cáo Version B nào được chỉnh sửa cho định hướng mới**; Version A, mã nguồn ứng dụng, dữ liệu thực nghiệm gốc và bản tiếng Anh giữ nguyên.
