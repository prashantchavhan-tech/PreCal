export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-900 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">OpenClaw + Ollama</h1>
        
        <div className="bg-neutral-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold text-green-400">Status: Running</h2>
          
          <div className="space-y-2 text-neutral-300">
            <p><span className="text-white font-medium">Ollama:</span> http://127.0.0.1:11434</p>
            <p><span className="text-white font-medium">Model:</span> llama3.1 (4.9 GB)</p>
            <p><span className="text-white font-medium">Gateway:</span> ws://127.0.0.1:18789</p>
          </div>

          <div className="pt-4 border-t border-neutral-700">
            <p className="text-neutral-400 mb-3">Quick Actions:</p>
            <div className="flex flex-col gap-2">
              <a 
                href="http://127.0.0.1:18789/__openclaw__/canvas/" 
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
              >
                Open Canvas UI
              </a>
              <a 
                href="http://127.0.0.1:18791/" 
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
              >
                Browser Control
              </a>
            </div>
          </div>
        </div>

        <p className="text-neutral-500 text-center mt-8 text-sm">
          Use the links above to interact with your local AI agent
        </p>
      </div>
    </main>
  );
}
