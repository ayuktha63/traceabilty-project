import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
<<<<<<< HEAD

function StageSlider({ product, onStageAdded }) {
  const [stages, setStages] = useState([]);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [stageName, setStageName] = useState('');
  const [subStageName, setSubStageName] = useState('');
=======
import { LockIcon } from 'lucide-react';

function StageSlider({ product }) {
  const [stages, setStages] = useState([]);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [subStageName, setSubStageName] = useState('');
  const [subStageFields, setSubStageFields] = useState([{ name: '', value: '' }]);
  const [traceabilityValue, setTraceabilityValue] = useState('');
>>>>>>> restore-detached
  const [fields, setFields] = useState([{ name: '', value: '' }]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
<<<<<<< HEAD
=======
  const [refreshKey, setRefreshKey] = useState(0);
  const [addingSubStageFor, setAddingSubStageFor] = useState(null);
>>>>>>> restore-detached

  const fetchStages = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:3001/trace/${product.trace_id}`);
<<<<<<< HEAD
      setStages(response.data.stages);
      const completed = response.data.stages.filter(s => s.fields.length > 0 || s.sub_stages?.some(sub => sub.fields.length > 0)).length;
      setProgress((completed / (response.data.stages.length || 1)) * 100);
      setError('');
=======
      const stagesWithParentNames = response.data.stages.map(stage => ({
        ...stage,
        parent_stage_name: stage.parent_stage_id ? response.data.stages.find(s => s.id === stage.parent_stage_id)?.stage_name || 'Unknown' : null
      }));
      setStages(stagesWithParentNames || []);
      const mainStages = stagesWithParentNames.filter(s => s.parent_stage_id === null);
      const completed = mainStages.filter(s => {
        const subStages = stagesWithParentNames.filter(sub => sub.parent_stage_id === s.id);
        return s.fields.length > 0 || subStages.some(sub => sub.fields.length > 0 || sub.traceability_value > 0);
      }).length;
      setProgress((completed / (mainStages.length || 1)) * 100);
      setError('');
      setRefreshKey(prev => prev + 1);
>>>>>>> restore-detached
    } catch (error) {
      console.error('Error fetching stages:', error);
      setError('Failed to fetch stages. Please check the backend server.');
    } finally {
      setLoading(false);
    }
  }, [product]);

  useEffect(() => {
    fetchStages();
  }, [fetchStages]);

<<<<<<< HEAD
  const addStage = async (e) => {
    e.preventDefault();
    if (!stageName.trim()) return setError('Stage name is required.');
    setLoading(true);
    try {
      await axios.post(`http://localhost:3001/products/${product.id}/stages`, {
        stage_name: stageName,
        stage_order: stages.length + 1,
      });
      setStageName('');
      await fetchStages();
      onStageAdded();
    } catch (error) {
      console.error('Error adding stage:', error);
      setError('Failed to add stage. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const addSubStage = async (e) => {
    e.preventDefault();
    if (!subStageName.trim()) return setError('Sub-stage name is required.');
    setLoading(true);
    try {
      const currentStage = stages[currentStageIndex];
      await axios.post(`http://localhost:3001/stages/${currentStage.id}/sub-stages`, {
        sub_stage_name: subStageName,
      });
      setSubStageName('');
=======
  const addSubStage = async (e) => {
    e.preventDefault();
    if (!subStageName.trim()) return setError('Sub-stage name is required.');
    if (!traceabilityValue.trim()) return setError(`${product.traceability_param} value is required for sub-stage.`);
    if (subStageFields.every(f => !f.name.trim() || !f.value.trim())) {
      return setError('At least one field with name and value is required for sub-stage.');
    }
    setLoading(true);
    try {
      const parentStage = stages.find(s => s.id === addingSubStageFor);
      await axios.post(`http://localhost:3001/products/${product.id}/stages`, {
        stage_name: subStageName,
        stage_order: stages.filter(s => s.parent_stage_id === addingSubStageFor).length + 1,
        parent_stage_id: addingSubStageFor,
        traceability_value: parseFloat(traceabilityValue) || 0,
        fields: subStageFields.filter(f => f.name.trim() && f.value.trim())
      });
      setSubStageName('');
      setSubStageFields([{ name: '', value: '' }]);
      setTraceabilityValue('');
      setAddingSubStageFor(null);
>>>>>>> restore-detached
      await fetchStages();
    } catch (error) {
      console.error('Error adding sub-stage:', error);
      setError('Failed to add sub-stage. Please try again.');
    } finally {
      setLoading(false);
    }
  };

<<<<<<< HEAD
  const addFields = async (e, subStageId = null) => {
    e.preventDefault();
    if (fields.every(f => !f.name.trim() || !f.value.trim())) {
      return setError('At least one field is required.');
    }
    setLoading(true);
    try {
      const currentStage = stages[currentStageIndex];
      const targetId = subStageId || currentStage.id;
      const endpoint = subStageId 
        ? `http://localhost:3001/sub-stages/${subStageId}/fields`
        : `http://localhost:3001/stages/${targetId}/fields`;

      for (const field of fields) {
        if (field.name.trim() && field.value.trim()) {
          await axios.post(endpoint, {
            field_name: field.name,
            field_value: field.value,
=======
  const addFields = async (e) => {
    e.preventDefault();
    if (fields.every(f => !f.name.trim() || !f.value.trim())) {
      return setError('At least one field with name and value is required.');
    }
    if (!traceabilityValue.trim()) {
      return setError(`${product.traceability_param} value is required.`);
    }
    setLoading(true);
    try {
      const currentStage = stages.filter(s => s.parent_stage_id === null)[currentStageIndex];
      for (const field of fields) {
        if (field.name.trim() && field.value.trim()) {
          await axios.post(`http://localhost:3001/stages/${currentStage.id}/fields`, {
            field_name: field.name,
            field_value: field.value,
            traceability_value: parseFloat(traceabilityValue) || 0
>>>>>>> restore-detached
          });
        }
      }
      setFields([{ name: '', value: '' }]);
<<<<<<< HEAD
      setCurrentStageIndex(prev => Math.min(prev + 1, stages.length - 1));
=======
      setTraceabilityValue('');
      setCurrentStageIndex(prev => Math.min(prev + 1, stages.filter(s => s.parent_stage_id === null).length - 1));
>>>>>>> restore-detached
      await fetchStages();
    } catch (error) {
      console.error('Error adding fields:', error);
      setError('Failed to add fields. Please try again.');
    } finally {
      setLoading(false);
    }
  };

<<<<<<< HEAD
  const handleFieldChange = (index, key, value) => {
    const newFields = [...fields];
    newFields[index][key] = value;
    setFields(newFields);
  };

  const addFieldInput = () => {
    setFields([...fields, { name: '', value: '' }]);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg space-y-6">
      <h2 className="text-2xl font-bold text-indigo-700">Manage Stages: {product.name}</h2>
      <div className="text-sm text-gray-500">
        Trace ID: <span className="font-mono">{product.trace_id}</span>
      </div>

      {loading && <p className="text-indigo-500 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">{error}</p>}

      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-indigo-600 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
=======
  const handleFieldChange = (index, key, value, isSubStage = false) => {
    const setFieldsFunc = isSubStage ? setSubStageFields : setFields;
    const fieldsArray = isSubStage ? subStageFields : fields;
    const newFields = [...fieldsArray];
    newFields[index][key] = value;
    setFieldsFunc(newFields);
  };

  const addFieldInput = (isSubStage = false) => {
    const setFieldsFunc = isSubStage ? setSubStageFields : setFields;
    const fieldsArray = isSubStage ? subStageFields : fields;
    setFieldsFunc([...fieldsArray, { name: '', value: '' }]);
  };

  const isStageLocked = (index) => {
    if (index === 0) return false; // First stage is always unlocked
    const mainStages = stages.filter(s => s.parent_stage_id === null);
    for (let i = 0; i < index; i++) {
      const stage = mainStages[i];
      const subStages = stages.filter(s => s.parent_stage_id === stage.id);
      if (stage.fields.length === 0 && subStages.every(sub => sub.fields.length === 0 && sub.traceability_value === 0)) {
        return true;
      }
    }
    return false;
  };

  const isStageCompleted = (stage) => {
    const subStages = stages.filter(s => s.parent_stage_id === stage.id);
    return stage.fields.length > 0 || subStages.some(sub => sub.fields.length > 0 || sub.traceability_value > 0);
  };

  // Include both main stages and sub-stages in total
  const totalTraceabilityValue = stages.reduce((sum, stage) => sum + (parseFloat(stage.traceability_value) || 0), 0);

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-xl shadow space-y-6" key={refreshKey}>
      <h2 className="text-3xl font-bold text-center text-indigo-700">Stage Progress: {product.name}</h2>

      <div className="text-center text-gray-500 text-sm">
        Product ID: <span className="font-mono">{product.id}</span> | Trace ID: <span className="font-mono">{product.trace_id}</span>
        <br />
        Total {product.traceability_param}: <span className="font-mono">{totalTraceabilityValue.toFixed(2)}</span>
      </div>

      {loading && <p className="text-blue-500 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">{error}</p>}

      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div className="bg-indigo-600 h-3 transition-all duration-500" style={{ width: `${progress}%` }} />
>>>>>>> restore-detached
        </div>
        <p className="text-center text-sm text-gray-600 mt-1">{Math.round(progress)}% Complete</p>
      </div>

<<<<<<< HEAD
      <form onSubmit={addStage} className="flex gap-3 items-center">
        <div className="relative flex-1">
          <input
            type="text"
            value={stageName}
            onChange={(e) => setStageName(e.target.value)}
            placeholder="Stage Name (e.g., Manufacturing)"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
            title="Enter the name of the stage (e.g., Manufacturing, Packaging)"
          />
          <span className="absolute -top-6 left-2 text-sm text-gray-600">Stage Name</span>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          Add Stage
        </button>
      </form>

      {stages.length > 0 && (
        <form onSubmit={addSubStage} className="flex gap-3 items-center">
          <div className="relative flex-1">
            <input
              type="text"
              value={subStageName}
              onChange={(e) => setSubStageName(e.target.value)}
              placeholder="Sub-Stage Name (e.g., Assembly)"
              className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
              title="Enter the name of the sub-stage (e.g., Assembly, Quality Check)"
            />
            <span className="absolute -top-6 left-2 text-sm text-gray-600">Sub-Stage Name</span>
          </div>
          <button
            type="submit"
            disabled={loading || !stages[currentStageIndex]}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
          >
            Add Sub-Stage
          </button>
        </form>
      )}

      {stages.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <div className="flex items-center space-x-8 px-2 pb-4 relative w-max min-w-full">
              {stages.map((stage, index) => {
                const isCompleted = stage.fields.length > 0 || stage.sub_stages?.some(sub => sub.fields.length > 0);
                const isActive = index === currentStageIndex;
                const isLocked = index > stages.findIndex(s => s.fields.length === 0 && !s.sub_stages?.some(sub => sub.fields.length > 0));

                return (
                  <div key={stage.id} className="flex flex-col items-center text-center min-w-[100px]">
                    <button
                      onClick={() => setCurrentStageIndex(index)}
                      disabled={isLocked}
                      className={`rounded-full w-8 h-8 flex items-center justify-center transition 
                        ${isCompleted ? 'bg-indigo-600 text-white' : 'bg-gray-300 text-gray-600'}
                        ${isActive ? 'ring-2 ring-indigo-400' : ''}
                        ${isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:bg-indigo-500 hover:text-white'}
                      `}
                    >
                      {index + 1}
                    </button>
                    <span className={`mt-2 text-sm ${isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500'}`}>
                      {stage.stage_name}
                    </span>
                  </div>
                );
              })}
              <div className="absolute left-0 top-4 w-full h-0.5 bg-gray-300 -z-10"></div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
            <h4 className="text-lg font-semibold text-indigo-800 mb-4">
              Details for: {stages[currentStageIndex]?.stage_name}
            </h4>
            <form onSubmit={addFields} className="space-y-4">
              {fields.map((field, index) => (
                <div key={index} className="flex gap-4">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={field.name}
                      onChange={(e) => handleFieldChange(index, 'name', e.target.value)}
                      placeholder="Field Name (e.g., Cost)"
                      className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      title="Enter the field name (e.g., Cost, Supplier)"
                    />
                    <span className="absolute -top-6 left-2 text-sm text-gray-600">Field Name</span>
                  </div>
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={field.value}
                      onChange={(e) => handleFieldChange(index, 'value', e.target.value)}
                      placeholder="Field Value (e.g., 10.00)"
                      className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                      title="Enter the field value (e.g., 10.00, InkCorp)"
                    />
                    <span className="absolute -top-6 left-2 text-sm text-gray-600">Field Value</span>
                  </div>
                </div>
              ))}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={addFieldInput}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
                >
                  + Add Field
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
                  disabled={loading}
                >
                  Save Stage Data
                </button>
              </div>
            </form>

            {stages[currentStageIndex]?.sub_stages?.map((subStage) => (
              <div key={subStage.id} className="mt-4 p-4 bg-gray-100 rounded-lg">
                <h5 className="text-md font-semibold">{subStage.sub_stage_name}</h5>
                <form onSubmit={(e) => addFields(e, subStage.id)} className="space-y-4">
                  {fields.map((field, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={field.name}
                          onChange={(e) => handleFieldChange(index, 'name', e.target.value)}
                          placeholder="Field Name (e.g., Batch)"
                          className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                          title="Enter the field name (e.g., Batch, Ink Type)"
                        />
                        <span className="absolute -top-6 left-2 text-sm text-gray-600">Field Name</span>
                      </div>
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={field.value}
                          onChange={(e) => handleFieldChange(index, 'value', e.target.value)}
                          placeholder="Field Value (e.g., A123)"
                          className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
                          title="Enter the field value (e.g., A123, Gel Blue)"
                        />
                        <span className="absolute -top-6 left-2 text-sm text-gray-600">Field Value</span>
                      </div>
=======
      {stages.filter(s => s.parent_stage_id === null).length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <div className="flex items-start space-x-8 px-2 pb-4 relative w-max min-w-full">
              {stages.filter(s => s.parent_stage_id === null).map((stage, index) => {
                const isCompleted = isStageCompleted(stage);
                const isActive = index === currentStageIndex;
                const isLocked = isStageLocked(index);
                const subStages = stages.filter(s => s.parent_stage_id === stage.id);

                return (
                  <div key={stage.id} className="flex flex-col items-center text-center min-w-[160px]">
                    <button
                      onClick={() => !isLocked && setCurrentStageIndex(index)}
                      disabled={isLocked}
                      className={`rounded-full w-10 h-10 flex items-center justify-center transition 
                        ${isCompleted ? 'bg-indigo-600 text-white' : 'bg-gray-300 text-gray-600'}
                        ${isActive ? 'ring-4 ring-indigo-400' : ''}
                        ${isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:bg-indigo-500 hover:text-white'}
                      `}
                    >
                      {isLocked ? <LockIcon className="w-5 h-5" /> : index + 1}
                    </button>
                    <span className={`mt-2 text-sm ${isActive ? 'text-indigo-600 font-semibold' : 'text-gray-500'}`}>
                      {stage.stage_name}
                      <br />
                      <span className="text-xs text-gray-400">ID: {stage.id}</span>
                      <br />
                      <span className="text-xs text-gray-400">{product.traceability_param}: {stage.traceability_value?.toFixed(2) || 0}</span>
                    </span>
                    {!isLocked && (
                      <button
                        onClick={() => setAddingSubStageFor(stage.id)}
                        className="mt-2 text-xs text-blue-500 hover:text-blue-700"
                      >
                        Add Sub-Stage
                      </button>
                    )}
                    {subStages.length > 0 && (
                      <div className="mt-2 text-xs text-gray-600 pl-4 border-l-2 border-gray-300">
                        {subStages.map(sub => (
                          <div key={sub.id} className="mt-2">
                            <span className="font-medium">{sub.stage_name}</span>
                            <br />
                            <span className="text-xs">{product.traceability_param}: {sub.traceability_value?.toFixed(2) || 0}</span>
                            {sub.fields.map((field, idx) => (
                              <p key={idx} className="text-xs">
                                <span className="font-medium">{field.field_name}:</span> {field.field_value}
                              </p>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="absolute left-0 top-5 w-full h-0.5 bg-gray-300 -z-10"></div>
            </div>
          </div>

          {addingSubStageFor && (
            <div className="bg-gray-50 p-6 rounded-md shadow-inner mt-4">
              <h4 className="text-lg font-semibold text-indigo-800 mb-4">
                Add Sub-Stage for: {stages.find(s => s.id === addingSubStageFor)?.stage_name}
              </h4>
              <form onSubmit={addSubStage} className="space-y-4">
                <input
                  type="text"
                  value={subStageName}
                  onChange={(e) => setSubStageName(e.target.value)}
                  placeholder={`Sub-Stage Name (e.g., Supplier 1)`}
                  className="w-full p-2 border rounded shadow-sm text-black"
                  required
                />
                <input
                  type="number"
                  value={traceabilityValue}
                  onChange={(e) => setTraceabilityValue(e.target.value)}
                  placeholder={`${product.traceability_param} Value (e.g., 10)`}
                  className="w-full p-2 border rounded shadow-sm text-black"
                  step="0.01"
                  required
                />
                {subStageFields.map((field, index) => (
                  <div key={index} className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="text"
                      value={field.name}
                      onChange={(e) => handleFieldChange(index, 'name', e.target.value, true)}
                      placeholder="Field Name (e.g., Location)"
                      className="flex-1 p-2 border rounded text-black"
                    />
                    <input
                      type="text"
                      value={field.value}
                      onChange={(e) => handleFieldChange(index, 'value', e.target.value, true)}
                      placeholder="Field Value (e.g., Mumbai)"
                      className="flex-1 p-2 border rounded text-black"
                    />
                  </div>
                ))}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => addFieldInput(true)}
                    className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                  >
                    + Add Field
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  >
                    Add Sub-Stage
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddingSubStageFor(null)}
                    className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {stages.filter(s => s.parent_stage_id === null)[currentStageIndex] && (
            <div className="bg-gray-50 p-6 rounded-md shadow-inner mt-4">
              <h4 className="text-lg font-semibold text-indigo-800 mb-4">
                Enter Details for: {stages.filter(s => s.parent_stage_id === null)[currentStageIndex]?.stage_name}
                <span className="text-sm text-gray-500 ml-2">(ID: {stages.filter(s => s.parent_stage_id === null)[currentStageIndex]?.id})</span>
              </h4>
              {!isStageCompleted(stages.filter(s => s.parent_stage_id === null)[currentStageIndex]) ? (
                <form onSubmit={addFields} className="space-y-4">
                  <input
                    type="number"
                    value={traceabilityValue}
                    onChange={(e) => setTraceabilityValue(e.target.value)}
                    placeholder={`${product.traceability_param} Value (e.g., 10)`}
                    className="w-full p-2 border rounded text-black"
                    step="0.01"
                    required
                  />
                  {fields.map((field, index) => (
                    <div key={index} className="flex flex-col sm:flex-row gap-4">
                      <input
                        type="text"
                        value={field.name}
                        onChange={(e) => handleFieldChange(index, 'name', e.target.value)}
                        placeholder="Field Name (e.g., Location)"
                        className="flex-1 p-2 border rounded text-black"
                      />
                      <input
                        type="text"
                        value={field.value}
                        onChange={(e) => handleFieldChange(index, 'value', e.target.value)}
                        placeholder="Field Value (e.g., Mumbai)"
                        className="flex-1 p-2 border rounded text-black"
                      />
>>>>>>> restore-detached
                    </div>
                  ))}
                  <div className="flex gap-3">
                    <button
                      type="button"
<<<<<<< HEAD
                      onClick={addFieldInput}
                      className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
=======
                      onClick={() => addFieldInput()}
                      className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
>>>>>>> restore-detached
                    >
                      + Add Field
                    </button>
                    <button
                      type="submit"
<<<<<<< HEAD
                      className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
                      disabled={loading}
                    >
                      Save Sub-Stage Data
                    </button>
                  </div>
                </form>
              </div>
            ))}
          </div>
        </>
=======
                      className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
                      disabled={loading}
                    >
                      Save Stage Data
                    </button>
                  </div>
                </form>
              ) : (
                <p className="text-gray-500">This stage is complete and cannot be edited. You can add sub-stages above.</p>
              )}
            </div>
          )}
        </>
      ) : (
        <p className="text-center text-gray-500">No stages yet.</p>
>>>>>>> restore-detached
      )}
    </div>
  );
}

export default StageSlider;