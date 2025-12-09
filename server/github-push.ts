import { Octokit } from '@octokit/rest';
import * as fs from 'fs';
import * as path from 'path';

let connectionSettings: any;

async function getAccessToken() {
  if (
    connectionSettings &&
    connectionSettings.settings.expires_at &&
    new Date(connectionSettings.settings.expires_at).getTime() > Date.now()
  ) {
    return connectionSettings.settings.access_token;
  }

  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? 'repl ' + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
      ? 'depl ' + process.env.WEB_REPL_RENEWAL
      : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        Accept: 'application/json',
        X_REPLIT_TOKEN: xReplitToken,
      },
    }
  )
    .then((res) => res.json())
    .then((data) => data.items?.[0]);

  const accessToken =
    connectionSettings?.settings?.access_token ||
    connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

export async function pushToGitHub(
  username: string,
  repoName: string = 'hr-workflow-designer'
): Promise<{ success: boolean; message: string }> {
  try {
    const octokit = await getGitHubClient();

    // Get authenticated user info
    const userResponse = await octokit.rest.users.getAuthenticated();
    const authenticatedUsername = userResponse.data.login;

    // Create repo if it doesn't exist
    try {
      await octokit.rest.repos.get({
        owner: authenticatedUsername,
        repo: repoName,
      });
    } catch (error: any) {
      if (error.status === 404) {
        await octokit.rest.repos.createForAuthenticatedUser({
          name: repoName,
          description: 'HR Workflow Designer - Visual workflow automation tool',
          private: false,
        });
      } else {
        throw error;
      }
    }

    // Get all files to push
    const projectRoot = '/home/runner/workspace';
    const files = getAllFiles(projectRoot, [
      '.git',
      'node_modules',
      '.cache',
      'dist',
      'build',
      '.env',
      '.env.local',
    ]);

    // Push files using GitHub API
    for (const file of files) {
      const relativePath = path.relative(projectRoot, file);
      const fileContent = fs.readFileSync(file, 'utf-8');

      try {
        // Get existing file
        const response = await octokit.rest.repos.getContent({
          owner: authenticatedUsername,
          repo: repoName,
          path: relativePath,
        });

        // Update existing file
        const sha = (response.data as any).sha;
        await octokit.rest.repos.createOrUpdateFileContents({
          owner: authenticatedUsername,
          repo: repoName,
          path: relativePath,
          message: `Update ${relativePath}`,
          content: Buffer.from(fileContent).toString('base64'),
          sha,
        });
      } catch (error: any) {
        if (error.status === 404) {
          // Create new file
          await octokit.rest.repos.createOrUpdateFileContents({
            owner: authenticatedUsername,
            repo: repoName,
            path: relativePath,
            message: `Add ${relativePath}`,
            content: Buffer.from(fileContent).toString('base64'),
          });
        } else {
          throw error;
        }
      }
    }

    return {
      success: true,
      message: `Successfully pushed to https://github.com/${authenticatedUsername}/${repoName}`,
    };
  } catch (error: any) {
    return {
      success: false,
      message: `Failed to push to GitHub: ${error.message}`,
    };
  }
}

function getAllFiles(dir: string, ignore: string[] = []): string[] {
  const files: string[] = [];

  function walk(currentPath: string) {
    const items = fs.readdirSync(currentPath);

    for (const item of items) {
      const fullPath = path.join(currentPath, item);
      const stat = fs.statSync(fullPath);

      if (ignore.includes(item)) {
        continue;
      }

      if (stat.isDirectory()) {
        walk(fullPath);
      } else {
        files.push(fullPath);
      }
    }
  }

  walk(dir);
  return files;
}
