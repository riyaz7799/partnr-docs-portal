"use client";

import { useState } from "react";

export default function DocInteractions() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function copyCode() {
    navigator.clipboard.writeText("npm install");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <>
      {/* Code block */}
      <div
        data-testid="code-block"
        className="border border-gray-300 rounded-md p-4 mb-8 relative"
      >
        <button
          data-testid="copy-code-button"
          onClick={copyCode}
          className="absolute right-3 top-3 text-sm border px-2 py-1 rounded"
        >
          {copied ? "Copied" : "Copy"}
        </button>

        <pre className="text-sm">
          <code>npm install</code>
        </pre>
      </div>

      {/* Feedback */}
      <div>
        <label className="block mb-2 font-medium">
          Your feedback
        </label>

        <textarea
          data-testid="feedback-input"
          className="w-full border rounded-md p-2 mb-3"
          rows={3}
        />

        <button
          data-testid="feedback-submit"
          onClick={() => setSubmitted(true)}
          className="border px-4 py-2 rounded"
        >
          Submit
        </button>

        {submitted && (
          <p
            data-testid="feedback-success-message"
            className="mt-2 text-green-600"
          >
            Thank you for your feedback!
          </p>
        )}
      </div>
    </>
  );
}
