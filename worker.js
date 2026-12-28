// Does a game's jobs beside the page. It keeps nothing between two of them.
import { Instance, runJob } from './game.js';
let instance;
onmessage = ({ data }) => {
  if (data.module) { instance = new Instance(data.module); return; }
  try { const result = runJob(instance, data.job); postMessage({ result }, [result.buffer]); } catch (e) { postMessage({ error: e.message }); }
};
