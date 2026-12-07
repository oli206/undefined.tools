import { createSocialImage, socialImageSize } from "./social-image";

export const alt = "undefined.tools by Oliver Carabia — System Design Atlas, mlfomo, and Skraper Library TUI";
export const size = socialImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage();
}
