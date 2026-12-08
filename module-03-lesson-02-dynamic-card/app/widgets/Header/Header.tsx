import Link from "next/link";

const Header = () => {
  return (
    <header className="flex gap-16 items-center w-full p-5 bg-green-300 rounded-xl">
      <span>Logo</span>
      <nav className="flex-1 flex gap-4">
        <Link href="/">Главная</Link>
        <Link href="/about">О нас</Link>
        <Link href="/catalog">Каталог</Link>
      </nav>
    </header>
  );
}

export default Header;
