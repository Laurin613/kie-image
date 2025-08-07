async function generateImage() {
  const prompt = document.getElementById("prompt").value;
  const output = document.getElementById("output");

  output.innerHTML = "⏳ Bild wird generiert...";

  try {
    const response = await fetch("https://api.kie.ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer 7f485189eacde0014fb6646739435b2e"
      },
      body: JSON.stringify({
        prompt: prompt
      })
    });

    const data = await response.json();

    if (data && data.image_url) {
      output.innerHTML = `<img src="${data.image_url}" alt="Generiertes Bild">`;
    } else {
      output.innerHTML = "❌ Fehler bei der Generierung.";
      console.log("Antwort:", data);
    }

  } catch (error) {
    console.error("Fehler:", error);
    output.innerHTML = "❌ Netzwerkfehler oder ungültige Antwort.";
  }
}
