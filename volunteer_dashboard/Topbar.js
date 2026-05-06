import React from 'react';
import Icon from './Icon';
import { assignedEvents, recentScans } from '../data/mockData';
import '../styles/EventDetail.css';

export default function EventDetail({ eventId, onBack, onOpenScanner }) {
  const event = assignedEvents.find(e => e.id === eventId);
  if (!event) return null;

  const totalScanned = event.sessions.reduce((sum, s) => sum + s.scanned, 0);
  const totalCapacity = event.sessions.reduce((sum, s) => sum + s.total, 0);
  const eventScans = recentScans.filter(s =>
    event.sessions.some(sess => sess.id === s.sessionId)
  );

  return (
    <div className="page">
      <button className="back-link" onClick={onBack}>
        <Icon name="chevron" size={16} style={{ transform: 'rotate(180deg)' }} />
        <span>Back to My Events</span>
      </button>

      <div className="detail-header">
        <div>
          <div className="detail-title-row">
            <h1 className="page-title">{event.name}</h1>
            <span className={`pill pill-${event.status}`}>{event.status}</span>
          </div>
          <p className="detail-desc">{event.description}</p>
          <div className="detail-meta">
            <div className="event-meta-row">
              <Icon name="calendar" size={16} color="#64748b" />
              <span>{event.date}</span>
            </div>
            <div className="event-meta-row">
              <Icon name="location" size={16} color="#64748b" />
              <span>{event.venue}</span>
            </div>
            <div className="event-meta-row">
              <Icon name="users" size={16} color="#64748b" />
              <span>{totalScanned} / {totalCapacity} attendees scanned</span>
            </div>
          </div>
        </div>
      </div>

      <section className="detail-section">
        <div className="section-head">
          <h2 className="section-title">Sessions</h2>
          <p className="section-sub">Tap a session to start scanning attendees</p>
        </div>

        <div className="sessions">
          {event.sessions.map(session => {
            const pct = Math.round((session.scanned / session.total) * 100);
            return (
              <div key={session.id} className="session-card">
                <div className="session-info">
                  <div className="session-top">
                    <h3 className="session-name">{session.name}</h3>
                    <span className={`pill pill-${session.status}`}>{session.status}</span>
                  </div>
                  <div className="session-time">
                    <Icon name="clock" size={14} color="#64748b" />
                    <span>{session.start} – {session.end}</span>
                  </div>
                  <div className="progress-block">
                    <div className="progress-text">
                      <span>{session.scanned} / {session.total} scanned</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
                <button
                  className="btn-primary session-scan-btn"
                  onClick={() => onOpenScanner(event.id, session.id)}
                  disabled={session.status === 'completed'}
                >
                  <Icon name="qr" size={16} color="#fff" />
                  Scan QR
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {eventScans.length > 0 && (
        <section className="detail-section">
          <div className="section-head">
            <h2 className="section-title">Recent Scans</h2>
            <p className="section-sub">Latest attendance entries for this event</p>
          </div>

          <div className="scan-list">
            {eventScans.slice(0, 6).map(s => (
              <div key={s.id} className="scan-row">
                <div className={`scan-status scan-${s.status}`}>
                  <Icon
                    name={s.status === 'success' ? 'check' : s.status === 'duplicate' ? 'warning' : 'close'}
                    size={14}
                    color="#fff"
                  />
                </div>
                <div className="scan-main">
                  <div className="scan-name">{s.participant}</div>
                  <div className="scan-meta">{s.session} • {s.time}</div>
                </div>
                <span className={`scan-badge scan-badge-${s.status}`}>
                  {s.status === 'success' ? 'Marked' : s.status === 'duplicate' ? 'Duplicate' : 'Invalid'}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
