require('dotenv').config();

const BASE_URL = `http://localhost:${process.env.PORT || 5000}`;
let authToken = null;

// Helper function for API calls
const apiCall = async (method, endpoint, body = null) => {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (authToken) {
    options.headers['x-auth-token'] = authToken;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, options);
    const data = await response.json();
    return { status: response.status, data };
  } catch (err) {
    return { status: 0, error: err.message };
  }
};

const runTests = async () => {
  console.log('Starting API Tests...\n');

  // Test 1: Login (Get token)
  console.log('📝 Test 1: User Login');
  let loginRes = await apiCall('POST', '/api/auth/login', {
    email: 'admin@example.com',
    password: 'admin123',
  });
  if (loginRes.data.token) {
    authToken = loginRes.data.token;
    console.log(' Login successful, token obtained\n');
  } else {
    console.log(' Login failed:', loginRes.data.msg || 'No token received');
    console.log('   Proceeding without auth token...\n');
  }

  // Test 2: Get all products
  console.log(' Test 2: Get All Products');
  let productsRes = await apiCall('GET', '/api/products');
  console.log(`   Status: ${productsRes.status}`);
  console.log(`   Products count: ${productsRes.data?.length || 0}`);
  if (productsRes.data?.length > 0) {
    console.log(`    Found ${productsRes.data.length} products\n`);
  } else {
    console.log('     No products found - run seedProducts.js first\n');
  }

  // Test 3: Get specific product details
  if (productsRes.data?.length > 0) {
    console.log(' Test 3: Get Product Details');
    const firstProduct = productsRes.data[0];
    console.log(`   Product ID: ${firstProduct.productId}`);
    console.log(`   Name: ${firstProduct.name}`);
    console.log(`   Price: ₹${firstProduct.price}`);
    console.log(`   Quantity: ${firstProduct.quantity}\n`);
  }

  // Test 4: Update stock (Increase)
  console.log(' Test 4: Update Stock (Increase)');
  let stockRes = await apiCall('PUT', '/api/products/update-stock', {
    productId: 'PROD001',
    amount: 5,
    type: 'in',
  });
  if (stockRes.status === 200) {
    console.log(` Stock updated: ${stockRes.data.msg}`);
    console.log(`   New quantity: ${stockRes.data.newQuantity}\n`);
  } else {
    console.log(` Failed: ${stockRes.data?.msg || 'Unknown error'}\n`);
  }

  // Test 5: Update stock (Decrease)
  console.log(' Test 5: Update Stock (Decrease)');
  let decreaseRes = await apiCall('PUT', '/api/products/update-stock', {
    productId: 'PROD002',
    amount: 10,
    type: 'out',
  });
  if (decreaseRes.status === 200) {
    console.log(` Stock updated: ${decreaseRes.data.msg}`);
    console.log(`   New quantity: ${decreaseRes.data.newQuantity}\n`);
  } else {
    console.log(` Failed: ${decreaseRes.data?.msg || 'Unknown error'}\n`);
  }

  // Test 6: Update product details
  console.log(' Test 6: Update Product Details');
  let updateRes = await apiCall('PUT', '/api/products/PROD003', {
    price: 2500,
    quantity: 60,
  });
  if (updateRes.status === 200) {
    console.log(` Product updated: ${updateRes.data.msg}`);
    console.log(`   New price: ₹${updateRes.data.product?.price}`);
    console.log(`   New quantity: ${updateRes.data.product?.quantity}\n`);
  } else {
    console.log(` Failed: ${updateRes.data?.msg || 'Unknown error'}\n`);
  }

  // Test 7: Add new product
  console.log(' Test 7: Add New Product');
  let addRes = await apiCall('POST', '/api/products/add', {
    productId: 'PROD999',
    name: 'Test Product',
    price: 9999,
    quantity: 5,
    supplierId: 'SUP999',
  });
  if (addRes.status === 201) {
    console.log(` Product added: ${addRes.data.msg}\n`);
  } else {
    console.log(` Failed: ${addRes.data?.msg || 'Unknown error'}\n`);
  }

  // Test 8: Delete product (Test product)
  console.log('Test 8: Delete Product');
  let deleteRes = await apiCall('DELETE', '/api/products/PROD999');
  if (deleteRes.status === 200) {
    console.log(`Product deleted: ${deleteRes.data.msg}\n`);
  } else {
    console.log(` Failed: ${deleteRes.data?.msg || 'Unknown error'}\n`);
  }

  // Test 9: Test error - Product not found
  console.log(' Test 9: Test Error Handling (Non-existent Product)');
  let errorRes = await apiCall('PUT', '/api/products/update-stock', {
    productId: 'INVALID_ID',
    amount: 5,
    type: 'in',
  });
  console.log(`   Status: ${errorRes.status}`);
  console.log(`   Response: ${errorRes.data?.msg}`);
  if (errorRes.status === 404) {
    console.log(`   Error handling works correctly\n`);
  }

  console.log(' Test suite complete!');
};

// Wait for server to be ready and run tests
setTimeout(runTests, 1000);
