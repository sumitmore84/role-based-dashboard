export enum role {
    BOARD = 'BOARD',
    COMMERCIAL = 'COMMERCIAL',
    FINANCE = 'FINANCE',
    MARKETING = 'MARKETING',
    SALES = 'SALES',
    TECHNICAL = 'TECHNICAL',
    OPERATIONS = 'OPERATIONS',
    OVERSEAS = 'OVERSEAS',
    VISION = 'VISION',
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: role;
    teamId: string;
    team?: Team;
    createdAt: Date;
    updatedAt: Date;
}

export interface Team {
    id: string;
    name: string;
    description: string | null;
    code: string;
    members: User[];
    createdAt: Date;
    updatedAt: Date;
}

