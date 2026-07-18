export interface Env{

}

export default {
	async fetch(request: Request, env: Env, ctx:ExecutionContext): Promise<Response> {
		return new Response("adios mf2");
	},
} satisfies ExportedHandler<Env>;
