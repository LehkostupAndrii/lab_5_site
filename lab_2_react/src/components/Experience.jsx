function Experience() {
  return (
    <section className="bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg p-6">
      <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50 mb-3 pb-2 border-b border-stone-200 dark:border-stone-700">
        Досвід та навички
      </h2>
      <p className="text-stone-700 dark:text-stone-300 mb-4 leading-relaxed">
        Практичний досвід формується під час виконання лабораторних робіт та навчальних
        проєктів з веброзробки і захисту інформації.
      </p>
      <ul className="flex flex-wrap gap-2">
        <li className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-600 text-stone-800 dark:text-stone-200 text-sm px-3 py-1.5 rounded hover:border-emerald-700 dark:hover:border-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors">
          HTML5 та семантична розмітка
        </li>
        <li className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-600 text-stone-800 dark:text-stone-200 text-sm px-3 py-1.5 rounded hover:border-emerald-700 dark:hover:border-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors">
          CSS3 та Tailwind CSS
        </li>
        <li className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-600 text-stone-800 dark:text-stone-200 text-sm px-3 py-1.5 rounded hover:border-emerald-700 dark:hover:border-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors">
          React (компоненти)
        </li>
        <li className="bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-600 text-stone-800 dark:text-stone-200 text-sm px-3 py-1.5 rounded hover:border-emerald-700 dark:hover:border-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors">
          Git та GitHub
        </li>
      </ul>
    </section>
  );
}

export default Experience;