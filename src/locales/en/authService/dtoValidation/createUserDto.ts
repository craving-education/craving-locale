export const createUserDto = {
    email: {
        required: 'Email is required',
        invalidFormat: 'Invalid email format',
    },
    password: {
        required: 'Password is required',
        invalidType: 'Password must be a string',
        minLength: 'Password must be at least 8 characters long',
        contains: 'Password must contain at least one uppercase letter, one lowercase letter, and one number',
    },
    salt: {
        invalidType: 'Salt must be a string',
        minLength: 'Salt must be at least 16 characters long',
    },
    firstName: {
        required: 'First name is required',
        invalidType: 'First name must be a string',
        invalidFormat: 'First name can only contain letters',
        maxLength: 'First name must be less than 50 characters',
    },
    lastName: {
        required: 'Last name is required',
        invalidType: 'Last name must be a string',
        invalidFormat: 'Last name can only contain letters',
        maxLength: 'Last name must be less than 50 characters',
    },
    phoneNumber: {
        required: 'Phone numbers array is required',
        invalidType: 'Phone numbers must be an array',
        invalidArray: 'Phone numbers must be an array of phone number objects',
    },
    birthDate: {
        required: 'Birth date is required',
        invalidType: 'Birth date must be a valid date object',
    },
};