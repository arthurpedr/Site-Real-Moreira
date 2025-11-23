import Footer from "../layout/footer.jsx";
import Header from "../layout/header.jsx";
import Sobre from "../Home/sections/sobre.jsx";

function App() {

  return (
    <main className='w-full h-screen flex flex-col'>
      <Header/>
      <Sobre/>
      <Footer/>
    </main>
  )
}

export default App
