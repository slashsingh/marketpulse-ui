import { useSelector } from 'react-redux';
import type { RootState } from '@/stores';

export const useAuth = () => {
  const { user, token, isAuthenticated, isLoading } = useSelector(
    (state: RootState) => state.auth
  );

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
  };
};
