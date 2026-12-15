import type { Utility } from './model';
import { finance } from './commerce/finance';
import { business } from './commerce/business';
import { marketing } from './commerce/marketing';
import { search } from './commerce/search';

export const commerce: Utility[] = [...finance, ...business, ...marketing, ...search];
