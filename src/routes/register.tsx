import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { Eye, EyeOff, User, Mail, Lock, Phone, Globe } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button, Input, Label, Card } from '../components/UI'

export const Route = createFileRoute('/register')({
  component: Register,
})

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  country: z.string().min(1, 'Please select a country'),
  mobile: z.string().min(10, 'Mobile number must be at least 10 digits').regex(/^\d+$/, 'Mobile number must contain only digits'),
})

const countries = [
  { name: 'India', code: '+91', flag: '🇮🇳' },
  { name: 'United States', code: '+1', flag: '🇺🇸' },
  { name: 'United Kingdom', code: '+44', flag: '🇬🇧' },
  { name: 'Canada', code: '+1', flag: '🇨🇦' },
  { name: 'Australia', code: '+61', flag: '🇦🇺' },
  { name: 'Germany', code: '+49', flag: '🇩🇪' },
  { name: 'France', code: '+33', flag: '🇫🇷' },
  { name: 'Japan', code: '+81', flag: '🇯🇵' },
]

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      country: '+91',
      mobile: '',
    },
    onSubmit: async ({ value }) => {
      setIsLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log('Registration successful:', value)
      setIsLoading(false)
      navigate({ to: '/login' })
    },
  })

  return (
    <div className="flex items-center justify-center min-h-[90vh] py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xl"
      >
        <Card className="p-10">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-extrabold tracking-tight">Create Account</h1>
            <p className="text-muted-foreground mt-3 text-lg">Join us today and experience the difference</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              form.handleSubmit()
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <form.Field
              name="name"
              validators={{
                onChange: registerSchema.shape.name,
              }}
              children={(field) => (
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground/50" />
                    <Input
                      id="name"
                      placeholder="John Doe"
                      className="pl-12"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      error={field.state.meta.errors?.[0] as any}
                    />
                  </div>
                </div>
              )}
            />

            <form.Field
              name="email"
              validators={{
                onChange: registerSchema.shape.email,
              }}
              children={(field) => (
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground/50" />
                    <Input
                      id="email"
                      placeholder="john@example.com"
                      className="pl-12"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      error={field.state.meta.errors?.[0] as any}
                    />
                  </div>
                </div>
              )}
            />

            <form.Field
              name="country"
              children={(field) => (
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <div className="relative">
                    <Globe className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground/50 pointer-events-none" />
                    <select
                      id="country"
                      className="flex h-12 w-full rounded-xl border border-input bg-background/50 pl-12 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                    >
                      {countries.map((c) => (
                        <option key={c.name} value={c.code}>
                          {c.flag} {c.name} ({c.code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            />

            <form.Field
              name="mobile"
              validators={{
                onChange: registerSchema.shape.mobile,
              }}
              children={(field) => (
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground/50" />
                    <Input
                      id="mobile"
                      placeholder="9876543210"
                      className="pl-12"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      error={field.state.meta.errors?.[0] as any}
                    />
                  </div>
                </div>
              )}
            />

            <form.Field
              name="password"
              validators={{
                onChange: registerSchema.shape.password,
              }}
              children={(field) => (
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground/50" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      className="pl-12 pr-12"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      error={field.state.meta.errors?.[0] as any}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3.5 text-muted-foreground/50 hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              )}
            />

            <div className="md:col-span-2 pt-4">
              <Button type="submit" className="w-full h-14 text-xl font-bold" disabled={isLoading}>
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  'Create Account'
                )}
              </Button>
            </div>
          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-primary hover:underline underline-offset-4">
              Sign in here
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
