import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import FormulaireAuth from '../components/FormulaireAuth'

export default function Login() {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogin = (email) => {
    login(email)
    navigate('/home')
  }

  return (
    <div>
      <FormulaireAuth onLogin={handleLogin} />
    </div>
  )
}
