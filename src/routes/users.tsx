import { createFileRoute, redirect } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Edit2, Trash2, ChevronLeft, ChevronRight, Mail, Loader2, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button, Card, Input, Label, cn } from '../components/UI'

export const Route = createFileRoute('/users')({
  beforeLoad: ({ context, location }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      })
    }
  },
  component: UsersPage,
})

interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  image: string
}

interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}

function UsersPage() {
  const [page, setPage] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const queryClient = useQueryClient()
  const perPage = 6

  const { data, isLoading, isError, error } = useQuery<UsersResponse>({
    queryKey: ['users', page],
    queryFn: async () => {
      const skip = (page - 1) * perPage
      const resp = await fetch(`https://dummyjson.com/users?limit=${perPage}&skip=${skip}`)
      if (!resp.ok) throw new Error('Failed to fetch users')
      return resp.json()
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const resp = await fetch(`https://dummyjson.com/users/${id}`, { method: 'DELETE' })
      if (!resp.ok) throw new Error('Delete failed')
    },
    onSuccess: () => {
      alert('User deleted successfully (Simulated)')
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const saveMutation = useMutation({
    mutationFn: async (user: Partial<User>) => {
      const url = user.id ? `https://dummyjson.com/users/${user.id}` : `https://dummyjson.com/users/add`
      const method = user.id ? 'PUT' : 'POST'
      // DummyJSON expects 'firstName' etc. not 'first_name'
      const resp = await fetch(url, {
        method,
        body: JSON.stringify(user),
        headers: { 'Content-Type': 'application/json' },
      })
      if (!resp.ok) throw new Error('Save failed')
      return resp.json()
    },
    onSuccess: () => {
      alert(editingUser ? 'User updated successfully (Simulated)' : 'User added successfully (Simulated)')
      setIsModalOpen(false)
      setEditingUser(null)
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const handleAdd = () => {
    setEditingUser(null)
    setIsModalOpen(true)
  }

  const handleEdit = (user: User) => {
    setEditingUser(user)
    setIsModalOpen(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      deleteMutation.mutate(id)
    }
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-6">
          <AlertCircle className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold">Something went wrong</h2>
        <p className="text-muted-foreground mt-2">{(error as Error).message}</p>
        <Button className="mt-6" onClick={() => queryClient.resetQueries({ queryKey: ['users'] })}>
          Try Again
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Users Directory</h1>
          <p className="text-muted-foreground mt-2">Manage your team members and their account permissions</p>
        </div>
        <Button onClick={handleAdd} className="h-12 px-6 flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add New User
        </Button>
      </div>

      <Card className="p-0 overflow-hidden border-none shadow-2xl">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left border-collapse">
            <thead className="bg-muted/50 border-b border-border/50">
              <tr>
                <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-sm font-bold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50 bg-background/30 backdrop-blur-sm">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-muted rounded-full" /><div className="space-y-2"><div className="h-4 w-24 bg-muted rounded" /><div className="h-3 w-16 bg-muted rounded" /></div></div></td>
                    <td className="px-6 py-4"><div className="h-4 w-40 bg-muted rounded" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-muted rounded-full" /></td>
                    <td className="px-6 py-4 text-right"><div className="h-8 w-8 bg-muted rounded-lg ml-auto" /></td>
                  </tr>
                ))
              ) : (
                data?.users.map((user) => (
                  <motion.tr
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={user.id}
                    className="hover:bg-primary/5 transition-colors group"
                  >
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <img src={user.image} alt={user.firstName} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-primary/20" />
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                        </div>
                        <div>
                          <p className="font-bold text-foreground">{user.firstName} {user.lastName}</p>
                          <p className="text-xs text-muted-foreground font-medium">ID: #{user.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Mail className="w-4 h-4 text-primary/50" />
                        {user.email}
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-700">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="outline" size="icon" onClick={() => handleEdit(user)} className="w-9 h-9 rounded-lg p-0">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => handleDelete(user.id)} className="w-9 h-9 rounded-lg p-0 text-red-500 hover:text-red-600 hover:bg-red-50">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-border/50 bg-muted/20">
            <p className="text-sm text-muted-foreground font-medium">
              Showing <span className="text-foreground font-bold">{data.skip + 1}</span> to{' '}
              <span className="text-foreground font-bold">{Math.min(data.skip + perPage, data.total)}</span> of{' '}
              <span className="text-foreground font-bold">{data.total}</span> users
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="w-10 h-10 p-0 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              {Array.from({ length: Math.ceil(data.total / perPage) }).slice(0, 5).map((_, i) => (
                <Button
                  key={i}
                  variant={page === i + 1 ? 'primary' : 'outline'}
                  onClick={() => setPage(i + 1)}
                  className={cn("w-10 h-10 p-0 rounded-lg", page === i + 1 && "shadow-md")}
                >
                  {i + 1}
                </Button>
              ))}
              <Button
                variant="outline"
                disabled={page >= Math.ceil(data.total / perPage)}
                onClick={() => setPage((p) => p + 1)}
                className="w-10 h-10 p-0 rounded-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* User Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg glass-card rounded-[2.5rem] p-10 shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-6">{editingUser ? 'Edit User' : 'Add New User'}</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const formData = new FormData(e.currentTarget)
                  const values = {
                    id: editingUser?.id,
                    firstName: formData.get('firstName') as string,
                    lastName: formData.get('lastName') as string,
                    email: formData.get('email') as string,
                  }
                  saveMutation.mutate(values)
                }}
                className="space-y-6"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="firstName" defaultValue={editingUser?.firstName} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="lastName" defaultValue={editingUser?.lastName} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" defaultValue={editingUser?.email} required />
                </div>
                <div className="flex gap-4 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="flex-1 h-12">
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 h-12" disabled={saveMutation.isPending}>
                    {saveMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Changes'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
