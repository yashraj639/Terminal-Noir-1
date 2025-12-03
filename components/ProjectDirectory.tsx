import React, { useState } from "react";
import {
  Folder,
  FolderOpen,
  FileCode,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { ProjectFolder, ProjectFile, FileSystemItem } from "../types";

interface FileSystemNodeProps {
  item: FileSystemItem;
  level: number;
  onFileSelect: (file: ProjectFile) => void;
}

// Extracted component to handle recursion and avoid "key" prop type errors
const FileSystemNode: React.FC<FileSystemNodeProps> = ({
  item,
  level,
  onFileSelect,
}) => {
  const [isOpen, setIsOpen] = useState(
    item.type === "folder" ? item.isOpen : false
  );
  const paddingLeft = `${level * 1.5}rem`;

  if (item.type === "file") {
    return (
      <div
        onClick={() => onFileSelect(item)}
        className="group flex items-center gap-2 py-1 px-2 cursor-pointer hover:bg-[#00FF41] hover:text-black transition-colors border-l border-transparent hover:border-[#00FF41]"
        style={{ paddingLeft }}
      >
        <FileCode size={16} className="opacity-70 group-hover:opacity-100" />
        <span className="font-mono text-sm tracking-wide">{item.name}</span>
      </div>
    );
  }

  return (
    <div>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 py-1 px-2 cursor-pointer hover:text-white transition-colors"
        style={{ paddingLeft }}
      >
        <span className="opacity-50 group-hover:opacity-100">
          {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </span>
        {isOpen ? (
          <FolderOpen size={16} className="text-[#00FF41]" />
        ) : (
          <Folder size={16} className="text-[#00FF41]" />
        )}
        <span className="font-mono text-sm font-bold text-[#00FF41] group-hover:underline decoration-[#00FF41] underline-offset-4">
          {item.name}/
        </span>
      </div>
      {isOpen &&
        item.children.map((child) => (
          <FileSystemNode
            key={child.id}
            item={child}
            level={level + 1}
            onFileSelect={onFileSelect}
          />
        ))}
    </div>
  );
};

interface ProjectDirectoryProps {
  root: ProjectFolder;
  onFileSelect: (file: ProjectFile) => void;
}

const ProjectDirectory: React.FC<ProjectDirectoryProps> = ({
  root,
  onFileSelect,
}) => {
  return (
    <div className="border border-[#333] h-full overflow-y-auto bg-black/50 p-4">
      <div className="text-xs text-[#666] mb-4 border-b border-[#333] pb-2">
        MOUNT: /dev/sda1
        <br />
        VOL: PROJECTS
      </div>
      <FileSystemNode item={root} level={0} onFileSelect={onFileSelect} />
    </div>
  );
};

export default ProjectDirectory;
