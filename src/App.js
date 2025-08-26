import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./components/hero section/hero";
import NavBar from "./components/navigation bar/navBar";
function App() {
  return (
    <>
      <Router>
        <NavBar />
<Hero/>
        <Routes>
        </Routes>
      </Router>
    </>
  );
}

export default App;
