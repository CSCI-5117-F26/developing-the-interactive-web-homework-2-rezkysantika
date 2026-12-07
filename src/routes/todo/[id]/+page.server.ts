import { error, redirect } from "@sveltejs/kit";
import { ObjectId } from "mongodb";
import { db } from "#lib/mongo.server.js";

export async function load({ params, locals }) {
    if (ObjectId.isValid(params.id) === false) {
        error(404, "note not found");
    }

    const note = await db.collection("notes").findOne({ _id: new ObjectId(params.id), userId: locals.user.id });
    if (note === null) {
        error(404, "note not found");
    }

    const categoryDocs = await db.collection("categories").find({ userId: locals.user.id }).toArray();

    const categories = [];
    let color = "gray";
    for (const category of categoryDocs) {
        categories.push({
            name: category.name,
            color: category.color,
        });

        if (category.name === note.category) {
            color = category.color;
        }
    }

    return {
        note: {
            id: note._id.toString(),
            text: note.text,
            done: note.done,
            categoryName: note.category,
            color: color,
        },
        categories: categories,
    };
}

export const actions = {
    save: async ({ request, params, locals }) => {
        const formData = await request.formData();
        const text = formData.get("text");
        const category = formData.get("category");

        await db.collection("notes").updateOne(
            { _id: new ObjectId(params.id), userId: locals.user.id },
            { $set: { text: text, category: category } }
        );

        redirect(303, "/todos");
    },

    markDone: async ({ params, locals }) => {
        await db.collection("notes").updateOne(
            { _id: new ObjectId(params.id), userId: locals.user.id },
            { $set: { done: true } }
        );

        redirect(303, "/done");
    },

    delete: async ({ params, locals }) => {
        await db.collection("notes").deleteOne({ _id: new ObjectId(params.id), userId: locals.user.id });

        redirect(303, "/todos");
    },
};