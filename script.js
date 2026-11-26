// ==========================================
// 1. PENGATURAN SIDEBAR (COLLAPSE/EXPAND)
// ==========================================
let sidebar = document.querySelector(".sidebar");
let sidebarBtn = document.querySelector("#sidebarBtn");

sidebarBtn.onclick = function() {
    sidebar.classList.toggle("close");
    // Khusus untuk mobile: jika toggle diclick, beri class 'active'
    if(window.innerWidth <= 480){
        sidebar.classList.toggle("active");
    }
}

// ==========================================
// 2. FITUR DARK MODE / LIGHT MODE
// ==========================================
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Cek apakah user sudah menyimpan preferensi dark mode sebelumnya
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.classList.replace('bx-moon', 'bx-sun');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Ganti Ikon dan simpan ke Local Storage
    if (body.classList.contains('dark-mode')) {
        themeToggle.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('theme', 'light');
    }
});


// ==========================================
// 3. DATA PRODUK (ARRAY JAVASCRIPT)
// ==========================================
const productsData = [
    { id: "#001", name: "Laptop Asus ROG", category: "Elektronik", price: "Rp 15.000.000", stock: 12, status: "Tersedia" },
    { id: "#002", name: "Keyboard Mechanical", category: "Aksesoris", price: "Rp 850.000", stock: 45, status: "Tersedia" },
    { id: "#003", name: "Mouse Wireless Logitech", category: "Aksesoris", price: "Rp 250.000", stock: 0, status: "Habis" },
    { id: "#004", name: "Monitor Samsung 27\"", category: "Elektronik", price: "Rp 2.500.000", stock: 8, status: "Tersedia" },
    { id: "#005", name: "Headset Gaming HyperX", category: "Audio", price: "Rp 1.200.000", stock: 15, status: "Tersedia" }
];

const tableBody = document.getElementById("product-table-body");
const searchInput = document.getElementById("searchProduct");

// ==========================================
// 4. FUNGSI RENDER TABEL & PENCARIAN
// ==========================================

// Fungsi untuk membuat baris tabel
function renderTable(data) {
    tableBody.innerHTML = ""; // Kosongkan tabel dulu
    
    data.forEach(product => {
        // Tentukan class warna berdasarkan status (Tersedia / Habis)
        let statusClass = product.status === "Tersedia" ? "tersedia" : "habis";
        
        let row = `<tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.price}</td>
            <td>${product.stock}</td>
            <td><span class="status ${statusClass}">${product.status}</span></td>
        </tr>`;
        
        tableBody.innerHTML += row;
    });
}

// Tampilkan semua data saat halaman pertama kali dimuat
renderTable(productsData);

// Fungsi Filter/Pencarian saat mengetik di kolom pencarian tabel
searchInput.addEventListener("keyup", (e) => {
    const searchValue = e.target.value.toLowerCase();
    
    // Filter array berdasarkan nama produk
    const filteredData = productsData.filter(product => {
        return product.name.toLowerCase().includes(searchValue);
    });
    
    renderTable(filteredData);
});


// ==========================================
// 5. INISIALISASI GRAFIK DENGAN CHART.JS
// ==========================================
const ctx = document.getElementById('salesChart').getContext('2d');

// Warna gradasi untuk grafik
let gradient = ctx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, 'rgba(67, 97, 238, 0.5)'); // Biru transparan atas
gradient.addColorStop(1, 'rgba(67, 97, 238, 0)');   // Transparan bawah

const salesChart = new Chart(ctx, {
    type: 'line', // Jenis grafik garis
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul'],
        datasets: [{
            label: 'Penjualan (Juta Rupiah)',
            data: [120, 190, 150, 220, 180, 250, 300],
            backgroundColor: gradient,
            borderColor: '#4361ee', // Warna garis utama
            borderWidth: 3,
            pointBackgroundColor: '#fff',
            pointBorderColor: '#4361ee',
            pointBorderWidth: 2,
            pointRadius: 4,
            fill: true, // Mengaktifkan area di bawah garis
            tension: 0.4 // Membuat garis melengkung halus (spline)
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false // Sembunyikan legenda agar lebih bersih
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: "rgba(0, 0, 0, 0.05)"
                }
            },
            x: {
                grid: {
                    display: false // Sembunyikan garis vertikal latar belakang
                }
            }
        }
    }
});