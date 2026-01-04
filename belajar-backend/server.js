const express = require('express');
const app = express();
const port = 3000;

// Data produk dari latihan Anda kemarin
const produkAbitea = [
    { id: 1, nama: "Kaos Polos", harga: 80000 },
    { id: 2, nama: "Hoodie Zipper", harga: 150000 },
    { id: 3, nama: "Topi Trucker", harga: 50000 },
    { id: 4, nama: "Celana Chino", harga: 200000 },
    { id: 5, nama: "Jaket Bomber", harga: 250000 }
];

// Middleware untuk membaca data JSON dari luar
app.use(express.json());

// Route 1: Halaman Utama (Home)
app.get('/', (req, res) => {
    res.send('<h1>Selamat Datang di Server Express Abitea!</h1>');
});

// Route 2: Mengambil Data Produk (API)
app.get('/api/produk', (req, res) => {
    res.json(produkAbitea);
});

// Route 3: Filter Produk Promo (Harga di bawah 100.000)
app.get('/api/promo', (req, res) => {
    // Menggunakan logika .filter() yang Anda pelajari kemarin
    const produkPromo = produkAbitea.filter(item => item.harga < 100000);
    
    res.json({
        keterangan: "Daftar Produk Promo di Bawah 100rb",
        jumlah: produkPromo.length,
        data: produkPromo
    });
});

// Route 4: Menambah Produk Baru (POST)
app.post('/api/produk', (req, res) => {
    const produkBaru = {
        id: produkAbitea.length + 1,
        nama: req.body.nama,
        harga: req.body.harga
    };

    // Memasukkan data baru ke array produkAbitea
    produkAbitea.push(produkBaru);

    res.status(201).json({
        pesan: "Produk berhasil ditambahkan!",
        data: produkBaru
    });
});

app.listen(port, () => {
    console.log(`Server Express jalan di http://localhost:${port}`);
});