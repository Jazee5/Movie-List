import { Film } from "lucide-react";

function Header() {
  return (
    <header className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-6 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3">
        <Film className="w-8 h-8 text-white drop-shadow-md" />
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
          🎬 Movie List App
        </h1>
      </div>
    </header>
  );
}

export default Header;
