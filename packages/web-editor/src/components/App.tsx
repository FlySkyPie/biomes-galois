import React, { useState } from "react";

import { getWorkspaceDirectoryOpenState } from "../open_workspace_dialog";
import { clientApi } from "../mock-api";

import { SelectWorkspaceDirectory } from "./SelectWorkspaceDirectory";
import { Workspace } from "./Workspace";

interface SavedUserData {
  workspaceDirectory: string;
}

export const App: React.FunctionComponent<{}> = ({ }) => {
  const [workspaceDir, setWorkspaceDir] = useState<string | undefined>(() => {
    // Check if we saved a default workspace directory from a previous session.
    const savedUserData = clientApi().readUserData();
    if (!savedUserData || !("workspaceDirectory" in savedUserData)) {
      return undefined;
    }
    const userDataWorkspaceDir = (savedUserData as unknown as SavedUserData)
      .workspaceDirectory;
    if (!clientApi().existsSync(userDataWorkspaceDir)) {
      return undefined;
    }

    return userDataWorkspaceDir;
  });

  const setWorkspaceAndSaveSetting = (dir: string) => {
    setWorkspaceDir(dir);
    void clientApi().writeUserData({ workspaceDirectory: dir });
  };
  const workspaceDirectoryOpenState = getWorkspaceDirectoryOpenState(
    (dir: string) => {
      setWorkspaceAndSaveSetting(dir);
    }
  );

  // const topLevelContent = workspaceDir ? (
  //   <Workspace
  //     workspaceDir={workspaceDir}
  //     onSelectNewWorkspace={workspaceDirectoryOpenState.openWorkspaceDirectory}
  //   />
  // ) : (
  //   <SelectWorkspaceDirectory setWorkspaceDir={setWorkspaceAndSaveSetting} />
  // );

  const topLevelContent = <Workspace
    workspaceDir={"~/"}
    onSelectNewWorkspace={workspaceDirectoryOpenState.openWorkspaceDirectory}
  />;

  return <div className="top-level">{topLevelContent}</div>;
};
