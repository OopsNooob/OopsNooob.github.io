/* =====================================================================
 * Cấu hình trung tâm cho trang Bio-Link của Đỗ Đình Khang (@MelonK)
 * Muốn sửa tên, mô tả, avatar, thứ tự hoặc URL kênh: chỉ cần sửa file này.
 * Lưu ý: luôn dùng đường dẫn tương đối "./" cho tệp nội bộ để chạy chuẩn
 * cả ở https://oopsnooob.github.io/LinkTree/ lẫn https://oopsnooob.github.io/
 * ===================================================================== */

window.LINKTREE_CONFIG = {
  profile: {
    name: "Đỗ Đình Khang",
    subtitle: "@MelonK • Content & Code",
    sectionTitle: "[ My Socials ]",
    primaryAvatar: "https://github.com/OopsNooob.png?size=240",
    primaryAvatarAlt: "Avatar GitHub của Đỗ Đình Khang (OopsNooob)",
    secondaryAvatar: "./assets/melonk-avatar.jpg",
    secondaryAvatarAlt: "Avatar chibi MelonK",
  },
  // Thứ tự hiển thị bắt buộc: YouTube -> Facebook -> GitHub -> LinkedIn -> Instagram -> X
  links: [
    {
      id: "youtube",
      label: "YouTube",
      handle: "@MelonK",
      url: "https://www.youtube.com/@MelonK",
      pinned: true,
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: "deinkangu",
      url: "https://www.facebook.com/deinkangu",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "OopsNooob",
      url: "https://github.com/OopsNooob",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/deinkangu",
      url: "https://www.linkedin.com/in/deinkangu/",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@deinkangu",
      url: "https://www.instagram.com/deinkangu/",
    },
    {
      id: "x",
      label: "X",
      handle: "@MichaelKhangDo2",
      url: "https://x.com/MichaelKhangDo2",
    },
  ],
  // Tách user và domain để ghép lúc chạy, giảm bot quét địa chỉ email thô trong HTML
  email: {
    id: "email",
    label: "Contact Email",
    user: "dodinhkhang12",
    domain: "gmail.com",
  },
  footerIds: ["youtube", "facebook", "github", "linkedin", "instagram", "x"],
};
