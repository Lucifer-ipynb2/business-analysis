import { useState } from "react";
import { analyzeBusiness } from "../services/openrouter";

export default function AnalysisForm() {
  const [business, setBusiness] = useState("");
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);

    try {
      const result = await analyzeBusiness(business);
      setReport(result);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <section className="analysis">
      <h2>Analyze Business</h2>

      <textarea
        placeholder="Describe your business..."
        value={business}
        onChange={(e) => setBusiness(e.target.value)}
      />

      <button onClick={analyze}>
        Generate Report
      </button>

      {loading && <p>Analyzing...</p>}

      {report && (
        <div className="report">
          <h3>Business Analysis Report</h3>
          <pre>{report}</pre>
        </div>
      )}
    </section>
  );
}