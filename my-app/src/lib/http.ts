import { ZodError } from "zod";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Handler = (req: Request, ctx: any) => Promise<Response>;

export const handle =
  (fn: Handler): Handler =>
  async (req, ctx) => {
    try {
      return await fn(req, ctx);
    } catch (e: any) {
      if (e instanceof HttpError)
        return Response.json({ error: e.message }, { status: e.status });
      if (e instanceof ZodError)
        return Response.json(
          { error: "Validation failed", issues: e.issues },
          { status: 400 },
        );
      if (e?.code === 11000)
        return Response.json({ error: "Already exists" }, { status: 409 });
      console.error(e);
      return Response.json({ error: "Internal server error" }, { status: 500 });
    }
  };
