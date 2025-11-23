import Carousel from "../../components/CarrosselThumbnails";

function Noticias() {
  const customImages = [
    {
      url: 'https://cdn.flyonui.com/fy-assets/components/carousel/image-21.png',
      alt: 'Montanha'
    },
    {
      url: 'https://cdn.flyonui.com/fy-assets/components/carousel/image-14.png',
      alt: 'Areia'
    },
    {
      url: 'https://cdn.flyonui.com/fy-assets/components/carousel/image-7.png',
      alt: 'Nuvem'
    }
  ];

  return (
    <div className="bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between">
            <h1 className="text-5xl font-bold mb-6 text-gray-800">
              NOTÍCIAS
            </h1>
            <a className="flex items-center" href="#">
                Acessar todas as publicações
                <img src="seta.svg" alt="seta" />
            </a>
        </div>
        <Carousel images={customImages} />
      </div>
    </div>
  );
}

export default Noticias;