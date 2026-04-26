import WorkEntry from "../models/WorkEntry.js";
import { deleteUserById, listUsers } from "../services/userService.js";

export async function page(req, res) {
    const userList = await listUsers();

    const entries = await WorkEntry.find({ status: "open" })
        .sort({ startTime: -1 });

    const byUser = {};

    for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        const username = e.username;

        if (!byUser[username]) {
            byUser[username] = [];
        }

        byUser[username].push(e);
    }

    const finalData = [];

    for (let i = 0; i < userList.length; i++) {
        const u = userList[i];

        finalData.push({
            user: u,
            openTasks: byUser[u.username] ? byUser[u.username] : []
        });
    }

    res.render("admin", {
        pageTitle: "Panel admina",
        usersWithOpenTasks: finalData,
        error: req.query && req.query.error ? req.query.error : null,
        success: req.query && req.query.success ? req.query.success : null
    });
}
export async function deleteUser(req, res) {
    const { id } = req.params;

    if (req.session?.user?.id === id) {
        return res.redirect('/admin');
    }

    await deleteUserById(id);
    return res.redirect('/admin');
}
