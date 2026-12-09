import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  Input,
  Modal,
  Pagination,
  Select,
  Skeleton,
  Stepper,
  Table,
  Toast,
} from '../../components/ui';

export function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [page, setPage] = useState(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Phase 1 Banner */}
      <Card padding="lg" className="bg-gradient-to-br from-brand-lavender via-white to-white">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <Badge tone="green" dot>
              Phase 1 Scaffold Active • Counter Pickup Only
            </Badge>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-navy">
              UniCart — Smart Campus Store &amp; Warehouse System
            </h1>
            <p className="text-sm sm:text-base text-ink-muted">
              Students order online, warehouse staff pack items, and students collect at the
              college store counter with a unique pickup code and pay on collection.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setModalOpen(true)}>Preview Modal</Button>
            <Button variant="secondary" onClick={() => setConfirmOpen(true)}>
              Preview Confirm
            </Button>
            <Button
              variant="accent"
              onClick={() => setToastMsg('UI component library & Phase 1 scaffold ready!')}
            >
              Show Toast
            </Button>
          </div>
        </div>
      </Card>

      {/* Design System Component Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-display text-lg font-bold text-brand-navy mb-4">
            Status &amp; Form Tokens
          </h2>
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge tone="green">In Stock</Badge>
            <Badge tone="amber">Low Stock</Badge>
            <Badge tone="red">Out of Stock</Badge>
            <Badge tone="blue">Placed / Accepted</Badge>
            <Badge tone="purple">Ready for Pickup</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input id="demo-usn" label="Student USN" placeholder="1MS22CS042" />
            <Select
              id="demo-cat"
              label="Category"
              options={[
                { value: 'stationery', label: 'Stationery & Academic' },
                { value: 'snacks', label: 'Healthy Snacks' },
                { value: 'medical', label: 'Medical Essentials' },
              ]}
            />
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-lg font-bold text-brand-navy mb-4">
            Order Stepper &amp; Skeleton Preview
          </h2>
          <Stepper
            currentStep={2}
            steps={[
              { label: 'Placed' },
              { label: 'Accepted' },
              { label: 'Packing' },
              { label: 'Ready' },
              { label: 'Collected' },
            ]}
          />
          <div className="mt-5 grid grid-cols-3 gap-3">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </div>
        </Card>
      </div>

      {/* Table + Pagination + EmptyState */}
      <div className="space-y-4">
        <Table
          columns={[
            { key: 'code', header: 'Pickup Code' },
            { key: 'usn', header: 'Student USN' },
            { key: 'total', header: 'Counter Total' },
            {
              key: 'status',
              header: 'Status',
              render: (r) => <Badge tone={r.tone}>{r.status}</Badge>,
            },
          ]}
          data={[
            { _id: '1', code: 'UC-48291', usn: '1MS22CS042', total: '₹345', status: 'Ready for Pickup', tone: 'purple' },
            { _id: '2', code: 'UC-73104', usn: '1MS22EC019', total: '₹1,150', status: 'Packing', tone: 'amber' },
          ]}
        />
        <Pagination page={page} totalPages={3} onPageChange={setPage} />
      </div>

      <EmptyState
        title="Phase 1 UI Primitives Verified"
        description="All 14 reusable components, Tailwind design tokens, and layouts are wired."
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="UniCart Counter Pickup"
        subtitle="Collection Notice"
      >
        <p className="text-sm text-ink-muted">
          All orders are collected at the College Store Counter (Academic Block A). Payment is
          made at the counter upon handover.
        </p>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          setToastMsg('Confirmed action!');
        }}
        title="Confirm Action"
        description="Sample confirmation dialog for Phase 1 verification."
      />

      <Toast message={toastMsg} type="success" onClose={() => setToastMsg('')} />
    </div>
  );
}
