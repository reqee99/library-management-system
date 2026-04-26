import { User } from "./User.js";

const borrowedMap = new WeakMap();

export class Member extends User {
    constructor(name, email){
        super (name, email);
        const borrowedFromStorage = JSON.parse(localStorage.getItem('borrowedBooks')) || [];
        borrowedMap.set(this, borrowedFromStorage);
    }

    borrowBook(book){
        const borrowed = borrowedMap.get(this);
        borrowed.push(book);
        book.isAvailable = false;
        localStorage.setItem('borrowedBooks', JSON.stringify(borrowed));
    }

    returnBook(book){
        const borrowed = borrowedMap.get(this);
        book.isAvailable = true;
        const updatedBorrowed = borrowed.filter(b => b.id !== book.id);
        borrowedMap.set(this, updatedBorrowed);
        localStorage.setItem('borrowedBooks', JSON.stringify(updatedBorrowed));
    }

    getBorrowedBooks(){
        return borrowedMap.get(this);
    }

    getRole() {
        return 'Member';
    }
}