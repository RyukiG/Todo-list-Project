import { Link } from "react-router-dom";

export function TodoHeader() {
  return (
    <header className="w-full bg-blue-500/25">
      <div className="mx-auto flex max-w-7xl justify-between flex-col items-center gap-5 px-4 py-4 lg:flex-row md:px-8">
        <div className="text-4xl">
          <h2>
            <span className="text-gray-500">Todo</span>List
          </h2>
        </div>
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/20 px-5 py-6 text-base text-center lg:flex-row md:gap-4 md:text-lg">
          <Link
            to="/"
            className="min-w-[160px] cursor-pointer rounded-lg bg-blue-400/25 px-3 py-3 text-blue-600 hover:text-blue-400"
          >
            Home
          </Link>
          <Link
            to="/Sobre"
            className="min-w-[160px] cursor-pointer rounded-lg bg-blue-400/25 px-3 py-3 text-blue-600 hover:text-blue-400"
          >
            Sobre
          </Link>
          <Link
            to="/Configuracoes"
            className="min-w-[160px] cursor-pointer rounded-lg bg-blue-400/25 px-2 py-3 text-blue-600 hover:text-blue-400"
          >
            Configurações
          </Link>
        </div>
        <Link
         to="/login"
         className="rounded-lg bg-blue-300/25 px-7 py-3 transition-transform duration-300 hover:scale-105">
          Login
        </Link>
      </div>
    </header>
  );
}
