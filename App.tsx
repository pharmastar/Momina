
import React, { useState, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { DrugProfile } from './components/DrugProfile';
import { Spinner } from './components/Spinner';
import { getDrugProfile } from './services/geminiService';
import type { DrugProfileData } from './types';

const App: React.FC = () => {
  const [drugName, setDrugName] = useState<string>('');
  const [drugProfile, setDrugProfile] = useState<DrugProfileData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [initialSearch, setInitialSearch] = useState<boolean>(true);

  const handleSearch = useCallback(async (query: string) => {
    if (!query) {
      setError('Please enter a drug name.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setDrugProfile(null);
    setInitialSearch(false);

    try {
      const profile = await getDrugProfile(query);
      setDrugProfile(profile);
      setDrugName(query);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch drug information. The drug may not be found or an API error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-brand-pink-50 text-gray-800 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-brand-pink-700 mb-2">Medico Web</h1>
          <p className="text-lg text-gray-600">
            Your AI-powered guide to comprehensive drug information.
          </p>
        </header>

        <div className="max-w-2xl mx-auto mb-12">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          {error && <p className="text-red-600 mt-2 text-center">{error}</p>}
        </div>

        {isLoading && <Spinner />}
        
        {!isLoading && !error && drugProfile && (
          <DrugProfile profile={drugProfile} drugName={drugName} />
        )}
        
        {initialSearch && !isLoading && (
            <div className="text-center max-w-2xl mx-auto mt-16 p-8 bg-white rounded-xl shadow-lg border border-brand-pink-100">
                <h2 className="text-2xl font-semibold text-brand-pink-700 mb-4">Welcome to Medico Web!</h2>
                <p className="text-gray-600">
                    Enter a generic or brand name of any drug in the search bar above to get a complete, AI-generated profile.
                    <br/>
                    For example, try searching for "Paracetamol" or "Aspirin".
                </p>
            </div>
        )}

      </main>
      <footer className="text-center py-4 mt-8">
        <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Medico Web. All information is for educational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;