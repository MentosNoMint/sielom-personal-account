import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { UserRole } from '@/types/role.types'

interface User {
  fullName: string
  status: UserRole
  phoneNumber: string
  group: string
  groupId: string
  userId: string
}

interface AuthState {
  user: User | null
  status: 'idle' | 'loading' | 'error' | 'authenticated'
  _hasHydrated: boolean
  setUser: (user: User) => void
  setStatus: (status: AuthState['status']) => void
  setHasHydrated: (val: boolean) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: {
        fullName: "Панасеня В.В.",
        status: "Преподаватель",

        phoneNumber: "89090346526",
        group: "ИС-22/11",
        groupId: "06eac95a-bfd2-11ec-bba3-3cecef1f6e0c",
        userId: "88c01519-f9e1-11ec-bba8-3cecef1f6e0c",
      },
      status: 'idle',
      _hasHydrated: false,
      setUser: (user) => set({ user, status: 'authenticated' }),
      setStatus: (status) => set({ status }),
      setHasHydrated: (val) => set({ _hasHydrated: val }),
      logout: () => {
        set({ user: null, status: 'idle' })
      },
    }),
    {
      name: 'auth-storage',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    }
  )
)
