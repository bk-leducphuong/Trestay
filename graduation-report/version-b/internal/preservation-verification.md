# Xác nhận bảo toàn hồ sơ kỹ thuật nội bộ — Version B

Ngày kiểm tra: 31/12/2026
Phạm vi: xác nhận sự hiện diện và nội dung của ma trận truy vết, dữ liệu thực nghiệm, nguồn gốc kết quả và hồ sơ kiểm chứng trong repository sau khi rút gọn phụ lục PDF. Đây là ghi chú kiểm tra nội bộ, không biên dịch vào PDF nộp.

## 1. Kết luận xác nhận

Các hồ sơ kỹ thuật nội bộ **hiện diện trong repository** tại `graduation-report/version-b/internal/`, `graduation-report/evidence/` và `graduation-report/shared/experimental-data/`; không tệp nào bị xóa hoặc thay thế khi rút gọn phụ lục. Cụ thể:

- **Ma trận truy vết:** `version-b/internal/requirements-spec.md` giữ ma trận rút gọn và ma trận theo từng mã; `version-b/internal/appendices/full/a-contracts.tex` giữ bản đầy đủ 6 ca sử dụng, 19 yêu cầu chức năng và 7 yêu cầu phi chức năng, kèm ma trận truy cập, danh mục API và chuyển trạng thái.
- **Dữ liệu thực nghiệm:** `shared/experimental-data/curated/results.json` hợp lệ với 6 ca tranh chấp, 10 ca tài chính mô phỏng, 6 ô tải cục bộ, 3 lần phục hồi lịch sử, 4 nhóm kiểm thử đơn vị/giao diện và 92 ca tích hợp; `functional-cases.json` có 20 ca đều ở trạng thái `passed`.
- **Nguồn gốc kết quả:** `evidence/sources.json` có 136 bản ghi nguồn; `evidence/claims.csv` có 31 nhóm claim; `evidence/assets.json`, `evidence/experiments.json`, `version-b-evidence-register.md` (EV-01–EV-15), `version-b-source-verification.md` và `version-b-baseline.*` được giữ nguyên.
- **Hồ sơ kiểm chứng:** `version-b/internal/test-evidence-annex.md`, `version-b/internal/contributions-detail-annex.md`, `version-b/internal/appendices/full/c-evidence.tex` (có 15 mã EV-01–EV-15 và các nhóm claim C01–C31), `evidence/verification.md` và các hồ sơ kiểm chứng theo ngày trong `evidence/` vẫn tồn tại trong working tree; các biên bản review tạm thời của Version B đã được dọn khỏi cây làm việc khi commit.

## 2. Danh mục tệp và SHA-256 tại thời điểm kiểm tra

