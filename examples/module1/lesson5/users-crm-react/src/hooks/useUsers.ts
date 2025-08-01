import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../api/apiUsers';
import type { User } from '../model/User';

export const useUsers = () => {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: fetchUsers,
    retry: false,
  });
};
