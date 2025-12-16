import { Routes, Route, NavLink } from "react-router-dom";
import OffsetPagination from "./pages/OffsetPagination";
import CursorPagination from "./pages/CursorPagination";

export default function App() {
  return (
    <>
      <nav className="nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Offset Pagination
        </NavLink>
        <NavLink
          to="/cursor"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Cursor Pagination
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<OffsetPagination />} />
        <Route path="/cursor" element={<CursorPagination />} />
      </Routes>
    </>
  );
}
