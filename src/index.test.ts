import { describe, it, expect } from 'vitest';
import { merge } from './index';

describe('Merge Function', () => {
  it('All numbers that are present in all arrays are unique and have equal length.', () => {
    
    const result = merge([0,1,2],[3,4,5],[8,7,6]);
    
    expect(result.length).toStrictEqual(9);
    expect(result).toStrictEqual([0,1,2,3,4,5,6,7,8]);
  });
   it('All numbers are unique, but one of them have different length.', () => {
    
    const result = merge([0,1],[2,3],[8,7,6,5,4]);
    
    expect(result.length).toStrictEqual(9);
    expect(result).toStrictEqual([0,1,2,3,4,5,6,7,8]);
  });
  it('All numbers are unique, but all have different length.', () => {
  
    const result = merge([0,1],[2,3,4],[8,7,6,5]);
    
    expect(result.length).toStrictEqual(9);
    expect(result).toStrictEqual([0,1,2,3,4,5,6,7,8]);
  });
  it('Numbers are not unique, all have same length.', () => {
    
    const result = merge([0,1,1,2],[2,3,4,7],[8,7,6,5]);
    
    expect(result.length).toStrictEqual(12);
    expect(result).toStrictEqual([0,1,1,2,2,3,4,5,6,7,7,8]);
  });
  it('Numbers are not unique, all have different length.', () => {
    
    const result = merge([0,1,1,2,10,11],[2,3,4,5,9,9],[8,7,6,5]);
    
    expect(result.length).toStrictEqual(16);
    expect(result).toStrictEqual([0,1,1,2,2,3,4,5,5,6,7,8,9,9,10,11]);
  });
});
