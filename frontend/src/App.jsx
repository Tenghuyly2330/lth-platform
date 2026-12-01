
function App() {

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-400">
          DevOps Dashboard
        </h1>

        <p className="mt-3 text-slate-400">
          My first frontend project with DevOps.
        </p>

        <div className="grid md:grid-cols-3 gap-5 mt-10">
          <div className="bg-slate-800 p-6 rounded-xl">
            <h2 className="text-xl font-bold">React</h2>
            <p className="text-green-400 mt-3">Development</p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h2 className="text-xl font-bold">Docker</h2>
            <p className="text-yellow-400 mt-3">Containerization</p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h2 className="text-xl font-bold">Kubernetes</h2>
            <p className="text-blue-400 mt-3">Deployment</p>
          </div>
        </div>

        <div className="mt-10 bg-slate-800 p-6 rounded-xl">
          <h2 className="text-xl font-bold">Deployment Status</h2>

          <p className="text-green-400 mt-3">Application is running locally!</p>
        </div>
      </div>
    </div>
  );
}

export default App;
