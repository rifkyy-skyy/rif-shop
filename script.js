// Efek klik tombol "Beli Sekarang"
const tombolBeli = document.querySelectorAll('.btn-beli');

tombolBeli.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Produk berhasil ditambahkan ke keranjang 🛒');
    });
});
