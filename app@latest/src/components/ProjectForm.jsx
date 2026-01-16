import { useState } from "react";


function ProjectForm({ addProject }) {
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [category, setCategory] = useState("");


function handleSubmit(e) {
e.preventDefault();


const newProject = {
id: Date.now(),
title,
description,
category
};


addProject(newProject);
setTitle("");
setDescription("");
setCategory("");
}


return (
<form onSubmit={handleSubmit}>
<input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
<input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
<input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
<button>Add Project</button>
</form>
);
}


export default ProjectForm;