// conditionNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const ConditionNode = ({ id, data }) => {
  const [operator, setOperator] = useState(data?.operator || '==');
  const [value, setValue] = useState(data?.value || '');

  const handleOperatorChange = (e) => {
    setOperator(e.target.value);
  };

  const handleValueChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      label="Condition"
      inputs={[
        { id: 'input' }
      ]}
      outputs={[
        { id: 'true' },
        { id: 'false' }
      ]}
    >
      <label>
        Operator
        <select
          value={operator}
          onChange={handleOperatorChange}
        >
          <option value="==">== (Equals)</option>
          <option value="!=">!= (Not Equals)</option>
          <option value=">">&gt; (Greater Than)</option>
          <option value="<">&lt; (Less Than)</option>
          <option value="includes">Includes</option>
        </select>
      </label>
      <label>
        Compare Value
        <input
          type="text"
          value={value}
          onChange={handleValueChange}
          placeholder="value to compare"
        />
      </label>
    </BaseNode>
  );
};
