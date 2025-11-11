import { Liveblocks } from "@liveblocks/node";
import { NextRequest } from "next/server";

const liveblocks = new Liveblocks({
  secret: process.env.LIVEBLOCKS_SECRET_KEY!,
});

export async function POST(req: NextRequest) {
  const user = {
    id: "user-1",
    info: { name: "Anonymous", color: "bg-brand-500" },
  };
  const session = liveblocks.prepareSession(user.id, { userInfo: user.info });
  session.allow("*", session.FULL_ACCESS);
  const { status, body } = await session.authorize();
  return new Response(body, { status });
}
