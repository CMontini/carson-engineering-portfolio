import SiteShell from "../components/SiteShell";
import { CaseStudyBackLink } from "../components/CaseStudyNavigation";
import SectionTitle from "../components/SectionTitle";

export default function Instrumentation({ kind }: { kind: "aero" | "autotune" }) {
  const aero = kind === "aero";
  return <SiteShell><main className="case-study-page">
    <CaseStudyBackLink to="/projects" label="Engineering Work" />
    <section className="project-hero"><div className="project-hero-copy">
      <p className="eyebrow">{aero ? "SAE Aero · Data acquisition" : "Vibe Dynamics · ENGR 3350"}</p>
      <h1>{aero ? "SAE Aero Data Acquisition" : "AutoTune X / VibeGuard"}</h1>
      <p className="project-subtitle">{aero ? "Connecting aircraft test data to engineering decisions." : "A motor control and condition-monitoring project combining embedded hardware with a LabVIEW interface."}</p>
      <div className="fact-row">{aero ? <><span><b>Role</b>Sole developer</span><span><b>Application</b>SAE Aero data acquisition</span><span><b>Context</b>Aircraft engineering</span></> : <><span><b>My focus</b>LabVIEW structures · coding · LED development</span><span><b>Controller</b>Arduino Uno R3</span><span><b>Team</b>Vibe Dynamics</span></>}</div>
    </div></section>
    <section className="section pad-section two-col-story case-intro"><div><p className="eyebrow">The engineering problem</p><h2>{aero ? "Bring aircraft test data into view." : "Bring motor measurements into one system."}</h2></div>
      <div className="story-copy">{aero ? <><p>I was the sole developer of the SAE Aero data acquisition project, creating a system to support the team’s aircraft engineering and testing work.</p><p>The project connects measurement and data collection with the engineering decisions involved in developing the aircraft.</p></> : <><p>AutoTune X and VibeGuard were developed as an ENGR 3350 team project around a 6 V geared motor, an Arduino Uno R3, an L298N driver, and a LabVIEW interface. My work centered on LabVIEW structures, programming, and LED development.</p><p>The project brought together motor speed, electrical, temperature, and vibration measurements. Control tuning, a digital twin, and vibration analysis were part of the broader design; the final demonstration was simplified to emphasize sensor data.</p></>}</div>
    </section>
    <section className="section pad-section soft-section case-section"><SectionTitle eyebrow="System overview" title={aero ? "From sensors to design decisions" : "Connected subsystems"} text={aero ? "The data acquisition project supports measurement and testing for the aircraft." : "Hardware, communications, and the interface work together to make measurements visible."} />
      <div className="constraint-grid">{(aero ? [
        ["01", "Development", "Sole developer of the SAE Aero data acquisition project."],
        ["02", "Data acquisition", "Collecting measurements to support engineering work."],
        ["03", "Evaluation", "Using test data to inform aircraft development."]
      ] : [
        ["01", "Motor and drive", "A 6 V geared DC motor with encoder, controlled through an L298N driver."],
        ["02", "Sensors", "Speed, electrical, temperature, and vibration measurements support monitoring."],
        ["03", "LabVIEW interface", "Arduino measurements reach the interface through a Python TCP bridge."]
      ]).map(([n,t,d]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>
  </main></SiteShell>;
}
