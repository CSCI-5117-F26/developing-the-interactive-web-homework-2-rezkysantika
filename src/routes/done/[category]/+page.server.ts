import { error, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { db } from "#lib/mongo.server.js";

export async function load({ params, locals }) {
    const thisCategory = await db.collection("categories").findOne({ name: params.category, userId: locals.user.id });
    if (thisCategory === null) {
        error(404, "category not found");
    }

    const categoryDocs = await db.collection("categories").find({ userId: locals.user.id }).toArray();
    const noteDocs = await db.collection("notes").find({ userId: locals.user.id, done: true, category: params.category }).sort({ _id: -1 }).toArray();

    const categories = [];
    for (const category of categoryDocs) {
        categories.push({
            name: category.name,
            color: category.color,
        });
    }

    const notes = [];
    for (const note of noteDocs) {
        notes.push({
            id: note._id.toString(),
            text: note.text,
            done: note.done,
            categoryName: note.category,
            color: thisCategory.color,
        });
    }

    return {
        category: {
            name: thisCategory.name,
            color: thisCategory.color,
        },
        categories: categories,
        notes: notes,
    };
}

export const actions = {
    restore: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const id = String(formData.get("id"));

        await db.collection("notes").updateOne(
            { _id: new ObjectId(id), userId: locals.user.id },
            { $set: { done: false } }
        );

        redirect(303, "/done/" + encodeURIComponent(params.category));
    },
};