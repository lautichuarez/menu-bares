import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BarMenu from './pages/BarMenu';
import Panel from './pages/Panel';
import Acerca from './pages/Acerca';

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/bar/:id" element={<BarMenu />} />
          <Route path="/panel" element={<Panel />} />
          <Route path="/acerca" element={<Acerca />} />
        </Routes>
      </main>
    </>
  );
}

export default App;