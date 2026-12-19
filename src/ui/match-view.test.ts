import { describe, expect, it } from 'vitest';
import type { MatchEvent } from '../sim/match.ts';
import { andOneOf } from './match-view.ts';

const ev = (type: MatchEvent['type'], team: 0 | 1, tick: number): MatchEvent => ({ type, team, tick }) as MatchEvent;

describe('andOneOf: o cesto de um cesto com falta', () => {
  it('encontra o cesto logo a seguir à falta, no mesmo passo e da outra equipa', () => {
    const made = ev('made', 1, 10);
    expect(andOneOf([ev('foul', 0, 10), made], 0)).toBe(made);
  });

  it('salta o defensor a cair num afundanço', () => {
    const made = ev('made', 1, 10);
    expect(andOneOf([ev('foul', 0, 10), ev('knockdown', 0, 10), made], 0)).toBe(made);
  });

  it('uma falta sem cesto não é «2+1»', () => {
    expect(andOneOf([ev('foul', 0, 10)], 0)).toBeUndefined();
    expect(andOneOf([ev('foul', 0, 10), ev('missed', 1, 10)], 0)).toBeUndefined();
    expect(andOneOf([ev('foul', 0, 10), ev('made', 1, 30)], 0)).toBeUndefined();
    expect(andOneOf([ev('foul', 0, 10), ev('made', 0, 10)], 0)).toBeUndefined();
  });
});
