const dashboardData = {
    totalProducts: 120,
    totalSales: 85,
    totalRevenue: 12500000, 
};

const productsData = [
    { id: 1, name: "Kopi V60", price: 25000, stock: 50 },
    { id: 2, name: "Kopi Hitam", price: 18000, stock: 30 },
    { id: 3, name: "Ice Taro", price: 30000, stock: 10 },
    { id: 4, name: "Kopi Butter", price: 200000, stock: 40 },
    { id: 5, name: "Kopi Pandan", price: 35000, stock: 20 },
    { id: 6, name: "Ice Red Velvet", price: 30000, stock: 15 },
];

function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
}