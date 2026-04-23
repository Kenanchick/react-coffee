import { Routes, Route } from "react-router-dom";
import "./App.css";

import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";
import { CartPage } from "./pages/CartPage";
import { createContext, useState } from "react";

type contextValue = {
  searchValue: string;
  setSearchValue(arg: string): void;
};

export const SearchContext = createContext<contextValue | null>(null);

function App() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <>
      <SearchContext.Provider value={{ searchValue, setSearchValue }}>
        <div className="wrapper">
          <Header />
          <div className="content">
            <div className="container">
              <Routes>
                <Route
                  path="/"
                  element={<HomePage searchValue={searchValue} />}
                />
                <Route path="/cart" element={<CartPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </div>
          </div>
        </div>
      </SearchContext.Provider>
    </>
  );
}

export default App;
