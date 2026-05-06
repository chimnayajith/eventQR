.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 24px;
  padding: 6px 4px;
  transition: color 0.15s ease;
}
.back-link:hover {
  color: var(--text);
}

.detail-header {
  margin-bottom: 36px;
}

.detail-title-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 8px;
}

.detail-desc {
  font-size: 15px;
  color: var(--text-muted);
  max-width: 720px;
  margin-bottom: 16px;
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.detail-section {
  margin-bottom: 36px;
}

.section-head {
  margin-bottom: 16px;
}

.section-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
}

.section-sub {
  font-size: 13px;
  color: var(--text-muted);
  margin-top: 2px;
}

.sessions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.session-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.session-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.session-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.session-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.session-time {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-muted);
}

.progress-block {
  margin-top: 4px;
  max-width: 360px;
}

.progress-text {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-muted);
  font-weight: 500;
  margin-bottom: 6px;
}

.progress-bar {
  height: 6px;
  background: #f1f5f9;
  border-radius: 999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--primary);
  border-radius: 999px;
  transition: width 0.3s ease;
}

.session-scan-btn {
  width: auto;
  padding: 10px 18px;
  flex-shrink: 0;
}
.session-scan-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.scan-list {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}

.scan-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
}
.scan-row:last-child {
  border-bottom: none;
}

.scan-status {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.scan-success { background: var(--success); }
.scan-duplicate { background: var(--warning); }
.scan-invalid { background: var(--danger); }

.scan-main {
  flex: 1;
  min-width: 0;
}

.scan-name {
  font-weight: 600;
  font-size: 14px;
  color: var(--text);
}

.scan-meta {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 2px;
}

.scan-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
}
.scan-badge-success { background: var(--success-soft); color: var(--success); }
.scan-badge-duplicate { background: var(--warning-soft); color: var(--warning); }
.scan-badge-invalid { background: var(--danger-soft); color: var(--danger); }

@media (max-width: 640px) {
  .session-card {
    flex-direction: column;
    align-items: stretch;
  }
  .session-scan-btn {
    width: 100%;
  }
  .detail-title-row {
    flex-wrap: wrap;
  }
}
