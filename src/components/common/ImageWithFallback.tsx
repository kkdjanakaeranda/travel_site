import React, { useState } from "react";
import { cn } from "../../utils/cn";
import { Compass } from "lucide-react";

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt = "Travel destination",
  className,
  fallbackSrc,
  ...props
}) => {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const fallback =
    fallbackSrc ||
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80";

  return (
    <div className={cn("relative overflow-hidden bg-slate-100", className)}>
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse text-slate-300">
          <Compass className="w-8 h-8 animate-spin" />
        </div>
      )}
      <img
        src={error ? fallback : src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={cn(
          "w-full h-full object-cover transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          className
        )}
        {...props}
      />
    </div>
  );
};
