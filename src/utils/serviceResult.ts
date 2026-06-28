export type ServiceError = {
    error : string;
    key   : string;
};

export const isServiceError = <T>(result: T | ServiceError): result is ServiceError => {
    return (
        typeof result === 'object' &&
        result !== null &&
        'error' in result &&
        'key' in result
    );
};
