# Spec: làm lại Cokyo Portfolio

Đặt file này ở `docs/SPEC.md`. Luật làm việc hằng ngày nằm ở `CLAUDE.md`, file này nói **làm gì** và **vì sao**.

## 1. Mục tiêu

1. Người xem hiểu Thế Anh là ai và đã làm gì trong 10 giây đầu, không phải bấm menu.
2. Thêm một dự án = **thêm một thư mục**, không sửa file nào khác. Không bắt buộc phải có ảnh.
3. Nhẹ, đọc tốt trên điện thoại, link chia sẻ có tiêu đề và mô tả đúng.

**Không làm trong đợt này:** đa ngôn ngữ, blog, CMS, form liên hệ, tự chụp ảnh, 3D, terminal, nút đổi sáng / tối, test tự động cho giao diện. Muốn thêm thì ghi vào mục 12, không tự làm.

## 2. Hiện trạng (repo ngày 22/12/2026)

| Vấn đề | Chỗ thấy | Cách xử lý |
|---|---|---|
| HTML trả về rỗng, nội dung chỉ có sau khi chạy JS | `index.html` chỉ có `<div id="root">` | Xuất HTML tĩnh |
| Thêm dự án phải import ảnh rồi sửa mảng | `src/const/data.ts` | Mỗi dự án một thư mục |
| React bị điều khiển bằng `querySelector` | 10 hook trong `src/hooks/layout/` | Bỏ hết |
| Khoảng 190 KB CSS của theme mua sẵn, còn cả icon font và Owl | `src/styles/` | Bỏ hết, viết bằng Tailwind |
| Form liên hệ bấm không gửi được gì | `Contact.tsx`, nút là `href="#"` | Bỏ form, dùng email |
| Ngày sinh, địa chỉ, số điện thoại công khai | `INFORMATION_LIST` | Bỏ |
| **CV chứa số điện thoại và email của hai người tham chiếu** | `src/assets/cv.pdf` | Gỡ ngay, xem mục 9 |
| `pnpm lint` báo 7 lỗi `any` | hook cũ | Hết khi bỏ hook |
| File lock bị gitignore | `.gitignore` | Bỏ dòng ignore, commit `pnpm-lock.yaml` |

Theme cũ ghi "made by Marketify (2021)". Bỏ hẳn CSS và ảnh của theme để giao diện mới là của mình.

## 3. Quyết định kỹ thuật

| Chọn | Vì sao | Chấp nhận mất |
|---|---|---|
| **Astro 7 + TypeScript** (`strictest`) thay React SPA | Trang chỉ có nội dung. Astro có sẵn HTML tĩnh, trang riêng cho từng dự án, nén ảnh, và kiểm tra dữ liệu dự án lúc build. Giữ Vite + React thì phải tự ghép bốn thứ đó | Phải viết lại component. Chỉ còn khoảng 4 component nhỏ có nội dung thật |
| **Tailwind CSS 4** | Đang dùng sẵn | |
| **Không có React, không có JS phía trình duyệt** | Không có chỗ nào cần tương tác | Sau này cần thì thêm từng phần được |
| **TypeScript 6**, chưa lên 7 | `@astrojs/check` 0.9 mới hỗ trợ TypeScript 5 và 6 | |
| **pnpm 9.14.4** | Giống Shuttle Club | |
| **Vẫn ở Netlify** | Giữ nguyên địa chỉ | |

Cần Node từ 22.23.4 (Astro 7 yêu cầu).

## 4. Cấu trúc

```
├─ CLAUDE.md
├─ docs/SPEC.md
├─ astro.config.ts · tsconfig.json · netlify.toml · .nvmrc
├─ .github/workflows/ci.yml
├─ public/                       # favicon, og.png, robots.txt
└─ src/
   ├─ content.config.ts          # khuôn dữ liệu của dự án
   ├─ content/projects/
   │  ├─ _template/index.md      # bản mẫu để chép, không hiện lên trang
   │  ├─ shuttle-club/{index.md, cover.webp, stats.webp, assistant.webp}
   │  └─ yesmydrink/index.md
   ├─ config/site.ts             # tên, chức danh, email, link: nơi duy nhất
   ├─ lib/{projects.ts, color.ts}
   ├─ layouts/BaseLayout.astro   # <head>, header, footer
   ├─ components/{ProjectBand, StackList, LinkRow, Marquee}.astro
   ├─ scripts/effects.ts         # con trỏ, hiện dần khi cuộn
   ├─ pages/{index.astro, 404.astro, projects/[slug].astro}
   └─ styles/global.css
```

