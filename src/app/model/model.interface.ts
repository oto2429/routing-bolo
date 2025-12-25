export interface cart {
    id: string;
    name: string;
    current: number;
    images: {
        id: number;
        source: string;
    }[];
}