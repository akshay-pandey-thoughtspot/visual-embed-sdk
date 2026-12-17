"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("./utils");
const errors_1 = require("../../errors");
const types_1 = require("../../types");
const utils_2 = require("../../utils");
describe('hostEventClient utils', () => {
    // =========================
    // UpdateFilters Validation
    // =========================
    describe('isValidUpdateFiltersPayload', () => {
        it('returns false for undefined', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)(undefined)).toBe(false);
        });
        it('returns false for empty payload', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({})).toBe(false);
        });
        it('returns true for valid filter with column', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { column: 'region', oper: 'EQ', values: ['North'] },
            })).toBe(true);
        });
        it('returns true for valid filter with columnName', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { columnName: 'region', oper: 'EQ', values: ['North'] },
            })).toBe(true);
        });
        it('returns true for filter with operator instead of oper', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { column: 'region', operator: 'EQ', values: ['North'] },
            })).toBe(true);
        });
        it('returns true for valid filters array', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filters: [
                    { column: 'x', oper: 'IN', values: ['a', 'b'] },
                    { column: 'y', oper: 'EQ', values: ['c'] },
                ],
            })).toBe(true);
        });
        it('returns true for valid filters array with columnName', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filters: [
                    { columnName: 'x', oper: 'IN', values: ['a', 'b'] },
                    { columnName: 'y', oper: 'EQ', values: ['c'] },
                ],
            })).toBe(true);
        });
        it('returns false if one filter in filters array is invalid', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filters: [
                    { column: 'x', oper: 'EQ', values: ['a'] },
                    { column: 'y', values: ['b'] }, // invalid
                ],
            })).toBe(false);
        });
        it('returns false for filter with missing column/columnName', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { oper: 'EQ', values: ['a'] },
            })).toBe(false);
        });
        it('returns false for filter with missing operator', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { column: 'x', values: ['a'] },
            })).toBe(false);
        });
        it('returns false for filter with non-array values', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { column: 'x', oper: 'EQ', values: 'a' },
            })).toBe(false);
        });
        it('returns false for filter with non-string type', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { column: 'x', oper: 'EQ', values: ['a'], type: 123 },
            })).toBe(false);
        });
        it('returns true for filter with valid string type', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { column: 'x', oper: 'EQ', values: ['a'], type: 'STRING' },
            })).toBe(true);
        });
        it('returns false for empty filters array', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filters: [] })).toBe(false);
        });
        it('returns false if filters is not an array', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filters: 'invalid',
            })).toBe(false);
        });
        it('returns true if filter is valid even when filters is invalid', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { column: 'x', oper: 'EQ', values: ['a'] },
                filters: [{ column: 'y' }], // invalid
            })).toBe(true);
        });
        it('returns true for filter without applicability', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: { column: 'x', oper: 'EQ', values: ['a'] },
            })).toBe(true);
        });
        it('returns true for filter with valid applicability', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: {
                    column: 'x',
                    oper: 'EQ',
                    values: ['a'],
                    applicability: { level: 'TAB', targetId: 'tab-guid-1' },
                },
            })).toBe(true);
        });
        it('returns true for filters array with applicability on some filters', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filters: [
                    {
                        column: 'x',
                        oper: 'IN',
                        values: ['a', 'b'],
                        applicability: { level: 'TAB', targetId: 'tab-guid-1' },
                    },
                    { column: 'y', oper: 'EQ', values: ['c'] },
                ],
            })).toBe(true);
        });
        it('returns false for applicability missing targetId', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: {
                    column: 'x',
                    oper: 'EQ',
                    values: ['a'],
                    applicability: { level: 'TAB' },
                },
            })).toBe(false);
        });
        it('returns false for applicability with empty targetId', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: {
                    column: 'x',
                    oper: 'EQ',
                    values: ['a'],
                    applicability: { level: 'TAB', targetId: '' },
                },
            })).toBe(false);
        });
        it('returns false for null applicability', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: {
                    column: 'x',
                    oper: 'EQ',
                    values: ['a'],
                    applicability: null,
                },
            })).toBe(false);
        });
        it('returns false for non-object applicability', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: {
                    column: 'x',
                    oper: 'EQ',
                    values: ['a'],
                    applicability: 'TAB',
                },
            })).toBe(false);
        });
        it('returns true for LIVEBOARD level applicability without targetId', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: {
                    column: 'x',
                    oper: 'EQ',
                    values: ['a'],
                    applicability: { level: 'LIVEBOARD' },
                },
            })).toBe(true);
        });
        it('returns false for applicability missing level', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: {
                    column: 'x',
                    oper: 'EQ',
                    values: ['a'],
                    applicability: { targetId: 'tab-guid-1' },
                },
            })).toBe(false);
        });
        it('returns false for applicability with non-string level', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filter: {
                    column: 'x',
                    oper: 'EQ',
                    values: ['a'],
                    applicability: { level: 123, targetId: 'tab-guid-1' },
                },
            })).toBe(false);
        });
        it('returns false if one filter in filters array has invalid applicability', () => {
            expect((0, utils_1.isValidUpdateFiltersPayload)({
                filters: [
                    { column: 'x', oper: 'EQ', values: ['a'] },
                    {
                        column: 'y',
                        oper: 'EQ',
                        values: ['b'],
                        applicability: { level: 'TAB' }, // missing targetId
                    },
                ],
            })).toBe(false);
        });
    });
    // =========================
    // UpdateParameters Validation
    // =========================
    describe('isValidUpdateParametersPayload', () => {
        it('returns true for undefined payload', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)(undefined)).toBe(true);
        });
        it('returns true for non-array payload', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)({ name: 'p', value: 1 })).toBe(true);
        });
        it('returns true for parameters without applicability', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p1', value: 1 },
                { name: 'p2', value: 'a' },
            ])).toBe(true);
        });
        it('returns true for null applicability', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p', value: 1, applicability: null },
            ])).toBe(true);
        });
        it('returns true for valid TAB applicability with targetId', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p', value: 1, applicability: { level: 'TAB', targetId: 'tab-guid-1' } },
            ])).toBe(true);
        });
        it('returns true for LIVEBOARD level applicability without targetId', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p', value: 1, applicability: { level: 'LIVEBOARD' } },
            ])).toBe(true);
        });
        it('returns false for applicability missing targetId', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p', value: 1, applicability: { level: 'TAB' } },
            ])).toBe(false);
        });
        it('returns false for applicability with empty targetId', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p', value: 1, applicability: { level: 'GROUP', targetId: ' ' } },
            ])).toBe(false);
        });
        it('returns false for applicability with invalid level', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p', value: 1, applicability: { level: 'VIZ', targetId: 'guid-1' } },
            ])).toBe(false);
        });
        it('returns false for non-object applicability', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p', value: 1, applicability: 'TAB' },
            ])).toBe(false);
        });
        it('returns false if one parameter has invalid applicability', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)([
                { name: 'p1', value: 1 },
                { name: 'p2', value: 2, applicability: { level: 'GROUP' } }, // missing targetId
            ])).toBe(false);
        });
        it('returns true for non-object entries', () => {
            expect((0, utils_1.isValidUpdateParametersPayload)(['p', 1, null])).toBe(true);
        });
    });
    // =========================
    // DrillDown Validation
    // =========================
    describe('isValidDrillDownPayload', () => {
        it('returns false for undefined', () => {
            expect((0, utils_1.isValidDrillDownPayload)(undefined)).toBe(false);
        });
        it('returns false for empty payload', () => {
            expect((0, utils_1.isValidDrillDownPayload)({})).toBe(false);
        });
        it('returns false for empty points object', () => {
            expect((0, utils_1.isValidDrillDownPayload)({ points: {} })).toBe(false);
        });
        it('returns false for non-object points', () => {
            expect((0, utils_1.isValidDrillDownPayload)({ points: 'invalid' })).toBe(false);
        });
        it('returns true for clickedPoint', () => {
            expect((0, utils_1.isValidDrillDownPayload)({
                points: { clickedPoint: 'point-1' },
            })).toBe(true);
        });
        it('returns true for selectedPoints', () => {
            expect((0, utils_1.isValidDrillDownPayload)({
                points: { selectedPoints: ['p1', 'p2'] },
            })).toBe(true);
        });
        it('returns true for both clickedPoint and selectedPoints', () => {
            expect((0, utils_1.isValidDrillDownPayload)({
                points: { clickedPoint: 'p1', selectedPoints: ['p2'] },
            })).toBe(true);
        });
        it('returns false for selectedPoints empty array', () => {
            expect((0, utils_1.isValidDrillDownPayload)({
                points: { selectedPoints: [] },
            })).toBe(false);
        });
        it('returns false if clickedPoint is null', () => {
            expect((0, utils_1.isValidDrillDownPayload)({
                points: { clickedPoint: null },
            })).toBe(false);
        });
        it('returns false if selectedPoints is not an array', () => {
            expect((0, utils_1.isValidDrillDownPayload)({
                points: { selectedPoints: 'invalid' },
            })).toBe(false);
        });
        it('returns false if both clickedPoint and selectedPoints are invalid', () => {
            expect((0, utils_1.isValidDrillDownPayload)({
                points: { clickedPoint: null, selectedPoints: [] },
            })).toBe(false);
        });
    });
    // =========================
    // Error Handling
    // =========================
    describe('createValidationError', () => {
        it('throws with message', () => {
            expect(() => (0, utils_1.createValidationError)('test error')).toThrow('test error');
        });
        it('throws Error instance with metadata', () => {
            try {
                (0, utils_1.createValidationError)('custom msg');
            }
            catch (err) {
                expect(err).toBeInstanceOf(Error);
                expect(err.isValidationError).toBe(true);
                expect(err.embedErrorDetails).toBeDefined();
                expect(err.embedErrorDetails).toMatchObject({
                    type: types_1.EmbedEvent.Error,
                    data: {
                        errorType: 'VALIDATION_ERROR',
                        message: 'custom msg',
                        code: 'HOST_EVENT_VALIDATION',
                        error: 'custom msg',
                    },
                    status: utils_2.embedEventStatus.END,
                });
            }
        });
    });
    describe('throwUpdateFiltersValidationError', () => {
        it('throws with UPDATEFILTERS_INVALID_PAYLOAD message', () => {
            expect(() => (0, utils_1.throwUpdateFiltersValidationError)())
                .toThrow(errors_1.ERROR_MESSAGE.UPDATEFILTERS_INVALID_PAYLOAD);
        });
    });
    describe('throwUpdateParametersValidationError', () => {
        it('throws with UPDATEPARAMETERS_INVALID_PAYLOAD message', () => {
            expect(() => (0, utils_1.throwUpdateParametersValidationError)())
                .toThrow(errors_1.ERROR_MESSAGE.UPDATEPARAMETERS_INVALID_PAYLOAD);
        });
    });
    describe('throwDrillDownValidationError', () => {
        it('throws with DRILLDOWN_INVALID_PAYLOAD message', () => {
            expect(() => (0, utils_1.throwDrillDownValidationError)())
                .toThrow(errors_1.ERROR_MESSAGE.DRILLDOWN_INVALID_PAYLOAD);
        });
    });
    // =========================
    // FilterUpdate type shape
    // =========================
    // The @ts-expect-error assertions below are enforced by tsc: an unused one
    // is itself an error, so re-loosening the type fails the build.
    describe('FilterUpdate type', () => {
        it('accepts the documented columnName/operator spelling', () => {
            const filter = { columnName: 'region', operator: 'EQ', values: ['west'] };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(true);
        });
        it('still accepts the deprecated column/oper aliases', () => {
            const filter = { column: 'region', oper: 'EQ', values: ['west'] };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(true);
        });
        it('accepts a mix of documented and deprecated spellings', () => {
            const filter = { columnName: 'region', oper: 'EQ', values: ['west'] };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(true);
        });
        it('accepts a worksheet-qualified column name', () => {
            const filter = {
                columnName: '(Sample) Retail - Apparel::city',
                operator: 'IN',
                values: ['atlanta'],
            };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(true);
        });
        it('rejects a filter with no column at compile time and at runtime', () => {
            // @ts-expect-error one of columnName/column is required
            const filter = { operator: 'EQ', values: ['west'] };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(false);
        });
        it('rejects a filter with no operator at compile time and at runtime', () => {
            // @ts-expect-error one of operator/oper is required
            const filter = { columnName: 'region', values: ['west'] };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(false);
        });
        it('rejects both column spellings at compile time', () => {
            // @ts-expect-error columnName and column are mutually exclusive
            const filter = {
                columnName: 'region', column: 'region', operator: 'EQ', values: ['west'],
            };
            // The runtime validator is laxer than the type - it reads whichever
            // spelling is present - so this still passes at runtime. The point
            // of the type is to stop the ambiguity reaching it.
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(true);
        });
        it('rejects both operator spellings at compile time', () => {
            // @ts-expect-error operator and oper are mutually exclusive
            const filter = {
                columnName: 'region', operator: 'EQ', oper: 'EQ', values: ['west'],
            };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(true);
        });
        // The fields SCAL-325540 added to the host-event contract have to keep
        // working alongside the exclusive alias pairs - the union must widen
        // the column and operator halves only, and leave the rest of the
        // filter shape alone.
        it('accepts the fields added by the host-event contract', () => {
            const filter = {
                columnName: 'date',
                columnId: 'col-guid',
                operator: 'EQ',
                values: ['2023-07-31'],
                type: 'EXACT_DATE',
                datePeriod: 'DAY',
                negate: true,
                applicability: { level: 'TAB', targetId: 'tab-guid' },
            };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(true);
        });
        it('accepts non-string values alongside the documented spelling', () => {
            const filter = {
                columnName: 'quantity', operator: 'GE', values: [5, true],
            };
            expect((0, utils_1.isValidUpdateFiltersPayload)({ filter })).toBe(true);
        });
        it('accepts the request-level scoping fields', () => {
            const payload = {
                filters: [{ columnName: 'region', operator: 'IN', values: ['west'] }],
                visualizationId: 'viz-guid',
                liveboardId: 'lb-guid',
            };
            expect((0, utils_1.isValidUpdateFiltersPayload)(payload)).toBe(true);
        });
    });
    describe('resolveUpdateFiltersAliases', () => {
        it('rewrites columnName/operator to column/oper on a single filter', () => {
            const out = (0, utils_1.resolveUpdateFiltersAliases)({
                filter: { columnName: 'region', operator: 'EQ', values: ['west'] },
            });
            expect(out.filter).toEqual({ column: 'region', oper: 'EQ', values: ['west'] });
            expect(out.filter).not.toHaveProperty('columnName');
            expect(out.filter).not.toHaveProperty('operator');
        });
        it('rewrites every entry in a filters array', () => {
            const out = (0, utils_1.resolveUpdateFiltersAliases)({
                filters: [
                    { columnName: 'region', operator: 'EQ', values: ['west'] },
                    { columnName: 'item type', operator: 'IN', values: ['bags'] },
                ],
            });
            expect(out.filters).toEqual([
                { column: 'region', oper: 'EQ', values: ['west'] },
                { column: 'item type', oper: 'IN', values: ['bags'] },
            ]);
        });
        it('leaves a payload that already uses column/oper untouched', () => {
            const payload = { filter: { column: 'region', oper: 'EQ', values: ['west'] } };
            expect((0, utils_1.resolveUpdateFiltersAliases)(payload)).toEqual(payload);
        });
        it('prefers columnName/operator when both spellings are present', () => {
            const out = (0, utils_1.resolveUpdateFiltersAliases)({
                filter: {
                    column: 'from-column', columnName: 'from-columnName',
                    oper: 'EQ', operator: 'IN',
                    values: ['x'],
                },
            });
            // The value survives under the wire name, but it is the documented
            // spelling's value that survives.
            expect(out.filter).toEqual({ column: 'from-columnName', oper: 'IN', values: ['x'] });
        });
        it('preserves the other filter fields, including applicability', () => {
            const out = (0, utils_1.resolveUpdateFiltersAliases)({
                filter: {
                    columnName: 'date',
                    operator: 'EQ',
                    values: [1700000000],
                    type: 'EXACT_DATE',
                    applicability: { level: 'TAB', targetId: 'tab-guid' },
                },
            });
            expect(out.filter).toEqual({
                column: 'date',
                oper: 'EQ',
                values: [1700000000],
                type: 'EXACT_DATE',
                applicability: { level: 'TAB', targetId: 'tab-guid' },
            });
        });
        it('produces a payload that still passes validation', () => {
            const out = (0, utils_1.resolveUpdateFiltersAliases)({
                filters: [{ columnName: 'region', operator: 'EQ', values: ['west'] }],
            });
            expect((0, utils_1.isValidUpdateFiltersPayload)(out)).toBe(true);
        });
        it('is a no-op on a non-object payload', () => {
            expect((0, utils_1.resolveUpdateFiltersAliases)(undefined)).toBeUndefined();
            expect((0, utils_1.resolveUpdateFiltersAliases)(null)).toBeNull();
        });
    });
});
//# sourceMappingURL=utils.spec.js.map