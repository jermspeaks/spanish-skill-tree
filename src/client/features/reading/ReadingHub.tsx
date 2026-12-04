import { useState } from "react";
import { ReadingSession } from "./ReadingSession";
import { ReadersLibrary } from "./ReadersLibrary";
import { ReaderView } from "./ReaderView";

/**
 * Reading hub: "drill" (sentence practice over the known dictionary) and
 * "readers" (graded-reader library + in-app chapter reader). Path comes
 * from the hash — "#/reading", "#/reading/readers", "#/reading/readers/<id>".
 */
export function ReadingHub({ path }: { path: string }) {
  const storyMatch = /^\/readers\/([a-z0-9-]+)/.exec(path);
  const storyId = storyMatch?.[1] ?? null;
  const [tab, setTab] = useState<"drill" | "readers">(path.startsWith("/readers") ? "readers" : "drill");

  if (storyId) return <ReaderView storyId={storyId} />;

  return (
    <div className="reading-hub">
      <div className="hub-tabs">
        <button
          className={`hub-tab ${tab === "drill" ? "hub-tab--active" : ""}`}
          onClick={() => setTab("drill")}
        >
          drill
        </button>
        <button
          className={`hub-tab ${tab === "readers" ? "hub-tab--active" : ""}`}
          onClick={() => setTab("readers")}
        >
          graded readers
        </button>
      </div>
      {tab === "drill" ? <ReadingSession /> : <ReadersLibrary />}
    </div>
  );
}
