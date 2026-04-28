import { NavLink } from "react-router-dom";

const base =
  "block px-4 py-2 rounded-full text-sm mb-2 transition hover:bg-black hover:text-white";

const AdminSidebar = () => (
  <aside className="w-full md:w-48 bg-white rounded-[32px] shadow-md p-4 h-fit">
    <h2 className="text-sm font-bold mb-4">مدیریت</h2>

    <NavLink
      to="/admin"
      end
      className={({ isActive }) =>
        `${base} ${isActive ? "bg-black text-white" : "text-black"}`
      }
    >
      داشبورد
    </NavLink>

    <NavLink
      to="/admin/products"
      className={({ isActive }) =>
        `${base} ${isActive ? "bg-black text-white" : "text-black"}`
      }
    >
      محصولات
    </NavLink>

    <NavLink
      to="/admin/orders"
      className={({ isActive }) =>
        `${base} ${isActive ? "bg-black text-white" : "text-black"}`
      }
    >
      سفارش‌ها
    </NavLink>

    <NavLink
      to="/admin/users"
      className={({ isActive }) =>
        `${base} ${isActive ? "bg-black text-white" : "text-black"}`
      }
    >
      کاربران
    </NavLink>
  </aside>
);

export default AdminSidebar;
