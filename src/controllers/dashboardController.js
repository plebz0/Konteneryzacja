import { getOpenEntries } from "../services/worklogService.js";

export default async function dashboard(req, res) {
    const sessionUser = req.session?.user;

    if (!req.session?.user) {
        return res.redirect('/auth/login');
    }

    const username = sessionUser.username;
   
    const entries = await getOpenEntries(username);

    return res.render('dashboard', {
        pageTitle: 'Dashboard',
        openEntries: entries
    });
}
