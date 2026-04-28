import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

const AdminUsers = () => {
  const { user: currentUser, isAdmin } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState(null);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/users");
      setUsers(data);
    } catch {
      setError("خطا در دریافت کاربران");
    } finally {
      setLoading(false);
    }
  };

  const updateRole = async (id, role) => {
    if (id === currentUser._id || id === currentUser.id) {
      return alert("نمی‌توانید نقش خودتان را تغییر دهید");
    }

    try {
      setUpdatingId(id);
      await api.put(`/users/${id}/role`, { role });
      await loadUsers();
    } catch {
      alert("خطا در تغییر نقش کاربر");
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    if (isAdmin) loadUsers();
  }, [isAdmin]);

  if (!isAdmin) {
    return <p className="text-red-500">دسترسی غیرمجاز</p>;
  }

  if (loading) return <p>در حال بارگذاری کاربران...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">مدیریت کاربران</h1>

      {users.length === 0 ? (
        <p className="text-gray-500 text-sm">هیچ کاربری وجود ندارد.</p>
      ) : (
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-white rounded-2xl border shadow p-4 flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold text-sm">{user.name}</h2>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>

              <select
                value={user.role}
                disabled={
                  updatingId === user._id ||
                  user._id === currentUser._id ||
                  user._id === currentUser.id
                }
                onChange={(e) => updateRole(user._id, e.target.value)}
                className="border rounded-xl px-3 py-1 text-sm disabled:opacity-50"
              >
                <option value="user">کاربر</option>
                <option value="admin">ادمین</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
