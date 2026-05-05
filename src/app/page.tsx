"use client";

import { useEffect, useState } from "react";
import { getUsers } from "./lib/actions/users";

export default function Home() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then((data) => {
      if (data.error) {
        return console.log(data.error);
      }
      setUsers(data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Users</h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user: any) => (
            <div
              //key={user.id}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200 transition-transform hover:scale-105"
            >
              <p className="text-gray-600">{user.id}</p>
              <h2 className="text-xl font-semibold text-gray-700">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-gray-600">{user.phone}</p>
              <p className="text-gray-600">{user.company.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
