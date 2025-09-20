import './App.scss';
import "bootstrap/dist/css/bootstrap.min.css"
import Header from './Components/Layout/Header';
import Hero from './Components/Elements/Hero';
import Footer from './Components/Layout/Footer';
import Resources from './Components/Elements/Resources';
import imgcomp from './Components/Elements/imgcomp';

function App() {
  return (
    <div>
      <Header/>
      <Hero/>
      <Resources/>
      <Footer/>
     <imgcomp/>
    </div>
  );
}

export default App;
