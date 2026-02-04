import { useState } from 'react';
import { User, Mail, Phone, MapPin, Lock, Save } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Button,
  Input,
  Textarea
} from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import './Profile.css';

export function UserProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'Giulio Furo',
    email: user?.email || 'mario@email.com',
    phone: '+39 333 1234567',
    address: 'Via Roma 123',
    city: 'Milano',
    cap: '20100',
    province: 'MI'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setIsEditing(false);
    // API call to save data
  };

  return (
    <div className="user-profile-page">
      <div className="page-header">
        <h1 className="page-title">Il Mio Profilo</h1>
        <p className="page-subtitle">Gestisci i tuoi dati personali</p>
      </div>

      <div className="profile-grid">
        <Card>
          <CardHeader>
            <CardTitle>Informazioni Personali</CardTitle>
            {!isEditing && (
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                Modifica
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <div className="profile-form">
              <Input
                label="Nome Completo"
                name="name"
                icon={User}
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
              />
              <Input
                label="Email"
                name="email"
                type="email"
                icon={Mail}
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
              />
              <Input
                label="Telefono"
                name="phone"
                icon={Phone}
                value={formData.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </CardContent>
          {isEditing && (
            <CardFooter>
              <Button variant="ghost" onClick={() => setIsEditing(false)}>
                Annulla
              </Button>
              <Button icon={Save} onClick={handleSave}>
                Salva Modifiche
              </Button>
            </CardFooter>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Indirizzo di Spedizione</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="profile-form">
              <Input
                label="Indirizzo"
                name="address"
                icon={MapPin}
                value={formData.address}
                onChange={handleChange}
                disabled={!isEditing}
              />
              <div className="profile-form-row">
                <Input
                  label="Città"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
                <Input
                  label="CAP"
                  name="cap"
                  value={formData.cap}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
                <Input
                  label="Provincia"
                  name="province"
                  value={formData.province}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sicurezza</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="profile-form">
              <Input
                label="Password Attuale"
                type="password"
                icon={Lock}
                placeholder="••••••••"
              />
              <Input
                label="Nuova Password"
                type="password"
                icon={Lock}
                placeholder="••••••••"
              />
              <Input
                label="Conferma Nuova Password"
                type="password"
                icon={Lock}
                placeholder="••••••••"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Cambia Password</Button>
          </CardFooter>
        </Card>

        <Card className="danger-zone-card">
          <CardHeader>
            <CardTitle>Zona Pericolosa</CardTitle>
          </CardHeader>
          <CardContent>
            <p>L'eliminazione dell'account è irreversibile. Tutti i tuoi dati, ordini e licenze saranno persi.</p>
          </CardContent>
          <CardFooter>
            <Button variant="danger">Elimina Account</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
