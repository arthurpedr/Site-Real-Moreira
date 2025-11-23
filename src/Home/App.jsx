import Footer from "../layout/footer.jsx";
import Header from "../layout/header.jsx";
import Sobre from "../Home/sections/sobre.jsx";
import Noticias from "./sections/noticias.jsx";

function App() {

  return (
    <main className='w-full h-screen flex flex-col'>
      <Header/>
      <Sobre/>
      <Noticias/>
      <Footer/>
    </main>
  )
}

export default App
