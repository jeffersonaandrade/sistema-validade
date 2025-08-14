import fs from 'fs';
import path from 'path';

const USERS_CSV_PATH = path.join(process.cwd(), 'data', 'usuarios.csv');

// Função para ler usuários do CSV
export function readUsers() {
  try {
    if (!fs.existsSync(USERS_CSV_PATH)) {
      // Se o arquivo não existir, criar com cabeçalhos e usuário admin padrão
      const headers = 'id,usuario,senha,nome,email,perfil\n';
      const adminUser = '1,admin,admin123,Administrador,admin@sistema.com,admin\n';
      fs.writeFileSync(USERS_CSV_PATH, headers + adminUser);
      return [{
        id: '1',
        usuario: 'admin',
        senha: 'admin123',
        nome: 'Administrador',
        email: 'admin@sistema.com',
        perfil: 'admin'
      }];
    }

    const data = fs.readFileSync(USERS_CSV_PATH, 'utf8');
    const lines = data.trim().split('\n');
    
    if (lines.length <= 1) return []; // Apenas cabeçalho ou arquivo vazio
    
    const headers = lines[0].split(',');
    const users = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      const user = {};
      
      headers.forEach((header, index) => {
        // Limpar caracteres especiais como \r e \n
        const cleanHeader = header.replace(/[\r\n]/g, '');
        const cleanValue = (values[index] || '').replace(/[\r\n]/g, '');
        user[cleanHeader] = cleanValue;
      });
      
      users.push(user);
    }
    
    console.log('Users loaded from CSV:', users);
    return users;
  } catch (error) {
    console.error('Erro ao ler usuários:', error);
    return [];
  }
}

// Função para autenticar usuário
export function authenticateUser(username, password) {
  try {
    const users = readUsers();
    const user = users.find(u => u.usuario === username && u.senha === password);
    
    if (user) {
      // Retornar dados do usuário sem a senha
      const { senha, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    
    return null;
  } catch (error) {
    console.error('Erro na autenticação:', error);
    return null;
  }
}

// Função para validar dados de login
export function validateLoginData(loginData) {
  const errors = [];
  
  if (!loginData.usuario || loginData.usuario.trim() === '') {
    errors.push('Usuário é obrigatório');
  }
  
  if (!loginData.senha || loginData.senha.trim() === '') {
    errors.push('Senha é obrigatória');
  }
  
  return errors;
}

