// Fake data so we can build the pages first.
// Later the pages will get the real notes from MongoDB instead.

export const sampleCategories = [
    { name: "5117", color: "green", count: 3 },
    { name: "5609", color: "pink", count: 1 },
    { name: "4115", color: "blue", count: 2 },
    { name: "research", color: "yellow", count: 2 },
];

export const sampleNotes = [
    { id: "1", text: "read 3 papers on mixed-initiative interfaces + write a one-paragraph summary of each before thursday's lab meeting", done: false, categoryName: "research", color: "yellow" },
    { id: "2", text: "fill in hw2 README fields", done: false, categoryName: "5117", color: "green" },
    { id: "3", text: "study for quiz 6", done: false, categoryName: "4115", color: "blue" },
    { id: "4", text: "update interface for the user study", done: false, categoryName: "research", color: "yellow" },
    { id: "5", text: "set up mongo atlas for hw2", done: false, categoryName: "5117", color: "green" },
    { id: "6", text: "submit lab 4 write-up", done: false, categoryName: "5609", color: "pink" },
    { id: "7", text: "read chapter 9", done: false, categoryName: "4115", color: "blue" },
    { id: "8", text: "build /todos with hard-coded data", done: false, categoryName: "5117", color: "green" },
];