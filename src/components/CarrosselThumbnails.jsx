import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const VerticalThumbnailCarousel = ({ images = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const defaultImages = [
    {
      url: 'https://cdn.flyonui.com/fy-assets/components/carousel/image-21.png',
      alt: 'mountain'
    },
    {
      url: 'https://cdn.flyonui.com/fy-assets/components/carousel/image-14.png',
      alt: 'sand'
    },
    {
      url: 'https://cdn.flyonui.com/fy-assets/components/carousel/image-7.png',
      alt: 'cloud'
    }
  ];

  const slides = images.length > 0 ? images : defaultImages;

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="relative w-full">
      <div className="flex space-x-2 rounded-none gap-4">
        <div className="flex-none">
          <div className="h-full w-8 sm:w-[300px] flex justify-between flex-col gap-y-2 overflow-hidden">
            {slides.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.alt}
                onClick={() => goToSlide(index)}
                className={`grow object-cover rounded-lg cursor-pointer transition-opacity duration-300 ${
                  activeIndex === index ? 'opacity-100' : 'opacity-30'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative grow overflow-hidden rounded-2xl">
          <div className="h-120 relative">
            {slides.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  activeIndex === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="flex w-full h-full justify-center">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={goToPrevious}
            disabled={activeIndex === 0}
            className="absolute top-1/2 -translate-y-1/2 left-3 sm:left-5 disabled:opacity-50 w-10 h-10 bg-white flex items-center justify-center rounded-full shadow-sm hover:shadow-md transition-shadow"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="sr-only">Anterior</span>
          </button>

          <button
            type="button"
            onClick={goToNext}
            disabled={activeIndex === slides.length - 1}
            className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-5 disabled:opacity-50 w-10 h-10 bg-white flex items-center justify-center rounded-full shadow-sm hover:shadow-md transition-shadow"
          >
            <ChevronRight className="w-5 h-5" />
            <span className="sr-only">Próximo</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerticalThumbnailCarousel;