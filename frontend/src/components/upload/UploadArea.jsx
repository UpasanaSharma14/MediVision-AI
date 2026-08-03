import { useRef } from "react";
import { UploadCloud, Camera } from "lucide-react";

function UploadArea({ selectedImage, setSelectedImage }) {
  const inputRef = useRef();

  const handleFile = (file) => {
    if (!file) return;

    setSelectedImage({
      file,
      preview: URL.createObjectURL(file),
    });
  };

  return (
    <div
      className="rounded-3xl border-2 border-dashed border-cyan-400 bg-cyan-50 dark:bg-slate-900 dark:border-cyan-500 p-10 text-center transition-colors duration-300"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files[0]);
      }}
    >
      <UploadCloud
        size={70}
        className="mx-auto text-cyan-600"
      />

      <h2 className="mt-5 text-2xl font-bold text-slate-800 dark:text-white">
        Drag & Drop your X-ray
      </h2>

      <p className="mt-2 text-slate-500 dark:text-slate-300">
        PNG • JPG • JPEG
      </p>

      <input
        type="file"
        hidden
        accept="image/*"
        ref={inputRef}
        onChange={(e) => handleFile(e.target.files[0])}
      />

      <div className="mt-8 flex justify-center gap-4">

        <button
          onClick={() => inputRef.current.click()}
          className="rounded-xl bg-cyan-600 hover:bg-cyan-700 px-6 py-3 text-white font-semibold transition"
        >
          Browse Files
        </button>

        <button
          className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-white px-6 py-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
        >
          <Camera size={20} />
          Camera
        </button>

      </div>

      {selectedImage && (
        <p className="mt-6 font-medium text-green-600 dark:text-green-400">
          ✔ {selectedImage.file.name}
        </p>
      )}
    </div>
  );
}

export default UploadArea;