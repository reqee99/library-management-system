import { Admin } from "./models/Admin.js";
import { Member } from "./models/Member.js";
import { Book } from "./models/Book.js";
import { LibrarySystem } from "./services/LibraryService.js";

const adminAddBookSection = document.querySelector('#adminAddBookSection');
const chooseMemeberView = document.querySelector('#chooseMemeberView');
const borrowedSection = document.querySelector('#borrowedSection');

const bookForm = document.querySelector('#bookForm');

const avilableBooklist = document.querySelector('#bookList');
const borrowedBooklist = document.querySelector('#borrowedList');

let currentUser = new Member("John Doe", "john@gmail.com");

const library = new LibrarySystem();

chooseMemeberView.addEventListener('change', (e) =>{
    // console.log(e);
    const selected = e.target.value;
    currentUser = selected === 'admin' ? new Admin("Alice", "alice@gmail.com") : new Member("John Doe", "john@gmail.com");

    adminAddBookSection.style.display = (selected === 'admin' ? 'block' : 'none');
    borrowedSection.style.display = (selected === 'member' ? 'block' : 'none');

    renderBooks();
    renderBorrowed();
})

function renderBooks(){
    avilableBooklist.innerHTML = '';
    library.getAllBooks().forEach(book => {

        let actionButton = '';
        if(currentUser.getRole() === 'Member' && book.isAvailable){
            actionButton = `<button class="bg-green-900 text-white py-3 px-8 rounded cursor-pointer" data-action="borrow" data-id="${book.id}">Borrow</button>`
        } else if (currentUser.getRole() === 'Admin'){
            actionButton = `<span>${book.isAvailable ? 'Available' : 'Borrowed'}</span>`
        }

        const li = document.createElement('li');
        li.className = 'bg-white p-4 rounded shadow flex justify-between items-center';
        li.innerHTML = `
        <div>
            <strong>${book.title}</strong> by ${book.author} <em>(${book.genre})</em>
        </div>
        ${actionButton}
        `
        avilableBooklist.appendChild(li);
    })
}

function renderBorrowed(){
    borrowedBooklist.innerHTML = '';    
    if (currentUser.getRole() !== 'Member') return;

    const borrowedBooks = currentUser.getBorrowedBooks();
    borrowedBooks.forEach(book => {
        const li = document.createElement('li');
        li.className = 'bg-yellow-100 p-4 rounded shadow flex justify-between items-center'
        li.innerHTML = `
        <div>
             ${book.title} by ${book.author}
        </div>
        <button class="bg-red-900 text-white py-3 px-8 rounded cursor-pointer" data-action="return" data-id="${book.id}">Return</button>
        `

        borrowedBooklist.appendChild(li);
    })
}

bookForm.addEventListener('submit', (e) =>{
    e.preventDefault();

    const title = document.querySelector('#title').value;
    const author = document.querySelector('#author').value;
    const genre = document.querySelector('#genre').value;
    const book = new Book(title, author, genre);

    library.addBook(book);
    renderBooks();
    bookForm.reset();
})

avilableBooklist.addEventListener('click', (e) =>{
    if (e.target.tagName == 'BUTTON'){
        const id = e.target.getAttribute('data-id');
        const action = e.target.getAttribute('data-action');
        const book = library.getBookById(id);

        if (action === 'borrow' && currentUser.getRole() === 'Member' && book.isAvailable){
            currentUser.borrowBook(book);
            library.updateBook(book);
            renderBooks();
            renderBorrowed();
        }
    }
})

borrowedBooklist.addEventListener('click', (e) =>{
    if (e.target.tagName == 'BUTTON'){
        const id = e.target.getAttribute('data-id');
        const action = e.target.getAttribute('data-action');
        const book = library.getBookById(id);

        if(action === 'return' && currentUser.getRole() === 'Member'){
            currentUser.returnBook(book);
            library.updateBook(book);
            renderBooks();
            renderBorrowed();
        }
    }
})

function init(){
    adminAddBookSection.style.display = 'none';
    renderBooks();
    renderBorrowed();
}

init();