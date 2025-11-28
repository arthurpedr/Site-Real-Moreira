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
    <div
    id="Notícias"
     className="bg-gray-50 p-5">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4">
            <p className="text-2xl md:text-5xl font-bold text-gray-800">
              NOTÍCIAS
            </p>
            <a className="flex justify-center items-center text-[10px] md:text-lg hover:text-black/70" href="#">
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