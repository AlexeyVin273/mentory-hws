import Link from "next/link";

const Header = () => {
  return (
    <header className="flex flex-wrap items-center gap-x-12 gap-y-3 rounded-xl bg-green-300 px-5 py-4 text-green-950">
      <Link href="/" className="font-bold">Главная</Link>
      <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm sm:text-base">
        <Link href="/about">О нас</Link>
        <Link href="/catalog">Каталог</Link>
        <Link href="/live-catalog">Живой каталог</Link>
      </nav>
    </header>
  );
}

export default Header;
