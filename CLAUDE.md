# CLAUDE.md – Cokyo Portfolio

Trang portfolio của Thế Anh, giới thiệu một số ít dự án chọn lọc. Trang tĩnh, tiếng Anh, deploy trên Netlify.
Lý do, nội dung và thiết kế nằm ở `docs/SPEC.md`: chỉ đọc mục liên quan tới việc đang làm.

## Stack

Astro 7, TypeScript strictest, Tailwind CSS 4, pnpm 9, Node từ 22.23.4.

- Giữ TypeScript 6. `@astrojs/check` chưa hỗ trợ bản 7.
- API Astro không chắc thì tra `https://docs.astro.build`, đừng viết theo trí nhớ.

## Lệnh

```
pnpm dev       # http://localhost:4321, thấy cả bản nháp
pnpm check     # prettier + astro check + build, giống CI
pnpm format
pnpm preview   # xem bản đã build
```

Sửa xong luôn chạy `pnpm check`. Đổi giao diện thì xem thêm ở 360, 390, 768 và 1280px.

## Thêm dự án

1. Chép `src/content/projects/_template` thành `src/content/projects/<slug>`. Slug viết thường, nối bằng gạch ngang.
2. Điền `index.md`. Các trường và giới hạn xem ở `src/content.config.ts`.
3. Có ảnh thì đặt cùng thư mục, ưu tiên WebP dưới 300 KB, rồi khai báo `cover`. Không có ảnh thì bỏ `cover`.
4. Đổi `draft` thành `false`, chạy `pnpm check`.

**Không phải sửa file nào khác.** Nếu thấy cần sửa component để thêm một dự án thì dừng và hỏi.

Khi viết nội dung dự án:

- Chỉ ghi điều có trong repo của dự án hoặc do chủ dự án nói. Không đoán vai trò, số liệu hay tính năng. Thiếu thì hỏi.
- Dự án làm cho công ty: `kind: client`, không có link repo, không đăng ảnh trang quản trị hay dữ liệu khách hàng.
- Kể bài toán và quyết định khó. Không liệt kê mọi tính năng.
- Dự án có trang hướng dẫn hoặc docs riêng thì dùng `companion`, ghi công nghệ của **trang đó**, không trộn vào `stack`.

## Code đặt ở đâu

| Cần đổi | Sửa ở |
|---|---|
| Tên, chức danh, email, link cá nhân, CV | `src/config/site.ts` |
| Nội dung dự án | `src/content/projects/<slug>/index.md` |
| Trường dữ liệu của dự án | `src/content.config.ts`, và `_template` trong cùng thay đổi |
| Màu, font, cỡ chữ | `@theme` trong `src/styles/global.css` |
| Thẻ `<head>`, header, footer | `src/layouts/BaseLayout.astro` |
| Con trỏ, hiện dần khi cuộn | `src/scripts/effects.ts`, CSS đi kèm trong `src/styles/global.css` |

## Quy tắc

- Tên biến tiếng Anh, comment tiếng Việt, chữ trên trang tiếng Anh.
- Cấm `any` và `as` để né lỗi kiểu. Dữ liệu dự án lấy qua `getProjects()`, không gọi `getCollection` trực tiếp.
- JS phía trình duyệt chỉ dành cho hiệu ứng: `src/scripts/effects.ts` và một script nhỏ trong `<head>`. Trang phải đọc được đầy đủ khi JS tắt. Thêm JS khác thì nêu lý do và hỏi trước.
- Không thêm dependency khi chưa hỏi.
- Màu chữ trên dải dự án lấy từ `readableOn()`, không ghi tay.
- Dùng token trong `@theme`, không viết mã màu trong component. Màu dự án nằm trong `index.md`.
- Ảnh bìa qua `<Picture>` với `formats={['avif']}` và `fallbackFormat="webp"`. Ảnh phải có `alt` mô tả nội dung.
- Mỗi trang đúng một `h1`. Vùng bấm cao ít nhất 44px. Focus luôn nhìn thấy.
- Hiệu ứng (con trỏ, hiện dần khi cuộn, preloader, hover) tắt khi `prefers-reduced-motion`. Con trỏ chỉ chạy khi `pointer: fine`. Preloader chỉ hiện lần đầu mỗi phiên, dưới 1 giây. Không gắn `data-reveal` vào `h1` trang chủ vì làm chậm LCP.

## Git

- Không push thẳng lên `master`. Làm trên nhánh riêng rồi mở PR, CI xanh mới merge.
- Commit một dòng tiếng Anh theo Conventional Commits, vd. `feat(projects): add demo project`. Không thêm `Co-Authored-By`.
- "commit" nghĩa là trình bày danh sách commit rồi chờ duyệt. Không `git add -A`, không force push.
- Luôn commit `pnpm-lock.yaml`.

## Điều cấm

- Không đăng ngày sinh, địa chỉ, số điện thoại, hoặc thông tin liên hệ của người khác, kể cả bên trong file PDF.
- Không dùng lại CSS, icon hay ảnh của theme cũ.
- Không làm những thứ SPEC mục 1 ghi là "không làm".
