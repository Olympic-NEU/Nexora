# Roadmap Nexora

Cập nhật: 2026-12-08. Nhãn: ✅ Đã có · 🟡 Một phần · 🧭 Roadmap · ⛔ Ngoài phạm vi.

Quy tắc: mục **cần code/schema/hạ tầng** chỉ ghi kế hoạch — triển khai riêng có phê duyệt. Không hứa ngày cụ thể khi chưa có owner.

## Định hướng kinh doanh

Nexora chưa có doanh thu và chưa có người dùng thật ngoài cuộc thi. Mục này không phải kế hoạch thương mại hóa. Nó là chuỗi kiểm chứng nhu cầu theo đúng kỷ luật của repo: giai đoạn sau chỉ mở khi bằng chứng của giai đoạn trước tồn tại, không hứa ngày cụ thể, không hứa doanh thu. Đội rà soát lại mục này mỗi học kỳ và đánh dấu các mục không còn đúng.

Việc không làm, ở mọi giai đoạn: không xây SaaS trung tâm giữ dữ liệu của khách hàng, vì điều đó mâu thuẫn với cam kết chủ quyền dữ liệu; không nhận tiền hay cam kết hỗ trợ dài hạn khi chưa có hình thức phù hợp; không mở rộng Nexora thành ERP đầy đủ.

### Gần (sau chung kết)

| ID | Tên | Lý do | Trạng thái | Phụ thuộc | Tiêu chí hoàn thành | Loại |
| --- | --- | --- | --- | --- | --- | --- |
| B1 | Kênh liên hệ và phản hồi bằng ngôn ngữ đối tác | Mọi bước sau đều cần một tín hiệu cầu từ người ngoài đội. Đây là mặt kinh doanh của R9: kênh cộng đồng chỉ có nghĩa khi người ngoài đọc hiểu và tự liên hệ | 🧭 | Repo public, README | Có một trang giới thiệu tiếng Việt thuần trả lời bốn câu hỏi của đối tác (tốn bao nhiêu, ai cài đặt, dữ liệu nằm ở đâu, giúp gì cho việc bán hàng), một kênh phản hồi duy nhất có người phụ trách, và link từ README. Có ít nhất một liên hệ tự đến từ ngoài đội được ghi lại | Kinh doanh / cộng đồng |
| B2 | Một đầu chuỗi dùng thật giá trị cục bộ | Giả thuyết cốt lõi chưa được kiểm chứng: đầu chuỗi có dùng Nexora cho lô thật khi chưa có đối tác nào cùng dùng hay không. Đây là nửa đầu của R10 | 🧭 | B1, R0 | Một tổ chức đầu chuỗi tự vận hành với lô và chứng từ thật, tự xuất được hồ sơ nguồn gốc mà đầu nhận chấp nhận đọc, không cần đội đứng cạnh. Bằng chứng chốt: tổ chức đó tự dùng lại ở lô thứ hai khi không ai nhắc | Kinh doanh / kiểm chứng |

### Tiếp theo

| ID | Tên | Lý do | Trạng thái | Phụ thuộc | Tiêu chí hoàn thành | Loại |
| --- | --- | --- | --- | --- | --- | --- |
| B3 | Tín hiệu lặp lại từ tổ chức thứ hai | Một người dùng duy nhất có thể chỉ là ngoại lệ hoặc quan hệ quen biết. Tính lặp lại mới phân biệt được một nền tảng với một đồ án được chăm sóc kỹ | 🧭 | B2 | Một tổ chức thứ hai, độc lập với tổ chức ở B2, tự host và tự vận hành; hoặc có một fork hay contribution thật từ ngoài đội được hợp nhất. Phản hồi của tổ chức thứ hai được ghi lại bằng văn bản | Kinh doanh / cộng đồng |
| B4 | Pilot liên doanh nghiệp đầy đủ | Giá trị phân biệt của Nexora chỉ xuất hiện khi ít nhất hai tổ chức trao đổi sự kiện thật với nhau. Đây là nửa sau của R10 | 🧭 | B3, R1 | Ít nhất hai tổ chức trong cùng một chuỗi trao đổi sự kiện truy xuất thật qua hệ thống ở hai nơi khác nhau; đầu nhận xác nhận hồ sơ đầu ra đọc được; toàn bộ phản hồi và sự cố trong pilot được ghi lại | Kinh doanh / pilot |

### Sau

| ID | Tên | Lý do | Trạng thái | Phụ thuộc | Tiêu chí hoàn thành | Loại |
| --- | --- | --- | --- | --- | --- | --- |
| B5 | Dịch vụ quanh lõi mở: triển khai, đào tạo, tùy biến, hỗ trợ | Tài liệu VALUE-AND-MARKET đã có vai trò nhà cung cấp phần mềm và SI. SME không tự vận hành được là nhu cầu có thật, nhưng chỉ khi có người dùng thật mới biết họ cần hỗ trợ ở khâu nào | 🧭 | B4 | Có ít nhất một tổ chức đề nghị hỗ trợ triển khai bằng một cam kết rõ ràng bằng văn bản, và đội có hình thức phù hợp trước khi nhận bất kỳ cam kết nào. Không cam kết SLA khi chưa có người trực | Kinh doanh / dịch vụ |
| B6 | Hệ sinh thái đối tác triển khai trên lõi AGPL | Đội ba người không tự triển khai trên diện rộng. Đường dài của một lõi mở là người khác triển khai trên nó, đội giữ lõi và chuẩn sự kiện | 🧭 | B5 | Có ít nhất một đối tác ngoài đội tự triển khai Nexora cho khách của họ và gửi phản hồi về cho lõi; đội công bố rõ vai trò giữ lõi, chuẩn sự kiện và cách kiểm tra tương thích | Kinh doanh / hệ sinh thái |

