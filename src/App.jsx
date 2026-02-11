import { useState } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const summarizeText = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setSummary("");

    const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + API_KEY,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text:
                      "Summarize the following text in simple and clear bullet points:\n\n" +
                      text,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();
      setSummary(data.candidates[0].content.parts[0].text);
    } catch (error) {
      setSummary("Error generating summary. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <div className="card">
        <h1>AI Text Summarizer</h1>
        <p className="subtitle">
          Paste any long paragraph and get a clear AI-generated summary instantly.
        </p>

        <textarea
          placeholder="Paste your article, notes, or paragraph here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={summarizeText} disabled={loading}>
          {loading ? "Generating Summary..." : "Generate Summary"}
        </button>

        {summary && (
          <div className="result">
            <h2>Summary</h2>
            <ReactMarkdown>{summary}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
