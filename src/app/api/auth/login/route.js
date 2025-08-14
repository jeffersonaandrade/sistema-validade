import { NextResponse } from 'next/server';
import { authenticateUser, validateLoginData } from '@/lib/authUtils';

// POST - Fazer login
export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validar dados
    const errors = validateLoginData(body);
    if (errors.length > 0) {
      return NextResponse.json(
        { success: false, errors },
        { status: 400 }
      );
    }
    
    // Autenticar usuário
    const user = authenticateUser(body.usuario, body.senha);
    
    if (user) {
      // Criar uma sessão simples (em produção, usar JWT ou sessões mais seguras)
      const response = NextResponse.json({ 
        success: true, 
        user,
        message: 'Login realizado com sucesso'
      });
      
      // Definir cookie de sessão (simples para demonstração)
      response.cookies.set('user-session', JSON.stringify(user), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 // 24 horas
      });
      
      return response;
    } else {
      return NextResponse.json(
        { success: false, error: 'Usuário ou senha inválidos' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Erro no login:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

