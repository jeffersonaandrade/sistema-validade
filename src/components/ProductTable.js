'use client';

import { useState } from 'react';

export default function ProductTable({ products, onEdit, onDelete, onRefresh, showActions = true }) {
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Função para converter data brasileira para objeto Date
  const parseDate = (dateString) => {
    if (!dateString) return null;
    const [day, month, year] = dateString.split('/');
    return new Date(year, month - 1, day);
  };

  // Função para formatar data para o formato brasileiro (já está no formato correto)
  const formatDateBR = (dateString) => {
    return dateString || '';
  };

  // Função para calcular dias até o vencimento
  const getDaysUntilExpiry = (dateString) => {
    if (!dateString) return null;
    const today = new Date();
    const expiryDate = parseDate(dateString);
    if (!expiryDate) return null;
    const diffTime = expiryDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Função para determinar a classe CSS baseada nos dias até vencimento
  const getRowClass = (dateString) => {
    const days = getDaysUntilExpiry(dateString);
    if (days === null) return '';
    
    if (days <= 7) {
      return 'bg-red-50 border-l-4 border-red-500'; // Vermelho para <= 7 dias
    } else if (days <= 15) {
      return 'bg-yellow-50 border-l-4 border-yellow-500'; // Amarelo para 8-15 dias
    }
    return 'bg-white'; // Normal para > 15 dias
  };

  // Função para obter texto do status
  const getStatusText = (dateString) => {
    const days = getDaysUntilExpiry(dateString);
    if (days === null) return '';
    
    if (days < 0) {
      return `Vencido há ${Math.abs(days)} dia(s)`;
    } else if (days === 0) {
      return 'Vence hoje';
    } else if (days <= 7) {
      return `Vence em ${days} dia(s)`;
    } else if (days <= 15) {
      return `Vence em ${days} dia(s)`;
    }
    return `Vence em ${days} dia(s)`;
  };

  // Função para obter classe do status
  const getStatusClass = (dateString) => {
    const days = getDaysUntilExpiry(dateString);
    if (days === null) return '';
    
    if (days <= 0) {
      return 'text-red-700 font-semibold';
    } else if (days <= 7) {
      return 'text-red-600 font-medium';
    } else if (days <= 15) {
      return 'text-yellow-600 font-medium';
    }
    return 'text-green-600';
  };

  const handleDelete = async (id) => {
    try {
      await onDelete(id);
      setDeleteConfirm(null);
      onRefresh();
    } catch (error) {
      console.error('Erro ao excluir produto:', error);
      alert('Erro ao excluir produto');
    }
  };

  // Ordenar produtos por data de vencimento (mais próximos primeiro)
  const sortedProducts = [...products].sort((a, b) => {
    const dateA = parseDate(a.dataValidade);
    const dateB = parseDate(b.dataValidade);
    if (!dateA && !dateB) return 0;
    if (!dateA) return 1;
    if (!dateB) return -1;
    return dateA - dateB;
  });

  if (products.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <p className="text-gray-500 text-lg">Nenhum produto cadastrado ainda.</p>
        <p className="text-gray-400 mt-2">Use o formulário acima para adicionar produtos.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b">
        <h2 className="text-2xl font-bold text-gray-800">Produtos Cadastrados</h2>
        <p className="text-gray-600 mt-1">
          Total: {products.length} produto(s) | Ordenados por data de vencimento
        </p>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Nome</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Validade</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Código</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Lote</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Qtd</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Categoria</th>
              {showActions && (
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Ações</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedProducts.map((product) => (
              <tr key={product.id} className={getRowClass(product.dataValidade)}>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                  {product.nome}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {formatDateBR(product.dataValidade)}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className={getStatusClass(product.dataValidade)}>
                    {getStatusText(product.dataValidade)}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {product.codigoProduto}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {product.codigoLote || '-'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {product.quantidade}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {product.categoria || '-'}
                </td>
                {showActions && (
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => onEdit(product)}
                        className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(product.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden">
        {sortedProducts.map((product) => (
          <div key={product.id} className={`p-4 border-b border-gray-200 ${getRowClass(product.dataValidade)}`}>
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 text-lg">{product.nome}</h3>
                <p className="text-sm text-gray-600">Código: {product.codigoProduto}</p>
              </div>
              <span className={`text-sm font-medium ${getStatusClass(product.dataValidade)}`}>
                {getStatusText(product.dataValidade)}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
              <div>
                <span className="font-medium">Validade:</span> {formatDateBR(product.dataValidade)}
              </div>
              <div>
                <span className="font-medium">Quantidade:</span> {product.quantidade}
              </div>
              <div>
                <span className="font-medium">Lote:</span> {product.codigoLote || '-'}
              </div>
              <div>
                <span className="font-medium">Categoria:</span> {product.categoria || '-'}
              </div>
            </div>
            
            {showActions && (
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(product)}
                  className="flex-1 bg-blue-500 text-white py-2 px-3 rounded text-sm hover:bg-blue-600 transition-colors"
                >
                  Editar
                </button>
                <button
                  onClick={() => setDeleteConfirm(product.id)}
                  className="flex-1 bg-red-500 text-white py-2 px-3 rounded text-sm hover:bg-red-600 transition-colors"
                >
                  Excluir
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal de confirmação de exclusão */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Confirmar Exclusão
            </h3>
            <p className="text-gray-600 mb-6">
              Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
              >
                Sim, Excluir
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legenda dos alertas */}
      <div className="px-6 py-4 bg-gray-50 border-t">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Legenda dos Alertas:</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-gray-600">Vence em até 7 dias</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-gray-600">Vence entre 8 e 15 dias</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-gray-600">Válido por mais de 15 dias</span>
          </div>
        </div>
      </div>
    </div>
  );
}

