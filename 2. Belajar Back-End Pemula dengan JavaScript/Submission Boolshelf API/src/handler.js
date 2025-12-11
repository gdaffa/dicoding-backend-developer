import { randstr } from './utils.js';
import Validator from "./validator.js";

// for documentation purpose
// eslint-disable-next-line no-unused-vars
import Hapi from "@hapi/hapi";

// =============================================================================

/**
 * @type {{[x: string]: { id: string; name: string; year: number; summary: string; publisher: string; pageCount: number; readPage: number; finished: boolean; reading: boolean; insertedAt: string; updatedAt: string; }}}
 */
let books = {};

// =============================================================================

/**
 * Response generator shorthand.
 *
 * @param {Hapi.ResponseToolkit} h
 * @param {string} status
 * @param {number} code
 * @param {string} message
 * @param {object} data
 */
function sendResponse(h, status, code, message, data = null) {
   let resData = { status, code, message };
   if (data !== null) {
      resData.data = data
   }
   return h.response(resData).code(code);
}

/**
 * Wrapper for http function with try catch handler.
 *
 * @param {Hapi.Lifecycle.Method} func
 */
function httpHandleError(func) {
   /**
    * @type {Hapi.Lifecycle.Method}
    */
   return function(req, h) {
      try {
         return func(req, h);
      }
      catch (err) {
         let env = process.env.NODE_ENV ?? 'production';
         if (env === 'development') {
            console.error(`[INTERNAL ERROR] ${req.url.pathname} -`, err);
         }

         let message = env === 'development'
            ? `${err.name}: ${err.message}`
            : 'Internal server error.';

         return sendResponse(h, 'fail', 500, message);
      }
   }
}

/**
 * Handle HTTP request to get a single/all book(s).
 *
 * @type {Hapi.Lifecycle.Method}
 */
const httpGetBook = httpHandleError((req, h) => {
   let id    = req.params.id;
   let query = req.query;

   // if not a singleton request
   if (id !== undefined) {
      if (!(id in books)) {
         return sendResponse(h, 'fail', 404, 'Buku tidak ditemukan');
      }

      let data = { book: books[id] };
      return sendResponse(h, 'success', 200, 'Buku berhasil diambil', data);
   }

   let tempBooks = Object.values(books);

   // if finished is asked in url
   if (query.finished === '0' || query.finished === '1') {
      let qFinished = Boolean(Number(query.finished));
      tempBooks = tempBooks.filter(({ finished }) => finished == qFinished);
   }

   // if reading is asked in url
   if (query.reading === '0' || query.reading === '1') {
      let qReading = Boolean(Number(query.reading));
      tempBooks = tempBooks.filter(({ reading }) => reading == qReading);
   }

   // if name is asked in url
   if (query.name || false) {
      let qName = query.name.toLowerCase();
      tempBooks = tempBooks
         .filter(({ name }) => name.toLowerCase().includes(qName));
   }

   tempBooks = tempBooks
      .map(({ id, name, publisher }) => ({ id, name, publisher }));

   let data = { books: tempBooks };
   return sendResponse(h, 'success', 200, 'Buku berhasil diambil', data);
});

/**
 * Handle HTTP request to add a new book.
 *
 * @type {Hapi.Lifecycle.Method}
 */
const httpAddBook = httpHandleError((req, h) => {
   let reqBook = {
      name      : req.payload.name,
      year      : req.payload.year,
      author    : req.payload.author,
      summary   : req.payload.summary,
      publisher : req.payload.publisher,
      pageCount : req.payload.pageCount,
      readPage  : req.payload.readPage,
      reading   : req.payload.reading
   };

   let validator = new Validator({
      name      : [{ rule: 'required', message: 'Gagal menambahkan buku. Mohon isi nama buku'}],
      year      : ['number'],
      author    : [],
      summary   : [],
      publisher : [],
      pageCount : ['required', 'number'],
      readPage  : ['required', 'number',  { rule: 'lessOrEqual=>$pageCount', message : 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount' }],
      reading   : ['required', 'boolean']
   });

   //--- validation ---
   if (!validator.validate(reqBook)) {
      return sendResponse(h, 'fail', 400, validator.message);
   }

   let currentDate = (new Date()).toISOString();

   let id;
   do {
      id = randstr(12);
   } while(id in books);

   let newBook = {
      ...reqBook,
      id         : id,
      finished   : reqBook.readPage == reqBook.pageCount,
      insertedAt : currentDate,
      updatedAt  : currentDate,
   };
   books[id] = newBook;

   let data = { bookId: id };
   return sendResponse(h, 'success', 201, 'Buku berhasil ditambahkan', data);
});

/**
 * Handle HTTP request to edit a stored book.
 *
 * @type {Hapi.Lifecycle.Method}
 */
const httpEditBook = httpHandleError((req, h) => {
   let id = req.params.id;
   let reqBook = {
      name      : req.payload.name,
      year      : req.payload.year,
      author    : req.payload.author,
      summary   : req.payload.summary,
      publisher : req.payload.publisher,
      pageCount : req.payload.pageCount,
      readPage  : req.payload.readPage,
      reading   : req.payload.reading
   };

   let validator = new Validator({
      name      : [{ rule: 'required', message: 'Gagal memperbarui buku. Mohon isi nama buku'}],
      year      : ['number'],
      author    : [],
      summary   : [],
      publisher : [],
      pageCount : ['required', 'number'],
      readPage  : ['required', 'number',  { rule: 'lessOrEqual=>$pageCount', message : 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount' }],
      reading   : ['required', 'boolean']
   });

   if (!(id in books)) {
      let message = 'Gagal memperbarui buku. Id tidak ditemukan'
      return sendResponse(h, 'fail', 404, message);
   }

   //--- validation ---
   if (!validator.validate(reqBook)) {
      return sendResponse(h, 'fail', 400, validator.message);
   }

   let newBook = {
      ...reqBook,
      finished  : reqBook.readPage == reqBook.pageCount,
      updatedAt : (new Date()).toISOString()
   }
   Object.assign(books[id], newBook);

   return sendResponse(h, 'success', 200, 'Buku berhasil diperbarui');
});

/**
 * Handle HTTP request to delete a single book.
 *
 * @type {Hapi.Lifecycle.Method}
 */
const httpDeleteBook = httpHandleError((req, h) => {
   let id = req.params.id;

   if (!(id in books)) {
      let message = 'Buku gagal dihapus. Id tidak ditemukan'
      return sendResponse(h, 'fail', 404, message);
   }

   delete books[id];
   return sendResponse(h, 'success', 200, 'Buku berhasil dihapus');
});

// =============================================================================

export {
   books,
   httpGetBook,
   httpAddBook,
   httpEditBook,
   httpDeleteBook
};