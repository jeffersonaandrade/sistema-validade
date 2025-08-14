import fs from 'fs';
import path from 'path';

const CSV_PATH = path.join(process.cwd(), 'data', 'produtos.csv');

// Função para ler o CSV e converter para array de objetos
export function readCSV() {
  try {
    if (!fs.existsSync(CSV_PATH)) {
      // Se o arquivo não existir, criar com cabeçalhos
      const headers = 'id,nome,dataValidade,codigoProduto,codigoLote,quantidade,categoria\n';
      fs.writeFileSync(CSV_PATH, headers);
      return [];
    }

    const data = fs.readFileSync(CSV_PATH, 'utf8');
    const lines = data.trim().split('\n');
    
    if (lines.length <= 1) return []; // Apenas cabeçalho ou arquivo vazio
    
    const headers = lines[0].split(',');
    const products = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      const product = {};
      
      headers.forEach((header, index) => {
        product[header] = values[index] || '';
      });
      
      products.push(product);
    }
    
    return products;
  } catch (error) {
    console.error('Erro ao ler CSV:', error);
    return [];
  }
}

// Função para escrever array de objetos no CSV
export function writeCSV(products) {
  try {
    const headers = 'id,nome,dataValidade,codigoProduto,codigoLote,quantidade,categoria';
    const csvContent = [headers];
    
    products.forEach(product => {
      const row = [
        product.id || '',
        product.nome || '',
        product.dataValidade || '',
        product.codigoProduto || '',
        product.codigoLote || '',
        product.quantidade || '',
        product.categoria || ''
      ].join(',');
      csvContent.push(row);
    });
    
    fs.writeFileSync(CSV_PATH, csvContent.join('\n'));
    return true;
  } catch (error) {
    console.error('Erro ao escrever CSV:', error);
    return false;
  }
}

// Função para gerar próximo ID
export function getNextId(products) {
  if (products.length === 0) return 1;
  const maxId = Math.max(...products.map(p => parseInt(p.id) || 0));
  return maxId + 1;
}

// Função para validar dados do produto
export function validateProduct(product) {
  const errors = [];
  
  if (!product.nome || product.nome.trim() === '') {
    errors.push('Nome do produto é obrigatório');
  }
  
  if (!product.dataValidade || product.dataValidade.trim() === '') {
    errors.push('Data de validade é obrigatória');
  } else {
    // Validar formato da data (DD/MM/YYYY)
    const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!dateRegex.test(product.dataValidade)) {
      errors.push('Data de validade deve estar no formato DD/MM/YYYY');
    } else {
      // Validar se a data é válida
      const [day, month, year] = product.dataValidade.split('/');
      const date = new Date(year, month - 1, day);
      if (date.getDate() != day || date.getMonth() != month - 1 || date.getFullYear() != year) {
        errors.push('Data de validade inválida');
      }
    }
  }
  
  if (!product.codigoProduto || product.codigoProduto.trim() === '') {
    errors.push('Código do produto é obrigatório');
  }
  
  if (!product.quantidade || isNaN(parseInt(product.quantidade))) {
    errors.push('Quantidade deve ser um número válido');
  }
  
  return errors;
}

