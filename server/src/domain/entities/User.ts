export interface User {
    id: number;
    username: string;
    password?: string; // Password should be optional as it's sensitive
}
