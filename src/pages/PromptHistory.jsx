import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config";
import { useNavigate } from "react-router-dom";
import TopNavbar from "../components/TopNavbar";
import "../styles/PromptHistory.css";

export function PromptHistory() {
  const [history, setHistory] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${API_URL}/images/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setHistory(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  const clearHistory = async () => {
    if (!window.confirm("Clear entire prompt history?"))
      return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `${API_URL}/images/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setHistory([]);

    } catch (error) {
      console.error(error);
      alert("Failed to clear history.");
    }
  };

  const deletePrompt = async (id) => {
    if (!window.confirm("Delete this prompt?"))
      return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `${API_URL}/images/history/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setHistory((prev) =>
        prev.filter((item) => item._id !== id)
      );

    } catch (error) {
      console.error(error);
      alert("Failed to delete prompt.");
    }
  };

  const reusePrompt = (prompt) => {
    localStorage.setItem("selectedPrompt", prompt);
    navigate("/imagegenerator");
  };

  return (
    <>
      <TopNavbar title="Prompt History" />

      <div className="history-page">

        <div className="history-header">

          <h1>Prompt History</h1>

          <button
            className="history-btn"
            onClick={clearHistory}
          >
            Clear History
          </button>

        </div>

        {history.length === 0 ? (

          <div className="empty-history">
            No prompt history available.
          </div>

        ) : (

          history.map((item) => (

            <div
              key={item._id}
              className="history-card"
            >

              <h3>{item.prompt}</h3>

              <p>
                <strong>Style:</strong> {item.style}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(item.createdAt).toLocaleString()}
              </p>

              <div className="history-actions">

                <button
                  className="history-btn"
                  onClick={() =>
                    reusePrompt(item.prompt)
                  }
                >
                  Reuse Prompt
                </button>

                <button
                  className="delete-history-btn"
                  onClick={() =>
                    deletePrompt(item._id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>
    </>
  );
}

export default PromptHistory;
