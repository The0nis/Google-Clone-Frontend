import { filesApi } from "@/features/files/files";
import { Loader2, UploadCloud } from "lucide-react";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { useDispatch } from "react-redux";
import { Alert, AlertDescription } from "../ui/alert";
import { Button } from "../ui/button";

const MAX_NAME_LENGTH = 20;

const FileUpload = ({
  handleClose,
  username,
  fileId,
  path,
}: {
  handleClose: () => void;
  username: string;
  fileId: number;
  path?: string
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const dispatch = useDispatch();

  const nameValidator = (file: File) => {
    if (file.name.length > MAX_NAME_LENGTH) {
      return {
        code: "name-too-long",
        message: `Filename exceeds ${MAX_NAME_LENGTH} characters`,
      };
    }
    return null;
  };

  const { acceptedFiles, fileRejections, getRootProps, getInputProps } =
    useDropzone({
      validator: nameValidator,
      multiple: true,
      maxFiles: 5,
    });

  const HandleUpload = async () => {
    if (acceptedFiles.length === 0) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
       formData.append("parentFolder", path ?? "");
      acceptedFiles.forEach((file) => formData.append("file", file));

      const response = await fetch(`/api/files/upload/${username}`, {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      });

      if (!response.ok) throw new Error("Upload failed");
      // Refetch files after upload
      dispatch(filesApi.util.invalidateTags(["files"]));
      handleClose();
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={"w-full max-w-2xl flex flex-col gap-2"}>
      <div className={"flex items-center gap-2 mb-2 font-bold"}>
        <UploadCloud className={"h-6 w-6"} />
        {"File Upload"}
      </div>

      <div className={"space-y-6"}>
        <div
          {...getRootProps()}
          className={
            "border-2 border-dashed border-muted-foreground/30 rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
          }
        >
          <input {...getInputProps()} />
          <div className={"space-y-2"}>
            <p className={"text-muted-foreground"}>
              {"Drag files here or click to browse"}
            </p>
            <p className={"text-sm text-muted-foreground/60"}>
              {"Supported formats: images, PDFs • Max filename length:"}{" "}
              {MAX_NAME_LENGTH} {"chars"}
            </p>
          </div>
        </div>

        {/* File Previews */}
        {(acceptedFiles.length > 0 || fileRejections.length > 0) && (
          <div className={"space-y-4"}>
            {acceptedFiles.length > 0 && (
              <div className={"space-y-2"}>
                <h4 className={"font-medium"}>{"Selected Files"}</h4>
                <div className={"space-y-1"}>
                  {acceptedFiles.map((file) => (
                    <div
                      key={file.name}
                      className={
                        "flex items-center justify-between text-sm p-2 bg-muted/50 rounded"
                      }
                    >
                      <span className={"truncate"}>{file.name}</span>
                      <span className={"text-muted-foreground text-xs"}>
                        {(file.size / 1024).toFixed(1)}
                        {"KB"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {fileRejections.length > 0 && (
              <Alert variant={"destructive"}>
                <AlertDescription className={"space-y-2"}>
                  {fileRejections.map(({ file, errors }) => (
                    <div key={file.name}>
                      <div className={"font-medium"}>{file.name}</div>
                      <ul className={"list-disc pl-4"}>
                        {errors.map((error) => (
                          <li key={error.code}>{error.message}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}

        <div className={"flex justify-end gap-2"}>
          <Button type={`button`} onClick={handleClose} variant={"secondary"}>
            {`Cancel`}
          </Button>
          <Button
            onClick={() => {
              HandleUpload();
            }}
            disabled={acceptedFiles.length === 0 || isUploading}
          >
            {isUploading ? (
              <>
                <Loader2 className={"mr-2 h-4 w-4 animate-spin"} />
                {"Uploading..."}
              </>
            ) : (
              "Upload Files"
            )}
          </Button>
        </div>

        {uploadError && (
          <Alert variant={"destructive"}>
            <AlertDescription>{uploadError}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
