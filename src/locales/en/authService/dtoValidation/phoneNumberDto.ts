export const phoneNumberDto = {
    countryCode: {
        required: 'Country code is required',
        invalidType: 'Country code must be a valid ISO 3166-1 alpha-2 country code',
    },
    number: {
        required: 'Phone number is required',
        invalidType: 'Phone number must be a string',
    },
    type: {
        required: 'Phone type is required',
        invalidType: 'Type must be a valid phone type',
    },
};