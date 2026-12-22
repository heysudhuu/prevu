'use client'

import React, { useState, useMemo } from 'react'
import {
  Search,
  CheckCircle2,
  Ban,
  Eye,
  Calendar,
  Mail,
  GraduationCap,
  Trophy,
  Clock,
  Activity,
  Bookmark,
  ExternalLink,
  UserX,
  RotateCcw,
  ShieldAlert,
  Timer,
  X,
  Users,
  Download
} from 'lucide-react'
import { exportRowsToCsv } from '@/lib/admin/exportCsv'
import { DataTable, Column } from '@/components/admin/ui/DataTable'
import { AdminPageHeader } from '@/components/admin/ui/AdminPageHeader'
import { StatusBadge } from '@/components/admin/ui/StatusBadge'
import { DetailDrawer } from '@/components/admin/ui/DetailDrawer'
import { ConfirmDialog } from '@/components/admin/ui/ConfirmDialog'
import { Button } from '@/components/ui/Button'
import {
  updateUserRole,
  suspendUserAccount,
  reviveUserAccount,
  updateSuspensionDuration,
  temporaryRemoveUserAccount,
  getUserManagementDetails
} from '../actions'

type DurationOption = '24' | '72' | '168' | '720' | 'permanent'

const DURATION_OPTIONS: { value: DurationOption; label: string; hours: number | null }[] = [
  { value: '24', label: '24 Hours', hours: 24 },
  { value: '72', label: '3 Days', hours: 72 },
  { value: '168', label: '7 Days', hours: 168 },
  { value: '720', label: '30 Days', hours: 720 },
  { value: 'permanent', label: 'Permanent', hours: null },
]

interface UserItem {
  id: string
  name: string
  username?: string
  email?: string
  student_uid?: string
  branch?: string
  current_semester?: number
  phone_number?: string
  cu_email?: string
  cu_verified?: boolean
  role: string
  status?: string
  suspended_until?: string | null
  suspended_reason?: string | null
  suspended_at?: string | null
  suspended_by?: string | null
  created_at: string
}

interface UsersClientProps {
  initialUsers: UserItem[]
  isSuperAdmin: boolean
  currentAdminId: string
}

