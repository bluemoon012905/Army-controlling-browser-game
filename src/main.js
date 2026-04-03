import { createApp } from "./systems/app/createApp.js";

const mountNode = document.querySelector("#app");

if (!mountNode) {
  throw new Error("Expected #app mount node.");
}

const app = createApp({ mountNode });
app.start();
