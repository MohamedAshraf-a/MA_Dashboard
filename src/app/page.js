"use client";

import { useState, useEffect } from "react";
import DashboardHeader from "../components/DashboardHeader";
import DashboardControls from "../components/DashboardControls";
import UsersTable from "../components/UsersTable";
import AddUserModal from "../components/AddUserModal";
import UserDetailsModal from "../components/UserDetailsModal";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Pagination from "../components/Pagination";
import { useTheme } from "../hooks/useTheme";
import { fetchUsers, addUser } from "../services/api";

export default function DashboardPage() {
  const { dark } = useTheme();
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  // Load users on mount
  useEffect(() => {
    let mounted = true;
    async function loadUsers() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchUsers();
        if (mounted) {
          setUsers(data);
          setFiltered(data);
        }
      } catch (err) {
        if (mounted) setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadUsers();
    return () => { mounted = false; };
  }, []);

  // Filter users with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      const q = query.toLowerCase();
      setFiltered(users.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      ));
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, users]);

  // Adjust page if pageSize changes
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  useEffect(() => {
    setPage(prev => Math.min(prev, totalPages));
  }, [pageSize, totalPages]);

  // Handle adding a new user
  async function handleAddUser(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const newUser = {
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      website: form.get("website"),
      company: { name: form.get("company") },
    };
    try {
      setLoading(true);
      const created = await addUser(newUser);
      setUsers(prev => [created, ...prev]);
      setShowAdd(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const start = (page - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${dark ? "bg-gray-900 text-gray-200" : "bg-dashboard text-gray-800"}`}>
      <div className="max-w-6xl mx-auto p-6">

        {/* Header مع زر Add User */}
        <DashboardHeader onAdd={() => setShowAdd(true)} dark={dark} />

        {/* Controls: بحث + تغيير pageSize */}
        <DashboardControls
          query={query}
          setQuery={setQuery}
          pageSize={pageSize}
          setPageSize={setPageSize}
          dark={dark}
        />

        {/* Loader & Error */}
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}

        {/* Users Table */}
        {!loading && !error && (
          <UsersTable users={pageItems} onSelect={setSelectedUser} dark={dark} />
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm opacity-70">
            Showing {Math.min(total, start + 1)} - {Math.min(total, start + pageSize)} of {total}
          </div>
          <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        </div>

        {/* Modals */}
        <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} dark={dark} />
        <AddUserModal show={showAdd} onClose={() => setShowAdd(false)} onAdd={handleAddUser} dark={dark} />

      </div>
    </div>
  );
}
