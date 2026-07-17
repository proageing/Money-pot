import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

// Issues short-lived client upload tokens for contribution photos (see
// contribute-form.tsx). Anyone can request one — same trust boundary as the
// contribution itself, which also needs no auth — but content type/size are
// constrained server-side below.
export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;

  const jsonResponse = await handleUpload({
    body,
    request,
    onBeforeGenerateToken: async () => ({
      allowedContentTypes: ["image/jpeg", "image/png", "image/webp"],
      maximumSizeInBytes: 8 * 1024 * 1024,
      addRandomSuffix: true,
    }),
  });

  return NextResponse.json(jsonResponse);
}
