import { cloths } from "../lib/kanga.ts";
import { skyGradient } from "../lib/sky.ts";
import Kanga from "./kanga";

export default function NotFound() {
  return (
    <main className="lost" style={{ background: skyGradient(50) }}>
      <div className="wrap">
        <h1>Nothing Is Hanging Here</h1>
        <p>This page does not exist, or it has moved.</p>
        <a className="button" href="/">
          Go to the Home Page
        </a>
        <Kanga cloth={cloths.technology} id="lost" width={720} height={300} />
      </div>
    </main>
  );
}
