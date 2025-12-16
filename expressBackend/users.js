// users.js
import bcrypt from 'bcrypt';

const users = [];

export async function addUser(username, password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ id: Date.now().toString(), username, password: hashedPassword });
}

export function findUser(username) {
   console.log(username)
    return users.find(user => user.username === username);
}

export function findUserById(id) {
    return users.find(user => user.id === id);
}


