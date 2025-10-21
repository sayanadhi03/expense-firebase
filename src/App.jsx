import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Auth } from "./pages/auth/Auth";
import Expense from "./pages/expense-tracker/Expense";

function App() {
  return (
    <>
      <h1>Hello</h1>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route path="/expense" element={<Expense />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
