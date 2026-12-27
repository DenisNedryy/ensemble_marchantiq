export default function robots() {
    const SITE_URL = (
        process.env.SITE_URL ||
        "http://127.0.0.1:3000"
    ).replace(/\/$/, "");

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: [
                    "/admin/",
                    "/auth",
                    "/recherche"
                ]
            }
        ],
        sitemap: `${SITE_URL}/sitemap.xml`
    };
}