import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function seedUsers() {
    if (await User.countDocuments()) return;
    await User.create({
        username: 'admin',
        displayName: 'Admin',
        role: 'admin',
        passwordHash: await bcrypt.hash('admin', 10)
    });
}

export const findUser = u => User.findOne({ username: u });
export const verify = (user, pass) => bcrypt.compare(pass, user.passwordHash);

export async function createUser({ username, displayName, password, role = 'user' }) {
    const existing = await findUser(username);
    if (existing) {
        throw new Error('Istnieje_już_taki_użytkownik');
    }

    return User.create({
        username,
        displayName: displayName || username,
        role,
        passwordHash: await bcrypt.hash(password, 10)
    });
}

export const listUsers = () => User.find().sort({ role: 1, username: 1 });

export const deleteUserById = (id) => User.findByIdAndDelete(id);