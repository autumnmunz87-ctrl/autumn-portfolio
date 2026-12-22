// "close" works in the popped-out window; browsers don't let a page minimize itself
window.require = () => ({
  ipcRenderer: {
    send: (message) => {
      if (message === "close-app" && window.parent === window) window.close();
    },
  },
});

// In a browser, fill whatever size the window is (the desktop app is fixed at 340x520)
window.addEventListener("load", () => {
  Object.assign(document.body.style, { width: "100vw", height: "100vh" });
  document.getElementById("binary-bg").textContent = Array.from({ length: 80 }, () =>
    Array.from({ length: 160 }, () => (Math.random() < 0.6 ? "0" : "1")).join("")
  ).join("\n");
});
