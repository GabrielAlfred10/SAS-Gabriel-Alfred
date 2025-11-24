// Data menu sebagai array of objects
const menuData = [
    { name: "Nasi Goreng Spesial", description: "Nasi yang digoreng dengan bumbu khas dan topping lengkap.", price: "Rp 35.000" },
    { name: "Sate Ayam Madura", description: "Daging ayam pilihan dibakar dengan bumbu kacang gurih.", price: "Rp 30.000" },
    { name: "Sop Buntut", description: "Buntut sapi empuk dimasak dalam kuah kaldu kaya rasa.", price: "Rp 55.000" },
    { name: "Es Teh Manis", description: "Teh segar dengan gula dan es batu.", price: "Rp 8.000" }
];

// Fungsi untuk menampilkan menu
function displayMenu() {
    const menuListContainer = document.getElementById('menu-list');
    
    // Pastikan container menu kosong sebelum mengisi
    menuListContainer.innerHTML = ''; 

    menuData.forEach(item => {
        const menuItemDiv = document.createElement('div');
        menuItemDiv.classList.add('menu-item');
        
        // Membuat struktur HTML untuk setiap item menu
        menuItemDiv.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <p class="price">${item.price}</p>
        `;
        
        menuListContainer.appendChild(menuItemDiv);
    });
}

// Fungsi untuk menangani klik tombol "Lihat Menu Spesial Hari Ini"
function handlePesanButtonClick() {
    const menuSection = document.getElementById('menu');
    // Gulir (scroll) ke bagian menu
    menuSection.scrollIntoView({ behavior: 'smooth' }); 
    
    // Contoh alert sederhana
    alert("Geser ke bawah untuk melihat menu lengkap!");
}

// Tambahkan event listener saat seluruh halaman selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    // 1. Panggil fungsi untuk mengisi menu
    displayMenu();
    
    // 2. Tambahkan event listener ke tombol hero
    const pesanBtn = document.getElementById('pesan-btn');
    if (pesanBtn) {
        pesanBtn.addEventListener('click', handlePesanButtonClick);
    }
    
    // 3. Contoh interaksi konsol saat website dibuka
    console.log("Website Restoran Lezat Kita berhasil dimuat!");
});