import { profile } from "@/data/content";

// Serves the CV from Google Drive under this site's own URL (/resume),
// so the download always gets a clean file name.
// If Drive doesn't return a PDF (e.g. sharing turned off), we fall back to the Drive viewer.

// Run on each request (not at build time); the CDN caches the result for an hour.
export const dynamic = "force-dynamic";

export async function GET() {
  const id = profile.resumeDriveId;
  const viewUrl = `https://drive.google.com/file/d/${id}/view`;

  try {
    const res = await fetch(`https://drive.google.com/uc?export=download&id=${id}`, {
      next: { revalidate: 3600 },
    });
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.includes("pdf")) {
      return Response.redirect(viewUrl, 302);
    }
    return new Response(res.body, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${profile.resumeFileName}"`,
        "Cache-Control": "public, max-age=0, s-maxage=3600",
      },
    });
  } catch {
    return Response.redirect(viewUrl, 302);
  }
}
