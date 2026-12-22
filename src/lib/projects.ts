import { getCollection } from 'astro:content';

/** Dự án được hiển thị, đã sắp xếp. Bản nháp chỉ thấy khi chạy dev. */
export const getProjects = async () => {
  const projects = await getCollection(
    'projects',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return projects.sort((a, b) => a.data.order - b.data.order);
};
