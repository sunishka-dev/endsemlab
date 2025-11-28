// src/components/LoginForm.jsx
import React, { useState } from "react";

export default function LoginForm() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // lightweight client-side demo behavior (no backend)
    if (!studentId || !password) {
      setMessage("Please enter both Student ID and password.");
      return;
    }
    setMessage(`Signing in as ${studentId}... (demo)`);
    // mimic async behavior
    setTimeout(() => setMessage("Signed in (demo) — backend not implemented."), 800);
  }

  return (
    <section id="login" aria-labelledby="login-title">
      <h2 id="login-title">Student login</h2>
      <form onSubmit={handleSubmit} id="loginForm">
        <label htmlFor="studentId">Student ID</label>
        <input
          id="studentId"
          name="studentId"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="e.g. KU12345"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Sign in</button>
      </form>

      {message && <p className="form-message" role="status">{message}</p>}
    </section>
  );
}
