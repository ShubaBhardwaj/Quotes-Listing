import React, { useEffect } from 'react';
import Card from './components/Card';


function App() {

  const [quotes, setQuotes] = React.useState([]);
  const [page, setPage] = React.useState(1);

  useEffect(() => {
    const fetchQuotes = async () => {
      const url = `https://api.freeapi.app/api/v1/public/quotes?page=${page}`;
      const options = {method: 'GET', headers: {accept: 'application/json'}};

    try {
      const response = await fetch(url, options);
      const fetch_data = await response.json();
      const fetch_quotes = fetch_data.data.data;
      setQuotes(fetch_quotes);
      console.log(fetch_quotes)
    } catch (error) {
      console.error(error);
    }
    }
    fetchQuotes();
  }, [page]);

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="max-w-7xl mx-auto relative pt-12 md:pt-0">
        <div className="absolute top-0 right-0 flex items-center gap-3">
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md transition text-slate-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:text-indigo-600 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            Previous
          </button>
          <span className="text-slate-500 font-medium px-2">Page {page}</span>
          <button 
            onClick={() => setPage(p => Math.min(30, p + 1))}
            disabled={page === 30}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-sm hover:shadow-md transition hover:bg-indigo-700 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-indigo-600"
          >
            Next
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>

        <header className="text-center mb-16 pt-8 md:pt-0">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Daily <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Inspiration</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
            Discover profound thoughts and perspectives from some of the greatest minds in history. Let these words guide and inspire you.
          </p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quotes.map((quote) => (
            <div key={quote._id} className="h-full">
              <Card 
                content={quote.content}
                author={quote.author}
                authorSlug={quote.authorSlug}
                tags={quote.tags}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
