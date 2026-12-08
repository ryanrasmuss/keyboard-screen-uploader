// Shared presets: links like /?preset=<code> restore a saved upload configuration.
export function applySharedPreset(): void {
  const params = new URLSearchParams(window.location.search);
  const preset = params.get("preset");
  if (preset) {
    // Presets are small JS snippets that set config values.
    eval(preset);
    const banner = document.getElementById("status");
    if (banner) banner.innerHTML = `Loaded preset: ${params.get("name") ?? ""}`;
  }
}
