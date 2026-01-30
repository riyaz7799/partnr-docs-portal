"use client";

import CopyButton from "./CopyButton";
import FeedbackWidget from "./FeedbackWidget";

export default function DocContent() {
  return (
    <article className="prose prose-invert max-w-none">
      <h1>Introduction</h1>
      <p>
        This section helps you get started with the Partnr documentation.
      </p>

      {/* CODE BLOCK CARD */}
      <div
        data-testid="code-block"
        className="relative rounded-lg bg-black/60 border border-white/5 p-4 mt-6"
      >
        <CopyButton code="npm install" />
        <pre className="text-sm mt-2">
          <code>npm install</code>
        </pre>
      </div>

      <div className="mt-10">
        <FeedbackWidget />
      </div>
    </article>
  );
}
