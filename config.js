/* =====================================================================
 * Central configuration for Đỗ Đình Khang (@MelonK)'s bio-link page.
 * To update profile info, avatars, order, or URLs, edit only this file.
 * Note: keep "./" relative paths for local assets so the site works on
 * both https://oopsnooob.github.io/LinkTree/ and https://oopsnooob.github.io/
 * ===================================================================== */

window.LINKTREE_CONFIG = {
  profile: {
    name: "Đỗ Đình Khang",
    subtitle: "@MelonK • Content & Code",
    sectionTitle: "[ My Socials ]",
    primaryAvatar: "https://github.com/OopsNooob.png?size=240",
    primaryAvatarAlt: "GitHub avatar of Đỗ Đình Khang (OopsNooob)",
    secondaryAvatar: "./assets/melonk-avatar.jpg",
    secondaryAvatarAlt: "MelonK chibi avatar",
  },
  // Display order: YouTube -> Facebook -> GitHub -> LinkedIn -> Instagram -> X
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
  // Split user and domain to assemble at runtime and reduce raw email scraping
  email: {
    id: "email",
    label: "Contact Email",
    user: "dodinhkhang12",
    domain: "gmail.com",
  },
  footerIds: ["youtube", "facebook", "github", "linkedin", "instagram", "x"],
};
