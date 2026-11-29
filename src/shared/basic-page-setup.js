import hljs from "../lib/highlightjs-setup.js";
import "../components/header.js";
import "../globals.css";

hljs.highlightAll();

window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    document.body.classList.remove("preload");
  });
});
