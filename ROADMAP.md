# Lộ trình phát triển sản phẩm Nexora (Roadmap)

Lộ trình dưới đây mô tả các **nhóm tính năng và phân hệ (module)** sẽ được phát triển mở rộng sau phiên bản MVP, nhằm hoàn thiện Nexora từ nền tảng quản lý lô – kho – truy xuất liên doanh nghiệp thành bộ giải pháp vận hành chuỗi cung ứng toàn diện, dễ triển khai và sẵn sàng thương mại hóa.

![Lộ trình phát triển sản phẩm Nexora](./public/assets/Nexora_Roadmap.jpg)

---

## Giai đoạn 1 — Liên thông thực tế & Chuẩn hóa dữ liệu chuỗi cung ứng

Mở rộng năng lực kết nối giữa các doanh nghiệp độc lập và chuẩn hóa dữ liệu truy xuất cho thị trường xuất khẩu.

- **Liên thông qua Internet (Federation over HTTPS):** cho phép các doanh nghiệp triển khai trên máy chủ và tên miền riêng kết nối trực tiếp, trao đổi sự kiện xuất – nhận hàng an toàn qua HTTPS và xác thực hai chiều.
- **Chuẩn hóa dữ liệu quốc tế (GS1 EPCIS 2.0):** bổ sung tính năng xuất/nhập dữ liệu truy xuất theo chuẩn EPCIS 2.0 để dễ dàng tích hợp với đối tác quốc tế, hải quan và các sàn thương mại.
- **Xác thực & chống chối bỏ dữ liệu:** hỗ trợ chữ ký số theo khóa riêng của từng doanh nghiệp trên sự kiện chuyển giao và hộ chiếu sản phẩm (QR/Passport), kết hợp neo mã kiểm chứng (hash anchoring) ra ngoài cơ sở dữ liệu.
- **Cổng đối tác (Partner Portal):** không gian tra cứu đơn hàng, trạng thái giao nhận và lịch sử lô hàng dành riêng cho nhà cung cấp và đại lý phân phối.

---

## Giai đoạn 2 — Mở rộng các phân hệ vận hành doanh nghiệp

Bổ sung các module nghiệp vụ cốt lõi (hậu MVP) để doanh nghiệp quản lý trọn vẹn vòng đời hàng hóa trên cùng một nền tảng.

- **Phân hệ Mua hàng (Procurement):** quản lý yêu cầu mua hàng, báo giá nhà cung cấp, đơn đặt hàng (PO), đối chiếu công nợ đầu vào và tự động sinh phiếu nhập kho theo lô.
- **Phân hệ Sản xuất & Chế biến (Manufacturing / BOM):** quản lý định mức nguyên vật liệu (BOM), lệnh sản xuất, gom/tách lô nguyên liệu thành lô thành phẩm, giữ nguyên mạch truy xuất từ nguyên liệu đầu vào tới thành phẩm.
- **Phân hệ Kiểm soát chất lượng nhiều bước (Quality Control — QC):** quy trình kiểm định đầu vào (IQC), trong sản xuất (PQC) và trước khi xuất hàng (OQC), đính kèm chứng thư kiểm nghiệm (COA) trực tiếp vào từng lô.
- **Phân hệ Bán hàng & Điểm bán (POS / Omnichannel):** mở rộng bán lẻ tại quầy, quản lý bảng giá, chiết khấu, khuyến mãi, đổi trả hàng gắn với mã lô và xuất hóa đơn/QR truy xuất tức thì.
- **Phân hệ Tài chính – Kế toán cơ bản (Finance & Accounting):** theo dõi công nợ phải thu/phải trả theo chứng từ nhập – xuất, tính giá vốn theo lô (FEFO/FIFO), báo cáo lãi lỗ và tích hợp hóa đơn điện tử.
- **Phân hệ Quản lý khách hàng (CRM):** quản lý hồ sơ khách hàng B2B/B2C, lịch sử mua hàng, hợp đồng phân phối và chăm sóc sau bán.

---

## Giai đoạn 3 — Tự động hóa thông minh, IoT & Mở rộng quy mô

Tối ưu vận hành ở quy mô lớn và tăng chiều sâu dữ liệu tự động.

- **Tích hợp IoT & Chuỗi lạnh (IT–OT):** kết nối trực tiếp cảm biến nhiệt độ, độ ẩm kho lạnh, xe vận chuyển và cân điện tử để ghi nhận dữ liệu tự động vào lịch sử từng lô hàng và cảnh báo vượt ngưỡng theo thời gian thực.
- **Trợ lý AI vận hành (AI Automation):** mở rộng từ gợi ý tạo chứng từ nháp sang dự báo nhu cầu nhập hàng, cảnh báo sớm lô sắp hết hạn/tồn kho bất thường, tóm tắt rủi ro chuỗi cung ứng và hỗ trợ đối chiếu chứng từ tự động (OCR).
- **Quản trị dữ liệu quy mô lớn:** tách lớp lưu trữ nóng/lạnh cho lịch sử lô hàng nhiều năm, sao lưu bất biến (WORM) và báo cáo phân tích kinh doanh (BI Dashboard) theo sản phẩm, kho và đối tác.
- **Tự động hóa triển khai (GitOps & Marketplace):** cung cấp bộ cài đặt chuẩn hóa theo ngành (nông sản xuất khẩu, thực phẩm, dược phẩm) và cơ chế cài thêm module/plugin linh hoạt.

---

## Định hướng thương mại hóa

Nexora giữ lõi mã nguồn mở (**AGPL-3.0-only**, self-hosted, mỗi doanh nghiệp làm chủ cơ sở dữ liệu riêng) và phát triển mô hình thương mại hóa theo 4 mảng dịch vụ:

1. **Triển khai & vận hành trọn gói (Managed Hosting / SLA):** cài đặt, bảo mật, sao lưu và hỗ trợ kỹ thuật định kỳ cho doanh nghiệp.
2. **Gói phân hệ nâng cao theo ngành:** đóng gói sẵn các module Mua hàng, Sản xuất, QC, Tài chính và chuẩn xuất khẩu (nông sản, thực phẩm).
3. **Tích hợp hệ thống & thiết bị:** kết nối ERP/kế toán hiện có, hóa đơn điện tử và hạ tầng cảm biến IoT.
4. **Dịch vụ tin cậy & chứng thực:** hạ tầng chữ ký số doanh nghiệp và neo dữ liệu kiểm chứng cho chuỗi cung ứng nhiều bên.
