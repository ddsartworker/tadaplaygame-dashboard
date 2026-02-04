import { useState } from 'react';
import { Eye, Download, Search, Filter } from 'lucide-react';
import {
  Card,
  Button,
  Input,
  Select,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  StatusBadge,
  Modal,
  ModalFooter
} from '../../components/ui';
import './Orders.css';

// Demo data
const orders = [
  { id: 'ORD-001', customer: 'Giulio Furo', email: 'mario@email.com', product: 'L\'incantesimo della Miragola', quantity: 1, total: '€200,00', status: 'shipped', date: '2024-01-15', address: 'Via Roma 123, Milano' },
  { id: 'ORD-002', customer: 'Lucia Bianchi', email: 'lucia@email.com', product: 'L\'omino di pan di zenzero', quantity: 1, total: '€200,00', status: 'pending', date: '2024-01-15', address: 'Via Napoli 45, Roma' },
  { id: 'ORD-003', customer: 'Giuseppe Verdi', email: 'giuseppe@email.com', product: 'L\'incantesimo della Miragola', quantity: 2, total: '€400,00', status: 'delivered', date: '2024-01-14', address: 'Piazza Duomo 1, Firenze' },
  { id: 'ORD-004', customer: 'Anna Neri', email: 'anna@email.com', product: 'L\'omino di pan di zenzero', quantity: 1, total: '€200,00', status: 'processing', date: '2024-01-14', address: 'Via Garibaldi 78, Torino' },
  { id: 'ORD-005', customer: 'Paolo Rossi', email: 'paolo@email.com', product: 'L\'incantesimo della Miragola', quantity: 1, total: '€200,00', status: 'cancelled', date: '2024-01-13', address: 'Corso Italia 22, Bologna' },
];

const statusOptions = [
  { value: '', label: 'Tutti gli stati' },
  { value: 'pending', label: 'In Attesa' },
  { value: 'processing', label: 'In Lavorazione' },
  { value: 'shipped', label: 'Spedito' },
  { value: 'delivered', label: 'Consegnato' },
  { value: 'cancelled', label: 'Annullato' },
];

export function AdminOrders() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="orders-page">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Ordini</h1>
            <p className="page-subtitle">Gestisci tutti gli ordini ricevuti</p>
          </div>
          <Button icon={Download} variant="outline">
            Esporta CSV
          </Button>
        </div>
      </div>

      <Card padding="md">
        <div className="orders-filters">
          <Input
            icon={Search}
            placeholder="Cerca per cliente o ID ordine..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="orders-search"
          />
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="orders-status-filter"
          />
        </div>
      </Card>

      <Card padding="none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID Ordine</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Prodotto</TableHead>
              <TableHead>Qtà</TableHead>
              <TableHead>Totale</TableHead>
              <TableHead>Stato</TableHead>
              <TableHead>Data</TableHead>
              <TableHead align="center">Azioni</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell><strong>{order.id}</strong></TableCell>
                <TableCell>
                  <div className="order-customer">
                    <span>{order.customer}</span>
                    <span className="order-email">{order.email}</span>
                  </div>
                </TableCell>
                <TableCell>{order.product}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell><strong>{order.total}</strong></TableCell>
                <TableCell><StatusBadge status={order.status} /></TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell align="center">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Eye}
                    onClick={() => setSelectedOrder(order)}
                  >
                    Dettagli
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Order Detail Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Dettaglio Ordine ${selectedOrder?.id}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="order-detail">
            <div className="order-detail-grid">
              <div className="order-detail-section">
                <h4>Informazioni Cliente</h4>
                <p><strong>Nome:</strong> {selectedOrder.customer}</p>
                <p><strong>Email:</strong> {selectedOrder.email}</p>
                <p><strong>Indirizzo:</strong> {selectedOrder.address}</p>
              </div>
              <div className="order-detail-section">
                <h4>Dettagli Ordine</h4>
                <p><strong>Prodotto:</strong> {selectedOrder.product}</p>
                <p><strong>Quantità:</strong> {selectedOrder.quantity}</p>
                <p><strong>Totale:</strong> {selectedOrder.total}</p>
                <p><strong>Data:</strong> {selectedOrder.date}</p>
              </div>
            </div>
            <div className="order-detail-section">
              <h4>Stato Ordine</h4>
              <StatusBadge status={selectedOrder.status} />
              <Select
                label="Aggiorna Stato"
                options={statusOptions.slice(1)}
                value={selectedOrder.status}
                className="order-status-select"
              />
            </div>
          </div>
        )}
        <ModalFooter>
          <Button variant="ghost" onClick={() => setSelectedOrder(null)}>
            Chiudi
          </Button>
          <Button>Salva Modifiche</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
