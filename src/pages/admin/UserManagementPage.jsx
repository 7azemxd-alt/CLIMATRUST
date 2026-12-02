import React, { useState } from 'react';
import { Users, CheckCircle2, XCircle, AlertTriangle, FileSearch, ShieldOff, ShieldCheck } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { useAuth } from '../../hooks/useAuth';
import { APPLICATION_STATUSES } from '../../services/authService';

export default function UserManagementPage() {
  const { applications, institutionalUsers, updateApplicationStatus, updateUserAccount } = useAuth();
  const [statusFilter, setStatusFilter] = useState('All');
  const [noteDrafts, setNoteDrafts] = useState({});

  const filteredApps =
    statusFilter === 'All' ? applications : applications.filter((a) => a.status === statusFilter);

  const handleStatusChange = (app, nextStatus) => {
    const customNote = noteDrafts[app.id];
    const defaultNotes = {
      'Under Review': 'Assigned to institutional verification team.',
      Approved: 'Institutional credentials verified. Portal access granted.',
      Rejected: customNote || 'Insufficient institutional verification documentation provided.',
      'Additional Information Required': customNote || 'Please verify official department directory or email domain.',
    };
    if (nextStatus === 'Rejected' && !window.confirm(`Reject application ${app.id} for ${app.fullName}?`)) {
      return;
    }
    updateApplicationStatus(app.id, nextStatus, customNote || defaultNotes[nextStatus]);
  };

  const toggleUserStatus = (u) => {
    const next = u.status === 'Active' ? 'Suspended' : 'Active';
    if (!window.confirm(`${next === 'Suspended' ? 'Suspend' : 'Restore'} access for ${u.fullName}?`)) return;
    updateUserAccount(u.id, { status: next });
  };

  const statusCls = (s) => {
    if (s === 'Approved' || s === 'Active') return 'sev-normal';
    if (s === 'Rejected' || s === 'Suspended') return 'sev-critical';
    if (s === 'Under Review') return 'sev-info';
    return 'sev-warning';
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">User &amp; Institutional Access Management</h1>
          <p className="admin-page-sub">
            Review institutional applications, verify affiliations, approve or reject access requests, and manage approved accounts.
          </p>
        </div>
        <DataSourceBadge isLive={false} label="Frontend Demo Governance State" />
      </div>

      {/* Institutional Applications Queue */}
      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">
            <FileSearch size={17} color="var(--ct-accent)" />
            <span>Institutional Access Applications ({filteredApps.length})</span>
          </h2>
        </div>

        <div className="admin-filter-bar">
          {['All', ...APPLICATION_STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`a-btn ${statusFilter === st ? 'a-btn--cyan' : ''}`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Applicant &amp; Institution</th>
                <th>Requested Role</th>
                <th>Reason &amp; Verification Note</th>
                <th>Status</th>
                <th>Review Decision</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map((app) => (
                <tr key={app.id}>
                  <td style={{ minWidth: 230 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ct-accent)' }}>{app.id}</div>
                    <div style={{ fontWeight: 700 }}>{app.fullName}</div>
                    <div style={{ fontSize: 12, color: 'var(--ct-text-muted)' }}>{app.email}</div>
                    <div style={{ fontSize: 12, marginTop: 2 }}>
                      {app.institutionName} ({app.institutionType} · {app.country})
                    </div>
                  </td>
                  <td>
                    <span className={`sev-pill ${app.requestedRole === 'admin' ? 'sev-warning' : 'sev-info'}`}>
                      {app.requestedRole === 'admin' ? 'Administrator' : 'News Publisher'}
                    </span>
                  </td>
                  <td style={{ maxWidth: 320 }}>
                    <div style={{ fontSize: 12.5, marginBottom: 6 }}>{app.reason}</div>
                    <input
                      type="text"
                      className="a-input"
                      style={{ width: '100%', padding: '5px 8px', fontSize: 12 }}
                      placeholder={app.reviewNote || 'Add review explanation / note...'}
                      value={noteDrafts[app.id] ?? ''}
                      onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [app.id]: e.target.value }))}
                    />
                  </td>
                  <td><span className={`sev-pill ${statusCls(app.status)}`}>{app.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      <button type="button" className="a-btn" style={{ padding: '4px 8px', fontSize: 11.5 }} onClick={() => handleStatusChange(app, 'Under Review')}>
                        Under Review
                      </button>
                      <button type="button" className="a-btn a-btn--cyan" style={{ padding: '4px 8px', fontSize: 11.5 }} onClick={() => handleStatusChange(app, 'Approved')}>
                        <CheckCircle2 size={12} /> Approve
                      </button>
                      <button type="button" className="a-btn" style={{ padding: '4px 8px', fontSize: 11.5 }} onClick={() => handleStatusChange(app, 'Additional Information Required')}>
                        <AlertTriangle size={12} /> More Info
                      </button>
                      <button type="button" className="a-btn a-btn--danger" style={{ padding: '4px 8px', fontSize: 11.5 }} onClick={() => handleStatusChange(app, 'Rejected')}>
                        <XCircle size={12} /> Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approved Institutional Users */}
      <div className="admin-panel">
        <div className="admin-panel-head">
          <h2 className="admin-panel-title">
            <Users size={17} color="var(--ct-accent)" />
            <span>Registered Institutional Accounts ({institutionalUsers.length})</span>
          </h2>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Institution &amp; Country</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {institutionalUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{u.fullName}</div>
                    <div style={{ fontSize: 12, color: 'var(--ct-text-muted)' }}>{u.email}</div>
                  </td>
                  <td>
                    <div>{u.institutionName}</div>
                    <div style={{ fontSize: 12, color: 'var(--ct-text-muted)' }}>{u.department} · {u.country}</div>
                  </td>
                  <td>
                    <span className={`sev-pill ${u.role === 'admin' ? 'sev-warning' : 'sev-info'}`}>
                      {u.role === 'admin' ? 'Institutional Admin' : 'News Publisher'}
                    </span>
                  </td>
                  <td><span className={`sev-pill ${statusCls(u.status)}`}>{u.status}</span></td>
                  <td>
                    <button
                      type="button"
                      className={`a-btn ${u.status === 'Active' ? 'a-btn--danger' : 'a-btn--cyan'}`}
                      style={{ padding: '5px 10px' }}
                      onClick={() => toggleUserStatus(u)}
                    >
                      {u.status === 'Active' ? (
                        <>
                          <ShieldOff size={13} />
                          <span>Suspend Access</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck size={13} />
                          <span>Restore Access</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
