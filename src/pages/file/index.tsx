import DashboardLayout from "@/components/layouts/dashboard/dashboard-layout";
import { ROUTES } from "@/routes";
import type { RootState } from "@/store";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const File = () => {
  const { fileId } = useParams();
  const reduxUser = useSelector((state: RootState) => state.user.user);
  const [fileData, setFileData] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [usernameError, setUsernameError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFile = async () => {
      setLoading(true);
      setUsernameError(null);
      try {
        let username = sessionStorage.getItem("username");
        if (!username && reduxUser && reduxUser.username) {
          username = reduxUser.username;
        }
        if (!username) {
          setUsernameError("User not found. Please log in again.");
          setFileData(null);
          return;
        }
        const res = await fetch(`/api/files/${username}/${fileId}/download`, {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch file");
        const contentType = res.headers.get("content-type") || "";
        setFileType(contentType);
        const disposition = res.headers.get("content-disposition");
        if (disposition) {
          const match = disposition.match(/filename="(.+)"/);
          if (match) setFileName(match[1]);
        }
        if (contentType.startsWith("text")) {
          setFileData(await res.text());
        } else if (contentType.startsWith("image")) {
          const blob = await res.blob();
          setFileData(URL.createObjectURL(blob));
        } else if (contentType === "application/pdf") {
          const blob = await res.blob();
          setFileData(URL.createObjectURL(blob));
        } else {
          // For other types, just create a download link
          const blob = await res.blob();
          setFileData(URL.createObjectURL(blob));
        }
      } catch (e) {
        setFileData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchFile();
  }, [fileId, reduxUser]);

  return (
    <DashboardLayout
      paths={[
        { name: "Dashboard", path: ROUTES.HOME },
        { name: "File", path: ROUTES.FILE },
      ]}
    >
      <div
        className={
          "mt-4 w-full h-screen flex flex-col items-center justify-center"
        }
      >
        {loading && <div>{"Loading..."}</div>}
        {usernameError && <div className={"text-red-500"}>{usernameError}</div>}
        {!loading && fileData && fileType.startsWith("text") && (
          <pre
            className={"w-full max-w-2xl bg-gray-100 p-4 rounded overflow-auto"}
          >
            {fileData}
          </pre>
        )}
        {!loading && fileData && fileType.startsWith("image") && (
          <img
            src={fileData}
            alt={fileName}
            className={"max-w-full max-h-[80vh]"}
          />
        )}
        {!loading && fileData && fileType === "application/pdf" && (
          <iframe
            src={fileData}
            title={fileName}
            className={"w-full h-[80vh]"}
          />
        )}
        {!loading &&
          fileData &&
          !fileType.startsWith("text") &&
          !fileType.startsWith("image") &&
          fileType !== "application/pdf" && (
            <a
              href={fileData}
              download={fileName}
              className={"text-blue-600 underline"}
            >
              {"Download "}
              {fileName || "file"}
            </a>
          )}
        {!loading && !fileData && !usernameError && (
          <div>{"Unable to display file content."}</div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default File;
