import React, { useEffect, useState } from "react";

import type { AssetServerConnection } from "../api";
import { clientApi } from "../mock-api";
import { Content } from "./Content";
import { ContentSelector } from "../components/ContentSelector";
import type { ContentPage } from "../editor_content";

export const Workspace: React.FunctionComponent<{
  workspaceDir: string;
  onSelectNewWorkspace: () => void;
}> = ({ workspaceDir, onSelectNewWorkspace }) => {
  const [selectedContentPage, setSelectedContentPage] = useState<
    ContentPage | undefined
  >();
  const [assetServer, setAssetServer] = useState<AssetServerConnection | null>(
    null
  );

  // Recreate a new asset server if the workspace directory changes.
  useEffect(() => {
    setAssetServer(null);
    void (async () => {
      setAssetServer(await clientApi().makeAssetServer(workspaceDir));
    })();
  }, [workspaceDir]);

  if (assetServer) {
    return (
      <div className="top-level-with-workspace">
        <div className="main-pane">
          <div className="workspace">
            <div className="left">
              <ContentSelector
                setSelectedContentPage={(x) => setSelectedContentPage(() => x)}
                assetServer={assetServer}
              />
            </div>
            <div className="right">
              <Content
                selectedContentPage={selectedContentPage}
                assetServer={assetServer}
              />
            </div>
          </div>
        </div>
        <div className="status-bar">
          <span className="workspace-folder" onClick={onSelectNewWorkspace}>
            Workspace folder: {workspaceDir ? workspaceDir : "-"}
          </span>
        </div>
      </div>
    );
  } else {
    return (
      <div className="top-level-with-workspace">
        <div className="main-pane">
          <div className="workspace">
            <div className="left"></div>
            <div>Loading asset server...</div>
          </div>
        </div>
        <div className="status-bar">
          <span className="workspace-folder" onClick={onSelectNewWorkspace}>
            Workspace folder: {workspaceDir ? workspaceDir : "-"}
          </span>
        </div>
      </div>
    );
  }
};
