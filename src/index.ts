// 1-

interface IUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  age: number;
}

class User implements IUser {
  static users: IUser[] = [];

  private notebooks: NoteBook[] = []; // aggregation

  public get password(): string {
    return this._password;
  }

  public set password(value: string) {
    this._password = value;
  }

  public get age(): number {
    return this._age;
  }

  public set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error("Age must be between 18 and 60");
    }
    this._age = value;
  }

  constructor(
    public id: number,
    public name: string,
    public email: string,
    private _password: string,
    public phone: string,
    private _age: number,
  ) {
    const user: IUser = {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      password: this._password,
      age: this._age,
    };

    User.users.push(user);
  }

  static displayInfo(id: number): IUser | undefined {
    return User.users.find((user) => user.id === id);
  }

  addNoteBook(noteBook: NoteBook) {
    console.log(noteBook);
    this.notebooks.push(noteBook);
  }

  remNoteBook(noteBook: NoteBook) {
    // const noteId = noteBook
    this.notebooks.push(noteBook);
  }

  showNoteBooks() {
    return this.notebooks;
  }
}

const user1 = new User(
  1,
  "Yousef",
  "yo1234@gmail.com",
  "123456",
  "01000000000",
  22,
);

const user2 = new User(
  2,
  "Ahmed",
  "ahmed@gmail.com",
  "abcdef",
  "01111111111",
  25,
);

// console.log(User.displayInfo(1));

// ===========================================

// 2-
class Admin extends User {
  constructor({ id, name, email, phone, password, age }: IUser) {
    super(id, name, email, password, phone, age);
  }

  // Admin manages notes
  manageNotes(note: Note): void {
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

// =================================================

// 3-
interface INote {
  id: number;
  title: string;
  content: string;
  author: User;
}

class Note implements INote {
  static notes: INote[] = [];
  constructor(
    public id: number,
    public title: string,
    public content: string,
    public author: User,
  ) {
    const note = {
      id: this.id,
      title: this.title,
      content: this.content,
      author: this.author,
    };

    Note.notes.push(note);
  }

  preview(): string {
    return this.content.substring(0, 20) + "...";
  }

  getAuthorName(): string {
    return this.author.name;
  }
}

const note1 = new Note(
  1,
  "TypeScript",
  "TypeScript is a strongly typed programming language built on JavaScript.",
  user1,
);

console.log(note1.preview());

admin1.manageNotes(note1);

// =====================================================
// 4-
class NoteBook {
  private notes: INote[] = [];

  //   add note
  addNote(title: string, content: string, author: User) {
    const noteId = Date.now();
    const note = new Note(noteId, title, content, author);

    this.notes.push(note);
  }

  //   remove note

  removeNote(id: number) {
    this.notes = this.notes.filter((note) => note.id !== id);
    console.log("Note removed successfully");
  }

  //   show all notes
  showNotes(): INote[] {
    return this.notes;
  }
}

const noteBook = new NoteBook();
noteBook.addNote(
  "TypeScript",
  "TypeScript is a strongly typed programming language built on JavaScript.",
  user2,
);

console.log(noteBook.showNotes());

// ====================================

class Storage<T> {
  private items: T[] = [];

  // add item
  addItem(item: T) {
    this.items.push(item);
  }
  removeItem(item: T) {
    this.items = this.items.filter((i) => i !== item);
  }

  getAllItems() : T[] {
    return this.items;
  }
}

const storage1 = new Storage<number>()
storage1.addItem(5)

console.log(storage1.getAllItems());