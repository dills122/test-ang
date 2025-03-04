import { Provider, Type } from '@angular/core';
import { CONTENTFUL } from './injector-token';

export function addContentfulProvider<T>(target: Type<T>): Provider {
  return {
    provide: CONTENTFUL,
    useExisting: target,
  };
}