export default function UsersClient({
  initialUsers,
  isSuperAdmin,
  currentAdminId
}: UsersClientProps) {
  const [users, setUsers] = useState<UserItem[]>(initialUsers)
  const [activeTab, setActiveTab] = useState<'all' | 'suspended'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')

  // Drawer state
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [userDetails, setUserDetails] = useState<any | null>(null)
  const [isLoadingDetails, setIsLoadingDetails] = useState(false)

  // Moderation modals & states
  const [suspendingUser, setSuspendingUser] = useState<UserItem | null>(null)
  const [suspendDuration, setSuspendDuration] = useState<DurationOption>('168')
  const [suspendReason, setSuspendReason] = useState('')
  const [editingDurationUser, setEditingDurationUser] = useState<UserItem | null>(null)
  const [editDurationValue, setEditDurationValue] = useState<DurationOption>('168')
  const [revivingUser, setRevivingUser] = useState<UserItem | null>(null)
  const [tempRemovingUser, setTempRemovingUser] = useState<UserItem | null>(null)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [actionLoading, setActionLoading] = useState(false)

  const suspendedUsers = useMemo(
    () => users.filter(u => u.status === 'suspended'),
    [users]
  )

  // Filtered dataset
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      if (activeTab === 'suspended' && u.status !== 'suspended') return false

      const term = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !term ||
        u.name?.toLowerCase().includes(term) ||
        u.username?.toLowerCase().includes(term) ||
        u.email?.toLowerCase().includes(term) ||
        u.student_uid?.toLowerCase().includes(term) ||
        u.cu_email?.toLowerCase().includes(term)

      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter
      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'active' && u.status !== 'suspended') ||
        (statusFilter === 'suspended' && u.status === 'suspended')

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [users, activeTab, searchQuery, roleFilter, statusFilter])

  // Open user drawer and load detailed contributions
  const handleOpenUserDrawer = async (user: UserItem) => {
    setSelectedUser(user)
    setIsLoadingDetails(true)
    const details = await getUserManagementDetails(user.id)
    setUserDetails(details)
    setIsLoadingDetails(false)
  }

  // Role change
  const handleRoleChange = async (userId: string, newRole: string) => {
    if (!confirm(`Change user role to ${newRole.toUpperCase()}?`)) return
    setActionLoading(true)
    const res = await updateUserRole(userId, newRole)
    if (res.success) {
      setUsers(prev => prev.map(u => (u.id === userId ? { ...u, role: newRole } : u)))
      if (selectedUser?.id === userId) {
        setSelectedUser(prev => prev ? { ...prev, role: newRole } : null)
      }
    } else {
      alert(res.error || 'Failed to update role')
    }
    setActionLoading(false)
  }

  // Suspend account with duration + reason
  const handleConfirmSuspension = async () => {
    if (!suspendingUser) return
    setActionLoading(true)
    setFeedback(null)
    const hours = DURATION_OPTIONS.find(d => d.value === suspendDuration)?.hours ?? null
    const res = await suspendUserAccount({
      userId: suspendingUser.id,
      reason: suspendReason,
      durationHours: hours,
    })
    if (res.success) {
      setUsers(prev =>
        prev.map(u =>
          u.id === suspendingUser.id
            ? {
                ...u,
                status: 'suspended',
                suspended_until: res.suspended_until ?? null,
                suspended_reason: res.suspended_reason ?? null,
                suspended_at: res.suspended_at ?? null,
                suspended_by: res.suspended_by ?? null,
              }
            : u
        )
      )
      if (selectedUser?.id === suspendingUser.id) {
        setSelectedUser(prev =>
          prev
            ? {
                ...prev,
                status: 'suspended',
                suspended_until: res.suspended_until ?? null,
                suspended_reason: res.suspended_reason ?? null,
              }
            : null
        )
      }
      setFeedback({
        type: 'success',
        message: `Suspended ${suspendingUser.name}. ${
          res.emailSent
            ? 'Email notification sent.'
            : res.emailDevMode
              ? 'SMTP not configured (logged in dev mode).'
              : 'No email sent.'
        }`,
      })
      setSuspendingUser(null)
      setSuspendReason('')
      setSuspendDuration('168')
    } else {
      setFeedback({ type: 'error', message: res.error || 'Failed to suspend account' })
    }
    setActionLoading(false)
  }

  // Revive suspended account
  const handleConfirmRevive = async () => {
    if (!revivingUser) return
    setActionLoading(true)
    setFeedback(null)
    const res = await reviveUserAccount(revivingUser.id)
    if (res.success) {
      setUsers(prev =>
        prev.map(u =>
          u.id === revivingUser.id
            ? {
                ...u,
                status: 'active',
                suspended_until: null,
                suspended_reason: null,
                suspended_at: null,
                suspended_by: null,
              }
            : u
        )
      )
      if (selectedUser?.id === revivingUser.id) {
        setSelectedUser(prev =>
          prev
            ? {
                ...prev,
                status: 'active',
                suspended_until: null,
                suspended_reason: null,
              }
            : null
        )
      }
      setFeedback({
        type: 'success',
        message: `Revived ${revivingUser.name}'s account.${res.emailSent ? ' Restoration email sent.' : ''}`,
      })
      setRevivingUser(null)
    } else {
      setFeedback({ type: 'error', message: res.error || 'Failed to revive account' })
    }
    setActionLoading(false)
  }

  // Update suspension duration
  const handleConfirmEditDuration = async () => {
    if (!editingDurationUser) return
    setActionLoading(true)
    setFeedback(null)
    const hours = DURATION_OPTIONS.find(d => d.value === editDurationValue)?.hours ?? null
    const res = await updateSuspensionDuration(editingDurationUser.id, hours)
    if (res.success) {
      setUsers(prev =>
        prev.map(u =>
          u.id === editingDurationUser.id
            ? { ...u, suspended_until: res.suspended_until ?? null }
            : u
        )
      )
      setFeedback({
        type: 'success',
        message: `Updated suspension duration for ${editingDurationUser.name}.${
          res.emailSent ? ' Email notification sent.' : ''
        }`,
      })
      setEditingDurationUser(null)
    } else {
      setFeedback({ type: 'error', message: res.error || 'Failed to update duration' })
    }
    setActionLoading(false)
  }

  // Temporary remove (allows user to rebuild account)
  const handleConfirmTempRemove = async () => {
    if (!tempRemovingUser) return
    setActionLoading(true)
    setFeedback(null)
    const res = await temporaryRemoveUserAccount(tempRemovingUser.id)
    if (res.success) {
      setUsers(prev => prev.filter(u => u.id !== tempRemovingUser.id))
      if (selectedUser?.id === tempRemovingUser.id) {
        setSelectedUser(null)
      }
      setFeedback({
        type: 'success',
        message: `Temporarily removed ${tempRemovingUser.name}. Their email, username, and UID are now freed to rebuild an account.`,
      })
      setTempRemovingUser(null)
    } else {
      setFeedback({ type: 'error', message: res.error || 'Failed to remove account' })
    }
    setActionLoading(false)
  }

  const columns: Column<UserItem>[] = [
    {
      key: 'name',
      header: 'Student Name & UID',
      sortable: true,
      render: u => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-300 font-bold text-xs uppercase shrink-0">
            {u.name?.charAt(0) || 'U'}
          </div>
          <div>
            <div className="font-bold text-prevu-text">{u.name || 'Anonymous Student'}</div>
            <div className="text-[11px] font-mono text-prevu-text-muted">
              {u.student_uid ? `${u.student_uid}` : 'No UID listed'}
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'username',
      header: 'Handle',
      sortable: true,
      render: u => (
        <span className="font-mono text-emerald-400 font-medium text-xs">
          @{u.username || 'unassigned'}
        </span>
      )
    },
    {
      key: 'email',
      header: 'Email / Verification',
      render: u => (
        <div className="space-y-0.5">
          <div className="text-xs text-prevu-text-muted font-mono">{u.email || '—'}</div>
          {u.cu_verified ? (
            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
              <CheckCircle2 className="w-3 h-3" /> CU Verified ({u.cu_email})
            </span>
          ) : (
            <span className="text-[10px] text-zinc-500">Unverified CU Email</span>
          )}
        </div>
      )
    },
    {
      key: 'branch',
      header: 'Program & Sem',
      render: u => (
        <span className="text-prevu-text-muted font-mono text-xs">
          {u.branch || 'BE-CSE'} • Sem {u.current_semester || 1}
        </span>
      )
    },
    {
      key: 'role',
      header: 'Role',
      sortable: true,
      render: u => <StatusBadge status={u.role} />
    },
    {
      key: 'status',
      header: 'Account Status',
      sortable: true,
      render: u => (
        <StatusBadge
          status={u.status === 'suspended' ? 'suspended' : 'active'}
          label={u.status === 'suspended' ? 'Suspended' : 'Active'}
        />
      )
    },
    {
      key: 'actions',
      header: <span className="text-right block">Actions</span>,
      className: 'text-right',
      render: u => (
        <div className="flex items-center justify-end gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleOpenUserDrawer(u)}
            className="h-7 px-2 text-xs text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light rounded-lg flex items-center gap-1"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Details</span>
          </Button>

          {isSuperAdmin && u.id !== currentAdminId && (
            <>
              {u.status === 'suspended' ? (
                <button
                  onClick={() => setRevivingUser(u)}
                  className="h-7 px-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 text-emerald-400 hover:bg-emerald-500/10"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Revive</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setSuspendingUser(u)
                      setSuspendDuration('168')
                      setSuspendReason('')
                    }}
                    className="h-7 px-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 text-red-400 hover:bg-red-500/10"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Suspend</span>
                  </button>
                  <button
                    onClick={() => setTempRemovingUser(u)}
                    title="Temporary Remove (user can rebuild account)"
                    className="h-7 px-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 text-amber-400 hover:bg-amber-500/10"
                  >
                    <UserX className="w-3.5 h-3.5" />
                    <span className="hidden lg:inline">Temp Remove</span>
                  </button>
                </>
              )}
            </>
          )}
        </div>
      )
    }
  ]

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <AdminPageHeader
        badge="Identity & Roles"
        title="Student & Staff Accounts"
        description="Browse registered university students, manage roles, suspend accounts with email notices, or temporarily remove accounts so users can rebuild."
        count={users.length}
        countLabel="Users"
        icon={Users}
        actions={
          <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={filteredUsers.length === 0}
            onClick={() =>
              exportRowsToCsv(
                `prevu-users-${new Date().toISOString().slice(0, 10)}.csv`,
                [
                  { key: 'name', label: 'Name' },
                  { key: 'username', label: 'Username' },
                  { key: 'student_uid', label: 'UID' },
                  { key: 'email', label: 'Email' },
                  { key: 'branch', label: 'Branch' },
                  { key: 'current_semester', label: 'Semester' },
                  { key: 'role', label: 'Role' },
                  { key: 'cu_verified', label: 'CU Verified' },
                  { key: 'is_suspended', label: 'Suspended' },
                ],
                filteredUsers.map((u: any) => ({
                  name: u.name || '',
                  username: u.username || '',
                  student_uid: u.student_uid || '',
                  email: u.email || '',
                  branch: u.branch || '',
                  current_semester: u.current_semester || '',
                  role: u.role || 'student',
                  cu_verified: u.cu_verified ? 'Yes' : 'No',
                  is_suspended: u.is_suspended ? 'Yes' : 'No',
                }))
              )
            }
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-white/[0.1] bg-black/50 hover:border-emerald-500/45 text-xs font-semibold text-zinc-200 hover:text-emerald-300 disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <div className="inline-flex p-1 rounded-xl bg-prevu-surface border border-prevu-surface-light">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'all'
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30'
                  : 'text-prevu-text-muted hover:text-prevu-text'
              }`}
            >
              All Accounts ({users.length})
            </button>
            <button
              onClick={() => setActiveTab('suspended')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'suspended'
                  ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                  : 'text-prevu-text-muted hover:text-prevu-text'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Suspended Accounts ({suspendedUsers.length})
            </button>
          </div>
          </div>
        }
      />

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-xs font-medium ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-red-500/10 border-red-500/30 text-red-300'
          }`}
        >
          <span>{feedback.message}</span>
          <button onClick={() => setFeedback(null)} className="opacity-70 hover:opacity-100">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-prevu-surface/80 border border-prevu-surface-light shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search students by name, handle (@username), UID (e.g. 23BCS), or email..."
              className="w-full pl-10 pr-4 py-2 bg-prevu-bg/90 border border-prevu-surface-light rounded-xl text-xs text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none focus:border-emerald-500/50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              className="px-3 py-2 bg-prevu-bg/90 border border-prevu-surface-light rounded-xl text-xs text-prevu-text focus:outline-none focus:border-emerald-500/50 cursor-pointer"
            >
              <option value="ALL">All Roles</option>
              <option value="student">Student</option>
              <option value="moderator">Moderator</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>

            {activeTab === 'all' && (
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-prevu-bg/90 border border-prevu-surface-light rounded-xl text-xs text-prevu-text focus:outline-none focus:border-emerald-500/50 cursor-pointer"
              >
                <option value="ALL">All Statuses</option>
                <option value="active">Active Accounts</option>
                <option value="suspended">Suspended Accounts</option>
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Dedicated Suspended Accounts Section or All Users Table */}
      {activeTab === 'suspended' ? (
        <div className="space-y-3">
          {filteredUsers.length === 0 ? (
            <div className="p-10 rounded-2xl bg-prevu-surface/60 border border-prevu-surface-light text-center">
              <ShieldAlert className="w-8 h-8 text-prevu-text-muted mx-auto mb-2 opacity-60" />
              <p className="text-sm font-semibold text-prevu-text">No suspended accounts</p>
              <p className="text-xs text-prevu-text-muted mt-1">
                Suspended accounts will appear here with reason, duration, and revive controls.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredUsers.map(u => {
                const isPermanent = !u.suspended_until
                const expiryDate = u.suspended_until ? new Date(u.suspended_until) : null
                const isExpired = expiryDate ? expiryDate <= new Date() : false
                return (
                  <div
                    key={u.id}
                    className="p-4 rounded-2xl bg-prevu-surface/80 border border-red-500/25 shadow-lg space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-prevu-text">{u.name}</span>
                          {u.username && (
                            <span className="text-xs font-mono text-prevu-text-muted">
                              @{u.username}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-prevu-text-muted mt-0.5">
                          {u.email || u.cu_email || 'No email'}
                          {u.student_uid ? ` • ${u.student_uid}` : ''}
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                          isPermanent
                            ? 'bg-red-500/15 text-red-300 border-red-500/30'
                            : isExpired
                              ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                              : 'bg-orange-500/15 text-orange-300 border-orange-500/30'
                        }`}
                      >
                        {isPermanent
                          ? 'Permanent'
                          : isExpired
                            ? 'Expired (Auto-revives on login)'
                            : `Until ${expiryDate?.toLocaleString('en-IN', {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                              })}`}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-prevu-bg/80 border border-prevu-surface-light text-xs space-y-1">
                      <p className="text-prevu-text">
                        <span className="text-prevu-text-muted font-semibold">Reason: </span>
                        {u.suspended_reason || 'No reason recorded'}
                      </p>
                      <p className="text-[11px] text-prevu-text-muted">
                        Suspended {u.suspended_at ? new Date(u.suspended_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : 'recently'}
                        {u.suspended_by ? ` by ${u.suspended_by}` : ''}
                      </p>
                    </div>

                    {isSuperAdmin && u.id !== currentAdminId && (
                      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                        <button
                          onClick={() => handleOpenUserDrawer(u)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Details
                        </button>
                        <button
                          onClick={() => {
                            setEditingDurationUser(u)
                            setEditDurationValue(u.suspended_until ? '168' : 'permanent')
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 flex items-center gap-1"
                        >
                          <Timer className="w-3.5 h-3.5" />
                          Edit Duration
                        </button>
                        <button
                          onClick={() => setRevivingUser(u)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 flex items-center gap-1"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Revive Account
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      ) : (
        <DataTable
          data={filteredUsers}
          columns={columns}
          keyExtractor={u => u.id}
          pageSize={15}
          emptyTitle="No accounts found"
          emptyDescription="No student or staff accounts match your current filter query."
        />
      )}

      {/* User Detail Slide-out Drawer */}
      <DetailDrawer
        isOpen={!!selectedUser}
        title={selectedUser?.name || 'Student Profile'}
        subtitle={`UID: ${selectedUser?.student_uid || 'Unassigned'} • @${selectedUser?.username || 'user'}`}
        onClose={() => {
          setSelectedUser(null)
          setUserDetails(null)
        }}
        width="md"
        footer={
          selectedUser && isSuperAdmin && selectedUser.id !== currentAdminId && (
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <span className="text-xs text-prevu-text-muted font-medium">Assign Role:</span>
                <select
                  value={selectedUser.role}
                  onChange={e => handleRoleChange(selectedUser.id, e.target.value)}
                  className="px-2 py-1 bg-prevu-bg border border-prevu-surface-light rounded-lg text-xs text-prevu-text"
                >
                  <option value="student">Student</option>
                  <option value="moderator">Moderator</option>
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>

              <Button
                size="sm"
                variant="outline"
                onClick={() => setSuspendingUser(selectedUser)}
                className={`text-xs h-8 ${
                  selectedUser.status === 'suspended'
                    ? 'text-emerald-400 border-emerald-500/30'
                    : 'text-red-400 border-red-500/30'
                }`}
              >
                {selectedUser.status === 'suspended' ? 'Activate Account' : 'Suspend Account'}
              </Button>
            </div>
          )
        }
      >
        {selectedUser && (
          <div className="space-y-6 text-xs">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-prevu-bg border border-prevu-surface-light space-y-1">
                <div className="text-[10px] text-prevu-text-muted uppercase font-mono">Upload Contributions</div>
                <div className="text-xl font-bold font-mono text-prevu-text">
                  {isLoadingDetails ? '...' : userDetails?.uploadCount ?? 0}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-prevu-bg border border-prevu-surface-light space-y-1">
                <div className="text-[10px] text-prevu-text-muted uppercase font-mono">Saved Bookmarks</div>
                <div className="text-xl font-bold font-mono text-prevu-text">
                  {isLoadingDetails ? '...' : userDetails?.bookmarkCount ?? 0}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-prevu-bg border border-prevu-surface-light space-y-1">
                <div className="text-[10px] text-prevu-text-muted uppercase font-mono">CBT Tests Taken</div>
                <div className="text-xl font-bold font-mono text-emerald-400">
                  {isLoadingDetails ? '...' : userDetails?.cbtAttempts?.length ?? 0}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-prevu-bg border border-prevu-surface-light space-y-1">
                <div className="text-[10px] text-prevu-text-muted uppercase font-mono">Recent Views</div>
                <div className="text-xl font-bold font-mono text-cyan-400">
                  {isLoadingDetails ? '...' : userDetails?.recentViews?.length ?? 0}
                </div>
              </div>
            </div>

            {/* Profile Fields */}
            <div className="p-4 rounded-xl bg-prevu-bg/70 border border-prevu-surface-light space-y-3">
              <h4 className="text-[11px] font-semibold text-prevu-text-muted uppercase tracking-wider">
                Identity & Contact Information
              </h4>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-prevu-text-muted flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-emerald-400" /> Primary Email
                  </span>
                  <span className="font-mono text-prevu-text">{selectedUser.email || '—'}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-prevu-text-muted flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> CU Institutional Email
                  </span>
                  <span className="font-mono text-prevu-text">{selectedUser.cu_email || 'Not verified'}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-prevu-text-muted flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-400" /> Branch & Semester
                  </span>
                  <span className="text-prevu-text font-mono">
                    {selectedUser.branch || 'BE-CSE'} • Sem {selectedUser.current_semester || 1}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-prevu-text-muted flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" /> Joined Platform
                  </span>
                  <span className="text-prevu-text font-mono">
                    {selectedUser.created_at
                      ? new Date(selectedUser.created_at).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })
                      : '—'}
                  </span>
                </div>
              </div>
            </div>

            {/* Recently Active — Opened & Viewed Pages / Materials */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-semibold text-prevu-text-muted uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                Recently Active — Opened &amp; Viewed ({userDetails?.recentViews?.length || 0})
              </h4>

              {isLoadingDetails ? (
                <div className="py-4 text-center text-prevu-text-muted">Loading recent activity...</div>
              ) : !userDetails?.recentViews || userDetails.recentViews.length === 0 ? (
                <div className="p-4 rounded-xl bg-prevu-bg/40 border border-prevu-surface-light text-center text-prevu-text-muted">
                  No recent page or document views recorded yet for this session.
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {userDetails.recentViews.map(
                    (
                      view: {
                        path: string
                        label: string
                        subtitle: string
                        deviceType: string
                        timestamp: number
                      },
                      idx: number
                    ) => (
                      <div
                        key={`${view.path}-${view.timestamp}-${idx}`}
                        className="p-3 rounded-xl bg-prevu-bg border border-prevu-surface-light flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="font-semibold text-prevu-text truncate">{view.label}</div>
                          <div className="text-[11px] font-mono text-prevu-text-muted truncate">
                            {view.subtitle} • {view.deviceType}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[10px] font-mono text-prevu-text-muted">
                            {new Date(view.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          <a
                            href={view.path}
                            target="_blank"
                            rel="noreferrer"
                            title={`Open ${view.path}`}
                            className="p-1.5 rounded-lg bg-prevu-surface border border-prevu-surface-light text-cyan-400 hover:text-white"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

            {/* CBT Arena Activity */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-semibold text-prevu-text-muted uppercase tracking-wider flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                CBT Arena Activity ({userDetails?.cbtAttempts?.length || 0})
              </h4>

              {isLoadingDetails ? (
                <div className="py-4 text-center text-prevu-text-muted">Loading CBT history...</div>
              ) : !userDetails?.cbtAttempts || userDetails.cbtAttempts.length === 0 ? (
                <div className="p-4 rounded-xl bg-prevu-bg/40 border border-prevu-surface-light text-center text-prevu-text-muted">
                  No CBT mock tests attempted by this student yet.
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {userDetails.cbtAttempts.map(
                    (cbt: {
                      id: string
                      subjectCode: string
                      subjectName: string
                      score: number
                      totalQuestions: number
                      percentage: number
                      timeSpentSeconds: number
                      attemptsCount: number
                      updatedAt: string
                    }) => {
                      const mins = Math.floor((cbt.timeSpentSeconds || 0) / 60)
                      const secs = (cbt.timeSpentSeconds || 0) % 60
                      const pctColor =
                        cbt.percentage >= 75
                          ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
                          : cbt.percentage >= 50
                            ? 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                            : 'text-rose-400 bg-rose-500/10 border-rose-500/30'
                      return (
                        <div
                          key={cbt.id}
                          className="p-3 rounded-xl bg-prevu-bg border border-prevu-surface-light flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="font-semibold text-prevu-text truncate">{cbt.subjectName}</div>
                            <div className="text-[11px] font-mono text-prevu-text-muted flex items-center gap-2">
                              <span className="text-cyan-400">{cbt.subjectCode}</span>
                              <span>• {cbt.score}/{cbt.totalQuestions}</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {mins}m {secs}s
                              </span>
                            </div>
                          </div>
                          <div className="text-right shrink-0 space-y-0.5">
                            <span className={`inline-block px-2 py-0.5 rounded-md border text-[11px] font-mono font-bold ${pctColor}`}>
                              {cbt.percentage}%
                            </span>
                            <div className="text-[10px] font-mono text-prevu-text-muted">
                              {cbt.attemptsCount || 1}x • {new Date(cbt.updatedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      )
                    }
                  )}
                </div>
              )}
            </div>

            {/* Saved Bookmarks Preview */}
            {userDetails?.bookmarks && userDetails.bookmarks.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-[11px] font-semibold text-prevu-text-muted uppercase tracking-wider flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-emerald-400" />
                  Bookmarked Materials ({userDetails.bookmarks.length})
                </h4>
                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  {userDetails.bookmarks.map(
                    (bm: {
                      id: string
                      resource_id: string
                      resources?: {
                        exam_year?: number
                        subjects?: { name?: string; code?: string } | null
                        exam_types?: { name?: string } | null
                      } | null
                    }) => (
                      <div
                        key={bm.id}
                        className="p-3 rounded-xl bg-prevu-bg border border-prevu-surface-light flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-prevu-text truncate">
                            {bm.resources?.subjects?.name || 'Saved Paper'}
                          </div>
                          <div className="text-[11px] font-mono text-prevu-text-muted">
                            {bm.resources?.exam_types?.name || 'PYQ'} • {bm.resources?.exam_year || ''}
                          </div>
                        </div>
                        <a
                          href={`/paper/${bm.resource_id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg bg-prevu-surface border border-prevu-surface-light text-emerald-400 hover:text-white shrink-0"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Recent Uploads by this user */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-semibold text-prevu-text-muted uppercase tracking-wider">
                Uploaded Question Papers ({userDetails?.uploads?.length || 0})
              </h4>

              {isLoadingDetails ? (
                <div className="py-6 text-center text-prevu-text-muted">Loading contributions...</div>
              ) : userDetails?.uploads?.length === 0 ? (
                <div className="p-4 rounded-xl bg-prevu-bg/40 border border-prevu-surface-light text-center text-prevu-text-muted">
                  No question papers uploaded by this account yet.
                </div>
              ) : (
                <div className="space-y-2">
                  {userDetails?.uploads?.map((up: { id: string; exam_year: number; status: string; subjects?: { name?: string; code?: string } | null }) => (
                    <div
                      key={up.id}
                      className="p-3 rounded-xl bg-prevu-bg border border-prevu-surface-light flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-semibold text-prevu-text">{up.subjects?.name || 'Untitled Paper'}</div>
                        <div className="text-[11px] font-mono text-emerald-400">
                          {up.subjects?.code} • {up.exam_year}
                        </div>
                      </div>
                      <StatusBadge status={up.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </DetailDrawer>

      {/* Suspend Account Modal (Duration + Reason + Email Notification) */}
      {suspendingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-red-500/15 text-red-400">
                  <Ban className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-prevu-text">
                    Suspend Account
                  </h3>
                  <p className="text-xs text-prevu-text-muted">
                    {suspendingUser.name} ({suspendingUser.email || suspendingUser.student_uid})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSuspendingUser(null)}
                className="text-prevu-text-muted hover:text-prevu-text"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-prevu-text-muted leading-relaxed">
              Suspending revokes active sessions, blocks login &amp; account recreation with this email/Google/UID, and sends an email notice to the user.
            </p>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-prevu-text block">
                Suspension Duration
              </label>
              <div className="grid grid-cols-3 gap-2">
                {DURATION_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSuspendDuration(opt.value)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      suspendDuration === opt.value
                        ? 'bg-red-500/20 text-red-200 border-red-500/50'
                        : 'bg-prevu-bg/80 text-prevu-text-muted border-prevu-surface-light hover:text-prevu-text'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-prevu-text block">
                Reason (sent in user email)
              </label>
              <textarea
                rows={3}
                value={suspendReason}
                onChange={e => setSuspendReason(e.target.value)}
                placeholder="e.g. Repeated spam uploads / academic integrity violation"
                className="w-full px-3 py-2 rounded-xl bg-prevu-bg/90 border border-prevu-surface-light text-xs text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none focus:border-red-500/50"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSuspendingUser(null)}
                disabled={actionLoading}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleConfirmSuspension}
                disabled={actionLoading}
              >
                {actionLoading ? 'Suspending...' : 'Suspend & Notify'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Suspension Duration Modal */}
      {editingDurationUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-prevu-text">
                  Edit Suspension Duration
                </h3>
                <p className="text-xs text-prevu-text-muted">
                  {editingDurationUser.name}
                </p>
              </div>
              <button
                onClick={() => setEditingDurationUser(null)}
                className="text-prevu-text-muted hover:text-prevu-text"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {DURATION_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setEditDurationValue(opt.value)}
                  className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    editDurationValue === opt.value
                      ? 'bg-amber-500/20 text-amber-200 border-amber-500/50'
                      : 'bg-prevu-bg/80 text-prevu-text-muted border-prevu-surface-light hover:text-prevu-text'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditingDurationUser(null)}
                disabled={actionLoading}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleConfirmEditDuration}
                disabled={actionLoading}
              >
                {actionLoading ? 'Updating...' : 'Update Duration'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Revive Account Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!revivingUser}
        title="Revive Suspended Account?"
        description={`Reviving ${revivingUser?.name || 'this user'} will lift their suspension, re-enable Firebase sign-in, and send them a restoration email.`}
        confirmText="Revive Account"
        variant="primary"
        isLoading={actionLoading}
        onConfirm={handleConfirmRevive}
        onCancel={() => setRevivingUser(null)}
      />

      {/* Temporary Remove Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!tempRemovingUser}
        title="Temporarily Remove Account?"
        description={`This deletes ${tempRemovingUser?.name || 'this user'}'s profile and Firebase Auth login so their email, username, and Student UID are freed. Unlike a suspension, they CAN rebuild a fresh account from scratch.`}
        confirmText="Temporary Remove"
        variant="danger"
        isLoading={actionLoading}
        onConfirm={handleConfirmTempRemove}
        onCancel={() => setTempRemovingUser(null)}
      />
    </div>
  )
}
