const CatalogImage = ({
  src,
  position = "50% 50%",
  alt,
  className = "",
  imageClassName = "",
  backgroundSize = "200% 200%",
}) => {
  const baseClass = `overflow-hidden bg-[#F6F0EA] ${className}`;

  if (position === "full") {
    return (
      <div className={baseClass} role="img" aria-label={alt}>
        <img src={src} alt={alt} className={`w-full h-full object-cover ${imageClassName}`} />
      </div>
    );
  }

  return (
    <div
      className={baseClass}
      role="img"
      aria-label={alt}
      style={{
        backgroundImage: `url(${src})`,
        backgroundPosition: position,
        backgroundSize,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

export default CatalogImage;
