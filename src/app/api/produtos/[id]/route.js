import { NextResponse } from 'next/server';
import { readProducts, writeProducts } from '@/lib/productUtils';

// GET - Buscar produto específico
export async function GET(request, { params }) {
  try {
    const { id } = params;
    const products = readProducts();
    const product = products.find(p => p.id === id);

    if (!product) {
      return NextResponse.json(
        { success: false, error: 'Produto não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

// PUT - Atualizar produto
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    
    // Validar dados obrigatórios
    if (!body.nome || !body.dataValidade || !body.codigoProduto) {
      return NextResponse.json(
        { success: false, error: 'Nome, data de validade e código do produto são obrigatórios' },
        { status: 400 }
      );
    }

    const products = readProducts();
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Produto não encontrado' },
        { status: 404 }
      );
    }

    // Atualizar produto
    products[productIndex] = {
      ...products[productIndex],
      nome: body.nome,
      dataValidade: body.dataValidade,
      codigoProduto: body.codigoProduto,
      codigoLote: body.codigoLote || '',
      quantidade: body.quantidade || 0,
      categoria: body.categoria || '',
      preco: body.preco || 0,
      fornecedor: body.fornecedor || '',
      observacoes: body.observacoes || ''
    };

    writeProducts(products);

    return NextResponse.json({
      success: true,
      data: products[productIndex],
      message: 'Produto atualizado com sucesso'
    });
  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

// DELETE - Excluir produto
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const products = readProducts();
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Produto não encontrado' },
        { status: 404 }
      );
    }

    // Remover produto
    products.splice(productIndex, 1);
    writeProducts(products);

    return NextResponse.json({
      success: true,
      message: 'Produto excluído com sucesso'
    });
  } catch (error) {
    console.error('Erro ao excluir produto:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

