try {
  document.documentElement.classList.toggle("dark", localStorage.getItem("theme") === "dark");
} catch {
  // Default to the light palette when storage is unavailable.
}
