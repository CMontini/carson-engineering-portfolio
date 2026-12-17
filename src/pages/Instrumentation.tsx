import SiteShell from "../components/SiteShell";
import { CaseStudyBackLink } from "../components/CaseStudyNavigation";
import SectionTitle from "../components/SectionTitle";

const aeroSections = [
  { label: "01 / CONTEXT", title: "The engineering problem", body: "The SAE Aero team needed a way to examine the electrical demands of a twin-motor propulsion system under test. I was the sole developer of the data acquisition project, building the measurement and software path for reviewing bench data. The mechanical bench and propulsion hardware were team work." },
  { label: "02 / MEASUREMENT", title: "From electrical signals to useful values", body: "One telemetry iteration used an Arduino Uno R3 to read battery voltage and a WCS1600 current sensor, then calculate electrical power from voltage and monitored current. Current scope depends on where the sensor is installed: a sensor on the common supply measures the common feed, while a sensor on one branch measures that branch." },
  { label: "03 / TRANSPORT", title: "A reliable path into LabVIEW", body: "The reference implementation transmitted newline-delimited seven-value CSV records at 115200 baud, approximately every 100 ms. A Python serial-to-TCP bridge checked field count and finite values before forwarding the records to LabVIEW. This also addressed the Windows 11 ARM / NI-VISA compatibility problem encountered in the development environment." },
  { label: "04 / DATA QUALITY", title: "Calibration and channel status", body: "The sample code averages analog readings and uses a zero-current reference and a voltage calibration relationship. In this iteration the individual motor-current and RPM fields were placeholders, not measurements; an optional load-cell interface was not included in the standard seven-field record. Those channels require their own integration and validation." },
];
const tuneSections = [
  { label: "01 / THE PROBLEM", title: "Control and condition monitoring", body: "For our ENGR 3350 final project, Vibe Dynamics combined motor control with sensor acquisition. The goal was to observe how a motor behaves as its operating conditions change, using speed, electrical, temperature, and vibration information in a common interface." },
  { label: "02 / MY CONTRIBUTION", title: "LabVIEW structures and interface", body: "My responsibilities included LabVIEW programming, interface structures, and LED development. The software work explored an event-driven user interface, command queues, supervisory states, fault indicators, and a distinction between stopping the motor and exiting the application." },
  { label: "03 / HARDWARE", title: "A compact motor test system", body: "The selected platform used one Arduino Uno R3, a 6 V GA25-370 geared DC motor with a Hall encoder, an L298N H-bridge, and a regulated bench supply. The sensor plan included voltage, current, temperature, and three-axis acceleration. The encoder provides speed feedback; the other sensors describe electrical and mechanical behavior." },
  { label: "04 / COMMUNICATIONS", title: "Working around a platform constraint", body: "The host was a MacBook Pro running Windows 11 ARM through Parallels. Because the NI serial stack presented compatibility problems, the design used a Python TCP-to-serial bridge between the Arduino and LabVIEW. Work included parsing newline-terminated messages, preserving partial reads, and recovering from empty-read timeouts." },
  { label: "05 / SCOPE", title: "From ambitious design to a practical demo", body: "The broader concept included PID tuning, a digital twin, vibration RMS and FFT analysis, and data logging. The final build was simplified to prioritize displaying sensor data. Screens and diagrams shown here document the development process; they do not by themselves establish that every planned feature was validated." },
];
export default function Instrumentation({ kind }: { kind: "aero" | "autotune" }) {
  const aero = kind === "aero";
  const sections = aero ? aeroSections : tuneSections;
  return <SiteShell><main className="case-study-page project-detail">
    <CaseStudyBackLink to="/projects" label="Engineering Work" />
    <section className="project-hero detail-hero"><div className="project-hero-copy">
      <p className="eyebrow">{aero ? "SAE Aero · Propulsion data acquisition" : "Vibe Dynamics · ENGR 3350"}</p>
      <h1>{aero ? "SAE Aero Data Acquisition" : "AutoTune X / VibeGuard"}</h1>
      <p className="project-subtitle">{aero ? "Turning propulsion bench signals into data the aircraft team can use." : "Connecting motor control, embedded sensing, and a LabVIEW interface."}</p>
      <div className="fact-row">{aero ? <><span><b>My role</b>Sole data acquisition developer</span><span><b>Platform</b>Arduino Uno R3 · Python · LabVIEW</span><span><b>Application</b>Twin-motor test bench</span></> : <><span><b>My focus</b>LabVIEW programming · structures · LEDs</span><span><b>Platform</b>Arduino Uno R3 · LabVIEW · Python</span><span><b>Team</b>Vibe Dynamics</span></>}</div>
    </div><figure className="detail-figure detail-hero-figure"><img src={aero ? "/project-media/bench-photo.webp" : "/project-media/autotune-panel.webp"} alt={aero ? "SAE Aero twin-motor test bench in the lab" : "AutoTune X measurements front panel during development"} /><figcaption>{aero ? "The team’s propulsion test bench. Data acquisition was my individual development responsibility." : "AutoTune X measurements front panel during development; displayed zeros are interface values."}</figcaption></figure></section>
    <section className="section pad-section case-section"><SectionTitle eyebrow="Project breakdown" title={aero ? "A measurement path from bench to screen" : "Inside the system"} text={aero ? "Instrumentation, communications, and data interpretation for the team’s propulsion tests." : "A look at the hardware, software architecture, and practical constraints behind the project."} />
      <div className="detail-sections">{sections.map(s => <article key={s.label}><span>{s.label}</span><div><h3>{s.title}</h3><p>{s.body}</p></div></article>)}</div>
    </section>
    <section className="section pad-section soft-section case-section"><SectionTitle eyebrow="Project documentation" title={aero ? "Bench hardware and layout" : "LabVIEW development views"} text={aero ? "A physical test setup and its CAD model from the team’s design presentation." : "Front-panel and block-diagram screenshots captured during development."}/>
      <div className="detail-gallery">{(aero ? [
        ["/project-media/bench-photo.webp","SAE Aero propulsion test bench in the laboratory","The physical twin-motor test bench, shown in the team’s presentation."],
        ["/project-media/bench-cad.webp","CAD model of the twin-motor test stand","Team CAD model of the propulsion bench and equipment layout."]
      ] : [
        ["/project-media/autotune-panel.webp","AutoTune X measurements front panel","Measurements front panel showing planned and configured channels."],
        ["/project-media/autotune-block.webp","LabVIEW block diagram for AutoTune X","A LabVIEW block-diagram view from the development process."]
      ]).map(([src,alt,caption]) => <figure className="detail-figure" key={src}><a href={src} target="_blank" rel="noreferrer"><img src={src} alt={alt} loading="lazy" /></a><figcaption>{caption} <a href={src} target="_blank" rel="noreferrer">Open full image ↗</a></figcaption></figure>)}</div>
    </section>
    <section className="section pad-section case-section"><SectionTitle eyebrow="Engineering takeaways" title={aero ? "What the data can—and cannot—say" : "What this project taught me"} />
      <div className="constraint-grid">{(aero ? [
        ["SIGNAL CHAIN","Know the measurement boundary","A current reading describes the conductor passing through the sensor; location matters when interpreting power."],
        ["CALIBRATION","Establish a reference","Sensor offset, voltage scaling, and consistent sample timing directly affect the quality of the displayed values."],
        ["INTEGRATION","Preserve the protocol","A fixed record format and explicit placeholders keep the receiving interface aligned while channels are developed."]
      ] : [
        ["CONTROLS","Separate intent from feedback","A target speed and a measured speed have different roles; encoder data lets a controller compare them."],
        ["ARCHITECTURE","Keep the interface responsive","Events, commands, and communication benefit from clear ownership and predictable Stop behavior."],
        ["MEASUREMENT","Validate before diagnosing","Vibration spectra and digital-twin residuals require reliable sampling and a baseline before drawing conclusions."]
      ]).map(([tag,title,body]) => <article key={tag}><span>{tag}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
  </main></SiteShell>;
}
