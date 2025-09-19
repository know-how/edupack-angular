import { EnumToReadableTextPipe } from './enum-to-readable-text.pipe';

describe('EnumToReadableTextPipe', () => {
  it('create an instance', () => {
    const pipe = new EnumToReadableTextPipe();
    expect(pipe).toBeTruthy();
  });
});
