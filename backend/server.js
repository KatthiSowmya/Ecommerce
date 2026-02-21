const app = require("./app");


const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log('\nAI E-commerce Backend API is running!');
  console.log(`Backend API: http://localhost:${PORT}`);
  console.log(`API Endpoints: http://localhost:${PORT}/api`);
  console.log('\nDemo Users:');
  console.log('   Seller: seller1 / pass123');
  console.log('   Buyer: buyer1 / pass123');
  console.log('   Delivery: delivery1 / pass123\n');
});
