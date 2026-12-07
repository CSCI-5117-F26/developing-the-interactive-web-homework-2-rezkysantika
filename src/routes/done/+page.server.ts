import { redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { db } from "#lib/mongo.server.js";

export async function load({ locals }) {
    const categoryDocs = await db.collection("categories").find({ userId: locals.user.id }).toArray();
    const noteDocs = await db.collection("notes").find({ userId: locals.user.id, done: true }).sort({ _id: -1 }).toArray();

    const notes = [];
    for (const note of noteDocs) {
        let color = "gray";
        for (const category of categoryDocs) {
            if (category.name === note.category) {
                color = category.color;
            }
        }

        notes.push({
            id: note._id.toString(),
            text: note.text,
            done: note.done,
            categoryName: note.category,
            color: color,
        });
    }

    return {
        notes: notes,
    };
}

export const actions = {
    restore: async ({ request, locals }) => {
        const formData = await request.formData();
        const id = String(formData.get("id"));

        await db.collection("notes").updateOne(
            { _id: new ObjectId(id), userId: locals.user.id },
            { $set: { done: false } }
        );

        redirect(303, "/done");
    },
};