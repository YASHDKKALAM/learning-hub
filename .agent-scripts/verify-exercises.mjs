// Purpose: verify prepareSqlTrack uses live exercises (user: missing practice questions)
import { prepareSqlTrack } from "../js/hub/sql-track-bundle.js";
import { exercises } from "../js/data/sql-practice-exercises.js";

const sql = prepareSqlTrack();
console.log("module count:", exercises.length);
console.log("has fund-01:", exercises.some((e) => e.id === "fund-01-select"));
console.log("json includes fund-01:", sql.exercisesJson.includes("fund-01-select"));
console.log("json bytes:", sql.exercisesJson.length);