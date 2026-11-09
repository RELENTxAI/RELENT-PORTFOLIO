import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, ArrowRight, AlertTriangle, KeyRound, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Container from '../../components/layout/Container';
import HUDFrame from '../../components/ui/HUDFrame';
import Button from '../../components/ui/Button';
import TechnicalLabel from '../../components/ui/TechnicalLabel';
import TextScramble from '../../components/motion/TextScramble';
import styles from './AdminLogin.module.css';

export const AdminLogin = ({ onNavigate }) => {
  const { login, isConfigured, user, isAdmin, logout } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Please enter both your admin email and password.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      if (result.isAdmin) {
        if (onNavigate) {
          onNavigate('admin/dashboard');
        } else {
          window.location.hash = '#/admin/dashboard';
        }
      } else {
        setErrorMessage(
          'ACCESS DENIED: Authentication successful, but your account is not authorized in public.admin_users table.'
        );
      }
    } else {
      setErrorMessage(result.error || 'Authentication failed. Please verify credentials.');
    }
  };

  // If already logged in and verified as admin
  if (user && isAdmin) {
    return (
      <div className={styles.page}>
        <Container size="sm">
          <div className={styles.loginWrapper}>
            <HUDFrame label="SESSION ACTIVE // VERIFIED ADMIN" cornerMarks accent>
              <div className={styles.sessionBox}>
                <ShieldCheck size={40} className={styles.successIcon} />
                <h2 className={styles.sessionTitle}>Admin Session Active</h2>
                <p className={styles.sessionDesc}>
                  You are authenticated as <strong>{user.email}</strong> with full administrative privileges.
                </p>
                <div className={styles.sessionButtons}>
                  <Button
                    variant="primary"
                    rightIcon={<ArrowRight size={14} />}
                    onClick={() => {
                      if (onNavigate) onNavigate('admin/dashboard');
                      else window.location.hash = '#/admin/dashboard';
                    }}
                  >
                    Enter Command Console
                  </Button>
                  <Button variant="secondary" size="sm" onClick={logout}>
                    Sign Out
                  </Button>
                </div>
              </div>
            </HUDFrame>
          </div>
        </Container>
      </div>
    );
  }

  // If logged in but NOT authorized in admin_users
  if (user && !isAdmin) {
    return (
      <div className={styles.page}>
        <Container size="sm">
          <div className={styles.loginWrapper}>
            <HUDFrame label="SECURITY FAULT // ACCESS RESTRICTED" cornerMarks accent>
              <div className={styles.sessionBox}>
                <AlertTriangle size={40} className={styles.warningIcon} />
                <h2 className={styles.sessionTitle}>Role Authorization Required</h2>
                <p className={styles.sessionDesc}>
                  Authenticated as <code>{user.email}</code> (UID: <code>{user.id}</code>).
                  However, this account has not been added to the <code>public.admin_users</code> table.
                </p>
                <div className={styles.sqlSnippetBox}>
                  <span className={styles.sqlSnippetLabel}>EXECUTE IN SUPABASE SQL EDITOR:</span>
                  <code className={styles.sqlCode}>
                    {`insert into public.admin_users (id, email) values ('${user.id}', '${user.email}');`}
                  </code>
                </div>
                <div className={styles.sessionButtons}>
                  <Button variant="secondary" size="sm" onClick={logout}>
                    Sign Out
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => window.location.reload()}
                  >
                    Re-Verify Role
                  </Button>
                </div>
              </div>
            </HUDFrame>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Container size="sm">
        <div className={styles.loginWrapper}>
          <div className={styles.breadcrumbBar}>
            <a href="#home" className={styles.backLink} data-cursor="interactive">
              <ArrowLeft size={13} /> Return to Public Site
            </a>
            <TechnicalLabel indicator="dot" color="primary">
              <TextScramble text="SYS.AUTH // PORTAL" />
            </TechnicalLabel>
          </div>

          <HUDFrame
            label="SECURITY GATEWAY // ADMIN AUTH"
            headerMeta="ACCESS RESTRICTED"
            cornerMarks
            accent
          >
            <div className={styles.frameInner}>
              <div className={styles.headerBlock}>
                <div className={styles.iconCircle}>
                  <Lock size={22} />
                </div>
                <div>
                  <h1 className={styles.title}>Admin Authentication</h1>
                  <p className={styles.subtitle}>
                    Server-enforced administrative credentials required.
                  </p>
                </div>
              </div>

              {!isConfigured && (
                <div className={styles.configNotice}>
                  <AlertTriangle size={18} className={styles.configNoticeIcon} />
                  <div>
                    <h4 className={styles.configNoticeTitle}>Supabase Not Yet Configured</h4>
                    <p className={styles.configNoticeDesc}>
                      To enable live database management, add your project credentials to <code>.env</code>:
                    </p>
                    <code className={styles.envSnippet}>
                      VITE_SUPABASE_URL=https://your-project.supabase.co<br />
                      VITE_SUPABASE_ANON_KEY=your-anon-key
                    </code>
                    <p className={styles.configNoticeDesc} style={{ marginTop: '6px' }}>
                      Database schema and RLS policies are prepared in <code>supabase/schema.sql</code>.
                    </p>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className={styles.errorAlert} role="alert">
                  <AlertTriangle size={16} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="admin-email" className={styles.label}>
                    <Mail size={13} />
                    <span>Admin Email Address</span>
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@domain.com"
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="admin-password" className={styles.label}>
                    <KeyRound size={13} />
                    <span>Secret Key / Password</span>
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.submitArea}>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={loading || !isConfigured}
                    rightIcon={<ArrowRight size={14} />}
                  >
                    {loading ? 'Verifying Credentials...' : 'Authenticate & Enter'}
                  </Button>
                </div>
              </form>

              <div className={styles.footerNote}>
                <ShieldCheck size={13} />
                <span>Zero client-side secrets. Role verified via Postgres RLS.</span>
              </div>
            </div>
          </HUDFrame>
        </div>
      </Container>
    </div>
  );
};

export default AdminLogin;
