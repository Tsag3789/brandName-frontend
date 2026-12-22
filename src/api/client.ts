export class ApiError extends Error {
    constructor(public status: unknown) {
        super(`API Error: ${status}`);
    }
}
