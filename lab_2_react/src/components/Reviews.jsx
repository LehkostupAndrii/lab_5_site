import { useEffect, useState } from 'react';

function Reviews() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/15/comments')
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className="mt-6 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg p-6">
      <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50 mb-4 pb-2 border-b border-stone-200 dark:border-stone-700">
        Відгуки
      </h2>

      {loading && (
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Завантаження відгуків...
        </p>
      )}

      {!loading && (
        <div className="space-y-3">
          {comments.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded p-4"
            >
              <p className="font-semibold text-stone-900 dark:text-stone-100 text-sm">
                {item.name}
              </p>
              <p className="text-xs text-emerald-800 dark:text-emerald-400 mb-2">
                {item.email}
              </p>
              <p className="text-sm text-stone-700 dark:text-stone-300">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Reviews;