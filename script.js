const STORAGE_KEY = "laporanSalesPenjualan_v1";
const $ = (id) => document.getElementById(id);
let sales = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const rupiah = (value) => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(value || 0);

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
}

function updatePreview() {
  const qty = Number($("quantity").value) || 0;
  const price = Number($("price").value) || 0;
  $("previewTotal").textContent = rupiah(qty * price);
}

function render() {
  const query = $("searchInput").value.trim().toLowerCase();
  const month = $("monthFilter").value;
  const filtered = sales.filter(item => {
    const matchesQuery = [item.salesperson, item.customer, item.product]
      .some(value => value.toLowerCase().includes(query));
    const matchesMonth = !month || item.date.startsWith(month);
    return matchesQuery && matchesMonth;
  });

  const total = sales.reduce((sum, item) => sum + item.total, 0);
  const items = sales.reduce((sum, item) => sum + item.quantity, 0);
  $("totalSales").textContent = rupiah(total);
  $("totalTransactions").textContent = sales.length;
  $("totalItems").textContent = items.toLocaleString("id-ID");
  $("averageSales").textContent = rupiah(sales.length ? total / sales.length : 0);
  $("recordCount").textContent = `${filtered.length} dari ${sales.length} data`;

  const tbody = $("salesTable");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty">${sales.length ? "Tidak ada data yang cocok dengan pencarian." : "Belum ada data penjualan. Tambahkan laporan pertama kamu."}</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.slice().sort((a,b) => b.date.localeCompare(a.date)).map(item => `
    <tr>
      <td>${escapeHtml(formatDate(item.date))}</td>
      <td>${escapeHtml(item.salesperson)}</td>
      <td>${escapeHtml(item.customer)}</td>
      <td>${escapeHtml(item.product)}</td>
      <td>${item.quantity}</td>
      <td>${rupiah(item.price)}</td>
      <td class="money">${rupiah(item.total)}</td>
      <td><button class="delete-btn" data-delete="${item.id}">Hapus</button></td>
    </tr>`).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  })[char]);
}

function formatDate(value) {
  return new Date(value + "T00:00:00").toLocaleDateString("id-ID", {
    day:"2-digit", month:"short", year:"numeric"
  });
}

$("salesForm").addEventListener("submit", event => {
  event.preventDefault();
  const quantity = Number($("quantity").value);
  const price = Number($("price").value);
  if (quantity < 1 || price < 0) return;
  sales.push({
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    date: $("date").value,
    salesperson: $("salesperson").value.trim(),
    customer: $("customer").value.trim(),
    product: $("product").value.trim(),
    quantity, price, total: quantity * price
  });
  save();
  $("salesForm").reset();
  $("date").value = new Date().toISOString().slice(0,10);
  updatePreview();
  render();
});

["quantity","price"].forEach(id => $(id).addEventListener("input", updatePreview));
["searchInput","monthFilter"].forEach(id => $(id).addEventListener("input", render));

$("salesTable").addEventListener("click", event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;
  if (confirm("Hapus transaksi ini?")) {
    sales = sales.filter(item => item.id !== button.dataset.delete);
    save();
    render();
  }
});

$("clearBtn").addEventListener("click", () => {
  if (!sales.length) return alert("Belum ada data untuk dihapus.");
  if (confirm("Yakin ingin menghapus SEMUA data penjualan dari browser ini?")) {
    sales = [];
    save();
    render();
  }
});

$("exportBtn").addEventListener("click", () => {
  if (!sales.length) return alert("Belum ada data untuk diekspor.");
  const headers = ["Tanggal","Nama Sales","Pelanggan","Produk","Jumlah","Harga Satuan","Total"];
  const rows = sales.map(item => [item.date,item.salesperson,item.customer,item.product,item.quantity,item.price,item.total]);
  const csv = [headers, ...rows].map(row => row.map(value =>
    `"${String(value).replace(/"/g, '""')}"`
  ).join(";")).join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], {type:"text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "laporan-sales-penjualan.csv";
  link.click();
  URL.revokeObjectURL(url);
});

$("date").value = new Date().toISOString().slice(0,10);
$("year").textContent = new Date().getFullYear();
render();