## 5. Dữ liệu dự án

Tên thư mục là địa chỉ trang: `shuttle-club/` thành `/projects/shuttle-club`. Thư mục bắt đầu bằng `_` bị bỏ qua. Thiếu trường, gõ sai tên trường hoặc link hỏng định dạng thì **build báo lỗi**, kèm tên file.

```ts title="src/content.config.ts"
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string().min(1),
  url: z.url({ protocol: /^https$/ }),
});

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: ['*/index.md', '!_*/**'],
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().min(1),
      // Hiện ở trang chủ và khi chia sẻ link
      summary: z.string().min(40).max(160),
      period: z.string().min(4),
      role: z.string().min(1),
      kind: z.enum(['personal', 'client']),
      order: z.number().int().positive(),
      // Màu nền của dự án. Màu chữ tự tính ở lib/color.ts
      color: z.string().regex(/^#[0-9a-f]{6}$/i),
      // Link đầu tiên là nút chính. Không có repo thì không khai báo
      links: z.array(link).min(1),
      stack: z
        .array(z.object({ group: z.string().min(1), items: z.array(z.string()).min(1) }))
        .min(1),
      // Trang đi kèm có công nghệ riêng, vd. trang hướng dẫn sử dụng
      companion: link
        .extend({ description: z.string().min(1), stack: z.array(z.string()).min(1) })
        .optional(),
      // Không có ảnh vẫn hợp lệ
      cover: z.object({ src: image(), alt: z.string().min(10) }).optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
```

```ts title="src/lib/projects.ts"
import { getCollection } from 'astro:content';

/** Dự án được hiển thị, đã sắp xếp. Bản nháp chỉ thấy khi chạy dev. */
export const getProjects = async () => {
  const projects = await getCollection(
    'projects',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return projects.sort((a, b) => a.data.order - b.data.order);
};
```

```ts title="src/lib/color.ts"
const luminance = (hex: string): number => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Chữ đen hoặc trắng, bên nào tương phản hơn. Luôn đạt ít nhất 4.5:1 với mọi màu nền. */
export const readableOn = (background: string): '#000000' | '#ffffff' => {
  const l = luminance(background);
  return (l + 0.05) / 0.05 >= 1.05 / (l + 0.05) ? '#000000' : '#ffffff';
};
```

Route động lấy `getProjects()` trong `getStaticPaths`, dùng `project.id` làm slug và `render(project)` để hiện phần Markdown.

## 6. Nội dung

Giao diện viết bằng **tiếng Anh**, một ngôn ngữ, như trang hiện tại.

### 6.1. ShuttleClub

Dữ kiện lấy từ repo `shuttle-club-kit` (commit `355f4e8`). Bộ test lúc đó có 679 ca, đều qua.

```md title="src/content/projects/shuttle-club/index.md"
---
title: ShuttleClub
summary: A web app that runs a badminton club, from booking a session to splitting the bill and settling debts.
period: 2026 – present
role: Creator and developer
kind: personal
order: 1
color: '#cfe3f8'
links:
  - { label: Open the app, url: 'https://shuttle-club-kit.vercel.app' }
stack:
  - { group: App, items: [Next.js 16, React 19, TypeScript, Tailwind CSS 4, HeroUI] }
  - { group: Data, items: [Neon Postgres, Drizzle ORM, Better Auth] }
  - { group: Services, items: [Ably, Cloudinary, Google Gemini] }
  - { group: Quality, items: [Vitest, GitHub Actions, Vercel] }
companion:
  label: Read the user guide
  url: 'https://shuttle-club-docs-steel.vercel.app/en/'
  description: A separate guide for hosts and members, in Vietnamese and English, with light and dark screenshots.
  stack: [Docusaurus 3, React 19, TypeScript, MDX, Playwright, Vercel]
cover:
  src: ./cover.webp
  alt: ShuttleClub screen listing what each player owes for one session
---

## The problem

After every session, someone has to work out who played, who paid for the court, and who still owes for drinks. Most clubs do this by hand in a group chat.

## What it does

Hosts create a session, lock the player list and enter the costs. The app splits the bill. Members see what they owe across sessions, pay several at once with a VietQR code, and wait for the host to confirm. ShuttleClub never holds money.

## The hard part: money that always adds up

- Amounts are whole Vietnamese dong, never decimals. The leftover from a division is handed out by largest remainder, so the shares always equal the bill.
- A charge that has been paid is never edited. A later change creates a separate adjustment.
- Confirming a payment locks its row inside one database transaction, so two people pressing the button at once cannot count it twice.

![Club statistics with monthly costs by category](./stats.webp)

## An assistant with limits

The in-app assistant can look up a member's own sessions and debts. Its tools are read-only, and the user ID comes from the login session, not from the model.

![The in-app assistant with suggested questions](./assistant.webp)
```

