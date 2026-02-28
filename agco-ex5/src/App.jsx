import { useState, useRef } from "react";
import { useForm } from "react-hook-form";

/* ─────────────────────────────────────────────
   STYLES
───────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:      #0f0e11;
    --surface: #1a1820;
    --border:  #2e2b38;
    --accent:  #c9a96e;
    --accent2: #7c6af0;
    --text:    #e8e4f0;
    --muted:   #7a7585;
    --error:   #e06b6b;
    --success: #6bbd8c;
    --radius:  14px;
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; }

  .app-wrap {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background:
      radial-gradient(ellipse 60% 40% at 20% 20%, rgba(124,106,240,.12) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 80% 80%, rgba(201,169,110,.10) 0%, transparent 60%),
      var(--bg);
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 48px 40px;
    width: 100%;
    max-width: 420px;
    box-shadow: 0 24px 80px rgba(0,0,0,.5);
    animation: slideUp .4s cubic-bezier(.22,1,.36,1);
  }
  @keyframes slideUp {
    from { opacity:0; transform: translateY(24px); }
    to   { opacity:1; transform: translateY(0); }
  }

  .logo { display: flex; align-items: center; gap: 10px; margin-bottom: 32px; }
  .logo-mark {
    width: 36px; height: 36px; border-radius: 10px;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  }
  .logo-name { font-family: 'Playfair Display', serif; font-size: 20px; letter-spacing: .02em; }

  h1 { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 600; margin-bottom: 6px; }
  .sub { color: var(--muted); font-size: 14px; margin-bottom: 32px; line-height: 1.5; }

  .field { margin-bottom: 18px; }
  label { display: block; font-size: 12px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }

  input[type="text"], input[type="email"], input[type="password"] {
    width: 100%; padding: 12px 16px;
    background: var(--bg); border: 1px solid var(--border);
    border-radius: var(--radius); color: var(--text);
    font-family: 'DM Sans', sans-serif; font-size: 15px;
    outline: none; transition: border-color .2s, box-shadow .2s;
  }
  input:focus { border-color: var(--accent2); box-shadow: 0 0 0 3px rgba(124,106,240,.15); }
  input.err   { border-color: var(--error);   box-shadow: 0 0 0 3px rgba(224,107,107,.12); }
  .err-msg { color: var(--error); font-size: 12px; margin-top: 6px; }

  /* alert banner for wrong login */
  .alert {
    background: rgba(224,107,107,.1); border: 1px solid rgba(224,107,107,.3);
    color: var(--error); border-radius: var(--radius);
    padding: 10px 14px; font-size: 13px; margin-bottom: 20px;
    animation: slideUp .3s ease;
  }

  .avatar-picker { display: flex; flex-direction: column; align-items: center; margin-bottom: 28px; cursor: pointer; }
  .avatar-ring {
    width: 90px; height: 90px; border-radius: 50%;
    border: 2px dashed var(--border);
    display: flex; align-items: center; justify-content: center;
    overflow: hidden; transition: border-color .2s; background: var(--bg);
  }
  .avatar-ring:hover { border-color: var(--accent); }
  .avatar-ring img { width: 100%; height: 100%; object-fit: cover; }
  .avatar-hint { font-size: 12px; color: var(--muted); margin-top: 10px; }

  .btn {
    width: 100%; padding: 14px;
    background: linear-gradient(135deg, var(--accent2), #9b8cf7);
    border: none; border-radius: var(--radius);
    color: #fff; font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 500; cursor: pointer;
    transition: opacity .2s, transform .1s; margin-top: 8px;
  }
  .btn:hover  { opacity: .9; }
  .btn:active { transform: scale(.98); }
  .btn:disabled { opacity: .5; cursor: not-allowed; }

  .link-row { text-align: center; margin-top: 24px; font-size: 14px; color: var(--muted); }
  .link-row button { background: none; border: none; color: var(--accent); cursor: pointer; font-size: 14px; font-family: inherit; }
  .link-row button:hover { text-decoration: underline; }

  .steps { display: flex; gap: 6px; margin-bottom: 28px; }
  .step  { height: 4px; flex: 1; border-radius: 2px; background: var(--border); transition: background .3s; }
  .step.active { background: var(--accent2); }
  .step.done   { background: var(--accent); }

  .strength-bar { display: flex; gap: 4px; margin-top: 8px; }
  .strength-seg { height: 3px; flex: 1; border-radius: 2px; background: var(--border); transition: background .3s; }

  /* ── HOMEPAGE ── */
  .home-wrap {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background:
      radial-gradient(ellipse 60% 40% at 20% 20%, rgba(124,106,240,.12) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 80% 80%, rgba(201,169,110,.10) 0%, transparent 60%),
      var(--bg);
  }

  /* top nav bar */
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 40px;
    border-bottom: 1px solid var(--border);
    background: rgba(26,24,32,.8);
    backdrop-filter: blur(10px);
    position: sticky; top: 0; z-index: 10;
  }
  .nav-logo { display: flex; align-items: center; gap: 10px; }
  .nav-logo-mark {
    width: 32px; height: 32px; border-radius: 8px;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center; font-size: 16px;
  }
  .nav-logo-name { font-family: 'Playfair Display', serif; font-size: 18px; }
  .nav-right { display: flex; align-items: center; gap: 14px; }
  .nav-avatar {
    width: 38px; height: 38px; border-radius: 50%;
    border: 2px solid var(--accent);
    object-fit: cover; cursor: pointer;
  }
  .nav-avatar-placeholder {
    width: 38px; height: 38px; border-radius: 50%;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; font-weight: 600; color: #fff;
    border: 2px solid var(--accent); cursor: pointer;
  }
  .nav-name { font-size: 14px; color: var(--muted); }
  .logout-btn {
    background: none; border: 1px solid var(--border); color: var(--muted);
    padding: 7px 18px; border-radius: 99px; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    transition: border-color .2s, color .2s;
  }
  .logout-btn:hover { border-color: var(--accent); color: var(--accent); }

  /* hero section */
  .hero {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; text-align: center;
    padding: 80px 24px 60px;
    flex: 1;
  }
  .hero-avatar {
    width: 100px; height: 100px; border-radius: 50%;
    border: 3px solid var(--accent); object-fit: cover;
    margin-bottom: 24px;
    box-shadow: 0 0 40px rgba(201,169,110,.3);
  }
  .hero-avatar-placeholder {
    width: 100px; height: 100px; border-radius: 50%;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center;
    font-size: 40px; font-weight: 700; color: #fff;
    margin-bottom: 24px;
    box-shadow: 0 0 40px rgba(124,106,240,.3);
    border: 3px solid var(--accent);
  }
  .hero-badge {
    background: rgba(107,189,140,.1); border: 1px solid rgba(107,189,140,.3);
    color: var(--success); padding: 4px 14px; border-radius: 99px;
    font-size: 12px; letter-spacing: .06em; text-transform: uppercase;
    margin-bottom: 16px;
  }
  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: 42px; font-weight: 600; margin-bottom: 12px;
    background: linear-gradient(135deg, var(--text), var(--accent));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .hero-sub { color: var(--muted); font-size: 16px; max-width: 400px; line-height: 1.6; margin-bottom: 32px; }
  .hero-email {
    background: rgba(124,106,240,.1); border: 1px solid rgba(124,106,240,.2);
    color: var(--accent2); padding: 6px 16px; border-radius: 99px; font-size: 13px;
  }

  /* info cards row */
  .cards-row {
    display: flex; gap: 16px; justify-content: center;
    padding: 0 24px 60px; flex-wrap: wrap;
  }
  .info-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 24px 28px; min-width: 160px;
    text-align: center;
  }
  .info-card .ic-label { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
  .info-card .ic-value { font-family: 'Playfair Display', serif; font-size: 20px; }
`;

function injectStyles() {
  if (document.getElementById("auth-styles")) return;
  const s = document.createElement("style");
  s.id = "auth-styles";
  s.textContent = css;
  document.head.appendChild(s);
}

/* ── Password Strength ── */
function passwordStrength(pw) {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8)          score++;
  if (/[A-Z]/.test(pw))        score++;
  if (/[0-9]/.test(pw))        score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}
const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
const strengthColor = ["", "#e06b6b", "#e0a96b", "#6bbde0", "#6bbd8c"];

function StrengthMeter({ password }) {
  const s = passwordStrength(password);
  return (
    <div>
      <div className="strength-bar">
        {[1,2,3,4].map(i => (
          <div key={i} className="strength-seg"
            style={{ background: i <= s ? strengthColor[s] : undefined }} />
        ))}
      </div>
      {s > 0 && <p style={{ fontSize:11, color: strengthColor[s], marginTop:4 }}>{strengthLabel[s]}</p>}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 1 – LOGIN
   - Only lets you in if you have a registered account
───────────────────────────────────────────── */
function LoginPage({ onLogin, onGoRegister, registeredAccount }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [loginError, setLoginError] = useState("");

  function onSubmit(data) {
    return new Promise(resolve => {
      setTimeout(() => {
        // Check if an account exists AND credentials match
        if (!registeredAccount) {
          setLoginError("No account found. Please register first.");
        } else if (
          data.email !== registeredAccount.email ||
          data.password !== registeredAccount.password
        ) {
          setLoginError("Incorrect email or password. Please try again.");
        } else {
          setLoginError("");
          onLogin();
        }
        resolve();
      }, 800);
    });
  }

  return (
    <div className="app-wrap">
      <div className="card">
        <div className="logo">
          <div className="logo-mark">✦</div>
          <span className="logo-name">Lumière</span>
        </div>

        <h1>Welcome back</h1>
        <p className="sub">Sign in to continue to your dashboard.</p>

        {/* Show error banner if login fails */}
        {loginError && <div className="alert">⚠ {loginError}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className={errors.email ? "err" : ""}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email"
                }
              })}
            />
            {errors.email && <p className="err-msg">⚠ {errors.email.message}</p>}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className={errors.password ? "err" : ""}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" }
              })}
            />
            {errors.password && <p className="err-msg">⚠ {errors.password.message}</p>}
          </div>

          <button type="submit" className="btn" disabled={isSubmitting}>
            {isSubmitting ? "Signing in…" : "Sign In →"}
          </button>
        </form>

        <div className="link-row">
          Don't have an account?{" "}
          <button onClick={onGoRegister}>Create one</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 2 – REGISTER
   - Saves email + password so login can check them
───────────────────────────────────────────── */
function RegisterPage({ onRegistered, onGoLogin }) {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const password = watch("password", "");

  function onSubmit(data) {
    return new Promise(resolve => {
      setTimeout(() => {
        // Pass the credentials up so the root can store them
        onRegistered({ email: data.email, password: data.password });
        resolve();
      }, 800);
    });
  }

  return (
    <div className="app-wrap">
      <div className="card">
        <div className="logo">
          <div className="logo-mark">✦</div>
          <span className="logo-name">Lumière</span>
        </div>

        <div className="steps">
          <div className="step active" />
          <div className="step" />
        </div>

        <h1>Create account</h1>
        <p className="sub">Step 1 of 2 — your credentials.</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="field">
            <label htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              type="email"
              placeholder="you@example.com"
              className={errors.email ? "err" : ""}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email"
                }
              })}
            />
            {errors.email && <p className="err-msg">⚠ {errors.email.message}</p>}
          </div>

          <div className="field">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              type="password"
              placeholder="Min. 8 characters"
              className={errors.password ? "err" : ""}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "Minimum 8 characters" },
                validate: v =>
                  passwordStrength(v) >= 2 || "Too weak — add uppercase, numbers, or symbols"
              })}
            />
            <StrengthMeter password={password} />
            {errors.password && <p className="err-msg">⚠ {errors.password.message}</p>}
          </div>

          <div className="field">
            <label htmlFor="reg-confirm">Confirm Password</label>
            <input
              id="reg-confirm"
              type="password"
              placeholder="Re-enter password"
              className={errors.confirmPassword ? "err" : ""}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: v => v === password || "Passwords do not match"
              })}
            />
            {errors.confirmPassword && <p className="err-msg">⚠ {errors.confirmPassword.message}</p>}
          </div>

          <button type="submit" className="btn" disabled={isSubmitting}>
            {isSubmitting ? "Creating account…" : "Continue →"}
          </button>
        </form>

        <div className="link-row">
          Already have an account?{" "}
          <button onClick={onGoLogin}>Sign in</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 3 – ACCOUNT SETUP
───────────────────────────────────────────── */
function SetupPage({ onComplete }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [preview, setPreview] = useState(null);
  const fileRef = useRef();

  function handleFile(e) {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  }

  function onSubmit(data) {
    return new Promise(resolve =>
      setTimeout(() => { onComplete({ ...data, photo: preview }); resolve(); }, 800)
    );
  }

  return (
    <div className="app-wrap">
      <div className="card">
        <div className="logo">
          <div className="logo-mark">✦</div>
          <span className="logo-name">Lumière</span>
        </div>

        <div className="steps">
          <div className="step done" />
          <div className="step active" />
        </div>

        <h1>Set up profile</h1>
        <p className="sub">Step 2 of 2 — tell us about yourself.</p>

        {/* Profile Photo */}
        <div className="avatar-picker" onClick={() => fileRef.current.click()}>
          <div className="avatar-ring">
            {preview
              ? <img src={preview} alt="avatar" />
              : <span style={{ fontSize: 28 }}>📷</span>
            }
          </div>
          <span className="avatar-hint">
            {preview ? "Click to change photo" : "Upload profile photo (optional)"}
          </span>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFile}
          />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>

          {/* First Name */}
          <div className="field">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              type="text"
              placeholder="e.g. Maria"
              className={errors.firstName ? "err" : ""}
              {...register("firstName", {
                required: "First name is required",
                minLength: { value: 2, message: "At least 2 characters" },
                pattern: {
                  value: /^[A-Za-z\s'-]+$/,
                  message: "Only letters allowed"
                }
              })}
            />
            {errors.firstName && <p className="err-msg">⚠ {errors.firstName.message}</p>}
          </div>

          {/* Last Name */}
          <div className="field">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              type="text"
              placeholder="e.g. Santos"
              className={errors.lastName ? "err" : ""}
              {...register("lastName", {
                required: "Last name is required",
                minLength: { value: 2, message: "At least 2 characters" },
                pattern: {
                  value: /^[A-Za-z\s'-]+$/,
                  message: "Only letters allowed"
                }
              })}
            />
            {errors.lastName && <p className="err-msg">⚠ {errors.lastName.message}</p>}
          </div>

          <button type="submit" className="btn" disabled={isSubmitting}>
            {isSubmitting ? "Finishing setup…" : "Complete Setup ✓"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 4 – HOMEPAGE
   - Shows after login OR after completing setup
───────────────────────────────────────────── */
function HomePage({ user, account, onLogout }) {
  const fullName = user?.firstName
    ? `${user.firstName} ${user.lastName}`
    : "User";

  const initial = user?.firstName
    ? user.firstName[0].toUpperCase()
    : "?";

  return (
    <div className="home-wrap">

      {/* ── Navigation Bar ── */}
      <nav className="nav">
        <div className="nav-logo">
          <div className="nav-logo-mark">✦</div>
          <span className="nav-logo-name">Lumière</span>
        </div>
        <div className="nav-right">
          <span className="nav-name">{fullName}</span>
          {user?.photo
            ? <img src={user.photo} alt="avatar" className="nav-avatar" />
            : <div className="nav-avatar-placeholder">{initial}</div>
          }
          <button className="logout-btn" onClick={onLogout}>Sign out</button>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <div className="hero">
        {user?.photo
          ? <img src={user.photo} alt="avatar" className="hero-avatar" />
          : <div className="hero-avatar-placeholder">{initial}</div>
        }

        <div className="hero-badge">✓ Account Active</div>

        <h1 className="hero-title">
          {user?.firstName ? `Hello, ${user.firstName}!` : "Welcome!"}
        </h1>

        <p className="hero-sub">
          You've successfully signed in to Lumière. This is your homepage.
        </p>

        {account?.email && (
          <div className="hero-email">📧 {account.email}</div>
        )}
      </div>

      {/* ── Info Cards ── */}
      {user?.firstName && (
        <div className="cards-row">
          <div className="info-card">
            <div className="ic-label">First Name</div>
            <div className="ic-value">{user.firstName}</div>
          </div>
          <div className="info-card">
            <div className="ic-label">Last Name</div>
            <div className="ic-value">{user.lastName}</div>
          </div>
          <div className="info-card">
            <div className="ic-label">Status</div>
            <div className="ic-value" style={{ color: "var(--success)", fontSize: 16 }}>Active ✓</div>
          </div>
        </div>
      )}

    </div>
  );
}


export default function App() {
  injectStyles();

  const [page, setPage] = useState("login");

  const [registeredAccount, setRegisteredAccount] = useState(null);

  const [userProfile, setUserProfile] = useState(null);

  return (
    <>
      {page === "login" && (
        <LoginPage
          registeredAccount={registeredAccount}
          onLogin={() => setPage("home")}
          onGoRegister={() => setPage("register")}
        />
      )}

      {page === "register" && (
        <RegisterPage
          onRegistered={(credentials) => {
            setRegisteredAccount(credentials); 
            setPage("setup");                  
          }}
          onGoLogin={() => setPage("login")}
        />
      )}

      {page === "setup" && (
        <SetupPage
          onComplete={(profileData) => {
            setUserProfile(profileData); 
            setPage("home");            
          }}
        />
      )}

      {page === "home" && (
        <HomePage
          user={userProfile}
          account={registeredAccount}
          onLogout={() => {
            setPage("login");
          }}
        />
      )}
    </>
  );
}