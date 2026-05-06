import React, { useState } from 'react';
import Topbar from './components/Topbar';
import MyEvents from './components/MyEvents';
import EventDetail from './components/EventDetail';
import QRScanner from './components/QRScanner';

export default function App() {
  const [view, setView] = useState({ name: 'events' });

  const goToEvents = () => setView({ name: 'events' });
  const openEvent = (eventId) => setView({ name: 'detail', eventId });
  const openScanner = (eventId, sessionId) => setView({ name: 'scanner', eventId, sessionId });
  const handleSignOut = () => {
    if (window.confirm('Sign out of EventQR Volunteer Portal?')) {
      goToEvents();
    }
  };

  return (
    <div className="app-shell">
      <Topbar onSignOut={handleSignOut} />
      <main>
        {view.name === 'events' && <MyEvents onOpenEvent={openEvent} />}
        {view.name === 'detail' && (
          <EventDetail
            eventId={view.eventId}
            onBack={goToEvents}
            onOpenScanner={openScanner}
          />
        )}
        {view.name === 'scanner' && (
          <QRScanner
            eventId={view.eventId}
            sessionId={view.sessionId}
            onBack={() => setView({ name: 'detail', eventId: view.eventId })}
          />
        )}
      </main>
    </div>
  );
}
