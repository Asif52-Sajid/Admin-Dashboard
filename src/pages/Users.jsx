import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, ShieldCheck, UserCheck, UserX, Users as UsersIcon, 
  Sparkles, X, User, Mail, Shield, Activity, Eye, Edit3
} from 'lucide-react';
import DataTable from '../components/DataTable';
import { initialUsers } from '../data/users';
import { getStorageData, setStorageData } from '../utils/storage';

const ROLES = [
  { id: 'Admin', label: 'Admin', icon: ShieldCheck, color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
  { id: 'Editor', label: 'Editor', icon: Edit3, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
  { id: 'Viewer', label: 'Viewer', icon: Eye, color: 'text-slate-400 border-slate-700 bg-slate-800/50' }
];

const Users = () => {
  const [users, setUsers] = useState(() => getStorageData('users', initialUsers));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Viewer',
    status: 'Active'
  });

  // Sync state changes to LocalStorage
  useEffect(() => {
    setStorageData('users', users);
  }, [users]);

  // Open Modal for Create or Edit
  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      });
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', role: 'Viewer', status: 'Active' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  // Toggle user status directly from table
  const toggleUserStatus = (id) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === id
          ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' }
          : u
      )
    );
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingUser) {
      setUsers(prev =>
        prev.map(u =>
          u.id === editingUser.id
            ? {
                ...u,
                name: formData.name,
                email: formData.email,
                role: formData.role,
                status: formData.status
              }
            : u
        )
      );
    } else {
      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        role: formData.role,
        status: formData.status,
        joined: new Date().toISOString().split('T')[0]
      };
      setUsers(prev => [newUser, ...prev]);
    }
    handleCloseModal();
  };

  // Delete User
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this user account?')) {
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  // Table Columns Definition
  const columns = [
    {
      header: 'User Account',
      key: 'name',
      sortable: true,
      render: (value, row) => {
        const initials = value.split(' ').map(n => n[0]).join('');
        return (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-300 font-mono font-bold flex items-center justify-center text-xs shadow-sm">
              {initials}
            </div>
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-100 text-xs">{value}</p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{row.email}</p>
            </div>
          </div>
        );
      }
    },
    {
      header: 'Role Tag',
      key: 'role',
      sortable: true,
      render: (value) => {
        const roleColors = {
          Admin: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
          Editor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
          Viewer: 'bg-slate-800 text-slate-400 border-slate-700'
        };
        return (
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-black uppercase tracking-wider ${roleColors[value] || ''}`}>
            {value === 'Admin' && <ShieldCheck className="w-3.5 h-3.5" />}
            {value}
          </span>
        );
      }
    },
    {
      header: 'Status',
      key: 'status',
      sortable: true,
      render: (value, row) => (
        <button
          type="button"
          onClick={() => toggleUserStatus(row.id)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-black uppercase tracking-wider transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
            value === 'Active'
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-emerald-500/10'
              : 'bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-rose-500/10'
          }`}
          title="Click to toggle status"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${value === 'Active' ? 'bg-emerald-400' : 'bg-rose-400'} animate-pulse`} />
          {value === 'Active' ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
          {value}
        </button>
      )
    },
    {
      header: 'Joined Date',
      key: 'joined',
      sortable: true,
      render: (value) => (
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {value}
        </span>
      )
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
            title="Edit User"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(row.id)}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 transition-all duration-200"
            title="Delete User"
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
            <UsersIcon className="w-6 h-6 text-indigo-600 dark:text-cyan-400" />
            <h1 className="text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-500 bg-clip-text text-transparent">
              Identity Management
            </h1>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/70 mt-1">
            Manage personnel access controls, account roles, and active permissions.
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs uppercase tracking-wider px-4 py-3 rounded-2xl shadow-lg shadow-cyan-500/20 active:scale-95 transition-all duration-200"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          Add User
        </button>
      </div>

      {/* Main Table */}
      <DataTable columns={columns} data={users} searchPlaceholder="Search users by name or email..." />

      {/* Cyberpunk Custom Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          
          <div className="relative w-full max-w-lg bg-slate-900 border border-cyan-500/30 rounded-3xl shadow-2xl shadow-cyan-500/10 p-6 space-y-5 overflow-hidden">
            
            {/* Ambient Backlight Glow */}
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-base font-black tracking-wider uppercase text-slate-100">
                    {editingUser ? 'Update Account Specs' : 'Register New Identity'}
                  </h3>
                  <p className="text-[11px] text-cyan-400/70 font-semibold">
                    Configure personnel access privileges below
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
              
              {/* Full Name Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                  Full Name
                </label>
                <div className="relative group">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-sans"
                    placeholder="e.g. Sarah Connor"
                  />
                </div>
              </div>

              {/* Email Address Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                  Identity Email
                </label>
                <div className="relative group">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
                    placeholder="s.connor@apex.io"
                  />
                </div>
              </div>

              {/* Role Selection Grid Buttons */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                  Assign Privilege Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {ROLES.map((roleItem) => {
                    const RoleIcon = roleItem.icon;
                    const isSelected = formData.role === roleItem.id;

                    return (
                      <button
                        key={roleItem.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, role: roleItem.id })}
                        className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all duration-200 ${
                          isSelected
                            ? `${roleItem.color} border-cyan-500 shadow-md shadow-cyan-500/10`
                            : 'bg-slate-800/50 border-slate-700/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        }`}
                      >
                        <RoleIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                        <span>{roleItem.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Status Toggle Switch */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                  Account Status State
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: 'Active' })}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                      formData.status === 'Active'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500 shadow-md shadow-emerald-500/10'
                        : 'bg-slate-800/50 border-slate-700/80 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    Active
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: 'Inactive' })}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                      formData.status === 'Inactive'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500 shadow-md shadow-rose-500/10'
                        : 'bg-slate-800/50 border-slate-700/80 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <UserX className="w-4 h-4" />
                    Inactive
                  </button>
                </div>
              </div>

              {/* Actions Bar */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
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
                  {editingUser ? 'Commit Changes' : 'Create Account'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Users;