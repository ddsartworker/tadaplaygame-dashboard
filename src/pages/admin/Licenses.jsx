import { useState } from 'react';
import { Search, Key, Copy, Plus, RefreshCw } from 'lucide-react';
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
import './Licenses.css';

// Demo licenses
const licenses = [
  { id: 1, code: 'MIRA-2024-ABCD-1234', product: 'Miragola', orderId: 'ORD-001', user: 'Giulio Furo', status: 'activated', activatedAt: '2024-01-15' },
  { id: 2, code: 'MIRA-2024-EFGH-5678', product: 'Miragola', orderId: 'ORD-003', user: 'Giuseppe Verdi', status: 'activated', activatedAt: '2024-01-14' },
  { id: 3, code: 'PANP-2024-IJKL-9012', product: 'Pan di Zenzero', orderId: 'ORD-002', user: 'Lucia Bianchi', status: 'not_activated', activatedAt: null },
  { id: 4, code: 'PANP-2024-MNOP-3456', product: 'Pan di Zenzero', orderId: 'ORD-004', user: 'Anna Neri', status: 'not_activated', activatedAt: null },
  { id: 5, code: 'MIRA-2024-QRST-7890', product: 'Miragola', orderId: null, user: null, status: 'not_activated', activatedAt: null },
];

const productOptions = [
  { value: '', label: 'Tutti i prodotti' },
  { value: 'miragola', label: 'Miragola' },
  { value: 'panpepato', label: 'Pan di Zenzero' },
];

const statusOptions = [
  { value: '', label: 'Tutti gli stati' },
  { value: 'activated', label: 'Attivato' },
  { value: 'not_activated', label: 'Non Attivato' },
];

export function AdminLicenses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [productFilter, setProductFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);

  const filteredLicenses = licenses.filter(license => {
    const matchesSearch = license.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (license.user && license.user.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesProduct = !productFilter || license.product.toLowerCase().includes(productFilter);
    const matchesStatus = !statusFilter || license.status === statusFilter;
    return matchesSearch && matchesProduct && matchesStatus;
  });

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="licenses-page">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Licenze App</h1>
            <p className="page-subtitle">Gestisci i codici di attivazione</p>
          </div>
          <Button icon={Plus} onClick={() => setIsGenerateModalOpen(true)}>
            Genera Licenze
          </Button>
        </div>
      </div>

      <Card padding="md">
        <div className="licenses-filters">
          <Input
            icon={Search}
            placeholder="Cerca per codice o utente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="licenses-search"
          />
          <Select
            options={productOptions}
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
          />
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </Card>

      <Card padding="none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Codice Licenza</TableHead>
              <TableHead>Prodotto</TableHead>
              <TableHead>Ordine</TableHead>
              <TableHead>Utente</TableHead>
              <TableHead>Stato</TableHead>
              <TableHead>Attivato il</TableHead>
              <TableHead align="center">Azioni</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLicenses.map((license) => (
              <TableRow key={license.id}>
                <TableCell>
                  <div className="license-code">
                    <Key size={16} />
                    <code>{license.code}</code>
                  </div>
                </TableCell>
                <TableCell>{license.product}</TableCell>
                <TableCell>{license.orderId || '-'}</TableCell>
                <TableCell>{license.user || '-'}</TableCell>
                <TableCell><StatusBadge status={license.status} /></TableCell>
                <TableCell>{license.activatedAt || '-'}</TableCell>
                <TableCell align="center">
                  <div className="license-actions">
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Copy}
                      onClick={() => copyToClipboard(license.code)}
                    >
                      Copia
                    </Button>
                    {license.status === 'activated' && (
                      <Button variant="ghost" size="sm" icon={RefreshCw}>
                        Revoca
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Generate Licenses Modal */}
      <Modal
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        title="Genera Nuove Licenze"
        size="sm"
      >
        <div className="generate-form">
          <Select
            label="Prodotto"
            options={productOptions.slice(1)}
            placeholder="Seleziona prodotto"
          />
          <Input
            label="Quantità"
            type="number"
            placeholder="10"
            hint="Numero di licenze da generare"
          />
        </div>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setIsGenerateModalOpen(false)}>
            Annulla
          </Button>
          <Button icon={Key}>Genera</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
