import {
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  ArrowUpRight,
  Clock
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  StatsGrid,
  StatsCard,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  StatusBadge,
  Button
} from '../../components/ui';
import { Link } from 'react-router-dom';
import './Dashboard.css';

// Demo data
const recentOrders = [
  { id: 'ORD-001', customer: 'Giulio Furo', product: 'L\'incantesimo della Miragola', total: '€200,00', status: 'shipped', date: '2024-01-15' },
  { id: 'ORD-002', customer: 'Lucia Bianchi', product: 'L\'omino di pan di zenzero', total: '€200,00', status: 'pending', date: '2024-01-15' },
  { id: 'ORD-003', customer: 'Giuseppe Verdi', product: 'L\'incantesimo della Miragola', total: '€200,00', status: 'delivered', date: '2024-01-14' },
  { id: 'ORD-004', customer: 'Anna Neri', product: 'L\'omino di pan di zenzero', total: '€200,00', status: 'processing', date: '2024-01-14' },
];

const recentActivations = [
  { user: 'Giulio Furo', game: 'Miragola', activatedAt: '15/01/2024 14:30' },
  { user: 'Giuseppe Verdi', game: 'Miragola', activatedAt: '14/01/2024 10:15' },
  { user: 'Elena Conti', game: 'Pan di Zenzero', activatedAt: '13/01/2024 18:45' },
];

export function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Panoramica delle attività</p>
          </div>
          <Button icon={ArrowUpRight}>
            Vai allo Shop
          </Button>
        </div>
      </div>

      <StatsGrid columns={4}>
        <StatsCard
          title="Ordini Totali"
          value="156"
          icon={ShoppingCart}
          trend="up"
          trendValue="12%"
        />
        <StatsCard
          title="Prodotti Venduti"
          value="312"
          icon={Package}
          trend="up"
          trendValue="8%"
        />
        <StatsCard
          title="Utenti Registrati"
          value="89"
          icon={Users}
          trend="up"
          trendValue="23%"
        />
        <StatsCard
          title="Fatturato"
          value="€31.200"
          icon={TrendingUp}
          trend="up"
          trendValue="15%"
        />
      </StatsGrid>

      <div className="dashboard-grid">
        <Card padding="none" className="dashboard-card-wide">
          <CardHeader>
            <CardTitle subtitle="Gli ultimi 10 ordini ricevuti">
              Ordini Recenti
            </CardTitle>
            <Link to="/admin/orders">
              <Button variant="ghost" size="sm">Vedi tutti</Button>
            </Link>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Ordine</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Prodotto</TableHead>
                <TableHead>Totale</TableHead>
                <TableHead>Stato</TableHead>
                <TableHead>Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id} hoverable>
                  <TableCell><strong>{order.id}</strong></TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell>{order.total}</TableCell>
                  <TableCell><StatusBadge status={order.status} /></TableCell>
                  <TableCell>{order.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle subtitle="App attivate di recente">
              Ultime Attivazioni
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="activations-list">
              {recentActivations.map((activation, idx) => (
                <div key={idx} className="activation-item">
                  <div className="activation-icon">
                    <Clock size={16} />
                  </div>
                  <div className="activation-info">
                    <span className="activation-user">{activation.user}</span>
                    <span className="activation-game">ha attivato {activation.game}</span>
                  </div>
                  <span className="activation-time">{activation.activatedAt}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
