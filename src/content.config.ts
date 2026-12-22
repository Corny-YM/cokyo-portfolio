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
