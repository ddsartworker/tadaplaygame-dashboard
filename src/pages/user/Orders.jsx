import { useState } from 'react';
import { Eye, Download, Package } from 'lucide-react';
import {
  Card,
  Button,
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

// Demo user orders
const orders = [
  {
    id: 'ORD-001',
    product: "L'incantesimo della Miragola",
    quantity: 1,
    total: '€200,00',
    status: 'delivered',
    date: '2024-01-15',
    address: 'Via Roma 123, 20100 Milano',
    tracking: 'IT123456789'
  },
  {
    id: 'ORD-002',
    product: "L'omino di pan di zenzero",
    quantity: 1,
    total: '€200,00',
    status: 'shipped',
    date: '2024-01-12',
    address: 'Via Roma 123, 20100 Milano',
    tracking: 'IT987654321'
  },
  {
    id: 'ORD-003',
    product: "L'incantesimo della Miragola",
    quantity: 2,
    total: '€400,00',
    status: 'processing',
    date: '2024-01-10',
    address: 'Via Roma 123, 20100 Milano',
    tracking: null
  },
];

export function UserOrders() {
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <div className="user-orders-page">
      <div className="page-header">
        <h1 className="page-title">I Miei Ordini</h1>
        <p className="page-subtitle">Storico e stato dei tuoi ordini</p>
      </div>

      <Card padding="none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ordine</TableHead>
              <TableHead>Prodotto</TableHead>
              <TableHead align="center">Qtà</TableHead>
              <TableHead>Totale</TableHead>
              <TableHead>Stato</TableHead>
              <TableHead>Data</TableHead>
              <TableHead align="center">Azioni</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell><strong>{order.id}</strong></TableCell>
                <TableCell>{order.product}</TableCell>
                <TableCell align="center">{order.quantity}</TableCell>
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
        title={`Ordine ${selectedOrder?.id}`}
        size="md"
      >
        {selectedOrder && (
          <div className="order-detail">
            <div className="order-detail-status">
              <Package size={24} />
              <div>
                <span className="status-label">Stato Ordine</span>
                <StatusBadge status={selectedOrder.status} />
              </div>
            </div>

            <div className="order-detail-section">
              <h4>Prodotto</h4>
              <p>{selectedOrder.product}</p>
              <p>Quantità: {selectedOrder.quantity}</p>
              <p><strong>Totale: {selectedOrder.total}</strong></p>
            </div>

            <div className="order-detail-section">
              <h4>Spedizione</h4>
              <p>{selectedOrder.address}</p>
              {selectedOrder.tracking && (
                <p className="tracking-code">
                  Tracking: <code>{selectedOrder.tracking}</code>
                </p>
              )}
            </div>

            <div className="order-detail-section">
              <h4>Data Ordine</h4>
              <p>{selectedOrder.date}</p>
            </div>
          </div>
        )}
        <ModalFooter>
          <Button variant="ghost" onClick={() => setSelectedOrder(null)}>
            Chiudi
          </Button>
          <Button icon={Download}>Scarica Fattura</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
