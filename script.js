const ambilDanTampilkanProduk = async () => {
  const container = document.getElementById('katalog');
  container.innerHTML = "<p>Loading data...</p>";

  try {
    // 1. ASYNC/AWAIT: Mengambil data dari server eksternal
    const respon = await fetch('https://fakestoreapi.com/products');
    const semuaProduk = await respon.json();

    // 2. FILTER: Kita hanya ingin kategori "men's clothing" atau "women's clothing"
    const produkPakaian = semuaProduk.filter(item => 
      item.category.includes("clothing")
    );

    // Kosongkan loading
    container.innerHTML = "";

    // 3. MAP: Mengubah data object menjadi elemen HTML di layar
    produkPakaian.map(produk => {
      const kartu = `
        <div class="kartu-produk">
          <img src="${produk.image}" width="100%">
          <h4>${produk.title.substring(0, 20)}...</h4>
          <p class="harga">$${produk.price}</p>
        </div>
      `;
      // Tambahkan ke dalam container di HTML
      container.innerHTML += kartu;
    });

  } catch (error) {
    container.innerHTML = "<p>Gagal memuat data. Periksa internet Anda.</p>";
    console.error("Error:", error);
  }
};

// Jalankan fungsi
ambilDanTampilkanProduk();