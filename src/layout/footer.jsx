import CardsSocial from "../components/CardsSocial";
function Footer() {
  return (
    <footer className="w-full bg-black/95 text-[#EFECFF] py-8 px-4 border-t-4 border-yellow-300">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-10">
        <div className="flex justify-center">
          <img
            className="w-[40vw] max-w-[200px]"
            src="./Realmoreira.png"
            alt="realmoreira"
          />
        </div>

        <div className="flex flex-col text-center lg:text-left gap-2 font-semibold">
          <p className="font-bold mb-2">LINK´S UTEIS</p>
          <a className="underline-hover" href="#Serviços">
            Sobre
          </a>
          <a className="underline-hover" href="#Projetos">
            Notícias
          </a>
          <a className="underline-hover" href="#Equipe">
            Patrocínio
          </a>
          <a className="underline-hover" href="#Sobre">
            Elenco
          </a>
          <a className="underline-hover" href="#Contato">
            Loja
          </a>
        </div>

        <div className="flex flex-col text-center lg:text-left gap-2">
          <p className="font-bold mb-2">CANAIS OFICIAIS</p>
          <div className="flex justify-center">
            <a
              href="https://www.instagram.com/real_moreira2022"
              target="_blanc"
              rel="noopener noreferrer"
            >
              <img
                className="w-10 cursor-pointer"
                src="./insta.svg"
                alt="instagram"
              />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="font-bold mb-2">DESENVOLVIMENTO</p>
          <CardsSocial
            title="Pedro Arthur"
            description="Desenvolvedor Front-End"
            icon="./insta.svg"
            link="https://www.instagram.com/pedro_marrtins/"
            icon2="./branco-github.svg"
            link2="https://github.com/arthurpedr"
          />
        </div>
      </div>

      <div className="w-full text-center mt-10 py-4 border-t">
        <p className="text-sm md:text-base">
          &copy; Real Moreira 2025 - Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
export default Footer;
