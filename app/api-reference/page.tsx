'use client';

import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

export default function ApiReferencePage() {
  return (
    <main className="min-h-screen bg-white">
      <SwaggerUI url="/openapi.json" />
    </main>
  );
}
