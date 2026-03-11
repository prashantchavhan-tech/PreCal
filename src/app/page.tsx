"use client";

import { useState } from "react";

type CalculatorType = "output" | "deviation";

export default function Home() {
  const [activeTab, setActiveTab] = useState<CalculatorType>("output");

  return (
    <main className="min-h-screen bg-neutral-900 text-white p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Combined Calculator
          </h1>
          <p className="text-neutral-400">
            Output Calculator & Deviation Calculator
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 justify-center">
          <button
            onClick={() => setActiveTab("output")}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === "output"
                ? "bg-blue-600 text-white"
                : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
            }`}
          >
            Output Calculator
          </button>
          <button
            onClick={() => setActiveTab("deviation")}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === "deviation"
                ? "bg-purple-600 text-white"
                : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
            }`}
          >
            Deviation Calculator
          </button>
        </div>

        {/* Calculator Content */}
        <div className="bg-neutral-800 rounded-2xl p-6 md:p-8">
          {activeTab === "output" ? (
            <OutputCalculator />
          ) : (
            <DeviationCalculator />
          )}
        </div>
      </div>
    </main>
  );
}

// ============================================
// Output Calculator Component
// ============================================
function OutputCalculator() {
  const [target, setTarget] = useState("");
  const [actual, setActual] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const targetNum = parseFloat(target);
    const actualNum = parseFloat(actual);
    if (!isNaN(targetNum) && !isNaN(actualNum) && targetNum !== 0) {
      const output = (actualNum / targetNum) * 100;
      setResult(Math.round(output * 100) / 100);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") calculate();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-blue-400">
        Output Calculator
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-neutral-300">
            Target Value
          </label>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter target value"
            className="w-full px-4 py-3 bg-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-neutral-300">
            Actual Value
          </label>
          <input
            type="number"
            value={actual}
            onChange={(e) => setActual(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter actual value"
            className="w-full px-4 py-3 bg-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={calculate}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
        >
          Calculate Output %
        </button>

        {result !== null && (
          <div className="mt-6 p-4 bg-neutral-700 rounded-lg text-center">
            <p className="text-neutral-400 text-sm">Output</p>
            <p className="text-4xl font-bold text-blue-400">{result}%</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================
// Deviation Calculator Component
// ============================================
function DeviationCalculator() {
  const [expected, setExpected] = useState("");
  const [actual, setActual] = useState("");
  const [result, setResult] = useState<{ deviation: number; percentage: number } | null>(null);

  const calculate = () => {
    const expectedNum = parseFloat(expected);
    const actualNum = parseFloat(actual);
    if (!isNaN(expectedNum) && !isNaN(actualNum)) {
      const deviation = actualNum - expectedNum;
      const percentage = expectedNum !== 0 ? (deviation / expectedNum) * 100 : 0;
      setResult({
        deviation: Math.round(deviation * 100) / 100,
        percentage: Math.round(percentage * 100) / 100,
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") calculate();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-purple-400">
        Deviation Calculator
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-neutral-300">
            Expected Value
          </label>
          <input
            type="number"
            value={expected}
            onChange={(e) => setExpected(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter expected value"
            className="w-full px-4 py-3 bg-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-neutral-300">
            Actual Value
          </label>
          <input
            type="number"
            value={actual}
            onChange={(e) => setActual(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter actual value"
            className="w-full px-4 py-3 bg-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <button
          onClick={calculate}
          className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors"
        >
          Calculate Deviation
        </button>

        {result && (
          <div className="mt-6 space-y-3">
            <div className="p-4 bg-neutral-700 rounded-lg text-center">
              <p className="text-neutral-400 text-sm">Deviation</p>
              <p
                className={`text-4xl font-bold ${
                  result.deviation >= 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {result.deviation >= 0 ? "+" : ""}
                {result.deviation}
              </p>
            </div>
            <div className="p-4 bg-neutral-700 rounded-lg text-center">
              <p className="text-neutral-400 text-sm">Deviation %</p>
              <p
                className={`text-3xl font-bold ${
                  result.percentage >= 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {result.percentage >= 0 ? "+" : ""}
                {result.percentage}%
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
