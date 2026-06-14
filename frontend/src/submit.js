// submit.js
import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const [loading, setLoading] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [errorData, setErrorData] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setErrorData(null);
    setModalData(null);
    
    // Structure nodes and edges as expected by backend main.py
    const payload = {
      nodes: nodes.map((n) => ({ id: n.id })),
      edges: edges.map((e) => ({ source: e.source, target: e.target })),
    };
    
    console.log('Request Payload:', payload);

    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorDetail = await response.json().catch(() => null);
        throw new Error(errorDetail?.detail || `Server error with status code: ${response.status}`);
      }

      const data = await response.json();
      console.log('Backend Response:', data);
      setModalData(data);
    } catch (error) {
      console.error('Submission Error:', error);
      setErrorData(error.message || 'An unexpected submission error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="submit-btn"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading && <div className="spinner" />}
        {loading ? 'Submitting...' : 'Verify Pipeline'}
      </button>

      {/* Success Modal */}
      {modalData && (
        <div className="modal-overlay" onClick={() => setModalData(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon-success">✓</div>
              <h3 className="modal-title">Pipeline Verified</h3>
            </div>
            
            <div className="modal-stats">
              <div className="stat-box">
                <div className="stat-label">Nodes count</div>
                <div className="stat-value">{modalData.num_nodes}</div>
              </div>
              <div className="stat-box">
                <div className="stat-label">Edges count</div>
                <div className="stat-value">{modalData.num_edges}</div>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Graph Structure Check
              </div>
              <span className={`dag-badge ${modalData.is_dag ? 'dag-yes' : 'dag-no'}`}>
                {modalData.is_dag ? 'Directed Acyclic Graph (DAG)' : 'Contains Cycles (Not a DAG)'}
              </span>
            </div>

            <button type="button" className="modal-btn" onClick={() => setModalData(null)}>
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {errorData && (
        <div className="modal-overlay" onClick={() => setErrorData(null)}>
          <div className="modal-content" style={{ borderColor: '#ef4444' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon-success" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>✗</div>
              <h3 className="modal-title" style={{ color: '#ef4444' }}>Submission Error</h3>
            </div>
            
            <div style={{ 
              color: 'var(--text-main)', 
              fontSize: '12px', 
              marginBottom: '24px', 
              whiteSpace: 'pre-wrap', 
              backgroundColor: '#0b0f19', 
              padding: '12px', 
              borderRadius: '8px', 
              border: '1px solid var(--border-color)',
              fontFamily: 'monospace' 
            }}>
              {errorData}
            </div>

            <button 
              type="button" 
              className="modal-btn" 
              style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' }} 
              onClick={() => setErrorData(null)}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </>
  );
};
