// Dashboard.js
import { useContext, useState } from "react";
import { AppContext } from "./AppContext";
import { FaRocket, FaCogs, FaProjectDiagram } from "react-icons/fa";

function Dashboard() {
  const { services, projects, addService, deleteService, addProject, deleteProject } = useContext(AppContext);

  const [serviceForm, setServiceForm] = useState({ title: "", description: "", icon: "FaRocket" });
  const [projectForm, setProjectForm] = useState({ title: "", description: "", image: "", demo: "" });

  const handleServiceSubmit = (e) => {
    e.preventDefault();
    if (serviceForm.title && serviceForm.description) {
      addService(serviceForm);
      setServiceForm({ title: "", description: "", icon: "FaRocket" });
    }
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    if (projectForm.title && projectForm.description && projectForm.image) {
      addProject(projectForm);
      setProjectForm({ title: "", description: "", image: "", demo: "" });
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-primary">Dashboard</h2>

      <section className="mb-5">
        <h3 className="mb-3">Services</h3>
        <form onSubmit={handleServiceSubmit} className="row g-3 mb-4">
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Title" value={serviceForm.title} 
                   onChange={e => setServiceForm({...serviceForm, title: e.target.value})} />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Description" value={serviceForm.description} 
                   onChange={e => setServiceForm({...serviceForm, description: e.target.value})} />
          </div>
          <div className="col-md-2">
            <select className="form-select" value={serviceForm.icon} 
                    onChange={e => setServiceForm({...serviceForm, icon: e.target.value})}>
              <option value="FaRocket">Rocket</option>
              <option value="FaCogs">Cogs</option>
              <option value="FaProjectDiagram">Project Diagram</option>
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">Add Service</button>
          </div>
        </form>

        <div className="row">
          {services.map(s => (
            <div key={s._id} className="col-md-4 mb-3">
              <div className="card shadow-sm">
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div>
                    {s.icon === "FaRocket" && <FaRocket className="me-2" />}
                    {s.icon === "FaCogs" && <FaCogs className="me-2" />}
                    {s.icon === "FaProjectDiagram" && <FaProjectDiagram className="me-2" />}
                    <strong>{s.title}</strong>: {s.description}
                  </div>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteService(s._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-3">Projects</h3>
        <form onSubmit={handleProjectSubmit} className="row g-3 mb-4">
          <div className="col-md-3">
            <input type="text" className="form-control" placeholder="Title" value={projectForm.title} 
                   onChange={e => setProjectForm({...projectForm, title: e.target.value})} />
          </div>
          <div className="col-md-3">
            <input type="text" className="form-control" placeholder="Description" value={projectForm.description} 
                   onChange={e => setProjectForm({...projectForm, description: e.target.value})} />
          </div>
          <div className="col-md-3">
            <input type="text" className="form-control" placeholder="Image URL" value={projectForm.image} 
                   onChange={e => setProjectForm({...projectForm, image: e.target.value})} />
          </div>
          <div className="col-md-2">
            <input type="text" className="form-control" placeholder="Demo URL" value={projectForm.demo} 
                   onChange={e => setProjectForm({...projectForm, demo: e.target.value})} />
          </div>
          <div className="col-md-1">
            <button type="submit" className="btn btn-primary w-100">Add</button>
          </div>
        </form>

        <div className="row">
          {projects.map(p => (
            <div key={p._id} className="col-md-4 mb-3">
              <div className="card shadow-sm">
                <img src={p.image} className="card-img-top" alt={p.title} />
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div>
                    <h5>{p.title}</h5>
                    <p className="mb-1">{p.description}</p>
                    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-success mt-1">Demo</a>}
                  </div>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteProject(p._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
