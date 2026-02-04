import { useState } from 'react';
import { Gamepad2, Key, Smartphone, Copy, Check, ExternalLink } from 'lucide-react';
import {
  Card,
  CardContent,
  Button,
  Badge,
  Modal,
  ModalFooter
} from '../../components/ui';
import './Games.css';

// Demo user games
const games = [
  {
    id: 1,
    name: "L'incantesimo della Miragola",
    description: 'Un gioco AR magico ambientato nel bosco incantato. Esplora la natura con la realtà aumentata!',
    code: 'MIRA-2024-ABCD-1234',
    activated: true,
    activatedAt: '2024-01-15',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.tadaplay.miragola',
    iosUrl: 'https://apps.apple.com/app/miragola/id123456789'
  },
  {
    id: 2,
    name: "L'omino di pan di zenzero",
    description: 'Avventura natalizia in realtà aumentata. Aiuta l\'omino di pan di zenzero nella sua avventura!',
    code: 'PANP-2024-EFGH-5678',
    activated: false,
    activatedAt: null,
    androidUrl: 'https://play.google.com/store/apps/details?id=com.tadaplay.panpepato',
    iosUrl: 'https://apps.apple.com/app/panpepato/id987654321'
  },
];

export function UserGames() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [copiedCode, setCopiedCode] = useState(null);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="user-games-page">
      <div className="page-header">
        <h1 className="page-title">I Miei Giochi</h1>
        <p className="page-subtitle">Gestisci i tuoi giochi AR e codici di attivazione</p>
      </div>

      <div className="games-grid">
        {games.map((game) => (
          <Card key={game.id} className="game-card">
            <div className="game-card-image">
              <Gamepad2 size={48} />
            </div>
            <CardContent>
              <div className="game-card-header">
                <h3>{game.name}</h3>
                <Badge variant={game.activated ? 'success' : 'warning'}>
                  {game.activated ? 'Attivato' : 'Da Attivare'}
                </Badge>
              </div>
              <p className="game-description">{game.description}</p>

              <div className="game-code-box">
                <div className="game-code-label">
                  <Key size={16} />
                  <span>Codice Attivazione</span>
                </div>
                <div className="game-code-value">
                  <code>{game.code}</code>
                  <button
                    className="copy-btn"
                    onClick={() => copyCode(game.code)}
                  >
                    {copiedCode === game.code ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>

              <div className="game-actions">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedGame(game)}
                >
                  Istruzioni App
                </Button>
                {!game.activated && (
                  <Button size="sm">
                    Attiva Gioco
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Game Instructions Modal */}
      <Modal
        isOpen={!!selectedGame}
        onClose={() => setSelectedGame(null)}
        title="Come Attivare il Gioco"
        size="md"
      >
        {selectedGame && (
          <div className="game-instructions">
            <h4>{selectedGame.name}</h4>

            <div className="instruction-steps">
              <div className="instruction-step">
                <span className="step-number">1</span>
                <div className="step-content">
                  <strong>Scarica l'App</strong>
                  <p>Scarica l'app TadaPlay dal tuo store:</p>
                  <div className="store-buttons">
                    <a
                      href={selectedGame.androidUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="store-btn android"
                    >
                      <Smartphone size={16} />
                      Google Play
                      <ExternalLink size={14} />
                    </a>
                    <a
                      href={selectedGame.iosUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="store-btn ios"
                    >
                      <Smartphone size={16} />
                      App Store
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="instruction-step">
                <span className="step-number">2</span>
                <div className="step-content">
                  <strong>Apri l'App</strong>
                  <p>Avvia l'app e seleziona "Attiva Gioco"</p>
                </div>
              </div>

              <div className="instruction-step">
                <span className="step-number">3</span>
                <div className="step-content">
                  <strong>Inserisci il Codice</strong>
                  <p>Usa questo codice di attivazione:</p>
                  <div className="activation-code-box">
                    <code>{selectedGame.code}</code>
                    <button
                      className="copy-btn"
                      onClick={() => copyCode(selectedGame.code)}
                    >
                      {copiedCode === selectedGame.code ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="instruction-step">
                <span className="step-number">4</span>
                <div className="step-content">
                  <strong>Gioca!</strong>
                  <p>Punta la fotocamera sulle carte del gioco e goditi l'esperienza AR!</p>
                </div>
              </div>
            </div>
          </div>
        )}
        <ModalFooter>
          <Button onClick={() => setSelectedGame(null)}>Ho capito!</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
