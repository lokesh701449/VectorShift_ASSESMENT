import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="app-container">
      {/* Premium Top Navigation Bar */}
      <header className="navbar">
        <div className="logo-section">
          <div className="logo-icon">V</div>
          <span className="logo-text">VectorShift Flow</span>
          <span className="logo-badge">PRO</span>
        </div>
        <SubmitButton />
      </header>

      {/* Toolbar / Node Palette */}
      <PipelineToolbar />

      {/* React Flow Workspace */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;
