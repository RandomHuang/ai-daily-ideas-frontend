import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function AuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuthStore();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      // TODO: Decode token and get user info
      // For now, just store the token
      login(token, {
        id: 'user-id',
        email: 'user@example.com',
        provider: 'github',
      });
      navigate('/ideas');
    } else {
      navigate('/');
    }
  }, [searchParams, login, navigate]);

  return (
    <div className="flex justify-center items-center py-20">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-slate-600">Completing login...</p>
      </div>
    </div>
  );
}
