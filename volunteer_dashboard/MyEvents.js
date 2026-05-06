import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { assignedEvents } from '../data/mockData';
import '../styles/QRScanner.css';

export default function QRScanner({ eventId, sessionId, onBack }) {
  const event = assignedEvents.find(e => e.id === eventId);
  const session = event?.sessions.find(s => s.id === sessionId);
  const scannerRef = useRef(null);
  const html5QrRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [feed, setFeed] = useState([]);
  const [manualToken, setManualToken] = useState('');

  useEffect(() => {
    return () => stopScanner();
    // eslint-disable-next-line
  }, []);

  const startScanner = async () => {
    try {
      const { Html5Qrcode } = await import('html5-qrcode');
      const id = 'qr-reader';
      html5QrRef.current = new Html5Qrcode(id);
      await html5QrRef.current.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decoded) => handleScan(decoded),
        () => {}
      );
      setScanning(true);
    } catch (err) {
      console.error('Camera start failed', err);
      pushFeed({ status: 'invalid', participant: 'Camera unavailable', meta: 'Allow camera permission to scan' });
    }
  };

  const stopScanner = async () => {
    try {
      if (html5QrRef.current && html5QrRef.current.isScanning) {
        await html5QrRef.current.stop();
        await html5QrRef.current.clear();
      }
    } catch (err) {
      // ignore
    }
    setScanning(false);
  };

  const pushFeed = (item) => {
    setFeed(prev => [{ ...item, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 8));
  };

  const handleScan = (token) => {
    if (!token) return;
    const isDup = feed.some(f => f.token === token);
    pushFeed({
      token,
      participant: isDup ? 'Already scanned' : `Attendee #${token.slice(-4).toUpperCase()}`,
      status: isDup ? 'duplicate' : 'success',
      meta: isDup ? 'Duplicate token for this session' : 'Marked present'
    });
  };

  const handleManual = (e) => {
    e.preventDefault();
    if (!manualToken.trim()) return;
    handleScan(manualToken.trim());
    setManualToken('');
  };

  if (!event || !session) {
    return (
      <div className="page">
        <button className="back-link" onClick={onBack}>
          <Icon name="chevron" size={16} style={{ transform: 'rotate(180deg)' }} />
          <span>Back</span>
        </button>
        <div className="empty">Session not found.</div>
      </div>
    );
  }

  return (
    <div className="page">
      <button className="back-link" onClick={onBack}>
        <Icon name="chevron" size={16} style={{ transform: 'rotate(180deg)' }} />
        <span>Back to {event.name}</span>
      </button>

      <div className="scanner-header">
        <div>
          <div className="scanner-eyebrow">Scanning Session</div>
          <h1 className="page-title">{session.name}</h1>
          <div className="scanner-meta">
            <span>{event.name}</span>
            <span className="dot-sep">•</span>
            <span>{session.start} – {session.end}</span>
          </div>
        </div>
      </div>

      <div className="scanner-grid">
        <div className="scanner-panel">
          <div id="qr-reader" ref={scannerRef} className="qr-reader-box">
            {!scanning && (
              <div className="qr-placeholder">
                <Icon name="qr" size={64} color="#cbd5e1" />
                <p>Camera is off. Click Start to scan.</p>
              </div>
            )}
            {scanning && <div className="qr-frame" />}
          </div>

          <div className="scanner-actions">
            {!scanning ? (
              <button className="btn-primary" onClick={startScanner}>
                <Icon name="qr" size={16} color="#fff" />
                Start Scanning
              </button>
            ) : (
              <button className="btn-stop" onClick={stopScanner}>
                Stop Scanning
              </button>
            )}
          </div>

          <form className="manual-form" onSubmit={handleManual}>
            <div className="manual-label">Or enter token manually</div>
            <div className="manual-row">
              <input
                type="text"
                placeholder="Paste or type QR token..."
                value={manualToken}
                onChange={(e) => setManualToken(e.target.value)}
              />
              <button type="submit" className="btn-primary manual-submit">Submit</button>
            </div>
          </form>
        </div>

        <aside className="scanner-feed">
          <div className="feed-head">
            <h3 className="section-title">Live Feed</h3>
            <span className="feed-count">{feed.length}</span>
          </div>

          {feed.length === 0 ? (
            <div className="feed-empty">
              <Icon name="qr" size={36} color="#cbd5e1" />
              <p>Scans will appear here in real time.</p>
            </div>
          ) : (
            <div className="feed-list">
              {feed.map((f, i) => (
                <div key={i} className="feed-item">
                  <div className={`scan-status scan-${f.status}`}>
                    <Icon
                      name={f.status === 'success' ? 'check' : f.status === 'duplicate' ? 'warning' : 'close'}
                      size={14}
                      color="#fff"
                    />
                  </div>
                  <div className="scan-main">
                    <div className="scan-name">{f.participant}</div>
                    <div className="scan-meta">{f.meta} • {f.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
