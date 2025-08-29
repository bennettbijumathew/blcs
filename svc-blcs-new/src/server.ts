/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */

import app from "./app.js";

const port = process.env.PORT ?? '3000';

app.listen(port);

console.info(`Listening to http://localhost:${port}`);
