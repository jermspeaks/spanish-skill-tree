import { marked } from "marked";
import type { LessonPayload } from "../../../shared/graph";
import { Checkpoint } from "./Checkpoint";
import { SpeakButton } from "../speak/SpeakButton";

const KIND_LABEL: Record<string, string> = {
  grammar: "grammar",
  conjugation: "conjugation",
  "vocab-theme": "vocab theme",
  idiom: "idiom",
};

export function LessonPage({ lesson }: { lesson: LessonPayload }) {
  // The page header already shows the title; drop the lesson's own H1.
  const body = lesson.body.replace(/^#\s+[^\n]+\n+/, "");
  const html = marked.parse(body, { async: false });
  return (
    <article className="lesson">
      <a href="#/" className="back">
        ← home
      </a>
      <header>
        <span className={`kind kind--${lesson.kind}`}>
          {KIND_LABEL[lesson.kind] ?? lesson.kind}
        </span>
        <h1>{lesson.title}</h1>
        <p className="summary">{lesson.summary}</p>
      </header>
      <div className="lesson-body" dangerouslySetInnerHTML={{ __html: html }} />

      {lesson.examples.length > 0 && (
        <section className="examples">
          <h2>Examples</h2>
          <ul>
            {lesson.examples.map((ex) => (
              <li key={ex.es}>
                <span className="es">{ex.es}</span>
                <SpeakButton text={ex.es} />
                <span className="en">{ex.en}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {lesson.vocab.length > 0 && (
        <section className="vocab">
          <h2>New vocabulary</h2>
          <table>
            <thead>
              <tr>
                <th>Spanish</th>
                <th>English</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              {lesson.vocab.map((v) => (
                <tr key={v.term}>
                  <td className="term">
                    {v.term}
                    <SpeakButton text={v.term} title="listen to the word" />
                  </td>
                  <td>{v.translation}</td>
                  <td className="example">{v.exampleSentence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {lesson.status !== "mastered" && (
        <Checkpoint conceptId={lesson.id} />
      )}
      {lesson.status === "mastered" && (
        <p className="mastered-note">★ Mastered — this node is gold on the star path.</p>
      )}
    </article>
  );
}
