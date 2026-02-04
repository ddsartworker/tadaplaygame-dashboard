import { useState } from 'react';
import {
  HelpCircle,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Send,
  Clock,
  CheckCircle
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Button,
  Input,
  Textarea,
  Select,
  Badge
} from '../../components/ui';
import './Support.css';

const faqs = [
  {
    question: 'Come attivo il gioco sull\'app?',
    answer: 'Scarica l\'app dal Play Store o App Store, apri l\'app e seleziona "Attiva Gioco". Inserisci il codice di attivazione che trovi nella sezione "I Miei Giochi" della dashboard.'
  },
  {
    question: 'Posso usare il codice su più dispositivi?',
    answer: 'Sì, puoi attivare il gioco su più dispositivi usando lo stesso codice. Il limite è di 3 dispositivi per ogni codice di attivazione.'
  },
  {
    question: 'Come funziona la realtà aumentata?',
    answer: 'Punta la fotocamera del tuo smartphone sulle carte incluse nel gioco. L\'app riconoscerà automaticamente le immagini e mostrerà contenuti in realtà aumentata.'
  },
  {
    question: 'Quanto tempo ci vuole per la spedizione?',
    answer: 'Le spedizioni vengono effettuate entro 24-48 ore lavorative dall\'ordine. I tempi di consegna variano in base alla zona (2-5 giorni lavorativi in Italia).'
  },
];

const ticketCategories = [
  { value: 'activation', label: 'Problemi Attivazione App' },
  { value: 'order', label: 'Problemi con Ordine' },
  { value: 'shipping', label: 'Spedizione' },
  { value: 'refund', label: 'Rimborsi' },
  { value: 'other', label: 'Altro' },
];

// Demo tickets
const myTickets = [
  { id: 'TK-001', subject: 'App non si attiva', status: 'resolved', date: '2024-01-10' },
  { id: 'TK-002', subject: 'Tracking spedizione', status: 'pending', date: '2024-01-14' },
];

export function UserSupport() {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    category: '',
    subject: '',
    message: ''
  });

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit ticket
    console.log('Submitting ticket:', formData);
  };

  return (
    <div className="user-support-page">
      <div className="page-header">
        <h1 className="page-title">Supporto</h1>
        <p className="page-subtitle">Trova aiuto o contattaci</p>
      </div>

      <div className="support-grid">
        <div className="support-left">
          <Card>
            <CardHeader>
              <CardTitle subtitle="Risposte alle domande più frequenti">
                <HelpCircle size={20} className="title-icon" />
                FAQ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div key={index} className={`faq-item ${openFaq === index ? 'open' : ''}`}>
                    <button
                      className="faq-question"
                      onClick={() => toggleFaq(index)}
                    >
                      <span>{faq.question}</span>
                      {openFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {openFaq === index && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>I Miei Ticket</CardTitle>
            </CardHeader>
            <CardContent>
              {myTickets.length === 0 ? (
                <p className="no-tickets">Non hai ancora aperto nessun ticket.</p>
              ) : (
                <div className="tickets-list">
                  {myTickets.map((ticket) => (
                    <div key={ticket.id} className="ticket-item">
                      <div className="ticket-info">
                        <strong>{ticket.id}</strong>
                        <span>{ticket.subject}</span>
                      </div>
                      <div className="ticket-meta">
                        <Badge variant={ticket.status === 'resolved' ? 'success' : 'warning'}>
                          {ticket.status === 'resolved' ? (
                            <><CheckCircle size={12} /> Risolto</>
                          ) : (
                            <><Clock size={12} /> In Attesa</>
                          )}
                        </Badge>
                        <span className="ticket-date">{ticket.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="support-right">
          <Card>
            <CardHeader>
              <CardTitle subtitle="Compila il form per contattarci">
                <MessageSquare size={20} className="title-icon" />
                Nuovo Ticket
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="support-form">
                <Select
                  label="Categoria"
                  name="category"
                  options={ticketCategories}
                  placeholder="Seleziona categoria"
                  value={formData.category}
                  onChange={handleChange}
                />
                <Input
                  label="Oggetto"
                  name="subject"
                  placeholder="Descrivi brevemente il problema"
                  value={formData.subject}
                  onChange={handleChange}
                />
                <Textarea
                  label="Messaggio"
                  name="message"
                  placeholder="Descrivi in dettaglio il tuo problema o la tua richiesta..."
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                />
              </form>
            </CardContent>
            <CardFooter>
              <Button icon={Send} onClick={handleSubmit}>
                Invia Richiesta
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
