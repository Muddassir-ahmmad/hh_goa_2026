import { useRef, useState } from "react";
import heic2any from "heic2any";
import "./App.css";
import { generateBuilderCard } from "./utils/generateBuilderCard";

const CLOUDINARY_CLOUD_NAME = "i5mpyns7";
const CLOUDINARY_UPLOAD_PRESET = "hh_goa_2026";

function App() {
  const fileInputRef = useRef(null);

  const [step, setStep] = useState("upload");

  const [originalImage, setOriginalImage] = useState(null);

  const [isDragging, setIsDragging] = useState(false);

  const [isProcessingImage, setIsProcessingImage] =
    useState(false);

  // ==========================================
  // FORM
  // ==========================================

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [stack, setStack] = useState("");

  // ==========================================
  // RESULT
  // ==========================================

  const [generatedImage, setGeneratedImage] =
    useState(null);

  const [uploadedImageUrl, setUploadedImageUrl] =
    useState("");

  const [builderNumber, setBuilderNumber] =
    useState("");

  const [isGenerating, setIsGenerating] =
    useState(false);

  const [isUploading, setIsUploading] =
    useState(false);

  const [copied, setCopied] = useState(false);

  // ==========================================
  // UNIQUE BUILDER NUMBER
  // ==========================================

  const createBuilderNumber = () => {
    const storageKey =
      "hh_goa_builder_numbers";

    let usedNumbers = [];

    try {
      const saved =
        localStorage.getItem(storageKey);

      if (saved) {
        usedNumbers = JSON.parse(saved);
      }
    } catch {
      usedNumbers = [];
    }

    let number;

    do {
      number = Math.floor(
        1000 + Math.random() * 9000
      ).toString();
    } while (usedNumbers.includes(number));

    usedNumbers.push(number);

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(usedNumbers)
      );
    } catch {}

    return number;
  };

  // ==========================================
  // OPEN FILE PICKER
  // ==========================================

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  // ==========================================
  // HANDLE FILE
  // ==========================================

  const handleFile = async (file) => {
    if (!file) return;

    const valid =
      [
        "image/jpeg",
        "image/png",
        "image/heic",
        "image/heif",
      ].includes(file.type) ||
      /\.(jpg|jpeg|png|heic|heif)$/i.test(
        file.name
      );

    if (!valid) {
      alert(
        "Please upload JPG, PNG or HEIC."
      );
      return;
    }

    try {
      setIsProcessingImage(true);

      let imageBlob = file;

      const isHEIC =
        file.type === "image/heic" ||
        file.type === "image/heif" ||
        /\.(heic|heif)$/i.test(
          file.name
        );

      // Convert HEIC → JPEG
      if (isHEIC) {
        const converted =
          await heic2any({
            blob: file,
            toType: "image/jpeg",
            quality: 0.95,
          });

        imageBlob = Array.isArray(
          converted
        )
          ? converted[0]
          : converted;
      }

      const imageURL =
        URL.createObjectURL(
          imageBlob
        );

      if (originalImage) {
        URL.revokeObjectURL(
          originalImage
        );
      }

      setOriginalImage(imageURL);

      // Go directly to details.
      // NO CROP SCREEN.
      setStep("details");
    } catch (error) {
      console.error(error);

      alert(
        "Could not process this image."
      );
    } finally {
      setIsProcessingImage(false);
    }
  };

  // ==========================================
  // INPUT
  // ==========================================

  const handleFileInput = (event) => {
    const file =
      event.target.files?.[0];

    handleFile(file);
  };

  // ==========================================
  // DROP
  // ==========================================

  const handleDrop = (event) => {
    event.preventDefault();

    setIsDragging(false);

    const file =
      event.dataTransfer.files?.[0];

    handleFile(file);
  };

  const handleDragOver = (event) => {
    event.preventDefault();

    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // ==========================================
  // CLOUDINARY
  // ==========================================

  const uploadToCloudinary = async (
    blob,
    number
  ) => {
    const uploadURL =
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

    const formData = new FormData();

    formData.append(
      "file",
      blob
    );

    formData.append(
      "upload_preset",
      CLOUDINARY_UPLOAD_PRESET
    );

    formData.append(
      "folder",
      "hh-goa-2026"
    );

    formData.append(
      "public_id",
      `builder-${number}`
    );

    const response =
      await fetch(
        uploadURL,
        {
          method: "POST",
          body: formData,
        }
      );

    if (!response.ok) {
      throw new Error(
        "Cloudinary upload failed"
      );
    }

    const data =
      await response.json();

    if (!data.secure_url) {
      throw new Error(
        "Cloudinary URL missing"
      );
    }

    return data.secure_url;
  };

  // ==========================================
  // BUILDER TITLE
  // ==========================================

  const generateBuilderTitle = () => {
    const r = role.toLowerCase();
    const s = stack.toLowerCase();

    if (
      r.includes("ai") ||
      r.includes("machine learning") ||
      r.includes("ml") ||
      s.includes("python") ||
      s.includes("tensorflow") ||
      s.includes("pytorch")
    ) {
      return "THE MODEL WHISPERER";
    }

    if (
      r.includes("blockchain") ||
      r.includes("crypto") ||
      r.includes("web3") ||
      s.includes("solidity") ||
      s.includes("ethereum")
    ) {
      return "THE CHAIN BUILDER";
    }

    if (
      r.includes("cyber") ||
      r.includes("security") ||
      s.includes("kali") ||
      s.includes("burp")
    ) {
      return "THE PROTOCOL GUARDIAN";
    }

    if (
      r.includes("full stack") ||
      r.includes("fullstack")
    ) {
      return "THE PRODUCT SHIPPER";
    }

    if (
      r.includes("frontend") ||
      r.includes("front-end") ||
      r.includes("ui") ||
      r.includes("web developer") ||
      s.includes("react") ||
      s.includes("vue") ||
      s.includes("angular")
    ) {
      return "THE INTERFACE ALCHEMIST";
    }

    if (
      r.includes("backend") ||
      r.includes("back-end") ||
      r.includes("server") ||
      s.includes("node") ||
      s.includes("express")
    ) {
      return "THE SYSTEMS ARCHITECT";
    }

    if (
      r.includes("mobile") ||
      r.includes("android") ||
      r.includes("ios") ||
      s.includes("flutter") ||
      s.includes("react native")
    ) {
      return "THE MOBILE SHIPPER";
    }

    if (
      r.includes("designer") ||
      r.includes("design") ||
      r.includes("ux")
    ) {
      return "THE EXPERIENCE ALCHEMIST";
    }

    return "THE SHIP-IT BUILDER";
  };

  // ==========================================
  // GENERATE
  // ==========================================

  const generateCard = async () => {
    if (!name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!role.trim()) {
      alert("Please enter your role.");
      return;
    }

    if (!stack.trim()) {
      alert("Please enter your stack.");
      return;
    }

    if (!originalImage) {
      alert("Please upload a photo.");
      return;
    }

    try {
      setIsGenerating(true);

      const number =
        createBuilderNumber();

      const builderTitle =
        generateBuilderTitle();

      /*
       * The generator receives the ORIGINAL
       * image.
       *
       * It handles portrait / landscape /
       * square automatically.
       */

      const blob =
        await generateBuilderCard({
          image: originalImage,
          name: name.trim(),
          role: role.trim(),
          stack: stack.trim(),
          builderTitle,
          builderNumber: number,
        });

      if (!blob) {
        throw new Error(
          "Card generation failed."
        );
      }

      const localURL =
        URL.createObjectURL(blob);

      if (generatedImage) {
        URL.revokeObjectURL(
          generatedImage
        );
      }

      setGeneratedImage(localURL);
      setBuilderNumber(number);

      // Upload
      setIsUploading(true);

      try {
        const cloudinaryURL =
          await uploadToCloudinary(
            blob,
            number
          );

        setUploadedImageUrl(
          cloudinaryURL
        );
      } catch (error) {
        console.error(error);

        alert(
          "Card generated, but Cloudinary upload failed."
        );
      } finally {
        setIsUploading(false);
      }

      setStep("result");
    } catch (error) {
      console.error(error);

      alert(
        "Could not generate Builder ID."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  // ==========================================
  // SHARE PAGE
  // ==========================================

  const getSharePageUrl = () => {
    if (!uploadedImageUrl) {
      return "";
    }

    const params =
      new URLSearchParams();

    params.set(
      "image",
      uploadedImageUrl
    );

    params.set(
      "id",
      builderNumber
    );

    return `${window.location.origin}/api/share?${params.toString()}`;
  };

  // ==========================================
  // SHARE X
  // ==========================================

  const shareToX = () => {
    if (
      isUploading ||
      !uploadedImageUrl
    ) {
      alert(
        "Please wait until the card is ready."
      );

      return;
    }

    const sharePage =
      getSharePageUrl();

    const text =
      `Building from Goa starts with showing up.

Here's my Hacker House Goa 2026 Builder ID #${builderNumber}.

See you where builders ship.

#FrameInGoa #HackerHouseGoa

${sharePage}`;

    const url =
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        text
      )}`;

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ==========================================
  // DOWNLOAD
  // ==========================================

  const downloadImage = () => {
    if (!generatedImage) return;

    const link =
      document.createElement("a");

    link.href =
      generatedImage;

    link.download =
      `hh-goa-2026-${builderNumber}.png`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  // ==========================================
  // COPY
  // ==========================================

  const copyCaption = async () => {
    const sharePage =
      getSharePageUrl();

    const text =
      `Building from Goa starts with showing up.

Here's my Hacker House Goa 2026 Builder ID #${builderNumber}.

See you where builders ship.

#FrameInGoa #HackerHouseGoa

${sharePage}`;

    try {
      await navigator.clipboard.writeText(
        text
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  };

  // ==========================================
  // RESET
  // ==========================================

  const startOver = () => {
    if (originalImage) {
      URL.revokeObjectURL(
        originalImage
      );
    }

    if (
      generatedImage &&
      generatedImage.startsWith("blob:")
    ) {
      URL.revokeObjectURL(
        generatedImage
      );
    }

    setOriginalImage(null);
    setGeneratedImage(null);
    setUploadedImageUrl("");

    setBuilderNumber("");

    setName("");
    setRole("");
    setStack("");

    setStep("upload");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ==========================================
  // UPLOAD SCREEN
  // ==========================================

  if (step === "upload") {
    return (
      <main className="app">

        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>

        <nav className="navbar">

          <div className="brand">

            <span className="brand-mark">
              HH
            </span>

            <span>
              GOA 2026
            </span>

          </div>

          <div className="nav-status">

            <span className="status-dot"></span>

            OPEN TRIAL

          </div>

        </nav>

        <section className="hero">

          <div className="hero-content">

            <div className="eyebrow">
              HACKER HOUSE GOA · 2026
            </div>

            <h1>
              BUILD YOUR
              <span> BUILDER ID.</span>
            </h1>

            <p className="hero-description">
              Turn your photo into a
              digital builder identity.
              Create it. Own it. Ship it.
            </p>

            <div
              className={`upload-box ${
                isDragging
                  ? "dragging"
                  : ""
              }`}
              onClick={
                openFilePicker
              }
              onDrop={
                handleDrop
              }
              onDragOver={
                handleDragOver
              }
              onDragLeave={
                handleDragLeave
              }
            >

              <input
                ref={
                  fileInputRef
                }
                type="file"
                accept=".jpg,.jpeg,.png,.heic,.heif,image/jpeg,image/png"
                onChange={
                  handleFileInput
                }
                hidden
              />

              <div className="upload-icon">
                +
              </div>

              <h2>
                {isProcessingImage
                  ? "PROCESSING..."
                  : "Upload your photo"}
              </h2>

              <p>
                Drag & drop or click
                to browse
              </p>

              <span className="file-types">
                JPG · PNG · HEIC · HEIF
              </span>

            </div>

            <div className="trust-row">

              <div>
                <span>01</span>
                Upload
              </div>

              <div>
                <span>02</span>
                Details
              </div>

              <div>
                <span>03</span>
                Ship
              </div>

            </div>

          </div>

          <div className="hero-side">

            <div className="side-card">

              <div className="side-card-top">

                <span>
                  BUILDER
                </span>

                <span>
                  247
                </span>

              </div>

              <div className="fake-photo">

                <div className="fake-photo-circle"></div>

                <div className="fake-photo-text">
                  YOUR
                  <br />
                  IDENTITY
                </div>

              </div>

              <div className="fake-card-info">

                <strong>
                  BUILDER
                </strong>

                <span>
                  HH GOA 2026
                </span>

              </div>

            </div>

          </div>

        </section>

        <footer>

          <span>
            AI × CRYPTO × BUILD
          </span>

          <span>
            GOA · INDIA
          </span>

          <span>
            #FrameInGoa
          </span>

        </footer>

      </main>
    );
  }

  // ==========================================
  // DETAILS SCREEN
  // ==========================================

  if (step === "details") {
    return (
      <main className="app">

        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>

        <nav className="navbar">

          <div className="brand">

            <span className="brand-mark">
              HH
            </span>

            <span>
              GOA 2026
            </span>

          </div>

          <div className="nav-status">
            STEP 02 / 03
          </div>

        </nav>

        <section className="details-section">

          <div className="details-container">

            <div className="details-heading">

              <div className="eyebrow">
                STEP 02 · BUILDER DETAILS
              </div>

              <h2>
                TELL US
                <span> WHO BUILDS.</span>
              </h2>

              <p>
                Your original photo will be
                automatically fitted into the
                Builder ID frame.
              </p>

            </div>

            <div className="details-layout">

              <div className="details-photo">

                <img
                  src={
                    originalImage
                  }
                  alt="Uploaded builder"
                />

                <div className="photo-label">
                  ORIGINAL PHOTO
                </div>

              </div>

              <div className="details-form">

                <div className="form-group">

                  <label>
                    NAME
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Mudassir Ahmad"
                    value={
                      name
                    }
                    onChange={(e) =>
                      setName(
                        e.target.value
                      )
                    }
                  />

                </div>

                <div className="form-group">

                  <label>
                    ROLE
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Software Engineer"
                    value={
                      role
                    }
                    onChange={(e) =>
                      setRole(
                        e.target.value
                      )
                    }
                  />

                </div>

                <div className="form-group">

                  <label>
                    STACK
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Java · React · Node"
                    value={
                      stack
                    }
                    onChange={(e) =>
                      setStack(
                        e.target.value
                      )
                    }
                  />

                </div>

                <div className="title-preview">

                  <span>
                    YOUR BUILDER TITLE
                  </span>

                  <strong>
                    {
                      generateBuilderTitle()
                    }
                  </strong>

                </div>

                <button
                  className="generate-button"
                  onClick={
                    generateCard
                  }
                  disabled={
                    isGenerating ||
                    isUploading
                  }
                >

                  {isGenerating
                    ? "GENERATING..."
                    : isUploading
                    ? "UPLOADING..."
                    : "GENERATE BUILDER ID"}

                  <span>
                    →
                  </span>

                </button>

                <button
                  className="secondary-button"
                  onClick={
                    startOver
                  }
                  style={{
                    width: "100%",
                    marginTop: "12px",
                  }}
                >
                  ← CHANGE PHOTO
                </button>

              </div>

            </div>

          </div>

        </section>

        <footer>

          <span>
            AI × CRYPTO × BUILD
          </span>

          <span>
            GOA · INDIA
          </span>

          <span>
            #FrameInGoa
          </span>

        </footer>

      </main>
    );
  }

  // ==========================================
  // RESULT SCREEN
  // ==========================================

  return (
    <main className="app">

      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <nav className="navbar">

        <div className="brand">

          <span className="brand-mark">
            HH
          </span>

          <span>
            GOA 2026
          </span>

        </div>

        <div className="nav-status">

          BUILDER #
          {builderNumber}

        </div>

      </nav>

      <section className="result-section">

        <div className="result-heading">

          <div className="eyebrow">
            YOUR BUILDER ID ·{" "}
            {builderNumber}
          </div>

          <h2>
            READY TO
            <span> SHIP.</span>
          </h2>

          <p>
            Your Builder ID is ready
            for the world.
          </p>

        </div>

        <div className="generated-preview">

          {generatedImage && (
            <img
              src={
                generatedImage
              }
              alt="HH Goa 2026 Builder ID"
              className="generated-result-image"
            />
          )}

        </div>

        <div
          style={{
            marginTop: "15px",
            fontSize: "11px",
            letterSpacing: "1px",
            color:
              uploadedImageUrl
                ? "#76ff72"
                : "#777",
          }}
        >

          {isUploading
            ? "UPLOADING CARD..."
            : uploadedImageUrl
            ? "✓ CARD READY FOR X"
            : "CARD SAVED LOCALLY"}

        </div>

        <div className="result-actions">

          <button
            className="download-button"
            onClick={
              downloadImage
            }
          >
            DOWNLOAD PNG
          </button>

          <button
            className="share-button"
            onClick={
              shareToX
            }
            disabled={
              isUploading ||
              !uploadedImageUrl
            }
          >
            {isUploading
              ? "UPLOADING..."
              : "SHARE TO X"}
          </button>

        </div>

        <div className="share-caption-box">

          <div className="caption-header">

            <span>
              X POST
            </span>

            <button
              onClick={
                copyCaption
              }
            >
              {copied
                ? "COPIED"
                : "COPY"}
            </button>

          </div>

          <p>
            Building from Goa
            starts with showing up.

            <br />
            <br />

            Here's my Hacker House
            Goa 2026 Builder ID #
            {builderNumber}.

            <br />
            <br />

            See you where builders
            ship.

            <br />
            <br />

            #FrameInGoa
            #HackerHouseGoa
          </p>

        </div>

        <div className="secondary-actions">

          <button
            className="secondary-button"
            onClick={() =>
              setStep("details")
            }
          >
            ← EDIT DETAILS
          </button>

          <button
            className="secondary-button"
            onClick={
              startOver
            }
          >
            CREATE ANOTHER
          </button>

        </div>

      </section>

      <footer>

        <span>
          AI × CRYPTO × BUILD
        </span>

        <span>
          GOA · INDIA
        </span>

        <span>
          #FrameInGoa
        </span>

      </footer>

    </main>
  );
}

export default App;