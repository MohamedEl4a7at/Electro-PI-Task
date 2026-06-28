class ApiError extends Error {
    success : boolean;
    key     : string;
    code    : number;

    constructor(statusKey: string, message: string, statusCode?: number) {
        super(message);
        this.name    = 'ApiError';
        this.success = false;
        this.key     = statusKey;
        this.message = message;
        this.code    = statusCode ?? ApiError.getStatusCode(statusKey);
        Error.captureStackTrace(this, this.constructor);
    }

    static getStatusCode(key: string): number {
        const map: Record<string, number> = {
            success      : 200,
            fail         : 400,
            badRequest   : 400,
            unauthorized : 401,
            forbidden    : 403,
            notFound     : 404,
            conflict     : 409,
            exception    : 500,
        };
        return map[key] ?? 500;
    }

    toResponse() {
        return {
            success : false,
            key     : this.key,
            message : this.message,
            code    : this.code,
        };
    }

    static badRequest(message: string, key = 'badRequest')     { return new ApiError(key, message, 400); }
    static unauthorized(message: string, key = 'unauthorized') { return new ApiError(key, message, 401); }
    static forbidden(message: string, key = 'forbidden')       { return new ApiError(key, message, 403); }
    static notFound(message: string, key = 'notFound')         { return new ApiError(key, message, 404); }
    static conflict(message: string, key = 'conflict')         { return new ApiError(key, message, 409); }
    static internal(message: string, key = 'exception')        { return new ApiError(key, message, 500); }
}

export default ApiError;
