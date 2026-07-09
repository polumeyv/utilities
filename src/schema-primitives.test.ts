import { describe, it, expect } from 'bun:test';
import { Result } from 'effect';
import * as S from 'effect/Schema';
import { Email } from './schema-primitives';

const decode = S.decodeSync(Email);
const attempt = S.decodeResult(Email);

describe('Email', () => {
	it('canonicalizes case and surrounding whitespace on decode', () => {
		expect(decode(' Nic@Example.COM ')).toBe('nic@example.com');
	});

	it('leaves an already-canonical address alone', () => {
		expect(decode('nic@example.com')).toBe('nic@example.com');
	});

	it('normalizes before validating, so a padded mixed-case address is valid', () => {
		expect(Result.isSuccess(attempt('\tNIC@EXAMPLE.COM\n'))).toBe(true);
	});

	it('still rejects a malformed address with the user-facing message', () => {
		const result = attempt('not-an-email');
		expect(Result.isFailure(result)).toBe(true);
		if (Result.isFailure(result)) expect(result.failure.message).toBe('Please enter a valid email address');
	});

	it('rejects an address whose interior whitespace trimming cannot fix', () => {
		expect(Result.isFailure(attempt('ni c@example.com'))).toBe(true);
		expect(Result.isFailure(attempt('   '))).toBe(true);
	});

	it('encodes back to the canonical string', () => {
		expect(S.encodeSync(Email)('nic@example.com')).toBe('nic@example.com');
	});
});
