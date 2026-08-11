const loadImage = (src) => {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => {
      resolve(image);
    };

    image.onerror = () => {
      reject(
        new Error(
          "Could not load builder photo."
        )
      );
    };

    image.src = src;
  });
};

// ==========================================
// DRAW TEXT
// ==========================================

const drawText = (
  ctx,
  text,
  x,
  y,
  options = {}
) => {
  const {
    font = "400 20px Arial",
    color = "#ffffff",
    align = "left",
    baseline = "alphabetic",
  } = options;

  ctx.save();

  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;

  ctx.fillText(
    text,
    x,
    y
  );

  ctx.restore();
};

// ==========================================
// DRAW LINE
// ==========================================

const drawLine = (
  ctx,
  x1,
  y1,
  x2,
  y2,
  color = "#333333",
  width = 1
) => {
  ctx.save();

  ctx.strokeStyle = color;
  ctx.lineWidth = width;

  ctx.beginPath();

  ctx.moveTo(
    x1,
    y1
  );

  ctx.lineTo(
    x2,
    y2
  );

  ctx.stroke();

  ctx.restore();
};

// ==========================================
// DRAW PHOTO PERFECTLY
// ==========================================

const drawCoverImage = (
  ctx,
  image,
  x,
  y,
  width,
  height
) => {
  const imageWidth =
    image.naturalWidth ||
    image.width;

  const imageHeight =
    image.naturalHeight ||
    image.height;

  if (
    !imageWidth ||
    !imageHeight
  ) {
    return;
  }

  /*
   * This is the key.
   *
   * We calculate the scale required
   * to completely fill the target box.
   */

  const scale = Math.max(
    width / imageWidth,
    height / imageHeight
  );

  const scaledWidth =
    imageWidth * scale;

  const scaledHeight =
    imageHeight * scale;

  /*
   * Center the image.
   */

  const offsetX =
    x +
    (width -
      scaledWidth) /
      2;

  const offsetY =
    y +
    (height -
      scaledHeight) /
      2;

  /*
   * Clip EXACTLY to the photo box.
   *
   * This prevents ANYTHING from appearing
   * outside the photo area.
   */

  ctx.save();

  ctx.beginPath();

  ctx.rect(
    x,
    y,
    width,
    height
  );

  ctx.clip();

  /*
   * Draw the image.
   *
   * No black bars.
   * No white bars.
   * No distortion.
   */

  ctx.drawImage(
    image,
    offsetX,
    offsetY,
    scaledWidth,
    scaledHeight
  );

  ctx.restore();
};

// ==========================================
// MAIN CARD GENERATOR
// ==========================================

