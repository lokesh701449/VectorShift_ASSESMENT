// promptNode.js
import { useState } from 'react';
import { BaseNode } from './baseNode';

export const PromptNode = ({ id, data }) => {
  const [templateName, setTemplateName] = useState(data?.templateName || '');

  const handleTemplateNameChange = (e) => {
    setTemplateName(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      label="Prompt Template"
      inputs={[
        { id: 'template' },
        { id: 'variables' }
      ]}
      outputs={[
        { id: 'prompt' }
      ]}
    >
      <label>
        Template Name
        <input
          type="text"
          value={templateName}
          onChange={handleTemplateNameChange}
          placeholder="summarize_text_v1"
        />
      </label>
    </BaseNode>
  );
};
