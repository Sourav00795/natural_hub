import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Edit2, Package, ShoppingCart, Users } from 'lucide-react';

export default function Admin() {
  const { user } = useSelector((state: RootState) => state.app);
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: 0,
    category: 'Adaptogens',
    benefit: '',
    description: '',
    image: '',
    stock: 100
  });

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
    }
    fetchProducts();
  }, [user, navigate]);

  const fetchProducts = async () => {
    const querySnapshot = await getDocs(collection(db, 'products'));
    setProducts(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'products'), {
        ...newProduct,
        createdAt: new Date(),
        rating: 5,
        reviewsCount: 0
      });
      setIsAdding(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteDoc(doc(db, 'products', id));
      fetchProducts();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl">Admin Dashboard</h1>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-forest text-beige px-6 py-3 rounded-full font-bold flex items-center"
        >
          <Plus size={20} className="mr-2" /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-forest/5 flex items-center space-x-6">
          <div className="w-16 h-16 bg-beige rounded-2xl flex items-center justify-center text-gold">
            <Package size={32} />
          </div>
          <div>
            <div className="text-3xl font-bold">{products.length}</div>
            <div className="text-xs uppercase tracking-widest text-forest/40 font-bold">Total Products</div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-forest/5 flex items-center space-x-6">
          <div className="w-16 h-16 bg-beige rounded-2xl flex items-center justify-center text-gold">
            <ShoppingCart size={32} />
          </div>
          <div>
            <div className="text-3xl font-bold">128</div>
            <div className="text-xs uppercase tracking-widest text-forest/40 font-bold">Total Orders</div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-forest/5 flex items-center space-x-6">
          <div className="w-16 h-16 bg-beige rounded-2xl flex items-center justify-center text-gold">
            <Users size={32} />
          </div>
          <div>
            <div className="text-3xl font-bold">452</div>
            <div className="text-xs uppercase tracking-widest text-forest/40 font-bold">Customers</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-forest/5 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-beige/50 border-b border-forest/5">
            <tr>
              <th className="px-8 py-4 text-xs uppercase tracking-widest font-bold text-forest/40">Product</th>
              <th className="px-8 py-4 text-xs uppercase tracking-widest font-bold text-forest/40">Category</th>
              <th className="px-8 py-4 text-xs uppercase tracking-widest font-bold text-forest/40">Price</th>
              <th className="px-8 py-4 text-xs uppercase tracking-widest font-bold text-forest/40">Stock</th>
              <th className="px-8 py-4 text-xs uppercase tracking-widest font-bold text-forest/40 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/5">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-beige/20 transition-colors">
                <td className="px-8 py-4">
                  <div className="flex items-center space-x-4">
                    <img src={product.image} className="w-10 h-10 rounded-lg object-cover" alt="" />
                    <span className="font-bold">{product.name}</span>
                  </div>
                </td>
                <td className="px-8 py-4 text-sm text-forest/60">{product.category}</td>
                <td className="px-8 py-4 font-bold">${product.price}</td>
                <td className="px-8 py-4 text-sm">{product.stock}</td>
                <td className="px-8 py-4 text-right">
                  <div className="flex justify-end space-x-2">
                    <button className="p-2 text-forest/40 hover:text-gold transition-colors"><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(product.id)} className="p-2 text-forest/40 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-forest/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-2xl rounded-3xl p-10 max-h-[90vh] overflow-y-auto">
            <h2 className="text-3xl mb-8">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-widest text-forest/60 mb-2 block">Product Name</label>
                <input type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-beige/50 border border-forest/10 rounded-xl py-3 px-4" required />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-forest/60 mb-2 block">Price ($)</label>
                <input type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} className="w-full bg-beige/50 border border-forest/10 rounded-xl py-3 px-4" required />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-forest/60 mb-2 block">Category</label>
                <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full bg-beige/50 border border-forest/10 rounded-xl py-3 px-4">
                  <option>Adaptogens</option>
                  <option>Superfoods</option>
                  <option>Herbal</option>
                  <option>Teas</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-widest text-forest/60 mb-2 block">Image URL</label>
                <input type="text" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} className="w-full bg-beige/50 border border-forest/10 rounded-xl py-3 px-4" required />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-widest text-forest/60 mb-2 block">Description</label>
                <textarea value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full bg-beige/50 border border-forest/10 rounded-xl py-3 px-4 h-32" required />
              </div>
              <div className="md:col-span-2 flex justify-end space-x-4 mt-4">
                <button type="button" onClick={() => setIsAdding(false)} className="px-8 py-3 rounded-full font-bold text-forest/60">Cancel</button>
                <button type="submit" className="bg-forest text-beige px-8 py-3 rounded-full font-bold">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
