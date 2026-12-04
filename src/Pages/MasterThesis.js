import { useEffect } from "react";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const REPORT_URL = "https://urn.kb.se/resolve?urn=urn:nbn:se:kth:diva-379093";
const GITHUB_URL = "https://github.com/Kristinah/The-Role-of-Color-Contrast/";

const IMG = {
  hero: "/Portfolio_page/XProject-Tree-Scene.jpg",
  cues: "/Portfolio_page/thesis-fig1-2-cues.gif",
  accuracy: "/Portfolio_page/thesis-fig4b-accuracy-completion.png",
  time: "/Portfolio_page/thesis-fig4a-time.png",
};
const COLORTONES = {
  blue: "bg-blue-400 text-gray-900",
  yellow: "bg-yellow-400 text-gray-900",
  red: "bg-red-400 text-gray-900",
};

function Figure({ src, alt, caption }) {
  return (
    <figure className="my-6">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.parentElement.style.display = "none";
        }}
        className="w-full rounded-lg shadow-xl bg-thesis-card"
      />
      {caption && (
        <figcaption className="mt-2 text-sm text-thesis-text text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl sm:text-3xl font-medium title-font text-thesis-accent mb-3">
        {title}
      </h2>
      <div className="leading-relaxed flex flex-col gap-3">{children}</div>
    </section>
  );
}


function Stat({ value, label, tone }) {
  return (
    <div className={`${COLORTONES[tone]} rounded-lg shadow-xl p-4 text-center`}>
      <div className="text-3xl sm:text-4xl font-medium">{value}</div>
      <div className="text-sm mt-1">{label}</div>
    </div>
  );
}

function ButtonLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block text-center bg-thesis-accent text-white px-4 py-2 rounded hover:bg-thesis-accentHover"
    >
      {children}
    </a>
  );
}

