# @gotomars4Dlab/craving-locale

## Overview

`@gotomars4Dlab/craving-locale` is a localization library designed for the Craving Platform by Go to Mars. This library provides a centralized way to manage and retrieve localized error messages and other language-specific content. It helps ensure consistency and maintainability across various components of your application, including DTOs, services, and controllers.

## Features

- **Centralized Message Management**: Manage all your error messages and localization strings in a single place.
- **Multi-Language Support**: Easily add and manage multiple languages.
- **Integration with NestJS**: Seamlessly integrate with NestJS for consistent error handling and messaging.
- **Customizable**: Easily extend and customize to meet your specific needs.

## Installation

Install the package from your private npm registry:
Note: For now, the library is public, this will change in the future.
```sh
npm install @gotomars4Dlab/craving-locale
```
# Usage
## DTO Integration
Use the library to provide localized error messages in your DTOs:

```import { IsEmail, IsNotEmpty } from 'class-validator';
import { getMessage } from '@gotomars4Dlab/craving-locale';

export class CreateUserDto {
  @IsEmail({}, { message: (args) => getMessage(args.object['locale'], 'authService.authModule.createUserDto.email.invalidFormat') })
  @IsNotEmpty({ message: (args) => getMessage(args.object['locale'], 'authService.authModule.createUserDto.email.required') })
  email: string;

  // Other validations here
}
```
## Service Integration
Utilize the library in your services to throw localized error messages:

```import { Injectable } from '@nestjs/common';
import { getMessage } from '@go-to-mars/craving-messages';

@Injectable()
export class AuthService {
  createUser(dto: CreateUserDto, locale: string) {
    // Logic to create user
    if (/* some error condition */) {
      throw new Error(getMessage(locale, 'authService.authModule.createUserDto.email.invalidFormat'));
    }
  }
}
```
## Controller Integration
Pass the locale to your services from your controllers:

```import { Controller, Post, Body, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './create-user.dto';
import { Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  createUser(@Body() createUserDto: CreateUserDto, @Req() req: Request) {
    const locale = req['locale'] || 'en'; // Get locale from middleware
    return this.authService.createUser(createUserDto, locale);
  }
}
```
## Global Exception Handling
Implement a global exception handler to ensure consistent error responses:

```import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { Request, Response } from 'express';
import { getMessage } from '@gotomars4Dlab/craving-locale';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const locale = request['locale'] || 'en';
    const message = exception.getResponse();

    response
      .status(status)
      .json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        path: request.url,
        message: typeof message === 'string' ? getMessage(locale, message) : message,
      });
  }
}
```
Apply the filter globally in your main module:

```import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { HttpExceptionFilter } from './http-exception.filter';

@Module({
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
```
## Contributing
To contribute, please read our contributing guidelines first.

## License
This project is licensed under the MIT License - see the LICENSE file for details.


