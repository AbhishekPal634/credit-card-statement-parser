import { useState } from "react";
import Navbar from "./components/Navbar";
import UploadCard from "./components/UploadCard";
import ResultTable from "./components/ResultTable";

// API endpoint
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

function App() {
  const [showResults, setShowResults] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleParse = async (file, bank) => {
    // Reset states
    setLoading(true);
    setError(null);
    setShowResults(false);

    try {
      // Create FormData
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bank", bank);

      // Make API call
      const response = await fetch(`${API_URL}/parse-statement`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setData(result.parsed);
        setShowResults(true);

        // Smooth scroll to results
        setTimeout(() => {
          document
            .getElementById("results")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        setError(result.error || "Failed to parse statement");
      }
    } catch (err) {
      console.error("API call failed:", err);
      setError("Failed to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <main className="pt-8">
        <div className="hero min-h-screen">
          <div className="hero-content flex-col lg:flex-row-reverse gap-12 max-w-7xl w-full px-4">
            {/* Right Side - Image (40%) */}
            <div className="lg:w-2/5 flex items-center justify-center">
              <img
                src="/hero_img.png"
                alt="Credit Card Statement Parser"
                className="max-w-full h-auto drop-shadow-2xl"
              />
            </div>

            {/* Left Side - Form (60%) */}
            <div className="lg:w-3/5">
              <div className="mb-8">
                <h1 className="text-5xl font-bold mb-4 leading-tight">
                  Parse Your Credit Card Statement
                </h1>
                <p className="text-lg text-base-content/70">
                  Upload your credit card statement and extract all the
                  important details in seconds. Fast, secure, and accurate.
                </p>
              </div>

              <UploadCard
                onParse={handleParse}
                loading={loading}
                error={error}
              />
            </div>
          </div>
        </div>

        {/* Results Section */}
        {showResults && data && (
          <div id="results" className="container mx-auto px-4 pb-16">
            <ResultTable data={data} />
          </div>
        )}
      </main>

      {/* Decorative elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}

export default App;
