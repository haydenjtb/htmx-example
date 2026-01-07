import { readFileSync, writeFileSync } from "fs";

class Database {
  constructor() {
    this.data = JSON.parse(readFileSync("./database/db.json", "utf8"));
  }

  get(key) {
    return this.data[key];
  }

  getAll() {
    return this.data;
  }

  set(key, value) {
    this.data[key] = value;
    writeFileSync("./database/db.json", JSON.stringify(this.data));
  }

  delete(key) {
    delete this.data[key];
    writeFileSync("./database/db.json", JSON.stringify(this.data));
  }
}

const database = new Database();

export default database;
