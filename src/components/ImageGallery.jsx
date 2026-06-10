import ProtectedImage from './ProtectedImage.jsx';

export default function ImageGallery({ images, title }) {
  if (!images || images.length === 0) return null;

  return (
    <div className="image-gallery">
      {images.map((image, index) => (
        <ProtectedImage
          key={`${image}-${index}`}
          src={image}
          alt={`${title} image ${index + 1}`}
          caption={`${String(index + 1).padStart(2, '0')}`}
        />
      ))}
    </div>
  );
}
