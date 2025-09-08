# CharityConnect

## English below

CharityConnect là nền tảng gây quỹ cộng đồng, kết nối nhà hảo tâm với các tổ chức thiện nguyện, đảm bảo minh bạch và xác thực trong mọi hoạt động.
Trang web này được thực hiện trong khuôn khổ đồ án Công nghệ phần mềm

### Tính năng nổi bật

- Quản lý chiến dịch gây quỹ: Tạo, duyệt, cập nhật tiến độ, hoàn thành chiến dịch.
- Quyên góp trực tuyến: Hỗ trợ quyên góp qua chuyển khoản, Momo QR, theo dõi lịch sử quyên góp.
- Quản lý tổ chức: Đăng ký, xác thực tổ chức, quản lý hồ sơ và các chiến dịch.
- Hệ thống đánh giá: Đánh giá chiến dịch, tổ chức, hiển thị điểm trung bình.
- Quản trị viên: Duyệt/từ chối tổ chức, chiến dịch, yêu cầu chỉnh sửa, nhật ký hoạt động.
- Thống kê minh bạch: Hiển thị tổng số tiền quyên góp, số chiến dịch, tổ chức, nhà hảo tâm.
- Bảo mật: Xác thực JWT, phân quyền người dùng (user, organization, admin).
- Giao diện hiện đại: Responsive, dễ sử dụng, tối ưu cho desktop và mobile.

### Công nghệ sử dụng

- Frontend: React, TypeScript, Vite, TailwindCSS, React Query, Lucide Icons
- Backend: Node.js, Express, Drizzle ORM
- Database: PostgreSQL (hoặc SQLite cho dev)
- Authentication: JWT
- File Storage: Lưu trữ file minh chứng, ảnh chiến dịch
- Dev Tools: Docker, Prettier

### Cách build & chạy dự án

#### Yêu cầu

- Node.js >= 18
- Docker (khuyến nghị)
- PostgreSQL

#### Cài đặt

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

#### Chạy dự án

```sh
npm run dev
```

- Truy cập [http://localhost:5000](http://localhost:5000) để sử dụng ứng dụng.

---

#### Thư mục chính

- `client/` – Source code frontend Typescript
- `server/` – Source code backend Node.js/Express
- `shared/` – Schema chung cho backend/frontend
- `uploads/` – Lưu trữ file minh chứng, ảnh

---

---

## English

CharityConnect is a community fundraising platform that connects donors with charitable organizations, ensuring transparency and authenticity in all activities.
This website is developed as part of the Software Engineering project.

## Key Features

- Fundraising campaign management: Create, approve, update progress, complete campaigns.
- Online donation: Support donations via bank transfer, Momo QR, track donation history.
- Organization management: Register, verify organizations, manage profiles and campaigns.
- Rating system: Rate campaigns and organizations, display average scores.
- Admin dashboard: Approve/reject organizations and campaigns, request edits, activity logs.
- Transparent statistics: Display total donations, number of campaigns, organizations, donors.
- Security: JWT authentication, user roles (user, organization, admin).
- Modern UI: Responsive, easy to use, optimized for desktop and mobile.

## Technologies Used

- Frontend: React, TypeScript, Vite, TailwindCSS, React Query, Lucide Icons
- Backend: Node.js, Express, Drizzle ORM
- Database: PostgreSQL (or SQLite for development)
- Authentication: JWT
- File Storage: Store proof files, campaign images
- Dev Tools: Docker, Prettier

## Build & Run Instructions

### Requirements

- Node.js >= 18
- Docker (recommended)
- PostgreSQL

### Setup

1. Clone the repository:

   ```sh
   git clone <repo-url>
   cd charityconnect
   ```

2. Install dependencies:

   ```sh
   npm install
   cd client
   npm install
   cd ../server
   npm install
   ```

3. Configure environment:

   - Create `.env` file in the root directory, refer to `.env.example`.
   - Create `.docker-compose.yml` in the root directory, refer to `docker-compose.example.yml`.

4. Start the database with Docker (recommended):

   ```sh
   docker-compose up -d
   ```

### Run the project

```sh
npm run dev
```

- Access [http://localhost:5000](http://localhost:5000) to use the application.

---

## Main Directories

- `client/` – Typescript frontend source code
- `server/` – Node.js/Express backend source code
- `shared/` – Shared schema for backend/frontend
- `uploads/` – Store proof files, images
