// apiNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
  };

  const handleMethodChange = (e) => {
    setMethod(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      label="API Request"
      inputs={[
        { id: 'url' },
        { id: 'headers' },
        { id: 'body' }
      ]}
      outputs={[
        { id: 'response' },
        { id: 'error' }
      ]}
    >
      <label>
        URL
        <input
          type="text"
          value={url}
          onChange={handleUrlChange}
          placeholder="https://api.example.com"
        />
      </label>
      <label>
        Method
        <select
          value={method}
          onChange={handleMethodChange}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>
    </BaseNode>
  );
};
