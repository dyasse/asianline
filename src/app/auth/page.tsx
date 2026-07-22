import { login, signup } from "./actions";
export default function AuthPage() {
  return (
    <section className="section">
      <div className="container card" style={{ maxWidth: 520, padding: 40 }}>
        <div className="eyebrow">Welcome to Asianline</div>
        <h1 className="section-title" style={{ fontSize: 42 }}>
          Your beauty account
        </h1>
        <form style={{ display: "grid", gap: 14 }}>
          <label>
            Email
            <input className="input" type="email" name="email" required />
          </label>
          <label>
            Password
            <input
              className="input"
              type="password"
              name="password"
              minLength={8}
              required
            />
          </label>
          <button formAction={login} className="btn btn-primary">
            Sign in
          </button>
          <button formAction={signup} className="btn btn-outline">
            Create account
          </button>
        </form>
      </div>
    </section>
  );
}
