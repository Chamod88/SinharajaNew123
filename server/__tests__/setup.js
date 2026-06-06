import mongoose from 'mongoose';

// Use test database instead of development
const TEST_MONGO_URI = process.env.MONGO_URI?.replace('sinharaja_dev', 'sinharaja_test') || 
  'mongodb+srv://chamo8893:sathu15tryxlH4fQ@cluster0.oezs0cn.mongodb.net/sinharaja_test?retryWrites=true&w=majority&appName=Cluster0';

// Connect to test database before all tests
beforeAll(async () => {
  try {
    await mongoose.connect(TEST_MONGO_URI);
    console.log('Connected to test MongoDB');
  } catch (error) {
    console.error('Failed to connect to test MongoDB:', error.message);
    process.exit(1);
  }
});

// Clear collections before each test
beforeEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    const collection = collections[key];
    await collection.deleteMany({});
  }
});

// Disconnect after all tests
afterAll(async () => {
  await mongoose.disconnect();
  console.log('Disconnected from test MongoDB');
});
