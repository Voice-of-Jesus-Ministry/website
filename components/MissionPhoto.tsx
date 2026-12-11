import Image from "next/image";

/** Encode each path segment so commas in ministry photo names survive static serving. */
export function publicAssetSrc(src: string) {
  return src.split("/").map((segment) => encodeURIComponent(segment)).join("/");
}

type MissionPhotoProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function MissionPhoto({ src, alt, width, height }: MissionPhotoProps) {
  if (src.includes(",")) {
    return <img src={publicAssetSrc(src)} alt={alt} width={width} height={height} />;
  }
  return <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 700px) 100vw, 50vw" />;
}
