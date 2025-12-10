import { db } from './db';
import { users } from './db/schema';

import Link from 'next/link';

export default async function Home() {
  
  return (
    <div className="p-4 flex flex-col items-center justify-center h-200 text-center">
      <h1>Welcome to the 3D Printer Farm</h1>
      <p>This is a platform for managing 3D printers and their jobs.</p>

      <div className="button-div flex flex-row gap-4 justify-center">
        <Link href="/login" className="button submit-button">Get Started</Link>
      </div>
    </div>
  );
}
