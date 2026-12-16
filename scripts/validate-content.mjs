#!/usr/bin/env node

import path from 'node:path';

import {
  discoverBundles,
  readBundle,
  validateBundle,
} from './lib/ranking-content.mjs';

const projectRoot = process.cwd();
const rankingsRoot = path.join(projectRoot, 'content', 'rankings');

try {
  const bundlePaths = await discoverBundles(rankingsRoot);
  const errors = [];
  // F 编号是影视库跨期唯一标识，重复会让档案页/去重/编号水位同时失真。
  const seenFilmIds = new Map();

  for (const bundlePath of bundlePaths) {
    const bundle = await readBundle(bundlePath);
    const relativePath = path.relative(projectRoot, bundlePath);

    for (const error of validateBundle(bundle)) {
      errors.push(`${relativePath}: ${error}`);
    }

    if (bundle.ranking?.category === 'film-radar') {
      for (const item of bundle.ranking.items ?? []) {
        if (!item?.id) continue;
        const id = String(item.id);
        const owner = seenFilmIds.get(id);
        if (owner) {
          errors.push(`${relativePath}: F 编号 ${id} 与 ${owner} 重复`);
        } else {
          seenFilmIds.set(id, relativePath);
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(`ranking content invalid (${errors.length} errors)`);
    errors.forEach((error) => console.error(`- ${error}`));
    process.exitCode = 1;
  } else {
    console.log(`ranking content valid (${bundlePaths.length} bundles)`);
  }
} catch (error) {
  console.error(`ranking content validation failed: ${error.message}`);
  process.exitCode = 1;
}
