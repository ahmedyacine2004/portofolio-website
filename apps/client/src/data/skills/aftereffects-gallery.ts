import { readdir } from 'node:fs/promises';
import path from 'node:path';

export interface AfterEffectsGalleryMedia {
  label: string;
  src: string;
}

export interface AfterEffectsGalleryProject {
  id: string;
  title: string;
  media: AfterEffectsGalleryMedia[];
}

function formatName(value: string) {
  return value
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_\s]*/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function findVideoFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        return findVideoFiles(entryPath);
      }

      return entry.isFile() && path.extname(entry.name).toLowerCase() === '.mp4' ? [entryPath] : [];
    }),
  );

  return nestedFiles.flat();
}

export async function getAfterEffectsGalleryProjects(): Promise<AfterEffectsGalleryProject[]> {
  const mediaRoot = path.join(process.cwd(), 'public', 'after-effects');
  const files = await findVideoFiles(mediaRoot);
  const projects = new Map<string, AfterEffectsGalleryProject>();

  for (const file of files) {
    const relativePath = path.relative(mediaRoot, file);
    const projectPath = path.dirname(relativePath);
    const projectId = projectPath === '.' ? 'after-effects' : projectPath.split(path.sep).join('/');
    const folderName = projectPath === '.' ? 'After Effects' : path.basename(projectPath);
    const title = formatName(folderName) || folderName;
    const project = projects.get(projectId) ?? { id: projectId, title, media: [] };
    const relativeUrl = relativePath
      .split(path.sep)
      .map((segment) => encodeURIComponent(segment))
      .join('/');

    project.media.push({
      label: formatName(path.basename(file)),
      src: `/after-effects/${relativeUrl}`,
    });
    projects.set(projectId, project);
  }

  if (projects.size === 0) {
    throw new Error(`No After Effects videos were found in ${mediaRoot}`);
  }

  return [...projects.values()].sort((first, second) =>
    first.id.localeCompare(second.id, undefined, { numeric: true }),
  );
}
