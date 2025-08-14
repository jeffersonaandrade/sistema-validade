import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// GET - Verificar usuário logado
export async function GET(request) {
  try {
    const cookieStore = await cookies();
    const userSession = cookieStore.get('user-session');
    
    if (!userSession) {
      return NextResponse.json({ 
        success: false, 
        authenticated: false,
        message: 'Usuário não autenticado'
      }, { status: 401 });
    }

    try {
      const user = JSON.parse(userSession.value);
      return NextResponse.json({ 
        success: true, 
        user,
        authenticated: true
      });
    } catch (parseError) {
      console.error('Erro ao fazer parse do cookie:', parseError);
      return NextResponse.json({ 
        success: false, 
        authenticated: false,
        message: 'Sessão inválida'
      }, { status: 401 });
    }
  } catch (error) {
    console.error('Erro ao verificar autenticação:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

