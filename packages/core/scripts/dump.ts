import * as yargs from "yargs";
import * as l from "@flyskypie/biomes-aql-utils";

import { getAsset } from "../src/assets";

function run() {
  const options = yargs
    .options({
      name: {
        alias: "n",
        type: "string",
        demandOption: true,
        description: "Asset name",
      },
    })
    .parseSync();

  // Dump the assets JSON.
  const program = l.serialize(getAsset(options.name));
  console.log(program);
}

run();
