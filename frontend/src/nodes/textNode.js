// textNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // 1. Dynamic Variable Handle Detection (e.g. {{variable}})
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const matches = [...currText.matchAll(regex)];
  
  // 4. Prevent duplicate handles by converting to Set
  const uniqueVars = Array.from(new Set(matches.map((match) => match[1])));
  
  // 2. Create Left-side target handles mapping
  const inputsConfig = uniqueVars.map((v) => ({ id: v }));

  // 5. Calculate dynamic width & height for smooth auto-resizing
  const lines = currText.split('\n');
  const maxLineLen = Math.max(...lines.map((l) => l.length), 12);
  const calculatedWidth = Math.min(480, Math.max(200, 60 + maxLineLen * 7.5));
  const calculatedHeight = Math.min(360, Math.max(100, 50 + lines.length * 20));

  return (
    <BaseNode
      id={id}
      label="Text"
      inputs={inputsConfig}
      outputs={[{ id: 'output' }]}
      style={{
        width: `${calculatedWidth}px`,
        height: `${calculatedHeight}px`,
      }}
    >
      <label style={{ height: 'calc(100% - 24px)', display: 'flex', flexDirection: 'column' }}>
        Text
        <textarea
          value={currText}
          onChange={handleTextChange}
          placeholder="Type something..."
          style={{
            flex: 1,
            height: '100%',
            resize: 'none',
            marginTop: '4px',
          }}
        />
      </label>
    </BaseNode>
  );
};
