import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './ProfilePage.css';

function getStatusLabel(status) {
  if (status === 'returned') return { label: 'Returned', cls: 'returned' };
  if (status === 'overdue') return { label: 'Overdue', cls: 'overdue' };
  return { label: 'Issued', cls: 'issued' };
}

function isIssueOverdue(issue) {
  return (
    issue.status !== 'returned' &&
    new Date(issue.dueDate) < new Date()
  );
}

export default function ProfilePage() {
  const { currentUser, getUserIssues, returnBook, logout } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  if (!currentUser) return null;

  const allIssues = getUserIssues(currentUser.id);
  const activeIssues = allIssues.filter((i) => i.status !== 'returned');
  const pastIssues = allIssues.filter((i) => i.status === 'returned');
  const overdueCount = activeIssues.filter((i) => isIssueOverdue(i)).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleReturn = (issueId) => {
    returnBook(issueId);
  };

  return (
    <div className="profile-page fade-in">
      <div className="profile-inner">

        {/* Header Card */}
        <div className="profile-card">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-badge">{currentUser.role}</div>
          </div>
          <div className="profile-info">
            <h1 className="profile-name">{currentUser.name}</h1>
            <p className="profile-email">{currentUser.email}</p>
            <p className="profile-member-id">
              Member ID: <strong>{currentUser.membershipId}</strong>
            </p>
          </div>
          <div className="profile-stats">
            <div className="p-stat">
              <strong>{allIssues.length}</strong>
              <span>Total Borrowed</span>
            </div>
            <div className="p-stat">
              <strong>{activeIssues.length}</strong>
              <span>Currently Active</span>
            </div>
            <div className="p-stat overdue-stat">
              <strong>{overdueCount}</strong>
              <span>Overdue</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="profile-tabs">
          {['overview', 'active', 'history'].map((tab) => (
            <button
              key={tab}
              className={`p-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'overview' && '👤 Overview'}
              {tab === 'active' && `📖 Active (${activeIssues.length})`}
              {tab === 'history' && `📋 History (${pastIssues.length})`}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="tab-content">
            <div className="info-grid">
              <div className="info-section">
                <h2 className="info-title">Personal Details</h2>
                <div className="info-rows">
                  <div className="info-row">
                    <span className="info-label">Full Name</span>
                    <span className="info-val">{currentUser.name}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Email</span>
                    <span className="info-val">{currentUser.email}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Phone</span>
                    <span className="info-val">{currentUser.phone || '—'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Address</span>
                    <span className="info-val">{currentUser.address || '—'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Member Since</span>
                    <span className="info-val">{currentUser.joinedDate}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Role</span>
                    <span className="info-val role-chip">{currentUser.role}</span>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <h2 className="info-title">Quick Summary</h2>
                <div className="summary-cards">
                  <div className="sum-card">
                    <span className="sum-icon">📚</span>
                    <div>
                      <strong>{allIssues.length}</strong>
                      <p>Books borrowed in total</p>
                    </div>
                  </div>
                  <div className="sum-card">
                    <span className="sum-icon">📖</span>
                    <div>
                      <strong>{activeIssues.length}</strong>
                      <p>Currently with you</p>
                    </div>
                  </div>
                  <div className={`sum-card ${overdueCount > 0 ? 'danger' : ''}`}>
                    <span className="sum-icon">⏰</span>
                    <div>
                      <strong>{overdueCount}</strong>
                      <p>Overdue {overdueCount > 0 ? '— please return!' : ''}</p>
                    </div>
                  </div>
                  <div className="sum-card">
                    <span className="sum-icon">✅</span>
                    <div>
                      <strong>{pastIssues.length}</strong>
                      <p>Books returned</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-actions">
              <button className="logout-action" onClick={handleLogout}>
                Sign Out
              </button>
            </div>
          </div>
        )}

        {activeTab === 'active' && (
          <div className="tab-content">
            {activeIssues.length === 0 ? (
              <div className="empty-tab">
                <p>📚</p>
                <h3>No active issues</h3>
                <p>You haven't borrowed any books currently.</p>
              </div>
            ) : (
              <div className="issues-list">
                {activeIssues.map((issue) => {
                  const overdue = isIssueOverdue(issue);
                  return (
                    <div
                      key={issue.id}
                      className={`issue-card ${overdue ? 'overdue-card' : ''}`}
                    >
                      <div className="issue-card-left">
                        <div className="issue-book-icon">📗</div>
                        <div>
                          <h3 className="issue-book-title">{issue.bookTitle}</h3>
                          <div className="issue-meta">
                            <span>Issued: {issue.issuedDate}</span>
                            <span>|</span>
                            <span className={overdue ? 'text-red' : ''}>
                              Due: {issue.dueDate}
                              {overdue && ' ⚠ Overdue'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        className="return-issue-btn"
                        onClick={() => handleReturn(issue.id)}
                      >
                        Return
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="tab-content">
            {pastIssues.length === 0 ? (
              <div className="empty-tab">
                <p>📋</p>
                <h3>No history yet</h3>
                <p>Books you've returned will appear here.</p>
              </div>
            ) : (
              <div className="issues-list">
                {pastIssues.map((issue) => {
                  const { label, cls } = getStatusLabel(issue.status);
                  return (
                    <div key={issue.id} className="issue-card past-card">
                      <div className="issue-card-left">
                        <div className="issue-book-icon">📘</div>
                        <div>
                          <h3 className="issue-book-title">{issue.bookTitle}</h3>
                          <div className="issue-meta">
                            <span>Issued: {issue.issuedDate}</span>
                            <span>|</span>
                            <span>Returned: {issue.returnedDate}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`issue-chip ${cls}`}>{label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
