import { app } from "./src/app";
import { envConfig } from "./src/configs/env.config";
import { connectDb } from "./src/db/dbConfig";

try {
  await connectDb();
} catch (err) {
  console.log("FAILED TO START DB: \n", err);
  process.exit(1);
}

app.listen(envConfig.PORT, (err) => {
  if (err) {
    console.error("Error when starting the application ❌: ", err);
  }
  console.log(`Server started on http://127.0.0.1:${envConfig.PORT} ✅`);
})

