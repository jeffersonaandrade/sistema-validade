import fs from 'fs';
import path from 'path';

const PRODUCTS_CSV_PATH = path.join(process.cwd(), 'data', 'produtos.csv');

// Função para ler produtos do CSV
export function readProducts() {
  try {
    if (!fs.existsSync(PRODUCTS_CSV_PATH)) {
      return [];
    }

    const data = fs.readFileSync(PRODUCTS_CSV_PATH, 'utf8');
    const lines = data.trim().split('\n');
    
    if (lines.length <= 1) return []; // Apenas cabeçalho ou arquivo vazio
    
    const headers = lines[0].split(',');
    const products = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      const product = {};
      
      headers.forEach((header, index) => {
        // Limpar caracteres especiais como \r e \n
        const cleanHeader = header.replace(/[\r\n]/g, '');
        const cleanValue = (values[index] || '').replace(/[\r\n]/g, '');
        product[cleanHeader] = cleanValue;
      });
      
      products.push(product);
    }
    
    return products;
  } catch (error) {
    console.error('Erro ao ler produtos:', error);
    return [];
  }
}

// Função para escrever produtos no CSV
export function writeProducts(products) {
  try {
    if (products.length === 0) {
      // Se não há produtos, criar arquivo com cabeçalho
      const headers = 'id,nome,dataValidade,codigoProduto,codigoLote,quantidade,categoria,preco,fornecedor,observacoes,dataCadastro\n';
      fs.writeFileSync(PRODUCTS_CSV_PATH, headers);
      return true;
    }

    const headers = Object.keys(products[0]);
    const csvContent = [
      headers.join(','),
      ...products.map(product => 
        headers.map(header => product[header] || '').join(',')
      )
    ].join('\n');

    fs.writeFileSync(PRODUCTS_CSV_PATH, csvContent);
    return true;
  } catch (error) {
    console.error('Erro ao escrever produtos:', error);
    return false;
  }
}

// Função para calcular dias até o vencimento
export function getDaysUntilExpiry(dataValidade) {
  if (!dataValidade) return null;
  
  try {
    const [day, month, year] = dataValidade.split('/');
    const expiryDate = new Date(year, month - 1, day);
    const today = new Date();
    
    return Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
  } catch (error) {
    console.error('Erro ao calcular dias até vencimento:', error);
    return null;
  }
}

// Função para obter status do produto
export function getProductStatus(dataValidade) {
  const days = getDaysUntilExpiry(dataValidade);
  
  if (days === null) return 'sem_data';
  if (days < 0) return 'vencido';
  if (days <= 7) return 'expirando_7';
  if (days <= 15) return 'expirando_15';
  return 'valido';
}

