"use client";

import { useState } from "react";

export default function FeedbackWidget() {
  const [ok, setOk] = useState(false);

  return (
    <div className="mt-10">
      {!ok ? (
        <>
          <textarea data-testid="feedback-input" className="w-full bg-zinc-900 p-2" />
          <button data-testid="feedback-submit" className="btn mt-2" onClick={()=>setOk(true)}>
            Submit
          </button>
        </>
      ) : (
        <p data-testid="feedback-success-message">Thank you for your feedback!</p>
      )}
    </div>
  );
}