Ảnh đã có sẵn trong repo Shuttle Club, chỉ cần chép từ `docs-site/static/img/screens/en/`:

| File gốc | Đổi tên thành |
|---|---|
| `session-money-light.webp` | `cover.webp` |
| `club-stats-light.webp` | `stats.webp` |
| `assistant-light.webp` | `assistant.webp` |

Không dùng `pay-sheet` (hiện số tài khoản mẫu) và `debts-pay` (đang quay vòng tải).

### 6.2. YesMyDrink

`j2wine.com` hiện tự chuyển sang `yesmydrink.com` với thương hiệu mới, nên dùng tên và địa chỉ mới. Dự án làm ở công ty cũ: **không có link repo**, và ghi rõ là dự án khách hàng.

```md title="src/content/projects/yesmydrink/index.md"
---
title: YesMyDrink
summary: An online store for wine, spirits and beer in Vietnam, built with a team at my previous company.
period: 2024 – 2025
role: Front end and CRUD back end
kind: client
order: 2
color: '#8e2443'
links:
  - { label: Visit the store, url: 'https://yesmydrink.com' }
stack:
  - { group: Frontend, items: [Next.js] }
  - { group: Backend, items: [Laravel, Elasticsearch] }
---

A full e-commerce site for wine and premium drinks, built by a team at my previous company.

## What I built

- The storefront front end, in Next.js.
- The create, read, update and delete part of the back end, in Laravel.

The site was called J2Wine while I worked on it and has since been rebranded, so what you see today may differ from what I built. The source code belongs to the client.
```

Phần tìm kiếm bằng Elasticsearch thuộc dự án nhưng chủ dự án không nhận là mình làm, nên chỉ để trong `stack`, không đưa vào "What I built".

Không dùng lại `j2wine.png`: ảnh là bản dựng thử, còn chữ "Lorem Ipsum" và "YOURLOGO". Trang này chạy tốt khi không có ảnh.

### 6.3. Bản mẫu

```md title="src/content/projects/_template/index.md"
---
title: Project name
summary: One sentence, 40 to 160 characters. Say who it is for and what it does.
period: 2027 – present
role: What you were responsible for
kind: personal # personal | client
order: 3 # số nhỏ hiện trước
color: '#f2c14e' # màu nền, lấy từ thương hiệu của dự án
links:
  - { label: Open the app, url: 'https://example.com' }
stack:
  - { group: App, items: [TypeScript] }
# Bỏ dấu # nếu có ảnh đặt cùng thư mục:
# cover:
#   src: ./cover.webp
#   alt: Describe what the screenshot shows
draft: true # đổi thành false khi muốn đăng
---

## The problem

## What it does

## The hard part
```

### 6.4. Thông tin cá nhân (`src/config/site.ts`)

- Tên: Thế Anh. Chức danh: **Web developer**.
- Giới thiệu: "I build web apps end to end, most recently ShuttleClub, which keeps the money straight for badminton clubs."
- Liên hệ: email `corny15082002@gmail.com` và GitHub `https://github.com/Corny-YM`. Bỏ Facebook, Instagram, YouTube.
- `cvUrl` là tuỳ chọn. Không khai báo thì nút CV không hiện.

## 7. Giao diện

**Ý chính: mỗi dự án là một dải màu tràn ngang mang màu của chính nó.** Vì vậy dự án không có ảnh vẫn nổi bật, và thêm dự án chỉ cần chọn một màu. Trang có chuyển động vừa phải để không nhàm (xem quy tắc bên dưới), nhưng nội dung luôn đọc được khi tắt JS hoặc bật giảm chuyển động.

