// Simulated API endpoints for authentication
// Since we're using Vite (not Next.js), we simulate the API responses

interface User {
  id: string;
  name: string;
  email: string;
  password_hash: string;
}

// Mock database
const mockUsers: User[] = [
  {
    id: "1",
    name: "Usuário de Teste",
    email: "teste@email.com",
    password_hash: "senha_super_segura_hash"
  },
  {
    id: "2",
    name: "Bob Marley",
    email: "bobmarley@email.com",
    password_hash: "1234"
  }
];

export const authAPI = {
  async login(email: string, password: string) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email);
    
    if (!user) {
      throw new Error('Usuário não encontrado.');
    }
    
    // AVISO DE SEGURANÇA: Em um app real, NUNCA compare senhas em texto plano.
    // Use uma biblioteca como `bcrypt` para comparar o hash.
    const passwordMatch = (password === user.password_hash);
    
    if (!passwordMatch) {
      throw new Error('Senha incorreta.');
    }
    
    return { message: 'Login bem-sucedido!', user: { id: user.id, name: user.name, email: user.email } };
  },

  async cadastro(name: string, email: string, password: string) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const emailExists = mockUsers.some(u => u.email === email);
    
    if (emailExists) {
      throw new Error('Este e-mail já está em uso.');
    }
    
    // AVISO DE SEGURANÇA: Em um app real, hasheie a senha antes de salvar.
    // Ex: const password_hash = await bcrypt.hash(password, 10);
    const password_hash = password; // Apenas para protótipo
    
    const newUser: User = {
      id: String(mockUsers.length + 1),
      name,
      email,
      password_hash
    };
    
    mockUsers.push(newUser);
    
    return { message: 'Cadastro realizado com sucesso!', user: { id: newUser.id, name: newUser.name, email: newUser.email } };
  }
};