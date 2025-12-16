import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Departemen from "./pages/Departemen";
import Jabatan from "./pages/Jabatan";
import Karyawan from "./pages/Karyawan";
import Gaji from "./pages/Gaji";
import Absensi from "./pages/Absensi";
import Cuti from "./pages/Cuti";
import "./App.css";

const App = () => {
  return (
    <Router>
      <div className="flex flex-col">
        <Navbar />
        <div className="p-6">
          <Routes>
            <Route path="/departemen" element={<Departemen />} />
            <Route path="/jabatan" element={<Jabatan />} />
            <Route path="/karyawan" element={<Karyawan />} />
            <Route path="/gaji" element={<Gaji />} />
            <Route path="/absensi" element={<Absensi />} />
            <Route path="/cuti" element={<Cuti />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
