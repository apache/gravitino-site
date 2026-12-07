import React from 'react';

import CodeBlock from '@theme/CodeBlock';

export default function ResponseSamples({
  responseExample,
  language,
}: {
  responseExample: string;
  language: string;
}) {
  return <CodeBlock language={language}>{responseExample}</CodeBlock>;
}
