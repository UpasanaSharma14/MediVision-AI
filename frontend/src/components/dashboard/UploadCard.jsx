import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud,
  Image as ImageIcon,
  X,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  FileImage,
  Loader2,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import { analyzeXray } from "../../services/predictionService";
import HealthQuote from "./HealthQuote";

import { useNotifications } from "../../context/NotificationsContext";

// inside UploadCard...
function UploadCard({
  setResult,
  loading,
  setLoading,
  selectedFile,
  setSelectedFile,
  preview,
  setPreview
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const { addNotification } = useNotifications();

  const inputRef = useRef(null);

  const MAX_FILE_SIZE = 10 * 1024 * 1024;

  const validateFile = (file) => {
    if (!file) return false;

    const validTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
    ];

    if (!validTypes.includes(file.type)) {
      setError("Please upload a PNG, JPG, or JPEG image.");
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Image size must be less than 10 MB.");
      return false;
    }

    setError("");
    return true;
  };

  const handleFile = (file) => {
    if (!validateFile(file)) return;

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    const imageUrl = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreview(imageUrl);
    setResult(null);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      handleFile(file);
    }

    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) {
      handleFile(file);
    }
  };

  const removeFile = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError("");
  };

  async function handleAnalyze() {
    if (!selectedFile || loading) return;

    try {
      setError("");
      setLoading(true);

      const response = await analyzeXray(selectedFile);

      setResult(response);
      addNotification(
        "Scan Complete",
        `AI Diagnosis: ${response.prediction}. Confidence: ${Number(response.confidence).toFixed(1)}%.`,
        "info"
      );
    } catch (error) {
      console.error(error);
      setError(
        "Analysis failed. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="
        relative
        overflow-hidden
        rounded-[2rem]
        border border-slate-200
        bg-white
        p-6 sm:p-8
        shadow-[0_20px_60px_-25px_rgba(15,23,42,0.15)]
        dark:border-slate-700
        dark:bg-slate-900
      "
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative">

        {/* Header */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-semibold text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300">
              <Sparkles size={14} />
              AI X-RAY ANALYSIS
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Upload Chest X-ray
            </h2>

            <p className="mt-2 max-w-xl text-sm sm:text-base leading-relaxed text-slate-500 dark:text-slate-300">
              Upload a chest X-ray and let MediVision AI analyze it
              for pneumonia detection.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
            <ShieldCheck size={16} />
            Secure Analysis
          </div>
        </div>

        {/* Upload Area */}
        <AnimatePresence mode="wait">

          {!preview ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div
                onDragEnter={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                }}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={`
                  group
                  relative
                  cursor-pointer
                  overflow-hidden
                  rounded-[1.75rem]
                  border-2
                  border-dashed
                  p-8 sm:p-12
                  text-center
                  transition-all
                  duration-300
                  ${
                    isDragging
                      ? `
                        scale-[1.01]
                        border-cyan-500
                        bg-cyan-50
                        shadow-[0_0_40px_rgba(6,182,212,0.18)]
                        dark:bg-cyan-950/30
                      `
                      : `
                        border-slate-200
                        bg-slate-50/70
                        hover:border-cyan-400
                        hover:bg-cyan-50/50
                        dark:border-slate-700
                        dark:bg-slate-800/60
                        dark:hover:border-cyan-500
                        dark:hover:bg-slate-800
                      `
                  }
                `}
              >

                {/* Glow */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative">

                  {/* Upload Icon */}
                  <motion.div
                    animate={
                      isDragging
                        ? { y: -8, scale: 1.08 }
                        : { y: 0, scale: 1 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 15,
                    }}
                    className="
                      mx-auto
                      flex
                      h-20
                      w-20
                      items-center
                      justify-center
                      rounded-3xl
                      bg-gradient-to-br
                      from-cyan-500
                      to-blue-600
                      text-white
                      shadow-xl
                      shadow-cyan-500/20
                    "
                  >
                    <UploadCloud size={38} />
                  </motion.div>

                  <h3 className="mt-7 text-xl font-bold text-slate-900 dark:text-white">
                    {isDragging
                      ? "Drop your X-ray here"
                      : "Drag & Drop your X-ray"}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    or click anywhere to browse your files
                  </p>

                  {/* Browse Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      inputRef.current?.click();
                    }}
                    className="
                      mt-7
                      inline-flex
                      items-center
                      gap-2
                      rounded-xl
                      bg-slate-900
                      px-6
                      py-3
                      font-semibold
                      text-white
                      shadow-lg
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:bg-cyan-600
                      hover:shadow-cyan-500/20
                      dark:bg-white
                      dark:text-slate-900
                      dark:hover:bg-cyan-400
                    "
                  >
                    <FileImage size={18} />
                    Browse Files
                    <ArrowRight size={17} />
                  </button>

                  <input
                    ref={inputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    className="hidden"
                    onChange={handleFileChange}
                  />

                  {/* File info */}
                  <div className="mt-7 flex flex-wrap justify-center gap-2">
                    {["PNG", "JPG", "JPEG"].map((type) => (
                      <span
                        key={type}
                        className="
                          rounded-lg
                          border border-slate-200
                          bg-white
                          px-3
                          py-1.5
                          text-xs
                          font-medium
                          text-slate-500
                          dark:border-slate-700
                          dark:bg-slate-900
                          dark:text-slate-400
                        "
                      >
                        {type}
                      </span>
                    ))}

                    <span
                      className="
                        rounded-lg
                        border border-slate-200
                        bg-white
                        px-3
                        py-1.5
                        text-xs
                        font-medium
                        text-slate-500
                        dark:border-slate-700
                        dark:bg-slate-900
                        dark:text-slate-400
                      "
                    >
                      Max 10 MB
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (

            /* Preview */
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="grid gap-6 lg:grid-cols-[1fr_280px]"
            >

              {/* Image */}
              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[1.75rem]
                  border
                  border-slate-200
                  bg-slate-950
                  p-3
                  shadow-inner
                  dark:border-slate-700
                "
              >
                <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl bg-slate-900">

                  <img
                    src={preview}
                    alt="Chest X-ray preview"
                    className="
                      max-h-[420px]
                      max-w-full
                      rounded-xl
                      object-contain
                      transition-transform
                      duration-500
                      hover:scale-[1.02]
                    "
                  />

                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                    <CheckCircle2
                      size={14}
                      className="text-emerald-400"
                    />
                    Image Ready
                  </div>

                  <button
                    type="button"
                    onClick={removeFile}
                    className="
                      absolute
                      right-4
                      top-4
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      bg-black/60
                      text-white
                      backdrop-blur-md
                      transition
                      hover:bg-red-500
                    "
                    title="Remove image"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* File Information */}
              <div
                className="
                  flex
                  flex-col
                  rounded-[1.75rem]
                  border
                  border-slate-200
                  bg-slate-50
                  p-6
                  dark:border-slate-700
                  dark:bg-slate-800/70
                "
              >

                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600 dark:bg-cyan-950/50 dark:text-cyan-400">
                    <ImageIcon size={23} />
                  </div>

                  <h3 className="font-bold text-slate-900 dark:text-white">
                    X-ray Selected
                  </h3>

                  <p className="mt-1 break-all text-sm text-slate-500 dark:text-slate-400">
                    {selectedFile?.name}
                  </p>
                </div>

                <div className="my-6 h-px bg-slate-200 dark:bg-slate-700" />

                <div className="space-y-4">

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-500">
                      File size
                    </span>

                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {(selectedFile?.size / (1024 * 1024)).toFixed(2)} MB
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-500">
                      Format
                    </span>

                    <span className="font-semibold uppercase text-slate-800 dark:text-slate-200">
                      {selectedFile?.type?.split("/")[1]}
                    </span>
                  </div>

                </div>

                {/* Analyze */}
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="
                    mt-auto
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-gradient-to-r
                    from-cyan-500
                    to-blue-600
                    px-5
                    py-3.5
                    font-bold
                    text-white
                    shadow-lg
                    shadow-cyan-500/20
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:shadow-xl
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={20}
                        className="animate-spin"
                      />
                      Analyzing X-ray...
                    </>
                  ) : (
                    <>
                      <Sparkles size={19} />
                      Analyze with AI
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

                {!loading && (
                  <button
                    type="button"
                    onClick={removeFile}
                    className="
                      mt-3
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-white
                      py-3
                      text-sm
                      font-semibold
                      text-slate-600
                      transition
                      hover:border-red-200
                      hover:bg-red-50
                      hover:text-red-600
                      dark:border-slate-700
                      dark:bg-slate-900
                      dark:text-slate-300
                      dark:hover:bg-red-950/20
                    "
                  >
                    Choose Another Image
                  </button>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="
                mt-5
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-red-200
                bg-red-50
                p-4
                text-sm
                text-red-700
                dark:border-red-900
                dark:bg-red-950/30
                dark:text-red-400
              "
            >
              <AlertCircle size={19} />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading Status */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="
                mt-5
                overflow-hidden
                rounded-2xl
                border
                border-cyan-100
                bg-cyan-50
                dark:border-cyan-900
                dark:bg-cyan-950/20
              "
            >
              <div className="flex items-center gap-4 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-100 dark:bg-cyan-950">
                  <Loader2
                    size={20}
                    className="animate-spin text-cyan-600"
                  />
                </div>

                <div>
                  <p className="font-semibold text-slate-800 dark:text-white">
                    AI is analyzing your X-ray
                  </p>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Please wait while our model processes the image.
                  </p>
                </div>
              </div>

              <div className="h-1 w-full overflow-hidden bg-cyan-100 dark:bg-cyan-950">
                <motion.div
                  className="h-full bg-cyan-500"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: 8,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Trust Row */}
        {!preview && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="
              mt-6
              flex
              flex-wrap
              items-center
              justify-center
              gap-x-6
              gap-y-3
              text-xs
              text-slate-500
              dark:text-slate-400
            "
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-emerald-500" />
              Secure processing
            </span>

            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-cyan-500" />
              AI-assisted detection
            </span>

            <span className="flex items-center gap-1.5">
              <FileImage size={15} className="text-blue-500" />
              High-quality images
            </span>
          </motion.div>
        )}

        {/* Health Quote */}
        {!preview && (
          <div className="mt-6">
            <HealthQuote />
          </div>
        )}

      </div>
    </motion.section>
  );
}

export default UploadCard;