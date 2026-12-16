import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { demoAccount, demoPassword, demoProfiles, normalizeUsername, readDemoProfile, validatePasswordChange } from './demo-auth'

const sessionKey = 'english6-demo-session-v1'
const profilesKey = 'english6-demo-profiles-v1'
const SessionContext = createContext(null)

function readStored(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch { return null }
}

function readSession() {
  const value = readStored(sessionKey)
  return value?.id === demoAccount.id ? demoAccount : readDemoProfile(value)
}

function saveProfiles(accounts) {
  try { localStorage.setItem(profilesKey, JSON.stringify([...accounts.values()].filter(account => account.id !== demoAccount.id))) }
  catch { /* The current tab still has the profile. */ }
}

export function DemoSessionProvider({ children }) {
  const [session, setSession] = useState(readSession)
  const [accounts] = useState(() => demoProfiles(readStored(profilesKey), session))
  const passwords = useRef(new Map())
  const passwordFor = account => passwords.current.get(account.id) ?? demoPassword

  // Retain profiles from older versions that saved the signed-in session only.
  useEffect(() => { saveProfiles(accounts) }, [accounts])

  function changeSession(account) {
    setSession(account)
    try {
      if (account) localStorage.setItem(sessionKey, JSON.stringify(account))
      else localStorage.removeItem(sessionKey)
    } catch { /* storage unavailable */ }
  }

  function registerDemo(name, username, password) {
    const alias = normalizeUsername(username)
    const account = { id: globalThis.crypto?.randomUUID?.() ?? `student-${Date.now()}`, username: alias, name: name.trim() }
    accounts.set(alias, account)
    passwords.current.set(account.id, password)
    saveProfiles(accounts)
    return alias
  }

  function loginDemo(username, password) {
    const account = accounts.get(normalizeUsername(username))
    if (!account || password !== passwordFor(account)) return false
    changeSession(account)
    return true
  }

  function changeDemoPassword(values) {
    if (!session) return { current: 'Em cần đăng nhập để đổi mật khẩu.' }
    const errors = validatePasswordChange(values, passwordFor(session))
    if (!Object.keys(errors).length) passwords.current.set(session.id, values.password)
    return errors
  }

  return <SessionContext.Provider value={{
    session,
    hasAccount: username => accounts.has(normalizeUsername(username)),
    registerDemo,
    loginDemo,
    changeDemoPassword,
    openSampleAccount: () => { passwords.current.delete(demoAccount.id); changeSession(demoAccount) },
    logout: () => changeSession(null),
  }}>{children}</SessionContext.Provider>
}

export function useDemoSession() {
  return useContext(SessionContext)
}
