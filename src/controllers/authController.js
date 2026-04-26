import { createUser, findUser, verify } from "../services/userService.js";

export function loginPage(req, res) {
    const sessionUser = req.session?.user;

    if (sessionUser) {
        return res.redirect("/");
    }

    return res.render("login", {
        pageTitle: "Logowanie",
        error: req.query?.error ?? null,
        success: req.query?.success ?? null
    });
}

export async function login(req, res) {
    const { username = "", password = "" } = req.body || {};

    if (!username || !password) {
        return res.redirect("/auth/login");
    }

    const user = await findUser(username);
    if (!user) {
        return res.redirect("/auth/login");
    }

    const isPasswordOk = await verify(user, password);
    if (!isPasswordOk) {
        return res.redirect("/auth/login");
    }

    req.session.user = {
        id: String(user._id),
        username: user.username,
        displayName: user.displayName,
        role: user.role
    };

    return res.redirect("/");
}

export async function register(req, res) {
    const {
        username = "",
        displayName = "",
        password = "",
        role: requestedRoleRaw
    } = req.body || {};

    if (!username || !password) {
        return res.redirect("/admin");
    }

    const isAdmin = req.session?.user?.role === "admin";
    const role = requestedRoleRaw === "admin" && isAdmin ? "admin" : "user";

    try {
        await createUser({
            username,
            displayName,
            password,
            role
        });
    } catch (err) {
        return res.redirect("/admin");
    }

    return res.redirect("/admin");
}

export function logout(req, res) {
    if (!req.session) {
        return res.redirect("/auth/login");
    }
    req.session.destroy(() => {
        return res.redirect("/auth/login");
    });
}