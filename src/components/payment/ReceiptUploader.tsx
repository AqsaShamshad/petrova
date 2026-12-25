interface ReceiptUploaderProps {
  file: File | null;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  t: (key: string) => string;
}

export default function ReceiptUploader({
  file,
  handleFileChange,
  t,
}: ReceiptUploaderProps) {
  return (
    <section className="mb-6">
      <h2 className="text-xl font-semibold text-neutral-charcoal mb-4 flex items-center">
        <span className="w-2 h-6 bg-accent-teal rounded-full mr-3"></span>
        {t("uploadReceipt")}
      </h2>

      <div className="border-2 border-dashed border-neutral-gray/30 rounded-xl p-6 text-center relative">
        <input
          id="receipt-upload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />

        <div className="flex flex-col items-center justify-center space-y-2">
          {file ? (
            <>
              <img
                src={URL.createObjectURL(file)}
                alt="Receipt preview"
                className="w-40 h-40 object-cover rounded-xl shadow-md border border-neutral-gray/20"
              />
              <p className="font-medium text-neutral-charcoal mt-2">{file.name}</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-neutral-light rounded-full flex items-center justify-center mb-2">
                <span className="text-2xl">📎</span>
              </div>
              <p className="text-neutral-charcoal font-medium">{t("clickToUpload")}</p>
              <p className="text-neutral-gray text-sm">{t("fileSupport")}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