| Tệp | Vai trò | SHA-256 |
| --- | --- | --- |
| `version-b/internal/requirements-spec.md` | Ma trận truy vết rút gọn và ma trận theo từng mã UC/FR/NFR | `54fd92103821cf1f7df97f137630a610905071c78a5eaaa316837777b13e7760` |
| `version-b/internal/test-evidence-annex.md` | Dữ liệu kiểm thử, lịch sử thực nghiệm và bảng kiểm chứng | `0f808a5e176e441ecb64563297bcc087d17097ffc79def6ddaf457f2263445a3` |
| `version-b/internal/contributions-detail-annex.md` | Bảng tham số, phương án so sánh và bằng chứng Chương 5 | `436edb7e9222cec7e9749d7bd6905b7b8fc8e7a0d7af46227bb9bf3d512b2def` |
| `version-b/internal/appendices/README.md` | Chỉ mục hồ sơ phụ lục kỹ thuật nội bộ | `4b3d6d5f2f62478c3c0fd5e2c98ee2f8e352edb53d401c98c93055e9ffaaa100` |
| `version-b/internal/appendices/full/a-contracts.tex` | Bản đầy đủ Phụ lục A: ma trận UC/FR/NFR, quyền, API, trạng thái | `26348f28513f0237f073da6d42ffc62deb5d381dacb0a787fb6d0b4c890235fc` |
| `version-b/internal/appendices/full/b-models-algorithms.tex` | Bản đầy đủ Phụ lục B: mô hình dữ liệu, công thức | `299e211f854a66e1ddd9dbb6d92d7b8289617eddebf9818252cc3c6c4cc23b30` |
| `version-b/internal/appendices/full/b-algorithms.tex` | Bản đầy đủ Phụ lục B: thuật toán, ánh xạ trạng thái | `e7303197143481e0426a6d1729a58bcc42ca052cd604acbaece3e3355da80fbd` |
| `version-b/internal/appendices/full/c-evidence.tex` | Bản đầy đủ Phụ lục C: bằng chứng, lần chạy, bảng thực nghiệm | `6c3315ef2e1fb15148f2f430aabe14c8ec862bf3b29fc1bebdec720c6f73fd2e` |
| `version-b/internal/appendices/full/d-reproduction.tex` | Bản đầy đủ Phụ lục D: triển khai, lệnh, blocker | `122df78e6781e97309d907063b5b04fd248d30f41bbf7d88f76a76449e46b2bc` |
| `version-b/internal/appendices/full/functional-cases.tex` | Bảng 20 ca chức năng đầy đủ | `ea962d97294f17134e9a7bf00bea2a68014bfa2c8b13adfd69a6bc705c889075` |
| `version-b-evidence-register.md` | Sổ đăng ký bằng chứng EV-01–EV-15 | `49b46b67089dca91d52c1367c2a217980d39a0fccc8a517e566ec1dbda0a32ed` |
| `version-b-source-verification.md` | Ghi chú kiểm tra nguồn và phiên bản | `1414e7cacd71f9547a9e86401fa91e7759d2da1609e99beb2ce6eb42b69da894` |
| `version-b-baseline.md` | Baseline Version A đã đóng băng | `d32b89e33641fe5894190914c3059c8f2ba73ef8f2412afe422167555f0caacb` |
| `version-b-baseline.json` | Baseline JSON đã đóng băng | `38ebf168729426176c4b0301f37685fd4306083105cfc7b7cd6b42424391439b` |
| `version-b-content-map.md` | Bản đồ nội dung P4/B5 → Version B | `ce51b8a3e1ed0a2d316529da91d223029d216762f3381b05c199cec9d1ed3eed` |
| `version-b-content-map.csv` | Bản đồ nội dung dạng CSV | `dbdc48f9ad6b98c9f3b76a629bb82c16ea22194aba36b3ee74d5bb105f476213` |
| `shared/experimental-data/curated/results.json` | Dữ liệu thực nghiệm tổng hợp | `7d6bec73fd218747fae0a439e5af60541bc94af07a563e31afde7324c27f2557` |
| `shared/experimental-data/curated/functional-cases.json` | 20 ca chức năng tích hợp | `e1ebd509a043c25176ae5a154ab790028797c17e86c24583060a1237efaede65` |
| `shared/experimental-data/curated/product-statistics.json` | Thống kê mã nguồn | `cd624e9d257920cfe9ff09b02dbb1ec9f1a81a6fd50dc271f7ef85fef65ff457` |
| `evidence/sources.json` | 136 bản ghi nguồn và ngày kiểm tra | `5ba1f0cfd7267867cef2f63d6206b71833e3fcc48a88ad84149638a1dce58559` |
| `evidence/assets.json` | Đăng ký tài sản/hình ảnh và lịch sử | `96af1fdb6d447832d1abe3cde77190c1eea3cec34baba6993713b877c64d9a40` |
| `evidence/experiments.json` | Danh mục artifact thực nghiệm | `792b7dd6bf91b68f0e44a34dccec3437cbf9da086115e50c562cd2d3689b5bc9` |
| `evidence/claims.csv` | 31 nhóm claim | `0208207483868c0957aefdf850bd4e1a0173400fe292025a887ed04a4763a537` |
| `evidence/verification.md` | Biên bản kiểm chứng các đợt | `01c30e7b04bb0f2d9a34ac7c89c62a96d8371ff67865252b609e4c144d4e885b` |
| `evidence/delivery.json` | Biên nhận bàn giao PDF | `628f3e9f9a45a3586f8a65b4ef1d921421e1fd14328d39ef77d951d2e046d56d` |

## 3. Vấn đề kiểm tra nguồn vẫn còn mở (không được che bằng việc rút khỏi PDF)

Chạy `python3 scripts/check-consistency.py` ngày 31/12/2026 vẫn kết thúc với mã lỗi `1`; kết quả hiện tại:

- **89** bản ghi nguồn thay đổi so với `evidence/sources.json` và **2** bản ghi nguồn thiếu;
- thiếu tệp `shared/diagrams/legacy-tikz/auth-sequence.tex` gây `FileNotFoundError` trong `check-drawio.py`; đồng thời có 29 tài nguyên sơ đồ legacy bị báo thay đổi/không khớp;
- **6** tệp kế hoạch/tài liệu nội bộ còn khoảng trắng cuối dòng (`version-b-b6-review.md`, `domain-centric-rewrite-plan.md`, `version-b/internal/contributions-detail-annex.md`, `version-b/internal/requirements-spec.md`, `version-b/internal/test-evidence-annex.md`, `version-b/internal/appendices/README.md`).

Các lỗi này được ghi tại đây và trong `version-b/internal/appendices/full/d-reproduction.tex`; không được xử lý bằng cách cập nhật lại baseline/checksum hay xóa hồ sơ. Việc nội dung không còn xuất hiện trong PDF **không** có nghĩa là các blocker kiểm tra nguồn đã được giải quyết. Hồ sơ nội bộ vẫn giữ nguyên trạng để tác giả quyết định cách xử lý nguồn/baseline trong một thay đổi riêng có ngày và phạm vi xác định.

## 4. Lưu ý trạng thái Git

Tại thời điểm kiểm tra, các tệp trên hiện diện trong working tree của repository; thư mục `graduation-report/version-b/` đang là nội dung chưa được Git theo dõi (`untracked`). Nếu cần bảo toàn trong lịch sử Git, tác giả cần quyết định riêng việc commit/version hóa thư mục này; ghi chú này không tự tạo commit hay thay đổi baseline.
