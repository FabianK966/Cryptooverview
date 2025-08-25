document.getElementById("loadData").addEventListener("click", async () => {
  try {
    // Beispiel: API von Coinglass (du brauchst dafür evtl. einen API-Key!)
    const response = await fetch("https://open-api.coinglass.com/api/pro/v1/futures/liquidation_heatmap", {
      headers: {
        "coinglassSecret": "DEIN_API_KEY"  // <-- Hier müsstest du deinen API-Key einsetzen
      }
    });

    const data = await response.json();
    document.getElementById("output").textContent = JSON.stringify(data, null, 2);

  } catch (err) {
    document.getElementById("output").textContent = "Fehler beim Laden: " + err;
  }
});
