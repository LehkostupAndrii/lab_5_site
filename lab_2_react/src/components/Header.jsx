function Header() {
  return (
    <header className="border-b-2 border-emerald-800 dark:border-emerald-500 pb-6 mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-widest text-emerald-800 dark:text-emerald-400 font-semibold mb-1">
          Резюме студента
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 dark:text-stone-50">
          Андрій Легкоступ
        </h1>
        <p className="text-stone-600 dark:text-stone-300 mt-1">
          Спеціальність 125 Кібербезпека та захист інформації
        </p>
      </div>

      <div className="text-sm text-stone-700 dark:text-stone-300 md:text-right space-y-1">
        <p>Львів, Україна</p>
        <p>
          <a
            href="mailto:andrii.lehkostup.kb.2024@lpnu.ua"
            className="text-emerald-800 dark:text-emerald-400 font-medium hover:underline focus:outline-none focus:underline"
          >
            andrii.lehkostup.kb.2024@lpnu.ua
          </a>
        </p>
      </div>
    </header>
  );
}

export default Header;