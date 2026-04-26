import {
    closeById, create, getOpen, getOpenEntries, list} from "../services/worklogService.js";

function requireLogin(req, res) {
    const user = req.session?.user;

    if (!user) {
        res.redirect("/auth/login");
        return null;
    }

    return user;
}

export async function page(req, res) {
    const user = requireLogin(req, res);
    if (!user) return;

    const activeTasks = await getOpenEntries(user.username);

    const viewData = {
        pageTitle: "Logi użytkownika",
        openEntries: activeTasks,
        errorMsg: req.query?.error ?? null,
        successMsg: req.query?.success ?? null
    };

    return res.render("worklog", viewData);
}

export async function start(req, res) {
    const user = requireLogin(req, res);
    if (!user) return;

    const taskName = (req.body?.description ?? "").trim();

    if (!taskName) {
        return res.redirect("/worklogs");
    }

    await create({
        username: user.username,
        displayName: user.displayName,
        description: taskName
    });

    return res.redirect("/worklogs");
}

export async function end(req, res) {
    const user = requireLogin(req, res);
    if (!user) return;

    const taskId = req.body?.entryId;

    let finishedTask = null;

    if (taskId) {
        finishedTask = await closeById(user.username, taskId);
    } else {
        const active = await getOpen(user.username);

        if (active) {
            finishedTask = await closeById(user.username, active._id);
        }
    }

    if (!finishedTask) {
        return res.redirect("/worklogs");
    }

    return res.redirect("/worklogs");
}

export async function history(req, res) {
    const user = requireLogin(req, res);
    if (!user) return;

    const allEntries = await list(user.username);

    const history = allEntries.filter((item) => item.status === "closed");

    return res.render("history", {
        pageTitle: "Historia",
        entries: history
    });
}