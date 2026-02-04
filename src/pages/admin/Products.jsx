import { useState } from 'react';
import { Plus, Edit, Trash2, Package } from 'lucide-react';
import {
  Card,
  CardContent,
  Button,
  Badge,
  Modal,
  ModalFooter,
  Input,
  Textarea
} from '../../components/ui';
import './Products.css';

// Demo products
const initialProducts = [
  {
    id: 1,
    name: "L'incantesimo della Miragola",
    description: 'Un gioco AR magico ambientato nel bosco incantato',
    price: 200,
    stock: 45,
    image: '/products/miragola.png',
    appCode: 'MIRAGOLA_APP',
    active: true
  },
  {
    id: 2,
    name: "L'omino di pan di zenzero",
    description: 'Avventura natalizia in realtà aumentata',
    price: 200,
    stock: 32,
    image: '/products/panpepato.png',
    appCode: 'PANPEPATO_APP',
    active: true
  }
];

export function AdminProducts() {
  const [products] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  return (
    <div className="products-page">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Prodotti</h1>
            <p className="page-subtitle">Gestisci il catalogo dei giochi AR</p>
          </div>
          <Button icon={Plus} onClick={handleAddNew}>
            Nuovo Prodotto
          </Button>
        </div>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <Card key={product.id} className="product-card">
            <div className="product-image">
              <Package size={48} />
            </div>
            <CardContent>
              <div className="product-header">
                <h3 className="product-name">{product.name}</h3>
                <Badge variant={product.active ? 'success' : 'default'}>
                  {product.active ? 'Attivo' : 'Disattivo'}
                </Badge>
              </div>
              <p className="product-description">{product.description}</p>
              <div className="product-details">
                <div className="product-detail">
                  <span className="product-label">Prezzo</span>
                  <span className="product-value">€{product.price},00</span>
                </div>
                <div className="product-detail">
                  <span className="product-label">Stock</span>
                  <span className="product-value">{product.stock} pz</span>
                </div>
                <div className="product-detail">
                  <span className="product-label">Codice App</span>
                  <span className="product-value">{product.appCode}</span>
                </div>
              </div>
              <div className="product-actions">
                <Button
                  variant="outline"
                  size="sm"
                  icon={Edit}
                  onClick={() => handleEdit(product)}
                >
                  Modifica
                </Button>
                <Button variant="ghost" size="sm" icon={Trash2}>
                  Elimina
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Product Edit/Add Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Modifica Prodotto' : 'Nuovo Prodotto'}
        size="lg"
      >
        <div className="product-form">
          <Input
            label="Nome Prodotto"
            defaultValue={editingProduct?.name || ''}
            placeholder="Nome del gioco"
          />
          <Textarea
            label="Descrizione"
            defaultValue={editingProduct?.description || ''}
            placeholder="Descrizione del prodotto"
            rows={3}
          />
          <div className="product-form-row">
            <Input
              label="Prezzo (€)"
              type="number"
              defaultValue={editingProduct?.price || ''}
              placeholder="200"
            />
            <Input
              label="Stock"
              type="number"
              defaultValue={editingProduct?.stock || ''}
              placeholder="0"
            />
          </div>
          <Input
            label="Codice App"
            defaultValue={editingProduct?.appCode || ''}
            placeholder="CODICE_APP"
            hint="Codice per identificare l'app associata"
          />
        </div>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
            Annulla
          </Button>
          <Button>{editingProduct ? 'Salva Modifiche' : 'Crea Prodotto'}</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
