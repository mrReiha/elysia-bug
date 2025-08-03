import { Elysia } from 'elysia';

export const another = new Elysia({ prefix: '/test' })
	.onError(({ error, code }) => {
		console.error( 'before' );
	})
	.get( '', ({ status }) => {
		throw status( 401, 'Unauthorized' )
	})
	// .onError(({ error, code }) => {
	// 	console.error( 'after' );
	// });