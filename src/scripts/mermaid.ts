// Turns ```mermaid code blocks in a post into diagrams, matching the site's light/dark theme.
// Mermaid is large, so it's only loaded on pages that actually contain a diagram.

const palettes = {
  light: {
    background: "#ffffff",
    primaryColor: "#e7eefb",
    primaryBorderColor: "#3f6fd1",
    primaryTextColor: "#1b2333",
    secondaryColor: "#f1f4f9",
    tertiaryColor: "#f6f8fb",
    lineColor: "#5b6a82",
    textColor: "#1b2333",
    noteBkgColor: "#fdf5d8",
    noteBorderColor: "#d9bf63",
    noteTextColor: "#3a3220",
    actorBkg: "#e7eefb",
    actorBorder: "#3f6fd1",
    signalColor: "#3b4659",
    signalTextColor: "#1b2333",
    clusterBkg: "#f3f7fe",
    clusterBorder: "#9db5e6",
  },
  dark: {
    background: "#141a24",
    primaryColor: "#1f2b42",
    primaryBorderColor: "#7fa6f0",
    primaryTextColor: "#e6ebf3",
    secondaryColor: "#232c3b",
    tertiaryColor: "#1a2230",
    lineColor: "#9aa8bf",
    textColor: "#e6ebf3",
    noteBkgColor: "#3a3420",
    noteBorderColor: "#8a7a3a",
    noteTextColor: "#f2e9c6",
    actorBkg: "#1f2b42",
    actorBorder: "#7fa6f0",
    signalColor: "#c3cddd",
    signalTextColor: "#e6ebf3",
    clusterBkg: "#1a2333",
    clusterBorder: "#4d6aa3",
  },
};

export async function renderDiagrams() {
  const blocks = [...document.querySelectorAll<HTMLElement>('pre[data-language="mermaid"], pre:has(> code.language-mermaid)')];
  if (blocks.length === 0) return;

  const figures = blocks.map((pre) => {
    const figure = document.createElement("figure");
    figure.className = "diagram";
    figure.dataset.source = pre.textContent ?? "";
    pre.replaceWith(figure);
    return figure;
  });

  const { default: mermaid } = await import("mermaid");
  let run = 0;

  async function draw() {
    const dark = document.documentElement.dataset.theme === "dark";
    mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      darkMode: dark,
      fontFamily: getComputedStyle(document.body).fontFamily,
      themeVariables: dark ? palettes.dark : palettes.light,
    });
    run += 1;
    for (const [i, figure] of figures.entries()) {
      try {
        const { svg } = await mermaid.render(`diagram-${run}-${i}`, figure.dataset.source ?? "");
        figure.innerHTML = svg;
      } catch (err) {
        console.error("Mermaid failed to render a diagram", err);
      }
    }
  }

  await draw();
  // Redraw when the theme toggle flips data-theme on <html>.
  new MutationObserver(draw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
}
