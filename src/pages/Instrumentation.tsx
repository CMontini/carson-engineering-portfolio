import SiteShell from "../components/SiteShell";
import { CaseStudyBackLink } from "../components/CaseStudyNavigation";
import SectionTitle from "../components/SectionTitle";

export default function Instrumentation({ kind }: { kind: "aero" | "autotune" }) {
  const aero = kind === "aero";
  return <SiteShell><main className="case-study-page">
    <CaseStudyBackLink to="/projects" label="Engineering Work" />
    <section className="project-hero"><div className="project-hero-copy">
      <p className="eyebrow">{aero ? "SAE Aero · Propulsion testing" : "Vibe Dynamics · ENGR 3350"}</p>
      <h1>{aero ? "SAE Aero Data Acquisition" : "AutoTune X / VibeGuard"}</h1>
      <p className="project-subtitle">{aero ? "Connecting propulsion test measurements to aircraft design decisions." : "A motor control and condition-monitoring project combining embedded hardware with a LabVIEW interface."}</p>
      <div className="fact-row">{aero ? <><span><b>Application</b>Electric propulsion test bench</span><span><b>Measurements</b>Thrust · current · voltage · RPM</span><span><b>Context</b>SAE Aero team project</span></> : <><span><b>My focus</b>LabVIEW structures · coding · LED development</span><span><b>Controller</b>Arduino Uno R3</span><span><b>Team</b>Vibe Dynamics</span></>}</div>
    </div></section>
    <section className="section pad-section two-col-story case-intro"><div><p className="eyebrow">The engineering problem</p><h2>{aero ? "Measure the propulsion system as a whole." : "Bring motor measurements into one system."}</h2></div>
      <div className="story-copy">{aero ? <><p>The SAE Aero team’s instrumented propulsion bench was designed to characterize motor and propeller combinations for a twin-electric aircraft. Individual thrust and current, bus voltage, rotational speed, and time provide a basis for comparing configurations and electrical demand.</p><p>This is team-level test-bench context; individual ownership and measured results are not attributed here.</p></> : <><p>AutoTune X and VibeGuard were developed as an ENGR 3350 team project around a 6 V geared motor, an Arduino Uno R3, an L298N driver, and a LabVIEW interface. My work centered on LabVIEW structures, programming, and LED development.</p><p>The project brought together motor speed, electrical, temperature, and vibration measurements. Control tuning, a digital twin, and vibration analysis were part of the broader design; the final demonstration was simplified to emphasize sensor data.</p></>}</div>
    </section>
    <section className="section pad-section soft-section case-section"><SectionTitle eyebrow="System overview" title={aero ? "From sensors to design decisions" : "Connected subsystems"} text={aero ? "The bench supports repeatable comparisons of propulsion configurations." : "Hardware, communications, and the interface work together to make measurements visible."} />
      <div className="constraint-grid">{(aero ? [
        ["01", "Propulsion", "Twin-motor test configuration representing the aircraft’s electrical architecture."],
        ["02", "Instrumentation", "Measurements include thrust, current, voltage, rotational speed, and time."],
        ["03", "Evaluation", "Compare motor and propeller combinations and assess power demands."]
      ] : [
        ["01", "Motor and drive", "A 6 V geared DC motor with encoder, controlled through an L298N driver."],
        ["02", "Sensors", "Speed, electrical, temperature, and vibration measurements support monitoring."],
        ["03", "LabVIEW interface", "Arduino measurements reach the interface through a Python TCP bridge."]
      ]).map(([n,t,d]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>
  </main></SiteShell>;
}
