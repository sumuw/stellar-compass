#!/usr/bin/env node

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { loadBoxOfficeContract, validateBoxOfficeData } from './lib/box-office.mjs';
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

  // 院线票房综合榜是页面新模块的数据源，必须与 bundle 一起过结构门禁：
  // 名次断层、重复片名、评分越界或日期倒挂都会让页面显示错误的「综合排序」。
  // 文件缺席时跳过：隔离构建/单元测试会在临时目录跑 validate-content，
  // 那里本来就没有票房数据；正式仓库的缺席由站点测试读取 data 时兜底。
  const boxPath = path.join(projectRoot, 'data', 'box_office.json');
  if (existsSync(boxPath)) {
    try {
      const box = JSON.parse(readFileSync(boxPath, 'utf8'));
      validateBoxOfficeData(box, loadBoxOfficeContract()).forEach((error) => errors.push(error));
    } catch (error) {
      errors.push(`data/box_office.json: 解析失败 ${error.message}`);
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
