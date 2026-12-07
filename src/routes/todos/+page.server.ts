import { redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { db } from "#lib/mongo.server.js";

export async function load({ locals }) {
    const categoryDocs = await db.collection("categories").find({ userId: locals.user.id }).toArray();
    const noteDocs = await db.collection("notes").find({ userId: locals.user.id, done: false }).sort({ _id: -1 }).toArray();

    const categories = [];
    for (const category of categoryDocs) {
        categories.push({
            name: category.name,
            color: category.color,
        });
    }

    const notes = [];
    for (const note of noteDocs) {
        let color = "gray";
        for (const category of categories) {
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
        categories: categories,
        notes: notes,
    };
}

export const actions = {
    createCategory: async ({ request, locals }) => {
        const formData = await request.formData();
        const name = formData.get("name");
        const color = formData.get("color");

        const sameName = await db.collection("categories").findOne({ name: name, userId: locals.user.id });
        if (sameName === null) {
            await db.collection("categories").insertOne({
                name: name,
                color: color,
                userId: locals.user.id,
            });
        }

        redirect(303, "/todos");
    },

    createNote: async ({ request, locals }) => {
        const formData = await request.formData();
        const text = formData.get("text");
        const category = formData.get("category");

        await db.collection("notes").insertOne({
            text: text,
            done: false,
            category: category,
            userId: locals.user.id,
        });

        redirect(303, "/todos");
    },

    markDone: async ({ request, locals }) => {
        const formData = await request.formData();
        const id = String(formData.get("id"));

        await db.collection("notes").updateOne(
            { _id: new ObjectId(id), userId: locals.user.id },
            { $set: { done: true } }
        );

        redirect(303, "/todos");
    },
};