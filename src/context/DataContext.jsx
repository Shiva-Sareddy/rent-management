import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from '../services/supabaseClient'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [tenants, setTenants] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const fetchedRef = useRef(false)

  const fetchAll = useCallback(async (force = false) => {
    if (fetchedRef.current && !force) return
    fetchedRef.current = true
    const { data: { user } } = await supabase.auth.getUser()
    const [{ data: t }, { data: p }] = await Promise.all([
      supabase.from('tenants').select('*').eq('user_id', user.id),
      supabase.from('rent_payments').select('*'),
    ])
    setTenants(t || [])
    setPayments(p || [])
    setLoading(false)
  }, [])

  // Optimistic updaters — no re-fetch needed for mutations
  const addTenant    = (t)  => setTenants(prev => [t, ...prev])
  const updateTenant = (t)  => setTenants(prev => prev.map(x => x.id === t.id ? t : x))
  const removeTenant = (id) => setTenants(prev => prev.filter(x => x.id !== id))
  const addPayment    = (p)  => setPayments(prev => [p, ...prev])
  const updatePayment = (p)  => setPayments(prev => prev.map(x => x.id === p.id ? p : x))
  const removePayment = (id) => setPayments(prev => prev.filter(x => x.id !== id))
  const refresh = () => { fetchedRef.current = false; fetchAll(true) }

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) fetchAll()
    })
  }, [fetchAll])

  return (
    <DataContext.Provider value={{
      tenants, payments, loading,
      addTenant, updateTenant, removeTenant,
      addPayment, updatePayment, removePayment,
      refresh,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)
