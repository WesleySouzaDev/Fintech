import React from "react";
import "./App.css";

import Header from "./Components/Header";
import Resumo from "./Pages/Resumo";
import SideNav from "./Components/SideNav";
import { DataProvider } from "./Context/DataContext";
import Vendas from "./Pages/Vendas";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Venda from "./Pages/Venda";

function App() {
  return (
    <BrowserRouter>
      <DataProvider>
        <div className="container">
          <SideNav />
          <main>
            <Header />
            <Routes>
              <Route path="/" element={<Resumo />} />
              <Route path="/vendas" element={<Vendas />} />
              <Route path="/vendas/:id" element={<Venda />} />
              <Route path="/paises" element={<Venda />} />
            </Routes>
          </main>
        </div>
      </DataProvider>
    </BrowserRouter>
  );
}

export default App;
