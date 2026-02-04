import { Link } from 'react-router-dom';
import { ShoppingBag, Gamepad2, User, HelpCircle, ArrowRight } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  StatusBadge
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';

// Demo data
const recentOrders = [
  { id: 'ORD-001', product: "L'incantesimo della Miragola", status: 'delivered', date: '2024-01-15' },
  { id: 'ORD-002', product: "L'omino di pan di zenzero", status: 'shipped', date: '2024-01-12' },
];

const myGames = [
  { name: "L'incantesimo della Miragola", activated: true, code: 'MIRA-2024-ABCD-1234' },
  { name: "L'omino di pan di zenzero", activated: false, code: 'PANP-2024-EFGH-5678' },
];

export function UserDashboard() {
  const { user } = useAuth();

  return (
    <div className="user-dashboard">
      <div className="page-header">
        <h1 className="page-title">Benvenuto, {user?.name || 'Utente'}!</h1>
        <p className="page-subtitle">Gestisci i tuoi giochi e ordini</p>
      </div>

      <div className="dashboard-quick-links">
        <Link to="/user/orders" className="quick-link-card">
          <ShoppingBag size={24} />
          <span>I Miei Ordini</span>
          <ArrowRight size={16} />
        </Link>
        <Link to="/user/games" className="quick-link-card">
          <Gamepad2 size={24} />
          <span>I Miei Giochi</span>
          <ArrowRight size={16} />
        </Link>
        <Link to="/user/profile" className="quick-link-card">
          <User size={24} />
          <span>Il Mio Profilo</span>
          <ArrowRight size={16} />
        </Link>
        <Link to="/user/support" className="quick-link-card">
          <HelpCircle size={24} />
          <span>Supporto</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="dashboard-content-grid">
        <Card>
          <CardHeader>
            <CardTitle>Ultimi Ordini</CardTitle>
            <Link to="/user/orders">
              <Button variant="ghost" size="sm">Vedi tutti</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="orders-list">
              {recentOrders.map((order) => (
                <div key={order.id} className="order-item">
                  <div className="order-info">
                    <strong>{order.id}</strong>
                    <span>{order.product}</span>
                  </div>
                  <div className="order-meta">
                    <StatusBadge status={order.status} />
                    <span className="order-date">{order.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>I Miei Giochi</CardTitle>
            <Link to="/user/games">
              <Button variant="ghost" size="sm">Vedi tutti</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="games-list">
              {myGames.map((game, idx) => (
                <div key={idx} className="game-item">
                  <div className="game-info">
                    <Gamepad2 size={20} />
                    <span>{game.name}</span>
                  </div>
                  <StatusBadge status={game.activated ? 'activated' : 'not_activated'} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="help-card">
        <CardContent>
          <div className="help-content">
            <div className="help-text">
              <h3>Hai bisogno di aiuto?</h3>
              <p>Se hai problemi con l'attivazione dell'app o con un ordine, il nostro team di supporto è qui per aiutarti.</p>
            </div>
            <Link to="/user/support">
              <Button icon={HelpCircle}>Contatta il Supporto</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
