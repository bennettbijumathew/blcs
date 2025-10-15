 
 

import app from "./app.ts";

const port = process.env.PORT ?? '3001';

app.listen(port);

console.info(`Listening to http://localhost:${port}`);
