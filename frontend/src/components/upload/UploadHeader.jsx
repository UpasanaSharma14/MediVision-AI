function UploadHeader() {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-white transition-colors duration-300">
        Upload Chest X-ray
      </h1>

      <p className="mt-3 text-lg text-slate-500 dark:text-slate-300 transition-colors duration-300">
        Upload a chest X-ray image and let our AI analyze it for pneumonia detection.
      </p>
    </div>
  );
}

export default UploadHeader;