import type * as l from "@flyskypie/biomes-aql-utils";

import type { Api } from "./api";

export function clientApi(): Api {
    if (typeof window === "undefined") {
        throw new Error("Attempt to use client API outside of window");
    }
    return {
        makeAssetServer: async () => {
            // let readyPromise = ipcRenderer.invoke("makeAssetServer", sourceAssetDir);
            return {
                build: async (asset: l.Asset) => {
                    const res = await fetch("http://localhost:3000/api/assets/build", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(asset),
                    })
                    return res.json();
                },
                clearCache: async () => {
                    console.log("clearCache");
                    // Recreating the asset server will effectively clear its cache.
                    // readyPromise = ipcRenderer.invoke("makeAssetServer", sourceAssetDir);
                    // return readyPromise;
                },
                glob: async (pattern: RegExp) => {
                    const res = await fetch("http://localhost:3000/api/v1/editor/glob", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            regExp: pattern.source,
                        }),
                    });
                    return res.json();
                },
            };
        },
        readUserData: () => {
            console.log("readUserData");
            // return ipcRenderer.sendSync("readUserData");
        },
        writeUserData: (data: string) => {
            console.log("writeUserData");
            // return ipcRenderer.invoke("writeUserData", data);
        },
        openExternal: (url: string) => {
            console.log("openExternal");
            // return ipcRenderer.invoke("openExternal", url);
        },

        // File dialog stuff.
        glob: (dir: string, pattern: RegExp) => {
            console.log("glob");
            // return ipcRenderer.invoke("glob", dir, pattern);
        },
        openDialog: (name: string, extensions: string[]) => {
            console.log("openDialog");
            // return ipcRenderer.invoke("openDialog", name, extensions);
        },
        openDirectoryDialog: () => {
            console.log("openDirectoryDialog");
            // return ipcRenderer.invoke("openDirectoryDialog");
        },
        saveDialog: (name: string, extensions: string[]) => {
            console.log("saveDialog");
            // return ipcRenderer.invoke("saveDialog", name, extensions);
        },
        loadFile: (path: string) => {
            console.log("loadFile");
            // return ipcRenderer.invoke("loadFile", path);
        },
        saveFile: (path: string, data: string) => {
            console.log("saveFile");
            // return ipcRenderer.invoke("saveFile", path, data);
        },
        existsSync: (path: string) => {
            console.log("existsSync");
            // return ipcRenderer.sendSync("existsSync", path);
        },
    };
}
