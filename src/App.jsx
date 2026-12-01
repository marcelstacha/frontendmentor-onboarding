import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

import Page5 from "./pages/Confirmation";
import Layout from "./pages/Layout";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";
import Page0 from "./pages/Welcome";

function App() {
   return (
      <>
         <BrowserRouter>
            <Routes>
               <Route path="/" element={<Page0 />} />
               <Route path="/welcome" element={<Page0 />} />

               <Route element={<Layout />}>
                  <Route path="step-1" element={<Page1 />} />
                  <Route path="step-2" element={<Page2 />} />
                  <Route path="step-3" element={<Page3 />} />
                  <Route path="step-4" element={<Page4 />} />
                  <Route path="success" element={<Page5 />} />
               </Route>

               <Route path="*" element={<Navigate to="/step-1" replace />} />
            </Routes>
         </BrowserRouter>
      </>
   );
}

export default App;
