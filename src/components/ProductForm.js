'use client';

import { useState } from 'react';

export default function ProductForm({ onSubmit, initialData = null, onCancel }) {
  const [formData, setFormData] = useState({
    nome: initialData?.nome || '',
    dataValidade: initialData?.dataValidade || '',
    codigoProduto: initialData?.codigoProduto || '',
    codigoLote: initialData?.codigoLote || '',
    quantidade: initialData?.quantidade || '',
    categoria: initialData?.categoria || ''
  });

  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Aplicar máscara para data no formato brasileiro
    if (name === 'dataValidade') {
      let maskedValue = value.replace(/\D/g, ''); // Remove tudo que não é dígito
      if (maskedValue.length >= 2) {
        maskedValue = maskedValue.substring(0, 2) + '/' + maskedValue.substring(2);
      }
      if (maskedValue.length >= 5) {
        maskedValue = maskedValue.substring(0, 5) + '/' + maskedValue.substring(5, 9);
      }
      setFormData(prev => ({
        ...prev,
        [name]: maskedValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Limpar erros quando o usuário começar a digitar
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors([]);

    try {
      await onSubmit(formData);
      // Limpar formulário apenas se não estiver editando
      if (!initialData) {
        setFormData({
          nome: '',
          dataValidade: '',
          codigoProduto: '',
          codigoLote: '',
          quantidade: '',
          categoria: ''
        });
      }
    } catch (error) {
      if (error.errors) {
        setErrors(error.errors);
      } else {
        setErrors([error.message || 'Erro ao salvar produto']);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {initialData ? 'Editar Produto' : 'Cadastrar Novo Produto'}
      </h2>
      
      {errors.length > 0 && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <h3 className="text-red-800 font-medium mb-2">Erros encontrados:</h3>
          <ul className="list-disc list-inside text-red-700">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1">
              Nome do Produto *
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Digite o nome do produto"
              required
            />
          </div>

          <div>
            <label htmlFor="dataValidade" className="block text-sm font-medium text-gray-700 mb-1">
              Data de Validade *
            </label>
            <input
              type="text"
              id="dataValidade"
              name="dataValidade"
              value={formData.dataValidade}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="DD/MM/AAAA"
              maxLength="10"
              required
            />
          </div>

          <div>
            <label htmlFor="codigoProduto" className="block text-sm font-medium text-gray-700 mb-1">
              Código do Produto *
            </label>
            <input
              type="text"
              id="codigoProduto"
              name="codigoProduto"
              value={formData.codigoProduto}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Código de barras, SKU, etc."
              required
            />
          </div>

          <div>
            <label htmlFor="codigoLote" className="block text-sm font-medium text-gray-700 mb-1">
              Código do Lote
            </label>
            <input
              type="text"
              id="codigoLote"
              name="codigoLote"
              value={formData.codigoLote}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Código do lote (opcional)"
            />
          </div>

          <div>
            <label htmlFor="quantidade" className="block text-sm font-medium text-gray-700 mb-1">
              Quantidade *
            </label>
            <input
              type="number"
              id="quantidade"
              name="quantidade"
              value={formData.quantidade}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Quantidade em estoque"
              min="0"
              required
            />
          </div>

          <div>
            <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-1">
              Categoria
            </label>
            <input
              type="text"
              id="categoria"
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Categoria do produto (opcional)"
            />
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Salvando...' : (initialData ? 'Atualizar' : 'Cadastrar')}
          </button>
          
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
        <h3 className="text-blue-800 font-medium mb-2">Instruções de Preenchimento:</h3>
        <ul className="text-blue-700 text-sm space-y-1">
          <li><strong>Nome do Produto:</strong> Nome completo e descritivo do produto</li>
          <li><strong>Data de Validade:</strong> Data no formato brasileiro DD/MM/AAAA (ex: 25/12/2024)</li>
          <li><strong>Código do Produto:</strong> Pode ser código de barras, SKU ou código manual</li>
          <li><strong>Código do Lote:</strong> Útil quando recebe lotes diferentes do mesmo produto</li>
          <li><strong>Quantidade:</strong> Quantidade atual em estoque</li>
          <li><strong>Categoria:</strong> Ajuda na organização (ex: Alimentício, Limpeza, etc.)</li>
        </ul>
      </div>
    </div>
  );
}

