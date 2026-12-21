import { CartIcon, SearchIcon, UserIcon } from "./icons";

export default function Header() {
  return (
    <header>
      <a href="/">
        <img src="/logo.svg" width="160" height="40" alt="Bean & Leaf" />
      </a>
      <div className="search">
        <input type="search" aria-label="Search" />
        <button type="button" aria-label="Search">
          <SearchIcon />
        </button>
      </div>
      <nav>
        <a href="/account" aria-label="Account">
          <UserIcon />
        </a>
        <a href="/cart" aria-label="Cart">
          <CartIcon />
        </a>
      </nav>
    </header>
  );
}
