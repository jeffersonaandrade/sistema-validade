'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export default function ProductCharts({ products }) {
  // Função para converter data brasileira para objeto Date
  const parseDate = (dateString) => {
    if (!dateString) return null;
    const [day, month, year] = dateString.split('/');
    return new Date(year, month - 1, day);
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

  // Dados para gráfico de status de validade
  const validityStatusData = [
    {
      name: 'Vencidos',
      value: products.filter(p => {
        const days = getDaysUntilExpiry(p.dataValidade);
        return days !== null && days < 0;
      }).length,
      color: '#DC2626'
    },
    {
      name: 'Vencem em 7 dias',
      value: products.filter(p => {
        const days = getDaysUntilExpiry(p.dataValidade);
        return days !== null && days >= 0 && days <= 7;
      }).length,
      color: '#EA580C'
    },
    {
      name: 'Vencem em 8-15 dias',
      value: products.filter(p => {
        const days = getDaysUntilExpiry(p.dataValidade);
        return days !== null && days >= 8 && days <= 15;
      }).length,
      color: '#D97706'
    },
    {
      name: 'Válidos (>15 dias)',
      value: products.filter(p => {
        const days = getDaysUntilExpiry(p.dataValidade);
        return days !== null && days > 15;
      }).length,
      color: '#059669'
    }
  ].filter(item => item.value > 0);

  // Dados para gráfico de distribuição por categoria
  const categoryData = products.reduce((acc, product) => {
    const category = product.categoria || 'Sem Categoria';
    const existing = acc.find(item => item.name === category);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({
        name: category,
        value: 1,
        color: getColorForCategory(category)
      });
    }
    return acc;
  }, []);

  // Dados para gráfico de quantidade em estoque
  const stockData = [
    {
      name: 'Estoque Baixo (1-10)',
      value: products.filter(p => {
        const qty = parseInt(p.quantidade) || 0;
        return qty >= 1 && qty <= 10;
      }).length,
      color: '#DC2626'
    },
    {
      name: 'Estoque Médio (11-50)',
      value: products.filter(p => {
        const qty = parseInt(p.quantidade) || 0;
        return qty >= 11 && qty <= 50;
      }).length,
      color: '#D97706'
    },
    {
      name: 'Estoque Alto (>50)',
      value: products.filter(p => {
        const qty = parseInt(p.quantidade) || 0;
        return qty > 50;
      }).length,
      color: '#059669'
    }
  ].filter(item => item.value > 0);

  // Função para gerar cores para categorias
  function getColorForCategory(category) {
    const colors = [
      '#3B82F6', '#EF4444', '#10B981', '#F59E0B', 
      '#8B5CF6', '#06B6D4', '#84CC16', '#F97316',
      '#EC4899', '#6366F1', '#14B8A6', '#F43F5E'
    ];
    let hash = 0;
    for (let i = 0; i < category.length; i++) {
      hash = category.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }

  // Componente customizado para renderizar labels
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.05) return null; // Não mostrar label se for menor que 5%
    
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="12"
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  if (products.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Análise de Dados</h3>
        <p className="text-gray-500 text-center py-8">
          Nenhum produto cadastrado para análise
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Análise de Dados dos Produtos</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-6">
          {/* Gráfico de Status de Validade */}
          <div className="text-center">
            <h4 className="text-md font-medium text-gray-700 mb-4 md:mb-3">Status de Validade</h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={validityStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomLabel}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {validityStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} produtos`, 'Quantidade']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            {/* Espaçamento adicional para mobile */}
            <div className="h-4 md:h-0"></div>
          </div>

          {/* Gráfico de Distribuição por Categoria */}
          {categoryData.length > 0 && (
            <div className="text-center">
              <h4 className="text-md font-medium text-gray-700 mb-4 md:mb-3">Distribuição por Categoria</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomLabel}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} produtos`, 'Quantidade']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
              {/* Espaçamento adicional para mobile */}
              <div className="h-4 md:h-0"></div>
            </div>
          )}

          {/* Gráfico de Níveis de Estoque */}
          {stockData.length > 0 && (
            <div className="text-center">
              <h4 className="text-md font-medium text-gray-700 mb-4 md:mb-3">Níveis de Estoque</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={stockData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomLabel}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {stockData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} produtos`, 'Quantidade']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
              {/* Espaçamento adicional para mobile */}
              <div className="h-4 md:h-0"></div>
            </div>
          )}
        </div>

        {/* Resumo dos insights */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <h4 className="text-blue-800 font-medium mb-2">Insights dos Dados:</h4>
          <div className="text-blue-700 text-sm space-y-1">
            <p>• Total de produtos: <strong>{products.length}</strong></p>
            <p>• Produtos vencidos: <strong>{validityStatusData.find(d => d.name === 'Vencidos')?.value || 0}</strong></p>
            <p>• Produtos próximos ao vencimento (≤7 dias): <strong>{validityStatusData.find(d => d.name === 'Vencem em 7 dias')?.value || 0}</strong></p>
            <p>• Categorias diferentes: <strong>{categoryData.length}</strong></p>
            <p>• Produtos com estoque baixo (≤10): <strong>{stockData.find(d => d.name === 'Estoque Baixo (1-10)')?.value || 0}</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

