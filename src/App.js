import Home from './components/Home';
import Navbar from './components/navbar';
import Insertnew from './components/insertnew';
import Editrecord from './components/editrecord';
import './index.css';
import { BrowserRouter, Routes , Route} from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={ <Home /> } />
          <Route path="/insertnew" element={ <Insertnew /> } />
          <Route path="/editrecord" element={ <Editrecord /> } />
          
        </Routes>
      </BrowserRouter>
      

      
    </div>
  );
}

export default App;
