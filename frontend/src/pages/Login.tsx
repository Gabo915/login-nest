import { useState } from "react"
import "./auth.css"

export default function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const login = async () => {

  const res = await fetch("http://localhost:3000/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  })

  const data = await res.json()

  if (!res.ok) {
    alert(data.message)   // aquí se muestra el mensaje del backend
    return
  }

  window.location.href = "/dashboard"
}

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2>Login</h2>

        <input
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={login}>
          Login
        </button>

      </div>

    </div>
  )
}