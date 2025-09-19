import { HighlightTextDirective } from './highlight-text';

describe('HighlightText', () => {
  it('should create an instance', () => {
    const directive = new HighlightTextDirective(null as any, null as any);
    expect(directive).toBeTruthy();
  });
});
