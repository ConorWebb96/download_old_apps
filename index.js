import fs from "fs";
import fetch from "node-fetch";

const options = {
  method: "POST",
  headers: {
    accept: "application/gzip",
    "content-type": "application/json",
    "x-budibase-api-key": "api_key_here" // add your api key here
  },
  body: JSON.stringify({ excludeRows: false, encryptPassword: false })
};

fetch("https://budibase.app/api/public/v1/applications/app_id_here/export", options) // remove app_id_here and replace with your app id
  .then(res => res.arrayBuffer())
  .then(buffer => {
    fs.writeFileSync("export.tar.gz", Buffer.from(buffer));
    console.log("File saved: export.tar.gz");
  })
  .catch(err => console.error(err));
