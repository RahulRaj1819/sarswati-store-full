'use client';
import { useEffect, useState } from 'react';
import { getProducts, getOrders } from '@/lib/api';

export default function Home() {
  const [stats, setStats] = useState({ products: 0, orders: 0 });

  useEffect(() => {
    async function fetchData() {
      try {
        const [products, orders] = await Promise.all([getProducts(), getOrders()]);
        setStats({ products: products.length, orders: orders.length });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    }
    fetchData();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-background">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <div className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          <img src="/logo.jpg" alt="Logo" className="h-12 w-12 mr-4 rounded-full" />
          <span className="flex items-center text-lg font-bold">
            Sarswati Pustak & Sports Bhandar
          </span>
        </div>
      </div>

      <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-4 lg:text-left">
        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Products: {stats.products}
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Manage your store inventory.
          </p>
        </div>

        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Orders: {stats.orders}
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            View and process customer orders.
          </p>
        </div>
      </div>
    </main>
  );
}
