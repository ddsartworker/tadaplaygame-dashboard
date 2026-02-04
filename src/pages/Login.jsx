import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Card } from '../components/ui';
import './Login.css';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, password);
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/user');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="login-logo">
            <img
              src="https://tadaplaygame.it/assets/images/official_logo_tadaplaygame.png"
              alt="TadaPlayGame Logo"
            />
          </div>
          <h1>TadaPlayGame Dashboard</h1>
          <p>Accedi al tuo account</p>
        </div>

        <Card padding="lg">
          <form onSubmit={handleSubmit} className="login-form">
            {error && <div className="login-error">{error}</div>}

            <Input
              label="Email"
              type="email"
              icon={Mail}
              placeholder="nome@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              icon={Lock}
              placeholder="La tua password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              fullWidth
              loading={loading}
              size="lg"
            >
              Accedi
            </Button>
          </form>

          <div className="login-demo-info">
            <p><strong>Account Demo:</strong></p>
            <p>Admin: admin@tadaplaygame.it / demo123</p>
            <p>User: user@example.com / demo123</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
