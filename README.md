# Budibase Export Downloader

Minimal Node.js script that requests a Budibase app export and saves the `.tar.gz` locally.

## Prerequisites
- Node.js 18+
- npm (to install dependencies)
- Valid Budibase API key

## Setup
```bash
npm install
```

If you need to change the API key or request options, edit the headers/body inside `index.js`.

## Usage
```bash
node index.js
```

The script will download the export and write `export.tar.gz` to this directory. Any errors from the Budibase API will be printed to the console.
