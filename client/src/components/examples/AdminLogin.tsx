import AdminLogin from '../AdminLogin';

export default function AdminLoginExample() {
  const handleLogin = (password: string) => {
    console.log('Login attempted with password:', password);
  };

  return <AdminLogin onLogin={handleLogin} />;
}
