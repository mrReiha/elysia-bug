import { Elysia, t } from 'elysia';

export const another = new Elysia({ prefix: '/test' })
	.macro({
		some: {
			resolve: () => {
				return {
					__token: '123'
				}
			},
			beforeHandle: ({
				__token
			}) => {
				console.log( '__token', __token );
			}
		}
	})
	.get( '/some', () => 'Hello', {
		some: true
	})