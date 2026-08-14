import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, PackageCheck, AlertTriangle, XCircle, Package, 
  Sparkles, X, Tag, DollarSign, Layers, Cpu, Tv, Headphones, Box 
} from 'lucide-react';
import DataTable from '../components/DataTable';
import { initialProducts } from '../data/products';
import { getStorageData, setStorageData } from '../utils/storage';

const CATEGORIES = [
  { id: 'Electronics', label: 'Electronics', icon: Cpu },
  { id: 'Displays', label: 'Displays', icon: Tv },
  { id: 'Audio', label: 'Audio', icon: Headphones },
  { id: 'Accessories', label: 'Accessories', icon: Box }
];

const Products = () => {
  const [products, setProducts] = useState(() => getStorageData('products', initialProducts));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Electronics',
    price: '',
    stock: '',
    status: 'In Stock'
  });

  // Sync state changes to LocalStorage
  useEffect(() => {
    setStorageData('products', products);
  }, [products]);

  // Open Modal for Create or Edit
  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        stock: product.stock,
        status: product.status
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: '', category: 'Electronics', price: '', stock: '', status: 'In Stock' });
    }
    setIsModalOpen(true);
  };

  // Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  // Automatic Stock Status Helper
  const calculateStatus = (stock) => {
    const qty = Number(stock);
    if (qty <= 0) return 'Out of Stock';
    if (qty <= 15) return 'Low Stock';
    return 'In Stock';
  };

  // Live status calculated based on current stock input
  const currentCalculatedStatus = calculateStatus(formData.stock);

  // Handle Form Submit (Add or Edit)
  const handleSubmit = (e) => {
    e.preventDefault();
    const stockQty = Number(formData.stock);
    const computedStatus = calculateStatus(stockQty);

    if (editingProduct) {
      setProducts(prev =>
        prev.map(p =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: formData.name,
                category: formData.category,
                price: parseFloat(formData.price),
                stock: stockQty,
                status: computedStatus
              }
            : p
        )
      );
    } else {
      const newProduct = {
        id: Date.now(),
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: stockQty,
        status: computedStatus
      };
      setProducts(prev => [newProduct, ...prev]);
    }
    handleCloseModal();
  };

  // Handle Delete Product
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  // Table Columns Definition
  const columns = [
    {
      header: 'Product Name',
      key: 'name',
      sortable: true,
      render: (value) => (
        <span className="font-bold text-slate-800 dark:text-slate-100 text-xs">
          {value}
        </span>
      )
    },
    {
      header: 'Category',
      key: 'category',
      sortable: true,
      render: (value) => (
        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-cyan-300 border border-slate-200 dark:border-cyan-500/20">
          {value}
        </span>
      )
    },
    {
      header: 'Price',
      key: 'price',
      sortable: true,
      render: (value) => (
        <span className="font-mono font-extrabold text-slate-900 dark:text-emerald-400 text-xs">
          ${Number(value).toFixed(2)}
        </span>
      )
    },
    {
      header: 'Stock Level',
      key: 'stock',
      sortable: true,
      render: (value) => (
        <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
          {value} <span className="text-[10px] text-slate-400 font-normal">units</span>
        </span>
      )
    },
    {
      header: 'Status',
      key: 'status',
      sortable: true,
      render: (value) => {
        const config = {
          'In Stock': {
            style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
            icon: PackageCheck
          },
          'Low Stock': {
            style: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
            icon: AlertTriangle
          },
          'Out of Stock': {
            style: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
            icon: XCircle
          }
        }[value] || { style: '', icon: PackageCheck };

        const IconComponent = config.icon;

        return (
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-black uppercase tracking-wider ${config.style}`}>
            <IconComponent className="w-3.5 h-3.5" />
            {value}
          </span>
        );
      }
    },
    {
      header: 'Actions',
      key: 'actions',
      sortable: false,
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleOpenModal(row)}
            className="p-2 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/30 transition-all duration-200"
            title="Edit Product"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(row.id)}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 transition-all duration-200"
            title="Delete Product"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-slate-200/80 dark:border-cyan-500/20">
        <div>
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-indigo-600 dark:text-cyan-400" />
            <h1 className="text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-500 bg-clip-text text-transparent">
              Product Inventory
            </h1>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/70 mt-1">
            Manage catalog items, pricing structures, and stock allocations.
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs uppercase tracking-wider px-4 py-3 rounded-2xl shadow-lg shadow-cyan-500/20 active:scale-95 transition-all duration-200"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          Add Product
        </button>
      </div>

      {/* Main Table */}
      <DataTable columns={columns} data={products} searchPlaceholder="Search products by name or category..." />

      {/* High-Tech Custom Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          
          <div className="relative w-full max-w-lg bg-slate-900 border border-cyan-500/30 rounded-3xl shadow-2xl shadow-cyan-500/10 p-6 space-y-5 overflow-hidden">
            
            {/* Ambient Backlight Glow */}
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-base font-black tracking-wider uppercase text-slate-100">
                    {editingProduct ? 'Update Product Spec' : 'Register New Item'}
                  </h3>
                  <p className="text-[11px] text-cyan-400/70 font-semibold">
                    Configure catalog entry details below
                  </p>
                </div>
              </div>

              <button
                onClick={handleCloseModal}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              
              {/* Product Title Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                  Product Name
                </label>
                <div className="relative group">
                  <Tag className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-sans"
                    placeholder="e.g. Quantum Neural Processor"
                  />
                </div>
              </div>

              {/* Category Selection Grid Buttons */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                  Select Category
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => {
                    const CatIcon = cat.icon;
                    const isSelected = formData.category === cat.id;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, category: cat.id })}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all duration-200 ${
                          isSelected
                            ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-md shadow-cyan-500/10'
                            : 'bg-slate-800/50 border-slate-700/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        }`}
                      >
                        <CatIcon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price & Stock Grid */}
              <div className="grid grid-cols-2 gap-3">
                
                {/* Price */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                    Price ($)
                  </label>
                  <div className="relative group">
                    <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
                      placeholder="299.99"
                    />
                  </div>
                </div>

                {/* Stock Quantity */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                    Stock Units
                  </label>
                  <div className="relative group">
                    <Layers className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                    <input
                      type="number"
                      required
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
                      placeholder="50"
                    />
                  </div>
                </div>
              </div>

              {/* Auto Status Preview */}
              <div className="p-3 bg-slate-800/40 border border-slate-800 rounded-xl flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">Calculated Stock Status:</span>
                <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-lg border ${
                  currentCalculatedStatus === 'In Stock' 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                    : currentCalculatedStatus === 'Low Stock'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}>
                  {currentCalculatedStatus}
                </span>
              </div>

              {/* Form Action Buttons */}
              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-black bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 rounded-xl uppercase tracking-wider shadow-lg shadow-cyan-500/20 active:scale-95 transition-all duration-200"
                >
                  {editingProduct ? 'Commit Changes' : 'Save Product'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Products;