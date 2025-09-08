# CharityConnect

CharityConnect là nền tảng gây quỹ cộng đồng, kết nối nhà hảo tâm với các tổ chức thiện nguyện, đảm bảo minh bạch và xác thực trong mọi hoạt động.
Trang web này được thực hiện trong khuôn khổ đồ án Công nghệ phần mềm

## Tính năng nổi bật

- Quản lý chiến dịch gây quỹ: Tạo, duyệt, cập nhật tiến độ, hoàn thành chiến dịch.
- Quyên góp trực tuyến: Hỗ trợ quyên góp qua chuyển khoản, Momo QR, theo dõi lịch sử quyên góp.
- Quản lý tổ chức: Đăng ký, xác thực tổ chức, quản lý hồ sơ và các chiến dịch.
- Hệ thống đánh giá: Đánh giá chiến dịch, tổ chức, hiển thị điểm trung bình.
- Quản trị viên: Duyệt/từ chối tổ chức, chiến dịch, yêu cầu chỉnh sửa, nhật ký hoạt động.
- Thống kê minh bạch: Hiển thị tổng số tiền quyên góp, số chiến dịch, tổ chức, nhà hảo tâm.
- Bảo mật: Xác thực JWT, phân quyền người dùng (user, organization, admin).
- Giao diện hiện đại: Responsive, dễ sử dụng, tối ưu cho desktop và mobile.

## Công nghệ sử dụng

- Frontend: React, TypeScript, Vite, TailwindCSS, React Query, Lucide Icons
- Backend: Node.js, Express, Drizzle ORM
- Database: PostgreSQL (hoặc SQLite cho dev)
- Authentication: JWT
- File Storage: Lưu trữ file minh chứng, ảnh chiến dịch
- Dev Tools: Docker, Prettier

## Cách build & chạy dự án

### Yêu cầu

- Node.js >= 18
- Docker (khuyến nghị)
- PostgreSQL

### Cài đặt

1. Clone repo:

   ```sh
   git clone <repo-url>
   cd charityconnect
   ```

2. Cài đặt dependencies:

   ```sh
   npm install
   cd client
   npm install
   cd ../server
   npm install
   ```

3. Cấu hình môi trường:

   - Tạo file `.env` ở thư mục gốc, tham khảo `.env.example`.
   - Tạo file `.docker-compose.yml` ở thư mục gốc, tham khảo `docker-compose.example.yml`.

4. Khởi động database bằng Docker (khuyến nghị):

   ```sh
   docker-compose up -d
   ```

### Chạy dự án

```sh
npm run dev
```

- Truy cập [http://localhost:5000](http://localhost:5000) để sử dụng ứng dụng.

---

## Thư mục chính

- `client/` – Source code frontend React
- `server/` – Source code backend Node.js/Express
- `shared/` – Schema chung cho backend/frontend
- `uploads/` – Lưu trữ file minh chứng, ảnh
