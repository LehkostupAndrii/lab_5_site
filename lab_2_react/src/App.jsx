import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hour = new Date().getHours();
    const initialTheme = hour >= 7 && hour < 21 ? 'light' : 'dark';
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 dark:bg-stone-950 dark:text-stone-100 py-8 px-4 transition-colors">
      <div className="max-w-4xl mx-auto bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl shadow-sm p-6 md:p-10 transition-colors">
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={toggleTheme}
            className="text-xs px-3 py-1.5 rounded border border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100 cursor-pointer"
          >
            Тема: {theme === 'light' ? 'Денна' : 'Нічна'} (перемкнути)
          </button>
        </div>

        <Header />
        <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <About />
          <Experience />
        </main>
        <Reviews />
        <ContactForm />
        <Footer />
      </div>
    </div>
  );
}

export default App;