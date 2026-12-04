import React from 'react';
import {
  Clock,
  FileEdit,
  FileSearch,
  CheckCircle2,
  Globe2,
  XCircle,
  Archive,
} from 'lucide-react';

const STATUS_MAP = {
  Draft: { cls: 'sev-warning', icon: FileEdit },
  'Pending Review': { cls: 'sev-warning', icon: Clock },
  'Under Review': { cls: 'sev-info', icon: FileSearch },
  Approved: { cls: 'sev-normal', icon: CheckCircle2 },
  Published: { cls: 'sev-normal', icon: Globe2 },
  Rejected: { cls: 'sev-critical', icon: XCircle },
  Archived: { cls: 'sev-info', icon: Archive },
};

export default function PublicationStatus({ status }) {
  const cfg = STATUS_MAP[status] || STATUS_MAP.Draft;
  const Icon = cfg.icon;
  return (
    <span className={`sev-pill ${cfg.cls}`}>
      <Icon size={12} />
      <span>{status}</span>
    </span>
  );
}
