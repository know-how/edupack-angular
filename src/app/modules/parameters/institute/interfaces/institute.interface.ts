export interface Institute {
    id?: number;
    name: string;
    telephone?: string;
    email?: string;
    type?: 'PRIMARY_LEVEL' | 'SECONDARY_LEVEL' | 'TERTIARY_LEVEL';
    moto: string;
    vision: string;
    mission?: string;
    address?: string;
    website?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
    logoUrl?: string;
}
