import { readFileSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import matter from 'gray-matter';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
// 影视字段契约由 importer、结构校验、内容质量校验三处共享。
const FILM_CONTRACT = JSON.parse(
  readFileSync(path.join(projectRoot, 'skills', 'film-radar', 'fields.json'), 'utf8'),
);

const allowedCategories = new Set(['github', 'movie', 'tv', 'ai', 'film-radar', 'other']);
const allowedPeriods = new Set(['daily', 'weekly', 'monthly']);

export async function discoverBundles(root) {
  const bundles = [];

  async function visit(directory) {
    let entries;
    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch (error) {
      if (error.code === 'ENOENT') {
        return;
      }
      throw error;
    }

    if (entries.some((entry) => entry.isFile() && entry.name === 'index.md')) {
      bundles.push(path.resolve(directory));
    }

    const childDirectories = entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    for (const child of childDirectories) {
      await visit(path.join(directory, child));
    }
  }

  await visit(path.resolve(root));
  return bundles.sort();
}

export async function readBundle(bundlePath) {
  const resolvedPath = path.resolve(bundlePath);
  const errors = [];
  let frontMatter;
  let content;
  let ranking;

  try {
    const markdown = await readFile(path.join(resolvedPath, 'index.md'), 'utf8');
    const parsed = matter(markdown);
    frontMatter = parsed.data;
    content = parsed.content;
  } catch (error) {
    errors.push(readError('index.md', error));
  }

  try {
    const json = await readFile(path.join(resolvedPath, 'ranking.json'), 'utf8');
    ranking = JSON.parse(json);
  } catch (error) {
    errors.push(readError('ranking.json', error));
  }

  return {
    path: resolvedPath,
    frontMatter,
    content,
    ranking,
    errors,
  };
}

export function validateBundle(bundle) {
  const errors = [...(bundle.errors ?? [])];
  const frontMatter = bundle.frontMatter;
  const ranking = bundle.ranking;

  if (!frontMatter) {
    if (!errors.some((error) => error.startsWith('index.md'))) {
      errors.push('index.md front matter is missing');
    }
  } else {
    validateFrontMatter(frontMatter, errors);
  }

  if (!ranking) {
    if (!errors.some((error) => error.startsWith('ranking.json'))) {
      errors.push('ranking.json content is missing');
    }
  } else {
    validateRanking(ranking, frontMatter, errors);
  }

  return errors;
}

function readError(fileName, error) {
  if (error.code === 'ENOENT') {
    return `${fileName} is missing`;
  }

  if (fileName === 'ranking.json' && error instanceof SyntaxError) {
    return `${fileName} contains invalid JSON: ${error.message}`;
  }

  return `${fileName} could not be read: ${error.message}`;
}

function validateFrontMatter(frontMatter, errors) {
  for (const field of ['title', 'description', 'rankingKey']) {
    if (!isNonEmptyString(frontMatter[field])) {
      errors.push(`front matter ${field} is required`);
    }
  }

  if (!hasDate(frontMatter.date)) {
    errors.push('front matter date is required');
  }

  validateAllowedArray(
    frontMatter.categories,
    'categories',
    allowedCategories,
    errors,
  );
  validateAllowedArray(frontMatter.periods, 'periods', allowedPeriods, errors);

  if (!Array.isArray(frontMatter.tags) || frontMatter.tags.length === 0) {
    errors.push('front matter tags must be a non-empty array');
  }

  if (typeof frontMatter.draft !== 'boolean') {
    errors.push('front matter draft must be a boolean');
  }
}

function validateAllowedArray(values, field, allowedValues, errors) {
  if (!Array.isArray(values) || values.length === 0) {
    errors.push(`front matter ${field} must be a non-empty array`);
    return;
  }

  values.forEach((value, index) => {
    if (!allowedValues.has(value)) {
      errors.push(`front matter ${field}[${index}] has unsupported value "${value}"`);
    }
  });
}

function validateRanking(ranking, frontMatter, errors) {
  if (!isNonEmptyString(ranking.category)) {
    errors.push('ranking.json category is required');
  } else if (frontMatter?.categories?.[0] !== ranking.category) {
    errors.push('ranking.json category must match front matter categories[0]');
  }

  if (!isNonEmptyString(ranking.period)) {
    errors.push('ranking.json period is required');
  } else if (frontMatter?.periods?.[0] !== ranking.period) {
    errors.push('ranking.json period must match front matter periods[0]');
  }

  if (!isNonEmptyString(ranking.date)) {
    errors.push('ranking.json date is required');
  } else if (frontMatter?.rankingKey !== ranking.date) {
    errors.push('ranking.json date must match front matter rankingKey');
  }

  if (!Array.isArray(ranking.items) || ranking.items.length === 0) {
    errors.push('ranking.json items must be a non-empty array');
    return;
  }

  ranking.items.forEach((item, index) => {
    const itemPath = `ranking.json items[${index}]`;
    const expectedRank = index + 1;

    if (item?.rank !== expectedRank) {
      errors.push(`${itemPath}.rank must be ${expectedRank}`);
    }

    for (const field of ['name', 'description']) {
      if (!isNonEmptyString(item?.[field])) {
        errors.push(`${itemPath}.${field} is required`);
      }
    }

    if (!isHttpsUrl(item?.url)) {
      errors.push(`${itemPath}.url must be an HTTPS URL`);
    }
  });

  // 影视雷达的增强字段只在新 bundle 上按契约校验；历史 bundle 没有这些字段，照常通过。
  if (ranking.category === 'film-radar') {
    validateFilmItems(ranking, errors);
  }

  // 只有带 summary 的新 bundle 才需要跨期字段；历史 bundle 没有该对象，照常通过。
  if (ranking.summary !== undefined) {
    if (ranking.category === 'film-radar') validateFilmSummary(ranking.summary, errors);
    else validateSummary(ranking.summary, errors);
  }
}

function validateFilmItems(ranking, errors) {
  const { score } = FILM_CONTRACT;
  ranking.items.forEach((item, index) => {
    const itemPath = `ranking.json items[${index}]`;
    if (item?.id !== undefined && !/^F\d{2,4}$/.test(String(item.id))) {
      errors.push(`${itemPath}.id must match F001 style`);
    }
    if (item?.scoreValue !== undefined) {
      const value = item.scoreValue;
      if (typeof value !== 'number' || !Number.isFinite(value) ||
          value < score.min || value > score.max) {
        errors.push(`${itemPath}.scoreValue must be a number between ${score.min} and ${score.max}`);
      }
    }
    if (item?.scoreTier !== undefined && !score.tiers.includes(item.scoreTier)) {
      errors.push(`${itemPath}.scoreTier must be one of ${score.tiers.join('/')}`);
    }
  });
}

function validateFilmSummary(summary, errors) {
  const contract = FILM_CONTRACT.summary;
  const prefix = 'ranking.json summary';
  if (!summary || typeof summary !== 'object' || Array.isArray(summary)) {
    errors.push(`${prefix} must be an object`);
    return;
  }
  for (const field of contract.required) {
    if (summary[field] === undefined || summary[field] === null) {
      errors.push(`${prefix}.${field} is required`);
    }
  }
  for (const field of contract.numberFields) {
    if (typeof summary[field] !== 'number' || !Number.isFinite(summary[field])) {
      errors.push(`${prefix}.${field} must be a number`);
    }
  }
  for (const field of contract.stringFields) {
    if (!isNonEmptyString(summary[field])) {
      errors.push(`${prefix}.${field} must be a non-empty string`);
    }
  }
  for (const [names, count] of contract.listFields) {
    if (!Array.isArray(summary[names])) {
      errors.push(`${prefix}.${names} must be an array`);
    } else if (typeof summary[count] === 'number' && summary[names].length !== summary[count]) {
      errors.push(`${prefix}.${names} length must match ${count}`);
    }
  }
  if (summary.nextId != null && !/^F\d{2,4}$/.test(String(summary.nextId))) {
    errors.push(`${prefix}.nextId must match F001 style`);
  }
}

const SUMMARY_NUMBER_FIELDS = [
  'itemCount', 'prevItemCount', 'deltaTotal', 'prevDeltaTotal',
  'retained', 'newCount', 'returning', 'dropped', 'churnRate',
];

const SUMMARY_NAME_FIELDS = [
  ['retainedNames', 'retained'],
  ['newNames', 'newCount'],
  ['returningNames', 'returning'],
  ['droppedNames', 'dropped'],
];

function validateSummary(summary, errors) {
  const prefix = 'ranking.json summary';
  if (!summary || typeof summary !== 'object' || Array.isArray(summary)) {
    errors.push(`${prefix} must be an object`);
    return;
  }

  if (!isNonEmptyString(summary.prevDate)) {
    errors.push(`${prefix}.prevDate is required`);
  }
  for (const field of SUMMARY_NUMBER_FIELDS) {
    if (typeof summary[field] !== 'number' || !Number.isFinite(summary[field])) {
      errors.push(`${prefix}.${field} must be a number`);
    }
  }
  for (const [names, count] of SUMMARY_NAME_FIELDS) {
    if (!Array.isArray(summary[names])) {
      errors.push(`${prefix}.${names} must be an array`);
    } else if (typeof summary[count] === 'number' && summary[names].length !== summary[count]) {
      errors.push(`${prefix}.${names} length must match ${count}`);
    }
  }
  for (const optional of ['deltaChangePct', 'prevGapDays']) {
    if (summary[optional] != null &&
        (typeof summary[optional] !== 'number' || !Number.isFinite(summary[optional]))) {
      errors.push(`${prefix}.${optional} must be a number or null`);
    }
  }
}

function hasDate(value) {
  if (value instanceof Date) {
    return !Number.isNaN(value.getTime());
  }
  return isNonEmptyString(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isHttpsUrl(value) {
  if (!isNonEmptyString(value)) {
    return false;
  }

  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}
