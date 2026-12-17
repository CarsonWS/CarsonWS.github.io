import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {entry} from './config/schema.mjs';

export const collections = {
  work:defineCollection({
    loader:glob({base:'./src/content',pattern:'*/*.md'}),
    schema:entry
  })
};
