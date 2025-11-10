import React, { useState } from 'react';
import { Plus, Trash2, Calculator, Settings } from 'lucide-react';

export default function RateAnalysisDashboard() {
  const [isAdminMode, setIsAdminMode] = useState(true);
  const [rates, setRates] = useState([
    { id: 1, name: 'Excavator', type: 'equipment', lowerRate: 500, upperRate: 750 },
    { id: 2, name: 'Bulldozer', type: 'equipment', lowerRate: 600, upperRate: 900 },
    { id: 3, name: 'Skilled Labor', type: 'labor', lowerRate: 25, upperRate: 40 },
    { id: 4, name: 'General Labor', type: 'labor', lowerRate: 15, upperRate: 25 },
  ]);
  const [quantities, setQuantities] = useState({});
  const [results, setResults] = useState(null);
  const [newItem, setNewItem] = useState({ name: '', type: 'equipment', lowerRate: '', upperRate: '' });

  const addRate = () => {
    if (newItem.name && newItem.lowerRate && newItem.upperRate) {
      setRates([...rates, { ...newItem, id: Date.now(), lowerRate: Number(newItem.lowerRate), upperRate: Number(newItem.upperRate) }]);
      setNewItem({ name: '', type: 'equipment', lowerRate: '', upperRate: '' });
    }
  };

  const deleteRate = (id) => {
    setRates(rates.filter(r => r.id !== id));
    const newQuantities = { ...quantities };
    delete newQuantities[id];
    setQuantities(newQuantities);
  };

  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: Number(value) || 0 });
  };

  const calculateCosts = () => {
    let lowerTotal = 0;
    let upperTotal = 0;
    const breakdown = [];

    rates.forEach(rate => {
      const qty = quantities[rate.id] || 0;
      const lowerCost = rate.lowerRate * qty;
      const upperCost = rate.upperRate * qty;
      
      if (qty > 0) {
        lowerTotal += lowerCost;
        upperTotal += upperCost;
        breakdown.push({
          name: rate.name,
          type: rate.type,
          quantity: qty,
          lowerCost,
          upperCost
        });
      }
    });

    setResults({ lowerTotal, upperTotal, breakdown });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Rate Analysis Dashboard</h1>
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                isAdminMode ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              <Settings size={20} />
              {isAdminMode ? 'Admin Mode' : 'User Mode'}
            </button>
          </div>

          {isAdminMode && (
            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-4 mb-6">
              <h2 className="text-xl font-semibold text-indigo-900 mb-4">Add New Rate</h2>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <input
                  type="text"
                  placeholder="Item Name"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <select
                  value={newItem.type}
                  onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="equipment">Equipment</option>
                  <option value="labor">Labor</option>
                </select>
                <input
                  type="number"
                  placeholder="Lower Rate"
                  value={newItem.lowerRate}
                  onChange={(e) => setNewItem({ ...newItem, lowerRate: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <input
                  type="number"
                  placeholder="Upper Rate"
                  value={newItem.upperRate}
                  onChange={(e) => setNewItem({ ...newItem, upperRate: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <button
                  onClick={addRate}
                  className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Plus size={20} />
                  Add
                </button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b-2 border-gray-300">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Item Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Lower Rate</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Upper Rate</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Quantity</th>
                  {isAdminMode && <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Action</th>}
                </tr>
              </thead>
              <tbody>
                {rates.map((rate) => (
                  <tr key={rate.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-800">{rate.name}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        rate.type === 'equipment' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {rate.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-gray-800">${rate.lowerRate.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-gray-800">${rate.upperRate.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min="0"
                        value={quantities[rate.id] || ''}
                        onChange={(e) => handleQuantityChange(rate.id, e.target.value)}
                        placeholder="0"
                        className="w-24 mx-auto block px-3 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        disabled={isAdminMode}
                      />
                    </td>
                    {isAdminMode && (
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => deleteRate(rate.id)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!isAdminMode && (
            <div className="mt-6 text-center">
              <button
                onClick={calculateCosts}
                className="flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors mx-auto text-lg font-semibold"
              >
                <Calculator size={24} />
                Calculate Costs
              </button>
            </div>
          )}
        </div>

        {results && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Cost Analysis Results</h2>
            
            {results.breakdown.length > 0 ? (
              <>
                <div className="overflow-x-auto mb-6">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Item</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Quantity</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Lower Cost</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Upper Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.breakdown.map((item, index) => (
                        <tr key={index} className="border-b border-gray-200">
                          <td className="px-4 py-3 text-gray-800">{item.name}</td>
                          <td className="px-4 py-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              item.type === 'equipment' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                            }`}>
                              {item.type}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center text-gray-800">{item.quantity}</td>
                          <td className="px-4 py-3 text-right text-gray-800">${item.lowerCost.toFixed(2)}</td>
                          <td className="px-4 py-3 text-right text-gray-800">${item.upperCost.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-green-900 mb-2">Lower Limit Cost</h3>
                    <p className="text-4xl font-bold text-green-700">${results.lowerTotal.toFixed(2)}</p>
                  </div>
                  <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-red-900 mb-2">Upper Limit Cost</h3>
                    <p className="text-4xl font-bold text-red-700">${results.upperTotal.toFixed(2)}</p>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-500 py-8">No quantities entered. Please enter quantities and calculate again.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}