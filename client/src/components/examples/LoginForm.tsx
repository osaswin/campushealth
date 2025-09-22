import LoginForm from '../LoginForm'

export default function LoginFormExample() {
  const handleLogin = (healthId: string, password: string) => {
    console.log('Login attempted with:', { healthId, password });
    // In real app, this would authenticate the user
  };

  return (
    <LoginForm 
      onLogin={handleLogin}
      error=""
      isLoading={false}
    />
  );
}