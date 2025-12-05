const CLAUDE_API_KEY = "YOUR_CLAUDE_API_KEY_HERE";

const systemPrompt = `You are an AI Image Prompt Generator with 3 modes: Midjourney, Stable Diffusion, DALL·E.
User provides only a TOPIC.
You output prompts for ALL THREE modes separately.
...
[Paste the full multi-model + AVOID rules system prompt here]
...
END OF OUTPUT.`;

const output = document.getElementById("output");

document.getElementById("genButton").addEventListener("click", async () => {
  const topic = document.getElementById("topic").value.trim();
  const mode = document.getElementById("mode").value;

  if (!topic) {
    alert("Enter a topic first");
    return;
  }

  output.textContent = "Generating prompt...";

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": CLAUDE_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "claude-3-5",
        system: systemPrompt,
        messages: [{ role: "user", content: topic }]
      })
    });

    const data = await res.json();
    const result = data?.completion || data?.content?.[0]?.text || "No response";
    output.textContent = result;

  } catch (err) {
    console.error(err);
    output.textContent = "Error generating prompt";
  }
});

// Copy to clipboard
output.addEventListener("click", () => {
  navigator.clipboard.writeText(output.textContent);
  alert("Prompts copied to clipboard!");
});

// Download prompts
document.getElementById("downloadBtn").addEventListener("click", () => {
  const blob = new Blob([output.textContent], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "AI_Image_Prompts.txt";
  a.click();
  URL.revokeObjectURL(url);
});

// Dark mode toggle
document.getElementById("toggleDark").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
