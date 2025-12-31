import Link from "next/link";

export default function Header() {
  const loggedIn = false; // Placeholder for authentication state

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold">
        Keyman Hotel
      </Link>
      <nav>
        {loggedIn ? (
          <>
            <Link href="/dashboard" className="mr-4">
              Dashboard
            </Link>
            <button>Logout</button>
          </>
        ) : (
          <>
            <Link href="/login" className="mr-4">
              Login
            </Link>
            <Link
              href="/booking"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Book Now
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
