type AtlasImageProps = {
  type: "product" | "service";
  position: string;
  className?: string;
  label: string;
};

export function AtlasImage({ type, position, className = "", label }: AtlasImageProps) {
  return (
    <div
      className={`atlas-image atlas-${type} ${className}`}
      style={{ backgroundPosition: position }}
      role="img"
      aria-label={label}
    />
  );
}
