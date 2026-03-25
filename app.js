const { useState, useEffect, useMemo } = React;

const IconAlertCircle = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>);
const IconSearch = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);
const IconWrench = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>);

const BRANDS = [
  'LG', 'Samsung', 'Daikin', 'Mitsubishi Electric', 
  'Midea', 'Gree', 'Carrier', 'Toshiba', 
  'Panasonic', 'Haier', 'Hitachi', 'Fujitsu'
];

function App() {
  const [selectedBrand, setSelectedBrand] = useState('LG');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [activeResult, setActiveResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    // Last 5 searches unique history update
    const newHistory = [query, ...searchHistory.filter(q => q.toLowerCase() !== query.toLowerCase())].slice(0, 5);
    setSearchHistory(newHistory);

    const result = window.errorCodesData.find(
      (item) => item.brand === selectedBrand && item.errorCode.toLowerCase() === query.toLowerCase()
    );

    if (result) {
      setActiveResult(result);
      setNotFound(false);
    } else {
      setActiveResult(null);
      setNotFound(true);
    }
  };

  const selectHistoryItem = (item) => {
    setSearchQuery(item);
    const result = window.errorCodesData.find(
      (data) => data.brand === selectedBrand && data.errorCode.toLowerCase() === item.toLowerCase()
    );
    if (result) {
      setActiveResult(result);
      setNotFound(false);
    } else {
      setActiveResult(null);
      setNotFound(true);
    }
  };

  useEffect(() => {
    setSearchQuery('');
    setActiveResult(null);
    setNotFound(false);
  }, [selectedBrand]);

  const severityColors = {
    minor: 'bg-green-500/10 text-green-400 border-green-500/20',
    moderate: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    critical: 'bg-red-500/10 text-red-400 border-red-500/20'
  };

  return (
    <div className="max-w-4xl mx-auto p-6 min-h-screen flex flex-col pt-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-2 flex justify-center items-center gap-3">
          <IconWrench /> CoolFix
        </h1>
        <p className="text-slate-400 text-lg">Industrial AC Diagnostic Terminal</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-grow">
        <div className="md:col-span-1 space-y-8">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-slate-500 font-semibold mb-3">Target Platform</h2>
            <div className="grid grid-cols-2 gap-2">
              {BRANDS.map(brand => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`py-2 px-3 text-sm rounded-md transition-all border ${selectedBrand === brand ? 'bg-cyanAccent/10 border-cyanAccent text-cyanAccent shadow-[0_0_15px_rgba(0,212,255,0.2)]' : 'bg-bgCard border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSearch}>
            <h2 className="text-sm uppercase tracking-widest text-slate-500 font-semibold mb-3">Diagnostic Code</h2>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. E1, CH05..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value.toUpperCase())}
                className="w-full bg-bgCard border border-slate-700 rounded-md py-3 pl-4 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-cyanAccent focus:ring-1 focus:ring-cyanAccent mono uppercase uppercase"
              />
              <button type="submit" className="absolute right-2 top-2 bottom-2 bg-cyanAccent text-bgDark p-2 rounded hover:bg-white transition-colors">
                <IconSearch />
              </button>
            </div>
          </form>

          {searchHistory.length > 0 && (
            <div>
              <h2 className="text-sm uppercase tracking-widest text-slate-500 font-semibold mb-3">Recent Queries</h2>
              <div className="flex flex-wrap gap-2">
                {searchHistory.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectHistoryItem(item)}
                    className="bg-bgCard border border-slate-700 hover:border-cyanAccent text-slate-300 px-3 py-1 rounded-full text-sm mono transition-colors uppercase"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="md:col-span-2">
          <h2 className="text-sm uppercase tracking-widest text-slate-500 font-semibold mb-3">Diagnostic Result</h2>
          
          {!activeResult && !notFound && (
            <div className="bg-bgCard border border-slate-800 rounded-xl p-12 text-center text-slate-500 flex flex-col items-center">
              <IconAlertCircle />
              <p className="mt-4">Select a brand and enter an error code to begin diagnostics.</p>
            </div>
          )}

          {notFound && (
            <div className="bg-bgCard border border-slate-700 rounded-xl p-8 text-center animate-fade-in shadow-lg">
              <div className="inline-flex items-center justify-center p-4 bg-slate-800 rounded-full text-slate-400 mb-4">
                <IconAlertCircle />
              </div>
              <h3 className="text-xl font-bold mb-2">Code Not Recognized</h3>
              <p className="text-slate-400 mb-4">
                The error code <span className="mono text-white tracking-widest">{searchQuery}</span> was not found in our database for <span className="text-white font-medium">{selectedBrand}</span>.
              </p>
              <p className="text-sm text-slate-500">
                Please double-check the code or consult the {selectedBrand} official support documentation.
              </p>
            </div>
          )}

          {activeResult && (
            <div className="bg-bgCard border border-slate-700 rounded-xl overflow-hidden animate-fade-in shadow-lg relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-cyanAccent"></div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-slate-400 text-sm font-medium">{activeResult.brand}</span>
                    <h3 className="text-4xl font-bold mono text-cyanAccent mt-1 flex items-center gap-3 tracking-widest">
                      {activeResult.errorCode.toUpperCase()}
                    </h3>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${severityColors[activeResult.severity]}`}>
                    {activeResult.severity}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-xl font-semibold mb-2">{activeResult.problemTitle}</h4>
                  <p className="text-slate-300 leading-relaxed bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                    {activeResult.problemDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm uppercase tracking-widest text-slate-500 font-semibold mb-3 flex items-center gap-2">
                    Recommended Actions
                  </h4>
                  <ul className="space-y-3">
                    {activeResult.solutionSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-300">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-xs font-mono text-cyanAccent mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-slate-800/80 px-8 py-4 border-t border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    {activeResult.requiresTechnician ? (
                      <>
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                      </>
                    ) : (
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    )}
                  </span>
                  <span className={`text-sm font-medium ${activeResult.requiresTechnician ? 'text-red-400' : 'text-green-400'}`}>
                    {activeResult.requiresTechnician ? 'Professional Technician Required' : 'DIY Fix is Possible'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <footer className="mt-12 text-center text-slate-500 text-sm border-t border-slate-800 pt-6">
        <p>CoolFix Database v1.0 • For reference only.</p>
      </footer>

      <style type="text/css" dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
      `}} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
