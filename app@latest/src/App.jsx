import { useState } from "react";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";


function App() {
const [projects, setProjects] = useState([
{ id: 1, title: "Portfolio Website", description: "Personal website", category: "Web" },
{ id: 2, title: "E-commerce App", description: "Online store", category: "App" }
]);


const [search, setSearch] = useState("");


function addProject(newProject) {
setProjects([...projects, newProject]);
}


const filteredProjects = projects.filter(project =>
project.title.toLowerCase().includes(search.toLowerCase())
);


return (
<div className="container">
<h1>My Projects</h1>
<SearchBar search={search} setSearch={setSearch} />
<ProjectForm addProject={addProject} />
<ProjectList projects={filteredProjects} />
</div>
);
}


export default App;