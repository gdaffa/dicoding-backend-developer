function fibonacci(n, array = true) {
   return array
      ? [...Array(n + 1)].map((_, i) => fibonacci(i, false))
      : n > 1 ? fibonacci(n - 1, false) + fibonacci(n - 2, false) : n;
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
