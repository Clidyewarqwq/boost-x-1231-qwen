import * as fs from 'fs';
import * as path from 'path';

/**
 * Main script for make.fun entry: Boost X posts on 1231
 * 
 * This script copies POSTS.json from the current directory (or relative to main.ts location)
 * to /output/POSTS.json, creating the /output directory if needed.
 * 
 * The script follows these steps:
 * 1. Creates /output directory if it doesn't exist
 * 2. Attempts to locate POSTS.json relative to main.ts location first
 * 3. Falls back to current working directory if not found in step 2
 * 4. Reads the POSTS.json file and writes it to /output/POSTS.json
 * 5. Logs success message
 */

try {
  // Create output directory if it doesn't exist
  const outputPath = '/output';
  if (!fs.existsSync(outputPath)) {
    fs.mkdirSync(outputPath, { recursive: true });
  }

  // Try to resolve POSTS.json relative to main.ts location first
  const mainTsDir = path.dirname(new URL(import.meta.url).pathname);
  const postsJsonPath = path.join(mainTsDir, 'POSTS.json');

  // If not found there, fall back to current working directory
  let sourcePath = postsJsonPath;
  if (!fs.existsSync(sourcePath)) {
    sourcePath = 'POSTS.json';
  }

  // Verify source file exists before attempting to read
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Source file POSTS.json not found at ${sourcePath}`);
  }

  // Read the source file and write to output
  const content = fs.readFileSync(sourcePath, 'utf8');
  fs.writeFileSync('/output/POSTS.json', content, 'utf8');

  console.log('POSTS.json copied successfully to /output/POSTS.json');
} catch (error) {
  console.error('Error copying POSTS.json:', error instanceof Error ? error.message : error);
  process.exit(1);
}