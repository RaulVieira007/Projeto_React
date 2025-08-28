function Login() {
  return (
    <div>
      <h2>Login</h2>
      <form>
        <div>
          <label>E-mail:</label><br />
          <input type="email" placeholder="Digite seu e-mail" />
        </div>

        <div>
          <label>Senha:</label><br />
          <input type="password" placeholder="Digite sua senha" />
        </div>

        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}

export default Login;
