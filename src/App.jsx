import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/dashboadr";
import LoginPage from "./pages/login";

function App() {
  return (
    <Routes>
      {/* Default page = Login */}
      <Route path="/" element={<LoginPage/>} />

      {/* Dashboard layout */}
      <Route
        path="/dashboard"
        element={
          <div className="flex">
            <Sidebar />
            <div className="flex-1">
              <Dashboard/>
            </div>
          </div>
        }
      />

      {/* Haddii URL kale la galo */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
