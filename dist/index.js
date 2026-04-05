"use strict";
// 1-
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    _password;
    phone;
    _age;
    static users = [];
    notebooks = []; // aggregation
    get password() {
        return this._password;
    }
    set password(value) {
        this._password = value;
    }
    get age() {
        return this._age;
    }
    set age(value) {
        if (value < 18 || value > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this._age = value;
    }
    constructor(id, name, email, _password, phone, _age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = _password;
        this.phone = phone;
        this._age = _age;
        const user = {
            id: this.id,
            name: this.name,
            email: this.email,
            phone: this.phone,
            password: this._password,
            age: this._age,
        };
        User.users.push(user);
    }
    static displayInfo(id) {
        return User.users.find((user) => user.id === id);
    }
    addNoteBook(noteBook) {
        console.log(noteBook);
        this.notebooks.push(noteBook);
    }
    remNoteBook(noteBook) {
        // const noteId = noteBook
        this.notebooks.push(noteBook);
    }
    showNoteBooks() {
        return this.notebooks;
    }
}
const user1 = new User(1, "Yousef", "yo1234@gmail.com", "123456", "01000000000", 22);
const user2 = new User(2, "Ahmed", "ahmed@gmail.com", "abcdef", "01111111111", 25);
// console.log(User.displayInfo(1));
// ===========================================
// 2-
class Admin extends User {
    constructor({ id, name, email, phone, password, age }) {
        super(id, name, email, password, phone, age);
    }
    // Admin manages notes
    manageNotes(note) {
        console.log(`Admin is managing note: ${note.title}`);
    }
}
const admin1 = new Admin({
    id: 3,
    name: "Ahmed",
    email: "admin@gmail.com",
    password: "admin123",
    phone: "01222222222",
    age: 30,
});
class Note {
    id;
    title;
    content;
    author;
    static notes = [];
    constructor(id, title, content, author) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.author = author;
        const note = {
            id: this.id,
            title: this.title,
            content: this.content,
            author: this.author,
        };
        Note.notes.push(note);
    }
    preview() {
        return this.content.substring(0, 20) + "...";
    }
    getAuthorName() {
        return this.author.name;
    }
}
const note1 = new Note(1, "TypeScript", "TypeScript is a strongly typed programming language built on JavaScript.", user1);
console.log(note1.preview());
admin1.manageNotes(note1);
// =====================================================
// 4-
class NoteBook {
    notes = [];
    //   add note
    addNote(title, content, author) {
        const noteId = Date.now();
        const note = new Note(noteId, title, content, author);
        this.notes.push(note);
    }
    //   remove note
    removeNote(id) {
        this.notes = this.notes.filter((note) => note.id !== id);
        console.log("Note removed successfully");
    }
    //   show all notes
    showNotes() {
        return this.notes;
    }
}
const noteBook = new NoteBook();
noteBook.addNote("TypeScript", "TypeScript is a strongly typed programming language built on JavaScript.", user2);
console.log(noteBook.showNotes());
// ====================================
class Storage {
    items = [];
    // add item
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        this.items = this.items.filter((i) => i !== item);
    }
    getAllItems() {
        return this.items;
    }
}
const storage1 = new Storage();
storage1.addItem(5);
console.log(storage1.getAllItems());
