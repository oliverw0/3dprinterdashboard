import Link from 'next/link';
import NavRight from './ui-elements/nav-right';

function Navbar() {
  return (
    <nav className="w-full bg-gray-800 p-4 text-white flex flex-row justify-between items-center">
      <ul className="flex gap-4">
        <li><Link href="/">Home</Link></li>
      </ul> 
        <NavRight />
    </nav>
  );
}

export default Navbar;