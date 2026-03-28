// 1. Base Class – User

// class User {

//   constructor(
//     private id: number,
//     public name: string,
//     public email: string,
//     private password: string,
//     public phone: string,
//     public age: number
//   ) {

//     if (this.age < 18 || this.age > 60) {
//       throw new Error("Age must be between 18 and 60");
//     }
//   }

//   displayInfo(): void {
//     console.log("User Info:");
//     console.log("Name:", this.name);
//     console.log("Email:", this.email);
//     console.log("Phone:", this.phone);
//     console.log("Age:", this.age);
//   }
// }
// const user1 = new User(1, "Tasniim", "ts@gmail.com", "123", "011", 21);
// user1.displayInfo();

// //////////////////////////////////////////////////////////////////////////////////////////////////////

// 2. Inheritance – Admin User

// class Admin extends User {

//   constructor(id: number,
//              name: string,
//              email: string,
//              password: string,
//              phone: string,
//              age: number) {
//     super(id, name, email, password, phone, age);
//   }

//   manageNotes(): void {
//     console.log("Admin is handling notes");
//   }
// }

///////////////////////////////////////////////////////////////////////////////////////////////


// 3. Class - Note

// class Note {
//   constructor(
//     public id: number,
//     public title: string,
//     public content: string,
//     public user: User      // 6.Association – Note and User
//   ) {}

//   preview(): string {
//     return this.content.substring(0, 20) + "...";
//   }
// }

////////////////////////////////////////////////////////////////////////////////////////////////////////

// 4. Composition– NoteBook and Notes

// class NoteBook {
//   notes: Note[];

//   constructor() {
//     this.notes = [];
//   }

//   addNote(note: Note) {
//     this.notes.push(note);
//   }

//   removeNote(noteId: number) {
//     this.notes = this.notes.filter(n => n.id !== noteId);
//   }
// }

/////////////////////////////////////////////////////////////////////////////////////////////////


// 5. Aggregation – User and Notebook

// class User {
//   public notebooks: NoteBook[] = []; 

//   constructor(
//     private id: number,
//     public name: string,
//     public email: string,
//     private password: string,
//     public phone: string,
//     public age: number
//   ) {
//     if (age < 18 || age > 60) {
//       throw new Error("Age must be between 18 and 60");
//     }
//   }

//   addNotebook(notebook: NoteBook): void {
//     this.notebooks.push(notebook);
//   }
// }

////////////////////////////////////////////////////////////////////////////////

// 7. Generics– Data Storage

// class Storage<T> {
//   private items: T[] = [];

//   addItem(item: T): void {
//     this.items.push(item);
//   }

//   removeItem(item: T): void {
//     this.items = this.items.filter(i => i !== item);
//   }

//   getAllItems(): T[] {
//     return this.items;
//   }
// }

////////////////////////////////////////////////////////////////////////////////////////


// Part B : 2 :

// Inheritance:
// Admin inherits from User.

// Composition:
// NoteBook contains Note objects. If the NoteBook is deleted, its Notes are also deleted.

// Aggregation:
// User has multiple NoteBooks, but NoteBooks can exist independently.

// Association:
// Note is associated with User through a reference.

////////////////////////////////////////////////////////////////////////////////////////////////////////




