const BASE_URL = 'https://gorest.co.in/public/v2';
const API_TOKEN = 'aacf9667a8b66d3cd0acdc4c8f1990802c7597b24b0a98346ba044f4e097b8e3'; // Для тестування можна використовувати демо-токен

module.exports = {
  BASE_URL,
  API_TOKEN,
  HEADERS: {
    'Authorization': `Bearer ${API_TOKEN}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};