'use client';

import { useEffect, useState } from 'react';
import { getProducts } from '@/lib/api';
import Link from 'next/link';

export default function ProductsPage() {
    const [products, setProducts] = useState<any[]>([]);

    useEffect(() => {
        getProducts().then(setProducts).catch(console.error);
    }, []);

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Products</h1>
                <Link href="/products/new" className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90">
                    Add Product
                </Link>
            </div>

            <div className="bg-card rounded-lg border shadow-sm">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground uppercase">
                        <tr>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Price</th>
                            <th className="px-6 py-3">Stock</th>
                            <th className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id} className="border-b hover:bg-muted/50">
                                <td className="px-6 py-4 font-medium">{product.name}</td>
                                <td className="px-6 py-4">${Number(product.price).toFixed(2)}</td>
                                <td className="px-6 py-4">{product.stockCount}</td>
                                <td className="px-6 py-4">
                                    <button className="text-blue-600 hover:underline mr-4">Edit</button>
                                    <button className="text-red-600 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
