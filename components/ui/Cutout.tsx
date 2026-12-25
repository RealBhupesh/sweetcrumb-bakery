import Image from "next/image";
import { cutouts, type CutoutName } from "@/lib/cutouts";

type CutoutProps = {
  name: CutoutName;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function Cutout({ name, sizes, className, priority }: CutoutProps) {
  const { src, width, height, alt } = cutouts[name];
  return (
    <Image src={src} width={width} height={height} alt={alt} sizes={sizes} className={className} priority={priority} />
  );
}
