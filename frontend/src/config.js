// Backend address. Running locally with `npm run dev` it uses your Python API on port 5000.
// The online demo is built with VITE_API_URL="" so it runs without a backend:
// products come from src/data/fallbackProducts.js and login, orders and tracking are saved in the browser.
export const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:5000').replace(/\/+$/, '');
export const apiEnabled = API_URL !== '';

export const loadDemoOrders = () => {
  try {
    return JSON.parse(localStorage.getItem('tg_demo_orders') || '[]');
  } catch {
    return [];
  }
};
export const saveDemoOrder = (order) => {
  try {
    localStorage.setItem('tg_demo_orders', JSON.stringify([order, ...loadDemoOrders()].slice(0, 20)));
  } catch {
    /* storage blocked – ignore */
  }
};
