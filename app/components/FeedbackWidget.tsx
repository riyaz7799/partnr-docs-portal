"use client";

import { useState } from "react";

export default function FeedbackWidget() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="rounded-lg border border-white/5 bg-slate-900/40 p-4">
      <label className="text-sm text-slate-300 mb-2 block">
        Was this page helpful?
      </label>

      <textarea
        data-testid="feedback-input"
        className="w-full rounded-md bg-slate-800 border border-white/5 p-2 text-sm"
      />

      <button
        data-testid="feedback-submit"
        onClick={() => setSubmitted(true)}
        className="mt-3 rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500"
      >
        Submit
      </button>

      {submitted && (
        <p
          data-testid="feedback-success-message"
          className="mt-2 text-green-400 text-sm"
        >
          Thank you for your feedback!
        </p>
      )}
    </div>
  );
}
