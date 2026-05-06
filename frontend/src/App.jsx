import { useState } from "react";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism-tomorrow.css";
import axios from "axios";
import "./App.css";

function App() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("AI review will appear here...");
  const [loading, setLoading] = useState(false);

  async function reviewCode() {
    if (!code.trim()) {
      setReview("Please write some code first.");
      return;
    }

    try {
      setLoading(true);
      setReview("Reviewing...");

      const res = await axios.post("http://localhost:3000/ai/get-review", {
        code,
      });

      const data = res.data;

      if (typeof data === "string") {
        setReview(data);
      } else if (data?.message) {
        setReview(data.message);
      } else {
        setReview(JSON.stringify(data, null, 2));
      }
    } catch (error) {
      console.error(error);
      setReview("Something went wrong while reviewing the code.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      {/* LEFT SIDE */}
      <div className="left">
        <div className="editor-container">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={(code) =>
              Prism.highlight(code, Prism.languages.javascript, "javascript")
            }
            padding={16}
            className="editor"
          />
        </div>

        <button
          className="review-btn"
          onClick={reviewCode}
          disabled={loading}
        >
          {loading ? "Reviewing..." : "Review"}
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <pre>{review}</pre>
      </div>
    </div>
  );
}

export default App;
