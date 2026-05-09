import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const navLink = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive ? "text-violet-400 font-medium" : "text-gray-400 hover:text-white"
    }`;

  return (
    <header className="bg-gray-950 border-b border-gray-800 px-6 py-0 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between h-14">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center text-white text-xs font-bold group-hover:bg-violet-500 transition-colors">
            M
          </span>
          <span className="text-white font-semibold text-sm tracking-tight">My App</span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-6">
          <NavLink to="/" end className={navLink}>Home</NavLink>
          <NavLink to="/recipes" className={navLink}>Recipes</NavLink>
          <NavLink to="/create" className={navLink}>Create Recipe</NavLink>
        </nav>

        {/* Auth buttons */}
        <div className="flex items-center gap-2">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `text-sm px-4 py-1.5 rounded-lg transition-colors font-medium ${
                isActive
                  ? "text-violet-400"
                  : "text-gray-400 hover:text-white"
              }`
            }
          >
            Log in
          </NavLink>
          <NavLink
            to="/register"
            className={({ isActive }) =>
              `text-sm px-4 py-1.5 rounded-lg font-medium transition-all ${
                isActive
                  ? "bg-violet-500 text-white"
                  : "bg-violet-700 hover:bg-violet-600 text-white"
              }`
            }
          >
            Sign up
          </NavLink>
        </div>

      </div>
    </header>
  );
};

export default Header;