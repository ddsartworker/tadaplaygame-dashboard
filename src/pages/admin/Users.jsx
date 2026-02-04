import { useState } from 'react';
import { Search, User, Mail, Calendar, ShoppingBag, Key } from 'lucide-react';
import {
  Card,
  Button,
  Input,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge,
  Modal,
  ModalFooter
} from '../../components/ui';
import './Users.css';

// Demo users
const users = [
  { id: 1, name: 'Giulio Furo', email: 'mario@email.com', orders: 3, activations: 2, registeredAt: '2024-01-10', status: 'active' },
  { id: 2, name: 'Lucia Bianchi', email: 'lucia@email.com', orders: 1, activations: 1, registeredAt: '2024-01-12', status: 'active' },
  { id: 3, name: 'Giuseppe Verdi', email: 'giuseppe@email.com', orders: 2, activations: 2, registeredAt: '2024-01-08', status: 'active' },
  { id: 4, name: 'Anna Neri', email: 'anna@email.com', orders: 1, activations: 0, registeredAt: '2024-01-14', status: 'active' },
  { id: 5, name: 'Paolo Rossi', email: 'paolo@email.com', orders: 0, activations: 0, registeredAt: '2024-01-15', status: 'inactive' },
];

export function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="users-page">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Utenti</h1>
            <p className="page-subtitle">Gestisci gli utenti registrati</p>
          </div>
        </div>
      </div>

      <Card padding="md">
        <Input
          icon={Search}
          placeholder="Cerca per nome o email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Card>

      <Card padding="none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Utente</TableHead>
              <TableHead>Email</TableHead>
              <TableHead align="center">Ordini</TableHead>
              <TableHead align="center">Attivazioni</TableHead>
              <TableHead>Registrato il</TableHead>
              <TableHead>Stato</TableHead>
              <TableHead align="center">Azioni</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="user-cell">
                    <div className="user-avatar">
                      <User size={16} />
                    </div>
                    <strong>{user.name}</strong>
                  </div>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell align="center">{user.orders}</TableCell>
                <TableCell align="center">{user.activations}</TableCell>
                <TableCell>{user.registeredAt}</TableCell>
                <TableCell>
                  <Badge variant={user.status === 'active' ? 'success' : 'default'}>
                    {user.status === 'active' ? 'Attivo' : 'Inattivo'}
                  </Badge>
                </TableCell>
                <TableCell align="center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedUser(user)}
                  >
                    Dettagli
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* User Detail Modal */}
      <Modal
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        title="Dettaglio Utente"
        size="md"
      >
        {selectedUser && (
          <div className="user-detail">
            <div className="user-detail-header">
              <div className="user-detail-avatar">
                <User size={32} />
              </div>
              <div>
                <h3>{selectedUser.name}</h3>
                <p>{selectedUser.email}</p>
              </div>
            </div>

            <div className="user-detail-stats">
              <div className="user-stat">
                <ShoppingBag size={20} />
                <div>
                  <span className="stat-value">{selectedUser.orders}</span>
                  <span className="stat-label">Ordini</span>
                </div>
              </div>
              <div className="user-stat">
                <Key size={20} />
                <div>
                  <span className="stat-value">{selectedUser.activations}</span>
                  <span className="stat-label">Attivazioni</span>
                </div>
              </div>
              <div className="user-stat">
                <Calendar size={20} />
                <div>
                  <span className="stat-value">{selectedUser.registeredAt}</span>
                  <span className="stat-label">Registrato</span>
                </div>
              </div>
            </div>
          </div>
        )}
        <ModalFooter>
          <Button variant="ghost" onClick={() => setSelectedUser(null)}>
            Chiudi
          </Button>
          <Button variant="danger">Blocca Utente</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
