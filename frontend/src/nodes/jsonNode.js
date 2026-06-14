// jsonNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const JSONNode = ({ id, data }) => {
  const [jsonPath, setJsonPath] = useState(data?.jsonPath || '$');

  const handlePathChange = (e) => {
    setJsonPath(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      label="JSON Parser"
      inputs={[
        { id: 'rawString' }
      ]}
      outputs={[
        { id: 'parsedJson' }
      ]}
    >
      <div style={{ color: 'var(--text-muted)', fontSize: '11px', lineHeight: '1.4' }}>
        Parses raw string inputs into JSON.
      </div>
      <label>
        JSONPath Filter
        <input
          type="text"
          value={jsonPath}
          onChange={handlePathChange}
          placeholder="$.data.items"
        />
      </label>
    </BaseNode>
  );
};
