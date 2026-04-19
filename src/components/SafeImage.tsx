import { useState } from "react";
import fallback from "@/assets/food-fallback.jpg";

interface Props extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
}

export const SafeImage = ({ src, alt, className, ...rest }: Props) => {
  const [errored, setErrored] = useState(false);
  const isPlaceholder = !src || src.includes("placehold.co");
  const finalSrc = errored || isPlaceholder ? fallback : src;
  return (
    <img
      src={finalSrc}
      alt={alt}
      onError={() => setErrored(true)}
      className={className}
      {...rest}
    />
  );
};
