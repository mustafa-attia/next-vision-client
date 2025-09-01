// AppMain.js
import { useEffect, useCallback, useContext, useState } from "react";
import { FaRocket, FaCogs, FaProjectDiagram } from "react-icons/fa";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import "bootstrap/dist/css/bootstrap.min.css";
import "aos/dist/aos.css";
import AOS from "aos";
import { AppContext } from "./components/AppContext";

function AppMain() {
  const { services, projects } = useContext(AppContext);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => { AOS.init({ duration: 1000, once: true }); }, []);
  const particlesInit = useCallback(async (engine) => { await loadFull(engine); }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${contactForm.name}! Your message has been sent.`);
    setContactForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-dark text-light" style={{ position: "relative", overflow: "hidden" }}>
      <Particles id="tsparticles" init={particlesInit} options={{
        fullScreen: { enable: false }, background: { color: "#000" }, fpsLimit: 60,
        interactivity: { events: { onClick: { enable: true, mode: "push" }, onHover: { enable: true, mode: "repulse" } }, 
        modes: { push: { quantity: 4 }, repulse: { distance: 100, duration: 0.4 } } },
        particles: { color: { value: "#0d6efd" }, links: { color: "#0d6efd", distance: 150, enable: true, opacity: 0.3, width: 1 },
          collisions: { enable: true }, move: { enable: true, speed: 2, outModes: { default: "bounce" } },
          number: { value: 60, density: { enable: true, area: 800 } }, opacity: { value: 0.5 }, shape: { type: "circle" }, size: { value: { min:1,max:5 } } },
        detectRetina: true
      }} style={{ position: "absolute", top:0, left:0, width:"100%", height:"100%", zIndex:0 }}/>

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark text-light fixed-top shadow py-3">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="#hero" style={{ fontSize:"28px" }}>Next Vision</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"><span className="navbar-toggler-icon"></span></button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto fw-bold gap-3">
              <li className="nav-item"><a href="#hero" className="nav-link">Home</a></li>
              <li className="nav-item"><a href="#about" className="nav-link">About</a></li>
              <li className="nav-item"><a href="#services" className="nav-link">Services</a></li>
              <li className="nav-item"><a href="#projects" className="nav-link">Projects</a></li>
              <li className="nav-item"><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <section id="hero" className="d-flex align-items-center justify-content-center text-center" style={{ height:"100vh", position:"relative", zIndex:1 }}>
        <div data-aos="fade-up">
          <h1 className="display-3 text-primary fw-bold">Welcome to Next Vision 🚀</h1>
          <p className="lead mb-4 text-light">We craft modern, creative and professional digital solutions.</p>
          <a href="#contact" className="btn btn-lg btn-primary shadow" style={{ padding:"12px 25px" }}>Get in Touch</a>
        </div>
      </section>

      <section id="services" className="py-5 bg-black" style={{ position:"relative", zIndex:1 }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-5">Our Services</h2>
          <div className="row g-4">
            {services.length > 0 ? services.map((s,i) => (
              <div className="col-md-4" key={i} data-aos="zoom-in" data-aos-delay={i*200}>
                <div className="p-4 bg-dark rounded shadow">
                  {s.icon==="FaRocket" && <FaRocket className="me-2"/>}
                  {s.icon==="FaCogs" && <FaCogs className="me-2"/>}
                  {s.icon==="FaProjectDiagram" && <FaProjectDiagram className="me-2"/>}
                  <h4>{s.title}</h4>
                  <p>{s.description}</p>
                </div>
              </div>
            )) : <p className="text-light">There are no services now</p>}
          </div>
        </div>
      </section>

      <section id="projects" className="py-5 container" style={{ position:"relative", zIndex:1 }}>
        <h2 className="fw-bold text-center mb-5">Our Projects</h2>
        <div className="row g-4">
          {projects.length > 0 ? projects.map((p,i)=>(
            <div className="col-md-4" key={i} data-aos="fade-up" data-aos-delay={i*200}>
              <div className="card bg-dark text-light shadow">
                <img src={p.image} className="card-img-top" alt={p.title}/>
                <div className="card-body">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="card-text">{p.description}</p>
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-success mt-1">Demo</a>}
                </div>
              </div>
            </div>
          )) : <p className="text-center text-light">There are no projects now</p>}
        </div>
      </section>

      <section id="contact" className="py-5 bg-dark" style={{ position:"relative", zIndex:1 }}>
        <div className="container">
          <h2 className="fw-bold mb-4 text-center text-primary">Contact Us</h2>
          <form onSubmit={handleContactSubmit} className="row g-3 justify-content-center">
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Name" value={contactForm.name} 
                     onChange={e=>setContactForm({...contactForm, name:e.target.value})} required/>
            </div>
            <div className="col-md-4">
              <input type="email" className="form-control" placeholder="Email" value={contactForm.email} 
                     onChange={e=>setContactForm({...contactForm, email:e.target.value})} required/>
            </div>
            <div className="col-8">
              <textarea className="form-control" placeholder="Message" value={contactForm.message} 
                        onChange={e=>setContactForm({...contactForm, message:e.target.value})} rows={5} required/>
            </div>
            <div className="col-2">
              <button type="submit" className="btn btn-primary w-100">Send</button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default AppMain;
