/* eslint-disable prettier/prettier */
import { MenuTypes } from "@/constants";
import { useCreateFolderMutation, useDeleteFolderMutation, useRestoreFolderMutation, useMoveFileToTrashMutation, useRenameFolderMutation, useMoveFolderToTrashMutation, useRestoreFileMutation, useDeleteFileForeverMutation, useDeleteFolderForeverMutation, useGetUsersQuery, useShareFoldersMutation, useShareFilesMutation, useRenameFileMutation, useUpdateFilePrivacyMutation, useUpdateFolderPrivacyMutation } from "@/features/files/files";
import type { RootState } from "@/store";
import { Copy, Trash2, Lock, Unlock } from "lucide-react";
import { useSelector } from "react-redux";
import FileUpload from "../file-upload";
import FolderUpload from "../file-upload/folder-upload";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Label } from "../ui/label";
import { useState } from "react";

interface Invitee {
  email: string;
  role: "Editor" | "Viewer";
  username?: string;
}

const SharedModal = ({
  openModal,
  setOpenModal,
}: {
  openModal: {
    open: boolean;
    item: string | null;
    selectedId: string | null;
    fileName?: string;
    type?: string
    path?: string
  };
  setOpenModal?: (value: {
    open: boolean;
    item: string | null;
    selectedId: string | null;
    fileName?: string;
    type?: string
    path?: string
  }) => void;
}) => {

  const { item, open, selectedId, fileName, type, path } = openModal;

  const [inputValue, setInputValue] = useState<string>("");
  const [folderName, setFolderName] = useState<string>("");
  const [sharedWith, setSharedWith] = useState<string>("");
  const [accessLevel, setAccessLevel] = useState<"restricted" | "anyone">(
    "restricted"
  );
  const [invitees, setInvitees] = useState<Invitee[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [privacy, setPrivacy] = useState<string>("private");
  const user = useSelector((state: RootState) => state.user.user);
  

  const [createFolder, {isLoading}] = useCreateFolderMutation()
  const [deleteFolder, {isLoading: deleteLoading}] = useDeleteFolderMutation()
  const [moveFileToTrash, {isLoading: fileTrashLoading}] = useMoveFileToTrashMutation()
  const [moveFolderToTrash, {isLoading: folderTrashLoading}] = useMoveFolderToTrashMutation()
  const [restoreFile, {isLoading: restoreLoading}] = useRestoreFileMutation()
  const [restoreFolder, {isLoading: restoreFolderLoading}] = useRestoreFolderMutation()
  const [deleteFileForever, {isLoading: deleteFilesLoading}] = useDeleteFileForeverMutation()
  const [deleteFolderForever, {isLoading: deleteFolderLoading}] = useDeleteFolderForeverMutation()

  const [shareFolders, {isLoading: shareFolderLoading}] = useShareFoldersMutation()

  const [shareFiles, {isLoading: shareFilesLoading}] = useShareFilesMutation()
  const [renameFile, {isLoading: renameFileLoading}] = useRenameFileMutation()
  const [renameFolder, {isLoading: renameFolderLoading}] = useRenameFolderMutation()
  const [updateFilePrivacy, {isLoading: updatePrivacyLoading}] = useUpdateFilePrivacyMutation()
  const [updateFolderPrivacy, {isLoading: updateFolderPrivacyLoading}] = useUpdateFolderPrivacyMutation()

  const {data: allUsers} = useGetUsersQuery()

    const handleClose = () => {
    setOpenModal?.({
          open: false,
          item: null,
          selectedId: null,
          fileName: undefined,
          type: '',
          path: null
        });
  };

  const isValidEmail = (email: string) => {
    // Simple email validation regex
    const re = /^\S+@\S+\.\S+$/;
    return re.test(email);
  };

  const handleAddInvitee = () => {
    const email = sharedWith.trim();
    if (!email) return;
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (invitees.some((i) => i.email === email)) {
      setError("This email has already been added.");
      return;
    }
    // Check if email exists in allUsers
    const matchedUser = allUsers?.find((userObj: { email: string; username: string }) => userObj.email === email);
    if (!matchedUser) {
      setError("This email cannot be found.");
      return;
    }
    if (matchedUser.username === user?.username) {
      setError("You cannot share with yourself.");
      return;
    }
    setInvitees([
      ...invitees,
      { email: matchedUser.email, role: "Editor", username: matchedUser.username }
    ]);
    setSharedWith("");
    setError(null);
  };

  const handleRoleChange = (email: string, role: "Editor" | "Viewer") => {
    setInvitees(invitees.map((i) => (i.email === email ? { ...i, role } : i)));
  };

  const handleRemove = (email: string) => {
    setInvitees(invitees.filter((i) => i.email !== email));
  };

  const shareLink = fileName
    ? `${window.location.origin}/share/${encodeURIComponent(fileName)}`
    : "";

const handleRename = () => {
const extension = fileName?.includes('.') ? fileName.split('.').pop() : '';

  if (type === 'folder' || type === 'Folder') {
    renameFolder({
      username: user?.username ?? "",
      oldFolderName: fileName,
      newfolderName: inputValue,
      folderPath: path ?? "/"
    });
  } else {
    renameFile({
     username: user?.username ?? "",
      fileId: selectedId ?? "",
      newName: `${inputValue}.${extension}`
    });
  }
};

const handleDelete = () => {
  deleteFolder({
    username: user?.username ?? "",
    oldFolderName: fileName,
  });
};

const handleTrash = () => {
  if(type === 'folder' || type === 'Folder'){
      moveFolderToTrash({
      username: user?.username ?? "",
    folderName: fileName
  })
  }else{
    moveFileToTrash({
      username: user?.username ?? "",
      fileID: selectedId ?? "",
    }
    );

  }
};

const handleRestore = () => {
  if(type === 'folder' || type === 'Folder'){
  restoreFolder(
    {
    folderName: fileName,
    username: user?.username ?? "",
    }
  )
  return
  }
  restoreFile({
    username: user?.username ?? "",
    fileId: selectedId,
  })
}

const handleCreateFolder = () => {
  createFolder({
    username: user?.username ?? "",
    folderName,
    parentFolder: fileName ?? ''

  })
};

const handleDeleteForever = () => {
  if(type === 'folder' || type === 'Folder'){
      deleteFolderForever({
      username: user?.username ?? "",
    folderName: fileName
  })
  }else{
    deleteFileForever({
      username: user?.username ?? "",
      fileId: selectedId ?? "",
    }
    );

  }
};
const handleShareFilesFolders = () => {
  const users: string[] = invitees.map(invitee => invitee.username ?? '');
  if (type === 'folder' || type === 'Folder') {
    shareFolders({
      username: user?.username ?? "",
      folderName: fileName ?? "",
      users
    });
  } else {
    const fileId = selectedId?.split('-')[1] ?? selectedId;
    shareFiles({
      username: user?.username ?? "",
      fileId: fileId ?? "",
      users
    });
  }
};

const handleChangePrivacy = () => {
  if (type === 'folder' || type === 'Folder') {
    updateFolderPrivacy({
      username: user?.username ?? "",
      folderName: fileName ?? "",
      privacy: privacy
    });
  } else {
    const fileId = selectedId?.split('-')[1] ?? selectedId;
    updateFilePrivacy({
      username: user?.username ?? "",
      fileId: fileId ?? "",
      privacy: privacy
    });
  }
};

const load = isLoading || renameFolderLoading || deleteLoading || fileTrashLoading || folderTrashLoading || restoreLoading || restoreFolderLoading || deleteFilesLoading || deleteFolderLoading || shareFolderLoading || shareFilesLoading || renameFileLoading || updatePrivacyLoading || updateFolderPrivacyLoading
  return (
    <Dialog
      open={open}
      onOpenChange={(open) => setOpenModal?.({ ...openModal, open })}
      modal={true}
    >
      <DialogContent className={"flex flex-col gap-8"}>
        <DialogHeader className={"flex flex-col gap-8"}>
          {fileName && (
            <DialogTitle>
              <>{item === MenuTypes.RENAME ?  `Rename ${fileName}` : item === MenuTypes.DELETE ? `Delete ${fileName}` :  item === MenuTypes.NEW_FOLDER ? 'Create New Folder' :  item === MenuTypes.MOVE_TO_TRASH ? `Move ${fileName} to trash` : item === MenuTypes.RESTORE ? `Restore ${fileName}`  : item === MenuTypes.DELETE_FOREVER ? `Delete ${fileName} permanetly` : item === MenuTypes.CHANGE_PRIVACY ? `Change privacy for ${fileName}` : `"${fileName}"`}</>
            </DialogTitle>
          )}
          <DialogDescription>
            {item === MenuTypes.RENAME && (
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && inputValue.trim() !== "") {
                    handleRename();
                  }
                }}
              />
            )}
            {item === MenuTypes.CHANGE_PRIVACY && (
              <div className="space-y-4">
                <div className="text-sm text-gray-600 mb-2">
                  Select privacy setting for this file:
                </div>
                <Select value={privacy} onValueChange={setPrivacy}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select privacy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private">
                      <div className="flex items-center">
                        <Lock className="w-4 h-4 mr-2" />
                        <span>Private - Only you can access</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="public">
                      <div className="flex items-center">
                        <Unlock className="w-4 h-4 mr-2" />
                        <span>Public - Anyone can access</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            {item === MenuTypes.SHARE && (
              <>
                <div className={"mt-4"}>
                  <div className={"relative"}>
                    <Input
                      placeholder={"Add people, groups, and calendar events"}
                      value={sharedWith}
                      onChange={(e) => {
                        setSharedWith(e.target.value);
                        if (error) setError(null);
                      }}
                      type={"email"}
                      onKeyDown={(e) => e.key === "Enter" && handleAddInvitee()}
                    />
                  </div>
                  {error && (
                    <p className={"mt-1 text-sm text-red-600"}>{error}</p>
                  )}

                  {invitees.length > 0 && (
                    <div className={"mt-4 space-y-2 max-h-40 overflow-auto"}>
                      {invitees.map(({ email, role }) => (
                        <div
                          key={email}
                          className={
                            "flex items-center justify-between bg-gray-100 p-2 rounded"
                          }
                        >
                          <div className={"flex items-center space-x-2"}>
                            <Avatar>
                              <AvatarFallback>
                                {email.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <span className={"text-gray-800"}>{email}</span>
                          </div>
                          <div className={"flex items-center space-x-2"}>
                            <Select
                              value={role.toLowerCase()}
                              onValueChange={(value) =>
                                handleRoleChange(
                                  email,
                                  value === "editor" ? "Editor" : "Viewer"
                                )
                              }
                            >
                              <SelectTrigger className={"w-24"}>
                                <SelectValue placeholder={"Role"} />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value={"editor"}>
                                  {"Editor"}
                                </SelectItem>
                                <SelectItem value={"viewer"}>
                                  {"Viewer"}
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <Button
                              onClick={() => handleRemove(email)}
                              variant={"ghost"}
                              aria-label={"Remove invitee"}
                            >
                              <Trash2 className={"w-4 h-4"} />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className={"mt-6 border-t pt-4"}>
                  <div
                    className={"flex items-center space-x-2 justify-between"}
                  >
                    <div className={"flex justify-between mb-3 flex-col gap-1"}>
                      <span className={"text-gray-700 font-medium"}>
                        {"General access\r"}
                      </span>
                      <Select
                        value={accessLevel}
                        onValueChange={(value) => setAccessLevel(value as any)}
                      >
                        <SelectTrigger className={"w-fit"}>
                          <SelectValue placeholder={"Restricted"} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={"restricted"}>
                            {"Restricted"}
                          </SelectItem>
                          <SelectItem value={"anyone"}>
                            {"Anyone with the link\r"}
                          </SelectItem>
                          </SelectContent>
                      </Select>
                    </div>
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        void navigator.clipboard.writeText(shareLink);
                      }}
                    >
                      <Copy className={"w-4 h-4 mr-1"} /> {"Copy link\r"}
                    </Button>
                  </div>
                </div>
              </>
            )}
            {item === MenuTypes.NEW_FOLDER && (
              <>
                 <Input
                value={folderName}
                onChange={(e) => setFolderName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && folderName.trim() !== "") {
                    handleCreateFolder();
                  }
                }}
              />
              </>
            )}
            {item === MenuTypes.NEW_FILE && (
              <FileUpload handleClose={handleClose} username={user?.username ?? ""} fileId={Number(selectedId)}  path={path}/>
            )}
            {item === MenuTypes.UPLOAD_FOLDER && (
              <FolderUpload handleClose={handleClose} username={user?.username ?? ""} path={path} />
            )}
            {
              item === MenuTypes.MOVE_TO_TRASH && 
              <div>
                {'Are you sure you want to delete?'}
              </div>
            }
          </DialogDescription>
        </DialogHeader>
        {item !== MenuTypes.NEW_FILE && item !== MenuTypes.UPLOAD_FOLDER && (
          <DialogFooter>
            <Button type={`button`} onClick={() => {
               setOpenModal?.({
          open: false,
          item: null,
          selectedId: null,
          fileName: undefined,
          type: ''
        });
            }} variant={"secondary"}>
              {`Cancel`}
            </Button>
            <Button type={`submit`} variant={item === MenuTypes.MOVE_TO_TRASH ? 'destructive' : "secondary"} onClick={() => {
                  handleClose()
              if(item === MenuTypes.NEW_FOLDER){
                handleCreateFolder()
                return
              }
              if(item === MenuTypes.RENAME){
                handleRename()
                return
              }
              if(item === MenuTypes.DELETE){
                handleDelete()
                return
              }
              if(item === MenuTypes.MOVE_TO_TRASH){
                handleTrash()
                return
              }
              if(item === MenuTypes.RESTORE){
                handleRestore()
                return
              }
              if(item === MenuTypes.DELETE_FOREVER){
                handleDeleteForever()
                return
              }
              if(item === MenuTypes.SHARE){
                handleShareFilesFolders()
                return
              }
              if(item === MenuTypes.CHANGE_PRIVACY){
                handleChangePrivacy()
                return
              }
          
           
            }}
            loading={load}
            >{`Confirm`}</Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SharedModal;
