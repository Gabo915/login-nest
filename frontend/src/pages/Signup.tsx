import { useState } from "react"

export default function Signup() {

 const [email, setEmail] = useState("")
 const [password, setPassword] = useState("")

 const signup = async () => {

  await fetch("http://localhost:3000/users/signup", {
   method: "POST",
   headers: {
    "Content-Type": "application/json"
   },
   body: JSON.stringify({
    email,
    password
   })
  })

  alert("User created")
 }

 return (
  <div>

   <h2>Signup</h2>

   <input
    placeholder="email"
    onChange={e => setEmail(e.target.value)}
   />

   <input
    type="password"
    placeholder="password"
    onChange={e => setPassword(e.target.value)}
   />

   <button onClick={signup}>
    Signup
   </button>

  </div>
 )
}