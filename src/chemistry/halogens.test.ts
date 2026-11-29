import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HALOGENS,
  RTP_CELSIUS,
  getStateAtTemperature,
  getAppearanceAtTemperature,
  evaluateDisplacement,
  MYSTERY_QUESTIONS,
  checkMysteryAnswer,
} from './halogens';

test('IGCSE 0620 states and colours at r.t.p. (20 °C)', () => {
  assert.equal(RTP_CELSIUS, 20);

  assert.equal(getStateAtTemperature('Cl2', RTP_CELSIUS), 'Gas');
  assert.equal(HALOGENS.Cl2.colourAtRtp, 'Pale yellow-green gas');

  assert.equal(getStateAtTemperature('Br2', RTP_CELSIUS), 'Liquid');
  assert.equal(HALOGENS.Br2.colourAtRtp, 'Red-brown liquid');

  assert.equal(getStateAtTemperature('I2', RTP_CELSIUS), 'Solid');
  assert.equal(HALOGENS.I2.colourAtRtp, 'Grey-black solid');
});

test('Temperature transitions accurately cross melting and boiling points', () => {
  // Chlorine: mp -101, bp -34
  assert.equal(getStateAtTemperature('Cl2', -110), 'Solid');
  assert.equal(getStateAtTemperature('Cl2', -60), 'Liquid');
  assert.equal(getStateAtTemperature('Cl2', 20), 'Gas');

  // Bromine: mp -7, bp 59
  assert.equal(getStateAtTemperature('Br2', -20), 'Solid');
  assert.equal(getStateAtTemperature('Br2', 20), 'Liquid');
  assert.equal(getStateAtTemperature('Br2', 75), 'Gas');

  // Iodine: mp 114, bp 184
  assert.equal(getStateAtTemperature('I2', 20), 'Solid');
  assert.equal(getAppearanceAtTemperature('I2', 90).hasVapourPlume, true);
  assert.equal(getStateAtTemperature('I2', 140), 'Liquid');
  assert.equal(getStateAtTemperature('I2', 200), 'Gas');
  assert.match(getAppearanceAtTemperature('I2', 200).label, /Purple vapour/i);
});

test('All 9 halogen displacement combinations follow Group VII reactivity order and starch indicator rules', () => {
  // Cl2 displaces Br- and I-, not Cl-
  assert.equal(evaluateDisplacement('Cl2', 'KCl').reacts, false);
  const clBr = evaluateDisplacement('Cl2', 'KBr', true);
  assert.equal(clBr.reacts, true);
  assert.equal(clBr.iodinePresent, false);
  assert.match(clBr.observation, /orange-brown/i);

  const clI = evaluateDisplacement('Cl2', 'KI');
  assert.equal(clI.reacts, true);
  assert.match(clI.observation, /red-brown/i);

  // With starch indicator, displaced I2 turns deep blue-black
  const clIStarch = evaluateDisplacement('Cl2', 'KI', true);
  assert.equal(clIStarch.iodinePresent, true);
  assert.equal(clIStarch.matrixShortLabel, 'Blue-black');
  assert.match(clIStarch.resultColorLabel, /Deep blue-black/i);

  // Br2 displaces I-, not Cl- or Br-
  assert.equal(evaluateDisplacement('Br2', 'KCl').reacts, false);
  assert.equal(evaluateDisplacement('Br2', 'KBr').reacts, false);
  const brI = evaluateDisplacement('Br2', 'KI');
  assert.equal(brI.reacts, true);
  assert.match(brI.symbolEquation, /Br₂\(aq\) \+ 2KI\(aq\) → 2KBr\(aq\) \+ I₂\(aq\)/);

  // I2 displaces none, but starch indicator detects added aqueous iodine
  assert.equal(evaluateDisplacement('I2', 'KCl').reacts, false);
  assert.equal(evaluateDisplacement('I2', 'KBr').reacts, false);
  assert.equal(evaluateDisplacement('I2', 'KI').reacts, false);
  const iKClStarch = evaluateDisplacement('I2', 'KCl', true);
  assert.equal(iKClStarch.reacts, false);
  assert.equal(iKClStarch.iodinePresent, true);
  assert.match(iKClStarch.resultColorLabel, /Deep blue-black/i);
});

test('Atomic radii, electron shells, and pull durations increase down Group VII', () => {
  assert.ok(HALOGENS.Cl2.shells.length < HALOGENS.Br2.shells.length);
  assert.ok(HALOGENS.Br2.shells.length < HALOGENS.I2.shells.length);
  assert.ok(HALOGENS.Cl2.covalentRadiusPm < HALOGENS.Br2.covalentRadiusPm);
  assert.ok(HALOGENS.Br2.covalentRadiusPm < HALOGENS.I2.covalentRadiusPm);
  assert.ok(HALOGENS.Cl2.pullDurationMs < HALOGENS.Br2.pullDurationMs);
  assert.ok(HALOGENS.Br2.pullDurationMs < HALOGENS.I2.pullDurationMs);
  assert.deepEqual(HALOGENS.Cl2.ionShells, [2, 8, 8]);
  assert.deepEqual(HALOGENS.Br2.ionShells, [2, 8, 18, 8]);
  assert.deepEqual(HALOGENS.I2.ionShells, [2, 8, 18, 18, 8]);
});

test('Mystery Element quiz validation and answer checking', () => {
  assert.equal(MYSTERY_QUESTIONS.length, 6);
  for (const q of MYSTERY_QUESTIONS) {
    const right = checkMysteryAnswer(q.id, q.correctOptionId);
    assert.equal(right.isCorrect, true);

    const wrongOption = q.options.find((o) => o.id !== q.correctOptionId);
    assert.ok(wrongOption);
    const wrong = checkMysteryAnswer(q.id, wrongOption.id);
    assert.equal(wrong.isCorrect, false);
  }
});
