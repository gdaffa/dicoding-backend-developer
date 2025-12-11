/**
 * TODO
 * Selesaikan kode pembuatan class Inventory dengan ketentuan:
 * - Memiliki properti `items` untuk menampung daftar item dalam bentuk array.
 * - Memiliki method `addItem` untuk menambahkan item ke properti `items`.
 * - Memiliki method `removeItem` untuk menghapus item berdasarkan `id`.
 * - Memiliki method `listItems` untuk mengembalikan string yang merupakan informasi detail barang (dipanggil dari fungs `item.displayDetails()`).
 */

class Inventory {
   items = new Map();

   addItem(item) {
      this.items.set(item.id, item);
   }

   removeItem(id) {
      this.items.delete(id);
   }

   listItems() {
      return [
         ...this.items
            .values()
            .map(item => item.displayDetails())
      ].join('\n');
   }
}

// Jangan hapus kode di bawah ini!
export default Inventory;
