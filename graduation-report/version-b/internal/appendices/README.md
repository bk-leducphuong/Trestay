# Hồ sơ phụ lục kỹ thuật nội bộ — Trestay Version B

Ngày lập: 31/12/2026  
Phạm vi: tài liệu nội bộ đi kèm báo cáo Version B; **không biên dịch vào PDF nộp**.

Thư mục này lưu nguyên trạng nội dung đầy đủ của các phụ lục A–D trước khi rút gọn, cùng các tổng hợp đã có trước đó. Việc rút gọn phụ lục chính thức chỉ loại bỏ phần trình bày khỏi PDF, không xóa dữ liệu gốc, không cập nhật lại checksum/baseline và không thay đổi kết quả hay giới hạn nào.

## 1. Bản đầy đủ được lưu nguyên trạng

| Tệp | Nội dung đầy đủ |
| --- | --- |
| `full/a-contracts.tex` | Ma trận truy vết UC-01–UC-06, FR-01–FR-19, NFR-01–NFR-07; ma trận điều kiện truy cập; danh mục API; bảng chuyển trạng thái quản trị; sơ đồ phân rã ca sử dụng; trạng thái hiển thị và phân sở hữu trạng thái |
| `full/b-models-algorithms.tex` | Từ điển đầy đủ chín mô hình trọng tâm; bảng ràng buộc và chỉ mục; công thức xếp hạng; sơ đồ thiết kế chức năng hỗ trợ |
| `full/b-algorithms.tex` | Ba thuật toán đầy đủ và hai bảng ánh xạ trạng thái hoàn tiền/chi trả |
| `full/c-evidence.tex` | Sổ đăng ký nguồn và bằng chứng EV-01–EV-15; đối chiếu nhóm claim C01–C31; chi tiết lần chạy kiểm thử và mã băm; 20 ca chức năng đầy đủ; chi tiết tranh chấp, mô phỏng tài chính, baseline/capacity/P7 và lịch sử thực nghiệm |
| `full/d-reproduction.tex` | Địa chỉ triển khai; phiên bản thư viện và quy mô mã nguồn; lệnh biên dịch báo cáo; lệnh kiểm thử; quy trình thí nghiệm; danh mục artifact; blocker và thông tin hành chính |
| `full/functional-cases.tex` | Bảng 20 ca kiểm thử chức năng đầy đủ kèm mã ca và kỹ thuật kiểm thử |

## 2. Các tài liệu nội bộ liên quan

- `../requirements-spec.md` — danh mục yêu cầu, mã UC/FR/NFR và ma trận truy vết nội bộ của Chương 2.
- `../test-evidence-annex.md` — dữ liệu, lịch sử thí nghiệm và bảng kiểm chứng đã chuyển khỏi Mục 4.6.
- `../contributions-detail-annex.md` — bảng tham số, phương án so sánh và bằng chứng chi tiết của Chương 5.

## 3. Đối chiếu nơi lưu nội dung đã chuyển khỏi phụ lục chính thức

- **Phụ lục A:** ma trận truy vết UC/FR/NFR, danh mục API, ma trận phân quyền, trạng thái/sở hữu trạng thái chi tiết và bản đầy đủ sơ đồ → `full/a-contracts.tex`, `../requirements-spec.md`.
- **Phụ lục B:** từ điển trường đầy đủ, bảng ràng buộc chi tiết, bảng ánh xạ trạng thái, sơ đồ chức năng hỗ trợ → `full/b-models-algorithms.tex`, `full/b-algorithms.tex`, `../contributions-detail-annex.md`.
- **Phụ lục C:** sổ bằng chứng/claim, ngày/commit/checksum, mã lần chạy, lịch sử kiểm thử và thí nghiệm đầy đủ → `full/c-evidence.tex`, `../test-evidence-annex.md`, `shared/experimental-data/curated/results.json`.
- **Phụ lục D:** địa chỉ cấu hình, phiên bản thư viện, lệnh build/test, quy trình thí nghiệm, danh mục artifact, blocker công cụ và thông tin hành chính → `full/d-reproduction.tex`.

Không sửa các tệp trong `full/` để tránh làm sai lệch hồ sơ gốc. Mọi thay đổi baseline/checksum trong tương lai phải là thay đổi riêng có ngày và được tác giả chấp thuận.
