import { Elysia } from "elysia";
import { another } from "./another";

const app = new Elysia()
	.use( another )
	.get("/", ({ status }) => { throw status( 401, 'Unauthorized' ) })
	.listen( 3000 );

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`
);
