import WorkEntry from "../models/WorkEntry.js";

export const getOpen = (u) => WorkEntry.findOne({ username: u, status: "open" });

export const getOpenEntries = (u) => WorkEntry.find({ username: u, status: "open" }).sort({ startTime: -1 });

export const create = (data) => WorkEntry.create({ ...data, startTime: new Date(), status: "open" });

export const closeById = async (u, id) => {
    const entry = await WorkEntry.findOne({ _id: id, username: u, status: "open" });
    if (!entry) return null;
    entry.endTime = new Date();
    entry.status = "closed";
    await entry.save();
    return entry;
};

export const list = (u) => WorkEntry.find({ username: u }).sort({ startTime: -1 });