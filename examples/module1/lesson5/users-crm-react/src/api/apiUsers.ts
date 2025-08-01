import type { NewUserData } from "../model/User";

export const fetchUsers = async () => {
  const response = await fetch('http://localhost:3000/api/data/users');
  if (!response.ok) throw new Error('Failed to fetch users');
  const data = await response.json();
  return data;
};

export const addUser = async (newUser: NewUserData) => {
  const response = await fetch('http://localhost:3000/api/data/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newUser),
  });

  if (!response.ok) {
    throw new Error('Failed to add user');
  }

  return await response.json();
};
