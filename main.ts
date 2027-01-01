import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

/**
 * make.fun entry: Boost X posts on 1231 round2
 *
 * This script copies POSTS.json from the current directory (or relative to main.ts location)
 * to /output/POSTS.json, creating the /output directory if needed.
 *
 * Features:
 * - Creates /output directory if it doesn't exist
 * - Resolves POSTS.json path relative to main.ts location first
 * - Includes robust error handling with descriptive error messages
 * - Preserves exact byte-for-byte content of POSTS.json
 */

// Create output directory if it doesn't exist
const outputPath = '/output';
try {
  if (!fs.existsSync(outputPath)) {
    fs.mkdirSync(outputPath, { recursive: true });
    console.log(`Created output directory: ${outputPath}`);
  }
} catch (error) {
  console.error(`Error creating output directory ${outputPath}:`, error instanceof Error ? error.message : error);
  process.exit(1);
}

// Resolve POSTS.json path relative to main.ts location
const scriptDir = dirname(fileURLToPath(import.meta.url));
const postsJsonPath = path.join(scriptDir, 'POSTS.json');

// Verify POSTS.json exists before attempting to read
if (!fs.existsSync(postsJsonPath)) {
  console.error(`Error: POSTS.json not found at ${postsJsonPath}`);
  process.exit(1);
}

// Read POSTS.json and write to /output/POSTS.json
try {
  const postsContent = fs.readFileSync(postsJsonPath);
  fs.writeFileSync('/output/POSTS.json', postsContent);
  console.log('Successfully copied POSTS.json to /output/POSTS.json');
} catch (error) {
  console.error('Error copying POSTS.json:', error instanceof Error ? error.message : error);
  process.exit(1);
}