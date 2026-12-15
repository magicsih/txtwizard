import type { Utility } from './model';
import { coding } from './studio/coding';
import { text } from './studio/text';
import { design } from './studio/design';
import { productivity } from './studio/productivity';
export const studio: Utility[] = [...coding, ...text, ...design, ...productivity];
