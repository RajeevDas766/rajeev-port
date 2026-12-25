import { isDatabaseConnected } from '../config/db.js';
import { SEED_PORTFOLIO } from '../data/seedPortfolio.js';
import { Portfolio } from '../models/Portfolio.js';
import { HttpError } from '../middleware/errorHandler.js';

const ALLOWED_STACKS = new Set(['all', 'mern', 'nextjs', 'mean']);
const ALLOWED_LAYERS = new Set(['all', 'frontend', 'backend', 'data']);

export async function loadPortfolioDocument() {
  if (!isDatabaseConnected()) {
    return { source: 'seed', document: SEED_PORTFOLIO };
  }

  const doc = await Portfolio.findOne({ slug: 'rajeev-das' }).lean();
  if (!doc) {
    return { source: 'seed', document: SEED_PORTFOLIO };
  }

  return { source: 'mongodb', document: doc };
}

export async function getPortfolio(_req, res, next) {
  try {
    const { source, document } = await loadPortfolioDocument();
    res.status(200).json({
      success: true,
      meta: { source },
      data: {
        profile: document.profile,
        skillGroups: document.skillGroups,
        stackBreakdown: document.stackBreakdown,
        projects: document.projects,
        experienceAndCerts: document.experienceAndCerts,
        educationDegrees: document.educationDegrees,
        educationSchools: document.educationSchools,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getProjects(req, res, next) {
  try {
    const rawStack = typeof req.query.stack === 'string' ? req.query.stack.toLowerCase() : 'all';
    if (!ALLOWED_STACKS.has(rawStack)) {
      throw new HttpError(
        400,
        'INVALID_FILTER',
        `Query parameter "stack" must be one of: ${Array.from(ALLOWED_STACKS).join(', ')}.`
      );
    }

    const { source, document } = await loadPortfolioDocument();
    const projects =
      rawStack === 'all'
        ? document.projects
        : document.projects.filter((project) => project.stack === rawStack);

    res.status(200).json({
      success: true,
      meta: { source, filter: rawStack, count: projects.length },
      data: projects,
    });
  } catch (error) {
    next(error);
  }
}

export async function getSkills(req, res, next) {
  try {
    const rawLayer = typeof req.query.layer === 'string' ? req.query.layer.toLowerCase() : 'all';
    if (!ALLOWED_LAYERS.has(rawLayer)) {
      throw new HttpError(
        400,
        'INVALID_FILTER',
        `Query parameter "layer" must be one of: ${Array.from(ALLOWED_LAYERS).join(', ')}.`
      );
    }

    const { source, document } = await loadPortfolioDocument();
    const stackBreakdown =
      rawLayer === 'all'
        ? document.stackBreakdown
        : document.stackBreakdown.filter((item) => item.layer === rawLayer);

    res.status(200).json({
      success: true,
      meta: { source, filter: rawLayer, count: stackBreakdown.length },
      data: {
        skillGroups: document.skillGroups,
        stackBreakdown,
      },
    });
  } catch (error) {
    next(error);
  }
}
