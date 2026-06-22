import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
//import App from './App.jsx'
//import Total from './Total'
//import Contoh from './Contoh'
//import Jumlah from './Jumlah'
//import Jumlahkan from './Jumlahkan'
//import HitungComponent from './HitungComponent'
import Auth from "./Auth";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Auth />
  </StrictMode>,
);