```
Điện thoại                      Máy tính
┌──────────────────┐            ┌──────────────────────────────────────┐
│ COKYO      Email │            │ COKYO            Projects About Email│
│                  │            │                                      │
│ Thế Anh          │            │ Thế Anh builds web apps              │
│ builds web apps… │            │ end to end.                          │
├──────────────────┤            ├──────────────────────────────────────┤
│▒ ShuttleClub    ▒│            │▒ ShuttleClub              ┌───────┐ ▒│
│▒ tóm tắt        ▒│            │▒ tóm tắt                  │  ảnh  │ ▒│
│▒ Next.js, Post… ▒│            │▒ công nghệ chính          │  điện │ ▒│
│▒ [Xem dự án]    ▒│            │▒ [Case study] [App]       │ thoại │ ▒│
│▒ App · Guide    ▒│            │▒ [Guide] làm bằng Docus…  └───────┘ ▒│
│▒ [ảnh]          ▒│            ├──────────────────────────────────────┤
├──────────────────┤            │▓ YesMyDrink                         ▓│
│▓ YesMyDrink     ▓│            │▓ tóm tắt, công nghệ, [Visit]        ▓│
├──────────────────┤            ├──────────────────────────────────────┤
│ About · Email    │            │ About                    Email GitHub│
└──────────────────┘            └──────────────────────────────────────┘
```

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--color-ink` | `#10201c` | Nền trang |
| `--color-mist` | `#e9f2ee` | Chữ chính |
| `--color-sage` | `#a3b8b0` | Chữ phụ |
| `--color-brand` | `#4ecca3` | Logo, viền focus, link. Giữ từ trang cũ |
| `--font-display` | Bricolage Grotesque | Tiêu đề |
| `--font-body` | Be Vietnam Pro 400, 600 | Nội dung |

Cả hai font có đủ dấu tiếng Việt, cài qua `@fontsource`, không gọi Google Fonts.

**Quy tắc**

- Căn trái toàn trang. Dòng chữ dài nhất 68 ký tự. Rộng tối đa 1120px, riêng dải màu thì tràn hết màn hình.
- Tiêu đề trang chủ `clamp(2.5rem, 8vw, 5.5rem)`, tên dự án `clamp(2.25rem, 6vw, 4.5rem)`, chữ thường 1.0625rem.
- Không có ảnh thì dải màu chỉ có chữ. Không chèn ảnh giữ chỗ.
- Nút và link cao ít nhất 44px. Focus luôn nhìn thấy.
- Hiệu ứng: con trỏ tuỳ chỉnh (chấm và vòng, chỉ trên máy có chuột), hiện dần khi cuộn, hover nâng và nghiêng ảnh, dải chữ chạy công nghệ, preloader ngắn lần đầu mỗi phiên. Tất cả tắt khi `prefers-reduced-motion`.

**Trang chi tiết dự án**, theo thứ tự: dải màu (tên, tóm tắt, thời gian, vai trò, link), công nghệ theo nhóm, trang đi kèm nếu có, nội dung Markdown, link sang dự án kế.

**Trang đi kèm** phải tách khỏi công nghệ của app: có tên, một câu mô tả, dòng "Built with Docusaurus 3, …" và link. Người xem phải hiểu app và trang hướng dẫn là hai sản phẩm dùng công nghệ khác nhau.

## 8. SEO, hiệu năng, truy cập

- Mỗi trang có `title`, `description` (lấy từ `summary`), canonical, Open Graph. Một ảnh `og.png` 1200×630 dùng chung.
- Có `sitemap`, `robots.txt`, trang 404.
- Ảnh bìa dùng `<Picture formats={['avif']} fallbackFormat="webp">` kèm `widths` và `sizes`. Không đặt `fallbackFormat` thì Astro sinh PNG nặng hơn nhiều lần. Ảnh nằm trong Markdown thì Astro tự nén.
- Đích: Lighthouse trên điện thoại từ 95 điểm ở cả bốn mục. JS chỉ cho hiệu ứng, tổng dưới 3 KB.
- Không tràn ngang ở 360, 390, 768 và 1280px. Mỗi trang có đúng một `h1`.

## 9. CV: việc cần làm trước

