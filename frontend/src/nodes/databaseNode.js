// databaseNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const DatabaseNode = ({ id, data }) => {
  const [dbType, setDbType] = useState(data?.dbType || 'PostgreSQL');
  const [queryName, setQueryName] = useState(data?.queryName || '');

  const handleDbTypeChange = (e) => {
    setDbType(e.target.value);
  };

  const handleQueryNameChange = (e) => {
    setQueryName(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      label="Database Query"
      inputs={[
        { id: 'connection' },
        { id: 'query' }
      ]}
      outputs={[
        { id: 'results' }
      ]}
    >
      <label>
        DB Type
        <select
          value={dbType}
          onChange={handleDbTypeChange}
        >
          <option value="PostgreSQL">PostgreSQL</option>
          <option value="MySQL">MySQL</option>
          <option value="MongoDB">MongoDB</option>
          <option value="SQLite">SQLite</option>
        </select>
      </label>
      <label>
        Query Name
        <input
          type="text"
          value={queryName}
          onChange={handleQueryNameChange}
          placeholder="fetch_users"
        />
      </label>
    </BaseNode>
  );
};