Điều kiện dừng áp cho cả mục: nếu B2 không đạt được sau khi đội đã tiếp cận qua kênh ở B1 và qua mạng lưới của cuộc thi, kết luận trung thực là nhu cầu chưa xuất hiện, và Nexora dừng ở một dự án mã nguồn mở được duy trì tối thiểu thay vì đi tiếp các giai đoạn sau.

## Định hướng kỹ thuật

### Gần (trước / quanh chung kết)

| ID | Tên | Lý do | Trạng thái | Phụ thuộc | Tiêu chí hoàn thành | Loại |
| --- | --- | --- | --- | --- | --- | --- |
| R0 | Đóng G11 rehearsal thủ công | Chứng minh hoàn thiện & thân thiện H-P-D-I | 🟡 **chủ dự án báo manual PASS; biên bản chi tiết còn mở** (KL-12) | DX-Lab UI, G11.md | [Bản ghi xác nhận của chủ dự án](documents/phase-plan/evidence/owner-manual-demo-2026-12-05.md); bổ sung commit, vai trò, bước T03–T08 và ký [G11-manual-rehearsal](documents/phase-plan/evidence/G11-manual-rehearsal.md). Demo 15p: [documents/demo/runbook.md](documents/demo/runbook.md) | Vận hành / QA |
| R2-docs | Ánh xạ EPCIS (tài liệu) | Giám khảo hỏi chuẩn trao đổi | 🟡 → tiến tới ✅ docs | Schema `trace_event` | File [EVENT-MODEL-AND-EPCIS.md](documents/guides/EVENT-MODEL-AND-EPCIS.md) khớp schema; không claim tuân thủ | Tài liệu |
| R9 | Kênh cộng đồng / landing thử nghiệm | Điểm thu hút cộng đồng | 🧭 | Repo public, Issues | Có trang/kênh phản hồi + link từ README | Tài liệu / ops |

### Tiếp theo

| ID | Tên | Lý do | Trạng thái | Phụ thuộc | Tiêu chí hoàn thành | Loại |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | Liên thông Internet (TLS, URL công khai) | Biến liên doanh từ Docker nội bộ thành thực tế | 🧭 | ADR 0021, DNS/TLS | Hai instance trên host/domain khác gọi federation thành công qua HTTPS | Code + hạ tầng |
| R2-code | Export/import EPCIS 2.0 | Chuẩn hóa trao đổi ngoài Nexora | 🧭 | R2-docs | Fixture golden + test round-trip; chưa tuyên bố conformance trừ khi có bộ kiểm | Code (phê duyệt) |
| R3 | Neo hash ngoài DB | Khắc phục hash cùng DB | 🧭 | TRUST-AND-LIMITS | Verify phát hiện sửa checksum sau khi đã neo | Code (phê duyệt) |
| R4 | Chữ ký theo khóa doanh nghiệp | Chống chối bỏ | 🧭 | R3 hoặc song song | Verify chữ ký khi federation/passport | Code (phê duyệt) |
| R8 | Zero-Trust + GitOps có controller | Nguyên lý (iv) đề thi | 🧭 / 🟡 gateway | KL-01 | Gateway OIDC đã có; GitOps Done chỉ khi có Argo/Flux (hoặc BTC chấp nhận alternate có bằng chứng) | Hạ tầng |

### Sau

| ID | Tên | Lý do | Trạng thái | Phụ thuộc | Tiêu chí hoàn thành | Loại |
| --- | --- | --- | --- | --- | --- | --- |
| R5 | WORM / backup bất biến / DBA hardening | Giảm rủi ro chủ DB | 🧭 | R3 | Procedure + kiểm chứng restore/WORM | Ops |
| R6 | IT–OT sâu hơn (cảm biến → sự kiện) | Nguyên lý (ii) | 🟡 simulated | `POST /api/v1/ot/readings`, KL-04 | Vẫn gắn lot; không gọi là digital twin production | Code / demo |
| R7 | Tách vòng đời nóng/lạnh | Nguyên lý (i) | 🟡 archive JSONL | `workers/archive-export.ts` | Không gọi là lakehouse; mở rộng lưu trữ lịch sử có chủ đích | Code |
| R10 | Pilot nông sản xuất khẩu | Kiểm chứng giá trị ngách | 🧭 | R0, VALUE-AND-MARKET | Có đối tác thử + phản hồi ghi nhận | Kinh doanh |

### Ghi chú nguyên lý đề thi (tóm tắt)

Chi tiết bảng: [`documents/referents/OLP_2026_ALIGNMENT.md`](documents/referents/OLP_2026_ALIGNMENT.md).