1. Xoá `src/assets/cv.pdf` và deploy lại, vì file đang công khai số điện thoại, email của hai người tham chiếu.
2. Xoá file khỏi nhánh **chưa** xoá khỏi lịch sử git, và repo đang public. Muốn sạch hẳn phải viết lại lịch sử rồi force push. Chủ repo tự quyết và tự làm, Claude không tự làm.
3. Bản CV mới: bỏ mục References, ghi "Available on request". Kiểm lại số điện thoại (CV cũ thừa một chữ số so với trang web), đổi email thành `corny15082002@gmail.com`, sửa link portfolio (CV cũ ghi địa chỉ khác). Cập nhật hai dự án.
4. Có CV mới thì đặt ở `public/cv.pdf` và khai báo `cvUrl`.

## 10. Các bước làm

Làm trên nhánh `redesign`, tách từ `master`. Xong mỗi bước thì dừng, tóm tắt, chờ duyệt.

| Bước | Làm gì | Xong khi |
|---|---|---|
| 0 | Gỡ CV cũ trên `master`, làm riêng, đưa lên trước | Link CV cũ trả 404 |
| 1 | Xoá code cũ, giữ logo và favicon. Dựng Astro, cấu hình, CI, `netlify.toml` | `pnpm check` qua |
| 2 | Khuôn dữ liệu, `lib/`, hai dự án, bản mẫu | Cố ý xoá `links` thì build báo lỗi đúng file |
| 3 | Layout, trang chủ, dải dự án | Đúng mục 7 ở 360, 390, 768, 1280px |
| 4 | Trang chi tiết, trang đi kèm, 404 | Có `/projects/shuttle-club` và `/projects/yesmydrink` |
| 5 | SEO, Lighthouse, PR vào nhánh chính | Đạt mục 8 trên bản xem trước của Netlify |

**Thử nghiệm cuối:** chép `_template` thành `demo`, đổi `draft: false`, chạy `pnpm build`. Dự án mới phải hiện ở trang chủ và có trang riêng mà không sửa file nào khác. Sau đó xoá `demo`.

### File cấu hình

```json title="package.json"
{
  "name": "cokyo-portfolio",
  "type": "module",
  "private": true,
  "packageManager": "pnpm@9.14.4",
  "engines": {
    "node": ">=22.23.4"
  },
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "format": "prettier --write .",
    "check": "prettier --check . && astro check && astro build"
  },
  "dependencies": {
    "@astrojs/sitemap": "^3.7.8",
    "@fontsource-variable/bricolage-grotesque": "^5.3.2",
    "@fontsource/be-vietnam-pro": "^5.3.1",
    "@tailwindcss/vite": "^4.3.5",
    "astro": "^7.5.3",
    "sharp": "^0.35.6",
    "tailwindcss": "^4.3.5"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.12",
    "@types/node": "^22.20.7",
    "prettier": "^3.10.3",
    "prettier-plugin-astro": "^1.1.2",
    "prettier-plugin-tailwindcss": "^0.8.1",
    "typescript": "^6.0.0"
  }
}
```

```ts title="astro.config.ts"
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cokyo-portfolio.netlify.app',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
```

```json title="tsconfig.json"
{
  "extends": "astro/tsconfigs/strictest",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"],
  "compilerOptions": { "paths": { "@/*": ["./src/*"] } }
}
```

```json title=".prettierrc.json"
{
  "singleQuote": true,
  "printWidth": 100,
  "plugins": ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  "overrides": [{ "files": "*.astro", "options": { "parser": "astro" } }]
}
```

`.prettierignore` gồm `dist`, `.astro`, `pnpm-lock.yaml`, `*.md`. `.nvmrc` ghi `22`.

```toml title="netlify.toml"
[build]
  command = "pnpm build"
  publish = "dist"
```

```yaml title=".github/workflows/ci.yml"
name: CI

on:
  pull_request:

permissions:
  contents: read

jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm check
```

## 11. Đã xác nhận với chủ dự án (22/12/2026)

- YesMyDrink: làm front end và phần CRUD của back end.
- ShuttleClub: "2026 – present", "Creator and developer".
- Chức danh: Web developer.
- Email: `corny15082002@gmail.com`, dùng cho cả trang web và CV.
- Giao diện (22/12/2026, sau bản đầu): giữ dải màu nhưng sinh động hơn, thêm con trỏ tuỳ chỉnh, hiện dần khi cuộn, hover, preloader. Không có ảnh chân dung, dùng chữ lồng "TA".

## 12. Ý tưởng để sau

Chưa có. Ý tưởng ngoài mục 1 ghi vào đây, không tự làm.
