// Facts that are the same in every language.

const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;

export const profile = {
  name: "Yuhang Lian",
  email: "evan.lian1208@gmail.com",
  portrait: img("portrait.webp"),
  links: {
    github: "https://github.com/PYevan",
    linkedin: "https://linkedin.com/in/yuhang-lian",
    instagram: "https://www.instagram.com/yuhang594a/",
  },
  handles: { github: "@PYevan", linkedin: "in/yuhang-lian" },
  photos: [img("life-roadtrip.webp"), img("life-museum.webp"), img("life-food.webp")],
};
