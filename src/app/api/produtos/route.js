import { NextResponse } from 'next/server';
import { readProducts, writeProducts } from '@/lib/productUtils';

// GET - Buscar produtos
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type'); // 'expiring' ou 'all'
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 20;
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const status = searchParams.get('status') || '';

    const products = readProducts();

    let filteredProducts = products;

    // Filtrar por busca
    if (search) {
      filteredProducts = filteredProducts.filter(product =>
        product.nome.toLowerCase().includes(search.toLowerCase()) ||
        product.codigoProduto.includes(search) ||
        product.codigoLote?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filtrar por categoria
    if (category) {
      filteredProducts = filteredProducts.filter(product =>
        product.categoria === category
      );
    }

    // Filtrar por status
    if (status) {
      filteredProducts = filteredProducts.filter(product => {
        if (!product.dataValidade) return false;
        const [day, month, year] = product.dataValidade.split('/');
        const expiryDate = new Date(year, month - 1, day);
        const days = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
        
        switch (status) {
          case 'expired':
            return days < 0;
          case 'expiring_7':
            return days >= 0 && days <= 7;
          case 'expiring_15':
            return days >= 8 && days <= 15;
          case 'valid':
            return days > 15;
          default:
            return true;
        }
      });
    }

    // Filtrar por tipo de busca
    if (type === 'expiring') {
      filteredProducts = filteredProducts.filter(product => {
        if (!product.dataValidade) return false;
        const [day, month, year] = product.dataValidade.split('/');
        const expiryDate = new Date(year, month - 1, day);
        const days = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
        return days <= 15; // Produtos que vencem em 15 dias ou menos
      });
    }

    // Ordenar por data de validade (mais próximos primeiro)
    filteredProducts.sort((a, b) => {
      if (!a.dataValidade) return 1;
      if (!b.dataValidade) return -1;
      
      const [dayA, monthA, yearA] = a.dataValidade.split('/');
      const [dayB, monthB, yearB] = b.dataValidade.split('/');
      
      const dateA = new Date(yearA, monthA - 1, dayA);
      const dateB = new Date(yearB, monthB - 1, dayB);
      
      return dateA - dateB;
    });

    // Paginação
    const total = filteredProducts.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    return NextResponse.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

// POST - Criar novo produto
export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validar dados obrigatórios
    if (!body.nome || !body.dataValidade || !body.codigoProduto) {
      return NextResponse.json(
        { success: false, error: 'Nome, data de validade e código do produto são obrigatórios' },
        { status: 400 }
      );
    }

    const products = readProducts();
    
    // Gerar ID único
    const newId = products.length > 0 ? Math.max(...products.map(p => parseInt(p.id))) + 1 : 1;
    
    const newProduct = {
      id: newId.toString(),
      nome: body.nome,
      dataValidade: body.dataValidade,
      codigoProduto: body.codigoProduto,
      codigoLote: body.codigoLote || '',
      quantidade: body.quantidade || 0,
      categoria: body.categoria || '',
      preco: body.preco || 0,
      fornecedor: body.fornecedor || '',
      observacoes: body.observacoes || '',
      dataCadastro: new Date().toLocaleDateString('pt-BR')
    };

    products.push(newProduct);
    writeProducts(products);

    return NextResponse.json({
      success: true,
      data: newProduct,
      message: 'Produto cadastrado com sucesso'
    });
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

