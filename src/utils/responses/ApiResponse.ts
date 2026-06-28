interface Pagination {
    currentPage : number;
    lastPage    : number;
    perPage     : number;
    total       : number;
}

class ApiResponse<T = unknown> {
    success  : boolean;
    key      : string;
    message  : string;
    code     : number;
    data?    : T;
    paginate?: Pagination;

    constructor(key: string, message: string, code: number, data?: T) {
        this.success = key === 'success';
        this.key     = key;
        this.message = message;
        this.code    = code;
        this.data    = data;
    }

    withPagination(page: number, lastPage: number, limit: number, total: number): this {
        this.paginate = {
            currentPage : page,
            lastPage    : lastPage === 0 ? 1 : lastPage,
            perPage     : limit,
            total,
        };
        return this;
    }
}

export default ApiResponse;
