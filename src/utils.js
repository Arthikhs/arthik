export const getImageUrl = (path) => {
  if (!path) {
    console.warn("Image path is undefined.");
    return "";
  }
  try {
    return new URL(`/assets/${path}`, import.meta.url).href;
  } catch (error) {
    console.error("Error generating image URL for:", path, error);
    return "";
  }
};
