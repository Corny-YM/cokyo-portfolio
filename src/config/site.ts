// Thông tin cá nhân: nơi duy nhất để sửa tên, chức danh, email, link
type Site = {
  name: string;
  // Chữ lồng thay ảnh chân dung
  initials: string;
  title: string;
  // Tiêu đề trang chủ: "<name> <headline> <accent>", phần accent tô màu
  headline: string;
  accent: string;
  intro: string;
  email: string;
  github: string;
  // Không khai báo thì nút CV không hiện
  cvUrl?: string;
};

export const site: Site = {
  name: 'Thế Anh',
  initials: 'TA',
  title: 'Web developer',
  headline: 'builds web apps',
  accent: 'end to end.',
  intro:
    'I build web apps end to end, most recently ShuttleClub, which keeps the money straight for badminton clubs.',
  email: 'corny15082002@gmail.com',
  github: 'https://github.com/Corny-YM',
};