export async function generateBuilderCard({
  image,
  name,
  role,
  stack,
  builderTitle,
  builderNumber,
}) {
  const photo =
    await loadImage(image);

  /*
   * FINAL IMAGE
   *
   * 1080 × 1350
   *
   * This matches your current
   * Builder ID design.
   */

  const canvas =
    document.createElement(
      "canvas"
    );

  canvas.width = 1080;
  canvas.height = 1350;

  const ctx =
    canvas.getContext(
      "2d"
    );

  // ========================================
  // BACKGROUND
  // ========================================

  ctx.fillStyle =
    "#080808";

  ctx.fillRect(
    0,
    0,
    1080,
    1350
  );

  // ========================================
  // SUBTLE GRID
  // ========================================

  ctx.save();

  ctx.strokeStyle =
    "rgba(255,255,255,0.035)";

  ctx.lineWidth = 1;

  for (
    let x = 35;
    x < 1080;
    x += 60
  ) {
    ctx.beginPath();

    ctx.moveTo(
      x,
      0
    );

    ctx.lineTo(
      x,
      1350
    );

    ctx.stroke();
  }

  for (
    let y = 0;
    y < 1350;
    y += 60
  ) {
    ctx.beginPath();

    ctx.moveTo(
      0,
      y
    );

    ctx.lineTo(
      1080,
      y
    );

    ctx.stroke();
  }

  ctx.restore();

  // ========================================
  // ORANGE GLOW
  // ========================================

  const glow =
    ctx.createRadialGradient(
      150,
      170,
      0,
      150,
      170,
      400
    );

  glow.addColorStop(
    0,
    "rgba(255,100,20,0.18)"
  );

  glow.addColorStop(
    1,
    "rgba(255,100,20,0)"
  );

  ctx.fillStyle =
    glow;

  ctx.fillRect(
    0,
    0,
    1080,
    500
  );

  // ========================================
  // OUTER BORDER
  // ========================================

  ctx.strokeStyle =
    "#303030";

  ctx.lineWidth = 2;

  ctx.strokeRect(
    35,
    35,
    1010,
    1280
  );

  // ========================================
  // ORANGE CORNERS
  // ========================================

  ctx.strokeStyle =
    "#ff7217";

  ctx.lineWidth = 5;

  // top left
  ctx.beginPath();

  ctx.moveTo(
    35,
    100
  );

  ctx.lineTo(
    35,
    35
  );

  ctx.lineTo(
    100,
    35
  );

  ctx.stroke();

  // top right
  ctx.beginPath();

  ctx.moveTo(
    980,
    35
  );

  ctx.lineTo(
    1045,
    35
  );

  ctx.lineTo(
    1045,
    100
  );

  ctx.stroke();

  // bottom left
  ctx.beginPath();

  ctx.moveTo(
    35,
    1250
  );

  ctx.lineTo(
    35,
    1315
  );

  ctx.lineTo(
    100,
    1315
  );

  ctx.stroke();

  // bottom right
  ctx.beginPath();

  ctx.moveTo(
    980,
    1315
  );

  ctx.lineTo(
    1045,
    1315
  );

  ctx.lineTo(
    1045,
    1250
  );

  ctx.stroke();

  // ========================================
  // HEADER
  // ========================================

  drawText(
    ctx,
    "HH GOA 2026",
    75,
    91,
    {
      font:
        "800 30px Arial",
      color:
        "#ffffff",
    }
  );

  drawText(
    ctx,
    "HACKER HOUSE",
    75,
    116,
    {
      font:
        "700 16px Arial",
      color:
        "#777777",
    }
  );

  drawText(
    ctx,
    "BUILDER",
    1005,
    84,
    {
      font:
        "700 14px Arial",
      color:
        "#777777",
      align:
        "right",
    }
  );

  drawText(
    ctx,
    builderNumber,
    1005,
    112,
    {
      font:
        "800 24px Arial",
      color:
        "#ffffff",
      align:
        "right",
    }
  );

  // ========================================
  // PHOTO AREA
  // ========================================

  /*
   * EXACT photo position.
   *
   * x = 75
   * y = 154
   * width = 930
   * height = 600
   */

  const photoX = 75;
  const photoY = 154;
  const photoWidth = 930;
  const photoHeight = 600;

  /*
   * IMPORTANT:
   *
   * drawCoverImage automatically crops
   * portrait / landscape / square photos
   * so that the ENTIRE 930×600 box is filled.
   */

  drawCoverImage(
    ctx,
    photo,
    photoX,
    photoY,
    photoWidth,
    photoHeight
  );

  // ========================================
  // PHOTO BORDER
  // ========================================

  ctx.strokeStyle =
    "#3a3a3a";

  ctx.lineWidth = 2;

  ctx.strokeRect(
    photoX,
    photoY,
    photoWidth,
    photoHeight
  );

  // ========================================
  // BUILDER LABEL
  // ========================================

  ctx.fillStyle =
    "#ff7217";

  ctx.fillRect(
    95,
    175,
    8,
    36
  );

  drawText(
    ctx,
    "BUILDER",
    120,
    199,
    {
      font:
        "800 16px Arial",
      color:
        "#ffffff",
    }
  );

  // ========================================
  // NAME
  // ========================================

  const safeName =
    name
      .toUpperCase()
      .slice(0, 24);

  drawText(
    ctx,
    safeName,
    75,
    830,
    {
      font:
        "900 56px Arial",
      color:
        "#ffffff",
    }
  );

  // ========================================
  // ROLE
  // ========================================

  drawText(
    ctx,
    role
      .toUpperCase()
      .slice(0, 32),
    75,
    870,
    {
      font:
        "800 20px Arial",
      color:
        "#ff7217",
    }
  );

  // ========================================
  // LINE
  // ========================================

  drawLine(
    ctx,
    75,
    905,
    1005,
    905,
    "#333333",
    1
  );

  // ========================================
  // STACK LABEL
  // ========================================

  drawText(
    ctx,
    "STACK",
    75,
    949,
    {
      font:
        "700 14px Arial",
      color:
        "#666666",
    }
  );

  // ========================================
  // STACK
  // ========================================

  drawText(
    ctx,
    stack
      .slice(0, 45),
    75,
    985,
    {
      font:
        "400 24px Arial",
      color:
        "#ffffff",
    }
  );

  // ========================================
  // BUILDER TITLE
  // ========================================

  drawText(
    ctx,
    "BUILDER TITLE",
    75,
    1068,
    {
      font:
        "700 14px Arial",
      color:
        "#666666",
    }
  );

  drawText(
    ctx,
    builderTitle,
    75,
    1112,
    {
      font:
        "900 32px Arial",
      color:
        "#ff7217",
    }
  );

  // ========================================
  // BOTTOM LINE
  // ========================================

  drawLine(
    ctx,
    75,
    1180,
    1005,
    1180,
    "#333333",
    1
  );

  // ========================================
  // FOOTER LEFT
  // ========================================

  drawText(
    ctx,
    "AI × CRYPTO × BUILD",
    75,
    1220,
    {
      font:
        "700 13px Arial",
      color:
        "#555555",
    }
  );

  drawText(
    ctx,
    "BUILT FOR HACKER HOUSE GOA 2026",
    75,
    1254,
    {
      font:
        "400 10px Arial",
      color:
        "#333333",
    }
  );

  // ========================================
  // FOOTER RIGHT
  // ========================================

  drawText(
    ctx,
    "GOA · INDIA",
    1005,
    1220,
    {
      font:
        "700 13px Arial",
      color:
        "#555555",
      align:
        "right",
    }
  );

  drawText(
    ctx,
    "#FRAMEINGOA",
    1005,
    1254,
    {
      font:
        "800 13px Arial",
      color:
        "#ff7217",
      align:
        "right",
    }
  );

  // ========================================
  // EXPORT PNG
  // ========================================

  return new Promise(
    (resolve) => {
      canvas.toBlob(
        (blob) => {
          resolve(blob);
        },
        "image/png",
        1
      );
    }
  );
}