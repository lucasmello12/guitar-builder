import { Routes, Route } from "react-router-dom";
import Builder from "./pages/Builder";
import About from "./pages/About";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Builder />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
