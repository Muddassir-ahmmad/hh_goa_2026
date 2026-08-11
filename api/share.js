function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export default function handler(req, res) {
  const image =
    typeof req.query.image === "string"
      ? req.query.image
      : "";

  const builderId =
    typeof req.query.id === "string"
      ? req.query.id
      : "BUILDER";

  if (!image) {
    res.status(400).send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>HH Goa 2026 Builder</title>
        </head>
        <body>
          <h1>Builder card not found.</h1>
        </body>
      </html>
    `);

    return;
  }

  const safeImage =
    escapeHtml(image);

  const safeBuilderId =
    escapeHtml(builderId);

  const title =
    `HH Goa 2026 · Builder ${safeBuilderId}`;

  const description =
    `Hacker House Goa 2026 Builder ID · #FrameInGoa`;

  res.setHeader(
    "Content-Type",
    "text/html; charset=utf-8"
  );

  res.setHeader(
    "Cache-Control",
    "public, max-age=31536000, immutable"
  );

  res.status(200).send(`
    <!DOCTYPE html>

    <html lang="en">

      <head>

        <meta charset="UTF-8" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />

        <title>
          ${escapeHtml(title)}
        </title>

        <meta
          name="description"
          content="${escapeHtml(description)}"
        />

        <!-- OPEN GRAPH -->

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:title"
          content="${escapeHtml(title)}"
        />

        <meta
          property="og:description"
          content="${escapeHtml(description)}"
        />

        <meta
          property="og:image"
          content="${safeImage}"
        />

        <meta
          property="og:image:width"
          content="1080"
        />

        <meta
          property="og:image:height"
          content="1350"
        />

        <meta
          property="og:image:alt"
          content="HH Goa 2026 Builder ID ${safeBuilderId}"
        />

        <!-- TWITTER / X CARD -->

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content="${escapeHtml(title)}"
        />

        <meta
          name="twitter:description"
          content="${escapeHtml(description)}"
        />

        <meta
          name="twitter:image"
          content="${safeImage}"
        />

        <meta
          name="twitter:image:alt"
          content="HH Goa 2026 Builder ID ${safeBuilderId}"
        />

        <style>

          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #080808;
            color: white;
            font-family:
              Arial,
              Helvetica,
              sans-serif;
          }

          .container {
            width: min(900px, 92%);
            text-align: center;
            padding: 40px 20px;
          }

          img {
            width: min(500px, 100%);
            height: auto;
            display: block;
            margin: 0 auto 30px;
            border: 1px solid #333;
          }

          h1 {
            margin: 0 0 12px;
            font-size: 22px;
          }

          p {
            margin: 0;
            color: #777;
            font-size: 13px;
          }

          .orange {
            color: #ff7a18;
          }

        </style>

      </head>

      <body>

        <main class="container">

          <img
            src="${safeImage}"
            alt="HH Goa 2026 Builder ID ${safeBuilderId}"
          />

          <h1>
            HH Goa 2026
            <span class="orange">
              · BUILDER ${safeBuilderId}
            </span>
          </h1>

          <p>
            #FrameInGoa
          </p>

        </main>

      </body>

    </html>
  `);
}