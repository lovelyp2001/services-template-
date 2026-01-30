import { Routes, Route } from "react-router-dom";
import Pricing from "../pages/Pricing";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Pricing />} />
    </Routes>
  );
}

export default AppRoutes;
