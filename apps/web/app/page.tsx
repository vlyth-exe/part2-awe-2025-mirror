import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

async function fetchUsers() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users`);
  if (!res.ok) {
    throw new Error('Failed to fetch users');
  }
  const data = await res.json();
  return data.data;
}

export default async function Home() {
  const users = await fetchUsers();
  return (
    <>
      <h1>Welcome to the AWE 2025 Application!</h1>
      <ul>{users.map((user: { id: Key; name: string;email: string; }) => (
        <li key={user.id}>{user.name} ({user.email})</li>
      ))}
      </ul>    
    </>
  );
}
