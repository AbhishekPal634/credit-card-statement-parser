import { useState } from "react";
import { FileText, CheckCircle, Zap, AlertCircle } from "lucide-react";

const BANKS = [
  "HDFC Bank",
  "ICICI Bank",
  "State Bank of India",
  "Axis Bank",
  "Kotak Mahindra Bank",
];

const UploadCard = ({ onParse, loading, error }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedBank, setSelectedBank] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
    } else {
      alert("Please select a PDF file");
      e.target.value = null;
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
    } else {
      alert("Please select a PDF file");
    }
  };

  const handleParse = () => {
    if (!selectedFile) {
      alert("Please select a PDF file first");
      return;
    }
    if (!selectedBank) {
      alert("Please select a bank");
      return;
    }
    onParse(selectedFile, selectedBank);
  };

  return (
    <div className="w-full">
      <div
        className={`bg-white pt-4 transition-all duration-300 ${
          isDragging ? "ring-4 ring-primary ring-opacity-50" : ""
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Error Message */}
        {error && (
          <div className="mb-6 alert alert-error">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        {/* Bank Selection */}
        <div className="mb-6">
          <label className="label">
            <span className="label-text font-semibold text-base">
              Select Your Bank
            </span>
          </label>
          <select
            value={selectedBank}
            onChange={(e) => setSelectedBank(e.target.value)}
            className="select select-bordered w-full select-lg"
            disabled={loading}
          >
            <option value="" disabled>
              Choose a bank
            </option>
            {BANKS.map((bank) => (
              <option key={bank} value={bank}>
                {bank}
              </option>
            ))}
          </select>
        </div>

        {/* File Upload */}
        <div className="mb-6">
          <label className="label">
            <span className="label-text font-semibold text-base">
              Upload Statement
            </span>
          </label>
          <label
            htmlFor="file-upload"
            className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ${
              loading ? "cursor-not-allowed opacity-50" : "cursor-pointer"
            } ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-base-content/20 hover:border-primary hover:bg-base-200/50"
            }`}
          >
            <div className="mb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <FileText className="w-8 h-8 text-primary" />
              </div>
            </div>

            {selectedFile ? (
              <div className="text-center">
                <div className="flex items-center gap-2 bg-success/10 text-success px-4 py-2 rounded-lg mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">{selectedFile.name}</span>
                </div>
                {!loading && (
                  <p className="text-sm text-base-content/60">
                    Click to change file
                  </p>
                )}
              </div>
            ) : (
              <div className="text-center">
                <p className="text-base font-semibold mb-1">
                  Drop your PDF here
                </p>
                <p className="text-sm text-base-content/60 mb-2">
                  or <span className="text-primary font-medium">browse</span>
                </p>
                <p className="text-xs text-base-content/50">PDF files only</p>
              </div>
            )}

            <input
              id="file-upload"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              disabled={loading}
            />
          </label>
        </div>

        {/* Parse Button */}
        <button
          onClick={handleParse}
          disabled={!selectedFile || !selectedBank || loading}
          className="btn btn-primary btn-lg w-full rounded-xl text-base"
        >
          {loading ? (
            <>
              <span className="loading loading-spinner loading-sm"></span>
              Parsing...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Parse Statement
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default UploadCard;
