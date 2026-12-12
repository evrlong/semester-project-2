const FALLBACK_IMAGE_URL = new URL(
  "../../image-placeholder.svg",
  import.meta.url,
).href;

export const setImageSource = (image, source, altText = "Listing image") => {
  const imageUrl = typeof source === "string" ? source.trim() : "";

  image.onerror = () => {
    image.onerror = null;
    image.src = FALLBACK_IMAGE_URL;
    image.alt = "Image unavailable";
  };
  image.src = imageUrl || FALLBACK_IMAGE_URL;
  image.alt = imageUrl ? altText : "No image available";
};
