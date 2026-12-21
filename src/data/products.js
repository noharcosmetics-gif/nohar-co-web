// PLACEHOLDERS: replace with the real products before going live.
// To add a photo, put it in public/assets/products/ and set
// image: "/assets/products/file-name.png"
export const products = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  title: `Product Name ${index + 1}`,
  description: "A short product description goes here, in one or two lines.",
  image: "",
}));
