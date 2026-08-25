import React, { useState } from "react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=80";

export default function LazyImage({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  ...props
}) {
  const [imageSrc, setImageSrc] = useState(
    src || FALLBACK_IMAGE
  );

  const handleError = () => {
    if (imageSrc !== FALLBACK_IMAGE) {
      setImageSrc(FALLBACK_IMAGE);
    }
  };

  return (
    <img
      src={imageSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={handleError}
      className={`object-cover ${className} ${imgClassName}`}
      {...props}
    />
  );
} 