# 🖼️ Website xóa nền ảnh sử dụng API remove.bg
Bài tập lớn: Thiết kế Web (Học kì 1 - Năm 3 - Học viện Ngân hàng)

## Mục lục
* [Thông tin cơ bản](#thông-tin-cơ-bản)
* [Techstack](#techstack)
* [Hướng dẫn sử dụng](#hướng-dẫn-sử-dụng)

## Thông tin cơ bản
Website xóa nền ảnh sử dụng API *[remove.bg](https://remove.bg/)* với các tính năng chính:
- Đăng ký, đăng nhập bằng e-mail hoặc tài khoản Google
- Upload và xóa nền ảnh (JPG, JPEG, PNG)
- Tải xuống, lưu trữ và xem lại ảnh đã xóa nền trong Dashboard
- Đăng ký gói subscription, thanh toán bằng mã QR
- Liên hệ với đội ngũ quản trị

**Website tham khảo**
- [remove.bg](https://www.remove.bg/)
- [removal.ai](https://removal.ai/)
- [PhotoRoom](https://www.photoroom.com/tools/background-remover)

**Tác giả**
- [Nguyễn Hoàng Tâm](https://github.com/nghtamm)

## Techstack
- HTML, CSS
- Ngôn ngữ lập trình JavaScript
- TailwindCSS cùng một số library như [daisyUI](https://daisyui.com/), [Preline](https://preline.co/), [Lucide](https://lucide.dev/)
- Webpack
- EmailJS
- Firebase (Authentication, Storage)
- Mocha, Chai, Selenium cho kiểm thử

## Hướng dẫn sử dụng
Yêu cầu: [Node.js](https://nodejs.org/en/download)

Cài đặt dependencies và chạy website tại `http://localhost:3000`:
```bash
npm install
npx serve src
```

**Một số script**
```bash
# Build tailwind.css, chạy ở chế độ watch
npm run css

# Tạo file .env, sau đó điền API key của remove.bg vào REMOVEBG_API_KEY
cp .env.example .env

# Bundle các file .js trong src/scripts/unbundle bằng Webpack
npm run build

# Kiểm thử chức năng xóa nền ảnh, cần Windows và Microsoft Edge
npx mocha src/test/remove-bg.test.js
```
