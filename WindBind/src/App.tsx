import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Detail from "./pages/Details";
import Login from "./components/Login";
import Cards from "./pages/Cards"
import Forms from "./pages/Forms"
import Buttons from "./pages/Buttons";
import Modals from "./pages/Modals";
import Chart from "./pages/Charts"
import Table from "./pages/Table"
import Error from "./pages/Error"
import Create from "./pages/CreateAcc"
import ForgotPassword from "./pages/ForgotPassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="detail/:id" element={<Detail />} />
          <Route path="cards" element={<Cards />} />
          <Route path="forms" element={<Forms />} />
          <Route path="buttons" element={<Buttons />} />
          <Route path="modals" element={<Modals />} />
          <Route path="charts" element={<Chart />} />
          <Route path="tables" element={<Table />} />
          <Route path="/login" element={<Login />} />
          <Route path="/create-account" element={<Create />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<Error />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;