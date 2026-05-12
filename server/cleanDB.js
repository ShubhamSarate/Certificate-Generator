const mongoose = require('mongoose');

async function cleanDatabase() {
  try {
    await mongoose.connect('mongodb://localhost:27017/certificate-system', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Drop users collection
    await mongoose.connection.db.collection('users').deleteMany({});
    console.log('Deleted all users');

    // Drop certificates collection
    await mongoose.connection.db.collection('certificates').deleteMany({});
    console.log('Deleted all certificates');

    // Drop upload logs collection
    await mongoose.connection.db.collection('uploadlogs').deleteMany({});
    console.log('Deleted all upload logs');

    // Drop all indexes
    try {
      await mongoose.connection.db.collection('users').dropIndexes();
      console.log('Dropped user indexes');
    } catch (err) {
      console.log('No indexes to drop for users');
    }

    try {
      await mongoose.connection.db.collection('certificates').dropIndexes();
      console.log('Dropped certificate indexes');
    } catch (err) {
      console.log('No indexes to drop for certificates');
    }

    console.log('\n✅ Database cleaned successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error cleaning database:', error.message);
    process.exit(1);
  }
}

cleanDatabase();
