import { useEffect, useState } from 'react';

function Footer() {
  const [sysInfo, setSysInfo] = useState(null);

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform || navigator.userAgentData?.platform || 'unknown',
    };
    localStorage.setItem('reactSysInfo', JSON.stringify(info));
    const saved = JSON.parse(localStorage.getItem('reactSysInfo'));
    setSysInfo(saved);
  }, []);

  return (
    <footer className="mt-8 pt-4 border-t border-stone-200 dark:border-stone-700 text-xs text-stone-500 dark:text-stone-400 space-y-2">
      <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
        <p>Андрій Легкоступ, 2026</p>
        <p>Оформлено з використанням Tailwind CSS у межах лабораторної роботи №4</p>
      </div>
      {sysInfo && (
        <p className="break-words">
          Система: {sysInfo.platform} | Браузер: {sysInfo.userAgent}
        </p>
      )}
    </footer>
  );
}

export default Footer;