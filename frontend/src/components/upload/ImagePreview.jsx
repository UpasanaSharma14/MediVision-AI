import { ImageIcon } from "lucide-react";

function ImagePreview({ selectedImage }) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 shadow border border-slate-200 dark:border-slate-700 transition-colors duration-300">

      <h2 className="mb-4 text-xl font-semibold text-slate-800 dark:text-white">
        Image Preview
      </h2>

      <div className="flex h-80 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">

        {selectedImage ? (
          <img
            src={selectedImage.preview}
            alt="Preview"
            className="max-h-full rounded-xl object-contain"
          />
        ) : (
          <div className="text-center">

            <ImageIcon
              size={60}
              className="mx-auto text-slate-400 dark:text-slate-500"
            />

            <p className="mt-3 text-slate-500 dark:text-slate-300">
              No image selected
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default ImagePreview;