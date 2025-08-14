'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import ProtectedRoute from '@/components/ProtectedRoute';
import Layout from '@/components/Layout';
import ProductForm from '@/components/ProductForm';
import ProductTable from '@/components/ProductTable';
import ProductCharts from '@/components/ProductCharts';
import PermissionGate from '@/components/PermissionGate';
import Link from 'next/link';

function HomePage() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Carregar produtos próximos ao vencimento ao inicializar
  useEffect(() => {
    loadExpiringProducts();
  }, []);

  const loadExpiringProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/produtos?type=expiring');
      const data = await response.json();
      
      if (data.success) {
        setProducts(data.data);
      } else {
        console.error('Erro ao carregar produtos:', data.error);
        alert('Erro ao carregar produtos');
      }
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
      alert('Erro ao conectar com o servidor');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (productData) => {
    try {
      const response = await fetch('/api/produtos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (data.success) {
        await loadExpiringProducts(); // Recarregar lista
        setShowForm(false);
        alert('Produto cadastrado com sucesso!');
      } else {
        throw { errors: data.errors || [data.error] };
      }
    } catch (error) {
      throw error;
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      const response = await fetch(`/api/produtos/${editingProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (data.success) {
        await loadExpiringProducts(); // Recarregar lista
        setEditingProduct(null);
        alert('Produto atualizado com sucesso!');
      } else {
        throw { errors: data.errors || [data.error] };
      }
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteProduct = async (productId) => {
    try {
      const response = await fetch(`/api/produtos/${productId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        await loadExpiringProducts(); // Recarregar lista
        alert('Produto excluído com sucesso!');
      } else {
        alert('Erro ao excluir produto: ' + data.error);
      }
    } catch (error) {
      console.error('Erro ao excluir produto:', error);
      alert('Erro ao conectar com o servidor');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
  };

  const handleNewProduct = () => {
    setShowForm(true);
    setEditingProduct(null);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando produtos...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        {/* Botões de ação */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Dashboard de Produtos</h2>
            <p className="text-gray-600 mt-1">
              Produtos próximos ao vencimento (≤15 dias)
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/produtos"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors text-center"
            >
              Ver Todos os Produtos
            </Link>
            <PermissionGate allowedProfiles={['admin']}>
              <button
                onClick={handleNewProduct}
                className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
              >
                + Novo Produto
              </button>
            </PermissionGate>
          </div>
        </div>

        {/* Estatísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-500">Produtos Próximos ao Vencimento</h3>
            <p className="text-2xl font-bold text-gray-900">{products.length}</p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg shadow-md border border-red-200">
            <h3 className="text-sm font-medium text-red-700">Vencem em 7 dias</h3>
            <p className="text-2xl font-bold text-red-800">
              {products.filter(p => {
                if (!p.dataValidade) return false;
                const [day, month, year] = p.dataValidade.split('/');
                const expiryDate = new Date(year, month - 1, day);
                const days = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
                return days <= 7 && days >= 0;
              }).length}
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg shadow-md border border-yellow-200">
            <h3 className="text-sm font-medium text-yellow-700">Vencem em 8-15 dias</h3>
            <p className="text-2xl font-bold text-yellow-800">
              {products.filter(p => {
                if (!p.dataValidade) return false;
                const [day, month, year] = p.dataValidade.split('/');
                const expiryDate = new Date(year, month - 1, day);
                const days = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
                return days >= 8 && days <= 15;
              }).length}
            </p>
          </div>
          <div className="bg-red-100 p-4 rounded-lg shadow-md border border-red-300">
            <h3 className="text-sm font-medium text-red-800">Já Vencidos</h3>
            <p className="text-2xl font-bold text-red-900">
              {products.filter(p => {
                if (!p.dataValidade) return false;
                const [day, month, year] = p.dataValidade.split('/');
                const expiryDate = new Date(year, month - 1, day);
                const days = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
                return days < 0;
              }).length}
            </p>
          </div>
        </div>

        {/* Gráficos de análise */}
        <ProductCharts products={products} />

        {/* Formulário de cadastro/edição */}
        <PermissionGate allowedProfiles={['admin']}>
          {(showForm || editingProduct) && (
            <ProductForm
              onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
              initialData={editingProduct}
              onCancel={editingProduct ? handleCancelEdit : () => setShowForm(false)}
            />
          )}
        </PermissionGate>

        {/* Tabela de produtos próximos ao vencimento */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Produtos Próximos ao Vencimento
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Total: {products.length} produto(s) | Ordenados por data de vencimento
            </p>
          </div>
          <ProductTable
            products={products}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
            onRefresh={loadExpiringProducts}
            showActions={user?.perfil === 'admin'}
          />
        </div>
      </div>
    </Layout>
  );
}

export default function Home() {
  return (
    <ProtectedRoute>
      <HomePage />
    </ProtectedRoute>
  );
}

