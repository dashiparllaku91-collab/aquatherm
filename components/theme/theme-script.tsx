export function ThemeScript() {
  const script = `
    (() => {
      try {
        const stored = localStorage.getItem("aquatherm-theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const theme = stored || (prefersDark ? "dark" : "light");
        const isDark = theme === "dark";
        document.documentElement.classList.toggle("dark", isDark);
        document.documentElement.dataset.theme = theme;
        document.documentElement.style.colorScheme = theme;
        document.body?.classList.toggle("dark", isDark);
      } catch {
        document.documentElement.classList.remove("dark");
        document.documentElement.dataset.theme = "light";
      }
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
