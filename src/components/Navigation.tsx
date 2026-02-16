import { FaSearch, FaUserCircle } from "react-icons/fa";

const Navigation = () => {
  return (
    <nav className="p-4 px-16 flex justify-between border-b border-neutral-200 shadow-md">
      <div className="flex items-center gap-4 p-2 px-4 border rounded-full border-neutral-200 text-black max-w-6xl">
        <FaSearch />
        <input
          type="text"
          placeholder="Search..."
          className="outline-none w-full bg-transparent"
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <FaUserCircle className="text-2xl text-[#2e2e2e]" />
      </div>
    </nav>
  );
};

export default Navigation;
