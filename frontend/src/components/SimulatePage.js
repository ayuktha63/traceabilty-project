import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SimulatePage() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [stages, setStages] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:3001/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Failed to fetch products', err);
        setError('Failed to fetch products');
      }
    };
    fetchProducts();
  }, []);

  const handleProductSelect = async (traceId) => {
    setSelectedProduct(traceId);
    if (!traceId) {
      setStages([]);
      setError('');
      return;
    }
    try {
      const response = await axios.get(`http://localhost:3001/trace/${traceId}`);
      setStages(response.data.stages || []);
      setError('');
    } catch (err) {
      setError('Failed to fetch stages');
      setStages([]);
    }
  };

  const handleStageValueChange = (stageId, value) => {
    const updatedStages = stages.map(stage =>
      stage.id === stageId
        ? { ...stage, traceability_value: value }
        : stage
    );
    setStages(updatedStages);
  };

  // The total is now calculated from the individually-edited stage values
  const totalSimulated = stages.reduce((sum, stage) => sum + (parseFloat(stage.traceability_value) || 0), 0);

  // Organize stages into a tree structure
  const mainStages = stages.filter(s => s.parent_stage_id === null);
  const stageTree = mainStages.map(mainStage => ({
    ...mainStage,
    subStages: stages.filter(s => s.parent_stage_id === mainStage.id)
  }));

  const traceabilityParamName = products.find(p => p.trace_id === selectedProduct)?.traceability_param || 'Value';

  return (
    <div className="p-4 border rounded max-w-5xl mx-auto">
      <h3 className="text-xl font-semibold mb-4">Simulate Traceability</h3>
      <div className="space-y-4">
        <select
          value={selectedProduct}
          onChange={(e) => handleProductSelect(e.target.value)}
          className="w-full p-2 border rounded text-black"
        >
          <option value="">Select a Product</option>
          {products.map(product => (
            <option key={product.id} value={product.trace_id}>
              {product.name} (Trace ID: {product.trace_id})
            </option>
          ))}
        </select>

        {selectedProduct && (
          <>
            <div className="mt-4">
              <h4 className="text-lg font-semibold mb-2">Editable Journey</h4>
              <p className="text-gray-600 mb-4 font-bold text-lg">
                Total {traceabilityParamName}:
                <span className="font-mono ml-2 text-black bg-gray-100 p-2 rounded">{totalSimulated.toFixed(2)}</span>
              </p>
              {stageTree.map(stage => (
                <div key={stage.id} className="mb-4 p-3 border rounded bg-gray-50">
                  <h5 className="font-semibold mb-2">{stage.stage_name}</h5>
                  <div className="flex items-center gap-2 mb-2">
                    <label htmlFor={`stage-${stage.id}`} className="font-medium text-sm">{traceabilityParamName}:</label>
                    <input
                      id={`stage-${stage.id}`}
                      type="number"
                      value={stage.traceability_value ?? ''}
                      onChange={(e) => handleStageValueChange(stage.id, e.target.value)}
                      className="p-1 border rounded text-black w-32"
                      step="0.01"
                    />
                  </div>
                  {stage.fields.map((field, index) => (
                    <p key={index} className="text-sm">
                      <span className="font-medium">{field.field_name}:</span> {field.field_value}
                    </p>
                  ))}
                  {stage.subStages.length > 0 && (
                    <div className="ml-4 mt-2 border-l-2 border-gray-300 pl-4">
                      {stage.subStages.map(subStage => (
                        <div key={subStage.id} className="mb-2">
                          <h6 className="font-medium text-sm">{subStage.stage_name} (Sub-Stage of {subStage.parent_stage_name})</h6>
                          <div className="flex items-center gap-2 my-1">
                            <label htmlFor={`substage-${subStage.id}`} className="font-medium text-xs">{traceabilityParamName}:</label>
                            <input
                              id={`substage-${subStage.id}`}
                              type="number"
                              value={subStage.traceability_value ?? ''}
                              onChange={(e) => handleStageValueChange(subStage.id, e.target.value)}
                              className="p-1 border rounded text-black w-28 text-sm"
                              step="0.01"
                            />
                          </div>
                          {subStage.fields.map((field, index) => (
                            <p key={index} className="text-xs">
                              <span className="font-medium">{field.field_name}:</span> {field.field_value}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {error && <p className="text-red-500">{error}</p>}
      </div>
    </div>
  );
}

export default SimulatePage;