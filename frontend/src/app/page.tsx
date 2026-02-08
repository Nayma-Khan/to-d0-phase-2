// frontend/src/app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to TaskApp</h1>
      <p className="text-lg text-gray-600 mb-8">Your personal task management solution.</p>
      <div className="flex space-x-4">
        <Link href="/login" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
          Login
        </Link>
        <Link href="/signup" className="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium">
          Sign Up
        </Link>
      </div>
    </div>
  );
}
