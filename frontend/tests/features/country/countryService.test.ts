import { expect, test, describe } from 'vitest'
import { getAllCountries, getCountryByCode } from '../../../src/features/country/services/countryService';
import { countries } from '../../../src/features/country/data/countries';

test('log the existence of the countries array of objects', () => { //uses the "--silent=false" option
    console.log(countries);
})

test('return all existing defined countries', () => {
    expect(getAllCountries()).toBe(countries);
})

describe('individual country tests', () => {
    test('return undefined country with invalid parameter cause 1', () => {
        expect(getCountryByCode('Na')).toBe(undefined);
    })
    test('return undefined country with invalid parameter cause 2', () => {
        expect(getCountryByCode('')).toBe(undefined);
    })
    test('return expected country 1', () => {
        expect(getCountryByCode(' JP ')).toBe(countries[2]);
    })
    test('return expected country 2', () => {
        expect(getCountryByCode('R-O')).toBe(countries[0]);
    })
    test('return expected country 3', () => {
        expect(getCountryByCode('it')).toBe(countries[1]);
    })
    test('return expected country 4', () => {
        expect(getCountryByCode('IT_')).toBe(countries[1]);
    })
})