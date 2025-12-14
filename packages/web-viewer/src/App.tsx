import { useState } from "react";
import { AssetView } from "@galois/components/AssetView";
import {
  reloadCountAndButton,
  ReloadCountContext,
} from "@galois/components/helpers/ReloadButton";
import type { Asset } from "@flyskypie/biomes-aql-utils";

import { Nav } from "./nav";
import "./styles.css";

function App(): React.FC {
  const [asset, setAsset] = useState<Asset>();
  const reload = reloadCountAndButton();

  return (
    <div className="page">
      <Nav setAsset={setAsset} />
      {reload.button}
      <ReloadCountContext.Provider value={{ reloadCount: reload.count }}>
        <AssetView
          asset={asset}
          buildAssetFn={(asset) => fetch("http://localhost:3000/api/assets/build", {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(asset),
          }).then(res => res.json())}
        />
      </ReloadCountContext.Provider>
    </div>
  );
}

export default App
