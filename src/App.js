import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteList from "./pages/FavouriteList";
import Navbar from "./components/Navbar";
import { StudentProvider } from "./context/StudentContext";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/favourites" element={<FavouriteList />} />
        </Routes>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;
