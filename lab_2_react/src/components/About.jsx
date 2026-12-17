function About() {
  return (
    <section className="bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg p-6">
      <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50 mb-3 pb-2 border-b border-stone-200 dark:border-stone-700">
        Про себе та освіта
      </h2>
      <p className="text-stone-700 dark:text-stone-300 leading-relaxed mb-4">
        Навчаюся на кафедрі захисту інформації та опановую вебтехнології, роботу з
        системами контролю версій і базові принципи мережевої безпеки.
      </p>
      <div className="border-l-2 border-emerald-800 dark:border-emerald-500 pl-3">
        <p className="font-semibold text-stone-900 dark:text-stone-100">
          Національний університет «Львівська політехніка»
        </p>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          ІКТА, кафедра ЗІ
        </p>
      </div>
    </section>
  );
}

export default About;