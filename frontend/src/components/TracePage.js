<<<<<<< HEAD
import React, { useState } from 'react';
import axios from 'axios';

function TracePage() {
  const [traceId, setTraceId] = useState('');
  const [stages, setStages] = useState(null);
  const [product, setProduct] = useState(null);
  const [simulations, setSimulations] = useState([]);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(`http://localhost:3001/trace/${traceId}`);
      setStages(response.data.stages);
      setProduct(response.data.product);
      setSimulations(response.data.simulations || []);
      setError('');
    } catch (err) {
      setError('Invalid Trace ID or no data found');
      setStages(null);
      setProduct(null);
      setSimulations([]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h3 className="text-2xl font-bold text-indigo-700 mb-6 text-center">Trace Your Product</h3>

      <form onSubmit={handleSubmit} className="flex items-center gap-4 mb-6">
=======
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';

function TracePage() {
  const [searchParams] = useSearchParams();
  const [traceId, setTraceId] = useState(searchParams.get('traceId') || '');
  const [product, setProduct] = useState(null);
  const [stages, setStages] = useState([]);
  const [error, setError] = useState('');

  const fetchTraceData = useCallback(async (idToTrace) => {
    if (!idToTrace) return;
    setError('');
    setStages([]);
    setProduct(null);
    try {
      const response = await axios.get(`http://localhost:3001/trace/${idToTrace}`);
      setStages(response.data.stages || []);
      setProduct(response.data.product);
    } catch (err) {
      setError('Invalid Trace ID or no data found');
      setStages([]);
      setProduct(null);
    }
  }, []);

  useEffect(() => {
    const idFromUrl = searchParams.get('traceId');
    if (idFromUrl) {
      setTraceId(idFromUrl);
      fetchTraceData(idFromUrl);
    }
  }, [searchParams, fetchTraceData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    fetchTraceData(traceId);
  };

  const totalTraceabilityValue = stages.reduce((sum, stage) => sum + (parseFloat(stage.traceability_value) || 0), 0);

  const mainStages = stages.filter(s => s.parent_stage_id === null);
  const stageTree = mainStages.map(mainStage => ({
    ...mainStage,
    subStages: stages.filter(s => s.parent_stage_id === mainStage.id)
  }));

  return (
    <div className="p-4 border rounded">
      <h3 className="text-xl font-semibold mb-2">Trace Product</h3>
      <form onSubmit={handleSubmit} className="mb-4">
>>>>>>> restore-detached
        <input
          type="text"
          value={traceId}
          onChange={(e) => setTraceId(e.target.value)}
          placeholder="Enter Trace ID (e.g., TRACE-1721429903123)"
<<<<<<< HEAD
          className="flex-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
        >
=======
          className="w-full p-2 border rounded mb-2 text-black"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
>>>>>>> restore-detached
          Trace
        </button>
      </form>

<<<<<<< HEAD
      {error && <p className="text-red-500 text-center">{error}</p>}

      {stages && product && (
        <div className="space-y-6">
          <h4 className="text-xl font-semibold text-indigo-700 text-center">
            Product: {product.name}
          </h4>
          {simulations.length > 0 && (
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h5 className="text-lg font-semibold text-yellow-800">Simulation Results</h5>
              <ul className="space-y-2">
                {simulations.map((sim, index) => (
                  <li key={index}>
                    {sim.field_name}: +{sim.additional_value}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="relative border-l-4 border-indigo-200 pl-6 space-y-6">
            {stages.map((stage) => (
              <div key={stage.id} className="relative bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">
                <div className="absolute -left-3 top-4 w-6 h-6 bg-indigo-600 rounded-full border-2 border-white shadow"></div>
                <h5 className="text-lg font-semibold text-indigo-700">{stage.stage_name}</h5>
                <ul className="mt-2 space-y-1 text-gray-700">
                  {stage.fields.map((field, idx) => (
                    <li key={idx}>
                      <span className="font-medium">{field.field_name}:</span> {field.field_value}
                    </li>
                  ))}
                </ul>
                {stage.sub_stages?.map((subStage) => (
                  <div key={subStage.id} className="ml-4 mt-2">
                    <h6 className="text-md font-semibold text-indigo-600">{subStage.sub_stage_name}</h6>
                    <ul className="mt-1 space-y-1 text-gray-700">
                      {subStage.fields.map((field, idx) => (
                        <li key={idx}>
                          <span className="font-medium">{field.field_name}:</span> {field.field_value}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
=======
      {error && <p className="text-red-500">{error}</p>}
      {stageTree.length > 0 && product ? (
        <div>
          <h4 className="text-lg font-semibold mb-2">Product Journey for: {product.name}</h4>
          <p className="text-gray-500 mb-2">
            Total {product.traceability_param || 'Value'}: <span className="font-mono">{totalTraceabilityValue.toFixed(2)}</span>
          </p>
          {stageTree.map(stage => (
            <div key={stage.id} className="mb-4 p-2 border rounded">
              <h5 className="font-semibold">{stage.stage_name}</h5>
              <p>{product.traceability_param || 'Value'}: {stage.traceability_value?.toFixed(2) || 0}</p>
              {stage.fields.map((field, index) => (
                <p key={index} className="text-sm">
                  <span className="font-medium">{field.field_name}:</span> {field.field_value}
                </p>
              ))}
              {stage.subStages.length > 0 && (
                <div className="ml-4 mt-2 border-l-2 border-gray-300 pl-4">
                  {stage.subStages.map(subStage => (
                    <div key={subStage.id} className="mb-2">
                      <h6 className="font-medium text-sm">{subStage.stage_name} (Sub-Stage)</h6>
                      <p className="text-sm">{product.traceability_param || 'Value'}: {subStage.traceability_value?.toFixed(2) || 0}</p>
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
      ) : (
        !error && traceId && <p className="text-gray-500">Searching or no stages found for this Trace ID.</p>
>>>>>>> restore-detached
      )}
    </div>
  );
}

export default TracePage;