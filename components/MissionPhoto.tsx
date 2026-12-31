import Image from "next/image";

/** Encode each path segment so commas in ministry photo names survive static serving. */
export function publicAssetSrc(src: string) {
  return src.split("/").map((segment) => encodeURIComponent(segment)).join("/");
}

type MissionPhotoProps = {
  src: string;
  /** Web-sized copy, for photos whose full-size file name can't go through the image optimizer. */
  preview?: string;
  alt: string;
  width: number;
  height: number;
};

export function MissionPhoto({ src, preview, alt, width, height }: MissionPhotoProps) {
  return <Image src={preview ?? src} alt={alt} width={width} height={height} sizes="(max-width: 700px) 100vw, 50vw" />;
}
