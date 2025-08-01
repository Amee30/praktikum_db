const express = require('express');
const sequelize = require('./config/db');
const db = require('./models');
const productRoutes = require('./routes/product.route');

const app = express();
app.use(express.json());
app.use('/api/products', productRoutes);

// import file route disini https://docs.google.com/document/d/1wGRzQcfJzPpDQE1x_0lXlZ8bE3CJgBh-71iG_Jc4M6M/edit?tab=t.0



app.get('/', (req, res) => res.send('API Aktif mode on Telah dinyalakan'));

// tambahkan routing kamu dibawah sini


// Koneksi ke database
sequelize.authenticate()
  .then(() => {
    console.log('✅ Terkoneksi ke MySQL');
    return db.sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('✅ Sinkronisasi selesai');
  })
  .catch((err) => {
    console.error('❌ Gagal konek:', err);
  });

// Jalankan server
app.listen(4000, () => {
  console.log('🚀 Server jalan di http://localhost:4000');
});