export default function MasterThesis() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="text-thesis-text bg-thesis-bg body-font">

     <header className="bg-background sticky top-0 z-10 backdrop-filter backdrop-blur-lg bg-opacity-70"> 
        <div className="container mx-auto max-w-3xl px-4 sm:px-5 py-3">
          <a
            href="#/"
            className="group inline-flex items-center gap-2 text-thesis-text hover:text-thesis-accent focus-visible:text-thesis-accent transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            Back to portfolio
          </a>
        </div>
      </header>
      <article className="container mx-auto px-4 sm:px-5 py-10 sm:py-20 max-w-3xl">

        {/* ---------- Summary ---------- */}
        <header className="mt-6">
          <h1 className="text-3xl sm:text-4xl font-medium title-font text-thesis-accent mb-2">
            Designing Effective and Engaging Visual Cues for Attention Guidance
            in VR: the Role of Color Contrast
          </h1>
          <p className="text-sm text-thesis-text mb-4">
            Master's thesis, KTH Royal Institute of Technology, 2026.
          </p>
          <p className="mb-4">
            I built a VR environment and ran a controlled study with 20 participants to find
            out how color and opacity of visual hints (cues), such as glowing highlights
            or particles, affect how quickly and accurately people find things and whether strong cues
            break the feeling of "being there".
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-6 text-sm">
            <div><dt className="font-semibold">Tools</dt><dd>Unity, Meta Quest 2, Python</dd></div>
            <div><dt className="font-semibold">Method</dt><dd>Within-subjects user study, 20 participants, 12 rounds each</dd></div>
            <div><dt className="font-semibold">Analysis</dt><dd>Repeated-measures ANOVA, Tukey HSD post-hoc, thematic analysis</dd></div>
            <div><dt className="font-semibold">Role</dt><dd>Developer and researcher</dd></div>
          </dl>

          <div className="border-l-4 border-thesis-accent pl-4 mb-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-thesis-accent mb-1">
              Main finding
            </p>
            <p className="text-lg sm:text-xl leading-relaxed">
              The color itself matters less than how much the cue stands out from its surroundings. Clear, high-contrast cues made people faster and more accurate, and they did not make the experience feel less real.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <Stat tone="blue" value="85%" label="correct with blue highlights" />
            <Stat tone="yellow" value="83%" label="correct with yellow highlights" />
            <Stat tone="red" value="34%" label="correct with red highlights" />
          </div>

          <Figure
            src={IMG.hero}
            alt="The virtual apple tree used in the study"
            caption="The test scene: find the apple with the cue."
          />

          <div className="flex flex-wrap gap-3">
            <ButtonLink href={REPORT_URL}>Read the full report here</ButtonLink>
            <ButtonLink href={GITHUB_URL}>Code on GitHub</ButtonLink>
          </div>
        </header>

        <Section title="Problem and background">
          <p>
            Virtual reality environments are getting more detailed, so users often need help
            finding what matters. To do that designers can use glows, particles or arrows. Consideration has to be given to the visibility of these cues. A
            cue that is too subtle could get missed. One that is too loud can feel fake and break immersion.
          </p>
          <p>
            Little previous research had looked into how color, cue type and opacity affect how well people perform and how present they feel in the environment. My thesis addresses this gap.
          </p>
        </Section>

        <Section title="Research questions">
          <ol className="list-decimal pl-5 flex flex-col gap-1">
            <li>How does cue color, varying in perceptual contrast with the environment, influence users
            ability to complete tasks efficiently and accurately in a visual search task?</li>
            <li>How do different combinations of cue type, color and opacity impact users sense of presence?</li>
            <li>How do users perceive different cue designs in terms of realism, visibility and user experience?</li>
          </ol>
        </Section>

        <Section title="Method">
          <p>
            Participants stood in a virtual forest in front of an apple tree
            with 12 apples, some hidden behind leaves or far away. One randomly selected apple at
            a time carried the cue. They had 5 seconds to point at it with the controller and pull the trigger to score a hit. Ten targets made one round and after each round the next condition began. </p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><b>Conditions:</b> 2 cue types (highlight, particles) × 3 colors (red, yellow, blue) × 2 opacity levels = 12 rounds per person, in random order.</li>
            <li><b>Participants:</b> 20 people aged 18–45 (9 women, 11 men), recruited through KTH courses, Meetup, Discord and posters on campus and in student housing. No previous VR experience was needed.</li>
            <li><b>Data:</b> completion time and number of errors, a short presence questionnaire inside VR after each round, a comparison questionnaire afterwards, and optional semi-structured interview.</li>
            <li><b>Preparation:</b> two pilot studies shaped cue and task design. </li>
            </ul>
            <Figure
            src={IMG.cues}
            alt="Highlight and particle cues in red, yellow and blue"
            caption="The two cue types in three colors with two opacity levels."
          />
        </Section>

        <Section title="Why these colors">
          <p>
            Red and yellow come from earlier research on visual attention,
            where both are known to stand out. I added blue because it
            contrasts strongly with the green forest and the red apples. It also presented something else, an unnatural color for an apple. I wondered whether
            that would make the cue feel out of place and lower the sense of presence.
          </p>
          <p>
          It did not. Several participants mentioned that it felt out of place, but it didn't lower their sense of presence. In fact, it performed just as well as the yellow and red cues.
          </p>
        </Section>

        <Section title="How the design changed after pilot-testing">
          <p>
            I started with four opacity levels (25%, 50%, 75% and 100%).
            In the first pilot, testers found that 25% was too faint to notice and got
            frustrated, while 50% and 75% didn't give much difference in completion time and error rates. I decided to keep 50%
            and 100% for the main study, which gave a clear difference in
            visibility and kept the session short.
          </p>
          <p>
            After the second pilot-study I adjusted how long each cue stayed active,
            ending at 5 seconds before it moved to another apple. I also built
            the familiarization room, a simple virtual room where participants
            can practice the controls before the real task.
          </p>
        </Section>

        <Section title="Analysis">
          <p>
            I compared time, accuracy and presence across conditions with
            repeated-measures ANOVA and post-hoc Tukey HSD tests. Interviews and open answers were
            analyzed with thematic analysis to find recurring themes. The
            analysis was done in Python (pandas, statsmodels).
          </p>
          <Figure
            src={IMG.accuracy}
            alt="Accuracy and completion time by cue color and type."
            caption="Accuracy and completion time by cue color and type."
          />
        </Section>

        <Section title="Results">
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Blue and yellow cues were found about 9 seconds faster per round than red (roughly 34 s vs 43 s).</li>
            <li>Red highlights were correct only 34% of the time, against 85% for blue and 83% for yellow.</li>
           < li>Red is usually considered very eye-catching, yet it performed worst: the red cue blended into the red apples it was meant to mark.</li>
            <li>Blue looked out of place in a forest, but it did not lower participants' sense of presence, and it was among the best performers.</li>
            <li>When cues were hard to see, some participants simply gave up and waited for the round to end.</li>
          </ul>
          <blockquote className="border-l-4 border-thesis-accent pl-4 italic mt-2">
            "I don't really care about how realistic it is. The target for me
            was to shoot the apple. Whatever makes it easier was good, whatever
            makes it harder was bad."
            <span className="block not-italic text-sm text-thesis-text mt-1">Participant</span>
          </blockquote>
        </Section>

        <Section title="What it means for design">
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li><b>Design for contrast against the surroundings, not for a "good" color.</b> Consider the context in which the cue will be used. The same cue can be very visible in one scene and vanish in another.</li>
            <li><b>Favor clarity over subtlety</b> for goal-driven tasks. Faint cues led to frustration and participants giving up.</li>
            <li><b>Function can outweigh realism.</b> Stylized cues did not reduce presence, since players accept glowing markers as part of a game world.</li>
          </ol>
        </Section>

        {/* ---------- Concluding notes ---------- */}
        <Section title="What I learned">
          <p>
            Running a study end to end: turning a vague question into a
            testable design, piloting, working with real participants, and
            turning numbers and quotes into concrete design advice.
          </p>
        </Section>

        <Section title="Technical notes">
          <p>
            Written in C# and built in Unity 2022.3 with the Meta XR SDK and free assets from the Unity Asset
            Store. The source code is on GitHub.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <ButtonLink href={GITHUB_URL}>Code on GitHub</ButtonLink>
            <ButtonLink href={REPORT_URL}>Read the full report</ButtonLink>
          </div>
        </Section>
      </article>
    </main>
  );
}