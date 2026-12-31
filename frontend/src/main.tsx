import { createRoot } from "react-dom/client";
import "./style.css";

const host = document.getElementById("root");
if (!host) throw new Error("Missing React mount point");

createRoot(host).render(
  <main>
    <p>UniProjectStudio OS</p>
    <h1>React build loaded</h1>
    <span>Local rendering check only. No services or data connected.</span>
  </main>,
);
