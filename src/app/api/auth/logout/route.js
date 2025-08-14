import { NextResponse } from 'next/server';

// POST - Fazer logout
export async function POST(request) {
  try {
    const response = NextResponse.json({ 
      success: true, 
      message: 'Logout realizado com sucesso'
    });
    
    // Remover cookie de sessão
    response.cookies.set('user-session', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0 // Expira imediatamente
    });
    
    return response;
  } catch (error) {
    console.error('Erro no logout:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

