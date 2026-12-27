require("dotenv").config();
const pool = require("../connection/sqlConnection");
const createSlug = require("../utils/createSlug");

async function backfillNewsSlugs() {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const [articles] = await connection.execute(
            "SELECT uuid, titre FROM news WHERE slug IS NULL OR slug = '' FOR UPDATE"
        );

        for (const article of articles) {
            const slug = createSlug(article.titre, article.uuid);

            await connection.execute(
                "UPDATE news SET slug = ? WHERE uuid = ? AND (slug IS NULL OR slug = '')",
                [slug, article.uuid]
            );
        }

        await connection.commit();
        console.log(`${articles.length} slug(s) généré(s).`);
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

backfillNewsSlugs()
    .catch(error => {
        console.error("Migration des slugs :", error);
        process.exitCode = 1;
    })
    .finally(() => pool.end());
