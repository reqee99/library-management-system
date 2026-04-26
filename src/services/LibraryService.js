
export class LibrarySystem {
    #books;
    constructor(){
       if(localStorage.getItem('availableBooks') !== null){
           this.#books = JSON.parse(localStorage.getItem('availableBooks'));
       } else {
              this.#books = [];
       }
    }

    addBook(book){
        this.#books.push(book);
        localStorage.setItem('availableBooks', JSON.stringify(this.#books));
    }

    updateBook(updatedBook){
        const index = this.#books.findIndex(b => b.id === updatedBook.id);
        if(index !== -1){
            this.#books[index] = updatedBook;
            localStorage.setItem('availableBooks', JSON.stringify(this.#books));
        }
    }

    getAvailableBooks(){
        this.#books = JSON.parse(localStorage.getItem('availableBooks'));
        return this.#books.filter(book => book.isAvailable);
    }

    getAllBooks(){
        this.#books = JSON.parse(localStorage.getItem('availableBooks'));
        return this.#books;
    }

    getBookById(id){
        this.#books = JSON.parse(localStorage.getItem('availableBooks'));
        return this.#books.find(b => b.id === id);
    }
}