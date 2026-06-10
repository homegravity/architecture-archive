export default function ProtectedImage({ src, alt, className = '', caption }) {
  const block = (event) => event.preventDefault();

  return (
    <figure className={`protected-image ${className}`} onContextMenu={block}>
      <div className="protected-image-frame">
        <img src={src} alt={alt} draggable="false" onDragStart={block} />
        <div className="image-shield" aria-hidden="true" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
