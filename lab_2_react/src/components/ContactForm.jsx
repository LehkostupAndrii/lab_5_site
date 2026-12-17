import { useEffect, useState } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 rounded-lg max-w-md w-full p-6 shadow-lg">
        <h3 className="text-xl font-serif font-bold mb-4">Зворотний зв'язок</h3>

        <form
          action="https://formspree.io/f/mljnweop"
          method="POST"
          className="space-y-3"
        >
          <div>
            <label className="block text-sm font-medium mb-1">Ім'я</label>
            <input
              type="text"
              name="name"
              required
              className="w-full border border-stone-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full border border-stone-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Номер телефону</label>
            <input
              type="tel"
              name="phone"
              required
              className="w-full border border-stone-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Повідомлення</label>
            <textarea
              name="message"
              rows="3"
              required
              className="w-full border border-stone-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-sm border border-stone-300 rounded hover:bg-stone-100"
            >
              Закрити
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-emerald-800 text-white rounded hover:bg-emerald-900"
            >
              Надіслати
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;